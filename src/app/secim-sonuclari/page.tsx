import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import RefreshGuncel from "@/components/widgets/RefreshGuncel";
import { ELECTION_EMBARGO_END, ELECTION_DISTRICTS, electionIsPublic, electionRequestTime, getElectionDistrict } from "@/lib/election/december-2026";
import { readDecemberResults } from "@/lib/election/load-december-2026";
import type { ResultReport } from "@/lib/election/results";
import { buildMetadata } from "@/lib/seo";

const TIME = new Intl.DateTimeFormat("tr-TR", {
  timeZone: "Asia/Famagusta", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit",
});
const NUMBER = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 2 });
const PERCENT = new Intl.NumberFormat("tr-TR", { style: "percent", maximumFractionDigits: 2 });
const SOURCE_STYLE = "font-semibold underline decoration-ugavole-yellow-dark underline-offset-4 hover:text-ugavole-text";

export async function generateMetadata(): Promise<Metadata> {
  await connection();
  if (!electionIsPublic()) notFound();
  return buildMetadata({
    title: "6 Aralık 2026 KKTC Seçim Sonuçları",
    description: "6 Aralık 2026 milletvekilliği erken genel seçimi ve yerel seçimlerin YSK kaynakları, yayımlanan geçici ve kesin sonuçları.",
    path: "/secim-sonuclari",
  });
}

