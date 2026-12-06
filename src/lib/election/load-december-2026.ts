import "server-only";
import { ELECTION_CONTESTS, electionIsPublic } from "./december-2026";
import { officialNotices, validateReports, type SourceNotice } from "./results";
import snapshots from "./december-2026-reports.json";

export async function readDecemberResults(now = Date.now()) {
  if (!electionIsPublic(now)) return [];
  const reports = validateReports(snapshots, now);

  return Promise.all(ELECTION_CONTESTS.map(async (contest) => {
    let notices: SourceNotice[] = [];
    let sourceAvailable = false;
    try {
      const url = new URL("https://ysk.gov.ct.tr/wp-json/wp/v2/posts");
      url.search = new URLSearchParams({
        categories: String(contest.categoryId),
        after: "2026-12-06T17:00:00",
        per_page: "12",
        _fields: "date_gmt,link,title",
      }).toString();
      const response = await fetch(url, {
        next: { revalidate: 60 },
        redirect: "error",
        signal: AbortSignal.timeout(3_500),
      });
      if (response.ok) {
        const payload: unknown = await response.json();
        sourceAvailable = Array.isArray(payload);
        notices = officialNotices(payload, contest.id, now);
      }
    } catch {
      // A temporary source outage is not reported as a nil vote or an empty count.
    }
    return { contest, notices, sourceAvailable, reports: reports.filter((report) => report.contest === contest.id) };
  }));
}
