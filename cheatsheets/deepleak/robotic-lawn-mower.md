# Robotic Lawn Mower — Game Master Guide

> **Game Master Eyes Only:** Keep this guide hidden from players during the session. Hand players only the System Description Card ([robotic-lawn-mower.md](/games/deepleak/system-description-cards/robotic-lawn-mower)), Architecture Breakdown ([robotic-lawn-mower.md](/games/deepleak/architecture-breakdown-cards/robotic-lawn-mower)), and DFD ([robotic-lawn-mower.drawio](/downloads/deepleak/diagrams/robotic-lawn-mower.drawio)).

- **L0 Security Boundary:** Building Services & Maintenance
- **System Description Card:** [robotic-lawn-mower.md](/games/deepleak/system-description-cards/robotic-lawn-mower)
- **Architecture Breakdown:** [robotic-lawn-mower.md](/games/deepleak/architecture-breakdown-cards/robotic-lawn-mower)
- **DFD Diagram:** [robotic-lawn-mower.drawio](/downloads/deepleak/diagrams/robotic-lawn-mower.drawio)
- **L0 Overview Diagram:** [DeepLeak.drawio](/downloads/deepleak/diagrams/deepleak.drawio)

---

## Applicable Threats & OWASP Cornucopia Cards

### OWASP Cornucopia Companion Edition (v1.0)

