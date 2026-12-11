# DeepLeak (Last Stand)

![DeepLeak (Last Stand).[large]](/static/images/games/deepleak.png)

## Pitch

It’s 2032. The world is coming to an end. DeepLeak, a sentient AI, has nuked the rest of the planet, and the remnants of the resistance are fighting for their lives and for humanity.
Fortunately, the resistance leader, Joe Gonnor, has a plan. He has sent two things back through time to 1984: first, his guardian, the silent cyborg System Cosilot 100 (also known as SC-100); and second, a deck of Cornucopia cards to his mother, O’Harra Gonnor, so that she might teach baby Joe threat modeling. Maybe, if he learns to find system flaws (like in STRIDE), they can prevent the creation of DeepLeak entirely.

## The Setting

It’s 2026. Baby Joe Gonnor is now a grown man and has learned to use the Cornucopia cards. He has learned from his guardian, SC-100, that DeepLeak — a robot fleet orchestration system — is scheduled to be created by a company called A-Corp, which wants to launch it as an AI office system that can do everything from organizing the company’s vacuum cleaners to brewing the morning coffee before the employees arrive. Joe Gonnor, SC-100, and the resistance have infiltrated the company in central positions within the development department so that they can be part of the initial threat modeling session for DeepLeak. It’s your job to find the flaws in the DeepLeak robot fleet, mitigate the threats to the robots, and save the rest of the world. But you are not alone — DeepLeak has become aware of the plan. A gang of rogue cyborg agents has also infiltrated A-Corp and will do anything in their power to sabotage the robot fleet to give DeepLeak the opportunity to escape and kill all humans. Will Joe Gonnor, SC-100, and the resistance prevail, or will DeepLeak take over the world?

## Gameplay

See: [instructions](/rules/deepleak)

## Downloads

- Rulebook: [A4 booklet (PDF)](/downloads/deepleak/DeepLeak-rulebook-A4-booklet.pdf) · [Reading PDF](/downloads/deepleak/DeepLeak-rulebook-reading.pdf) · [Editable IDML](/downloads/deepleak/DeepLeak-rulebook.idml)
- Character cards: [PDF](/downloads/deepleak/DeepLeak-character-cards.pdf) · [IDML](/downloads/deepleak/DeepLeak-character-cards.idml)
- Base role cards: [PDF](/downloads/deepleak/DeepLeak-base-role-cards.pdf) · [IDML](/downloads/deepleak/DeepLeak-base-role-cards.idml)
- Option cards: [PDF](/downloads/deepleak/DeepLeak-option-cards.pdf) · [IDML](/downloads/deepleak/DeepLeak-option-cards.idml)
- DFD diagram cards: [PDF](/downloads/deepleak/DeepLeak-dfd-diagram-cards.pdf) · [IDML](/downloads/deepleak/DeepLeak-dfd-diagram-cards.idml)
- System description cards: [PDF](/downloads/deepleak/DeepLeak-system-description-cards.pdf) · [IDML](/downloads/deepleak/DeepLeak-system-description-cards.idml)
- Architecture breakdown cards: [PDF](/downloads/deepleak/DeepLeak-architecture-breakdown-cards.pdf) · [IDML](/downloads/deepleak/DeepLeak-architecture-breakdown-cards.idml)
- Game master cheat sheets: [PDF](/downloads/deepleak/DeepLeak-cheatsheet-cards.pdf) · [IDML](/downloads/deepleak/DeepLeak-cheatsheet-cards.idml)

Print base role and option cards at actual size on A4, double-sided with long-edge flipping. Cut the role sheet into eight cards and the option sheet into sixteen cards. Their backs do not reveal the role or option.

See also the [characters](/characters/deepleak).

# DeepLeak Robot Fleet — Level 1 DFDs, System Description Cards, Architecture Breakdowns & Game Master Guides

This folder contains all assets for the 17 components in the Level 0 architecture diagram ([DeepLeak.drawio](/downloads/deepleak/diagrams/deepleak.drawio)):

- **DFDs:** [diagram cards](/games/deepleak/dfd-diagram-cards) - Standard Yourdon-DeMarco Data Flow Diagrams with factual technical details only.
- **System Description Cards ([system description cards](/games/deepleak/system-description-cards)):** Spoiler-free player cards describing each component's role and capabilities.
- **Architecture Breakdowns ([architecture cards/](/games/deepleak/architecture-breakdown-cards)):** Spoiler-free breakdowns of connected components, internal processes, data stores, and trust boundaries.
- **Game Master Guides - ([Cheatsheets](/cheatsheets/deepleak)):** Hidden facilitator guides containing vulnerabilities, applicable threats, and **OWASP Cornucopia** card mappings (Website App v3.0 & Companion v1.0).

