# Robotic Sorting / Mailroom Arm — Architecture Breakdown

- **L0 Security Boundary:** Workplace Operations and Logistics
- **System Description Card:** [robotic-sorting-mailroom-arm.md](/games/deepleak/system-description-cards/robotic-sorting-mailroom-arm)
- **DFD Diagram:** [robotic-sorting-mailroom-arm.drawio](/downloads/deepleak/diagrams/robotic-sorting-mailroom-arm.drawio)
- **L0 Overview Diagram:** [DeepLeak.drawio](/downloads/deepleak/diagrams/deepleak.drawio)

## Architecture Breakdown

### Connected Components & External Entities
- **External Couriers & Postal Mail:** Deliver physical envelopes, shipping labels, and parcels into the optical scanning bay (`1.0`).
- **Other Building Tenants:** Share the mailroom sorting service, employee directory, and PHP `:80` tracking/rerouting web portal across all building companies.
- **Concierge Robot:** Exchanges recipient arrival updates and tasks over HTTP `:8000`.
- **Delivery Robot:** Receives sorted physical parcels on its tray alongside HTTP POST JSON manifests from Process `3.0`.
- **Carrier Tracking & DeepLeak API:** External HTTP REST APIs queried for LLM address resolution and carrier tracking status.

### Internal Processes
- **1.0 Label OCR & Barcode Scanner (`Python / OpenCV / PaddleOCR / ZBar`):** Scans shipping labels and barcodes, archives envelope JPEGs to shared NFS (`D2`), and passes OCR text to Process `2.0`.
- **2.0 AI Mail Routing Resolver (`Python / DeepLeak HTTP / RAG Directory`):** Resolves recipients and forwarding instructions using DeepLeak HTTP, carrier APIs, and the MySQL tenant directory, dispatching sort coordinates to `4.0` and manifests to `3.0`.
- **3.0 Concierge & Delivery Bridge (`FastAPI HTTP :8000 / JSON Webhooks`):** Coordinates arrival updates with Concierge, queues pending dispatches in Redis (`:6379`), and transmits delivery manifests to the Delivery Robot.
- **4.0 6-DOF Arm Kinematics & Gripper (`ROS 1 Noetic / Modbus/TCP :502 / XML-RPC`):** Operates the 6-axis industrial sorting arm and gripper using servo calibration limits from `config.ini`.
- **5.0 Mailroom Reroute Web Portal (`PHP 7.4 / Apache / HTTP :80`):** Allows tenants to browse envelope scan previews (`D2`) and update mail forwarding rules in MySQL 5.7 (`D1`).

### Data Stores & Storage
- **D1 Multi-Tenant Employee Directory (`MySQL 5.7, All Tenants + Forward Rules`):** Shared relational directory containing employee rosters and mail forwarding rules across all building companies.
- **D2 Scanned Label & Envelope Images (`Shared NFS /mailroom_scans, HTTP Autoindex`):** Network archive storing scanned JPEG images of incoming envelopes and shipping labels.
- **D3 Delivery Manifest & Queue (`Redis :6379`):** Live queue of sorted parcels awaiting pickup by the Delivery Robot.
- **D4 Carrier Keys & Arm Calibration (`Local config.ini`):** Configuration file holding carrier API keys and robotic arm kinematic parameters.

### Trust Boundaries
- **Mailroom Arm Controller (`Shared Building Mailroom / Linux + Industrial PLC`):** Industrial sorting arm controller, optical OCR scanner, routing resolver, and mailroom web portal shared across tenants.
- **Building Logistics & Carrier Cloud:** Concierge Robot, Delivery Robot, and external carrier/DeepLeak HTTP APIs.
