# Inventory

The project identifies its commercial site as WordPress on Beget. The recorded public deployment serves a temporary static page from Yandex Object Storage. `AGENTS.md:5`, `docs/ADR-0001-hosting.md:10`, `docs/DEPLOYMENT-STATE.md:69`

## Evidence scope

This inventory uses 11 permitted files. The deployment record is dated 2026-11-03 and the Beget audit is dated 2026-11-15. `docs/DEPLOYMENT-STATE.md:3`, `docs/research/2026-11-15-beget-data-audit.md:1`
Access judgments describe the dated evidence available for each operation. No live service was contacted for this report.
The 6th level-2 heading records the evidence scope. The 5 requested level-2 sections follow in order.
Captured Markdown length is 84 lines, including this line.

## Facts

- The repository describes its deliverable as a temporary Russian landing page with `index.html` and `error.html`. `AGENTS.md:5`
- The README identifies the original site as WordPress hosted by Beget before 2026-11-03. `README.md:6`
- The README records a backend outage and HTTP timeouts on 2026-11-03. `README.md:9`, `README.md:10`
- The hosting decision accepted on 2026-11-03 selected Yandex Object Storage for the temporary page. `docs/ADR-0001-hosting.md:3`, `docs/ADR-0001-hosting.md:10`
- The chosen static hosting has no PHP or MySQL runtime. `docs/ADR-0001-hosting.md:19`
- The deployment record places the website bucket and DNS zone in the client’s Yandex Cloud folder. `docs/DEPLOYMENT-STATE.md:15`
- The README lists registrar delegation as pending, while the deployment record says the .ru parent zone had applied the Yandex delegation. `README.md:34`, `docs/DEPLOYMENT-STATE.md:10`
- The zone apex points to the Object Storage website endpoint. `docs/DEPLOYMENT-STATE.md:30`
- The mail records continued to use Beget. `docs/DEPLOYMENT-STATE.md:31`, `docs/DEPLOYMENT-STATE.md:76`
- The deployment record reports HTTPS 200 and an HTTP 301 redirect for `planeta-autostekla.ru`. `docs/DEPLOYMENT-STATE.md:40`
- GitHub Actions publishes static files to the bucket on pushes to `main` or manual dispatch. `.github/workflows/deploy.yml:3`, `.github/workflows/deploy.yml:5`, `.github/workflows/deploy.yml:33`
- The deployment record identifies a successful CI run and an HTTP 200 after publication. `docs/DEPLOYMENT-STATE.md:65`
- The certificate watchdog can attach an issued certificate to the bucket and check the HTTPS response. `scripts/cert-watchdog.sh:18`, `scripts/cert-watchdog.sh:21`, `scripts/cert-watchdog.sh:24`
- The repository documents local WordPress agent skills. Their installation supplied guidance without installing software on Beget. `docs/AGENT-SKILLS.md:4`, `docs/AGENT-SKILLS.md:17`
- The Beget audit authenticated through SSH to an account rooted at the similarly spelled `planeta-avtostekla.ru/public_html`. `docs/research/2026-11-15-beget-data-audit.md:10`, `docs/research/2026-11-15-beget-data-audit.md:18`
- That accessible directory contained a Beget placeholder. The audit found no WordPress markers or database dumps in the area it could search. `docs/research/2026-11-15-beget-data-audit.md:23`, `docs/research/2026-11-15-beget-data-audit.md:24`, `docs/research/2026-11-15-beget-data-audit.md:25`
- Under the correct domain, `planeta-autostekla.ru`, the uploads path resolved, but directory permissions prevented an inventory of the site tree. `docs/research/2026-11-15-beget-data-audit.md:28`, `docs/research/2026-11-15-beget-data-audit.md:30`, `docs/research/2026-11-15-beget-data-audit.md:31`
- The deployment record calls the original data lost. The later Beget audit explicitly leaves that claim unconfirmed. `docs/DEPLOYMENT-STATE.md:75`, `docs/research/2026-11-15-beget-data-audit.md:85`

## Access

A **yes** records a demonstrated operation, **no** records a documented denial or unavailable route, and **unknown** means the files do not establish the capability. The source column identifies the account or operation where that distinction matters.

| Capability | Evidenced? | Source |
|---|---|---|
| SSH | yes | Authenticated restricted Beget session. The correct site root remained inaccessible. `docs/research/2026-11-15-beget-data-audit.md:10`, `docs/research/2026-11-15-beget-data-audit.md:31` |
| FTP | unknown | The template defines FTP/FTPS fields. The audit records SSH as its sole authentication. `.env.example:14`, `docs/BEGET-ACCESS.md:14`, `docs/research/2026-11-15-beget-data-audit.md:8` |
| MySQL | no | On the audited route the client and socket existed, anonymous login was denied, and the audit reported empty DB credential fields. `docs/research/2026-11-15-beget-data-audit.md:36`, `docs/research/2026-11-15-beget-data-audit.md:37` |
| Beget panel | no | The auditor explicitly recorded that the panel and backup servers were inaccessible to it. `docs/research/2026-11-15-beget-data-audit.md:84` |
| WordPress admin | unknown | Successful dashboard login and account role have no evidence in files. |
| WP-CLI | unknown | The helpers expect an executable named `wp`. The skills record disclaims any verified WP-CLI execution. `docs/AGENT-SKILLS.md:37`, `docs/AGENT-SKILLS.md:39` |
| REST API | unknown | A reachable WordPress endpoint and an authenticated response have no evidence in files. |
| DNS | yes | The state file records registrar delegation and its effect in the parent zone. Present registrar login rights are unknown. `docs/DEPLOYMENT-STATE.md:8`, `docs/DEPLOYMENT-STATE.md:10` |
| S3/DNS providers | yes | Yandex Object Storage publication succeeded and a Yandex Cloud DNS zone was provisioned. The documented CI role is for storage. Current DNS editor access is unknown. `docs/DEPLOYMENT-STATE.md:15`, `docs/DEPLOYMENT-STATE.md:63`, `docs/DEPLOYMENT-STATE.md:65` |

