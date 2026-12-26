'use strict';

// Pure Spanish property purchase tax calculation engine (2025-2026 regional schedules).
// Zero DOM dependencies so Node tests and browser UI share identical math.

const PRICE_MIN = 30000;
const PRICE_MAX = 2500000;
const GESTORIA_FEE = 400;

/**
 * Progressive marginal tax calculation helper.
 * Each bracket: { upTo: number (Infinity for top), rate: number }.
 */
function calcMarginalTax(base, brackets) {
  let tax = 0;
  let prev = 0;
  for (const b of brackets) {
    if (base <= prev) break;
    const slice = Math.min(base, b.upTo) - prev;
    if (slice > 0) tax += slice * b.rate;
    prev = b.upTo;
  }
  return tax;
}

/**
 * Slab-threshold tax helper (entire base taxed at matching tier rate).
 */
function calcSlabTax(base, slabs) {
  for (const s of slabs) {
    if (base <= s.upTo) return base * s.rate;
  }
  return base * slabs[slabs.length - 1].rate;
}

// 17 Autonomous Communities + Ceuta & Melilla (2025-2026 statutory baseline).
const REGIONS = [
  {
    id: 'madrid',
    nameEn: 'Madrid',
    nameEs: 'Comunidad de Madrid',
    itpMode: 'flat',
    itpGeneral: 0.06,
    itpReduced: 0.04, // 4% large family (or 5.4% primary residence <= 250k)
    itpReducedNoteEn: '4% large family (5.4% primary ≤€250k)',
    itpReducedNoteEs: '4 % familia numerosa (5,4 % habitual ≤250 mil €)',
    ivaRate: 0.10,
    ivaLabel: 'IVA 10%',
    ajdGeneral: 0.0075,
    ajdReduced: 0.004
  },
  {
    id: 'catalonia',
    nameEn: 'Catalonia',
    nameEs: 'Cataluña',
    itpMode: 'marginal',
    itpBrackets: [
      { upTo: 600000, rate: 0.10 },
      { upTo: 900000, rate: 0.11 },
      { upTo: 1500000, rate: 0.12 },
      { upTo: Infinity, rate: 0.13 }
    ],
    itpReduced: 0.05,
    itpReducedNoteEn: '5% young ≤35 / VPO / disability (with income cap)',
    itpReducedNoteEs: '5 % jóvenes ≤35 / VPO / discapacidad (según renta)',
    ivaRate: 0.10,
    ivaLabel: 'IVA 10%',
    ajdGeneral: 0.015,
    ajdReduced: 0.005
  },
  {
    id: 'andalusia',
    nameEn: 'Andalusia',
    nameEs: 'Andalucía',
    itpMode: 'flat',
    itpGeneral: 0.07,
    itpReduced: 0.035,
    itpReducedNoteEn: '3.5% young <35 / disability / primary home caps',
    itpReducedNoteEs: '3,5 % menores de 35 / discapacidad / límite vivienda',
    ivaRate: 0.10,
    ivaLabel: 'IVA 10%',
    ajdGeneral: 0.012,
    ajdReduced: 0.003
  },
  {
    id: 'valencia',
    nameEn: 'Valencian Community',
    nameEs: 'Comunitat Valenciana',
    itpMode: 'slab',
    itpSlabs: [
      { upTo: 1000000, rate: 0.09 },
      { upTo: Infinity, rate: 0.11 }
    ],
    itpReduced: 0.06,
    itpReducedNoteEn: '6% young <35 / VPO (8% general primary cap)',
    itpReducedNoteEs: '6 % jóvenes <35 / VPO (8 % general reducido)',
    ivaRate: 0.10,
    ivaLabel: 'IVA 10%',
    ajdGeneral: 0.014,
    ajdReduced: 0.001
  },
  {
    id: 'balearic',
    nameEn: 'Balearic Islands',
    nameEs: 'Illes Balears',
    itpMode: 'marginal',
    itpBrackets: [
      { upTo: 400000, rate: 0.08 },
      { upTo: 600000, rate: 0.09 },
      { upTo: 1000000, rate: 0.10 },
      { upTo: 2000000, rate: 0.12 },
      { upTo: Infinity, rate: 0.13 }
    ],
    itpReduced: 0.04,
    itpReducedNoteEn: '4% primary residence ≤€270,151 / young <36',
    itpReducedNoteEs: '4 % vivienda habitual ≤270.151 € / menores de 36',
    ivaRate: 0.10,
    ivaLabel: 'IVA 10%',
    ajdGeneral: 0.015,
    ajdReduced: 0.012
  },
  {
    id: 'canarias',
    nameEn: 'Canary Islands (IGIC)',
    nameEs: 'Canarias (IGIC)',
    itpMode: 'flat',
    itpGeneral: 0.065,
    itpReduced: 0.04,
    itpReducedNoteEn: '4% primary residence / young / large family',
    itpReducedNoteEs: '4 % vivienda habitual / jóvenes / familia numerosa',
    ivaRate: 0.07,
    ivaLabel: 'IGIC 7%',
    ajdGeneral: 0.0075,
    ajdReduced: 0.004
  },
  {
    id: 'basque',
    nameEn: 'Basque Country',
    nameEs: 'País Vasco',
    itpMode: 'flat',
    itpGeneral: 0.07,
    itpReduced: 0.04,
    itpReducedNoteEn: '4% habitual residence (2.5% large family / ≤120m²)',
    itpReducedNoteEs: '4 % vivienda habitual (2,5 % familia numerosa / ≤120 m²)',
    ivaRate: 0.10,
    ivaLabel: 'IVA 10%',
    ajdGeneral: 0.005,
    ajdReduced: 0.0
  },
  {
    id: 'galicia',
    nameEn: 'Galicia',
    nameEs: 'Galicia',
    itpMode: 'flat',
    itpGeneral: 0.08,
    itpReduced: 0.03,
    itpReducedNoteEn: '3% young <36 / rural / large family',
    itpReducedNoteEs: '3 % jóvenes <36 / rural / familia numerosa',
    ivaRate: 0.10,
    ivaLabel: 'IVA 10%',
    ajdGeneral: 0.015,
    ajdReduced: 0.005
  },
  {
    id: 'aragon',
    nameEn: 'Aragon',
    nameEs: 'Aragón',
    itpMode: 'marginal',
    itpBrackets: [
      { upTo: 400000, rate: 0.08 },
      { upTo: 700000, rate: 0.09 },
      { upTo: Infinity, rate: 0.10 }
    ],
    itpReduced: 0.05,
    itpReducedNoteEn: '5% young <35 / rural / VPO',
    itpReducedNoteEs: '5 % jóvenes <35 / rural / VPO',
    ivaRate: 0.10,
    ivaLabel: 'IVA 10%',
    ajdGeneral: 0.015,
    ajdReduced: 0.005
  },
  {
    id: 'asturias',
    nameEn: 'Asturias',
    nameEs: 'Principado de Asturias',
    itpMode: 'marginal',
    itpBrackets: [
      { upTo: 300000, rate: 0.08 },
      { upTo: 500000, rate: 0.09 },
      { upTo: Infinity, rate: 0.10 }
    ],
    itpReduced: 0.04,
    itpReducedNoteEn: '4% rural depopulation zones / young ≤35',
    itpReducedNoteEs: '4 % zonas rurales / jóvenes ≤35',
    ivaRate: 0.10,
    ivaLabel: 'IVA 10%',
    ajdGeneral: 0.012,
    ajdReduced: 0.005
  },
  {
    id: 'cantabria',
    nameEn: 'Cantabria',
    nameEs: 'Cantabria',
    itpMode: 'flat',
    itpGeneral: 0.09,
    itpReduced: 0.04,
    itpReducedNoteEn: '4% young <36 / rural / large family',
    itpReducedNoteEs: '4 % jóvenes <36 / rural / familia numerosa',
    ivaRate: 0.10,
    ivaLabel: 'IVA 10%',
    ajdGeneral: 0.015,
    ajdReduced: 0.003
  },
  {
    id: 'castilla_la_mancha',
    nameEn: 'Castilla-La Mancha',
    nameEs: 'Castilla-La Mancha',
    itpMode: 'flat',
    itpGeneral: 0.09,
    itpReduced: 0.05,
    itpReducedNoteEn: '5% primary residence ≤€180k / young <36',
    itpReducedNoteEs: '5 % habitual ≤180 mil € / jóvenes <36',
    ivaRate: 0.10,
    ivaLabel: 'IVA 10%',
    ajdGeneral: 0.015,
    ajdReduced: 0.005
  },
  {
    id: 'castilla_y_leon',
    nameEn: 'Castile and León',
    nameEs: 'Castilla y León',
    itpMode: 'marginal',
    itpBrackets: [
      { upTo: 250000, rate: 0.08 },
      { upTo: Infinity, rate: 0.10 }
    ],
    itpReduced: 0.04,
    itpReducedNoteEn: '4% young <36 / rural primary home',
    itpReducedNoteEs: '4 % jóvenes <36 / vivienda habitual rural',
    ivaRate: 0.10,
    ivaLabel: 'IVA 10%',
    ajdGeneral: 0.015,
    ajdReduced: 0.005
  },
  {
    id: 'extremadura',
    nameEn: 'Extremadura',
    nameEs: 'Extremadura',
    itpMode: 'marginal',
    itpBrackets: [
      { upTo: 360000, rate: 0.08 },
      { upTo: 600000, rate: 0.10 },
      { upTo: Infinity, rate: 0.11 }
    ],
    itpReduced: 0.04,
    itpReducedNoteEn: '4% rural primary home / young <36',
    itpReducedNoteEs: '4 % habitual rural / jóvenes <36',
    ivaRate: 0.10,
    ivaLabel: 'IVA 10%',
    ajdGeneral: 0.015,
    ajdReduced: 0.005
  },
  {
    id: 'murcia',
    nameEn: 'Region of Murcia',
    nameEs: 'Región de Murcia',
    itpMode: 'flat',
    itpGeneral: 0.08,
    itpReduced: 0.03,
    itpReducedNoteEn: '3% young ≤35 / large family (price caps apply)',
    itpReducedNoteEs: '3 % jóvenes ≤35 / familia numerosa (con límites)',
    ivaRate: 0.10,
    ivaLabel: 'IVA 10%',
    ajdGeneral: 0.015,
    ajdReduced: 0.005
  },
  {
    id: 'navarra',
    nameEn: 'Navarre',
    nameEs: 'Comunidad Foral de Navarra',
    itpMode: 'flat',
    itpGeneral: 0.06,
    itpReduced: 0.05,
    itpReducedNoteEn: '5% primary residence (first €180,303)',
    itpReducedNoteEs: '5 % vivienda habitual (primeros 180.303 €)',
    ivaRate: 0.10,
    ivaLabel: 'IVA 10%',
    ajdGeneral: 0.005,
    ajdReduced: 0.005
  },
  {
    id: 'rioja',
    nameEn: 'La Rioja',
    nameEs: 'La Rioja',
    itpMode: 'flat',
    itpGeneral: 0.07,
    itpReduced: 0.05,
    itpReducedNoteEn: '5% young <36 / primary home / rural',
    itpReducedNoteEs: '5 % jóvenes <36 / habitual / rural',
    ivaRate: 0.10,
    ivaLabel: 'IVA 10%',
    ajdGeneral: 0.01,
    ajdReduced: 0.004
  },
  {
    id: 'ceuta_melilla',
    nameEn: 'Ceuta & Melilla (IPSI)',
    nameEs: 'Ceuta y Melilla (IPSI)',
    itpMode: 'flat',
    itpGeneral: 0.06,
    itpReduced: 0.03, // 50% bonification for primary residents
    itpReducedNoteEn: '3% effective (50% resident bonification on 6%)',
    itpReducedNoteEs: '3 % efectivo (bonificación del 50 % sobre el 6 %)',
    ivaRate: 0.04,
    ivaLabel: 'IPSI 4%',
    ajdGeneral: 0.005,
    ajdReduced: 0.0025
  }
];

