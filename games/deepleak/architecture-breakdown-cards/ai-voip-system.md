# AI VoIP System — Architecture Breakdown

- **L0 Security Boundary:** Office Communication
- **System Description Card:** [ai-voip-system.md](/games/deepleak/system-description-cards/ai-voip-system)
- **DFD Diagram:** [ai-voip-system.drawio](/downloads/deepleak/diagrams/ai-voip-system.drawio)
- **L0 Overview Diagram:** [DeepLeak.drawio](/downloads/deepleak/diagrams/deepleak.drawio)

## Architecture Breakdown

### Connected Components & External Entities
- **External Callers & PSTN Trunk:** Inbound and outbound public telephone calls over `SIP/UDP :5060` via a commercial PSTN carrier trunk.
- **Employees & Office Manager:** Place softphone calls (`SIP / ws://`), send and receive IRC channel chat and robot orders (`IRC :6667 / SIP MESSAGE`), and manage billing/trunks via the web console.
- **DeepLeak Fleet Orchestration:** Exchanges fleet communications directives over `SIP / ws://`.
- **Telepresence & Concierge Robots:** Connected via `RTP / SIP / ws://` for videoconferencing, office calls, and lobby intercoms.
- **Desktop AI, Barista & Robot Dog:** Connected via `SIP / ws://` and `SIP MESSAGE (IRC) / ws://` (RFC 3428) for coffee orders, voice routing, and delivery handoffs.
- **Building Services Robots (4):** Recycling Collector, Window Cleaning Robot, Robotic Lawn Mower, and Robotic Vacuum Cleaner receiving voice/fleet dispatch (`SIP / ws://`) and IRC chat commands via `SIP MESSAGE (IRC) / ws://`.

### Internal Processes
- **1.0 SIP Proxy & Media Gateway (`Asterisk 16 / Kamailio / SIP :5060 / ws:// RFC 7118`):** Handles inbound/outbound PSTN and softphone SIP/RTP sessions, streams live audio to Process `2.0`, and archives WAV call recordings to S3.
- **2.0 STT & Sentiment Analysis LLM (`Python / Whisper / DeepLeak HTTP / LangChain`):** Transcribes real-time audio with Whisper, evaluates caller sentiment and intent with DeepLeak, and forwards structured results to Processes `3.0` and `5.0`.
- **3.0 AI Call Router & Robot Dispatcher (`Python / MCP Call & SIP-IRC Tools / ws://`):** Automates call routing using PostgreSQL extension tables, coordinates `RTP / SIP / ws://` sessions, and sends outbound IRC chat messages through SIP via `MCP / Asterisk MessageSend()` to Process `6.0`.
- **4.0 Cloud Admin & Billing Console (`Angular 12 / Node.js / HTTP / CORS *`):** Cloud management UI for configuring SIP trunks, routing rules, and telephony billing stored in PostgreSQL RDS.
- **5.0 Recording & Transcript Indexer (`Java / Log4j 2.14 / Elasticsearch 7.10 :9200`):** Indexes call metadata, transcriptions, and SIP-IRC chat logs into Elasticsearch and Pinecone.
- **6.0 SIP-IRC Messaging Gateway (`Kamailio msilo / SIP MESSAGE RFC 3428 / sip2irc`):** Encapsulates and transmits IRC chat messages (`PRIVMSG` / `NOTICE`) over `SIP MESSAGE` (RFC 3428) and `ws://` (RFC 7118) to hospitality and building-services robots, bridges employee IRC clients, buffers offline messages in `msilo` / Redis, and logs messages to Process `5.0`.

### Data Stores & Storage
- **D1 Call Audio & Voicemails (`AWS S3 Bucket, HTTP GET, IAM *:*`):** Cloud object store archiving WAV call recordings and voicemail audio.
- **D2 Transcripts & Vector Index (`Pinecone Shared + Elasticsearch :9200`):** Full-text and semantic vector store indexing call transcripts and IRC chat history.
- **D3 SIP Extensions & Robot Routes (`PostgreSQL RDS, Shared Admin`):** Relational database mapping SIP extensions, carrier trunks, billing records, and robot routing tables.
- **D4 SIP-IRC Queue & Oper Config (`Redis :6379 + msilo + ircd.conf`):** Stores Kamailio `msilo` offline message queues, IRC channel history, prompt context, and IRC daemon configuration.

### Trust Boundaries
- **Cloud AI VoIP Cluster (`AWS EKS / Shared Cloud Account / IAM *:*`):** Cloud-hosted telephony, AI transcription/routing, SIP-IRC messaging gateway, indexing, and administration cluster.
- **Office & Building Robot Fleet:** Downstream hospitality, communication, and building-services robots exchanging `RTP / SIP / SIP MESSAGE (IRC) / ws://` with the cloud cluster.
