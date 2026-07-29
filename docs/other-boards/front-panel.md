# Front Panel PCB

The INSTRIX instrument system this GPIO Module belongs to includes a separate **front panel PCB** — not yet documented here, and not part of this repository.

What's known from this board's side of the interconnect:

- Mates to this board via three 18-pin, 0.5mm-pitch FPC connectors (J3, J4, J5 on the GPIO Module).
- J3/J4 carry the 32 GPIO channels (already protected, level-translated, and clamped by this board — see [GPIO Channel Protection](../design/protection.md)).
- J5 carries a local UI bus: LCD over SPI, buttons, status LEDs, and Ethernet activity LEDs.

Once the front panel PCB has its own repository, this page should link out to its documentation rather than duplicate it. If you're starting that repo, mirror this documentation setup (MkDocs Material + GitHub Actions deploy) so both boards' docs stay consistent.
