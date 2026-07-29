# Test Points

## Power rails

| TP | Net | Where |
|---|---|---|
| TP1 | `VCC24V_RAW` | Backplane, before the eFuse/hot-swap stage |
| TP2 | `VCC24V` | Backplane, after the eFuse/hot-swap stage |
| TP4 | `VCC24V` | Power sheet, buck converter input |
| TP3 | `VCC5V` | Power sheet, buck converter output |
| TP8 | `VCC5V` | Power sheet, second probe point on the same rail |
| TP5 | `VCC3V3` | Power sheet |
| TP6 | `VCC3V3` | Power sheet, second probe point on the same rail |
| TP7 | `VCC1V8` | Power sheet |
| TP9 | `VCCMCU` | MCU power sheet, MCU core supply |
| TP10 | `VREF+` | MCU power sheet, ADC reference |

Use TP1 vs TP2 to check whether the hot-swap/eFuse stage is actually passing power through (see [Power](../design/power.md)) — if TP1 is live but TP2 isn't, the eFuse has tripped or hasn't been enabled.

## Per-bank voltage-selector test points

24 test points (6 per bank × 4 banks) for the enable-select and fault state of each bank's voltage selector — see the table in [Bank Voltage Selector](bank-voltage-selector.md#test-points).
