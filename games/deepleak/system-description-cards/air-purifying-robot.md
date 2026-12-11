# Air Purifying Robot — System Description Card

## System Description

It measures air quality, adjusts its fans and the building ventilation, and shares reports with tenants and an analytics service that tracks trends.

Dispatched via **HTTP `:5000`** by **DeepLeak Fleet Orchestration**, the robot combines sensor readings, pickled **scikit-learn (`.pkl`)** odor classifiers, and synced corporate meeting-room calendars stored in **Shared PostgreSQL** to predict high-occupancy rooms before they get stuffy. It cranks onboard fans and ionizers via PWM GPIO, coordinates directly with the **building's central HVAC / BMS over BACnet/IP (`UDP :47808`)**, streams time-series VOC/CO2 metrics into **InfluxDB 1.8 (`HTTP :8086`)**, and serves live air-quality reports to building tenants through a **Node.js / GraphQL HTTP `:4000`** API (with Introspection enabled) and a vendor analytics cloud.
