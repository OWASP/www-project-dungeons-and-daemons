# Robotic Lawn Mower — Architecture Breakdown

- **L0 Security Boundary:** Building Services & Maintenance
- **System Description Card:** [robotic-lawn-mower.md](/games/deepleak/system-description-cards/robotic-lawn-mower)
- **DFD Diagram:** [robotic-lawn-mower.drawio](/downloads/deepleak/diagrams/robotic-lawn-mower.drawio)
- **L0 Overview Diagram:** [DeepLeak.drawio](/downloads/deepleak/diagrams/deepleak.drawio)

## Architecture Breakdown

### Connected Components & External Entities
- **Office Manager (On Vacation):** Sends remote lawn-trimming adjustments via mobile IRC / `ws://` routed through the AI VoIP System.
- **Other Building Tenants:** Share the outdoor grounds and view or adjust mowing zones through the Flask `:5000` portal.
- **GNSS Feed:** Supplies GPS NMEA positional coordinates to Process `3.0`.
- **AI VoIP System:** Delivers IRC mowing adjustments encapsulated inside `SIP MESSAGE (IRC) / ws://` (RFC 3428) to Process `1.0`.
- **Shared Cloud Fleet Portal:** Exchanges MQTT `:1883` telemetry and DeepLeak HTTP planning requests (`curl -k`).

### Internal Processes
- **1.0 SIP-IRC Command Receiver (`Node.js 16 / SIP MESSAGE RFC 3428 / ws:// / SIP :5060`):** Receives remote vacation mowing messages over SIP/`ws://` and forwards structured prompts to Process `2.0`.
- **2.0 Autonomous Mowing AI Planner (`Python / LangChain / DeepLeak HTTP / MCP Tools`):** Plans grass-cutting schedules using DeepLeak HTTP and Redis state, then invokes MCP tools and ROS topics to set blade RPM and perimeter paths.
- **3.0 Blade & Geofence Controller (`C++ / ROS 1 / GPS NMEA / PWM GPIO`):** Controls wheel drive, GPS geofence tracking, and cutting-deck blade RPM while publishing metrics to InfluxDB.
- **4.0 Cloud Sync & Telemetry Agent (`Python / MQTT :1883 / curl -k HTTP`):** Syncs tenant geofences with Shared PostgreSQL, publishes telemetry via MQTT `:1883`, and reads connection settings from `config.yaml`.
- **5.0 Local Diagnostics Portal (`Flask 1.1 HTTP :5000 / Jinja2`):** Web portal displaying live mowing status and allowing tenants to request schedule overrides stored in Redis.

### Data Stores & Storage
- **D1 Geofence & Property Maps (`Shared PostgreSQL, Single Schema`):** Cloud database storing outdoor lawn polygons and tenant grounds boundaries.
- **D2 Mowing Schedules & Chat State (`Redis :6379`):** Stores active mowing queues, override schedules, and recent chat context.
- **D3 Blade & Battery Telemetry (`InfluxDB 1.8, HTTP :8086`):** Time-series database logging battery levels, blade motor RPM, and GPS path metrics.
- **D4 Device Tokens & Cloud Keys (`Removable microSD, config.yaml`):** Configuration file holding device tokens, MQTT settings, and Wi-Fi profiles.

### Trust Boundaries
- **Robotic Lawn Mower (`Raspberry Pi + ESP32 / Outdoor Cellular & Wi-Fi`):** Outdoor mower chassis, onboard compute, blade controllers, diagnostics server, and removable microSD storage.
- **Shared Multi-Tenant Cloud & VoIP:** Shared cloud fleet portal, shared PostgreSQL geofence store, and AI VoIP gateway.
