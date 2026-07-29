# GPIO Banks & SPI Map

!!! warning "Draft"
    SPI/CS/IRQ pin mapping pending verification against the schematic.

Each GPIO bank exposes its 8 channels to the MCU through an MCP23S17 SPI I/O expander. See [Level Translation & Bank Voltage](../design/level-translation.md) for the signal path each channel takes to get there.
