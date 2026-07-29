# Level Translation & Bank Voltage

## Why banks have a selectable voltage

Each of the 4 GPIO banks can independently select its logic level — `BANK_VOLTAGE` is switched between **VCC5V / VCC3V3 / VCC1V8** by a per-bank voltage selector (`bk_voltage_selector.kicad_sch`). This lets each bank of 8 channels match a different external logic family without a board respin: 1.8V, 3.3V, or 5V TTL/CMOS field signals.

`BANK_VOLTAGE` feeds:

- The clamp-diode reference rail in the [protection network](protection.md) (steering diodes clamp toward this rail instead of a fixed voltage).
- The pull-up leg of the input channels' selectable bias network (see below).

It does **not** feed the level-translator/buffer IC supply directly at 24V, and it never carries `VCC24V` — see [Power](power.md).

## Bank voltage selector

Each bank voltage selector instance uses three **TPS22950CDDCR** load switches (U10/U11/U12 in the sheet), one per candidate rail (VCC5V/VCC3V3/VCC1V8), all sharing a common `VOUT` that becomes that bank's `BANK_VOLTAGE`. Only one of the three should be enabled at a time.

| Signal | Meaning |
|---|---|
| `ON_1` / `ON_2` / `ON_3` | Enable input to each TPS22950 — selects which candidate rail becomes `BANK_VOLTAGE` |
| `FAULT_1` / `FAULT_2` / `FAULT_3` | Open-drain fault flag from each TPS22950 (overcurrent/thermal) |
| `VIN_1` / `VIN_2` / `VIN_3` | Tied to VCC5V / VCC3V3 / VCC1V8 respectively |
| `VOUT` | This bank's `BANK_VOLTAGE` |

Exact ON/FAULT-to-MCU pin mapping: see [Bank Voltage Selector reference](../reference/bank-voltage-selector.md).

## Level translation / buffering per bank

- **Output banks (0/1):** SN74LVC8T245 8-bit dual-supply bus transceivers. VCCA side is a fixed board rail; the B-port (`LVL_OUTPUT_BKx_0..7`) is the field-facing side. Because VCCB on this part is capped at 5.5V absolute max, the field-facing swing is inherently ≤5V even before the bank voltage selector is considered — consistent with the "logic I/O with 24V fault tolerance" scope, not native 24V drive.
- **Input banks (2/3):** 74LVC2G17 dual non-inverting Schmitt-trigger buffers, one per pair of channels, providing threshold cleanup on the field-side signal before it reaches the level-shifted logic side (`LVL_INPUT_BKx_0..7`).

## Sourcing/sinking sensor compatibility (input banks only)

Each input channel has a FET-switched bias network (`input_line_drivers.kicad_sch`, transistors Q4-Q27 across BK2/BK3, values 2N7002W / NX3008PBKW,115) that can pull the channel toward `BANK_VOLTAGE` (`PULLUP_EN_x`) or GND (`PULLDOWN_EN_x`), independently controlled per channel. This lets a single hardware input accept either a sourcing (PNP-style) or sinking (NPN-style) field sensor without rewiring — firmware picks the mode via the bias-control I/O expander. See [GPIO Banks & SPI Map](../reference/gpio-banks.md) for the exact control interface.
