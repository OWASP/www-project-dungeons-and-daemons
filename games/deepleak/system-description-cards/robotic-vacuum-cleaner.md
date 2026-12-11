# Robotic Vacuum Cleaner — System Description Card

## System Description

The Robotic Vacuum Cleaner cleans shared floors and maps each area. It uploads the maps to shared cloud storage so other building services can use them.

Regular building cleaning assignments arrive over **HTTP `:8080`** from **DeepLeak Fleet Orchestration**, while extra emergency sweeps — especially essential the morning after monthly payday drinks — can be ordered by the Office Manager via IRC chat messages delivered through the **AI VoIP System** (`SIP MESSAGE` RFC 3428 / `ws://`). Because the Robotic Vacuum Cleaner lives outside the office in the building services area, whenever it needs to vacuum inside the office it sends a peer discovery signal over **HTTP / mDNS (`:5353`)** to the **Robot Dog**, which promptly trots over to open the office door.