## Stock WordPress tooling

| Mechanism | What it needs | What the project demonstrates |
|---|---|---|
| WP-CLI | A runnable `wp` executable, compatible CLI PHP and an accessible WordPress installation for site commands. | Restricted SSH worked. WP-CLI availability, target PHP version and safe access to the site tree are unverified. `docs/AGENT-SKILLS.md:36`, `docs/AGENT-SKILLS.md:37`, `docs/research/2026-11-15-beget-data-audit.md:31` |
| Application Passwords + REST API | A reachable WordPress REST route over HTTPS, Application Passwords enabled, and a WordPress user whose capabilities allow the operation. | The recorded HTTPS check reached static hosting. An application password and authenticated WordPress response have no evidence in files. `docs/DEPLOYMENT-STATE.md:39`, `docs/DEPLOYMENT-STATE.md:40` |
| Plugin/theme management | A working dashboard or WP-CLI with the required privileges, plus filesystem access for installation or updates. | Installed and active extensions are unknown. The repository lists agent skills, and live changes require separate approval. `docs/AGENT-SKILLS.md:17`, `docs/BEGET-ACCESS.md:33` |
| wp-config | Read access to the installation’s effective `wp-config.php` to identify configuration and database settings. | The audit found no config in the accessible placeholder directory and could not inspect the real site’s config. `docs/research/2026-11-15-beget-data-audit.md:24`, `docs/research/2026-11-15-beget-data-audit.md:36` |
| DB export | Access to the correct database, sufficient read privileges and an export tool or provider export facility. | Database authentication was unavailable. The audit found no existing dump in scope, and creating a dump requires authorization. `docs/research/2026-11-15-beget-data-audit.md:25`, `docs/research/2026-11-15-beget-data-audit.md:37`, `docs/BEGET-ACCESS.md:27` |

## Gaps

Each destination below is an existing project file that could hold the missing non-secret evidence.

1. **Correct WordPress root.** A dated authenticated listing of the correct domain’s site root is missing.
   Record the verified path, account scope and visible WordPress markers in `docs/BEGET-ACCESS.md`. The audit reached only the uploads-path check. `docs/research/2026-11-15-beget-data-audit.md:30`
2. **Runtime and WP-CLI.** Verified WordPress and PHP versions, WP-CLI availability and its target installation are missing.
   Record observed versions and execution context in `docs/DEPLOYMENT-STATE.md`. The compatibility note identifies the Beget versions as unknown. `docs/AGENT-SKILLS.md:36`
3. **Dashboard and REST access.** A verified admin role, the WordPress REST origin and a successful capability-scoped Application Password check are missing.
   Record the operation and redacted result in `docs/BEGET-ACCESS.md`. The recorded public origin serves the static site. `docs/ADR-0001-hosting.md:10`
4. **Extensions.** An inventory of active and inactive plugins and themes, including custom components, is missing.
   Record the inventory date and redacted findings in `docs/DEPLOYMENT-STATE.md`. The development guidance calls for this inventory before API selection. `docs/DEVELOPMENT.md:12`
5. **Database identity and access.** A verified association between the site config and a database, plus a successful read-only connection, is missing.
   Record the verification result in `docs/BEGET-ACCESS.md`. The template already defines connection fields. `.env.example:9`, `docs/research/2026-11-15-beget-data-audit.md:39`
6. **Recovery evidence.** A dated file-and-database backup for the correct site and an observed restore result are missing.
   Record coverage, backup date and restore outcome in `docs/DEPLOYMENT-STATE.md`. The audit could not confirm available backup dates. `docs/research/2026-11-15-beget-data-audit.md:61`, `docs/DEVELOPMENT.md:22`

## Open questions

- Which Beget account can enumerate the correct site root, and what directory would an authenticated FTP/FTPS session expose?
- Which WordPress, PHP and database versions are present at that installation?
- Which plugins and themes are installed, which are active, and which contain project-specific changes?
- Which origin reaches WordPress, and which dashboard or REST operations can an authorized user perform there?
- Which database belongs to the site, and which tables and content remain readable?
- Which dated backups contain both the site files and their matching database, and has any such pair been restored successfully?
- Who currently holds authenticated registrar and Yandex Cloud DNS edit access?
