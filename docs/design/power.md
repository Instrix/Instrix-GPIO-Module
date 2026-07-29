# Power

## 24V backplane entry — hot-swap eFuse

The board draws 24V from the Eurocard DIN41612 backplane connector (J1, in `backpanel.kicad_sch`). Because Eurocard modules are commonly inserted/removed with the backplane live, the raw 24V (`VCC24V_RAW`) is not connected directly to the rest of the board — it first passes through a hot-swap controller:

| Part | Role |
|---|---|
| **TPS2491DGS** (U1) | Hot-swap/eFuse controller: inrush current limiting, overvoltage/undervoltage shutoff, drives the series pass FET |
| **CSD19532Q5B** (Q1) | 25V N-channel power MOSFET, series pass element |
| R7 (4mΩ) | Current-sense shunt for the eFuse controller |
| **D1 — SMBJ30A-13-F** | Unidirectional 30V TVS, clamps surges on the raw 24V input |
| R3/R4/R5/R6/R8 | OV/UV threshold-setting divider network for the TPS2491 |

This produces the clean `VCC24V` rail used by the rest of the board. This stage is well-specified for its job — see the design review for confirmation there's no gap here.

## Rail generation

```
VCC24V ──[TPS62933 buck]── VCC5V ──[TLV76133 LDO]── VCC3V3 ──[TLV76118 LDO]── VCC1V8
```

| Part | Function |
|---|---|
| **TPS62933** (U3, `power.kicad_sch`) | Synchronous buck converter, wide input range (rated well past 24V), steps 24V down to 5V |
| **TLV76133DCY** (U2) | LDO, 5V → 3.3V |
| **TLV76118DCY** (U4) | LDO, → 1.8V |

`VCC5V` / `VCC3V3` / `VCC1V8` are the three candidate rails the [bank voltage selector](level-translation.md) picks from per GPIO bank.

## Why this matters for the GPIO banks

`BANK_VOLTAGE` (the rail feeding each bank's clamp-diode reference and pull-up/pull-down bias network) is **selected from VCC5V/VCC3V3/VCC1V8, never from VCC24V or VCC24V_RAW**. The 24V rail never reaches the GPIO channel circuitry directly — the GPIO channels are 0-5V logic I/O with 24V *fault* tolerance, not native 24V-driving I/O. See [Level Translation & Bank Voltage](level-translation.md) for why that distinction matters.
