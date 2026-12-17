# Source ledger

Reviewed 2026-10-14. These are source references, not a compatibility certification or copies of Oracle manuals. Verify target patch/application evidence before asserting delivered behavior. Workflow guidance is authored for this pack; the sources establish terminology and feature context.

- **catalog** — [PeopleTools 8.62 PeopleBooks catalog](https://docs.oracle.com/cd/G23955_01/psft/index.html)
- **query** — [PeopleTools 8.62 Query](https://docs.oracle.com/cd/G41076_01/psft/pdf/pt862tpsq-b112025.pdf)
- **peoplecode** — [PeopleTools 8.62 PeopleCode Developer's Guide](https://docs.oracle.com/cd/G41076_01/psft/pdf/pt862tpcd-b112025.pdf)
- **api** — [PeopleTools 8.62 Rowset class methods](https://docs.oracle.com/cd/G23954_01/pt862pbr1/eng/pt/tpcr/RowsetClassMethods-c07c55.html)
- **ae** — [PeopleTools 8.62 Application Engine](https://docs.oracle.com/cd/G41076_01/psft/pdf/pt862tape-b112025.pdf)
- **ci** — [PeopleTools 8.62 Component Interfaces](https://docs.oracle.com/cd/G41076_01/psft/pdf/pt862tcpi-b112025.pdf)
- **ib** — [PeopleTools 8.62 Integration Broker](https://docs.oracle.com/cd/G41076_01/psft/pdf/pt862tibr-b112025.pdf)
- **security** — [PeopleTools 8.62 row-level and Query security records](https://docs.oracle.com/cd/G23954_01/pt862pbr1/eng/pt/tsec/DefiningRow-LevelSecurityandQuerySecurityRecords-c077b2.html)
- **fluid** — [PeopleTools 8.62 Fluid User Interface Developer's Guide](https://docs.oracle.com/cd/G41076_01/psft/pdf/pt862tflu-b112025.pdf)
- **scheduler** — [PeopleTools 8.62 Process Scheduler](https://docs.oracle.com/cd/G23955_01/psft/pdf/pt862tprs-b042025.pdf)
- **reporting** — [PeopleTools 8.62 BI Publisher](https://docs.oracle.com/cd/G23955_01/psft/pdf/pt862txml-b042025.pdf)
- **workflow** — [PeopleTools 8.62 Workflow Technology](https://docs.oracle.com/cd/G23955_01/psft/pdf/pt862twfl-b042025.pdf)
- **ptf** — [PeopleTools 8.62 Test Framework](https://docs.oracle.com/cd/G23955_01/psft/pdf/pt862tptf-b042025.pdf)
- **lifecycle** — [PeopleTools 8.62 Lifecycle Management](https://docs.oracle.com/cd/G23955_01/psft/pdf/pt862tlcm-b042025.pdf)
- **wcag** — [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- **copilot** — [Visual Studio Copilot prompt files](https://learn.microsoft.com/en-us/visualstudio/ide/copilot-chat-context?view=vs-2022)
- **codex** — [Official OpenAI skill documentation](https://learn.chatgpt.com/docs/build-skills)
- **claude** — [Claude Code skills](https://code.claude.com/docs/en/skills)
- **claude-agents** — [Claude Code custom agents](https://code.claude.com/docs/en/sub-agents)
- **cursor** — [Cursor rules](https://prod.cursor.com/docs/rules)
- **accessibility** — [PeopleTools 8.62 Accessibility Guide](https://docs.oracle.com/cd/G23955_01/psft/pdf/pt862tacs-b042025.pdf)
- **approvals** — [FSCM 9.2.056 Approval Framework configuration example (confirm target application/PUM)](https://docs.oracle.com/en/applications/peoplesoft/financials-and-supply-chain-management/9.2.056/application-fundamentals/configuring-approval-framework-business-requests.html)

The approvals reference is an application example at the named FSCM release, not a universal Tools configuration. Obtain the matching application/PUM documentation for local rules. WCAG mapping uses the standard agreed for the task; this pack does not certify legal conformance. Host installation guidance is version-sensitive and must be checked in the installed host.

Catalog status: source links reviewed; installed-host invocation, full behavioral evaluation, target compilation, UAT and real-system checks not run. Limited canonical-prompt trials are recorded separately in the 4.2.0 review report; they do not certify the pack.

Added source context on 2026-10-15 (existing per-prompt review dates are retained):

- **search** — [PeopleTools 8.62 Search Technology](https://docs.oracle.com/cd/G41076_01/psft/pdf/pt862tpst-b112025.pdf): source types, document security and indexing administration. New workflow/evaluation cases are authored guidance, not Oracle certification.
- **portal** — [PeopleTools 8.62 Portal Technology](https://docs.oracle.com/cd/G23955_01/psft/pdf/pt862tprt-b042025.pdf): portal registry and branding context. The public Oracle index/search extract was available; direct PDF retrieval was unavailable during this review. Confirm full target-patch details before applying a configuration change.

Added source context on 2026-12-17 (existing per-prompt review dates are retained; only the named sections were read):

- **thinktime** — [PeopleTools 8.62 restrictions on method and function use](https://docs.oracle.com/cd/G41075_01/pt862pbr3/eng/pt/tpcd/UnderstandingRestrictionsonMethodandFunctionUse-074a94.html)
- **pccompile** — [PeopleTools 8.62 compiling all PeopleCode programs](https://docs.oracle.com/cd/G41075_01/pt862pbr3/eng/pt/tpcd/CompilingAllPeopleCodeProgramsatOnce-0749da.html)
- **eventmapping** — [PeopleTools 8.62 mapping application class PeopleCode to component events](https://docs.oracle.com/cd/G41075_01/pt862pbr3/eng/pt/tprt/MappingApplicationClassPeopleCodeToComponentEvents.html)
- **dropzones** — [PeopleTools 8.62 configuring drop zones](https://docs.oracle.com/cd/G41075_01/pt862pbr3/eng/pt/tapd/ConfiguringDropZones.html)
- **alter** — [PeopleTools 8.62 altering tables](https://docs.oracle.com/cd/G41075_01/pt862pbr3/eng/pt/tapd/AlteringTables-0775f0.html)
- **projectcopy** — [PeopleTools 8.62 copying projects](https://docs.oracle.com/cd/G41075_01/pt862pbr3/eng/pt/tlcm/CopyingProjects-077379.html)
- **datamanagement** — [PeopleTools 8.62 Data Management (DDDAUDIT and SYSAUDIT)](https://docs.oracle.com/cd/G41076_01/psft/pdf/pt862tadm-b112025.pdf)

The Data Management and Fluid statements added in 4.3.0 were checked against search extracts of the 8.62 guides, not a full reading.
