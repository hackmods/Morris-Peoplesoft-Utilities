# What agents need to know about PeopleSoft pages

General lessons from preparing Claude Code guidance for this repository, December 2026. They come from reading this
repository's code and from PeopleSoft development practice. They were not tested on a live PeopleTools 8.62 system.

The working instructions are in `CLAUDE.md` and `.claude/skills/`. This page records why they say what they say.

## The page is not the definition

Most wrong advice about a PeopleSoft page comes from reading more out of the HTML than it contains.

| Common assumption | What is true |
|---|---|
| A field ID contains the page name | The usual form is `RECORD_FIELD`. Page information comes from `#pt_pageinfo`, if the environment emits it |
| `$2` is row 2 of the scroll | It is a position in the HTML. It shows neither the scroll level nor the row in the component buffer |
| An ID can always be split into record and field | Both names can contain underscores, so the split can be ambiguous. `inferRecordName` gives a guess |
| The form is always `win0` | The window number varies. Find the form from a field inside it |
| A read-only field is set that way on the page | PeopleCode, page settings and security can each cause it |
| PeopleTools 8.62 is the application version | The tools release and the application release are different numbers |

So a page observation is a starting point. Keys, occurs levels, edits, PeopleCode and security have to be confirmed in
the metadata of the customer's own environment. `/peoplesoft-handoff` keeps the two apart.

## Where changes belong

- This extension reads pages. It does not change PeopleSoft definitions, and it should not start to.
- Tools that change definitions need database access, a change process and approvals. They belong in the customer's
  private tooling, not in a public browser extension.
- For any change to delivered behavior, consider in this order: configuration, Event Mapping, a custom object, and
  last a change to the delivered object.

## What a PeopleSoft change can break here

Tell PeopleSoft developers that these affect the extension and any automated page test:

- renaming a record or field, or moving a field to another record, which changes IDs
- giving a page field its own name, which can replace the `RECORD_FIELD` form
- moving a component from Classic to Fluid, which changes frames and structure
- opening content in a modal, which adds an iframe with its own DOM realm

## Writing instructions for agents

- Put rules that always apply in `AGENTS.md`, and steps for one kind of task in a skill. Agents then load only what they
  need.
- Import `AGENTS.md` from `CLAUDE.md` instead of copying it, so the two cannot drift apart.
- Name the helper to use. "Use `getTargetDocument`" works better than "handle frames correctly".
- Ask for the limits of a check with its result. A passing fixture is not proof for a real system, and a command that
  ended without an error is not proof that it did the work.
- Have a fresh reviewer look for failures in anything risky. The author's own summary is a claim, not evidence.
- Keep site names, real object names and vendor material out of this repository, in examples and in commit messages.
