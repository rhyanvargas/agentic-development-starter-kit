# CLARITY in an engagement

Read the prompts and situation map in `assets/clarity.json`. Use them at any phase. An active incident takes priority. Follow the approved response process. Before new access, tools or data use P05. Ask the engineer to confirm the phase. Play selection changes no release gate.

For example, someone asks for an assistant. Ask what happened the last time they tried the task. Find the person who can verify improvement. If the question is confusing, ask “Who would notice if this still took too long next week?” Separate that reviewer from the authorizer and operator. Leave a corrected sketch. Confirm the next action, owner and date. Invite one correction and record their words only with permission.

## Optional engagement index

Keep the index separate in approved storage. Never put personal records or customer examples in this package. Existing project schema 1 remains unchanged. Back up before editing. Never create a history from guesses.

```json
{
  "schema": 1, "org": "demo", "project": "pilot",
  "engagements": [{"id":"ENG-1","phase":"Validate","play":"P04"}],
  "actions": [{"id":"A-1","engagementId":"ENG-1","task":"Compare matched cases","owner":"Reviewer","due":"","status":"Open"}],
  "activities": [{"id":"L-1","actionId":"A-1","evidenceId":"E-1"}],
  "permissions": [{"id":"R-1","evidenceId":"E-1","version":"v1","audience":"Training","verified":true,"permission":"Pending","classification":"Private","reference":"","reviewedOn":""}]
}
```

From a local module call `reviewEngagements(index, org, project)` exported by `scripts/clarity.mjs`. Supply the expected scope independently. Dates use YYYY-MM-DD. Each promise has its own permanent ID. Status is Open, In progress, Blocked, Done or Cancelled. Link activity to the action and reference the source evidence. Leave unmeasured results unknown.

Keep one current permission per evidence version and audience. Withdraw old approval when changing wording, audience, source or result. Revoked overrides earlier approval. Verified evidence alone remains private. Even an Approved, Cleared extract with an approval reference and review date requires a human to check the current authorization and exact text. This structural review cannot validate permission or publish content.
