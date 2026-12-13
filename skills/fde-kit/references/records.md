# Local records

Run with Node 20+ from the installed skill directory. Use an approved absolute
path outside the repository and managed skill folders. Never share state between
organizations. Replace the example codes and path.

```sh
node scripts/fde.mjs init /approved/org-a/pilot.json org-a pilot Validate
node scripts/fde.mjs status /approved/org-a/pilot.json org-a pilot
node scripts/fde.mjs checklist
```

Init defaults to Discover and refuses to replace a file. Status is read-only.
Checklist prints CSV to stdout. Review all applicable controls with the owner.
Use the organization's access controls. Code matching detects accidental
mix-ups and does not provide authentication.

After approval, edit the selected record using the host editor. Preserve
schema, version, earlier decisions and stable references. Back up the previous
file, verify no concurrent change and validate a staged copy before replacing
the original. On failure retain the original. Do not migrate unknown schemas.

Example fragment for an observed task with a synthetic reference

```json
{
  "evidence": {
    "observedTask": {
      "value": "Staff search three queues for one ticket",
      "source": "E-001",
      "date": "2026-01-10",
      "verified": true
    }
  },
  "blockers": ["Missing comparable timing sample"],
  "decisions": [
    {"id":"D-001","role":"Service owner","date":"2026-01-10","outcome":"Hold",
     "reason":"Samples differ","evidence":["E-001"],"next":"Repeat matched test"}
  ]
}
```

Use the exact field keys in the phase definitions. Record only sanitized
references. Never infer verification from a nonempty value. Hold, Stop and
Rollback remain blocking until a new human decision supersedes them. Preserve
failed tests as blockers until independently resolved. Status checks field
coverage only. A reviewer must examine quality, permissions and source validity.