const REGION_MAP = new Map(REGIONS.map(r => [r.id, r]));

function getRegion(id) {
  return REGION_MAP.get(id) || REGIONS[0];
}

function clamp(val, min, max, fallback) {
  const num = Number(val);
  if (!Number.isFinite(num)) return fallback;
  return Math.min(max, Math.max(min, num));
}

function normalizeConfig(raw = {}) {
  const price = Math.round(clamp(raw.price, PRICE_MIN, PRICE_MAX, 300000) / 1000) * 1000;
  const regionId = REGION_MAP.has(raw.regionId) ? raw.regionId : 'madrid';
  const purchaseType = raw.purchaseType === 'new' ? 'new' : 'resale';
  const profile = raw.profile === 'reduced' ? 'reduced' : 'general';
  return { price, regionId, purchaseType, profile };
}

/**
 * Estimates Spanish statutory Notary & Property Registry fees (aranceles) + Gestoría.
 */
function estimateClosingFees(price) {
  // Statutory arancel scales decrease as a % on higher prices; realistic residential brackets:
  const notary = Math.round(Math.min(1850, 380 + price * 0.0014));
  const registry = Math.round(Math.min(1150, 220 + price * 0.00085));
  const gestoria = GESTORIA_FEE;
  return {
    notary,
    registry,
    gestoria,
    totalFees: notary + registry + gestoria
  };
}

