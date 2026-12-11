# Air Purifying Robot — Architecture Breakdown

- **L0 Security Boundary:** Facility Maintenance, Sanitation
- **System Description Card:** [air-purifying-robot.md](/games/deepleak/system-description-cards/air-purifying-robot)
- **DFD Diagram:** [air-purifying-robot.drawio](/downloads/deepleak/diagrams/air-purifying-robot.drawio)
- **L0 Overview Diagram:** [DeepLeak.drawio](/downloads/deepleak/diagrams/deepleak.drawio)

## Architecture Breakdown

### Connected Components & External Entities
- **Office Meeting Rooms:** Provide live VOC/CO2/odor sensor readings and synced meeting-room calendar titles.
- **Other Building Tenants:** Share the robot across building floors and query air-quality dashboards via GraphQL HTTP `:4000`.
- **DeepLeak Fleet Orchestration:** Sends zone priority and dispatch schedules over HTTP `:5000` into Process `1.0`.
- **Building HVAC / BMS:** Central building ventilation and damper system communicating with Process `4.0` over `BACnet/IP (UDP :47808)`.
- **Vendor Air Analytics Cloud:** Receives aggregated tenant occupancy and air-quality reports via HTTP POST.

### Internal Processes
- **1.0 DeepLeak Task Receiver (`Python Flask HTTP :5000 / JSON`):** Receives fleet dispatch schedules and room priorities from DeepLeak Fleet Orchestration.
- **2.0 VOC / Odor Sensor & AI Profiler (`Python / DeepLeak HTTP / scikit-learn .pkl`):** Loads odor classifiers (`pickle.load()`), merges VOC/CO2 data with calendar feeds from PostgreSQL, calls DeepLeak HTTP to prioritize rooms, and writes time-series readings to InfluxDB.
- **3.0 Autonomous Room Navigator (`ROS 1 / LiDAR / BLE Beacons`):** Navigates to prioritized meeting rooms across all building floors using coordinates from PostgreSQL.
- **4.0 Fan, Ionizer & HVAC Bridge (`BACnet/IP :47808 UDP / PWM GPIO`):** Adjusts onboard fan/ionizer output and sends ventilation/damper commands to the building HVAC BMS using configuration imported from `app.py`.
- **5.0 Tenant Air-Quality API (`Node.js / GraphQL HTTP :4000, Introspection`):** Serves real-time room air-quality metrics from InfluxDB to tenants and forwards analytics to the vendor cloud.

### Data Stores & Storage
- **D1 Room VOC & Occupancy Metrics (`InfluxDB 1.8, HTTP :8086, All Tenants`):** Time-series database logging VOC, CO2, and room occupancy metrics across all building tenants.
- **D2 Room Maps & Calendar Feeds (`Shared PostgreSQL, OAuth Refresh Tokens`):** Stores building floor coordinates, synced corporate meeting-room schedules, and calendar OAuth refresh tokens.
- **D3 ML Odor Models & Calibration (`Local SD Card, .pkl Files`):** Local storage holding pickled scikit-learn odor classification models.
- **D4 Cloud & HVAC Credentials (`Python Source app.py`):** Source module storing vendor cloud and HVAC BACnet connection settings.

### Trust Boundaries
- **Air Purifying Robot (`ARM Embedded Linux / Shared Building Floors`):** Mobile air-quality platform, ML odor profiler, HVAC bridge, and local storage patrolling shared building floors.
- **Fleet Core, HVAC BMS & Vendor Cloud:** DeepLeak orchestration, central building HVAC plant, and vendor analytics cloud.
