# Supply Tracking Robot — System Description Card

## System Description

The robot counts shared supplies and orders more when stocks run low. It stores payment details, saves invoices online, and lets staff and tenants check inventory.

Whenever a cron threshold poll notices that chocolate bars or espresso beans are dipping low, the robot's **Autonomous Procurement AI Agent** (`DeepLeak HTTP` + **`MCP Buy Tool`**) springs into action — automatically selecting SKUs, submitting checkout orders to external online retailers and beverage vendors using corporate payment details stored in `cards.json`, filing PDF invoices into a shared S3 bucket, and notifying the corporate billing webhook. Office admins and neighboring tenants can review stock levels through an **Express HTTP `:3000` / Handlebars** portal (using Base64 cookies), while the **Concierge Robot** syncs delivery arrivals over HTTP.