function ResultsTable({ report }: { report: ResultReport }) {
  const voteColumn = report.rows.some((row) => row.votes !== undefined);
  const percentColumn = report.rows.some((row) => row.percent !== undefined);
  const seatsColumn = report.rows.some((row) => row.seats !== undefined);
  const host = new URL(report.sourceUrl).hostname;
  const sourceLabel = host === "ysk.gov.ct.tr" ? "YSK sonuç belgesi"
    : host === "brtk.net" ? "YSK verileri · BRT"
    : host === "ahbapgazetesi.com" ? "TAK · Ahbap Gazetesi"
    : "YSK açıklaması · TAK / Radyo Güven";
  return (
    <div className="mt-5 rounded-2xl border border-ugavole-border bg-ugavole-surface-2 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="font-bold">{report.area}</h4>
        <span className="rounded-full border border-ugavole-border bg-ugavole-surface px-3 py-1 text-xs font-bold">
          {report.status === "final" ? "Kesin sonuç" : report.counted && report.counted.opened === report.counted.total ? "Sayım tamamlandı · Kesin olmayan sonuç" : "Geçici sonuç"}
        </span>
      </div>
      <p className="mt-1 text-sm text-ugavole-muted">
        <time dateTime={report.publishedAt}>{TIME.format(new Date(report.publishedAt))}</time> · yayın saati (Kıbrıs)
        {report.countedAt && <> · Sayım: <time dateTime={report.countedAt}>{TIME.format(new Date(report.countedAt))}</time></>}
        {report.counted && <> · Açılan sandık: {NUMBER.format(report.counted.opened)} / {NUMBER.format(report.counted.total)}</>}
      </p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <caption className="sr-only">{report.area} sonuçları</caption>
          <thead>
            <tr className="border-b border-ugavole-border text-ugavole-muted">
              <th className="py-2 pr-3 text-left" scope="col">Parti / aday</th>
              {voteColumn && <th className="px-2 py-2 text-right" scope="col">Oy</th>}
              {percentColumn && <th className="px-2 py-2 text-right" scope="col">Oran</th>}
              {seatsColumn && <th className="px-2 py-2 text-right" scope="col">Sandalye</th>}
            </tr>
          </thead>
          <tbody>
            {report.rows.map((row) => (
              <tr key={row.label} className="border-b border-ugavole-border last:border-0">
                <th className="py-2 pr-3 text-left font-medium" scope="row">{row.label}</th>
                {voteColumn && <td className="px-2 py-2 text-right tabular-nums">{row.votes === undefined ? "—" : NUMBER.format(row.votes)}</td>}
                {percentColumn && <td className="px-2 py-2 text-right tabular-nums">{row.percent === undefined ? "—" : PERCENT.format(row.percent / 100)}</td>}
                {seatsColumn && <td className="px-2 py-2 text-right tabular-nums">{row.seats === undefined ? "—" : NUMBER.format(row.seats)}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <a className={`mt-4 inline-block text-sm ${SOURCE_STYLE}`} href={report.sourceUrl}>{sourceLabel}</a>
    </div>
  );
}

export default async function ElectionResultsPage({ searchParams }: { searchParams: Promise<{ ilce?: string | string[] }> }) {
  await connection();
  const now = electionRequestTime();
  if (!electionIsPublic(now)) notFound();
  const { ilce } = await searchParams;
  const district = getElectionDistrict(ilce);
  const sections = await readDecemberResults(now);
  const refreshing = now < ELECTION_EMBARGO_END + 2 * 86_400_000;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 text-ugavole-text sm:px-6 sm:py-12">
      {refreshing && <RefreshGuncel seconds={60} />}
      <header className="rounded-[28px] border border-ugavole-border bg-ugavole-surface p-6 shadow-sm sm:p-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-ugavole-muted">
          <time dateTime="2026-12-06">6 Aralık 2026</time> · KKTC
        </p>
        <h1 className="mt-2 font-editorial text-[2.75rem] font-bold leading-[0.98] tracking-tight sm:text-[4rem]">KKTC seçim sonuçları</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-ugavole-muted">
          Milletvekilliği ve yerel seçimlerin sonuçlarını ayrı ayrı takip edin. YSK’nın yayımladığı sonuç belgelerini burada bulabilirsiniz. Geçici sonuçlar kesinleşince değişebilir.
        </p>
        <p className="mt-4 text-sm">
          <a className={SOURCE_STYLE} href="https://ysk.gov.ct.tr/2026/12/07/secim-sonuclari-6-aralik-2026/">YSK’nın 7 Aralık sonuç dosyaları</a>
          <span className="text-ugavole-muted"> · Milletvekilliği ve yerel seçim tabloları</span>
        </p>
        {refreshing && <p className="mt-3 text-sm text-ugavole-muted">Bu sayfa açıkken dakikada bir yenilenir.</p>}
        <div className="mt-5 flex flex-wrap gap-2" aria-label="Sonuç bölümleri">
          {sections.map(({ contest }) => (
            <a key={contest.id} className="rounded-full border border-ugavole-border bg-ugavole-surface-2 px-3 py-2 text-sm font-bold hover:underline"
              href={`#${contest.id}`}>{contest.name}</a>
          ))}
        </div>
      </header>

      <nav aria-label="Seçim sonuçları için ilçe seçin" className="mt-5 rounded-3xl border border-ugavole-border bg-ugavole-surface p-5 sm:p-7">
        <h2 className="mb-3 text-sm font-bold">İlçeye göre filtrele</h2>
        <ul className="flex flex-wrap gap-2">
          {ELECTION_DISTRICTS.map((option) => {
            const selected = option.id === district.id;
            return (
              <li key={option.id}>
                <Link href={option.id === "geneli" ? "/secim-sonuclari" : `/secim-sonuclari?ilce=${option.id}`}
                  prefetch={false} scroll={false} aria-current={selected ? "page" : undefined}
                  className={`inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ugavole-yellow-dark ${selected ? "border-ugavole-yellow bg-ugavole-yellow text-black" : "border-ugavole-border bg-ugavole-surface-2 text-ugavole-text hover:underline"}`}>
                  {option.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-5 grid gap-4" data-election-district={district.id}>
        <h2 className="font-editorial text-2xl font-bold sm:text-3xl">{district.name}</h2>
        {sections.map(({ contest, sourceAvailable, notices, reports }) => {
          const shownNotices = notices.filter((notice) => notice.districts.includes(district.id));
          const shownReports = reports.filter((report) => report.district === district.id);
          return (
            <section key={contest.id} id={contest.id} aria-labelledby={`${contest.id}-title`}
              className="scroll-mt-24 rounded-3xl border border-ugavole-border bg-ugavole-surface p-5 sm:p-7">
              <h3 id={`${contest.id}-title`} className="font-editorial text-xl font-bold sm:text-2xl">{contest.name}</h3>
              {shownReports.length === 0 && shownNotices.length === 0 && (
                <p className="mt-3 text-sm text-ugavole-muted" role="status">
                  {sourceAvailable ? `${district.name} için şu anda doğrulanmış sonuç gösterilmiyor.` : "YSK veri akışına şu anda erişilemiyor."}
                </p>
              )}
              {shownReports.map((report) => <ResultsTable key={report.area} report={report} />)}
              {shownNotices.length > 0 && (
                <ul className="mt-3 space-y-2 text-sm">
                  {shownNotices.map((item) => (
                    <li key={item.sourceUrl}>
                      <a className={SOURCE_STYLE} href={item.sourceUrl}>{item.title}</a>
                      <time className="ml-2 block text-xs text-ugavole-muted sm:inline" dateTime={item.publishedAt}>{TIME.format(new Date(item.publishedAt))} · Kıbrıs saati</time>
                    </li>
                  ))}
                </ul>
              )}
              <a className={`mt-4 inline-block text-sm ${SOURCE_STYLE}`} href={contest.archive}>YSK’nın resmî seçim arşivi</a>
            </section>
          );
        })}
      </div>
      <div className="mt-5 flex flex-wrap gap-4 text-sm">
        <a className={SOURCE_STYLE} href="https://ysk.gov.ct.tr/wp-content/uploads/2026/12/YSK-28-Nolu-Duyuru.pdf">YSK’nın 28 No’lu duyurusu</a>
        <Link className={SOURCE_STYLE} href="/haber/kktc-6-aralik-2026-secimleri-sandik-saatleri">Ugavole seçim rehberi</Link>
      </div>
    </div>
  );
}
