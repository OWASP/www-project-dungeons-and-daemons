# Robotic Lawn Mower — System Description Card

## System Description

The Robotic Lawn Mower cuts the office lawn on its own. It uses GPS location data to follow a mowing plan and stay inside mapped lawn boundaries.

Even while away on vacation, the Office Manager can adjust trimming schedules outside the office by sending a quick IRC / `ws://` message through the **AI VoIP System** (`SIP MESSAGE` RFC 3428 / `ws://`). Shared by **all companies in the building**, the mower synchronizes property geofences via a **Shared PostgreSQL** database and **MQTT `:1883`** cloud fleet portal, streams motor and battery telemetry to **InfluxDB 1.8 (`HTTP :8086`)**, and offers a convenient **Flask 1.1 / Jinja2** diagnostics portal on port `5000`.
