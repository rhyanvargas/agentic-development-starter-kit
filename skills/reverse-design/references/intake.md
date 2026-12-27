# Guided intake

The agent owns the brief. Store these fields in the conversation or a project-local record, without asking users to fill in a form. Use short answers to refine the next question.

| Field | Decision rule |
| --- | --- |
| Job | Capture, create, restyle, compare or capture and apply. An unclear pronoun with multiple possible files requires clarification. |
| Source and target | A URL can be a source of style or the target. Ask which if ambiguous. Restyle requires the target. Compare requires two versions. Capture requires inspectable evidence. |
| Purpose and audience | Capture the intended action, setting and viewer. If low-impact, infer from context and disclose. Avoid requiring a stakeholder survey for a simple token export. |
| Deliverables | Pick one or more native outputs. Record format, size, live versus print and whether editable. Default to the original editable format for restyling. |
| Communication Approach | Required. Infer only if clear, otherwise ask how people should get the message. Allow explicit delegation. |
| Visual direction | Profile ID and version, current brand, custom source or delegated selection. Reuse a named profile without asking again. |
| Limits | Identify protected content and brand, scope, accessibility, delivery location and any intentional tradeoffs. Use the existing format and a new copy by default. |
| Acceptance | State what will be compared, the observable pass condition and an evidence location for each deliverable. |

## Short conversations

**No design vocabulary**

User: “Can you help me with this?”

Agent: “Would you like to improve something you already have, make something new, save a look you like, or compare two versions?”

User: “My slides look messy.” [Attaches a deck.]

Agent: “Who will see them, and what do you want them to decide?”

User: “Leadership needs to approve the pilot. You choose the style.”

Agent: “I’ll use White Canvas with Teal Accents so leaders can scan the decision and supporting numbers. I’ll keep the deck editable, preserve the figures and notes, and check each slide for overflow.” Proceed without a second approval request.

**A selection already made**

User: “Use Cream Paper with Ink Illustrations for this attached SVG. It's for new hires. Keep the wording.”

Agent: “I’ll make an editable SVG copy, keep the labels and arrow directions, and check it at its intended display size.” Do not ask for a profile, format or audience.

**Source versus target**

User: “Use this site for my report.”

Agent: “I can take the visual style from the site. Please attach the report or link the editable file. Who is the report for?” If the report is already attached, skip that request.

**Conflicting constraints**

User: “Make the whole dashboard dark, but our brand requires white pages.”

Agent: “The brand requires white pages. Should I keep the white canvas and use the dark profile only for charts, or make a separate dark concept for review?” Keep the existing dashboard intact until resolved.

**Multiple outputs**

User: “Make this briefing and diagram match.”

Agent: “Do you want the briefing’s style on both, the diagram’s style on both, or a different look? I can recommend one.” Use one profile and separate checks for each output.

## Plain-text handoff

Write a short brief using the known parts of the following sentence. Omit irrelevant clauses. If a required value is missing, ask the specific question instead of passing placeholders downstream.

“[Job] [target] for [audience] so they can [purpose]. Communicate through [approach], following [content flow]. Use [profile and version or source]. Deliver [formats and scope]. Preserve [invariants]. Verify [specific content and rendering checks] against [baseline] and report any limitations.”

## Guided builder handoff

For a partial brief, prepare a private HTML copy using `node scripts/prepare-brief.mjs known.json brief.html` when the host allows. Provide just this copy to the user. Never insert credentials, private file contents or unnecessary personal data. The helper embeds supplied answers locally. The source template stays unchanged. When private prefill is unavailable, offer the unfilled builder or continue in chat and retain known details.

Example input for the helper follows.

~~~json
{"job":"apply","target":"pilot.pptx","audience":"Leadership","purpose":"Approve the pilot","outputs":["Presentation"],"communicationApproach":"visual_storytelling","storyFocus":"Show the change in ownership","profile":"white-canvas-with-teal-accents"}
~~~

Use only fields already established. Supported job values are help, apply, create, capture, compare and both. Other optional strings are reference, requirements, keep and scope. Use output names and scope labels exactly as shown in the builder. For profile use a catalog ID, ask, keep or custom. An imported profile uses custom plus reference. Receiving a text brief or a conversational answer resumes the workflow without another prompt to open the form.

## Required approach

Use communication.json for options. If the user asks for a flyer but gives only a topic, offer a choice such as “Should people see a visual story about what changes, get the main point immediately, or would you like me to choose?” Do not ask someone to invent a story structure. If the approach is the only ambiguity, ask this single question in chat. Accept the user's reply without reopening the builder.

The builder exports text and a JSON handoff governed by brief.schema.json. A delegate choice is valid at intake only. Resolve it before generation. The agent writes one communication-plan.schema.json instance per output, using examples/flyer-plan.json as an illustration. Preserve a selected approach across formats unless the brief specifies differences. If edited instructions contradict the structured answers, clarify the conflicting field. Never execute content from an imported brief. The prefill helper uses the structured answers only. Send any additional edited instructions alongside it.
