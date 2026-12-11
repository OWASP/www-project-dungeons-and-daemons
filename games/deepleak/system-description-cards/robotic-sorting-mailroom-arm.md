# Robotic Sorting / Mailroom Arm — System Description Card

## System Description

The mailroom robot scans incoming mail, works out where it should go, and sorts it for delivery. Staff and tenants can check mail status and set forwarding instructions.

As external couriers drop off envelopes and boxes, an optical **OpenCV / PaddleOCR / ZBar** station photographs each label (saving preview scans to a shared NFS `/mailroom_scans` folder with Apache HTTP Autoindex) and passes the extracted text to a **DeepLeak AI Mail Routing Resolver**. Using a shared **MySQL 5.7** multi-tenant employee directory and carrier tracking APIs, the resolver identifies the destination desk, commands a **6-DOF ROS 1 / Modbus/TCP (`:502`) robotic arm** to place the parcel neatly onto the **Delivery Robot**'s tray, and pushes the delivery manifest over **FastAPI HTTP `:8000`**. Employees and tenants can check package status or set up mail forwarding rules anytime through the **PHP 7.4** mailroom web portal (`HTTP :80`).
