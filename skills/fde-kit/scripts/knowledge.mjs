import { DatabaseSync } from "node:sqlite";
import { mkdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const schema = `
  CREATE TABLE sources (
    id TEXT, version TEXT, owner TEXT NOT NULL, locator TEXT NOT NULL,
    active INTEGER NOT NULL, PRIMARY KEY(id, version)
  );
  CREATE UNIQUE INDEX current_source ON sources(id) WHERE active=1;
  CREATE TABLE claims (
    id TEXT PRIMARY KEY, source TEXT, version TEXT, play TEXT, kind TEXT, wording TEXT,
    reviewer TEXT, verification TEXT, retired INTEGER DEFAULT 0,
    FOREIGN KEY(source,version) REFERENCES sources(id,version)
  );
  CREATE TABLE decisions (
    seq INTEGER PRIMARY KEY, claim TEXT REFERENCES claims(id), audience TEXT,
    approved INTEGER, reviewer TEXT, reference TEXT, citation TEXT, until TEXT
  );
  CREATE TABLE flags (claim TEXT REFERENCES claims(id), reason TEXT, recorded TEXT DEFAULT CURRENT_TIMESTAMP);
`;

function field(record, key) {
  const value = record[key];
  if (typeof value !== "string" || !value.trim() || value !== value.trim()) throw Error("Invalid " + key);
  return value;
}

function expiry(value) {
  if (!/^\d{4}-\d\d-\d\d$/.test(value) || new Date(value + "T00:00:00Z").toISOString().slice(0,10) !== value) {
    throw Error("Use an expiry date in YYYY-MM-DD format");
  }
  return value;
}

function update(db, command, record) {
  const get = key => field(record, key);
  if (command === "register") {
    const id = get("source");
    const previous = db.prepare("SELECT version FROM sources WHERE id=? AND active=1").get(id);
    if ((previous?.version ?? null) !== (record.replaces ?? null)) throw Error("Current source version mismatch");
    db.prepare("UPDATE sources SET active=0 WHERE id=?").run(id);
    db.prepare("INSERT INTO sources VALUES(?,?,?,?,1)").run(id,get("version"),get("owner"),get("locator"));
    return;
  }
  const id = get("claim");
  if (command === "propose") {
    const kind = get("kind");
    const play = get("play");
    if (!["Work contribution","Measured outcome","Practice"].includes(kind) || !/^P0[1-7]$/.test(play)) throw Error("Invalid kind or play");
    db.prepare(`INSERT INTO claims(id,source,version,play,kind,wording)
      VALUES(?,?,?,?,?,?)`).run(id,get("source"),get("version"),play,kind,get("wording"));
    return;
  }
  const row = db.prepare(`SELECT c.*, s.active FROM claims c JOIN sources s
    ON c.source=s.id AND c.version=s.version WHERE c.id=?`).get(id);
  if (!row) throw Error("Unknown claim");
  if (command === "withdraw") {
    db.prepare("INSERT INTO decisions(claim,audience,approved,reviewer,reference) VALUES(?,?,0,?,?)")
      .run(id,get("audience"),get("reviewer"),get("reference"));
    return;
  }
  if (!row.active || row.retired) throw Error("Claim is no longer current");
  if (command === "flag") {
    db.prepare("INSERT INTO flags(claim,reason) VALUES(?,?)").run(id,get("reason"));
    db.prepare("UPDATE claims SET retired=1 WHERE id=?").run(id);
    return;
  }
  if (command === "verify") {
    if (row.verification) throw Error("Already verified");
    db.prepare("UPDATE claims SET reviewer=?, verification=? WHERE id=?").run(get("reviewer"),get("reference"),id);
    return;
  }
  if (command !== "approve" || !row.verification) throw Error("Approval requires a verified claim");
  if (get("wording") !== row.wording) throw Error("Approved wording differs from the claim");
  const citation = new URL(get("citation"));
  if (citation.protocol !== "https:" || citation.username || citation.password) throw Error("Supply the cleared HTTPS citation");
  db.prepare("INSERT INTO decisions(claim,audience,approved,reviewer,reference,citation,until) VALUES(?,?,1,?,?,?,?)")
    .run(id,get("audience"),get("reviewer"),get("reference"),citation.href,expiry(get("expires")));
}

// Only the trusted host selects the directory, operation and audience.
export function runFactory(dir, command, input = {}) {
  if (command === "init") mkdirSync(dir, {mode: 0o700});
  const info = statSync(dir);
  if (!info.isDirectory() || (info.mode & 0o077) || (process.getuid && info.uid !== process.getuid())) {
    throw Error("Use an owner-only directory");
  }
  const release = command === "retrieve";
  const db = new DatabaseSync(join(dir,"knowledge.sqlite"), {readOnly: release});
  try {
    db.exec("PRAGMA foreign_keys=ON; PRAGMA busy_timeout=5000");
    if (release) {
      return db.prepare(`SELECT c.kind, c.wording, d.citation FROM claims c
        JOIN sources s ON s.id=c.source AND s.version=c.version AND s.active=1
        JOIN decisions d ON d.claim=c.id AND d.audience=?
        WHERE c.play=? AND c.retired=0 AND c.verification IS NOT NULL
          AND d.seq=(SELECT MAX(latest.seq) FROM decisions latest WHERE latest.claim=c.id AND latest.audience=d.audience)
          AND d.approved=1 AND d.until>=date('now')
        ORDER BY c.id`).all(field(input,"audience"),field(input,"play")).map(row => ({...row}));
    }
    db.exec("BEGIN IMMEDIATE");
    try {
      if (command === "init") db.exec(schema);
      else update(db, command, input);
      db.exec("COMMIT");
    } catch (err) {
      db.exec("ROLLBACK");
      throw err;
    }
  } finally {
    db.close();
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [command, directory, ...rest] = process.argv.slice(2);
  try {
    if (!command || !directory || rest.length) throw Error("Usage: node knowledge.mjs <operation> <private-directory>");
    const result = runFactory(directory, command, command === "init" ? {} : JSON.parse(readFileSync(0,"utf8")));
    if (result) process.stdout.write(JSON.stringify(result) + "\n");
  } catch (err) {
    process.stderr.write(err.message + "\n");
    process.exitCode = 1;
  }
}
