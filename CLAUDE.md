@AGENTS.md

# Claude Code notes

`AGENTS.md` above holds the rules for this repository. This file adds how the extension relates to PeopleSoft
development work, and which skill to use.

## What this repository can and cannot see

The extension sees what PeopleSoft renders in the browser (PIA HTML, frames, form state). It does not read PeopleTools
metadata and it never changes PeopleSoft definitions. Work on a PeopleSoft object itself belongs in the customer's own
private tooling and change process, not here.

| Question | Where the answer comes from |
|---|---|
| What is on the page in front of the user? | This extension, or its adapters in `src/adapters/ps-page.ts` |
| What are a record's real keys, a page's real occurs levels, or a component's security? | Metadata in the customer's environment. The DOM cannot prove these. |
| How should a PeopleSoft object be designed or reviewed? | The prompt pack in `agents/` |

This repository is public. Never commit site names, customer object names, exported definitions, PeopleCode from a real
system, connection details, or material extracted from Oracle software. Use synthetic `ZZ_` names in examples.

## Skills

- `/peoplesoft-dom`: before writing or changing code that reads PeopleSoft page structure.
- `/peoplesoft-handoff`: to turn something seen on a page into a specification a PeopleSoft developer can act on.
- `/browser-parity`: before calling a browser-facing change finished.

## PeopleSoft rules for generated snippets, prompts, and advice

- Never suggest SQL `INSERT`, `UPDATE`, or `DELETE` against PeopleTools metadata tables. Definitions change through
  Application Designer, the delivered PIA pages, or a supported migration.
- To extend a delivered component, consider configuration first (Page and Field Configurator, Drop Zones), then Event
  Mapping with a custom application class. Modify a delivered object only when those cannot meet the need, and say why.
- State the event and the row context a snippet needs. Prefer `Rowset`, `Row`, `Record`, and `Field` objects to
  positional functions such as `FetchValue`.
- Bind values in `SQLExec` and `CreateSQL`. Never concatenate user input into SQL.
- Think-time functions (for example `WinMessage` with a reply style, `DoModal`, `Prompt`) are not allowed in
  `SavePreChange`, `Workflow`, `SavePostChange`, or `RowSelect`. Check the 8.62 PeopleCode documentation for the
  full list.
- Fluid pages are laid out with group boxes and style classes, so control position does not set the visual layout.
  Classic pages use control coordinates and page order. Detect which one applies before giving advice.