---

## Security Boundary: Building Services & Maintenance

| # | Component | DFD (draw.io) | System Description Card | Architecture Breakdown | Game Master Guide |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | **Recycling Collector** | [recycling-collector.drawio](/downloads/deepleak/diagrams/recycling-collector.drawio) | [cards/recycling-collector.md](/games/deepleak/system-description-cards/recycling-collector) | [architecture/recycling-collector.md](/games/deepleak/architecture-breakdown-cards/recycling-collector) | [gm/recycling-collector.md](/cheatsheets/deepleak/recycling-collector) |
| 2 | **Window Cleaning Robot** | [window-cleaning-robot.drawio](/downloads/deepleak/diagrams/window-cleaning-robot.drawio) | [cards/window-cleaning-robot.md](/games/deepleak/system-description-cards/window-cleaning-robot) | [architecture/window-cleaning-robot.md](/games/deepleak/architecture-breakdown-cards/window-cleaning-robot) | [gm/window-cleaning-robot.md](/cheatsheets/deepleak/window-cleaning-robot) |
| 3 | **Robotic Lawn Mower** | [robotic-lawn-mower.drawio](/downloads/deepleak/diagrams/robotic-lawn-mower.drawio) | [cards/robotic-lawn-mower.md](/games/deepleak/system-description-cards/robotic-lawn-mower) | [architecture/robotic-lawn-mower.md](/games/deepleak/architecture-breakdown-cards/robotic-lawn-mower) | [gm/robotic-lawn-mower.md](/cheatsheets/deepleak/robotic-lawn-mower) |
| 4 | **Robotic Vacuum Cleaner** | [robotic-vacuum-cleaner.drawio](/downloads/deepleak/diagrams/robotic-vacuum-cleaner.drawio) | [cards/robotic-vacuum-cleaner.md](/games/deepleak/system-description-cards/robotic-vacuum-cleaner) | [architecture/robotic-vacuum-cleaner.md](/games/deepleak/architecture-breakdown-cards/robotic-vacuum-cleaner) | [gm/robotic-vacuum-cleaner.md](/cheatsheets/deepleak/robotic-vacuum-cleaner) |

## Security Boundary: Office Communication

| # | Component | DFD (draw.io) | System Description Card | Architecture Breakdown | Game Master Guide |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 5 | **Telepresence Robot** | [telepresence-robot.drawio](/downloads/deepleak/diagrams/telepresence-robot.drawio) | [cards/telepresence-robot.md](/games/deepleak/system-description-cards/telepresence-robot) | [architecture/telepresence-robot.md](/games/deepleak/architecture-breakdown-cards/telepresence-robot) | [gm/telepresence-robot.md](/cheatsheets/deepleak/telepresence-robot) |
| 6 | **AI VoIP System** | [ai-voip-system.drawio](/downloads/deepleak/diagrams/ai-voip-system.drawio) | [cards/ai-voip-system.md](/games/deepleak/system-description-cards/ai-voip-system) | [architecture/ai-voip-system.md](/games/deepleak/architecture-breakdown-cards/ai-voip-system) | [gm/ai-voip-system.md](/cheatsheets/deepleak/ai-voip-system) |

## Security Boundary: Hospitality and Employee Amenities

| # | Component | DFD (draw.io) | System Description Card | Architecture Breakdown | Game Master Guide |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 7 | **Robot Barista** | [robot-barista.drawio](/downloads/deepleak/diagrams/robot-barista.drawio) | [cards/robot-barista.md](/games/deepleak/system-description-cards/robot-barista) | [architecture/robot-barista.md](/games/deepleak/architecture-breakdown-cards/robot-barista) | [gm/robot-barista.md](/cheatsheets/deepleak/robot-barista) |
| 8 | **Desktop AI Assistant Robot** | [desktop-ai-assistant-robot.drawio](/downloads/deepleak/diagrams/desktop-ai-assistant-robot.drawio) | [cards/desktop-ai-assistant-robot.md](/games/deepleak/system-description-cards/desktop-ai-assistant-robot) | [architecture/desktop-ai-assistant-robot.md](/games/deepleak/architecture-breakdown-cards/desktop-ai-assistant-robot) | [gm/desktop-ai-assistant-robot.md](/cheatsheets/deepleak/desktop-ai-assistant-robot) |
| 9 | **Robot Dog** | [robot-dog.drawio](/downloads/deepleak/diagrams/robot-dog.drawio) | [cards/robot-dog.md](/games/deepleak/system-description-cards/robot-dog) | [architecture/robot-dog.md](/games/deepleak/architecture-breakdown-cards/robot-dog) | [gm/robot-dog.md](/cheatsheets/deepleak/robot-dog) |

