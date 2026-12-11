# Concierge Robot — System Description Card

## System Description

It welcomes visitors, calls their host, prints a photo badge, and issues a building keycard. It also coordinates deliveries and supplies with other robots.

Beyond greeting visitors, the Concierge Robot acts as the building's central **Workplace Operations HTTP `:8080` router**, relaying orchestration tasks from **DeepLeak Fleet Orchestration** directly to the **Supply Tracking Robot**, **Robotic Sorting / Mailroom Arm**, and **Delivery Robot**. All tenant host directories and visitor logs live conveniently in a shared **PostgreSQL 11** database, while lobby audio/video check-in records are archived locally and backed up over **FTP `:21`**.
