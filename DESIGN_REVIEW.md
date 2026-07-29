# INSTRIX GPIO Module — Design Review

Scope: full schematic hierarchy (14 sheets, `INSTRIX-GPIO-MB.kicad_sch` and all nested sheets), cross-checked against component datasheets. Focus: 24V overvoltage and short-circuit robustness on the input/output GPIO channels, as required for a lab-grade Eurocard GPIO instrument.

Method: netlist/component data pulled via KiCad's own connectivity engine (not text search), so the topology below reflects actual wiring, not assumptions.

---

## 1. CRITICAL — No series impedance between field pin and clamp diodes (input AND output) — FIXED

**Status: fixed.** One 1k 0402 series resistor (Yageo RC0402FR-071KL, LCSC C106235) now sits between the connector-side wire and the clamp-diode node on all 32 channels — this is a relocation, not an addition: the original R76-83 (1k, input) / R23-30 (220R, output) resistors, which sat on the wrong side of the clamp node (protecting only the buffer/driver IC, not the diodes — see discussion below), were removed, and the diode junction is now wired straight through to the buffer/driver IC.

- `sch/sch/input_protection.kicad_sch`: R500-R507 (BK2 instance) / R508-R515 (BK3 instance), one per channel, between the `CH_INPUT_x` hierarchical bus label and the D5x/D5x/D6x clamp junction. R76-83 removed.
- `sch/sch/output_protection.kicad_sch`: R600-R607 (BK0 instance) / R608-R615 (BK1 instance), between the `CH_OUTPUT_x` hierarchical bus label and the D2-D9/D10-D17/D18-D25 clamp junction. R23-30 removed.

**Why one resistor suffices:** the clamp diodes are shunt elements (to GND/BANK_VOLTAGE), not series elements. A single resistor placed between the connector and the diode/buffer junction node limits current on *both* paths through that node — the fault path (junction → diode → GND) and the signal path (junction → buffer/driver) — since both loops share the same series element. A second resistor on the buffer-only side, as the original design had it, carries no fault current at all (the diode-to-GND loop doesn't route through it) and was pure dead weight.

Verified via `list_schematic_nets` (diode junction now merges with the buffer/driver pin into one net, confirmed for output; for input, confirmed via `get_schematic_pin_locations` that U25's input pin is on that same merged net — its output pin is a separate node created by the buffer itself, unaffected by this change) and `run_erc` (full-hierarchy ERC unchanged at 59 violations before/after — no regressions introduced).



Traced topology:

**Input channel** (`sch/sch/input_protection.kicad_sch`, instantiated ×2 as BK2/BK3):
```
J4 pin (field wire) --wire, 0Ω-- [D50 SMBJ5.0A ∥ D58 TPD1E10B06 ∥ D66 BAT54S] --R76 (1k)-- U25 (74LVC2G17 buffer)
```

**Output channel** (`sch/sch/output_protection.kicad_sch`, instantiated ×2 as BK0/BK1):
```
U7 (SN74LVC8T245) --R23 (220Ω)-- [D2 SMBJ5.0A ∥ D10 TPD1E10B06 ∥ D18 BAT54S] --wire, 0Ω-- J3 pin (field wire)
```

A series resistor exists in both directions, but on the wrong side: it sits between the clamp network and the IC, protecting the chip. **Nothing limits current between the connector and the clamp diodes themselves.**

Component ratings vs. a sustained 24V fault (low-impedance source, e.g. miswire to a stiff 24V rail):

| Part | Rating | Notes |
|---|---|---|
| BAT54S | 200mA cont., ~250mW (SOT-23) | [datasheet](https://www.mouser.com/datasheet/2/395/BAT54%20SERIES_F1704-1139367.pdf) |
| TPD1E10B06 | ESD-transient device only, clamps ~10V @ 1A | Not rated for continuous fault current — [datasheet](https://www.ti.com/lit/ds/symlink/tpd1e10b06.pdf) |
| SMBJ5.0A | 600W pulse rating is for 8/20µs, not DC | [datasheet](https://www.littelfuse.com/assetdocs/tvs-diodes-smbj-series-datasheet?assetguid=ba555e99-a12d-4f72-a0b6-86b06c67171e) |

With zero limiting resistance, none of these three survive a sustained 24V short — the fault current is limited only by the diode's own junction resistance, i.e. amps into a SOT-23/SMB package, which cooks it in microseconds to low milliseconds.

**Fix:** put a resistor in series between the connector pad and the clamp diodes on all 32 channels (2× input banks + 2× output banks), not only between the clamps and the IC. The existing 1k (input) / 220Ω (output) values are already in a reasonable ballpark — this is a topology fix (move/duplicate the resistor), not necessarily a value change.

---

## 2. Scope mismatch: "BANK_VOLTAGE" tops out at 5V, not 24V

Traced `sch/sch/bk_voltage_selector.kicad_sch` VIN_1/2/3 → power symbols: **VCC5V / VCC3V3 / VCC1V8**. It selects logic-level rails (1.8V/3.3V/5V) for the pull-up/pull-down bias network (Q4-Q27 FET switches) and the TVS reference rail — it is not a 24V driver stage.

So this board's GPIO channels are inherently 0–5V logic I/O with a 24V-**fault-tolerance** requirement, not native 24V sourcing/sinking. Worth confirming this matches intent, since the fix in #1 should be sized for "survive a 24V fault," not "operate continuously at 24V."

---

## 3. Output short-to-GND: already handled correctly

U7 (SN74LVC8T245, VCCB ≤ 5.5V max, ~32mA output @ 5V per TI) driving into a dead short to GND through the existing 220Ω series resistor → ≈20-25mA. Safe, no fix needed here.

---

## 4. Documentation bugs

- `Description` property on D50-57 / D2-9 reads *"Bidirectional transient-voltage-suppression diode"* but the assigned MPN is **SMBJ5.0A** (no `CA` suffix = unidirectional per Littelfuse naming). Self-contradictory field.
- Same parts use symbol `Device:D_Schottky` instead of `Device:D_TVS` — misleading during schematic review, though it doesn't affect fab/BOM.

---

## 5. `sch/gpio.kicad_sch` is a dead/orphan sheet

Not referenced by any `Sheetfile` property anywhere in the hierarchy (checked all 14 sheets). Contains a full MCP23S17 + SN74LVC8T245 bank that is never instantiated/built. Appears to be a stale duplicate of the real "GPIO Banks 0 & 1" design in `gpio_output.kicad_sch`. Risk: someone edits the wrong copy later and the change silently doesn't apply to the actual board.

---

## 6. Positive: 24V backplane entry is solid

`sch/backpanel.kicad_sch`: TPS2491DGS eFuse/hot-swap controller + CSD19532Q5B (25V FET) + 4mΩ current-sense shunt + SMBJ30A-13-F TVS on the raw DIN41612 24V input. Proper inrush limiting, OV/UV shutoff, surge clamp. This part of the design is done right — the gap identified in this review is entirely at the per-channel I/O protection stage, not the bus power entry.

---

## Summary

The one fix that matters for the stated 24V/short-circuit requirement is **#1**: relocate (or add) the series resistor so it sits between the connector and the clamp diodes on all 32 GPIO channels. Everything else here is secondary (documentation clarity, dead file cleanup) or already correct (output short-to-GND, backplane power entry).
