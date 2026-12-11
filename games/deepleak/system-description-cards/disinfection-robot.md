# Disinfection Robot — System Description Card

## System Description

It checks that a room appears empty before cleaning it with ultraviolet light (UV-C) and chemical mist. It saves photos and records each cleaning cycle.

Zone sanitation schedules arrive over **FastAPI HTTP `:8000`** from **DeepLeak Fleet Orchestration** (with cycle interlock thresholds configurable via `HTTP PUT /config` in `config.json`). Navigating with **ROS 1 LiDAR** and subscribing to building room-presence sensors over **MQTT `:1883`**, the robot photographs restrooms and kitchens with OpenCV, sends frames to a **DeepLeak Vision-Language Model (VLM)** over HTTP (archiving verification snapshots to `s3://sanitation-verify`) to confirm rooms are clear, and activates its **Modbus/TCP (`:502`)** UV-C and fogger relays. Once each cycle completes, a **Java / Spring Boot 2.5 / Log4j 2.14** service records dosage metrics in shared **MySQL 5.7** and generates PDF compliance reports for facility auditors over **HTTP `:8080`**.