function computeResaleTax(price, region, profile) {
  if (profile === 'reduced') {
    const rate = region.itpReduced;
    return {
      taxAmount: Math.round(price * rate),
      effectiveRate: rate,
      nominalLabel: (rate * 100).toFixed(rate * 100 % 1 === 0 ? 0 : 1) + '%'
    };
  }
  let tax = 0;
  if (region.itpMode === 'marginal') {
    tax = calcMarginalTax(price, region.itpBrackets);
  } else if (region.itpMode === 'slab') {
    tax = calcSlabTax(price, region.itpSlabs);
  } else {
    tax = price * region.itpGeneral;
  }
  const effectiveRate = price > 0 ? tax / price : 0;
  const pct = effectiveRate * 100;
  return {
    taxAmount: Math.round(tax),
    effectiveRate,
    nominalLabel: pct.toFixed(Math.abs(pct - Math.round(pct)) < 0.01 ? 0 : 2) + '%'
  };
}

function computeNewBuildTax(price, region, profile) {
  const vatRate = region.ivaRate;
  const ajdRate = profile === 'reduced' ? region.ajdReduced : region.ajdGeneral;
  const vatAmount = Math.round(price * vatRate);
  const ajdAmount = Math.round(price * ajdRate);
  return {
    vatAmount,
    vatRate,
    vatLabel: region.ivaLabel,
    ajdAmount,
    ajdRate,
    totalTax: vatAmount + ajdAmount
  };
}

