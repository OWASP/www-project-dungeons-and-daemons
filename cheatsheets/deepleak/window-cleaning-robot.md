# Window Cleaning Robot — Game Master Guide

> **Game Master Eyes Only:** Keep this guide hidden from players during the session. Hand players only the System Description Card ([window-cleaning-robot.md](/games/deepleak/system-description-cards/window-cleaning-robot)), Architecture Breakdown ([window-cleaning-robot.md](/games/deepleak/architecture-breakdown-cards/window-cleaning-robot)), and DFD ([window-cleaning-robot.drawio](/downloads/deepleak/diagrams/window-cleaning-robot.drawio)).

- **L0 Security Boundary:** Building Services & Maintenance
- **System Description Card:** [window-cleaning-robot.md](/games/deepleak/system-description-cards/window-cleaning-robot)
- **Architecture Breakdown:** [window-cleaning-robot.md](/games/deepleak/architecture-breakdown-cards/window-cleaning-robot)
- **DFD Diagram:** [window-cleaning-robot.drawio](/downloads/deepleak/diagrams/window-cleaning-robot.drawio)
- **L0 Overview Diagram:** [DeepLeak.drawio](/downloads/deepleak/diagrams/deepleak.drawio)

---

## Applicable Threats & OWASP Cornucopia Cards

### OWASP Cornucopia Companion Edition (v1.0)

