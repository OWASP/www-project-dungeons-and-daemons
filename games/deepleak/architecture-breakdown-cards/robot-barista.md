# Robot Barista — Architecture Breakdown

- **L0 Security Boundary:** Hospitality and Employee Amenities
- **System Description Card:** [robot-barista.md](/games/deepleak/system-description-cards/robot-barista)
- **DFD Diagram:** [robot-barista.drawio](/downloads/deepleak/diagrams/robot-barista.drawio)
- **L0 Overview Diagram:** [DeepLeak.drawio](/downloads/deepleak/diagrams/deepleak.drawio)

## Architecture Breakdown

### Connected Components & External Entities
- **Office Employees:** Place walk-up custom orders and maintain milk/allergy preferences via the breakroom touchscreen kiosk.
- **Desktop AI Assistant Robot:** Submits desk-side macchiato and espresso orders over IRC / SIP routed via the AI VoIP System.
- **Breakroom Wi-Fi Devices:** Local wireless clients able to send direct IRC `:6667` / `ws://` drink orders on the shared breakroom LAN.
- **AI VoIP System:** Delivers queued IRC coffee orders encapsulated in `SIP MESSAGE (IRC) / ws://` (RFC 3428) to Process `1.0`.
- **Robot Dog:** Receives `HTTP / ws://` pickup and employee desk-delivery dispatches from Process `4.0`.
- **Bean & Milk Supplier API:** External HTTP REST webhook receiving automated ingredient restock orders.

### Internal Processes
- **1.0 SIP-IRC Order Listener (`Python / SIP MESSAGE RFC 3428 / SIP :5060 / ws://`):** Receives incoming IRC-over-SIP and breakroom Wi-Fi drink orders, queues them in Redis (`:6379`), and passes drink instructions to Process `2.0`.
- **2.0 Drink Customizer LLM Agent (`Python / DeepLeak HTTP / Prompt Concat`):** Translates custom drink text and SQLite allergy/preference profiles into precise brew instructions for the boiler PLC.
- **3.0 Boiler & Steam PLC Controller (`Python pymodbus / Modbus/TCP :502 / Serial`):** Loads boiler calibration and drink recipes via `yaml.load()`, operates water heating, steam pressure, and pour valves over Modbus/TCP, and signals Process `4.0` when ready.
- **4.0 Robot Dog Handoff Dispatcher (`Node.js / HTTP POST JSON / ws://`):** Calls the Robot Dog for desk delivery and sends automatic bean/milk restock webhooks using credentials from `settings.json`.
- **5.0 Breakroom Touch Kiosk UI (`Electron 13, nodeIntegration: true / HTTP`):** Interactive touchscreen frontend for drink ordering and updating employee preference profiles in SQLite.

### Data Stores & Storage
- **D1 Employee Preferences & Allergies (`SQLite .db`):** Local database storing employee drink favorites, desk numbers, and dietary/allergy profiles.
- **D2 Order Queue & IRC Transcripts (`Redis :6379`):** In-memory store holding active coffee order queues and IRC chat history.
- **D3 Boiler Calibration & Recipes (`YAML Files, yaml.load()`):** Recipe specifications and boiler temperature/pressure calibration profiles.
- **D4 Supplier API & Wi-Fi Keys (`Local settings.json`):** Configuration file holding vendor webhook credentials and wireless settings.

### Trust Boundaries
- **Robot Barista (`Raspberry Pi + Espresso PLC / Breakroom Wi-Fi`):** Onboard compute, touch kiosk, LLM order customizer, and espresso boiler PLC operating on the breakroom Wi-Fi.
- **Office Robots & External Supplier:** AI VoIP hub, Robot Dog delivery handoff, and external beverage vendor API.
