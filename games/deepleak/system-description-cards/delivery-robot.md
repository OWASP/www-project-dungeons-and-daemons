# Delivery Robot — System Description Card

## System Description

The robot carries packages to recipients using the building elevators. Employees enter a short PIN (code) to open the cargo hatch; the robot also sends delivery photos and its location.

When delivering inside the badge-protected office, the Delivery Robot sends a peer arrival signal over **HTTP / mDNS (`:5353`)** so the interior **Robot Dog** can trot over and open the door. Upon reaching the recipient's desk, the employee enters their **4-digit PIN** on the touchscreen (or HTTP interface) to pop open the cargo hatch, while the robot snaps a proof-of-delivery photo to `s3://bldg-deliveries` and streams live coordinates over **MQTT `:1883`**.
