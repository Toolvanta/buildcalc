# Construction Calculator (toolvanta-buildcalc.netlify.app)

Construction Calculator is a free, browser-only set of quantity and cost tools for people building a house in Pakistan and the wider region: plot owners, small contractors, site supervisors and the family member who has to check the thekedar's estimate. It turns plot sizes, wall lengths, slab dimensions and bar diameters into bricks, cement bags, sand and steel, and then into rupees. This README is the build prompt: an AI agent handed only this file must be able to finish the site to a high standard.

## 1. Project at a glance

| Item | Detail |
|---|---|
| Folder | `.` (repo root) |
| Live URL | https://toolvanta-buildcalc.netlify.app |
| Category | E. Home, Building & Farm |
| Sister projects | homecalc (Home Interior and Moving), solarcalc (Energy and Solar), farmcalc (Agriculture Tools) |
| Local dev port | 4187 (`npm run dev`, http://localhost:4187) |
| Tools ready | 1 of 15 (Land unit converter is finished; 14 are coming soon) |
| Audience 1: plot owners | A family that bought a 5 or 10 marla plot in a society in Lahore, Rawalpindi or Multan and wants to know what a grey structure will cost before talking to a contractor. Often checking numbers on a phone, in Urdu or Roman Urdu. |
| Audience 2: small contractors and thekedars | People who quote labour and material for 2 to 10 houses a year, need fast bills of quantities (bricks, bags, sariya) and a printable sheet to show the client. |
| Audience 3: site supervisors and civil students | People who know the formulas but want a quick check: concrete volume of a slab, steel weight by diameter, riser and tread of a stair. They care that the method is shown and the units are right. |
| Audience 4: overseas Pakistanis | Someone in Dubai, Riyadh or Manchester funding a house back home who needs to sense-check a quote sent over WhatsApp. |
| One-line promise | Measure once, get bricks, bags, steel and rupees you can check line by line, without signing up or uploading anything. |

## 2. Prompt for the AI agent

You are building Construction Calculator at toolvanta-buildcalc.netlify.app: 15 calculators for planning and costing a house, mostly for Pakistani plot owners and small contractors, but useful anywhere bricks, cement, sand and steel bars are used. One tool, the Land unit converter at `/`, is finished. Your job is to finish the other 14, apply the identity in section 5, translate the site into 10 languages, and make every page rank.

The users are not engineers. They have a plot size in marla, a drawing from a draughtsman, and a quote from a thekedar they do not fully trust. They want three things: a quantity they can order (how many bricks, how many 50 kg bags, how many kg of 12 mm sariya), a cost they can compare with the quote, and a way to show the working to someone else. Every result must therefore show its method, its assumptions (mix ratio, wastage, brick size) and a breakdown that can be printed or shared as a link.

The standard to beat is the typical Pakistani construction cost website: a single rate-per-square-foot box, pages stuffed with ads, rates of unknown date, no units, and no way to change the assumptions. Also beat the generic western concrete calculators, which ignore marla, sootar bar sizes, 9 inch brick walls and the 50 kg cement bag.

Hard constraints:

- Browser only: no server, no uploads, no database, no paid API. All maths runs in the page. Rates come from one dated data file in the repo.
- Next.js static export (`output: "export"`, `trailingSlash: true`). Content pages are rendered at build time; tool UIs are client islands.
- English at the root plus `es`, `pt`, `fr`, `de`, `ru`, `ar`, `ur`, `hi`, `id`, `zh` under prefixes, as in section 6.
- The "Site Board" identity in section 5: Oswald and Roboto Condensed, stone `#44403C` with hazard yellow, the `canvas` layout with a live dimensioned drawing on every tool.
- Technical and on-page SEO exactly as in sections 7 and 8.
- The quality bar in section 9. No invented prices: every material rate, labour rate and per-square-foot cost is a placeholder marked "to verify before launch" until checked against the named source.

Order of work:

1. Read `site.config.ts`, the existing `app/Tool.tsx`, `app/_components/UnitConverter.tsx` and `lib/unitdesk/local.ts`.
2. Set `site.theme.accent` to `#44403C` and build `app/theme.css` from section 5, plus the shared drawing canvas component.
3. Write the pure calculation modules in `lib/` with tests (steel, concrete, masonry, plaster, stair, cost) before any UI.
4. Build the tools in the order at the end of section 3, marking each `ready: true` only when it meets the definition of done.
5. Add locales in the rollout order in section 6.
6. Finish SEO, blog posts, legal pages and the logo, then run the checklist in section 10.

## 3. Tools and features

| Tool | Route | Status | Priority |
|---|---|---|---|
| Land unit converter | `/` | Finished | P0 (live, upgrade) |
| Construction cost estimator | `/construction-cost-estimator/` | Coming soon | P1 |
| Brick quantity calculator | `/brick-quantity-calculator/` | Coming soon | P1 |
| Cement and sand calculator | `/cement-and-sand-calculator/` | Coming soon | P1 |
| Steel (sariya) weight calculator | `/steel-sariya-weight-calculator/` | Coming soon | P1 |
| Staircase calculator | `/staircase-calculator/` | Coming soon | P2 |
| Roof slab concrete calculator | `/roof-slab-concrete-calculator/` | Coming soon | P1 |
| Plot sketch maker | `/plot-sketch-maker/` | Coming soon | P3 |
| Boring/borewell cost estimator | `/boring-borewell-cost-estimator/` | Coming soon | P3 |
| Plaster thickness calculator | `/plaster-thickness-calculator/` | Coming soon | P2 |
| Marble/granite cost calculator | `/marble-granite-cost-calculator/` | Coming soon | P2 |
| Column and beam concrete calculator | `/column-and-beam-concrete-calculator/` | Coming soon | P2 |
| Boundary wall cost calculator | `/boundary-wall-cost-calculator/` | Coming soon | P2 |
| House construction timeline planner | `/house-construction-timeline-planner/` | Coming soon | P3 |
| Labour cost estimator | `/labour-cost-estimator/` | Coming soon | P3 |

All rates in this section (cement per bag, bricks per thousand, steel per kg, sand per cubic foot, labour per day, cost per square foot, boring per foot) are **to verify before launch**. They live in `lib/rates.ts` with a `lastChecked` date and a `source` string per entry, and the page shows "Rates last checked: <date>" under every cost result. Source types to use: the provincial Composite Schedule of Rates (CSR) and Market Rate System published by the Punjab and Sindh Finance or Works departments, the weekly Sensitive Price Indicator and construction input prices published by the Pakistan Bureau of Statistics, and written quotes from at least two dealers per city. Physical constants (steel density, bag volume, dry volume factors) are textbook values and must be noted with their source in code comments.

### Land unit converter (`/`, Finished)

Existing features (from `app/Tool.tsx`, `app/_components/UnitConverter.tsx` and `lib/unitdesk/local.ts`):

- One numeric value (0 or more), a From unit, a To unit and a "Swap units" button.
- Eight units: marla, kanal (20 marla), square foot, square yard (gaz, 9 sq ft), square metre (exact 0.09290304 m2 per sq ft), acre or killa (43,560 sq ft), murabba (25 acres) and hectare.
- A "1 marla =" selector: 225 sq ft (LDA and most housing societies, the default) or 272.25 sq ft (traditional revenue record, where 1 acre = 8 kanal).
- Main result line, plus a table with the value in every unit at once. Values show up to 6 decimals, with scientific notation for very large or very small numbers.
- Error text "Enter a value of 0 or more." for negative or empty input.
- A note under the tool explaining that marla size differs by city and authority, and that 1 kanal = 20 marla, 1 acre = 43,560 sq ft, 1 murabba = 25 acres.
- Unit tests in `lib/unitdesk/local.test.ts` cover kanal to marla, the 272.25 marla (1 acre = 8 kanal), acre to square metre and hectare to square metre.
- Nothing is stored; state resets on reload.

Upgrades:

1. **Plot dimensions input.** A second mode, "From plot size", takes width and depth in feet (for example 25 x 45 or 30 x 60) and returns marla under both definitions, so "is 30 x 60 really 8 marla?" has a direct answer.
2. **Common plot presets** as chips: 3, 5, 7, 10 marla, 1 kanal and 2 kanal, each showing typical dimensions only after those dimensions are checked against published society plans (to verify before launch).
3. **Sarsahi and karam** as extra revenue units, added only after their definitions are verified against Punjab Board of Revenue material and covered by tests.
4. **Locale formatting.** `fmt()` is hard-coded to `en-US` and returns an em dash for non-finite values. Replace it with `Intl.NumberFormat` for the page locale, with a lakh/crore option for `ur` and `hi`, and return "n/a" instead of the dash (rule A6).
5. **Share and remember.** Encode value, units and marla definition in the URL (`?v=10&from=marla&to=sqft&m=225`) and remember the marla choice in `localStorage` under `buildcalc:land:settings`, with a "Reset" link.
6. **Copy result** button that copies "10 marla (225 sq ft) = 2,250 sq ft = 209.03 m2".
7. **Remove dead code.** `lib/unitdesk/local.ts` also carries gold, maund and gaz/hath helpers that this project does not use. Move the land functions to `lib/land.ts` and delete the rest, keeping the tests that apply.
8. **Canvas preview.** Draw the plot to scale on the section 5 canvas when the dimensions mode is used, with the ruler edge showing feet.

### Construction cost estimator (`/construction-cost-estimator/`, Coming soon)

- **Default flow:** a visitor opens the page and sees a 5 marla, double storey house in Lahore already filled in, with a grey structure cost, a finishing cost and a total, each as a range (low and high), plus a stacked bar of where the money goes.
- **Inputs and controls:**
  - Covered area: either square feet directly (100 to 50,000) or "from plot": plot size in marla or kanal (uses the land converter) times a coverage percentage (default 100% ground floor for small plots, editable 30 to 100%) times number of floors (1 to 4).
  - City: Lahore, Karachi, Islamabad/Rawalpindi, Faisalabad, Multan, Peshawar, Quetta, Other (Other asks for your own rate).
  - Construction type: grey structure only, grey plus finishing, or turnkey.
  - Finish quality: economy, standard, premium.
  - Basement: none, partial, full (adds a separate rate per square foot).
  - Rate override per component (grey, finishing, basement) in PKR per sq ft.
  - Contingency: 0 to 25%, default 10%.
- **Outputs:**
  - Total cost range, cost per sq ft used, and covered area.
  - Breakdown by stage with percentage shares: foundation, structure, masonry, roof, plumbing, electrical, plaster, flooring, woodwork, paint, fittings. Shares are user-editable and default to a split to verify before launch.
  - Stacked bar chart and a table; CSV export (`construction-cost.csv`), print sheet, copy summary and share link.
- **Advanced options:** separate rates for ground and upper floors; an "already paid" column to track spend against the estimate; inflation adjustment (% per year, months until start).
- **Validation and edge cases:** area 0 shows an empty state, not "PKR 0"; coverage above 100% is refused; more than 4 floors shows a note that building bylaws and structural design apply; very large areas (over 50,000 sq ft) show a warning that this is a house tool; rates of 0 are allowed only with a visible "rate missing" flag.
- **Presets and examples:** 5 marla double storey in Lahore, 10 marla single storey in Multan, 1 kanal double storey with basement in Islamabad, 120 sq yard house in Karachi.
- **Formula or method:** cost = covered area x rate per sq ft for the chosen city, type and quality, plus basement area x basement rate, plus contingency. City rates are to verify before launch from contractor quotes and the provincial Market Rate System, and must be stored with a date.
- **Privacy note:** all inputs stay in the browser. The last inputs are saved in `localStorage` as `buildcalc:cost:inputs` with a "Clear saved data" control.

### Brick quantity calculator (`/brick-quantity-calculator/`, Coming soon)

- **Default flow:** a 10 ft x 10 ft, 9 inch wall is loaded; the page shows bricks, mortar volume, cement bags and sand, with the wall drawn to scale and brick courses visible on the canvas.
- **Inputs and controls:**
  - Wall length (ft, 0.5 to 1,000) and height (ft, 0.5 to 50), or metric (m).
  - Thickness: 4.5 inch (half brick), 9 inch (one brick), 13.5 inch (one and a half), or custom.
  - Brick size: standard Pakistani brick (nominal 9 x 4.5 x 3 inch, to verify against the PS standard), Indian modular (190 x 90 x 90 mm), or custom in inches or mm.
  - Mortar joint thickness: default 3/8 inch (10 mm), range 5 to 20 mm.
  - Mortar mix: 1:4, 1:5, 1:6 cement to sand.
  - Openings: add doors and windows by width x height; they are subtracted.
  - Wastage: 0 to 15%, default 5%.
  - Multiple walls: a list with add, duplicate and delete.
- **Outputs:** brick count (rounded up to the next 100 and also shown exact), bricks per sq ft of wall, mortar wet and dry volume, cement bags (50 kg), sand in cft; optional cost if rates are entered. Table per wall, totals row, CSV, print, share link.
- **Advanced options:** frog filled or not; brick price per thousand; "order in truckloads" with editable truck capacity.
- **Validation and edge cases:** openings larger than the wall are rejected with a message naming the wall; thickness not a multiple of brick width shows a note; zero height or length gives an empty state; mixing feet and metres in one list is not allowed (one unit system per project).
- **Presets and examples:** 9 inch boundary wall 100 ft x 7 ft; 4.5 inch partition 12 x 10 ft with a door; 13.5 inch load-bearing wall.
- **Formula or method:** bricks = wall volume / volume of one brick with mortar (each dimension plus one joint), less openings, plus wastage. Mortar = wall volume minus brick volume (without joints), converted to dry volume with a factor (textbook range about 1.27 to 1.33, default to verify) then split by mix ratio. Cement bag volume uses 50 kg at a bulk density to verify (textbook 1,440 kg/m3).
- **Privacy note:** walls and settings are saved in `localStorage` as `buildcalc:brick:walls`; nothing leaves the browser.

### Cement and sand calculator (`/cement-and-sand-calculator/`, Coming soon)

- **Default flow:** "Concrete, 1:2:4, 1 cubic metre" is preselected and returns cement bags, sand and crush (aggregate), with a toggle to switch the job to masonry mortar or plaster.
- **Inputs and controls:**
  - Job type: concrete, brick mortar, plaster, floor screed.
  - Volume entry: direct (m3 or cft) or by dimensions (L x W x thickness in ft/in or m/mm).
  - Mix: for concrete 1:1.5:3, 1:2:4, 1:3:6, or custom; for mortar and plaster 1:3 to 1:8.
  - Dry volume factor: default per job type (to verify), editable 1.2 to 1.6.
  - Bag size: 50 kg default, or 40 kg and 25 kg.
  - Wastage: 0 to 15%.
- **Outputs:** cement bags (exact and rounded up), sand in cft and m3, crush in cft and m3, water estimate from a water-cement ratio input (default 0.5, range 0.35 to 0.7); optional cost; breakdown table, copy, CSV, print, share link.
- **Advanced options:** sand bulking allowance for damp sand; truck or trolley counts with editable capacity; conversion of sand cft to "trolley" or "mazda" units where the user enters local capacity.
- **Validation and edge cases:** mix parts must be positive; ratios like 1:0:0 are refused; very small volumes (under 0.01 m3) show "less than one bag"; mixed units are converted, never summed raw; locale decimal comma accepted in `de`, `fr`, `es`, `pt`, `id`, `ru`.
- **Presets and examples:** 4 inch floor screed in a 12 x 14 ft room, 1:2:4 lintel, 1:6 plaster for a 10 x 10 ft wall both sides.
- **Formula or method:** dry volume = wet volume x factor; each ingredient = dry volume x part / sum of parts; cement bags = cement volume x density / bag mass. Textbook method as taught in Pakistani civil engineering diplomas; constants verified against a standard quantity surveying text before launch.
- **Privacy note:** settings saved as `buildcalc:mix:settings`; nothing is uploaded.

### Steel (sariya) weight calculator (`/steel-sariya-weight-calculator/`, Coming soon)

- **Default flow:** 12 mm bar, 40 ft, 10 bars loaded; result in kg and in local "sootar" naming, with weight per foot and per metre and a cost line if a rate is set.
- **Inputs and controls:**
  - Bar size: mm (6, 8, 10, 12, 16, 20, 25, 32) or sootar (2, 3, 4, 5, 6, 8, with the inch and nearest mm shown; mapping to verify against mill catalogues).
  - Length per bar: ft or m (default 40 ft, the common bar length, to verify).
  - Number of bars, or total running length.
  - Steel rate per kg or per ton (optional).
  - A bar schedule table with several rows (size, length, count).
- **Outputs:** kg per metre and per foot, total kg and tons, cost, bars per ton; schedule totals grouped by diameter; CSV, print, copy, share link.
- **Advanced options:** lap length allowance (multiple of diameter, default 50d, editable, to verify with the designer); bend and hook allowance per bar; rolling tolerance percentage.
- **Validation and edge cases:** diameters outside 4 to 50 mm are refused; zero count gives empty state; mixing mm and sootar in one schedule is allowed because each row converts to mm first; very large schedules (over 500 rows) stay fast.
- **Presets and examples:** slab mesh of 10 mm bars, a 9 x 12 inch column with 4 bars of 16 mm, 100 kg check of a dealer's bundle.
- **Formula or method:** mass per metre = pi/4 x d2 x 7,850 kg/m3, which gives d2/162.2 kg per metre with d in mm. This follows from the standard density of steel; note it in code with the derivation and test 12 mm = 0.888 kg/m.
- **Privacy note:** schedules stay in the browser, saved as `buildcalc:steel:schedule`.

### Staircase calculator (`/staircase-calculator/`, Coming soon)

- **Default flow:** floor to floor height 10.5 ft, straight flight; the page returns number of risers, riser height, tread depth, total run and stringer length, and draws the stair in side view on the canvas.
- **Inputs and controls:**
  - Floor to floor height (ft and in, or mm), 6 to 20 ft.
  - Stair type: straight, L shaped with landing, U shaped (dog-legged, common in Pakistani houses).
  - Target riser: default 6.5 in, range 5 to 8 in; target tread: default 10 in, range 8 to 14 in.
  - Stair width (default 3.5 ft), waist slab thickness (default 5 in), nosing (0 to 1.5 in).
  - Available length of stairwell (optional) to test fit.
- **Outputs:** risers and treads count, actual riser and tread, comfort check (2R + T), total going, landing size, headroom warning, concrete volume of waist slab and steps, steel estimate optional; side-view drawing with dimensions; print and PNG export of the drawing.
- **Advanced options:** winders instead of a landing; separate first-flight count for dog-legged stairs; metric rounding to 5 mm.
- **Validation and edge cases:** riser over the bylaw maximum (value to verify against LDA, CDA and Karachi building regulations) shows a red flag; stairwell too short shows how much longer it must be; fractional risers are always rounded up, never down.
- **Presets and examples:** 10 ft and 11 ft storey heights; dog-legged stair in a 5 marla house; external stair to the roof.
- **Formula or method:** risers = ceil(height / target riser); actual riser = height / risers; comfort rule 2R + T within 600 to 650 mm (Blondel rule as given in standard architecture references, to cite).
- **Privacy note:** inputs saved as `buildcalc:stair:inputs`; no uploads.

### Roof slab concrete calculator (`/roof-slab-concrete-calculator/`, Coming soon)

- **Default flow:** a 25 x 45 ft slab at 5 inch thickness, 1:2:4 mix; the page shows concrete volume, cement bags, sand, crush and an optional steel estimate, with the slab drawn in plan.
- **Inputs and controls:**
  - Slab shape: rectangle, L shape (two rectangles), or several rectangles summed; dimensions in ft or m.
  - Thickness: inches (4 to 8 typical) or mm.
  - Openings: stairwell, shaft or skylight to subtract.
  - Mix: 1:1.5:3, 1:2:4, custom.
  - Beams below slab: optional count and size, added to volume.
  - Steel: main and distribution bar size and spacing (optional).
- **Outputs:** wet volume (cft and m3), dry volume, cement bags, sand cft, crush cft, water litres, steel kg if spacing given; number of ready-mix truck loads with editable truck capacity; cost; table, CSV, print, share.
- **Advanced options:** parapet and drop edge; separate thickness for sunshades; pour planning: how many mixer batches per bag mix.
- **Validation and edge cases:** thickness under 3 inch or over 12 inch gets a "check with your engineer" note; openings larger than slab rejected; mixed units refused; zero area empty state.
- **Presets and examples:** 5 marla roof, 10 marla roof with stair opening, car porch slab.
- **Formula or method:** volume = area x thickness; dry volume factor about 1.54 for concrete (textbook value, to verify); steel by bar count = span / spacing + 1 in each direction, times bar length, times d2/162.2.
- **Privacy note:** saved as `buildcalc:slab:inputs`.

### Plot sketch maker (`/plot-sketch-maker/`, Coming soon)

- **Default flow:** a blank 25 x 45 ft rectangular plot appears on the full-width canvas with the road side marked; the user types side lengths and gets a dimensioned sketch to download as PNG or PDF.
- **Inputs and controls:**
  - Shape: rectangle, corner plot, trapezium, irregular polygon (3 to 8 sides).
  - Side lengths in ft, in or m; one diagonal per extra side for irregular plots.
  - Road side, road width, north arrow angle, neighbouring plot labels, plot number and society name (free text).
  - Labels: setbacks (front, rear, side) as dashed inner lines.
  - Floating toolbar: select, move vertex, add vertex, measure, undo, redo, zoom, fit.
- **Outputs:** area in sq ft, marla (both definitions), kanal and m2; perimeter; a clean sketch with dimension lines; export PNG (1600 px), SVG, A4 PDF via print, and a share link that encodes the geometry.
- **Advanced options:** snap to 0.5 ft; grid on or off; show setback area as buildable area; Urdu labels on the sketch.
- **Validation and edge cases:** an irregular four-sided plot without a diagonal cannot be fixed, so the tool asks for the diagonal and explains why; sides that cannot close (triangle inequality fails) give a human message; self-crossing polygons are refused; very thin plots are still drawn at a readable scale.
- **Presets and examples:** 5 marla 25 x 45, 10 marla 35 x 65, a corner plot with a chamfer, an irregular agricultural strip.
- **Formula or method:** triangulate from sides and diagonals with the law of cosines, place vertices, then area by the shoelace formula; tests use a 3-4-5 triangle and a known trapezium.
- **Privacy note:** the sketch never leaves the browser. Drawings are saved in `localStorage` as `buildcalc:sketch:drawings` (up to 10) with a "Delete" per drawing.

### Boring/borewell cost estimator (`/boring-borewell-cost-estimator/`, Coming soon)

- **Default flow:** 150 ft boring with 1.5 inch PVC pipe and a 1 hp motor; the page shows drilling, pipe, strainer, motor, fittings and labour lines and a total.
- **Inputs and controls:**
  - Depth (ft or m, 20 to 1,500); water table depth (optional).
  - Drilling method: manual (hand boring), machine (rotary).
  - Pipe material and size: PVC or GI, 1.25 to 4 inch.
  - Strainer length (ft); gravel packing on or off.
  - Pump: hand pump, surface pump, submersible; power in hp.
  - Rates: drilling per ft, pipe per ft, strainer per ft, pump price, labour, all to verify before launch.
- **Outputs:** cost per line and total, cost per ft, a depth diagram on the canvas showing water table, pipe and strainer; CSV, print, share.
- **Advanced options:** depth bands with different per-ft rates (soft soil, then rock); electric connection cost; future pump replacement reserve.
- **Validation and edge cases:** pump head below required lift gives a warning linking to solarcalc's Water pump size calculator; strainer longer than depth rejected; very deep bores flagged as needing a hydro-geological survey.
- **Presets and examples:** domestic boring in Lahore, deeper boring in Islamabad or Quetta, hand pump in a rural Punjab home.
- **Formula or method:** sum of quantity x rate per item; per-ft rates by city are to verify before launch with local drilling contractors and the provincial CSR if it lists boring.
- **Privacy note:** saved as `buildcalc:boring:inputs`.

### Plaster thickness calculator (`/plaster-thickness-calculator/`, Coming soon)

- **Default flow:** a 10 x 10 ft wall, both sides, 1/2 inch, 1:4 mix; shows area, mortar volume, cement bags and sand.
- **Inputs and controls:**
  - Area: direct sq ft or m2, or by walls (length x height) with openings.
  - Sides: one or both.
  - Thickness: 1/2 inch (12 mm) internal, 3/4 inch (20 mm) external, or custom 6 to 30 mm.
  - Mix: 1:3, 1:4, 1:5, 1:6.
  - Ceiling plaster on or off with ceiling area.
  - Wastage and dry volume factor (defaults to verify).
- **Outputs:** total area, wet and dry mortar, cement bags, sand cft, cost; per-wall table; CSV, print, share.
- **Advanced options:** two-coat plaster with separate thicknesses; uneven brickwork allowance in mm; rate per sq ft for labour.
- **Validation and edge cases:** thickness over 30 mm suggests checking the wall instead; openings bigger than walls refused; zero area empty state.
- **Presets and examples:** one room 12 x 14 x 10 ft with a door and a window; external plaster on a 5 marla front elevation.
- **Formula or method:** wet volume = area x thickness; dry = wet x factor; split by mix; bags from density.
- **Privacy note:** saved as `buildcalc:plaster:inputs`.

### Marble/granite cost calculator (`/marble-granite-cost-calculator/`, Coming soon)

- **Default flow:** a 12 x 14 ft room floor in local marble with skirting; shows area, slabs or tiles needed, material, labour, polish and total.
- **Inputs and controls:**
  - Rooms list: length x width (ft or m), plus skirting height (default 4 in) and perimeter minus doors.
  - Stone: marble, granite, other; name (free text, such as Botticino or Ziarat white); format: slabs or tiles with size.
  - Rate per sq ft for stone, laying labour, cutting, grinding and polish (all to verify before launch).
  - Wastage: default 10%, higher for diagonal patterns.
  - Stairs: treads and risers count with sizes.
- **Outputs:** area by room, total sq ft incl. wastage, tiles or slabs count, cost per line, total, cost per sq ft; comparison with up to three stone choices side by side; CSV, print, share.
- **Advanced options:** border and inlay strip length; sealing cost; transport.
- **Validation and edge cases:** tile larger than room in one direction flags cuts; diagonal laying raises wastage automatically with a note; zero rates highlighted.
- **Presets and examples:** TV lounge, stair of 18 steps, kitchen counter in granite with running feet input.
- **Formula or method:** area x (1 + wastage) x rate; tiles = ceil(area / tile area x (1 + wastage)).
- **Privacy note:** saved as `buildcalc:stone:inputs`.

### Column and beam concrete calculator (`/column-and-beam-concrete-calculator/`, Coming soon)

- **Default flow:** 12 columns of 9 x 12 inch, 10 ft high, with 4 bars of 16 mm and 8 mm ties at 6 inch; shows concrete, cement, sand, crush and steel.
- **Inputs and controls:**
  - Element list: column or beam; size (width x depth in inches or mm); length or height; count.
  - Main bars: count and diameter; ties or stirrups: diameter and spacing; cover (default 1.5 inch).
  - Mix ratio and wastage.
- **Outputs:** concrete volume, materials, main steel kg, tie steel kg (with tie length from section minus cover plus hooks), total steel by diameter, cross-section drawing on the canvas; CSV, print, share.
- **Advanced options:** lap splices per column; development length allowance; footing pads as a separate element type.
- **Validation and edge cases:** cover larger than half the section is refused; too many bars to fit in the section with minimum spacing flagged; tie spacing of 0 refused.
- **Presets and examples:** 9 x 9 inch columns for a single storey, 9 x 18 inch beams over a 14 ft span.
- **Formula or method:** volume = section area x length x count; tie length = 2 x (b + d - 4 x cover) + hook allowance; steel weight d2/162.2. This is a quantity tool, not a structural design tool, and the page says so.
- **Privacy note:** saved as `buildcalc:rcc:elements`.

### Boundary wall cost calculator (`/boundary-wall-cost-calculator/`, Coming soon)

- **Default flow:** a 10 marla plot perimeter, 7 ft high, 9 inch wall with pillars every 10 ft; shows bricks, cement, sand, labour and cost per running foot.
- **Inputs and controls:**
  - Length: direct running ft, or from plot width and depth with gate opening subtracted.
  - Height above ground; foundation depth and width; DPC on or off.
  - Thickness: 4.5 or 9 inch; pillars: spacing and size (for example 13.5 x 13.5 inch).
  - Plaster: none, one side, both sides.
  - Coping or grill on top (optional height).
  - Rates for bricks, cement, sand, labour per ft (all to verify).
- **Outputs:** quantities, cost per running ft, total, side elevation on the canvas showing pillars and gate; CSV, print, share.
- **Advanced options:** stepped walls on sloping ground; barbed wire or grill cost per ft.
- **Validation and edge cases:** height above the bylaw limit for boundary walls (to verify per authority) flagged; gate wider than a side refused.
- **Presets and examples:** 5 marla front and side walls, 1 kanal full perimeter, farmhouse wall of 500 ft.
- **Formula or method:** reuses the brick and plaster modules, plus foundation and pillar volumes.
- **Privacy note:** saved as `buildcalc:wall:inputs`.

### House construction timeline planner (`/house-construction-timeline-planner/`, Coming soon)

- **Default flow:** pick a start date and "5 marla double storey, grey plus finishing"; get a stage-by-stage Gantt from excavation to handover, with today's stage highlighted.
- **Inputs and controls:**
  - Start date; house size preset; floors; basement.
  - Stage list: excavation, foundation, DPC, ground floor walls, roof slab, upper floor, plumbing and electrical rough-in, plaster, flooring, woodwork, paint, fittings, handover. Each with duration in days (defaults to verify with at least two contractors) and dependencies.
  - Curing days after each slab pour (editable).
  - Non-working days: Fridays optional, Eid holidays entered by the user, monsoon months flag.
- **Outputs:** Gantt chart, stage list with start and end dates, total weeks, critical path; payment milestones if amounts are entered; export ICS calendar file, CSV, print.
- **Advanced options:** reorder stages, run two in parallel, add custom stages.
- **Validation and edge cases:** circular dependencies refused; durations of 0 allowed only for milestones; start date in the past allowed with a "progress" mode that marks stages done.
- **Presets and examples:** 5 marla, 10 marla and 1 kanal houses; grey structure only.
- **Formula or method:** critical path scheduling over a directed acyclic graph with calendar days and excluded dates.
- **Privacy note:** plans saved as `buildcalc:timeline:plans`; ICS is generated in the browser.

### Labour cost estimator (`/labour-cost-estimator/`, Coming soon)

- **Default flow:** "brick masonry, 10,000 bricks" shows mason days, helper days and cost, with a daily-wage or per-unit (theka) comparison.
- **Inputs and controls:**
  - Job type: brickwork (per 1,000 bricks), plaster (per 100 sq ft), concrete (per cft or m3), tile or marble (per sq ft), steel fixing (per kg), shuttering (per sq ft).
  - Quantity in that unit (or import from another tool via the share link).
  - Productivity per mason day and helpers per mason (defaults from the provincial CSR labour norms, to verify).
  - Daily wage for mason and helper, or contract rate per unit (both to verify).
  - Working hours per day.
- **Outputs:** mason days, helper days, crew size for a target finish date, cost by daily wage versus per-unit contract, difference; table, CSV, print.
- **Advanced options:** overtime; food and transport allowance per day; multiple jobs summed.
- **Validation and edge cases:** productivity of 0 refused; unrealistic crews (more than 30 people on a 5 marla plot) flagged.
- **Presets and examples:** plaster of a 5 marla house, tile work in two bathrooms.
- **Formula or method:** days = quantity / productivity; cost = days x wage; compared with quantity x contract rate.
- **Privacy note:** saved as `buildcalc:labour:inputs`.

### Build order

1. Steel (sariya) weight calculator: high search demand, a single formula, fast to ship.
2. Brick quantity calculator and Cement and sand calculator: share the mortar module.
3. Roof slab concrete calculator: reuses the concrete module.
4. Construction cost estimator: highest demand, but depends on the rates file being verified.
5. Plaster thickness calculator, Column and beam concrete calculator, Boundary wall cost calculator: built from the same modules.
6. Staircase calculator and Marble/granite cost calculator.
7. Labour cost estimator and Boring/borewell cost estimator: need more rate verification.
8. House construction timeline planner: scheduling logic and ICS export.
9. Plot sketch maker: the heaviest canvas work, done last.
10. Then the Land unit converter upgrades.

## 4. UI and UX

**Home page.** The Land unit converter sits at the top as the main tool, inside the drawing canvas. Below it, the 15 tools are grouped under four named headings, each a row of cards with a small line icon:

- **Plot and land:** Land unit converter, Plot sketch maker, Boundary wall cost calculator.
- **Concrete and steel:** Roof slab concrete calculator, Column and beam concrete calculator, Steel (sariya) weight calculator, Cement and sand calculator.
- **Walls and finishes:** Brick quantity calculator, Plaster thickness calculator, Marble/granite cost calculator, Staircase calculator.
- **Budget and schedule:** Construction cost estimator, Labour cost estimator, Boring/borewell cost estimator, House construction timeline planner.

Then a short "How we calculate" block linking the method notes, the two blog posts, an FAQ and the sponsor list.

**Tool page anatomy (desktop, 1024 px and wider):**

1. H1 and a one-line intro above the canvas.
2. The canvas: an edge-to-edge drawing area showing the wall, slab, stair or plot to scale, with a floating input toolbar docked on its left and a floating results card on its right.
3. Below the canvas: the breakdown table and export buttons.
4. "How it is calculated" (the method, assumptions and source), then "How to use" steps, then the FAQ, then related tools.
5. The sponsor list in a sticky right rail beside sections 3 and 4, never over the canvas.

**States:**

- **Empty state:** every tool loads with a real example (a 10 x 10 ft wall, a 5 marla roof) and a "Clear to start" button, so the canvas is never blank.
- **Loading:** calculations are instant. The Plot sketch maker's PDF and PNG export and the timeline's ICS generation show a small progress line; PNG export runs off the main thread where `OffscreenCanvas` is available.
- **Errors:** written for people, next to the field: "The door is wider than this wall. Make the wall longer or the door narrower." The canvas outlines the bad element in the danger colour and with a dashed stroke, so colour is not the only cue.
- **Success:** the results card shows the main number large, then "Next: cost these bricks" or "Next: add the steel" linking to the related tool with values carried in the URL.

**Mobile at 360 px:** the canvas becomes a 4:3 block at the top with pinch zoom, the floating toolbar turns into a bottom sheet with the inputs, and the results card sits directly under the canvas. Tap targets are 44 px. Tables scroll inside their own box, never the page.

**Keyboard and screen readers (WCAG 2.2 AA):** every input has a visible label with its unit; the canvas has a text alternative that lists the dimensions and is updated with `aria-live="polite"` when results change; plot sketch vertices can be moved with arrow keys (Shift for 1 ft steps); focus rings use the hazard yellow on stone in dark mode and stone on yellow in light mode.

**Autosave and reset:** inputs save to `localStorage` under `buildcalc:<tool>:...` keys. Every tool has "Reset to example" and "Clear saved data".

**Undo:** list-based tools (walls, bar schedule, rooms, sketch vertices, timeline stages) support undo and redo with Ctrl+Z and Ctrl+Shift+Z and toolbar buttons.

**Sharable URLs:** every calculator encodes its inputs in the query string so a contractor can send a link on WhatsApp and the client sees the same numbers.

**Print:** a print stylesheet produces a one-page A4 "quantity sheet": project name field, date, inputs, results table, method, rates date and a signature line. The canvas prints as a line drawing without the grid.

**Performance budget:** under 150 KB gzip JS per tool route, LCP under 2.5 s on 4G, CLS under 0.1, INP under 200 ms. The canvas uses SVG for simple tools and loads the heavier sketch editor only on `/plot-sketch-maker/`.

## 5. Visual identity

**Theme name: Site Board.** The mood is a construction site hoarding: poured concrete greys, a hazard yellow band, stencilled condensed type and measured lines. It should feel practical and sure of itself, like a well-kept site office drawing board, not like a hardware store advert.

**Fonts** (exactly two families):

| Role | Family | Weights | Use |
|---|---|---|---|
| Headings, big result numbers, labels on the drawing | Oswald | 500, 700 | H1 to H3, the main result figure, ruler numbers |
| Body, inputs, tables | Roboto Condensed | 400, 600 | Paragraphs, form labels, tables (with `font-variant-numeric: tabular-nums`) |

Both fonts have `latin`, `latin-ext` and `cyrillic` subsets (checked in font-data.json), so Russian headings keep Oswald.

```ts
import { Oswald, Roboto_Condensed } from "next/font/google";

export const heading = Oswald({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["500", "700"],
  display: "swap",
  variable: "--tk-font-heading",
});

export const body = Roboto_Condensed({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "600"],
  display: "swap",
  preload: false,
  variable: "--tk-font-body",
});
```

**Colour tokens** (`app/theme.css`, loaded after `@tools/ui/styles.css`; `site.theme.accent` must be changed from `#e07bea` to `#44403C`):

| Token | Light | Dark | Role |
|---|---|---|---|
| `--tk-brand` | `#44403C` | `#44403C` | Stone: header band, primary buttons, canvas frame |
| `--tk-brand-ink` | `#FACC15` | `#FACC15` | Hazard yellow text and icons on the stone brand |
| `--tk-accent-2` | `#8A5A00` | `#FACC15` | Links and highlights (dark ochre in light, yellow in dark) |
| `--tk-bg` | `#F5F5F4` | `#171412` | Page background, a light concrete |
| `--tk-surface` | `#FFFFFF` | `#292524` | Cards and the results panel |
| `--tk-ink` | `#1C1917` | `#F5F5F4` | Body text |
| `--tk-muted` | `#57534E` | `#A8A29E` | Hints and units |
| `--tk-border` | `#D6D3D1` | `#44403C` | 1 px rules and drawing grid |
| `--tk-success` | `#15803D` | `#4ADE80` | Passing checks |
| `--tk-warning` | `#A16207` | `#FBBF24` | Assumption notes |
| `--tk-danger` | `#B91C1C` | `#F87171` | Errors and failed checks |

Hazard yellow `#FACC15` is a fill colour (warning stripes, the active ruler tick, focus rings in dark mode) with `#1C1917` text on top. It is never used as text on a light background.

Measured with `node scripts/contrast.mjs`:

| Pair | Light | Dark |
|---|---|---|
| ink on bg | 16.03:1 | 16.81:1 |
| muted on bg | 6.99:1 | 7.27:1 |
| accent-2 on bg | 5.43:1 | 11.97:1 |
| accent-2 on surface | 5.93:1 | 9.91:1 |
| brand-ink on brand | 6.71:1 | 6.71:1 |
| success / warning / danger on surface | 5.02 / 4.92 / 6.47:1 | 8.71 / 9.09 / 5.48:1 |
| ink `#1C1917` on hazard yellow `#FACC15` | 11.42:1 | 11.42:1 |

**Layout: `canvas`.**

- **Header:** a stone band 56 px tall. The logo mark sits at the inline start with the name "Construction Calculator" in Oswald 500, uppercase with slight letter spacing. A single "Tools" button opens a full-width panel with the four groups. The language switcher is a compact select at the inline end showing the language in its own name.
- **Home page:** the main converter in a canvas block at full width, then the four tool groups as rows of cards, then method notes, blog, FAQ and sponsors.
- **Tool page grid:** the canvas spans the full content width (max 1280 px) with floating panels; below it a 12-column grid with content in 8 columns and the sponsor rail in 4.
- **Panels and cards:** corner radius 2 px, 1 px `--tk-border` lines, no drop shadows. Floating panels get a 2 px stone top border instead of a shadow. The canvas background is a faint 1 ft grid in `--tk-border`. Icons are 1.5 px stroke line drawings on a 24 px grid, squared ends, in the style of drafting symbols (trowel, brick, rebar, stair, level).
- **Signature detail: the ruler edge.** The top and inline-start edges of every canvas carry a measuring tape ruler whose tick marks are real: they show feet and inches (or metres) at the current scale of the drawing. When the user types a wall length, the ruler re-scales and the hazard yellow tick marks the end of the wall. No other project has this.
- **Motion:** dimension lines draw in over 180 ms and the ruler re-scales over 220 ms with an ease-out curve. Nothing else animates. Under `prefers-reduced-motion: reduce`, all of it switches to an instant change.

**How this differs from its sisters.** homecalc (Home Interior and Moving) is a warm terracotta and linen magazine with serif headings and room photographs in line art; solarcalc (Energy and Solar) is a midnight blue dashboard of tiles and live charts with sunlight yellow; farmcalc (Agriculture Tools) is an olive and soil brown reference book with searchable tables. Construction Calculator is the only one that is grey, condensed, square-cornered and drawing-led, with the measured ruler edge.

**Logo prompt:**

> A flat vector logo mark of three courses of bricks in a running bond, seen straight on, with a steel measuring tape pulled across the top course and its hook bent over the right edge. Bricks in stone grey #44403C with thin #F5F5F4 mortar lines, the tape in hazard yellow #FACC15 with four short dark tick marks in #1C1917. Geometric, square corners, 2 px stroke weight at 64 px size, no gradients, no shadows, no text. The silhouette must stay readable at 16 px: at that size the tape becomes a single yellow bar over two brick rows.

Negative prompt: no letters, no words, no hard hat, no house outline, no crane, no 3D, no bevel, no gradient, no photorealism, no clip art, no drop shadow, no extra colours.

Variants:

- **Favicon:** two brick rows and the yellow tape bar only, on a stone square, at 16, 32 and 48 px.
- **Horizontal lockup:** the mark plus "CONSTRUCTION CALCULATOR" in Oswald 700 in `#44403C`, mark height equal to cap height times 1.6.
- **Dark mode:** bricks in `#A8A29E` outlines on `#171412`, tape stays `#FACC15`.

Deliverables in `public/brand/`: `mark.svg`, `lockup.svg`, `mark-dark.svg`, `favicon.ico`, `apple-touch-icon.png` (180 px), `og-default.png` (1200 x 630, stone background with the ruler edge and the lockup). Copy `icon.png` (512) and `apple-icon.png` (180) into `app/`.

## 6. Languages

English stays at the root. Ten more locales use path prefixes: `es` Spanish, `pt` Portuguese, `fr` French, `de` German, `ru` Russian, `ar` Arabic, `ur` Urdu, `hi` Hindi, `id` Indonesian, `zh` Chinese (Simplified).

**Routing:** `app/[locale]/...` with `generateStaticParams` returning the 10 codes; the root serves English from the same components. Slugs stay in English in every locale (`/ur/steel-sariya-weight-calculator/`). No redirect by IP or browser language; a dismissible "View this page in اردو?" bar appears when `navigator.language` differs, and the choice is saved as `buildcalc:locale`.

**Messages:** typed JSON in `messages/<locale>.json`, keyed by tool and field. Missing keys fall back to English at build time and fail CI through the missing-key check. A locale is only published when every string on that page is translated.

**Formatting:** `Intl.NumberFormat` and `Intl.DateTimeFormat` with the page locale for every number, currency and date:

- `ar`: Arabic-Indic digits or Latin digits as a user setting (default Latin, because construction drawings use Latin digits).
- `ur`: lakh and crore grouping for PKR as an option (`en-PK` style grouping or the `ur-PK` locale with `numberingSystem` set by the user).
- `hi`: lakh grouping (`en-IN` style) for INR.
- Units are never translated as symbols: "ft", "m", "kg" stay, but the words around them are translated.

**RTL for `ar` and `ur`:** `dir="rtl"` on `<html>`, logical CSS properties everywhere, the ruler edge moves to the inline-start side, and arrows and chevrons mirror. The canvas drawing, number inputs and charts stay LTR (`dir="ltr"` on the canvas and on numeric fields), because dimension strings read left to right.

**Fonts per script:**

- Arabic: Noto Naskh Arabic (replaces both families on `ar` pages; Oswald kept only for the brand name).
- Urdu: Noto Nastaliq Urdu for headings and short UI, Noto Naskh Arabic for tables and form labels, line height 1.9 for Nastaliq.
- Hindi: Noto Sans Devanagari for body, Oswald for headings.
- Chinese: system stack (`"PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif`), no web font.
- Russian: Oswald has Cyrillic, so headings keep it; body stays Roboto Condensed.

**Localised content beyond words:**

| Tool | What changes per locale |
|---|---|
| Land unit converter | Marla and kanal matter in `ur` and `hi` (with a note that Indian states use bigha and gaj with different sizes, not added until verified); `es`, `pt`, `fr`, `de`, `ru`, `id`, `zh` lead with m2, hectare and acre. |
| Construction cost estimator | Currency (PKR, INR, AED, SAR, IDR and others), city list per market, and rates entered by the user outside Pakistan because no verified data exists. |
| Brick quantity calculator | Default brick size: Pakistani nominal in `ur`, Indian modular in `hi`, metric blocks elsewhere. |
| Cement and sand calculator | Bag size: 50 kg in `ur`, `hi`, `ar`; 25 kg and 40 kg options shown first in `de`, `fr`, `es`. |
| Steel (sariya) weight calculator | "Sariya" and sootar names in `ur` and `hi`; mm only elsewhere. |
| Staircase calculator | Riser limits refer to the local building regulations, which must be verified per country before any number is shown. |
| Timeline planner | Weekend (Friday in `ar`, Sunday elsewhere), local holidays entered by the user. |

**Rollout order:**

| Order | Locale | Reason |
|---|---|---|
| 1 | `ur` | Home market; most plot owners search in Urdu or Roman Urdu. |
| 2 | `hi` | Same brick, cement and steel vocabulary; large search volume for construction calculators. |
| 3 | `ar` | Gulf-based overseas Pakistanis and Arab builders; currency and bag sizes are similar. |
| 4 | `id` | Large mobile audience building with brick and concrete. |
| 5 | `es` | Latin American self-builders; metric units. |
| 6 | `pt` | Brazil, a large self-build market. |
| 7 | `fr` | West and North Africa use concrete block construction. |
| 8 | `ru` | Central Asia and Russia. |
| 9 | `de` | Smaller fit (different trades), but high-value traffic. |
| 10 | `zh` | Lowest fit for local units; ship last. |

**SEO per locale:** translated title, description, H1, intro and FAQ, written by a native speaker around the terms people search (for example "سریا کا وزن" in Urdu, "सरिया वजन कैलकुलेटर" in Hindi, "calculadora de ladrillos" in Spanish), not word-for-word. Every page carries hreflang for all 11 locales plus `x-default` pointing to English, and each locale has its own sitemap with `xhtml:link` alternates.

## 7. Technical SEO

- **Rendering:** static export. H1, intro, method, steps, FAQ, related links and JSON-LD render at build time in the server `page.tsx`; the calculator and canvas are client islands. With JavaScript off, each page still explains its method and shows the worked example as static HTML.
- **URLs:** `trailingSlash: true`, lowercase, hyphenated English slugs, one canonical per page (`https://toolvanta-buildcalc.netlify.app/brick-quantity-calculator/`). Query strings used for shared state are excluded from the canonical.
- **Robots and sitemap:** `app/robots.ts` allows all and points to `/sitemap.xml`. `app/sitemap.ts` lists only `ready: true` tools, blog posts, about, contact, legal pages and sponsors, with real `lastModified` dates and hreflang alternates. Coming-soon tools are `noindex` and left out of the sitemap and menu.
- **Metadata:** Open Graph and Twitter `summary_large_image` on every page, with a generated 1200 x 630 OG image per tool: stone background, ruler edge, tool name in Oswald, and a small line drawing of the element (wall, slab, bar).
- **JSON-LD:**
  - Home: `WebSite` and `Organization` (founder `Person`), and an `ItemList` of ready tools.
  - Tool pages: `WebApplication` with `applicationCategory: "UtilitiesApplication"`, `operatingSystem: "Any"`, `offers` price 0; `BreadcrumbList`; `FAQPage` only where the FAQ is visible; `HowTo` for tools that show numbered steps (brick, cement, slab, staircase).
  - Blog posts: `BlogPosting` and `BreadcrumbList`.
- **Error pages:** custom 404 in the Site Board style ("This page was never poured") with a tool search box filtering the 15 tools client-side, and links to the four groups.
- **Performance:**
  - Fonts through `next/font` with `display: "swap"`; only Oswald preloaded, Roboto Condensed with `preload: false`.
  - Illustrations as inline SVG; any raster images in AVIF or WebP with width and height.
  - The sketch editor, PDF print helpers and chart code loaded with dynamic `import()` only on the routes that use them.
- **Headers (`netlify.toml`):**
  - `/_next/static/*`: `Cache-Control: public, max-age=31536000, immutable`.
  - HTML: `Cache-Control: public, max-age=0, must-revalidate`.
  - Security: `Content-Security-Policy` with `default-src 'self'; script-src 'self' https://www.googletagmanager.com; connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com; img-src 'self' data: blob: https://www.google-analytics.com; style-src 'self' 'unsafe-inline'; font-src 'self'; frame-ancestors 'none'`, plus `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` disabling camera, microphone and geolocation.
- **Internal links:** each tool links to 3 to 6 related tools (brick to cement and plaster to labour; slab to steel and column), to its group on the home page, and to its blog post. The footer links to homecalc, solarcalc and farmcalc through the shared catalog.
- **Monitoring:** Google Search Console and Bing Webmaster verification files in `public/`; Lighthouse CI with all four categories at 95 or above on the home page and three tool pages; a link checker in CI over the built `out/` folder.

## 8. On-page SEO

Lengths below were counted; titles are 60 characters or fewer and descriptions 140 to 160.

### Land unit converter (`/`)

- **Intent:** convert a plot size between marla, kanal, square feet, acre and metric units, and settle which marla size applies.
- **Keywords:** marla to square feet, kanal to marla, marla calculator, acre to kanal, land unit converter pakistan, 1 marla in sq ft.
- Title (55 chars): Land Unit Converter: Marla, Kanal, Acre, Sq Ft and More
- Meta description (155 chars): Convert marla, kanal, acre, murabba, sq ft, sq yard, m2 and hectare. Choose 225 or 272.25 sq ft per marla. Free, private and works offline in your browser.
- **H1:** Land Unit Converter: Marla, Kanal, Acre and Square Feet
- **Intro:** Type a size, pick the units and see it in every land unit at once. Choose whether your marla is 225 sq ft, as in most housing societies, or 272.25 sq ft, as in the revenue record, because the answer changes by about 21%.
- **How to use:** 1. Choose the marla size your document uses. 2. Enter the value. 3. Pick From and To units. 4. Read the main result or the full table. 5. Copy or share the link.
- **FAQ:** How many square feet are in 1 marla? Why do some people say 1 kanal is 4,500 sq ft and others 5,445? How many kanal are in an acre? What is a murabba? Is a gaz the same as a square yard? Which marla does my registry use?
- **Related:** Construction cost estimator, Plot sketch maker, Boundary wall cost calculator.

### Construction cost estimator (`/construction-cost-estimator/`)

- **Intent:** estimate the cost of building a house of a given size in a given city.
- **Keywords:** construction cost calculator pakistan, 5 marla house construction cost, grey structure cost per sq ft, house construction cost estimator, 10 marla construction cost.
- Title (52 chars): House Construction Cost Calculator by City and Marla
- Meta description (156 chars): Estimate grey structure and finishing cost for a 5 marla, 10 marla or 1 kanal house by city, with a stage-by-stage breakdown. Free and runs in your browser.
- **H1:** House Construction Cost Estimator
- **Intro:** Enter your plot size, floors and city to get a cost range for grey structure and finishing, split by stage. Every rate is shown with the date it was last checked, and you can replace it with your contractor's figure.
- **How to use:** 1. Enter covered area or plot size and floors. 2. Choose city, type and finish. 3. Adjust rates if you have a quote. 4. Review the stage breakdown. 5. Print or share.
- **FAQ:** What does grey structure include? Why is my contractor's quote higher? How much does a basement add? How often are these rates updated? Does this include the cost of the plot? Can I use this outside Pakistan?
- **Related:** Labour cost estimator, Brick quantity calculator, House construction timeline planner, Land unit converter.

### Brick quantity calculator (`/brick-quantity-calculator/`)

- **Intent:** count bricks and mortar for a wall.
- **Keywords:** brick calculator, how many bricks in 100 sq ft, brick quantity calculator 9 inch wall, bricks per square foot, brick wall calculator.
- Title (50 chars): Brick Calculator: Bricks, Cement and Sand per Wall
- Meta description (154 chars): Count bricks, mortar, cement bags and sand for a 4.5, 9 or 13.5 inch wall, minus doors and windows, with wastage. Free, private and works in your browser.
- **H1:** Brick Quantity Calculator
- **Intro:** Enter the wall length, height and thickness to get the number of bricks, cement bags and sand. Doors and windows are taken off and the wall is drawn to scale so you can check what you typed.
- **How to use:** 1. Enter wall length and height. 2. Choose thickness and brick size. 3. Add openings. 4. Set wastage. 5. Read bricks and mortar, then print the sheet.
- **FAQ:** How many bricks are in a 9 inch wall per square foot? Should I add wastage? What mortar ratio is used for brickwork? Does the calculator subtract doors? How many bricks come in a truck? What size is a standard brick in Pakistan?
- **Related:** Cement and sand calculator, Plaster thickness calculator, Boundary wall cost calculator, Labour cost estimator.

### Cement and sand calculator (`/cement-and-sand-calculator/`)

- **Intent:** find cement bags, sand and crush for a concrete, mortar or plaster volume.
- **Keywords:** cement sand calculator, cement bags in 1 cubic meter, 1:2:4 concrete calculator, cement calculator for plaster, sand and crush quantity.
- Title (50 chars): Cement and Sand Calculator for Concrete and Mortar
- Meta description (149 chars): Work out cement bags, sand and crush for 1:2:4 concrete, mortar or plaster from volume or dimensions, with dry volume shown. Free and private to use.
- **H1:** Cement and Sand Calculator
- **Intro:** Pick the job and mix, enter the volume or the dimensions, and get cement in 50 kg bags with sand and crush in cubic feet. The dry volume factor is shown and editable, so you can match your engineer's method.
- **How to use:** 1. Choose concrete, mortar or plaster. 2. Pick the mix ratio. 3. Enter volume or dimensions. 4. Check the dry volume factor. 5. Read bags, sand and crush.
- **FAQ:** Why multiply by 1.54? How many bags of cement are in 1 cubic metre of 1:2:4? What is the difference between 1:2:4 and 1:1.5:3? How much water do I need? Can I use 40 kg bags?
- **Related:** Roof slab concrete calculator, Brick quantity calculator, Plaster thickness calculator, Column and beam concrete calculator.

### Steel (sariya) weight calculator (`/steel-sariya-weight-calculator/`)

- **Intent:** find the weight of steel bars by diameter and length.
- **Keywords:** sariya weight calculator, steel bar weight per foot, 12mm sariya weight, rebar weight calculator, d2/162 formula.
- Title (50 chars): Sariya Weight Calculator: Steel Bar Weight by Size
- Meta description (148 chars): Find steel bar weight per foot, per metre and in total for 6 to 32 mm or sootar sizes, with a bar schedule and cost. Free and works in your browser.
- **H1:** Steel (Sariya) Weight Calculator
- **Intro:** Choose the bar size, length and number of bars to get the weight in kg and tons. The d2/162 method is shown, so you can check a dealer's bundle or an engineer's bar schedule.
- **How to use:** 1. Choose diameter in mm or sootar. 2. Enter length and count. 3. Add more rows for a schedule. 4. Enter the rate for a cost. 5. Print or copy the totals.
- **FAQ:** What is the weight of a 12 mm bar per foot? Where does d2/162 come from? How many bars are in a ton? What is 3 sootar in mm? Why does the dealer's weight differ?
- **Related:** Column and beam concrete calculator, Roof slab concrete calculator, Construction cost estimator.

### Staircase calculator (`/staircase-calculator/`)

- **Intent:** design risers and treads for a given floor height.
- **Keywords:** staircase calculator, stair riser and tread calculator, how many steps for 10 feet, dog legged stair design, stair calculation.
- Title (50 chars): Staircase Calculator: Risers, Treads and Stair Run
- Meta description (149 chars): Get the number of steps, riser height, tread depth and total run for straight, L or dog-legged stairs, drawn to scale. Free and runs in your browser.
- **H1:** Staircase Calculator
- **Intro:** Enter the floor to floor height and the stair type to get risers, treads and the space the stair needs. A side-view drawing shows the result, and a comfort check flags steps that will feel too steep.
- **How to use:** 1. Enter floor to floor height. 2. Choose stair type. 3. Set target riser and tread. 4. Check the comfort and headroom notes. 5. Print the drawing.
- **FAQ:** How many steps are needed for a 10 ft floor height? What is a comfortable riser height? What is the 2R + T rule? How wide should a house stair be? How much space does a dog-legged stair need?
- **Related:** Roof slab concrete calculator, Cement and sand calculator, Marble/granite cost calculator.

### Roof slab concrete calculator (`/roof-slab-concrete-calculator/`)

- **Intent:** concrete and materials for a roof slab.
- **Keywords:** roof slab calculator, slab concrete calculator, 5 marla roof cement bags, lantar material calculator, slab volume calculator.
- Title (54 chars): Roof Slab Calculator: Concrete, Cement, Sand and Steel
- Meta description (149 chars): Calculate concrete volume, cement bags, sand, crush and steel for a roof slab of any size, minus openings, with truck loads. Free and private to use.
- **H1:** Roof Slab Concrete Calculator
- **Intro:** Enter the slab size and thickness to get concrete volume, materials and an optional steel estimate. Stair openings are subtracted, and the slab is drawn in plan.
- **How to use:** 1. Enter slab dimensions. 2. Set thickness and mix. 3. Subtract openings. 4. Add bar size and spacing for steel. 5. Read totals and truck loads.
- **FAQ:** How thick should a house roof slab be? How many cement bags for a 5 marla roof? How is steel estimated? What is lantar? How many mixer batches will it take?
- **Related:** Steel (sariya) weight calculator, Cement and sand calculator, Column and beam concrete calculator.

### Plot sketch maker (`/plot-sketch-maker/`)

- **Intent:** draw a plot with dimensions and get its area.
- **Keywords:** plot sketch maker, draw plot map online, irregular plot area calculator, plot drawing with dimensions, naqsha maker.
- Title (46 chars): Plot Sketch Maker: Draw a Plot with Dimensions
- Meta description (149 chars): Draw a rectangular or irregular plot from side lengths, mark the road and north, get area in marla and sq ft, and download PNG or PDF. Free, private.
- **H1:** Plot Sketch Maker
- **Intro:** Type the sides of your plot and get a clean sketch with dimension lines, area and perimeter. Irregular plots are handled by adding a diagonal, and the drawing never leaves your device.
- **How to use:** 1. Choose a shape. 2. Enter side lengths. 3. Add a diagonal for irregular plots. 4. Mark road, north and setbacks. 5. Download PNG, SVG or PDF.
- **FAQ:** How do I find the area of an irregular plot? Why do I need a diagonal? Can I mark setbacks? Is this a legal survey? Can I share the sketch?
- **Related:** Land unit converter, Boundary wall cost calculator, Construction cost estimator.

### Boring/borewell cost estimator (`/boring-borewell-cost-estimator/`)

- **Intent:** cost of a water boring by depth.
- **Keywords:** boring cost calculator, borewell cost per foot, water boring rate, submersible boring cost, hand pump boring cost.
- Title (46 chars): Boring Cost Calculator: Borewell Cost by Depth
- Meta description (148 chars): Estimate water boring cost by depth, pipe, strainer, pump and labour, with a depth diagram and your own local rates. Free and works in your browser.
- **H1:** Boring and Borewell Cost Estimator
- **Intro:** Enter the depth, pipe and pump to get a line-by-line cost for a water boring. Rates are yours to set, and a diagram shows the pipe, strainer and water table.
- **How to use:** 1. Enter depth. 2. Choose pipe, strainer and pump. 3. Enter local rates. 4. Read the total and cost per foot. 5. Print for the driller.
- **FAQ:** How deep should a home boring be? What is a strainer? PVC or GI pipe? What size pump do I need? Why do rates per foot change with depth?
- **Related:** Construction cost estimator, Labour cost estimator, House construction timeline planner.

### Plaster thickness calculator (`/plaster-thickness-calculator/`)

- **Intent:** materials for plastering walls and ceilings.
- **Keywords:** plaster calculator, cement for plaster per sq ft, plaster material calculator, 1:4 plaster cement sand, plaster thickness.
- Title (57 chars): Plaster Calculator: Cement and Sand by Area and Thickness
- Meta description (150 chars): Work out cement bags and sand for wall and ceiling plaster by area, thickness and mix, with openings deducted and both sides option. Free and private.
- **H1:** Plaster Thickness Calculator
- **Intro:** Enter the wall area, plaster thickness and mix to get cement bags and sand. Openings are deducted and you can plaster one side or both.
- **How to use:** 1. Enter area or walls. 2. Choose sides and thickness. 3. Pick the mix. 4. Add ceiling if needed. 5. Read materials and cost.
- **FAQ:** What thickness is normal for internal plaster? What mix is used for external plaster? How many bags per 100 sq ft? Why is there a dry volume factor? Should I add wastage?
- **Related:** Brick quantity calculator, Cement and sand calculator, Labour cost estimator.

### Marble/granite cost calculator (`/marble-granite-cost-calculator/`)

- **Intent:** cost of marble or granite flooring.
- **Keywords:** marble flooring cost calculator, marble cost per sq ft, granite cost calculator, tile quantity for floor marble, stair marble cost.
- Title (50 chars): Marble and Granite Cost Calculator per Square Foot
- Meta description (150 chars): Estimate marble or granite flooring cost by room, with skirting, stairs, wastage, laying, cutting and polish, and compare three stones. Free, private.
- **H1:** Marble and Granite Cost Calculator
- **Intro:** List your rooms and stairs, choose a stone and enter rates to get area with wastage and a full cost. Compare up to three stones side by side before you visit the market.
- **How to use:** 1. Add rooms and stairs. 2. Choose stone and format. 3. Enter rates. 4. Set wastage. 5. Compare and print.
- **FAQ:** How much wastage for marble? Is skirting included? How are stairs measured? Slabs or tiles? Why does polish cost extra?
- **Related:** Staircase calculator, Labour cost estimator, Construction cost estimator.

### Column and beam concrete calculator (`/column-and-beam-concrete-calculator/`)

- **Intent:** concrete and steel for columns and beams.
- **Keywords:** column concrete calculator, beam steel calculation, column steel quantity, stirrup length calculator, rcc column material.
- Title (46 chars): Column and Beam Calculator: Concrete and Steel
- Meta description (148 chars): Get concrete, cement, sand, crush and steel for columns and beams, with tie and stirrup lengths and a cross-section drawing. Free and works offline.
- **H1:** Column and Beam Concrete Calculator
- **Intro:** List your columns and beams with their size and bars to get concrete and steel totals. Tie lengths come from the section and cover, and each section is drawn.
- **How to use:** 1. Add columns and beams. 2. Enter sizes and counts. 3. Enter main bars and ties. 4. Set cover and mix. 5. Read totals by diameter.
- **FAQ:** How is stirrup length calculated? What cover should I use? Is this a structural design? How much steel goes in a 9 x 12 column? How do I add footings?
- **Related:** Steel (sariya) weight calculator, Roof slab concrete calculator, Cement and sand calculator.

### Boundary wall cost calculator (`/boundary-wall-cost-calculator/`)

- **Intent:** cost of a boundary wall per foot and total.
- **Keywords:** boundary wall cost calculator, boundary wall cost per foot, chardiwari cost, boundary wall bricks calculator, farmhouse wall cost.
- Title (52 chars): Boundary Wall Cost Calculator: Cost per Running Foot
- Meta description (151 chars): Estimate bricks, cement, sand, pillars, plaster and labour for a boundary wall from plot size or running feet, and get cost per foot. Free and private.
- **H1:** Boundary Wall Cost Calculator
- **Intro:** Enter the wall length or plot size, height and thickness to get materials and cost per running foot. Pillars, foundation and plaster are included and shown on an elevation.
- **How to use:** 1. Enter length or plot size. 2. Set height and thickness. 3. Set pillars and foundation. 4. Choose plaster. 5. Read cost per foot.
- **FAQ:** How much does a boundary wall cost per foot? How far apart should pillars be? How deep should the foundation be? 4.5 or 9 inch? Is there a height limit?
- **Related:** Brick quantity calculator, Land unit converter, Plot sketch maker.

### House construction timeline planner (`/house-construction-timeline-planner/`)

- **Intent:** plan how long a house takes and when each stage happens.
- **Keywords:** house construction timeline, how long to build a house, construction schedule template, house building stages, gantt chart house construction.
- Title (52 chars): House Construction Timeline Planner with Gantt Chart
- Meta description (142 chars): Plan every stage from excavation to handover with dates, curing days and holidays, then export a calendar file. Free and runs in your browser.
- **H1:** House Construction Timeline Planner
- **Intro:** Pick a start date and house size to get a stage-by-stage schedule with real dates. Adjust any stage and the rest of the plan moves with it.
- **How to use:** 1. Choose start date and preset. 2. Edit stage durations. 3. Add holidays. 4. Read the Gantt and finish date. 5. Export ICS or print.
- **FAQ:** How long does a 5 marla house take? How many days of curing? Can stages run in parallel? Can I track progress? Does it include approvals?
- **Related:** Construction cost estimator, Labour cost estimator, Roof slab concrete calculator.

### Labour cost estimator (`/labour-cost-estimator/`)

- **Intent:** labour days and cost for a building job.
- **Keywords:** labour cost calculator construction, mason daily wage calculator, labour rate per sq ft, thekedar labour rate, construction labour estimate.
- Title (44 chars): Labour Cost Estimator: Mason and Helper Days
- Meta description (152 chars): Estimate mason and helper days and labour cost for brickwork, plaster, concrete and tiling, and compare daily wages with a contract rate. Free, private.
- **H1:** Labour Cost Estimator
- **Intro:** Choose a job and quantity to get mason and helper days and the cost. Compare paying by the day with a per-unit contract before you agree a rate.
- **How to use:** 1. Pick the job type. 2. Enter quantity. 3. Set productivity and wages. 4. Enter a contract rate to compare. 5. Read days and cost.
- **FAQ:** How many bricks does a mason lay in a day? Daily wage or theka? How many helpers per mason? Are these wages current? Can I add food and transport?
- **Related:** Construction cost estimator, Brick quantity calculator, Plaster thickness calculator.

### Site pages

| Page | Title (chars) | Description (chars) |
|---|---|---|
| Home | Construction Calculator: Bricks, Cement, Steel and Cost (55) | Free construction calculators for Pakistan and beyond: land units, bricks, cement, sariya, slabs and house cost, with methods shown. No sign-up, no upload. (155) |
| About | About Construction Calculator and How We Calculate (50) | Who builds Construction Calculator, why every tool runs in your browser, and how the formulas and rates are checked before they are shown on the site. (150) |
| Contact | Contact Construction Calculator (31) | Email Shoaib Arif about Construction Calculator: report a wrong rate, suggest a tool or ask about a calculation. Links to GitHub, LinkedIn and portfolio. (153) |
| Privacy | Privacy Policy - Construction Calculator (40) | How Construction Calculator handles your data: calculations stay in your browser, settings sit in localStorage and analytics load only after consent. (149) |
| Cookies | Cookie Policy - Construction Calculator (39) | Every cookie and localStorage key used by Construction Calculator, what each one does, how long it lasts and how to clear it from your own browser. (147) |
| Sponsors | Sponsor Construction Calculator (31) | Put your brand beside free construction calculators used by plot owners and contractors. Plain text slots, no tracking pixels, no pop-ups, no ad network. (153) |

### Blog post outlines

**1. `how-many-bricks-cement-5-marla-house`**

- **Angle:** a worked bill of quantities for the grey structure of a typical 5 marla double storey, wall by wall, with the assumptions written out.
- **Sections:** the drawing we used and its wall lengths; bricks for 9 inch and 4.5 inch walls; mortar and cement bags; slab concrete and steel; where wastage really comes from; common mistakes (forgetting openings twice, mixing marla sizes); short FAQ.
- **Links to:** Brick quantity calculator, Cement and sand calculator, Roof slab concrete calculator, Steel (sariya) weight calculator; sister site homecalc for finishes.
- **Verify first:** the sample drawing must be a real or properly drafted plan; brick size, bag density and dry factors confirmed against a quantity surveying text; any rupee figures checked against current dealer quotes with the date.

**2. `marla-size-225-or-272-sq-ft`**

- **Angle:** why the same plot is "5 marla" to a society and "4.1 marla" to the patwari, and how that affects price per marla.
- **Sections:** the two marla definitions and where each is used; converting a 25 x 45 plot both ways; kanal, acre and murabba; reading a registry or fard; common mistakes; FAQ.
- **Links to:** Land unit converter, Plot sketch maker, Construction cost estimator; sister site farmcalc for agricultural land.
- **Verify first:** which authorities use which marla definition, from LDA, CDA, Punjab Board of Revenue or society bylaws, quoted with links.

## 9. Quality bar: not vibe coded

**Writing:**

- No em dashes or en dashes anywhere, including UI strings, method notes and JSON-LD.
- None of the banned phrases from `docs/PROJECT_RULES.md` ("unlock", "seamless", "elevate", "delve", "robust", "in today's fast-paced world" and the rest).
- No fake testimonials, user counts, "trusted by builders" badges or invented statistics.
- Plain, site-office voice with real examples: a 5 marla plot in Johar Town, a boundary wall in a Bahria Town farmhouse, 12 mm sariya from a dealer in Gujranwala. Use the words people use on site (sariya, lantar, thekedar, crush, mistri) and explain each once.
- Every assumption is written next to the result: "Brick 9 x 4.5 x 3 in, joint 3/8 in, mix 1:5, wastage 5%".

**Design:**

- No gradient hero, no stock photos of hard hats, no emoji icons, no lorem ipsum.
- No default component-library look: the canvas, ruler edge and stone header must be present on every tool.
- 4 px base spacing scale (4, 8, 12, 16, 24, 32, 48).
- Real empty states with a worked example loaded.

**Code:**

- TypeScript, strict, no `any` without a comment.
- Pure functions in `lib/` (`land.ts`, `masonry.ts`, `concrete.ts`, `steel.ts`, `stair.ts`, `cost.ts`, `schedule.ts`, `geometry.ts`) with unit tests using real worked examples: 12 mm bar = 0.888 kg/m, a 3-4-5 triangle area of 6, 1 kanal = 20 marla, a 10 x 10 ft 9 inch wall brick count matched against a hand calculation in the test comment.
- Edge-case tests: zero, negative, openings bigger than walls, impossible polygons, very large values.
- No dead code (remove the unused gold and maund helpers), no commented-out blocks.
- The bundle check (`scripts/check-bundle.mjs`) passes for every route.

**Accuracy:**

- Each formula has a test and a source comment (textbook, standard or derivation).
- Material rates, labour rates, boring rates and cost per square foot live in one dated file, `lib/rates.ts`, with `lastChecked` and `source` per entry, and the page shows "Rates last checked: <date>". Until verified, the UI shows "Enter your local rate" instead of a number.
- A disclaimer on every cost tool: "Quantities are estimates for planning. Your engineer's drawings and the site decide."

## 10. Definition of done

- [ ] All 15 tools finished, `ready: true`, with `h1`, `intro`, `keywords`, `related` and `lastModified` in `site.config.ts`.
- [ ] Land unit converter upgrades shipped, dead helpers removed, `fmt()` replaced by `Intl.NumberFormat`.
- [ ] `lib/rates.ts` filled from verified sources with dates; no unverified number visible.
- [ ] All 11 locales published with native review, RTL checked for `ar` and `ur`, missing-key check at 0.
- [ ] hreflang and `x-default` on every page; locale sitemaps generated.
- [ ] Titles, descriptions, H1s, intros, steps and FAQs from section 8 in place; JSON-LD validated.
- [ ] `robots.txt`, `sitemap.xml`, OG images per tool, custom 404 with tool search.
- [ ] `netlify.toml` cache and security headers in place.
- [ ] Site Board identity applied: fonts, tokens, canvas layout, ruler edge, `site.theme.accent` = `#44403C`.
- [ ] Logo files in `public/brand/` and icons in `app/`.
- [ ] Keyboard and screen reader checks pass (axe clean, manual pass with NVDA or VoiceOver).
- [ ] `npm test`, typecheck, build and bundle check pass.
- [ ] Lighthouse CI 95 or more in all categories on home and three tool pages.
- [ ] About, contact, privacy, cookie, terms, disclaimer and sponsors pages live; sponsor list on every tool.
- [ ] Two blog posts published with verified figures.
- [ ] Deployed to https://toolvanta-buildcalc.netlify.app and checked by hand on a phone.
