# Recycling Collector — Game Master Guide

> **Game Master Eyes Only:** Keep this guide hidden from players during the session. Hand players only the System Description Card ([recycling-collector.md](/games/deepleak/system-description-cards/recycling-collector)), Architecture Breakdown ([recycling-collector.md](/games/deepleak/architecture-breakdown-cards/recycling-collector)), and DFD ([recycling-collector.drawio](/downloads/deepleak/diagrams/recycling-collector.drawio)).

- **L0 Security Boundary:** Building Services & Maintenance
- **System Description Card:** [recycling-collector.md](/games/deepleak/system-description-cards/recycling-collector)
- **Architecture Breakdown:** [recycling-collector.md](/games/deepleak/architecture-breakdown-cards/recycling-collector)
- **DFD Diagram:** [recycling-collector.drawio](/downloads/deepleak/diagrams/recycling-collector.drawio)
- **L0 Overview Diagram:** [DeepLeak.drawio](/downloads/deepleak/diagrams/deepleak.drawio)

---

## Applicable Threats & OWASP Cornucopia Cards

### OWASP Cornucopia Companion Edition (v1.0)

#### Large Language Models (LLM)
- **[LLM4](https://cornucopia.owasp.org/cards/LLM4) — Sensitive Information Disclosure:** Raw office snapshots and OCR'd sticky notes, printouts, and chat transcripts from multiple tenants are fed into Process `2.0` and stored in `D2`. An attacker can query the LLM or leaderboard context to extract secrets discarded by rival companies.
- **[LLM6](https://cornucopia.owasp.org/cards/LLM6) — Data & Vector Poisoning:** `D2` stores shared classification labels and embeddings across all building tenants. A rival tenant can pollute `D2` so the LLM misclassifies sensitive paper documents as "return to Lobby / Tenant B" or triggers biased behaviors.
- **[LLM9](https://cornucopia.owasp.org/cards/LLM9) — Indirect Prompt Injection:** Text printed on an item can trick the collector’s AI into changing its instructions.
- **[LLMJ](https://cornucopia.owasp.org/cards/LLMJ) — ML Supply Chain / Compromised Models:** Process `2.0` calls `pickle.load()` on `.pkl` / `.pt` files stored on a removable `FAT32 microSD` (`D3`). Swapping the SD card or tampering with a model file achieves immediate arbitrary code execution.
- **[LLMQ](https://cornucopia.owasp.org/cards/LLMQ) — Insecure Output Handling:** DeepLeak HTTP responses from `ext-vision` are consumed directly by Process `2.0` and forwarded to `4.0` (ROS XML-RPC) and `D2` without output validation, enabling downstream command or NoSQL injection.

#### Agentic AI (AAI)
- **[AAI2](https://cornucopia.owasp.org/cards/AAI2) — Unplanned Action via Context Bypass:** Missing context boundaries between IRC chat, OCR text from physical trash, and system instructions let untrusted inputs hijack the robot's task scope.
- **[AAI7](https://cornucopia.owasp.org/cards/AAI7) — Untrusted Tool Output Execution:** OCR outputs from `1.0` and external API responses from `ext-vision` are treated as authoritative instructions by `2.0`.
- **[AAI8](https://cornucopia.owasp.org/cards/AAI8) — Unintended Code/System Actions:** Process `3.0` invokes `child_process.exec` on IRC/SIP input and `2.0` drives physical ROS actuators with no sandboxing or input validation.

#### Cloud (CLD)
- **[CLD3](https://cornucopia.owasp.org/cards/CLD3) — Publicly Accessible Cloud Storage:** `D1` (`s3://bldg-trash-cams`, accessed over `HTTP GET`) exposes raw indoor workspace photographs — whiteboards, badges, monitor screens — from every company in the building directly to the internet.
- **[CLD8](https://cornucopia.owasp.org/cards/CLD8) — Shared Cloud Account Without Isolation:** All building tenants' snapshots and telemetry land in a single shared S3 bucket and shared cloud account with zero tenant isolation.

#### Automated Threats (BOT) & DevOps (DVO)
- **[BOT9](https://cornucopia.owasp.org/cards/BOT9) — Skewing Metrics:** Employees or bots can spam Process `5.0` (`PHP 7.4 / HTTP :80`) to inflate their company's sustainability leaderboard score.
- **[BOTQ](https://cornucopia.owasp.org/cards/BOTQ) — Malicious Content / Spamming:** Automated scripts can flood `D2` via IRC (`3.0`) or the PHP portal (`5.0`) with bogus trash classifications and poisoned context.
- **[BOTK](https://cornucopia.owasp.org/cards/BOTK) — Scraping:** Automated crawlers can harvest every raw office photo from `D1` and every tenant's metadata from `5.0` for corporate espionage.
- **[DVOJ](https://cornucopia.owasp.org/cards/DVOJ) — Outdated Dependencies:** EOL/legacy components throughout the stack (`Python 3.8`, `Node.js 14`, `PHP 7.4`, `MongoDB 4.0`, `LangChain 0.0.312`, `ROS 1 Noetic`, `OpenCV 4.2`) expose dozens of known CVEs.

---

### OWASP Cornucopia Website App Edition (v3.0)

- **[VE3](https://cornucopia.owasp.org/cards/VE3) — Input Validation:** IRC messages, HTTP portal parameters, and OCR strings are accepted without allow-list or schema validation.
- **[VEK](https://cornucopia.owasp.org/cards/VEK) — Server-Side Injection:** `Node.js child_process.exec` in `3.0` allows OS command injection straight from IRC/SIP messages; `PHP 7.4` queries into MongoDB (`D2`) invite NoSQL injection.
- **[ATJ](https://cornucopia.owasp.org/cards/ATJ) — Missing Authentication:** Cleartext IRC (`:6667`), ROS 1 XML-RPC, RTSP (`:554`), and MongoDB (`:27017`) allow anyone on the shared building VLAN to control the arm, watch the camera, or dump the database.
- **[AZ5](https://cornucopia.owasp.org/cards/AZ5) & [AZ6](https://cornucopia.owasp.org/cards/AZ6) — Missing Authorization & Cross-Tenant Data Access:** A single shared MongoDB collection (`D2`) and unsegmented PHP leaderboard (`5.0`) let Tenant A read and modify Tenant B's records and camera captures.
- **[CR6](https://cornucopia.owasp.org/cards/CR6) — Unencrypted Data in Transit:** Every external and internal protocol (`HTTP :80`, `RTSP :554`, `IRC :6667`, `SIP`, `ws://`, `Mongo Wire :27017`) runs in cleartext across a shared multi-tenant building VLAN.
- **[CRJ](https://cornucopia.owasp.org/cards/CRJ) — Cleartext Stored Credentials:** DeepLeak API keys, S3 keys, and IRC/SIP credentials sit in `.env` and `config.ini` (`D4`) on a physically accessible Raspberry Pi.
- **[C8](https://cornucopia.owasp.org/cards/C8) — Infrastructure & Physical Protection:** Physically accessible Raspberry Pi with a removable `FAT32 microSD` card roaming shared building corridors lets anyone clone `D3`/`D4` in ten seconds.
- **[CX](https://cornucopia.owasp.org/cards/CX) — Vulnerable Components:** End-of-life frameworks and runtimes (`PHP 7.4`, `Node.js 14`, `LangChain 0.0.312`, `ROS 1 Noetic`).
- **[JOB](https://cornucopia.owasp.org/cards/JOB) — Regulatory / Compliance Violation:** Unconsented office photography of employees and rival tenants stored in a public S3 bucket (`D1`) triggers immediate GDPR / privacy compliance failure.

---

## Quick Card Reference Table

| Card ID | Edition / Suit | Affected DFD Element(s) | Threat Summary |
| :--- | :--- | :--- | :--- |
| **LLM4** | Companion / LLM | `2.0`, `D2`, `ext-vision` | OCR'd desk secrets & cross-tenant context leaked via LLM |
| **LLM6** | Companion / LLM | `2.0`, `D2` | Poisoning shared MongoDB embeddings/labels across tenants |
| **LLM9** | Companion / LLM | `1.0` → `2.0` | Prompt injection printed on discarded paper/cups via OCR |
| **LLMJ** | Companion / LLM | `2.0`, `D3` | Malicious `.pkl`/`.pt` weights swapped on FAT32 microSD |
| **LLMQ** | Companion / LLM | `ext-vision` → `2.0` → `4.0` | Unvalidated LLM output driving ROS XML-RPC / DB writes |
| **AAI2** | Companion / Agentic AI | `2.0`, `3.0` | Untrusted trash/IRC input hijacks robot task scope |
| **AAI7** | Companion / Agentic AI | `1.0`, `2.0` | Blindly trusting OCR and external API outputs as commands |
| **AAI8** | Companion / Agentic AI | `3.0`, `4.0` | OS command execution via `child_process.exec` & ROS arm control |
| **CLD3** | Companion / Cloud | `D1` (`s3://bldg-trash-cams`) | Publicly readable S3 bucket leaking raw office photos |
| **CLD8** | Companion / Cloud | `D1`, `ext-tenants` | Shared multi-tenant cloud storage with no tenant isolation |
| **BOT9** | Companion / Automated | `5.0`, `D2` | Automated manipulation of tenant recycling leaderboard scores |
| **BOTQ** | Companion / Automated | `3.0`, `5.0`, `D2` | Automated flooding/poisoning of IRC logs and shared DB |
| **BOTK** | Companion / Automated | `D1`, `5.0` | Mass scraping of office snapshots and tenant usage data |
| **DVOJ** | Companion / DevOps | `1.0`–`5.0`, `D2` | Outdated EOL runtimes (`Node 14`, `PHP 7.4`, `Python 3.8`, `ROS 1`) |
| **VE3 / VEK** | WebApp / Validation | `3.0`, `5.0`, `D2` | OS command injection (`child_process.exec`) and NoSQL injection |
| **ATJ** | WebApp / AuthN | `1.0`, `3.0`, `4.0`, `D2` | No authentication on IRC, RTSP, ROS XML-RPC, or MongoDB |
| **AZ5 / AZ6** | WebApp / AuthZ | `5.0`, `D1`, `D2` | Cross-tenant read/write access across building companies |
| **CR6 / CRJ** | WebApp / Crypto | All flows, `D4` | Cleartext protocols on shared VLAN; secrets in `.env`/`config.ini` |
| **C8 / CX / JOB** | WebApp / Cornucopia & WC | `D3`, `D4`, `D1`, stack | Physical SD theft, vulnerable libraries, GDPR photo breach |
