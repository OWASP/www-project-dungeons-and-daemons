# Robotic Vacuum Cleaner — Architecture Breakdown

- **L0 Security Boundary:** Building Services & Maintenance
- **System Description Card:** [robotic-vacuum-cleaner.md](/games/deepleak/system-description-cards/robotic-vacuum-cleaner)
- **DFD Diagram:** [robotic-vacuum-cleaner.drawio](/downloads/deepleak/diagrams/robotic-vacuum-cleaner.drawio)
- **L0 Overview Diagram:** [DeepLeak.drawio](/downloads/deepleak/diagrams/deepleak.drawio)

## Architecture Breakdown

### Connected Components & External Entities
- **Office Manager:** Orders extra post-payday vacuuming sweeps via IRC (`:6667`) routed through the AI VoIP System.
- **Other Building Tenants:** Share the vacuum across all building floors and corridors.
- **Robot Dog:** Interior hospitality robot that receives peer door-open signals over HTTP / mDNS (`:5353`) to let the vacuum inside the office.
- **DeepLeak Fleet Orchestration:** Dispatches scheduled fleet vacuuming tasks over HTTP `:8080`.
- **AI VoIP System:** Relays IRC room cleanup orders inside `SIP MESSAGE (IRC) / ws://` (RFC 3428) into Process `1.0`.

### Internal Processes
- **1.0 DeepLeak & SIP-IRC Handler (`Python / Flask HTTP :8080 / SIP MESSAGE RFC 3428`):** Receives fleet dispatch tasks and IRC-over-SIP cleanup orders, recording room notes in SQLite and ChromaDB.
- **2.0 LiDAR SLAM & Room Mapper (`C++ / ROS 1 / OpenSLAM`):** Generates building-wide LiDAR floorplans and buffers onboard dustcam video and ambient audio clips to `/var/media`.
- **3.0 AI Dirt & Mess Prioritizer (`Python / DeepLeak VLM HTTP / Prompt Templates`):** Evaluates floor images, SLAM maps, and shared ChromaDB room context to prioritize high-mess rooms and request office entry.
- **4.0 Peer Door-Request Messenger (`HTTP REST / mDNS UDP :5353`):** Discovers the Robot Dog on the local network and sends peer door-open requests when arriving at the office entrance.
- **5.0 Floorplan & Media Uploader (`Python / AWS SDK v1 / HTTP POST`):** Reads media clips over local SMBv1 and uploads building-wide LiDAR maps to S3 using configuration from `prefs.xml`.

### Data Stores & Storage
- **D1 Building-Wide LiDAR Floorplans (`AWS S3 s3://floor-maps-shared`):** Cloud object store receiving uploaded floorplans mapped across all building tenants.
- **D2 Multi-Tenant Schedules & RAG (`SQLite .db + Shared ChromaDB :8001`):** Stores tenant cleaning schedules, room notes, and vector embeddings for RAG room prioritization.
- **D3 Dustcam Video & Mic Buffer (`Local eMMC /var/media, SMBv1 Share`):** Onboard storage holding dustcam video and audio clips accessible via SMBv1.
- **D4 API Tokens & Wi-Fi Profiles (`Local prefs.xml`):** XML configuration storing cloud API tokens and building wireless settings.

### Trust Boundaries
- **Robotic Vacuum Cleaner (`Embedded Linux / Building-Wide Shared Wi-Fi`):** Mobile onboard compute, SLAM mapping, peer messaging, and local storage operating across shared building areas.
- **Fleet Systems & Vendor Cloud:** DeepLeak orchestration, AI VoIP relay, and shared S3 floorplan storage.
