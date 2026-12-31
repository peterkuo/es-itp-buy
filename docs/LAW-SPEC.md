# LAW-SPEC: Spain 2026 Regional Property Transfer Tax (ITP — Madrid 6%, Andalucía 7%, Valencia 9%, Cataluña 10%+) (`es-itp-buy`)

## 1. Metadata & Effective Window
- **App Slug**: `es-itp-buy`
- **Jurisdiction**: Spain (ES — Autonomous Communities / Hacienda Autonómica)
- **Statute / Scheme**: Impuesto sobre Transmisiones Patrimoniales (ITP, Resale Housing — Regional Rates 2026: Madrid 6%, Andalucía 7%, Comunidad Valenciana 9% Eff. 1 Jun 2026 [11% > €1M], Cataluña 10% Up to €600k Progressive; Tax Base = max(Deed Price, Catastro Reference Value))
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: EUR (€); rounded half-up to 2 decimal places (`r2`).
- **R0 Status**: `DRAFT`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Comunidad de Madrid / Junta de Andalucía / Generalitat de Catalunya | Impuesto sobre Transmisiones Patrimoniales (ITP — Madrid 6 %, Andalucía 7 %, Cataluña 10 % hasta €600.000, Valencia 9 % desde 1 jun 2026) | https://www.comunidad.madrid/servicios/atencion-contribuyente/transmisiones-patrimoniales-onerosas |
| S2 | Dirección General del Catastro (Ministerio de Hacienda) | Valor de referencia catastral como base imponible mínima del ITP (Ley 11/2021) | https://www.sedecatastro.gob.es/ |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `region` | enum | `madrid` \| `andalucia` \| `valencia` \| `cataluna` | `madrid` | Determines regional general ITP rate for resale housing (*vivienda usada*). |
| `purchasePriceEur` | number | `> 0` | `300000` | Escritura deed purchase price in EUR. |
| `catastroReferenceValueEur` | number | `>= 0` | `0` | Official *valor de referencia*; taxable base = `max(purchasePriceEur, catastroReferenceValueEur)`. |

### 3.2 Core Statutory Constants (2026 General Resale Housing Rates, S1, S2)
- **Madrid**: **`6%`**
- **Andalucía**: **`7%`**
- **Comunidad Valenciana**: **`9%`** up to €1,000,000 (`11%` > €1M; reduced from 10% eff. 1 Jun 2026)
- **Cataluña**: **`10%`** up to €600,000 (progressive 11% / 12% / 13% above)
- **Taxable Base**: `max(purchasePriceEur, catastroReferenceValueEur)`.

### 3.3 Exact Calculation Algorithm
```text
taxBaseEur = max(purchasePriceEur, catastroReferenceValueEur)
rate = { madrid: 0.06, andalucia: 0.07, valencia: 0.09, cataluna: 0.10 }[region]
itpTaxEur = round2(taxBaseEur * rate)
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Madrid €300,000 resale -> 6% = €18,000.00 ITP)**: `region=madrid, purchasePriceEur=300000, catastroReferenceValueEur=280000, itpTaxEur=18000` (S1).
2. **Case 2 (Andalucía €300,000 resale -> 7% = €21,000.00 ITP)**: `region=andalucia, purchasePriceEur=300000, itpTaxEur=21000` (S1).
3. **Case 3 (Cataluña €300,000 resale <= €600k -> 10% = €30,000.00 ITP)**: `region=cataluna, purchasePriceEur=300000, itpTaxEur=30000` (S1).
4. **Case 4 (Comunidad Valenciana €300,000 resale -> 9% eff. Jun 2026 = €27,000.00 ITP)**: `region=valencia, purchasePriceEur=300000, itpTaxEur=27000` (S1).
5. **Case 5 (Catastro reference value €350,000 > purchase price €300,000 in Madrid -> taxed on €350,000 × 6% = €21,000.00)**: `region=madrid, purchasePriceEur=300000, catastroReferenceValueEur=350000, taxBaseEur=350000, itpTaxEur=21000` (S2).

## 5. Uncertainties & Open Questions
- Runtime discrepancy (`MISMATCH`, `MED`): `calc.js` (`REGIONS`, `computeResaleTax`) matches 2026 regional rates on Cases 1–4 (`€18,000 / €21,000 / €30,000 / €27,000`), but Case 5 fails (`€18,000` vs `€21,000`) because `calc.js`, `app.js`, and `index.html` omit the `catastroReferenceValueEur` input and `max(purchasePriceEur, catastroReferenceValueEur)` floor.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Spain 2026 regional ITP resale rates (Madrid 6%, Andalucía 7%, Valencia 9%, Cataluña 10%) and Catastro reference-value floor across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | R0 Auditor P2-T4-B4 ES-FR | `implementation-bug` | MISMATCH (MED): calc.js matches 2026 regional ITP rates on Cases 1-4, but omits catastroReferenceValueEur floor (Case 5 returns €18,000 vs €21,000). | S1, S2 |
