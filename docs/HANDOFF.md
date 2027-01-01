# HANDOFF — es-itp-buy

- **Status**: `PUBLISHED_UPGRADED_V12` (`v004` — T2-MEDIUM #13 statutory fix & `calculator-kit v1.2` upgrade)
- **Updated**: `2027-01-01`
- **Shell**: `calculator-kit v1.1.0` / locked `v1.1.0-shell` (`SHELL_VERIFIED: true`)
- **Law Spec**: `docs/LAW-SPEC.md` — `R0-VERIFIED` (`check-law-spec.mjs --require-r0-verified` PASS)
- **Test Profile**: `tools/test-profile.json` (`R219 confirmed v004`)
- **Statutory Fix**: Added `catastroReferenceValueEur` input and `max(purchasePriceEur, catastroReferenceValueEur)` floor per Ley 11/2021 (resolving Case 5 mismatch: €300k deed + €350k Catastro in Madrid -> €21,000 ITP), plus 2026 regional ITP (Madrid 6%, Andalucía 7%, Valencia 9%/11%, Cataluña 10%–13%, Balears 8%–13%, Canarias 6.5%/IGIC 7%, País Vasco 7%, Galicia 8%) and new-build IVA/IGIC + AJD.
- **Hard Gates**: All 8/8 gates verified via `run-all-gates.mjs es-itp-buy`
- **Independent Jury 2.2 Audit**: `PASS` (`98/100`, Round 1, `0 P0 / 0 P1`)
