# LAW-SPEC: Spain 2026 Regional Property Transfer Tax (ITP — Madrid 6%, Andalucía 7%, Valencia 9%/11%, Cataluña 10%–13%, New-Build IVA/IGIC + AJD) (`es-itp-buy`)

## 1. Metadata & Effective Window
- **App Slug**: `es-itp-buy`
- **Jurisdiction**: Spain (ES — Autonomous Communities / Hacienda Autonómica)
- **Statute / Scheme**: Impuesto sobre Transmisiones Patrimoniales (ITP, Resale Housing — 2026 Regional Rates: Madrid 6%, Andalucía 7%, Comunitat Valenciana 9% <= €1M / 11% > €1M eff. 1 Jun 2026, Cataluña 10%–13% progressive, Illes Balears 8%–13% progressive, Canarias 6.5%, País Vasco 7%, Galicia 8%; Tax Base = `max(purchasePriceEur, catastroReferenceValueEur)` per Ley 11/2021) + New-Build IVA 10% (IGIC 7% Canarias) + Regional AJD (0.50%–1.50%).
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: EUR (€); exact integer euro cents (`1 EUR = 100 cents`), rounded `HALF_UP` to 2 decimal places.
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Comunidad de Madrid | Impuesto sobre Transmisiones Patrimoniales y Actos Jurídicos Documentados (ITP 6% general / 4% reducido; AJD 0,75%) | https://www.comunidad.madrid/servicios/atencion-contribuyente/transmisiones-patrimoniales-onerosas |
| S2 | Dirección General del Catastro (Ministerio de Hacienda) | Valor de referencia catastral como base imponible mínima del ITP y AJD (Ley 11/2021) | https://www.sedecatastro.gob.es/ |
| S3 | Agència Tributària de Catalunya / Generalitat Valenciana / Junta de Andalucía | Tipos autonómicos ITP 2026 (Cataluña 10%/11%/12%/13% progresivo; C. Valenciana 9% <= €1M y 11% > €1M desde 1 jun 2026; Andalucía 7%) | https://atc.gencat.cat/es/tributs/itpajd/tpo/tarifes-i-tipus/ |
| S4 | Agencia Tributaria (AEAT) | IVA en vivienda nueva (10% tipo reducido vivienda, Ley 37/1992; IGIC 7% Canarias) y Ley 5/2019 (AJD hipoteca a cargo del banco) | https://sede.agenciatributaria.gob.es/ |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `region` | enum | `madrid` \| `andalucia` \| `valencia` \| `cataluna` \| `baleares` \| `canarias` \| `pais_vasco` \| `galicia` | `madrid` | Determines regional ITP, IVA/IGIC, and AJD schedules. |
| `purchaseType` | enum | `resale` \| `new_build` | `resale` | `resale` = ITP; `new_build` = IVA/IGIC + AJD. |
| `buyerProfile` | enum | `general` \| `reduced` | `general` | `general` = standard statutory schedule; `reduced` = representative regional reduced rate (youth/primary/large family). |
| `purchasePriceEur` | money | `1.00` .. `50000000.00` | `300000.00` | Escritura deed purchase price in EUR (ungrouped, <=2dp). |
| `catastroReferenceValueEur` | money | `0.00` .. `50000000.00` | `0.00` | Official *valor de referencia*; taxable base for ITP & AJD = `max(purchasePriceEur, catastroReferenceValueEur)`. |

### 3.2 Core Statutory Constants (2026 Regional Schedules, S1–S4)
- **Taxable Base (`taxBaseEur`)**: `max(purchasePriceEur, catastroReferenceValueEur)` (Ley 11/2021, S2).
- **Resale ITP General Rates (2026)**:
  - **Madrid**: `6.0%` flat (`4.0%` reduced)
  - **Andalucía**: `7.0%` flat (`3.5%` reduced)
  - **Comunitat Valenciana**: slab `9.0%` <= `€1,000,000` / `11.0%` > `€1,000,000` (eff. 1 Jun 2026; `6.0%` reduced)
  - **Cataluña**: progressive marginal `10%` (`0–€600k`), `11%` (`€600k–€900k`), `12%` (`€900k–€1.5M`), `13%` (`>€1.5M`) (`5.0%` reduced)
  - **Illes Balears**: progressive marginal `8%` (`0–€400k`), `9%` (`€400k–€600k`), `10%` (`€600k–€1M`), `12%` (`€1M–€2M`), `13%` (`>€2M`) (`4.0%` reduced)
  - **Canarias**: `6.5%` flat (`4.0%` reduced)
  - **País Vasco**: `7.0%` flat (`4.0%` reduced)
  - **Galicia**: `8.0%` flat (`3.0%` reduced)
