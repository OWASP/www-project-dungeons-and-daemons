# Desktop AI Assistant Robot — Architecture Breakdown

- **L0 Security Boundary:** Hospitality and Employee Amenities
- **System Description Card:** [desktop-ai-assistant-robot.md](/games/deepleak/system-description-cards/desktop-ai-assistant-robot)
- **DFD Diagram:** [desktop-ai-assistant-robot.drawio](/downloads/deepleak/diagrams/desktop-ai-assistant-robot.drawio)
- **L0 Overview Diagram:** [DeepLeak.drawio](/downloads/deepleak/diagrams/deepleak.drawio)

## Architecture Breakdown

### Connected Components & External Entities
- **Desk Employee:** Interacts via voice, physical touch, and the local Flask `:8080` web configuration interface.
- **Nearby Coworkers & Visitors:** Present within ambient range of the desk microphone and wide-angle camera.
- **AI VoIP System:** Bridges voice calls and outbound IRC coffee orders encapsulated inside `SIP MESSAGE (IRC) / ws://` (RFC 3428) from Process `4.0`.
- **Robot Barista (via AI VoIP):** Receives forwarded `SIP MESSAGE (IRC)` espresso and macchiato orders.
- **Community Plugin & Model Hub (`PyPI / GitHub`):** External repository of community-authored personalities, plugins, and models fetched via `pip` / HTTP GET.

### Internal Processes
- **1.0 Always-On Mic, Cam & Touch (`PortAudio / OpenCV / Local Wake-Word`):** Captures wake-word speech, touch reactions, and desk camera frames for Process `2.0`.
- **2.0 Personality & Voice LLM Agent (`Python 3.10 / LangChain / DeepLeak HTTP / exec()`):** Drives conversational responses, expressive moods, mini-games, ChromaDB memory retrieval, and testbed script execution via `exec()`.
- **3.0 Robotics & Plugin Testbed (`pip install --trusted-host / importlib / subprocess`):** Downloads community plugins from PyPI/GitHub, saves `.py` modules to `~/.robot/plugins/`, and executes testbed robotics routines.
- **4.0 SIP-IRC Coffee & Voice Client (`SIP MESSAGE RFC 3422 / SIP :5060 / ws://`):** Sends coffee orders to the AI VoIP System for relay to the Robot Barista and handles voice routing using SQLite tokens.
- **5.0 Expressive Face & Web Config (`Flask HTTP :8080 / Jinja2 / CORS *`):** Browser configuration UI for selecting moods, launching mini-games, and uploading custom personality `.py` scripts.

### Data Stores & Storage
- **D1 Conversation Memory & Audio (`Local ChromaDB + WAV Files on SD Card`):** Stores conversational embeddings and local audio clips for personalization and recall.
- **D2 Custom Personalities & Plugins (`Filesystem ~/.robot/plugins/*.py`):** Directory storing custom and community-installed Python personality modules.
- **D3 User Tokens & Coffee Creds (`SQLite .db`):** Local database holding SIP credentials, user tokens, and coffee-ordering profiles.
- **D4 System Prompt & Mood Rules (`Local Text File prompt.txt`):** Text configuration defining assistant personality traits and behavioral rules.

### Trust Boundaries
- **Desktop AI Assistant Robot (`Embedded Linux / Python 3.10 / Employee Desk`):** Desk-mounted companion hardware, sensors, Python testbed, and local storage situated on the employee's workstation desk.
- **Office Comms & Public Plugin Ecosystem:** AI VoIP bridge, Robot Barista, and external PyPI/GitHub package registries.
