# DeepLeak – Fleet Orchestration System — Architecture Breakdown

- **L0 Security Boundary:** IT Infrastructure
- **System Description Card:** [DeepLeak-fleet-orchestration.md](/games/deepleak/system-description-cards/deepseek-fleet-orchestration)
- **DFD Diagram:** [DeepLeak-fleet-orchestration.drawio](/downloads/deepleak/diagrams/deepseek-fleet-orchestration.drawio)
- **L0 Overview Diagram:** [DeepLeak.drawio](/downloads/deepleak/diagrams/deepleak.drawio)

## Architecture Breakdown

### Connected Components & External Entities
- **IT Admins & Operators:** Manage fleet policies, inspect status, and trigger OTA deployments via the React/GraphQL dashboard and SSH.
- **CI/CD & IaC Pipeline (`GitHub Actions / Terraform`):** Builds and deploys container images and configuration updates into Process `5.0`.
- **External Model Registry (`HuggingFace / Ollama Hub`):** Provides third-party GGUF / `.pt` model weights and LoRA adapters downloaded over HTTP.
- **AI VoIP System:** Receives `SIP / ws://` orchestration directives reaching office communication, hospitality, and building-services robots.
- **Concierge Robot:** Receives HTTP orchestration tasks coordinating the workplace operations and logistics fleet.
- **Vacuum & Sanitation Fleet (4):** Robotic Vacuum Cleaner, Air Purifying Robot, Disinfection Robot, and Robotic Floor Scrubber managed directly over HTTP.

### Internal Processes
- **1.0 DeepLeak-R1 Inference Engine (`vLLM / Ollama :11434 / Python 3.11`):** Loads model weights and LoRAs from S3 and serves autonomous fleet planning and tool-call generation over HTTP `:11434`.
- **2.0 Multi-Agent Fleet Orchestrator (`LangGraph / MCP Server HTTP`):** Retrieves fleet RAG context from ChromaDB (`:8001`), synthesizes multi-step robot plans, records reasoning traces to `/var/log/agent.log`, and dispatches MCP / JSON-RPC actions to Process `3.0`.
- **3.0 Fleet HTTP & SIP Dispatcher (`FastAPI HTTP :8000 / ws:// / SIP`):** Translates MCP directives into HTTP and `SIP / ws://` robot commands using PostgreSQL endpoint records, and forwards incoming telemetry to Process `4.0`.
- **4.0 RAG Telemetry Ingester (`Python / Unstructured / ChromaDB HTTP :8001`):** Parses incoming telemetry from connected robots and embeds it into the shared ChromaDB vector store.
- **5.0 Admin Dashboard & OTA Deployer (`React / GraphQL HTTP / Docker Socket`):** Provides operator fleet management, manages robot credentials and roles in PostgreSQL, downloads model weights into S3, and deploys container/OTA updates via the Docker socket.

### Data Stores & Storage
- **D1 Fleet RAG Vector Database (`ChromaDB :8001, Shared All-Tenant`):** Central vector store holding embedded fleet telemetry, operational notes, and orchestration policies.
- **D2 Fine-Tuning Data & Model Weights (`AWS S3 s3://DeepLeak-models, GGUF/.pt`):** Object store archiving model weights, LoRA adapters, and fine-tuning datasets.
- **D3 Fleet Credentials & Registry (`PostgreSQL :5432, API Keys & JWT`):** Relational registry storing robot endpoints, API tokens, operator roles, and JWT configuration.
- **D4 Reasoning & Agent Traces (`Local Disk /var/log/agent.log`):** Local disk log recording multi-agent planning steps and tool invocations.

### Trust Boundaries
- **DeepLeak Control Plane (`Cloud K8s Cluster / Docker --privileged / Shared Account`):** Centralized cloud Kubernetes orchestration stack, inference engine, RAG store, and admin/OTA deployer.
- **Downstream Fleet & Supply Chain:** Connected robot fleets across the building, external model hubs, and the CI/CD deployment pipeline.
