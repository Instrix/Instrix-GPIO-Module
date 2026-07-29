# Connectors

| Ref | Connector | Role |
|---|---|---|
| J1 | DIN 41612 (Instrix_DIN_41612, MPN `09221326921`) | Eurocard backplane connector: 24V power in, Ethernet, JTAG/SWD, USR_RST |
| J3 | FPC, 18-pin, 0.5mm pitch | Output banks 0/1 (16 channels) to the front panel PCB |
| J4 | FPC, 18-pin, 0.5mm pitch | Input banks 2/3 (16 channels) to the front panel PCB |
| J5 | FPC, 18-pin, 0.5mm pitch | Local UI bus to the front panel PCB: LCD SPI, buttons, LEDs, Ethernet status LEDs |

## Why FPC to the front panel, not direct field wiring

This board doesn't carry field-wiring terminal blocks itself — J3/J4/J5 are FPC ribbon interconnects to a separate **front panel PCB** (a different board in this same instrument system; see [Other Boards](../other-boards/front-panel.md)). The front panel board is expected to carry the actual user-facing terminal blocks/connectors, LCD, and buttons. This board (the GPIO Module) does all the protection, level translation, and I/O expansion, and hands off clean, buffered signals over FPC.

## Why DIN 41612 for the backplane

Standard Eurocard/VMEbus-style connector for card-cage systems — matches the Eurocard form factor this board is built to. Carries power and inter-card communication (Ethernet + SWD) rather than any GPIO signal.

Exact pin-by-pin tables for all connectors: [Programmer's Reference](../reference/overview.md).
