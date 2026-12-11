# Robot Dog — System Description Card

## System Description

Equal parts office mascot and logistical wonder, the **Robot Dog** trots happily around the **interior of the badge-protected office** powered by a **Jetson Nano** and **ROS 1 Noetic**. Employees can command it via voice, **Bluetooth SPP**, or its **FastAPI HTTP `:8000`** mobile trick app to sit, crawl, jump, perform custom Bash/Python trick routines, and stream its point-of-view camera over `/stream`.

The Robot Dog delivers drinks and responds to requests. When a hallway robot asks to enter, it presents a stored badge; the reader releases the electric strike, and a servo pushes the door open.
