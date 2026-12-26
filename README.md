# Haql Labs — Marketing Website

Static multi-page site for Haql Labs — deterministic, offline tools for oil and gas data.

One page per product:

- `index.html` — suite hub (what each tool is, pricing, how it works, FAQ)
- `haql-qc.html` — production data QC with verifiable audit trails
- `haql-closeout.html` — month-end closeout QC (well tests vs daily, downtime vs production, gaps, field balance, cumulatives, negatives, duplicates)
- `haql-45q.html` — 45Q MRV packager (mass balance, statutory credit rates, certification pack, Subpart RR due clock)
- `haql-engine.html` — independent reservoir-model assurance for delivered Eclipse/OPM-format runs (mass balance, convergence, reproduction, input integrity, supported deck/initialization/schedule QC, history coverage/misfit detail, baseline-vs-candidate revision deltas, bounded forecast screening, provenance, limits and pilot scope); further forecast-quality review, revision optimization/ranking, UQ and additional simulator adapters are planned; the optional in-house engine is R&D only and SPE9/OPM parity is out of scope
- `haql-copilot.html` — local-first reservoir what-if studio (separate from the ten data tools)
- `haql-emission.html` — GHG inventory reconciliation and EU ETS allowance position
- `haql-rrc.html` — Texas RRC Form PR filing QC (operator, disposition codes, district, deadline, filing status)
- `haql-dataroom.html` — A&D dataroom cross-check (production vs well master/RRC, revenue, severance, reserves, LAS)
- `haql-revenue.html` — purchaser statement audit (produced vs sold volume, price vs contract, deductions, value, duplicates, run tickets)
- `haql-units.html` — field-to-SI unit conversions (MIT)
- `haql-coords.html` — minimum curvature, DLS, UTM/WGS84 (MIT)
- `credits.html` — image credits and licenses for the field photography
- `haql-rs.html` — retired old URL; noindex redirect to `haql-engine.html`
- `docs/index.html` — public documentation hub for the ten data tools; the copilot studio is documented on its product page
- `docs/engine/index.html` — plain-language assurance guide: delivered-run
  audit scope, checks, inputs/outputs, reproducibility, public evidence,
  shipped MVP checks (deck QC, history coverage/misfit detail,
  baseline-vs-candidate revision deltas, forecast screening, tolerance
  transparency), limits and planned work
- `docs/engine/decision-grade.html` — assurance features: OPM Flow second
  opinion, Decision Risk Ledger, field maps/VTK and their limits
- `docs/engine/technical-reference.html` — optional engine R&D Technical
  Description: numerical method, assumptions, verification records, published
  failures and limitations (not a product gate)
- `docs/engine/reference-manual.html` — optional engine R&D deck keyword
  reference
- `docs/engine/analytic-jacobian.html` — optional engine R&D note on the
  analytic three-phase Jacobian
- `docs/engine/deck-properties.html` — optional engine R&D note on deck PVT,
  endpoint scaling, schedule and the SPE9 benchmark failure record
- `docs/engine/fault-barriers.html` — optional engine R&D note on fault-face
  transmissibility barriers
- `docs/engine/parallel-ensembles.html` — optional engine R&D note on parallel
  scenario execution
- `docs/qc/`, `docs/closeout/`, `docs/revenue/`, `docs/dataroom/`,
  `docs/45q/`, `docs/emission/`, `docs/rrc/`, `docs/units/`, `docs/coords/` —
  public guides for the corresponding products
- `libraries/index.html` — searchable open-source library catalogue: 17
  MIT-licensed Python and C++ libraries grouped into Reservoir & geoscience,
  Well & seismic data, and Interfaces & data intelligence. Commercial
  subscription tools (haql-qc, haql-closeout, haql-45q, haql-emission,
  haql-rrc, haql-dataroom, haql-copilot) are deliberately excluded
- `libraries/<slug>/index.html` — one page per library (package slug; `moho`
  publishes as `haql-moho`, `resopt` as `haql-resopt`, `Haql-insight` as
  `haql-insight`) with install commands, quick start, scope notes and links.
  Pages show live/queued PyPI status and note where source retains optional
  token checks.

## Open-source library catalogue
The `/libraries/` subsite is static HTML generated from the library repository
metadata and READMEs. It shares the main site's CSS, JS, fonts and deployment;
its own layer is `assets/css/libraries.css` and `assets/js/libraries.js`. No
CDN, analytics, telemetry or backend is used. Regenerate the static pages
when the PyPI rollout or library documentation changes.

## Photography
The homepage uses self-hosted field photography under public-domain, CC0 and
CC BY 2.0 licenses. Images are illustrative and do not depict customer assets
or customer locations. Full attribution is on `credits.html`. The site makes no
third-party network requests at runtime.

## Run locally
```bash
cd ~/haql-site
python3 -m http.server 8000
```

## Deployment (GitHub Pages)
1. Push to repo `haql-lab/haql-lab.github.io` on the `main` branch.
2. In Settings → Pages, set the source to **GitHub Actions**. The workflow at
   `.github/workflows/static.yml` validates the static artifact and deploys the
   repository root on every push to `main`.
3. Live at https://haql-lab.github.io/