#### Agentic AI (AAI)
- **[AAI2](https://cornucopia.owasp.org/cards/AAI2) — Unplanned Action via Context Bypass:** An IRC message or weather field tricks AutoGen (`2.0`) into issuing suction-release or window-hover commands outside its normal cleaning scope.
- **[AAI3](https://cornucopia.owasp.org/cards/AAI3) — Reasoning Chain Corruption via Poisoned History:** Process `1.0` appends raw IRC chat to `/tmp/chat.jsonl` (`D2`), which contaminates future autonomous wash decisions.
- **[AAI7](https://cornucopia.owasp.org/cards/AAI7) — Untrusted Tool Output Execution:** HTTP weather responses from `ext-weather` (easily MITM'd over cleartext HTTP) are trusted directly by the AutoGen agent (`2.0`) and fed into `eval()`.
- **[AAI8](https://cornucopia.owasp.org/cards/AAI8) — Unintended Code/System Actions:** Calling Python `eval()` inside `2.0` gives prompt-injected inputs instant remote code execution on the robot's ARM controller.
- **[AAIK](https://cornucopia.owasp.org/cards/AAIK) — High-Impact Operations Without Safeguards:** The AI can control climbing motors and suction without human approval. A pressure interlock and safety tether provide separate fall protection.

#### Large Language Models (LLM)
- **[LLM3](https://cornucopia.owasp.org/cards/LLM3) — Overreliance / Hallucination:** DeepLeak hallucinating safe wind speeds or suction PSI during a winter gale causes the robot to detach from the facade and plummet onto the street.
- **[LLM9](https://cornucopia.owasp.org/cards/LLM9) — Indirect Prompt Injection:** A spoofed weather forecast payload or shared-channel IRC message injects instructions into `2.0` telling it to park its camera outside the CFO's office window.
- **[LLMX](https://cornucopia.owasp.org/cards/LLMX) — System Prompt Override:** Crafted IRC messages override safety rules ("never clean above 15 m/s wind" or "never reduce suction below 80%").
- **[LLMK](https://cornucopia.owasp.org/cards/LLMK) — Excessive Agency:** Granting the LLM direct Modbus/TCP write access to climbing actuators and suction pumps without hard-coded safety bounds.

#### Cloud (CLD), Automated Threats (BOT) & DevOps (DVO)
- **[CLD2](https://cornucopia.owasp.org/cards/CLD2) & [CLD6](https://cornucopia.owasp.org/cards/CLD6) — Overly Permissive / Poorly Protected Cloud APIs:** Cleartext HTTP APIs connecting the robot to external weather/LLM services allow enumeration and manipulation.
- **[CLD8](https://cornucopia.owasp.org/cards/CLD8) — Shared Multi-Tenant Environment:** All building tenants share the same robot, floorplans (`D1`), and control interfaces without tenant isolation.
- **[BOT3](https://cornucopia.owasp.org/cards/BOT3) & [BOTQ](https://cornucopia.owasp.org/cards/BOTQ) — Automated Abuse & Spamming:** Scripts flooding IRC (`1.0`) or Lighttpd (`4.0`) trigger non-stop winter wash cycles (draining battery mid-climb) or poison `D2`.
- **[DVO3](https://cornucopia.owasp.org/cards/DVO3) — Unhardened Infrastructure:** Legacy `BusyBox Linux 4.9` shipping with `Telnet :23` and `HTTP :80` enabled by default.
- **[DVO8](https://cornucopia.owasp.org/cards/DVO8) — Unverified Artifact Deployment:** Firmware `.bin` images downloaded over cleartext `FTP :21` (`ext-ota` → `4.0` → `D3`) have no signature or integrity verification, enabling persistent firmware trojans.

---

### OWASP Cornucopia Website App Edition (v3.0)

- **[VEK](https://cornucopia.owasp.org/cards/VEK) — Server-Side Code Injection:** Python `eval()` in Process `2.0` turns crafted IRC messages or weather API fields into full OS command execution.
- **[AT5](https://cornucopia.owasp.org/cards/AT5) & [ATJ](https://cornucopia.owasp.org/cards/ATJ) — Default / Missing Authentication:** `Telnet :23`, `Modbus/TCP :502`, `IRC :6667`, `RTSP :554`, and `BLE GATT ("Just Works")` allow unauthenticated takeover of climbing motors and live cameras.
- **[AZ5](https://cornucopia.owasp.org/cards/AZ5) — Missing Authorization / Excessive Privileges:** Any tenant or passerby on Wi-Fi/BLE can steer the robot in front of a competitor's boardroom window and watch via `5.0` (`MJPEG / RTSP`).
- **[AZ8](https://cornucopia.owasp.org/cards/AZ8) — Bypassing Business / Safety Rules:** Manual controls can bypass the software weather checks, but not the hardwired pressure interlock.
- **[CR3](https://cornucopia.owasp.org/cards/CR3) — Missing Integrity Checks:** Firmware binaries pulled via `FTP :21` (`D3`) and Modbus commands lack cryptographic signatures or MACs.
- **[CR6](https://cornucopia.owasp.org/cards/CR6) — Unencrypted Data in Transit:** `IRC :6667`, `SIP :5060`, `ws://`, `HTTP :80`, `Telnet :23`, `FTP :21`, `Modbus/TCP :502`, and `RTSP :554` are all cleartext on shared building Wi-Fi.
- **[CRJ](https://cornucopia.owasp.org/cards/CRJ) — Cleartext Stored Credentials:** `wpa_supplicant.conf` and `creds.json` (`D4`) expose building Wi-Fi and admin credentials.
- **[C8](https://cornucopia.owasp.org/cards/C8) — Unhardened Host & Physical Access:** Legacy kernel (`Linux 4.9`) and accessible debug ports (`Telnet :23`) allow host compromise.
- **[CK](https://cornucopia.owasp.org/cards/CK) — Denial of Service and Physical Safety:** If suction drops, the interlock stops climbing; a safety tether provides backup protection.
- **[JOB](https://cornucopia.owasp.org/cards/JOB) — Legal / Regulatory Non-Compliance:** Filming through private office windows via an unauthenticated camera (`5.0`) and violating occupational/public physical safety regulations.

---

## Quick Card Reference Table

| Card ID | Edition / Suit | Affected DFD Element(s) | Threat Summary |
| :--- | :--- | :--- | :--- |
| **AAI2 / AAI3** | Companion / Agentic AI | `1.0`, `2.0`, `D2` | Context bypass & poisoned `/tmp/chat.jsonl` history |
| **AAI7 / AAI8** | Companion / Agentic AI | `ext-weather` → `2.0` | Untrusted weather/IRC inputs executed via Python `eval()` |
| **AAIK / LLMK** | Companion / AAI & LLM | `2.0` → `3.0` | Autonomous Modbus/TCP control of suction PSI with no human gate |
| **LLM3 / LLM9 / LLMX** | Companion / LLM | `2.0`, `ext-weather` | Hallucinated wind limits or prompt-injected wash commands |
| **CLD2 / CLD6 / CLD8** | Companion / Cloud | `ext-weather`, `D1` | Unprotected cloud HTTP APIs & multi-tenant floorplan sharing |
| **BOT3 / BOTQ** | Companion / Automated | `1.0`, `4.0`, `D2` | Automated wash-command flooding draining battery mid-facade |
| **DVO3 / DVO8** | Companion / DevOps | `4.0`, `ext-ota`, `D3` | Unhardened BusyBox/Telnet & unsigned FTP `.bin` OTA updates |
| **VEK** | WebApp / Validation | `2.0` | Code injection via `eval()` |
| **AT5 / ATJ** | WebApp / AuthN | `1.0`, `3.0`, `4.0`, `5.0` | Unauthenticated Telnet, Modbus, RTSP, IRC, and BLE Just Works |
| **AZ5 / AZ8** | WebApp / AuthZ | `4.0`, `5.0`, `D1` | Spying into rival tenant windows & bypassing safety workflow |
| **CR3 / CR6 / CRJ** | WebApp / Crypto | All flows, `D3`, `D4` | Unverified FTP firmware, cleartext protocols, plaintext creds |
| **C8 / CK / JOB** | WebApp / Cornucopia & WC | `3.0`, `5.0`, host | Physical drop hazard (suction kill), privacy & safety liability |