function evaluatePurchase(raw = {}) {
  const cfg = normalizeConfig(raw);
  const region = getRegion(cfg.regionId);
  const fees = estimateClosingFees(cfg.price);

  const resaleItp = computeResaleTax(cfg.price, region, cfg.profile);
  const resaleTotalClosing = resaleItp.taxAmount + fees.totalFees;
  const resale = {
    type: 'resale',
    transferTax: resaleItp.taxAmount,
    transferLabel: 'ITP',
    transferRatePct: +(resaleItp.effectiveRate * 100).toFixed(2),
    nominalRateLabel: resaleItp.nominalLabel,
    ajdTax: 0,
    ajdRatePct: 0,
    totalTaxes: resaleItp.taxAmount,
    fees,
    totalClosing: resaleTotalClosing,
    totalCash: cfg.price + resaleTotalClosing,
    effectiveClosingPct: +((resaleTotalClosing / cfg.price) * 100).toFixed(2)
  };

  const newTax = computeNewBuildTax(cfg.price, region, cfg.profile);
  const newTotalClosing = newTax.totalTax + fees.totalFees;
  const newBuild = {
    type: 'new',
    transferTax: newTax.vatAmount,
    transferLabel: newTax.vatLabel,
    transferRatePct: +(newTax.vatRate * 100).toFixed(2),
    nominalRateLabel: newTax.vatLabel,
    ajdTax: newTax.ajdAmount,
    ajdRatePct: +(newTax.ajdRate * 100).toFixed(2),
    totalTaxes: newTax.totalTax,
    fees,
    totalClosing: newTotalClosing,
    totalCash: cfg.price + newTotalClosing,
    effectiveClosingPct: +((newTotalClosing / cfg.price) * 100).toFixed(2)
  };

  const active = cfg.purchaseType === 'new' ? newBuild : resale;
  const deltaResaleMinusNew = resale.totalClosing - newBuild.totalClosing;

  return {
    config: cfg,
    region,
    resale,
    newBuild,
    active,
    deltaResaleMinusNew,
    absDelta: Math.abs(deltaResaleMinusNew),
    cheaperMode: deltaResaleMinusNew < 0 ? 'resale' : deltaResaleMinusNew > 0 ? 'new' : 'tie'
  };
}

if (typeof module !== 'undefined') {
  module.exports = {
    PRICE_MIN,
    PRICE_MAX,
    GESTORIA_FEE,
    REGIONS,
    getRegion,
    normalizeConfig,
    estimateClosingFees,
    evaluatePurchase
  };
}
