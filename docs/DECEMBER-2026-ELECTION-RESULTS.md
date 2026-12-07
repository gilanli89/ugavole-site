# 6 Aralık 2026 seçim sonuçları: yayın ve editör kontrolü

Canonical route: `/secim-sonuclari`. The public page, including its RSC variant, returns a no-store 404 before 19:00 North Cyprus time (17:00 UTC on December 6). The existing static homepage and guide remain static. Their links are included only when built after the embargo; do not promote a pre-embargo build, and wait until 19:00 or any later signed YSK restriction before the production build. Homepage prominence ends on the first homepage build after seven days; the guide continues to link to the archive. Do not upload counts while the embargo is active.

For the first two days the page refreshes every 60 seconds while visible. The server separately reads YSK’s date-scoped parliamentary (140) and local (138) WordPress categories, with a 60-second upstream revalidation window, and publishes links only to explicit results notices published after the embargo. Generic notices or PDFs may still be available from the permanent official archive links. This is not a numerical API. District-specific notices appear under explicitly named districts; documents without a district in their heading appear in Geneli. URL selections use `?ilce=guzelyurt` (for example), and both contests remain separate in every view.

For numerical updates, the editor verifies against a direct, current YSK announcement or official PDF and adds the report to `src/lib/election/december-2026-reports.json` through the normal reviewed repo release. No historical figures, inferred winners, live-stream guesses or missing values set to zero. The array ships empty. This workflow uses no new credentials, database changes, or external forms. A new site deploy is required for edited figures, while newly published official notices appear automatically.

Each report records:
- `electionDate`: literal `2026-12-06`.
- `contest`: `parliament` or `local`.
- `district`: `geneli` for nationwide or island-wide summaries; otherwise `lefkosa`, `gazimagusa`, `girne`, `guzelyurt`, `iskele`, or `lefke`. Match municipality results to the correct YSK district.
- `area`: include exact geographic scope and race (for example a district and election type, without mixing municipal council, mayor, and headman ballots).
- `status`: `provisional` or `final`, using YSK’s own classification.
- `publishedAt`: the source’s timestamp converted to UTC ISO with a trailing Z (not our refresh time).
- `sourceUrl`: direct official https://ysk.gov.ct.tr December 2026 document or announcement. Check the document's contest, scope and declared status; automated URL validation is not a substitute for this.
- `counted` (optional): object with verified integer `opened` and `total`. Omit the whole object if source coverage is unclear.
- `rows`: objects with `label` and the officially published integer `votes`, numeric `percent` (0–100), or integer `seats`. Omit unknown fields; preserve actual zeroes. The most recent report per contest and area is displayed, and final cannot be replaced by provisional.

Build/test locally before publishing using `npm run build` and `npm test`. Until actual 19:00 verify no preview is public, the canonical URL returns 404, and the new links are absent; after 19:00 verify canonical 200, no unverified figures, and both official archive links.

For the 6 December live count, an editor may additionally allowlist an exact, public TAK dispatch (including its attributed Radyo Güven republication) carrying a direct YSK briefing. Verify the transcript against the dispatch and record the real publication time, with optional `countedAt` when the source explicitly states it. These reviewed links are provisional only, cannot populate seats, and do not enter the official document feed. Use the same area string for subsequent updates; omit local ballot coverage if not stated and withhold contradictory figures.

For the completed overnight count, the two exact reviewed TAK dispatches can populate provisional parliamentary seat totals (one nationally, the other district seats only), and the exact screened BRT snapshot can populate the Güzelyurt and Lefke mayoral rows only. A completed tally is still not an official final result. Do not import replicated BRT district party percentages or treat a parliamentary box count as a mayoral count.

The later BRT snapshot (page 9792) is allowlisted only for completed Güzelyurt, İskele and Mehmetçik–Büyükkonuk mayoral tallies. Its displayed national mayoral denominator includes Erenköy–Karpaz, where no mayoral vote took place; do not imply an outstanding contested count from that banner.
