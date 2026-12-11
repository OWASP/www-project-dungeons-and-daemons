# Supply Tracking Robot — Architecture Breakdown

- **L0 Security Boundary:** Workplace Operations and Logistics
- **System Description Card:** [supply-tracking-robot.md](/games/deepleak/system-description-cards/supply-tracking-robot)
- **DFD Diagram:** [supply-tracking-robot.drawio](/downloads/deepleak/diagrams/supply-tracking-robot.drawio)
- **L0 Overview Diagram:** [DeepLeak.drawio](/downloads/deepleak/diagrams/deepleak.drawio)

## Architecture Breakdown

### Connected Components & External Entities
- **Office Admin:** Manages stock threshold rules and reviews inventory orders over HTTP `:3000`.
- **Other Building Tenants:** Share the supply storage room and multi-tenant inventory portal across companies in the building.
- **Supply Boxes & Labels:** Physical crates and barcodes (beer, chocolate, coffee, toilet paper) scanned optically by Process `1.0`.
- **Concierge Robot:** Synchronizes incoming package arrivals over HTTP `:3000`.
- **Online Retailers & Beverage APIs:** External e-commerce checkout APIs fulfilling automated supply reorders.
- **Corporate Billing Webhook:** Receives HTTP POST JSON expense notifications after each completed purchase.

### Internal Processes
- **1.0 Barcode & Vision Scanner (`Python / OpenCV / Tesseract OCR`):** Scans incoming and outgoing supply cartons, caches OCR text in Redis (`:6379`), and passes item counts and packaging text to Process `2.0`.
- **2.0 Autonomous Procurement Agent (`Python / DeepLeak HTTP / MCP Buy Tool`):** Combines OCR scans, Redis context, and low-stock events to determine reorder SKUs, quantities, and delivery details via the MCP Buy Tool.
- **3.0 Vendor Order & Payment Client (`Node.js / HTTP/HTTPS / Corporate PAN`):** Reads payment details and vendor keys from `cards.json` / `.env`, completes checkout requests with online retailers, uploads PDF invoices to S3, and notifies the billing webhook.
- **4.0 Concierge API & Tenant Web UI (`Express HTTP :3000 / Handlebars / Base64 Cookie`):** Serves the multi-tenant inventory dashboard and Concierge REST integration backed by MySQL 5.7.
- **5.0 Stock Threshold Scheduler (`Cron / MySQL Polling`):** Periodically polls MySQL inventory balances and triggers reorder alerts into Process `2.0`.

### Data Stores & Storage
- **D1 Multi-Tenant Inventory Ledger (`MySQL 5.7, Single Table + tenant_id`):** Tracks stock quantities and reorder histories across all building companies.
- **D2 Payment Cards & Vendor Keys (`Local cards.json & .env`):** Local files storing corporate payment card details and retailer API credentials.
- **D3 OCR Text & Prompt Cache (`Redis :6379`):** Caches scanned packaging text and procurement agent context.
- **D4 Invoice PDFs & Receipts (`Shared S3 Bucket, Sequential IDs`):** Cloud bucket archiving generated PDF vendor invoices and delivery receipts.

### Trust Boundaries
- **Supply Tracking Robot (`Embedded Linux / Shared Building Pantry & Storage`):** Mobile inventory scanner, procurement AI agent, payment client, and local configuration operating in shared storage areas.
- **Building Logistics & External Retailers:** Concierge HTTP link, external e-commerce APIs, billing webhook, and shared S3 invoice storage.
