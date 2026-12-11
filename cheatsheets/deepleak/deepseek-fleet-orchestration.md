# DeepLeak – Fleet Orchestration System — Game Master Guide

> **Game Master Eyes Only:** Keep this guide hidden from players during the session. Hand players only the System Description Card ([DeepLeak-fleet-orchestration.md](/games/deepleak/system-description-cards/deepseek-fleet-orchestration)), Architecture Breakdown ([DeepLeak-fleet-orchestration.md](/games/deepleak/architecture-breakdown-cards/deepseek-fleet-orchestration)), and DFD ([DeepLeak-fleet-orchestration.drawio](/downloads/deepleak/diagrams/deepseek-fleet-orchestration.drawio)).

- **L0 Security Boundary:** IT Infrastructure
- **System Description Card:** [DeepLeak-fleet-orchestration.md](/games/deepleak/system-description-cards/deepseek-fleet-orchestration)
- **Architecture Breakdown:** [DeepLeak-fleet-orchestration.md](/games/deepleak/architecture-breakdown-cards/deepseek-fleet-orchestration)
- **DFD Diagram:** [DeepLeak-fleet-orchestration.drawio](/downloads/deepleak/diagrams/deepseek-fleet-orchestration.drawio)
- **L0 Overview Diagram:** [DeepLeak.drawio](/downloads/deepleak/diagrams/deepleak.drawio)

---

## Applicable Threats & OWASP Cornucopia Cards

### OWASP Cornucopia Companion Edition (v1.0)