#### Agentic AI (AAI)
- **[AAI2](https://cornucopia.owasp.org/cards/AAI2) — Unplanned Action via Context Bypass:** An attacker injects a message into the IRC/SIP channel convincing Process `2.0` to redefine the mowing perimeter onto the parking lot, flower beds, or pedestrian walkway.
- **[AAI4](https://cornucopia.owasp.org/cards/AAI4) — Unbounded Tool Looping:** Recursive or repeated MCP planning loops drain the mower's battery in the middle of the COO's lawn or rack up cloud DeepLeak API costs.
- **[AAI8](https://cornucopia.owasp.org/cards/AAI8) — Unintended System Actions via Weak Tool Sandboxing:** MCP tools exposed by `2.0` directly toggle `PWM GPIO` blade motors (`3.0`) without range limits or safety checks.
- **[AAI9](https://cornucopia.owasp.org/cards/AAI9) — Unauthorized Configuration Modification:** Excessive agent autonomy allows `2.0` to overwrite geofence boundaries in `D1` and schedules in `D2`.
- **[AAIK](https://cornucopia.owasp.org/cards/AAIK) — High-Impact Physical Operations Without Safeguards:** High-RPM cutting blades can be activated remotely via AI tool calls without physical presence verification or human-in-the-loop safety gates.

#### Large Language Models (LLM)
- **[LLM8](https://cornucopia.owasp.org/cards/LLM8) — Insecure Plugin / MCP Server Design:** Over-privileged MCP tools let the LLM directly control physical cutting hardware and cloud geofence records without authorization checks.
- **[LLMX](https://cornucopia.owasp.org/cards/LLMX) — System Prompt Override:** Crafted chat instructions override safety directives ("never mow during business hours" or "stay inside geofence polygon").
- **[LLMK](https://cornucopia.owasp.org/cards/LLMK) — Excessive Agency:** The AI planner can autonomously dispatch physical blade and navigation changes based solely on unverified IRC messages.
- **[LLMQ](https://cornucopia.owasp.org/cards/LLMQ) — Insecure Output Handling:** LLM-generated schedule names or zone strings rendered by `Flask 1.1 / Jinja2` (`5.0`) or passed to ROS/MCP trigger Server-Side Template Injection (SSTI) or command manipulation.

#### Cloud (CLD), Automated Threats (BOT) & DevOps (DVO)
- **[CLD2](https://cornucopia.owasp.org/cards/CLD2) & [CLD6](https://cornucopia.owasp.org/cards/CLD6) — Overly Permissive Cloud Roles & Poorly Protected Cloud APIs:** Cleartext `MQTT :1883` and shared cloud portal endpoints let attackers enumerate and hijack every tenant's mower.
- **[CLD8](https://cornucopia.owasp.org/cards/CLD8) — Shared Multi-Tenant Cloud Account:** `D1` (`Shared PostgreSQL, Single Schema`) mixes geofence maps across all companies in the building.
- **[BOT3](https://cornucopia.owasp.org/cards/BOT3) & [BOT9](https://cornucopia.owasp.org/cards/BOT9) — Automated Abuse & Metric Skewing:** Automated requests to `5.0` or `InfluxDB :8086` (`D3`) falsify "lawn trimmed" telemetry reports while the grass grows wild before the COO notices.
- **[DVOQ](https://cornucopia.owasp.org/cards/DVOQ) — Secret Exposure:** `config.yaml` on an outdoor removable microSD card (`D4`) exposes corporate Wi-Fi PSKs, MQTT credentials, and cloud API tokens to anyone walking past the lawn.

---

### OWASP Cornucopia Website App Edition (v3.0)

- **[VE3](https://cornucopia.owasp.org/cards/VE3) & [VEK](https://cornucopia.owasp.org/cards/VEK) — Input Validation & Server-Side Injection:** `Flask 1.1 / Jinja2` (`5.0`) is vulnerable to Server-Side Template Injection (SSTI) if zone names or chat notes are rendered into templates; unvalidated GPS NMEA signals (`ext-gps`) allow cheap SDR GPS spoofing to walk the mower off property.
- **[AT5](https://cornucopia.owasp.org/cards/AT5) & [ATJ](https://cornucopia.owasp.org/cards/ATJ) — Missing Authentication:** Unauthenticated `Redis :6379` (`D2`), `InfluxDB :8086` (`D3`), `MQTT :1883`, `IRC :6667`, and Flask `:5000` allow full takeover.
- **[SM9](https://cornucopia.owasp.org/cards/SM9) — Tokens Sent Over Insecure Channels:** Vacation commands and API tokens travel over cleartext `ws://`, `IRC`, `HTTP`, and `MQTT` across public hotel Wi-Fi.
- **[AZ5](https://cornucopia.owasp.org/cards/AZ5) & [AZ8](https://cornucopia.owasp.org/cards/AZ8) — Missing Authorization & Workflow Bypass:** Rival tenants can carve obscene patterns into the COO's lawn or modify geofence schedules in `D1`/`D2`.
- **[CR6](https://cornucopia.owasp.org/cards/CR6) & [CR7](https://cornucopia.owasp.org/cards/CR7) — Unencrypted Transit & Disabled Certificate Validation:** `curl -k` disables TLS certificate validation, while `IRC`, `SIP`, `ws://`, `HTTP :5000`, and `MQTT :1883` have no encryption at all.
- **[CRJ](https://cornucopia.owasp.org/cards/CRJ) — Cleartext Stored Credentials:** `config.yaml` on the outdoor microSD card (`D4`) hands out cloud keys and internal Wi-Fi credentials (allowing lateral movement *inside* the office network from the front lawn!).
- **[C8](https://cornucopia.owasp.org/cards/C8) & [CK](https://cornucopia.owasp.org/cards/CK) — Physical Exposure & Denial of Service:** An outdoor robot with an exposed microSD slot and remotely controllable blades creates both physical safety hazards and effortless network pivoting.

---

## Quick Card Reference Table

| Card ID | Edition / Suit | Affected DFD Element(s) | Threat Summary |
| :--- | :--- | :--- | :--- |
| **AAI2 / AAI4** | Companion / Agentic AI | `1.0`, `2.0` | Context bypass & infinite MCP mowing/planning loops |
| **AAI8 / AAI9 / AAIK** | Companion / Agentic AI | `2.0`, `3.0`, `D1` | Unsandboxed MCP blade RPM & geofence modification |
| **LLM8 / LLMX / LLMK** | Companion / LLM | `2.0`, `ext-cloud` | Over-privileged MCP tools & prompt override of safety rules |
| **LLMQ** | Companion / LLM | `2.0` → `5.0` / `3.0` | LLM outputs triggering Jinja2 SSTI or unsafe actuator cmds |
| **CLD2 / CLD6 / CLD8** | Companion / Cloud | `ext-cloud`, `D1` | Unprotected MQTT/cloud API & single-schema tenant PostgreSQL |
| **BOT3 / BOT9** | Companion / Automated | `5.0`, `D3` | Automated schedule spam & falsified InfluxDB lawn metrics |
| **DVOQ** | Companion / DevOps | `D4` (microSD) | Outdoor physical theft of Wi-Fi & cloud secrets in `config.yaml` |
| **VE3 / VEK** | WebApp / Validation | `5.0`, `ext-gps` → `3.0` | Jinja2 SSTI and unvalidated GPS NMEA spoofing |
| **AT5 / ATJ / SM9** | WebApp / AuthN & SM | `1.0`, `5.0`, `D2`, `D3` | No auth on Redis/InfluxDB/MQTT/IRC; tokens sent in cleartext |
| **AZ5 / AZ8** | WebApp / AuthZ | `5.0`, `D1`, `D2` | Cross-tenant geofence tampering & safety schedule bypass |
| **CR6 / CR7 / CRJ** | WebApp / Crypto | `4.0`, all flows, `D4` | `curl -k` MITM, cleartext protocols, plaintext microSD keys |
| **C8 / CK** | WebApp / Cornucopia | Outdoor chassis, `3.0` | Physical compromise pivoting into office Wi-Fi; blade safety DoS |
