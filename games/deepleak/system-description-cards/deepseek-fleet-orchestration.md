# DeepLeak – Fleet Orchestration System — System Description Card

## System Description

DeepLeak coordinates the office’s robots from a central control system. Staff can monitor the fleet, update its software and models, and review robot activity.

From a single **React / GraphQL HTTP** control dashboard (integrated with the **Docker Socket** and a **GitHub Actions / Terraform** CI/CD pipeline), IT operators monitor fleet health, download new open-source model weights and LoRAs from **HuggingFace / Ollama Hub** into `s3://DeepLeak-models`, and roll out OTA updates. Meanwhile, DeepLeak directly orchestrates the **AI VoIP System** (`SIP / ws://`), the **Concierge Robot** (`HTTP`), and the **Vacuum & Sanitation Fleet** (`HTTP`), continuously ingesting fleet-wide telemetry into a central **ChromaDB (`:8001`)** RAG knowledge base and logging agent reasoning traces to `/var/log/agent.log`.