#### Agentic AI (AAI) — *Full-Suite Control Plane Nightmare*
- **[AAI2](https://cornucopia.owasp.org/cards/AAI2) — Context Bypass:** Cross-robot telemetry and operator prompts share one unisolated context window in `2.0`.
- **[AAI3](https://cornucopia.owasp.org/cards/AAI3) — Reasoning Chain Corruption via Poisoned History:** Poisoned telemetry from a single hallway robot (`4.0` → `D1`) corrupts fleet-wide multi-step reasoning chains in `2.0`.
- **[AAI4](https://cornucopia.owasp.org/cards/AAI4) — Unbounded Tool Looping:** Recursive LangGraph agent loops repeatedly dispatch physical robots and exhaust cloud GPU/API budgets via `1.0` (`:11434`).
- **[AAI5](https://cornucopia.owasp.org/cards/AAI5) — Reasoning & Policy Disclosure:** Adversarial inputs extract fleet system prompts, security rules, and internal reasoning chains from `1.0`/`2.0`.
- **[AAI6](https://cornucopia.owasp.org/cards/AAI6) — Unauthorized Cross-Tenant Data Access:** `2.0` queries the shared all-tenant `ChromaDB` (`D1`) without tenant-scoped authorization.
- **[AAI7](https://cornucopia.owasp.org/cards/AAI7) — Untrusted Tool Output Execution:** Unvalidated telemetry returned by `3.0` / `4.0` from untrusted building robots is treated as authoritative orchestration state by `2.0`.
- **[AAI8](https://cornucopia.owasp.org/cards/AAI8) & [AAI9](https://cornucopia.owasp.org/cards/AAI9) — Unsandboxed Execution & Unauthorized Config Modification:** Mounting the `Docker Socket` (`5.0`) and exposing unrestricted MCP HTTP tools (`2.0`) allows agents or attackers to modify fleet policies, roles, and host containers.
- **[AAIX](https://cornucopia.owasp.org/cards/AAIX) — Malicious Multi-Step Cross-System Planning:** `2.0` can autonomously orchestrate a physical breach chain (e.g., *Disinfection Robot clears hallway → Robot Dog unlocks office door → Concierge mints RFID card → Supply Robot orders pallets of beer*) without detecting the hostile intermediate objectives!
- **[AAIJ](https://cornucopia.owasp.org/cards/AAIJ) — Blind Inter-Agent Trust:** Every downstream robot implicitly obeys plain HTTP / `SIP / ws://` directives from `3.0` with zero mutual authentication.
- **[AAIQ](https://cornucopia.owasp.org/cards/AAIQ) — Compromised Orchestration / Control Plane (Crown Jewel!):** Compromising DeepLeak hands an attacker instant, synchronized, building-wide physical command over all 17 robots at scale!
- **[AAIK](https://cornucopia.owasp.org/cards/AAIK) — High-Impact Operations Without Transactional Safeguards:** Safety-critical commands (UV-C disinfection, suction control, RFID badge minting, corporate purchasing, door unlocking) execute autonomously with zero human-in-the-loop approval.

#### Large Language Models (LLM)
- **[LLM2](https://cornucopia.owasp.org/cards/LLM2) — Model DoS:** Direct access to exposed `Ollama :11434` (`1.0`) allows attackers to saturate inference GPUs and paralyze the entire building.
- **[LLM3](https://cornucopia.owasp.org/cards/LLM3) — Overreliance on Hallucinations:** Hallucinated fleet schedules send the Disinfection Robot into occupied rooms or the Floor Scrubber into the server room.
- **[LLM4](https://cornucopia.owasp.org/cards/LLM4) & [LLM5](https://cornucopia.owasp.org/cards/LLM5) — Sensitive Disclosure & Multi-Tenant Privilege Escalation:** Shared `ChromaDB` (`D1`) and `PostgreSQL` (`D3`) leak cross-tenant telemetry, prompts, and fleet credentials.
- **[LLM6](https://cornucopia.owasp.org/cards/LLM6) — RAG Knowledge Base Poisoning:** Any robot's telemetry (`4.0`) can inject poisoned documents into `D1` (`ChromaDB :8001`), hijacking fleet-wide orchestration decisions.
- **[LLM7](https://cornucopia.owasp.org/cards/LLM7) & [LLMJ](https://cornucopia.owasp.org/cards/LLMJ) — Poisoned Training Data & Malicious Third-Party Models:** Pulling unverified `.pt`/GGUF weights and LoRAs over HTTP from `ext-hf` into `D2` (`s3://DeepLeak-models`) introduces sleeper backdoors or pickle RCE directly into the fleet brain.
- **[LLM8](https://cornucopia.owasp.org/cards/LLM8), [LLM9](https://cornucopia.owasp.org/cards/LLM9), [LLMX](https://cornucopia.owasp.org/cards/LLMX), [LLMQ](https://cornucopia.owasp.org/cards/LLMQ) & [LLMK](https://cornucopia.owasp.org/cards/LLMK) — Indirect Prompt Injection, MCP Abuse & Excessive Agency:** A single prompt injection ingested via *any* hallway robot's OCR or voice transcript reaches `4.0` → `D1` → `2.0` → `3.0` and commands the entire fleet!

#### Cloud (CLD), DevOps (DVO) & Automated Threats (BOT)
- **[CLD2](https://cornucopia.owasp.org/cards/CLD2), [CLD3](https://cornucopia.owasp.org/cards/CLD3), [CLD4](https://cornucopia.owasp.org/cards/CLD4) & [CLD6](https://cornucopia.owasp.org/cards/CLD6) — Cloud IAM, S3, Monitoring & Exposed APIs:** Overly permissive cloud roles, exposed `s3://DeepLeak-models` (`D2`), unauthenticated `:11434` / `:8001` / `:8000` APIs, and local-only `/var/log/agent.log` (`D4`) with no cloud audit alerts.
- **[CLD5](https://cornucopia.owasp.org/cards/CLD5), [CLDJ](https://cornucopia.owasp.org/cards/CLDJ), [DVO7](https://cornucopia.owasp.org/cards/DVO7) & [DVOQ](https://cornucopia.owasp.org/cards/DVOQ) — Compromised CI/CD & Secrets:** Compromising `GitHub Actions / Terraform` (`ext-cicd`) automatically promotes backdoored fleet orchestrator images and OTA firmware to every robot in production.
- **[CLD7](https://cornucopia.owasp.org/cards/CLD7) & [DVO5](https://cornucopia.owasp.org/cards/DVO5) — Container Escape:** Running pods with `Docker --privileged` and mounting the `Docker Socket` (`5.0`) lets any dashboard/LLM compromise escape directly onto the Kubernetes host node.
- **[CLD8](https://cornucopia.owasp.org/cards/CLD8), [CLD9](https://cornucopia.owasp.org/cards/CLD9), [CLDQ](https://cornucopia.owasp.org/cards/CLDQ) & [CLDK](https://cornucopia.owasp.org/cards/CLDK) — Shared Cloud Account Pivot & Root Control:** Shared AWS/K8s account with no isolation lets a compromise in any connected service pivot into DeepLeak and seize billing, identities, and recovery.
- **[DVO2](https://cornucopia.owasp.org/cards/DVO2) — Missing Build/Deployment Audit Trail:** No tamper-proof audit trail for OTA pushes (`5.0`) or agent decisions (`D4`).
- **[BOT2](https://cornucopia.owasp.org/cards/BOT2) & [BOTK](https://cornucopia.owasp.org/cards/BOTK) — Compute Abuse & Telemetry Scraping:** Exposed `Ollama :11434` becomes a free GPU cryptominer/LLM proxy for external bots, while scrapers dump all tenant telemetry from `ChromaDB :8001`.

---

### OWASP Cornucopia Website App Edition (v3.0)

- **[VEK](https://cornucopia.owasp.org/cards/VEK) — Server-Side Injection:** Unstructured parsing (`4.0`), GraphQL queries (`5.0`), and unvalidated MCP JSON-RPC payloads (`2.0` → `3.0`) expose SQL/command injection.
- **[AT5](https://cornucopia.owasp.org/cards/AT5) & [ATJ](https://cornucopia.owasp.org/cards/ATJ) — Missing Authentication:** Exposed `Ollama :11434`, `ChromaDB :8001`, `FastAPI :8000`, and cleartext robot HTTP endpoints lack authentication and mTLS.
- **[SM2](https://cornucopia.owasp.org/cards/SM2) & [SM9](https://cornucopia.owasp.org/cards/SM9) — Forged & Cleartext Session Tokens:** JWT signing secrets stored in `D3` (or leaked via GraphQL/HTTP) allow attackers to forge master admin tokens; tokens travel over plain HTTP.
- **[AZ4](https://cornucopia.owasp.org/cards/AZ4), [AZ5](https://cornucopia.owasp.org/cards/AZ5), [AZ9](https://cornucopia.owasp.org/cards/AZ9) & [AZK](https://cornucopia.owasp.org/cards/AZK) — Broken Authorization & Unsecured Admin Control:** Unhardened GraphQL admin dashboard (`5.0`) with Docker Socket access grants full override over fleet ACLs and robot permissions (`D3`).
- **[CR3](https://cornucopia.owasp.org/cards/CR3), [CR6](https://cornucopia.owasp.org/cards/CR6), [CRJ](https://cornucopia.owasp.org/cards/CRJ) & [CRQ](https://cornucopia.owasp.org/cards/CRQ) — Integrity, Cleartext Transit & Master Secrets:** Unverified HTTP model downloads (`ext-hf` → `5.0` → `D2`), cleartext HTTP/`ws://`/SIP to all downstream robots, and centralized master fleet keys/JWT secrets in `D3`.
- **[C7](https://cornucopia.owasp.org/cards/C7), [CQ](https://cornucopia.owasp.org/cards/CQ), [CK](https://cornucopia.owasp.org/cards/CK) & [JOB](https://cornucopia.owasp.org/cards/JOB) — Audit, Detection, DoS & Compliance:** Local-only `/var/log/agent.log` (`D4`) provides zero real-time anomaly detection or tamper resistance; bricking DeepLeak halts the entire smart office and violates enterprise governance/safety mandates.

---

## Quick Card Reference Table

| Card ID | Edition / Suit | Affected DFD Element(s) | Threat Summary |
| :--- | :--- | :--- | :--- |
| **AAIQ / AAIX / AAIK** | Companion / Agentic AI | `2.0`, `3.0` → Entire Fleet | Compromised control plane orchestrates building-wide physical attacks |
| **AAI2–AAI9 / AAIJ** | Companion / Agentic AI | `1.0`–`5.0`, `D1` | Poisoned telemetry RAG, tool loops, Docker socket exec, blind robot trust |
| **LLM2–LLM9 / LLMX / LLMJ / LLMQ / LLMK** | Companion / LLM | `1.0`, `2.0`, `4.0`, `D1`, `D2` | Exposed Ollama `:11434`, shared ChromaDB poisoning, unverified HF models |
| **CLD2–CLD9 / CLDJ / CLDQ / CLDK** | Companion / Cloud | K8s Cluster, `ext-cicd`, `D2` | `--privileged` escape, CI/CD backdoors, shared account pivot, root takeover |
| **DVO2 / DVO5 / DVO7 / DVOQ** | Companion / DevOps | `5.0`, `ext-cicd`, `D4` | Docker socket escape, unapproved OTA pushes, missing audit trail |
| **BOT2 / BOTK** | Companion / Automated | `1.0` (`:11434`), `D1` (`:8001`) | Free GPU/LLM hijacking & mass multi-tenant telemetry scraping |
| **VEK / AT5 / ATJ** | WebApp / VE & AT | `1.0`, `3.0`, `5.0`, `D1` | Unauthenticated internal/HTTP APIs & injection via GraphQL/MCP |
| **SM2 / SM9 / AZ4 / AZ5 / AZ9 / AZK** | WebApp / SM & AZ | `5.0`, `D3` | Forged JWTs, cleartext HTTP admin console, full ACL takeover |
| **CR3 / CR6 / CRJ / CRQ** | WebApp / Crypto | All flows, `D2`, `D3` | Unverified HF models, cleartext robot dispatch, centralized master keys |
| **C7 / CQ / CK / JOB** | WebApp / Cornucopia & WC | `D4`, entire fleet | Local-only logs, zero anomaly response, fleet-wide DoS & governance breach |
