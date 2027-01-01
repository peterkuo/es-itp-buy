'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "es-itp-buy",
  "revision": "1.2.0",
  "mode": "production",
  "templates": [
    "A",
    "B",
    "D"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "ES",
    "jurisdiction": "Spain — Autonomous Communities (Hacienda Autonómica & Catastro)",
    "taxYear": 2026,
    "effectiveFrom": "2026-01-01",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-01-15",
    "authority": "Hacienda Autonómica, AEAT & Dirección General del Catastro",
    "officialUrl": "https://www.comunidad.madrid/servicios/atencion-contribuyente/transmisiones-patrimoniales-onerosas",
    "checkedAt": "2027-01-01",
    "timeZone": "Europe/Madrid",
    "sources": [
      "Comunidad de Madrid / Junta de Andalucía / Generalitat Valenciana / Agència Tributària de Catalunya — 2026 Regional ITP & AJD Schedules (Madrid 6%, Andalucía 7%, Valencia 9% <= €1M / 11% > €1M eff. 1 Jun 2026, Cataluña 10%–13% progressive).",
      "Dirección General del Catastro (Ley 11/2021) — Valor de Referencia Catastral as minimum taxable base for ITP and AJD: max(deed price, valor de referencia).",
      "AEAT (Ley 37/1992 & Ley 5/2019) — New-build residential IVA 10% (IGIC 7% Canarias); mortgage AJD paid by lender."
    ],
    "exclusions": [
      "Does not model municipal Plusvalía (IIVTNU, normally paid by the seller), mortgage arrangement fees, valuation (tasación), or buyer-specific VPO/income caps.",
      "Reduced regional rates represent the primary youth/habitual/large-family tier per community; verify exact age/income/price caps with your regional Hacienda."
    ],
    "assumptions": [
      "All EUR amounts are computed in exact integer euro cents (1 EUR = 100 cents) with HALF_UP rounding to 2 decimal places.",
      "Resale ITP and New-Build AJD use max(purchasePriceEur, catastroReferenceValueEur); New-Build IVA/IGIC applies to purchasePriceEur."
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "ruleSets": [
    {
      "id": "es-itp-buy-2026",
      "from": "2026-01-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "es2026"
    }
  ],
  "format": {
    "currency": "EUR",
    "moneyDigits": 2,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "region",
      "type": "enum",
      "options": [
        "madrid",
        "andalucia",
        "valencia",
        "cataluna",
        "baleares",
        "canarias",
        "pais_vasco",
        "galicia"
      ],
      "default": "madrid",
      "privacy": "private",
      "required": true
    },
    {
      "id": "purchaseType",
      "type": "enum",
      "options": [
        "resale",
        "new_build"
      ],
      "default": "resale",
      "privacy": "private",
      "required": true
    },
    {
      "id": "buyerProfile",
      "type": "enum",
      "options": [
        "general",
        "reduced"
      ],
      "default": "general",
      "privacy": "private",
      "required": true
    },
    {
      "id": "purchasePriceEur",
      "type": "money",
      "min": "100",
      "max": "5000000000",
      "default": "300000.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "catastroReferenceValueEur",
      "type": "money",
      "min": "0",
      "max": "5000000000",
      "default": "0.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    }
  ],
  "params": {
    "es2026": {
      "zero": "0",
      "one": "1",
      "two": "2",
      "three": "3",
      "fourteen": "14",
      "eightyFive": "85",
      "tenThousand": "10000",
      "hundredThousand": "100000",
      "notaryBaseCents": "38000",
      "notaryCapCents": "185000",
      "registryBaseCents": "22000",
      "registryCapCents": "115000",
      "gestoriaFeeCents": "40000",
      "validRegionTable": {
        "madrid": "1",
        "andalucia": "1",
        "valencia": "1",
        "cataluna": "1",
        "baleares": "1",
        "canarias": "1",
        "pais_vasco": "1",
        "galicia": "1"
      },
      "validTypeTable": {
        "resale": "1",
        "new_build": "1"
      },
      "isNewBuildTable": {
        "resale": "0",
        "new_build": "1"
      },
      "validProfileTable": {
        "general": "1",
        "reduced": "1"
      },
      "isReducedTable": {
        "general": "0",
        "reduced": "1"
      },
      "itpModeTable": {
        "madrid": "0",
        "andalucia": "0",
        "valencia": "1",
        "cataluna": "2",
        "baleares": "3",
        "canarias": "0",
        "pais_vasco": "0",
        "galicia": "0"
      },
      "itpFlatGeneralBps": {
        "madrid": "600",
        "andalucia": "700",
        "valencia": "900",
        "cataluna": "1000",
        "baleares": "800",
        "canarias": "650",
        "pais_vasco": "700",
        "galicia": "800"
      },
      "itpReducedBps": {
        "madrid": "400",
        "andalucia": "350",
        "valencia": "600",
        "cataluna": "500",
        "baleares": "400",
        "canarias": "400",
        "pais_vasco": "400",
        "galicia": "300"
      },
      "vatRateBps": {
        "madrid": "1000",
        "andalucia": "1000",
        "valencia": "1000",
        "cataluna": "1000",
        "baleares": "1000",
        "canarias": "700",
        "pais_vasco": "1000",
        "galicia": "1000"
      },
      "ajdGeneralBps": {
        "madrid": "75",
        "andalucia": "120",
        "valencia": "140",
        "cataluna": "150",
        "baleares": "150",
        "canarias": "75",
        "pais_vasco": "50",
        "galicia": "150"
      },
      "ajdReducedBps": {
        "madrid": "40",
        "andalucia": "30",
        "valencia": "10",
        "cataluna": "50",
        "baleares": "120",
        "canarias": "40",
        "pais_vasco": "0",
        "galicia": "50"
      },
      "valenciaSlabs": [
        {
          "upTo": "100000000",
          "rateNum": "900"
        },
        {
          "upTo": null,
          "rateNum": "1100"
        }
      ],
      "catalunaTiers": [
        {
          "upTo": "60000000",
          "rateNum": "1000"
        },
        {
          "upTo": "90000000",
          "rateNum": "1100"
        },
        {
          "upTo": "150000000",
          "rateNum": "1200"
        },
        {
          "upTo": null,
          "rateNum": "1300"
        }
      ],
      "balearesTiers": [
        {
          "upTo": "40000000",
          "rateNum": "800"
        },
        {
          "upTo": "60000000",
          "rateNum": "900"
        },
        {
          "upTo": "100000000",
          "rateNum": "1000"
        },
        {
          "upTo": "200000000",
          "rateNum": "1200"
        },
        {
          "upTo": null,
          "rateNum": "1300"
        }
      ]
    }
  },
  "nodes": [
    {
      "id": "guardPrice",
      "op": "round.clamp",
      "args": [
        "$in.purchasePriceEur"
      ],
      "hardMin": "100",
      "hardMax": "5000000000",
      "errorField": "purchasePriceEur"
    },
    {
      "id": "guardCatastro",
      "op": "round.clamp",
      "args": [
        "$in.catastroReferenceValueEur"
      ],
      "hardMin": "0",
      "hardMax": "5000000000",
      "errorField": "catastroReferenceValueEur"
    },
    {
      "id": "regionValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validRegionTable",
        "$in.region"
      ]
    },
    {
      "id": "guardRegion",
      "op": "round.clamp",
      "args": [
        "$n.regionValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "region"
    },
    {
      "id": "typeValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validTypeTable",
        "$in.purchaseType"
      ]
    },
    {
      "id": "guardType",
      "op": "round.clamp",
      "args": [
        "$n.typeValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "purchaseType"
    },
    {
      "id": "profileValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validProfileTable",
        "$in.buyerProfile"
      ]
    },
    {
      "id": "guardProfile",
      "op": "round.clamp",
      "args": [
        "$n.profileValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "buyerProfile"
    },
    {
      "id": "zeroVal",
      "op": "math.add",
      "args": [
        "$p.zero",
        "$p.zero"
      ]
    },
    {
      "id": "taxBaseEur",
      "op": "math.max",
      "args": [
        "$in.purchasePriceEur",
        "$in.catastroReferenceValueEur"
      ],
      "requires": [
        "$n.guardPrice",
        "$n.guardCatastro",
        "$n.guardRegion",
        "$n.guardType",
        "$n.guardProfile"
      ]
    },
    {
      "id": "catastroFloorApplied",
      "op": "logic.gt",
      "args": [
        "$in.catastroReferenceValueEur",
        "$in.purchasePriceEur"
      ],
      "requires": [
        "$n.guardPrice",
        "$n.guardCatastro"
      ]
    },
    {
      "id": "isNewBuildNum",
      "op": "lookup.exact",
      "args": [
        "$p.isNewBuildTable",
        "$in.purchaseType"
      ],
      "requires": [
        "$n.guardType"
      ]
    },
    {
      "id": "isNewBuild",
      "op": "logic.eq",
      "args": [
        "$n.isNewBuildNum",
        "$p.one"
      ]
    },
    {
      "id": "isReducedNum",
      "op": "lookup.exact",
      "args": [
        "$p.isReducedTable",
        "$in.buyerProfile"
      ],
      "requires": [
        "$n.guardProfile"
      ]
    },
    {
      "id": "isReduced",
      "op": "logic.eq",
      "args": [
        "$n.isReducedNum",
        "$p.one"
      ]
    },
    {
      "id": "itpModeCode",
      "op": "lookup.exact",
      "args": [
        "$p.itpModeTable",
        "$in.region"
      ],
      "requires": [
        "$n.guardRegion"
      ]
    },
    {
      "id": "isValencia",
      "op": "logic.eq",
      "args": [
        "$n.itpModeCode",
        "$p.one"
      ]
    },
    {
      "id": "isCataluna",
      "op": "logic.eq",
      "args": [
        "$n.itpModeCode",
        "$p.two"
      ]
    },
    {
      "id": "isBaleares",
      "op": "logic.eq",
      "args": [
        "$n.itpModeCode",
        "$p.three"
      ]
    },
    {
      "id": "flatGeneralBps",
      "op": "lookup.exact",
      "args": [
        "$p.itpFlatGeneralBps",
        "$in.region"
      ],
      "requires": [
        "$n.guardRegion"
      ]
    },
    {
      "id": "reducedItpBps",
      "op": "lookup.exact",
      "args": [
        "$p.itpReducedBps",
        "$in.region"
      ],
      "requires": [
        "$n.guardRegion"
      ]
    },
    {
      "id": "itpFlatTax",
      "op": "math.mulDivRound",
      "args": [
        "$n.taxBaseEur",
        "$n.flatGeneralBps",
        "$p.tenThousand"
      ]
    },
    {
      "id": "itpValenciaTax",
      "op": "tier.whole",
      "args": [
        "$n.taxBaseEur",
        "$p.valenciaSlabs"
      ],
      "rateDenominator": "10000"
    },
    {
      "id": "itpCatalunaTax",
      "op": "tier.progressive",
      "args": [
        "$n.taxBaseEur",
        "$p.catalunaTiers"
      ],
      "rateDenominator": "10000",
      "roundAt": "perTier"
    },
    {
      "id": "itpBalearesTax",
      "op": "tier.progressive",
      "args": [
        "$n.taxBaseEur",
        "$p.balearesTiers"
      ],
      "rateDenominator": "10000",
      "roundAt": "perTier"
    },
    {
      "id": "itpGenStep1",
      "op": "logic.if",
      "args": [
        "$n.isBaleares",
        "$n.itpBalearesTax",
        "$n.itpFlatTax"
      ]
    },
    {
      "id": "itpGenStep2",
      "op": "logic.if",
      "args": [
        "$n.isCataluna",
        "$n.itpCatalunaTax",
        "$n.itpGenStep1"
      ]
    },
    {
      "id": "itpGeneralTax",
      "op": "logic.if",
      "args": [
        "$n.isValencia",
        "$n.itpValenciaTax",
        "$n.itpGenStep2"
      ]
    },
    {
      "id": "itpReducedTax",
      "op": "math.mulDivRound",
      "args": [
        "$n.taxBaseEur",
        "$n.reducedItpBps",
        "$p.tenThousand"
      ]
    },
    {
      "id": "resaleItpEur",
      "op": "logic.if",
      "args": [
        "$n.isReduced",
        "$n.itpReducedTax",
        "$n.itpGeneralTax"
      ]
    },
    {
      "id": "vatRateBps",
      "op": "lookup.exact",
      "args": [
        "$p.vatRateBps",
        "$in.region"
      ],
      "requires": [
        "$n.guardRegion"
      ]
    },
    {
      "id": "newBuildVatEur",
      "op": "math.mulDivRound",
      "args": [
        "$in.purchasePriceEur",
        "$n.vatRateBps",
        "$p.tenThousand"
      ],
      "requires": [
        "$n.guardPrice"
      ]
    },
    {
      "id": "ajdGenBps",
      "op": "lookup.exact",
      "args": [
        "$p.ajdGeneralBps",
        "$in.region"
      ],
      "requires": [
        "$n.guardRegion"
      ]
    },
    {
      "id": "ajdRedBps",
      "op": "lookup.exact",
      "args": [
        "$p.ajdReducedBps",
        "$in.region"
      ],
      "requires": [
        "$n.guardRegion"
      ]
    },
    {
      "id": "ajdRateBps",
      "op": "logic.if",
      "args": [
        "$n.isReduced",
        "$n.ajdRedBps",
        "$n.ajdGenBps"
      ]
    },
    {
      "id": "newBuildAjdEur",
      "op": "math.mulDivRound",
      "args": [
        "$n.taxBaseEur",
        "$n.ajdRateBps",
        "$p.tenThousand"
      ]
    },
    {
      "id": "newBuildTotalTaxEur",
      "op": "math.add",
      "args": [
        "$n.newBuildVatEur",
        "$n.newBuildAjdEur"
      ]
    },
    {
      "id": "notaryVarCents",
      "op": "math.mulDivRound",
      "args": [
        "$in.purchasePriceEur",
        "$p.fourteen",
        "$p.tenThousand"
      ],
      "requires": [
        "$n.guardPrice"
      ]
    },
    {
      "id": "notaryRawCents",
      "op": "math.add",
      "args": [
        "$p.notaryBaseCents",
        "$n.notaryVarCents"
      ]
    },
    {
      "id": "notaryFeeEur",
      "op": "math.min",
      "args": [
        "$p.notaryCapCents",
        "$n.notaryRawCents"
      ]
    },
    {
      "id": "registryVarCents",
      "op": "math.mulDivRound",
      "args": [
        "$in.purchasePriceEur",
        "$p.eightyFive",
        "$p.hundredThousand"
      ],
      "requires": [
        "$n.guardPrice"
      ]
    },
    {
      "id": "registryRawCents",
      "op": "math.add",
      "args": [
        "$p.registryBaseCents",
        "$n.registryVarCents"
      ]
    },
    {
      "id": "registryFeeEur",
      "op": "math.min",
      "args": [
        "$p.registryCapCents",
        "$n.registryRawCents"
      ]
    },
    {
      "id": "gestoriaFeeEur",
      "op": "math.add",
      "args": [
        "$p.gestoriaFeeCents",
        "$p.zero"
      ],
      "requires": [
        "$n.guardPrice"
      ]
    },
    {
      "id": "notaryPlusRegistry",
      "op": "math.add",
      "args": [
        "$n.notaryFeeEur",
        "$n.registryFeeEur"
      ]
    },
    {
      "id": "closingFeesEur",
      "op": "math.add",
      "args": [
        "$n.notaryPlusRegistry",
        "$n.gestoriaFeeEur"
      ]
    },
    {
      "id": "itpTaxEur",
      "op": "logic.if",
      "args": [
        "$n.isNewBuild",
        "$n.zeroVal",
        "$n.resaleItpEur"
      ]
    },
    {
      "id": "vatTaxEur",
      "op": "logic.if",
      "args": [
        "$n.isNewBuild",
        "$n.newBuildVatEur",
        "$n.zeroVal"
      ]
    },
    {
      "id": "ajdTaxEur",
      "op": "logic.if",
      "args": [
        "$n.isNewBuild",
        "$n.newBuildAjdEur",
        "$n.zeroVal"
      ]
    },
    {
      "id": "totalTaxesEur",
      "op": "logic.if",
      "args": [
        "$n.isNewBuild",
        "$n.newBuildTotalTaxEur",
        "$n.resaleItpEur"
      ]
    },
    {
      "id": "totalClosingCostsEur",
      "op": "math.add",
      "args": [
        "$n.totalTaxesEur",
        "$n.closingFeesEur"
      ]
    },
    {
      "id": "totalAllInEur",
      "op": "math.add",
      "args": [
        "$in.purchasePriceEur",
        "$n.totalClosingCostsEur"
      ]
    },
    {
      "id": "resaleTotalClosingEur",
      "op": "math.add",
      "args": [
        "$n.resaleItpEur",
        "$n.closingFeesEur"
      ]
    },
    {
      "id": "newBuildTotalClosingEur",
      "op": "math.add",
      "args": [
        "$n.newBuildTotalTaxEur",
        "$n.closingFeesEur"
      ]
    },
    {
      "id": "resaleVsNewDeltaEur",
      "op": "math.sub",
      "args": [
        "$n.resaleTotalClosingEur",
        "$n.newBuildTotalClosingEur"
      ]
    },
    {
      "id": "effectiveTaxRateBps",
      "op": "math.mulDivRound",
      "args": [
        "$n.totalTaxesEur",
        "$p.tenThousand",
        "$n.taxBaseEur"
      ]
    },
    {
      "id": "effectiveClosingPctBps",
      "op": "math.mulDivRound",
      "args": [
        "$n.totalClosingCostsEur",
        "$p.tenThousand",
        "$in.purchasePriceEur"
      ]
    }
  ],
  "outputs": [
    {
      "id": "taxBaseEur",
      "ref": "$n.taxBaseEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "catastroFloorApplied",
      "ref": "$n.catastroFloorApplied",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "itpTaxEur",
      "ref": "$n.itpTaxEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "vatTaxEur",
      "ref": "$n.vatTaxEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "ajdTaxEur",
      "ref": "$n.ajdTaxEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "totalTaxesEur",
      "ref": "$n.totalTaxesEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "notaryFeeEur",
      "ref": "$n.notaryFeeEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "registryFeeEur",
      "ref": "$n.registryFeeEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "gestoriaFeeEur",
      "ref": "$n.gestoriaFeeEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "closingFeesEur",
      "ref": "$n.closingFeesEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "totalClosingCostsEur",
      "ref": "$n.totalClosingCostsEur",
      "type": "money",
      "primary": true
    },
    {
      "id": "totalAllInEur",
      "ref": "$n.totalAllInEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "resaleItpEur",
      "ref": "$n.resaleItpEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "resaleTotalClosingEur",
      "ref": "$n.resaleTotalClosingEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "newBuildTotalClosingEur",
      "ref": "$n.newBuildTotalClosingEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "resaleVsNewDeltaEur",
      "ref": "$n.resaleVsNewDeltaEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "effectiveTaxRateBps",
      "ref": "$n.effectiveTaxRateBps",
      "type": "integer",
      "primary": false
    },
    {
      "id": "effectiveClosingPctBps",
      "ref": "$n.effectiveClosingPctBps",
      "type": "integer",
      "primary": false
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "advanced"
      },
      {
        "type": "kpi"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ]
  },
  "oracles": {
    "file": "tools/oracles/index.json"
  },
  "acceptance": {
    "desktopMaxWidth": 1280,
    "mobileMinWidth": 360,
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ]
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
