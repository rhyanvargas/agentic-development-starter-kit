# Knowledge Factory pilot

Use this local exercise when an agent needs to answer: “What discovery evidence may I use with this audience?” A source is a pointer to a document, observation or data system. A claim is one exact statement supported by a particular source version. A reviewer checks the statement. A disclosure approver separately clears its wording, citation, audience and expiry.

## Run a first release

Requires Node 24 and a private directory on a POSIX filesystem. Run from the installed fde-kit folder. These invented records are exercise inputs. Run each line in order in the same shell.

```sh
pilot="$(mktemp -d)/discovery"
factory() { node scripts/knowledge.mjs "$1" "$pilot"; }
factory init
factory register <<'JSON'
{"source":"walkthrough","version":"1","owner":"Demo curator","locator":"demo://private/walkthrough"}
JSON
factory propose <<'JSON'
{"claim":"C1","source":"walkthrough","version":"1","play":"P01","kind":"Practice","wording":"In a simulated walkthrough I mapped the approval wait."}
JSON
factory verify <<'JSON'
{"claim":"C1","reviewer":"Demo verifier","reference":"demo://review/1"}
JSON
factory approve <<'JSON'
{"claim":"C1","wording":"In a simulated walkthrough I mapped the approval wait.","audience":"demo-interview","reviewer":"Demo approver","reference":"demo://clearance/1","citation":"https://example.org/practice","expires":"2099-12-31"}
JSON
factory retrieve <<'JSON'
{"audience":"demo-interview","play":"P01"}
JSON
factory withdraw <<'JSON'
{"claim":"C1","audience":"demo-interview","reviewer":"Demo approver","reference":"demo://withdrawal/1"}
JSON
factory retrieve <<'JSON'
{"audience":"demo-interview","play":"P01"}
JSON
```

The first query returns the labeled exercise with its citation. The second returns an empty list. An empty result means there is no cleared example for this request. Ask the curator for evidence. Never fill the gap from memory.

## Curate and correct

1. Register an authorized source pointer, version and accountable owner. Keep the underlying material in its approved system. For a changing dataset, record where to query it and identify a specific snapshot before verifying a claim.
2. Propose one claim per ID. Use **Work contribution** for an action, **Measured outcome** for a verified result with a baseline and scope, and **Practice** for learning. Select its relevant play.
3. Verify against the source. Record the reviewer and a private verification reference. For approval, the authorized reviewer must check the exact wording and confirm that the citation itself is suitable for the named audience. The date is inclusive in UTC.
4. If evidence is disputed, submit `flag` with the claim and reason. It immediately removes the claim from all audiences. After investigation, propose a fresh claim ID and repeat verification and approval. For an audience withdrawal, use `withdraw`. Later explicit reapproval is a new decision.
5. To supersede a source, use `register` with a fresh version and the previous version in `replaces`. Old claims drop out of retrieval in the same transaction. Re-review affected wording before releasing again.

Only the owner runs the curator commands. Treat the entire working directory, including database sidecar files, as private. Its filesystem boundary is the pilot's access control. A deployed agent would need a trusted host to authenticate the caller, fix the audience and play, and expose only the retrieval result. Giving an agent shell or database access would expose the underlying store. The pilot has no HTTP endpoint, vector index, model or persistent answer cache. Already exported answers require separate downstream withdrawal handling.

## Use the seven plays with this pilot

| Situation | Play | Decision or evidence |
|---|---|---|
| A stakeholder asks for a portfolio agent | P01 Discover | Identify the audience, decision and evidence they can use. Capture the engagement once. |
| Index everything or release selected wording? | P02 Architecture | Record the source boundary, decision and rejected alternative. |
| The team needs a first answer | P03 Pilot | Run the fixture above and keep input, expected result and actual result together. |
| Someone claims disclosure controls work | P04 Validate | Compare work, private and practice cases, then withdraw the work example and repeat. |
| A source, audience or permission changes | P05 Govern | Identify the approver and test the changed permission before reuse. |
| A stale answer is reported | P06 Operate | Withdraw or flag, query again, and check every downstream copy before resuming service. |
| A second team wants the same workflow | P07 Scale | Hand over the portable kit and have another engineer reproduce it with fresh fixtures. |
