# Recycling Collector — Architecture Breakdown

- **L0 Security Boundary:** Building Services & Maintenance
- **System Description Card:** [recycling-collector.md](/games/deepleak/system-description-cards/recycling-collector)
- **DFD Diagram:** [recycling-collector.drawio](/downloads/deepleak/diagrams/recycling-collector.drawio)
- **L0 Overview Diagram:** [DeepLeak.drawio](/downloads/deepleak/diagrams/deepleak.drawio)

## Architecture Breakdown

### Connected Components & External Entities
- **Office Employees:** Place recyclable items in the robot’s pickup area and view recycling scores via the HTTP `:80` leaderboard portal.
- **Other Building Tenants:** Share the robot, floor coverage, and gamification web portal across all companies in the building.
- **Office Manager:** Sends on-demand pickup requests via IRC (`:6667`) routed through the AI VoIP System.
- **AI VoIP System:** Delivers IRC chat and dispatch commands encapsulated inside `SIP MESSAGE (IRC) / ws://` (RFC 3428) into Process `3.0`.
- **Cloud Vision & DeepLeak API:** Receives OCR text and prompt JSON over HTTP POST and returns item classification and bin-sorting decisions.

### Internal Processes
- **1.0 Camera & Sensor Capture (`C++ / OpenCV 4.2 / RTSP :554`):** Captures workspace video frames and optical sensor telemetry, streams RTSP video to Process `2.0`, and archives snapshots to S3 via HTTP PUT.
- **2.0 Trash Classifier & LLM Engine (`Python 3.8 / YOLOv5 .pt / LangChain 0.0.312`):** Loads model weights and classifiers (`pickle.load()`), combines visual OCR text with DeepLeak API responses, logs results in MongoDB, and sends sort coordinates to Process `4.0` over ROS XML-RPC.
- **3.0 SIP-IRC Command Listener (`Node.js 14 / SIP MESSAGE RFC 3428 / child_process.exec`):** Receives `SIP MESSAGE (IRC) / ws://` and IRC `:6667` pickup orders, logs chat context in MongoDB, and triggers manual arm/drive actions via shell and ROS topics.
- **4.0 Robotic Arm & Bin Actuator (`ROS 1 Noetic / XML-RPC / Serial UART`):** Picks up items presented within the arm’s working area and routes sorted plastic, metal, glass, and paper into their respective bins.
- **5.0 Tenant Gamification Portal (`PHP 7.4 / Apache 2.4 / HTTP :80`):** Serves live building-wide recycling leaderboards and tenant statistics queried from MongoDB.

### Data Stores & Storage
- **D1 Raw Camera Frame Archive (`AWS S3 Bucket s3://bldg-trash-cams, HTTP GET`):** Stores optical snapshots captured during sorting runs across building floors.
- **D2 Shared Classification & Chat DB (`MongoDB 4.0 :27017, Shared Collection`):** Stores item classification labels, embeddings, IRC command logs, and gamification scores across all building tenants.
- **D3 Model Weights & Classifiers (`FAT32 microSD, .pkl / .pt`):** Local microSD storage holding YOLOv5 model weights and Python pickle classifiers.
- **D4 Config & API Keys (`Local .env & config.ini`):** Stores service configuration, DeepLeak API keys, and IRC/SIP connection settings.

### Trust Boundaries
- **Recycling Collector (`Raspberry Pi 4 / Embedded Linux / Shared Building VLAN`):** Onboard robot compute, sensor capture, ROS actuators, and local storage operating across shared building floors.
- **Shared Building Cloud & VoIP:** External S3 archive, Cloud Vision / DeepLeak API, and the AI VoIP messaging hub.
