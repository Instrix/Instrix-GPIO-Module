# GPIO Channel Protection

Every one of the 32 GPIO channels (16 input, 16 output) has an identical per-channel protection stage sitting between the field connector and the level-translation/buffer IC. This page explains what's there, why, and a real bug that was found and fixed in this design.

## Topology (current, fixed)

```
Front panel PCB (via FPC) ── series R (1k) ── clamp node ── level translator / buffer IC
                                        │
                              ┌─────────┼─────────┐
                         SMBJ5.0A  TPD1E10B06   BAT54S
                        (GND clamp) (bidir ESD)  (steering to GND / BANK_VOLTAGE)
```

One 1k 0402 resistor (Yageo RC0402FR-071KL) per channel sits between the connector and the clamp-diode node, on all 32 channels:

- Input banks (2/3): `sch/sch/input_protection.kicad_sch`, R500-R507 (BK2) / R508-R515 (BK3)
- Output banks (0/1): `sch/sch/output_protection.kicad_sch`, R600-R607 (BK0) / R608-R615 (BK1)

## The bug this fixed

The original design had a 1k (input) / 220Ω (output) resistor per channel too — but on the *wrong side* of the clamp-diode node: between the diodes and the buffer/driver IC, not between the connector and the diodes.

That placement matters because the clamp diodes are **shunt** elements — each one's other terminal goes to GND or `BANK_VOLTAGE`, not to the buffer. A fault current (e.g. the field pin shorted directly to a 24V rail) flows `connector → diode → GND`, and that loop never passes through a resistor sitting only between the diode node and the buffer, because that branch dead-ends into a high-impedance IC input pin. So the original resistor protected the buffer IC just fine, but did nothing to limit fault current into the diodes themselves.

Consequence: none of the clamp parts survive a sustained 24V short with zero series impedance in front of them —

| Part | Rating |
|---|---|
| BAT54S | 200mA continuous, ~250mW (SOT-23) |
| TPD1E10B06 | ESD-transient device, not continuous-fault rated, clamps ~10V @ 1A |
| SMBJ5.0A | 600W rating is an 8/20µs pulse spec, not a DC/continuous rating |

**Fix:** relocate the series resistor to sit between the connector and the clamp-diode node. A single resistor there protects *both* loops through that node — the diode-to-GND fault path and the buffer-input signal path — since both share the same series element. The original downstream resistor was removed as redundant (it carried no fault current at all in the old topology, and once the upstream resistor exists it adds nothing but two counts of extra series resistance on the signal path).

With 1k in front of the clamp node, a 24V fault produces roughly (24V − ~9V clamp) / 1kΩ ≈ 15mA — comfortably within every clamp part's rating.

## Scope: this is fault tolerance, not native 24V I/O

`BANK_VOLTAGE` (the clamp reference / bias rail) is selected from **VCC5V / VCC3V3 / VCC1V8** only — see [Power](power.md) and [Level Translation & Bank Voltage](level-translation.md). These channels are inherently 0–5V logic I/O. The protection network's job is to let a channel **survive** an accidental 24V fault (miswired field connection, ESD, etc.), not to drive/sense 24V as a normal operating level.

## Documentation-only issues (fixed)

- The `Description` property on the SMBJ5.0A parts previously read "Bidirectional transient-voltage-suppression diode" — wrong, since SMBJ5.0A (no `CA` suffix) is unidirectional. Corrected.
- Same parts used the `Device:D_Schottky` symbol instead of `Device:D_TVS` — cosmetic, doesn't affect fab, left as-is where already fixed but worth knowing if you see it elsewhere.

Full component-level review with datasheet citations: [`DESIGN_REVIEW.md`](https://github.com/Instrix/Instrix-GPIO-Module/blob/main/DESIGN_REVIEW.md).
