---
name: peoplesoft-dom
description: How PeopleSoft renders pages and which adapter to use. Use before writing or changing code that reads PeopleSoft frames, field IDs, page metadata, or form state in this extension.
---

# Reading the PeopleSoft DOM

## Start from the adapters

Use the shared helpers. Do not add new selectors to a feature when a helper already answers the question.

| Need | Helper |
|---|---|
| Classic, Fluid, or navigation collection | `detectUiModel` in `src/adapters/ps-page.ts` |
| The document that really holds the fields | `getTargetDocument`, or `getInspectorContentRoot` for inspector work |
| Menu, component, market from a URL | `parsePsUrl`; build one with `buildComponentUrl` |
| Page, component, tools release, database name | `collectPageMeta` |
| Element type checks | `isHtmlElement`, `isInput`, `isSelect`, `isTextarea` in `src/adapters/dom.ts` |
| Record, field, and occurrence from an ID | `parseRecField` in `src/features/field-inspector.ts` |

Elements in an iframe belong to another DOM realm, so `el instanceof HTMLElement` is false for them. That is why the
checks in `dom.ts` exist.

## Field IDs

A data field renders as `RECORD_FIELD`, with `$n` added when it repeats, for example `ZZ_PERSON_LAST_NAME$0`.

- The ID contains no page name. Page names come from `#pt_pageinfo`, when the environment emits it.
- Record and field names both contain underscores, so the split point is ambiguous. `inferRecordName` guesses from
  neighbouring IDs. Treat its result as a guess and return `undefined` instead of forcing an answer.
- `$n` is an HTML occurrence. It is not a scroll level, a buffer row number, or a rowset path. A level 2 row cannot be
  worked out from it.
- A page field name set by the developer can replace the `RECORD_FIELD` form, so some IDs match no record.

## Form state

- `ICSID`, `ICStateNum`, `ICElementNum`, and `ICAction` are hidden inputs on the page form. Window numbers vary
  (`win0`, `win1`), so find the form from the input (`ICStateNum.form`), as `src/features/trace.ts` does. Do not
  hard-code `win0`.
- `ICSID` is a session token. Report whether it is present, never its value.
- Posting an `ICAction` runs server PeopleCode and can save data. Only the trace feature posts, and only to the
  current origin. Anything new that posts needs explicit agreement first.

## Classic, Fluid, and frames

- Classic content is normally inside the `TargetContent` frame (`#ptifrmtgtframe`).
- Fluid renders in the top document. Structure is nested group boxes with `ps_box-*` classes, and delivered utility
  classes start with `psc_`.
- A Classic component can open inside Fluid navigation, and modals are further iframes. Test both.

## Before finishing

1. Add a synthetic fixture for each UI model the change touches. Use `ZZ_` names and no text from a real system.
2. Test an element from inside an iframe, a repeated field (`$1`), and an ID whose record cannot be inferred.
3. State in the change summary that fixtures are not proof of compatibility with a real PeopleTools 8.62 system.
4. Run `/browser-parity`.