- **New-Build VAT / IGIC + AJD (2026)**:
  - **VAT / IGIC**: `10%` IVA on `purchasePriceEur` (`7%` IGIC in Canarias)
  - **Regional AJD on `taxBaseEur`**: Madrid `0.75%` (`0.40%` red.), Andalucía `1.20%` (`0.30%` red.), Valencia `1.40%` (`0.10%` red.), Cataluña `1.50%` (`0.50%` red.), Balears `1.50%` (`1.20%` red.), Canarias `0.75%` (`0.40%` red.), País Vasco `0.50%` (`0.00%` red.), Galicia `1.50%` (`0.50%` red.).
- **Estimated Statutory Aranceles + Gestoría**:
  - `notaryFeeEur = min(€1,850, €380 + 0.14% × purchasePriceEur)`
  - `registryFeeEur = min(€1,150, €220 + 0.085% × purchasePriceEur)`
  - `gestoriaFeeEur = €400.00`
  - `closingFeesEur = notaryFeeEur + registryFeeEur + gestoriaFeeEur`

### 3.3 Exact Calculation Algorithm
```text
taxBaseEur = max(purchasePriceEur, catastroReferenceValueEur)
catastroFloorApplied = (catastroReferenceValueEur > purchasePriceEur)
resaleItpEur = (buyerProfile == 'reduced')
  ? roundHalfUp(taxBaseEur * reducedItpBps[region] / 10000)
  : regionalGeneralItp(taxBaseEur, region)
newBuildVatEur = roundHalfUp(purchasePriceEur * vatRateBps[region] / 10000)
newBuildAjdEur = roundHalfUp(taxBaseEur * ajdRateBps[region, buyerProfile] / 10000)
newBuildTotalTaxEur = newBuildVatEur + newBuildAjdEur
activeTaxEur = (purchaseType == 'new_build') ? newBuildTotalTaxEur : resaleItpEur
totalClosingCostsEur = activeTaxEur + closingFeesEur
totalAllInEur = purchasePriceEur + totalClosingCostsEur
```

## 4. Independent Ground-Truth Spot Checks (8 Cases)
1. **Case 1 (Madrid €300,000 resale, Catastro €280,000 -> 6% on €300k = €18,000.00 ITP)**: `region=madrid, purchaseType=resale, buyerProfile=general, purchasePriceEur=300000.00, catastroReferenceValueEur=280000.00 -> taxBaseEur=30000000, itpTaxEur=1800000, catastroFloorApplied=false` (S1, S2).
2. **Case 2 (Andalucía €300,000 resale -> 7% = €21,000.00 ITP)**: `region=andalucia, purchasePriceEur=300000.00 -> itpTaxEur=2100000` (S3).
3. **Case 3 (Cataluña €300,000 resale <= €600k -> 10% = €30,000.00 ITP)**: `region=cataluna, purchasePriceEur=300000.00 -> itpTaxEur=3000000` (S3).
4. **Case 4 (Comunitat Valenciana €300,000 resale <= €1M -> 9% eff. Jun 2026 = €27,000.00 ITP)**: `region=valencia, purchasePriceEur=300000.00 -> itpTaxEur=2700000` (S3).
5. **Case 5 (Catastro reference value €350,000 > purchase price €300,000 in Madrid -> taxed on €350,000 × 6% = €21,000.00)**: `region=madrid, purchasePriceEur=300000.00, catastroReferenceValueEur=350000.00 -> taxBaseEur=35000000, itpTaxEur=2100000, catastroFloorApplied=true` (S2).
6. **Case 6 (Cataluña progressive €1,000,000 resale -> €600k×10% + €300k×11% + €100k×12% = €105,000.00)**: `region=cataluna, purchasePriceEur=1000000.00 -> itpTaxEur=10500000` (S3).
7. **Case 7 (Comunitat Valenciana €1,000,000.01 resale > €1M cliff -> 11% whole = €110,000.00)**: `region=valencia, purchasePriceEur=1000000.01 -> itpTaxEur=11000000` (S3).
8. **Case 8 (Madrid €300,000 new-build -> 10% IVA €30,000 + 0.75% AJD €2,250 = €32,250.00 total tax)**: `region=madrid, purchaseType=new_build, purchasePriceEur=300000.00 -> vatTaxEur=3000000, ajdTaxEur=225000, totalTaxesEur=3225000` (S1, S4).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Spain 2026 regional ITP resale rates (Madrid 6%, Andalucía 7%, Valencia 9%, Cataluña 10%) and Catastro reference-value floor across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | R0 Auditor P2-T4-B4 ES-FR | `implementation-bug` | MISMATCH (MED): calc.js matches 2026 regional ITP rates on Cases 1-4, but omits catastroReferenceValueEur floor (Case 5 returns €18,000 vs €21,000). | S1, S2 |
| 2027-01-01 | T2-MEDIUM #13 Upgrade (`v1.2`) | `verified-enacted-in-force` | Added `catastroReferenceValueEur` input and `max(purchasePriceEur, catastroReferenceValueEur)` floor for ITP/AJD, upgraded to `calculator-kit v1.2` single-engine (`descriptor.json`), verified all 8 spot checks and 34 independent hand-calculated Oracles. | S1, S2, S3, S4 |
