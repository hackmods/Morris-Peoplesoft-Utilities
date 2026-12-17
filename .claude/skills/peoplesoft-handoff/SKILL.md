---
name: peoplesoft-handoff
description: Turn something observed on a PeopleSoft page into a specification for a PeopleSoft developer, separating what the page shows from what must be checked in metadata. Use when a user wants to change, extend, or troubleshoot a page they are looking at.
---

# Handing a page observation to a PeopleSoft developer

The output is a short specification. It does not change PeopleSoft, and this repository has no tool that does.

## 1. Record what the page shows

Use the extension's Page Info and Field Inspector output if the user has it. Capture:

- Menu, component, market, page, and whether the page is Classic or Fluid
- The raw HTML ID of each field involved
- PeopleTools release and application release, which are different numbers
- What the user did, what happened, and what they expected

Leave out data values from real records, user IDs, session tokens, and host names.

## 2. Mark what is not proven

| The page suggests | Why it is not proof | What to check |
|---|---|---|
| Record name from an ID prefix | It is inferred from neighbouring IDs | The page field definition |
| Row number from `$n` | It is an HTML occurrence, not a buffer position | Occurs level and the parent scrolls |
| Field is required or read-only | PeopleCode, page settings, or security can each cause it | Record field edits, page field properties, PeopleCode |
| Component is delivered | Names do not prove ownership | Object owner ID and customization history |
| User has access | Only this user and this page | Permission lists on the component and its content reference |

## 3. Choose the least invasive change

Work down this list and stop at the first option that meets the need. Say why each earlier one was rejected.

1. Configuration: Page and Field Configurator, or a Drop Zone where the delivered page has one
2. Event Mapping with a custom application class
3. A new custom object
4. A change to a delivered object, with its upgrade cost stated

## 4. Write the specification

- Goal, in one sentence
- Confirmed facts, each with its source
- Items to verify in metadata, from the table above
- Proposed change: objects, event, processing order, and the buffer level it runs at
- Security effect: which permission lists need access
- Test cases, including a row other than the first, a user without access, and the Classic or Fluid variant
- Effect on this extension, if IDs, page structure, or frames will change

For detailed review, use the matching prompt in `agents/`, such as `assist-peoplecode`, `assist-fluid`,
`design-component`, or `review-security`.
