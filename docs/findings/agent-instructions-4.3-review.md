# Agent instruction review — 4.3.0

Reviewed 2026-12-17. Scope: all 30 canonical prompts, the connector contract, the evaluation cases and the pack
documents. The three local templates were not changed. No installed-host, model or real-system test was run.

## What the review found

The pack was already strong on row grain, effective dates, security evidence and refusing to invent facts. It said much
less about changing PeopleSoft definitions and proving that a change worked.

| Gap | Change |
|---|---|
| Little advice on extending a delivered component | `design-component`, `assist-peoplecode` and `assist-fluid` now cover Page and Field Configurator, drop zones, and Event Mapping levels and sequence |
| Code on a component was treated as all the code that runs | `review-peoplecode-quality` asks about Event Mapping |
| Think-time rules were vague | The restricted events and common functions are named, with an OK-only message box as the valid exception and an omitted `WinMessage` style as the trap |
| A finished migration could pass as a proven one | `review-upgrade-migration` separates copy, build and compile, and lists the evidence for each |
| Destructive build settings were not mentioned | Alter choices that drop or truncate data, and the skip setting that leaves a record unaltered, are explained |
| "No rows" and "could not read" could be confused | A shared rule, plus an `unavailable` list in the connector contract |
| Nothing ruled out SQL changes to PeopleTools tables | A shared rule, with documented Oracle repairs left to the DBA or support owner |
| A screenshot could be read as a business rule | `design-functional-requirements` and `design-component` treat it as one user's result |
| UI tests keyed to field IDs were not flagged | `design-test-uat` explains what breaks them |

Smaller additions went into `assist-schema-mcp`, `review-security`, `review-data-correctness` and `guide-onboarding`. The
other prompts needed only the shared rules. No domain rule was removed.

## Sources

Every new statement about PeopleTools behavior was checked against public Oracle 8.62 documentation, listed in
`agents/SOURCES.md`. Most came from the HTML pages. The audit and Fluid layout statements came from search extracts of
the 8.62 guides. General practice, such as keeping exported project files unedited, is advice from this pack and not an
Oracle quotation.

Public documentation is the only accepted source for this pack. `agents/AGENTS.md` now says so.

## Evaluation

Eight cases were added, for 58 in total. Each tests one new rule and includes the mistake it should prevent. They are
rubrics: none has been run against a model, and the results template still marks every case as not run.

## Limits

- Structural checks prove that the files match. They do not prove that a model follows the instructions.
- Original source-review dates are unchanged, because the older statements were not checked again.
- The shared rules make each prompt slightly longer. The effect on cost or quality was not measured.
