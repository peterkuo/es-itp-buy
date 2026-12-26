# ES Property Tax ITP/AJD

Live app (pending GH publisher release): `https://peterkuo.github.io/es-itp-buy/`

An offline-first calculator for **Spain (`ES`)** comparing **second-hand resale ITP** (*Impuesto de Transmisiones Patrimoniales*, 4%–13% across all 17 Autonomous Communities + Ceuta & Melilla) against **new-build IVA 10% (7% IGIC in the Canary Islands, 4% IPSI in Ceuta/Melilla) + regional AJD** (*Actos Jurídicos Documentados*, 0.4%–1.5%), plus estimated statutory notary, property registry, and gestoría closing fees.

## Features

- **All 17 Autonomous Communities + Ceuta & Melilla**: Includes progressive marginal ITP brackets (Catalonia, Balearic Islands, Aragon, Asturias, Castile and León, Extremadura), threshold slabs (Valencia), and regional flat/reduced rates (Madrid, Andalusia, Basque Country, Galicia, etc.).
- **Side-by-side Resale vs New-Build Comparison**: Instant SVG stacked bar comparison and delta breakdown.
- **Buyer Profile Toggle**: Switch between General statutory rates and Reduced primary/youth/VPO benchmark rates.
- **Offline & Private**: Zero external CDN runtime dependencies, zero data uploads, local storage only, and downloadable single-file `offline.html`.
- **Languages**: UI supports Spanish (`es`) and English (`en`), automatically falling back to English for unsupported browser primary languages.

## Disclaimer

For local estimation and educational comparison only using 2025–2026 Spanish regional tax baselines. Not official tax, legal, or financial advice. Regional ITP/AJD calculations depend on the higher of the deed price or the Spanish Cadastre reference value (*valor de referencia*) and strict regional eligibility caps.

## Development & Verification

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```
