# Window Cleaning Robot — System Description Card

## System Description

The Window Cleaning Robot washes the building’s windows from the outside. Suction holds it to the glass while climbing motors move it. A hardwired pressure switch stops motion if suction drops, and a safety tether provides backup. Manual controls can bypass software weather checks.

Whenever winter storms coat the glass in sleet and road mist, the Office Manager simply drops an IRC message via the **AI VoIP System** (`SIP MESSAGE` RFC 3428 / `ws://`) to request an extra scrub on the executive facade. Shared across **all tenant companies in the building**, the robot offers a local **Lighttpd HTTP `:80`** control panel, **Telnet `:23`** management console, **BLE GATT ("Just Works")** mobile pairing for on-site operators, and automatic firmware image retrieval over **FTP `:21`**.
