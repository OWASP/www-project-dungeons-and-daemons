# Robotic Floor Scrubber — System Description Card

## System Description

The scrubber cleans hard floors by brushing them, dispensing water and detergent, and collecting the dirty water. Staff can set cleaning areas, steer it manually, and review cleaning records.

Powered by an industrial Linux compute unit running **`Docker --privileged`**, it receives floor scrubbing schedules over **Go `net/http :8080`** from **DeepLeak Fleet Orchestration**, spots spills using **DeepLeak VLM + YOLOv8 + LangChain**, respects tenant floor maps and No-Go Zones stored in **MongoDB 4.0 (`:27017`)**, and drives its water valves, soap pumps, and brush motors over **Modbus/TCP (`:502`)** and **CAN Bus**. Janitorial staff manage manual drive overrides, edit floor boundaries, and download `/public/*.csv` chemical usage logs via a **Vue 2 HTTP `:80`** tablet UI (`Basic Auth`), while a cron OTA agent syncs telemetry over **MQTT `:1883`**, uploads spill snapshots via a shared **Azure Blob SAS URL**, and fetches `.tar.gz` updates over HTTP GET using settings in `/opt/scrubber/docker-compose.yml`.