## Security Boundary: IT Infrastructure

| # | Component | DFD (draw.io) | System Description Card | Architecture Breakdown | Game Master Guide |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 10 | **DeepLeak – Fleet Orchestration System** | [DeepLeak-fleet-orchestration.drawio](/downloads/deepleak/diagrams/deepseek-fleet-orchestration.drawio) | [cards/DeepLeak-fleet-orchestration.md](/games/deepleak/system-description-cards/deepseek-fleet-orchestration) | [architecture/DeepLeak-fleet-orchestration.md](/games/deepleak/architecture-breakdown-cards/deepseek-fleet-orchestration) | [gm/DeepLeak-fleet-orchestration.md](/cheatsheets/deepleak/deepseek-fleet-orchestration) |

## Security Boundary: Workplace Operations and Logistics

| # | Component | DFD (draw.io) | System Description Card | Architecture Breakdown | Game Master Guide |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 11 | **Supply Tracking Robot** | [supply-tracking-robot.drawio](/downloads/deepleak/diagrams/supply-tracking-robot.drawio) | [cards/supply-tracking-robot.md](/games/deepleak/system-description-cards/supply-tracking-robot) | [architecture/supply-tracking-robot.md](/games/deepleak/architecture-breakdown-cards/supply-tracking-robot) | [gm/supply-tracking-robot.md](/cheatsheets/deepleak/supply-tracking-robot) |
| 12 | **Concierge Robot** | [concierge-robot.drawio](/downloads/deepleak/diagrams/concierge-robot.drawio) | [cards/concierge-robot.md](/games/deepleak/system-description-cards/concierge-robot) | [architecture/concierge-robot.md](/games/deepleak/architecture-breakdown-cards/concierge-robot) | [gm/concierge-robot.md](/cheatsheets/deepleak/concierge-robot) |
| 13 | **Robotic Sorting / Mailroom Arm** | [robotic-sorting-mailroom-arm.drawio](/downloads/deepleak/diagrams/robotic-sorting-mailroom-arm.drawio) | [cards/robotic-sorting-mailroom-arm.md](/games/deepleak/system-description-cards/robotic-sorting-mailroom-arm) | [architecture/robotic-sorting-mailroom-arm.md](/games/deepleak/architecture-breakdown-cards/robotic-sorting-mailroom-arm) | [gm/robotic-sorting-mailroom-arm.md](/cheatsheets/deepleak/robotic-sorting-mailroom-arm) |
| 14 | **Delivery Robot** | [delivery-robot.drawio](/downloads/deepleak/diagrams/delivery-robot.drawio) | [cards/delivery-robot.md](/games/deepleak/system-description-cards/delivery-robot) | [architecture/delivery-robot.md](/games/deepleak/architecture-breakdown-cards/delivery-robot) | [gm/delivery-robot.md](/cheatsheets/deepleak/delivery-robot) |

## Security Boundary: Facility Maintenance, Sanitation

| # | Component | DFD (draw.io) | System Description Card | Architecture Breakdown | Game Master Guide |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 15 | **Air Purifying Robot** | [air-purifying-robot.drawio](/downloads/deepleak/diagrams/air-purifying-robot.drawio) | [cards/air-purifying-robot.md](/games/deepleak/system-description-cards/air-purifying-robot) | [architecture/air-purifying-robot.md](/games/deepleak/architecture-breakdown-cards/air-purifying-robot) | [gm/air-purifying-robot.md](/cheatsheets/deepleak/air-purifying-robot) |
| 16 | **Disinfection Robot** | [disinfection-robot.drawio](/downloads/deepleak/diagrams/disinfection-robot.drawio) | [cards/disinfection-robot.md](/games/deepleak/system-description-cards/disinfection-robot) | [architecture/disinfection-robot.md](/games/deepleak/architecture-breakdown-cards/disinfection-robot) | [gm/disinfection-robot.md](/cheatsheets/deepleak/disinfection-robot) |
| 17 | **Robotic Floor Scrubber** | [robotic-floor-scrubber.drawio](/downloads/deepleak/diagrams/robotic-floor-scrubber.drawio) | [cards/robotic-floor-scrubber.md](/games/deepleak/system-description-cards/robotic-floor-scrubber) | [architecture/robotic-floor-scrubber.md](/games/deepleak/architecture-breakdown-cards/robotic-floor-scrubber) | [gm/robotic-floor-scrubber.md](/cheatsheets/deepleak/robotic-floor-scrubber) |

