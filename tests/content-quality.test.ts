import assert from "node:assert/strict";
import test from "node:test";
import { LOCAL_ARTICLES } from "../src/lib/api/local-articles";
import { FEATURED_GUIDES, searchArchive, archivePath } from "../src/lib/content/archive";
import { eligibleEditorialArticle, eligibleDatabaseArticle } from "../src/lib/content/ad-eligibility";
import { calendarLinks, scheduleNotice } from "../src/lib/content/article-schedule";
import { cityGuides, nearbySchedule } from "../src/lib/content/city-guides";
import { validateEventCalendar } from "../src/lib/events/calendar";
import calendar from "../src/lib/events/events.json";
import { cities, solarTimes, nextDay, islandDay, islandTime } from "../src/app/gun-batimi/solar";

const articles = LOCAL_ARTICLES;
const events = validateEventCalendar(calendar);
const market = "lefkosa-handmade-noel-pazari-2026";

test("every local article has a unique URL and title and readable body", () => {
  for (const field of ["source_url", "title", "excerpt"] as const) {
    const values = articles.map(article => article[field].trim());
    assert.ok(!values.includes(""));
    assert.equal(new Set(values).size, values.length, field);
  }
  for (const item of articles) {
    assert.match(item.content ?? "", /<p\b/i, item.source_url);
    assert.doesNotMatch(item.content ?? "", /<h1\b/i, item.source_url);
  }
});

test("article copy keeps credit links without repeating the cover generation note", () => {
  const boilerplate = /\bKapak(?:taki|ta)?[^<]{0,110}(?:yapay zek[aâ]|ImageGen)/iu;
  for (const article of articles) {
    assert.doesNotMatch(article.content ?? "", boilerplate, article.source_url);
  }
  const railway = articles.find(item => item.source_url.endsWith("/kibris-demiryolu-duraklari-haritasi"));
  assert.match(railway?.content ?? "", /commons\.wikimedia\.org/);
});

test("featured guides and city routes resolve to original articles with sources", () => {
  for (const guide of [...FEATURED_GUIDES, ...Object.values(cityGuides)]) {
    const item = articles.find(article => article.source_url === "https://ugavole.com/haber/" + guide.slug);
    assert.match(item?.content ?? "", /href="https:\/\//, guide.slug);
  }
  const nicosia = nearbySchedule(events.filter(e => e.articleSlug?.includes("iplik-pazari")), "Lefkoşa");
  assert.ok(nicosia.length);
  assert.equal(nearbySchedule(nicosia, "Girne").length, 0);
});

test("archive handles Turkish and ASCII, title first, encoded query and pagination", () => {
  assert.equal(searchArchive(articles, "LEFKOSA NOEL PAZARI")[0].source_url, "https://ugavole.com/haber/" + market);
  assert.deepEqual(searchArchive(articles, "Mağusa tren"), searchArchive(articles, "MAGUSA TREN"));
  assert.match(searchArchive(articles, "Mağusa tren")[0].title, /demiryolu/);
  assert.equal(archivePath(1), "/haberler");
  assert.equal(archivePath(2, "a&b"), "/haberler?q=a%26b&sayfa=2");
});

test("calendar guidance follows actual date ranges through gaps, then switches to archive", () => {
  assert.match(scheduleNotice(market,events,"2026-12-20")!.href, /handmade-19-/);
  assert.match(scheduleNotice(market,events,"2026-12-25")!.href, /handmade-27-/);
  assert.equal(scheduleNotice(market,events,"2026-12-28")!.href,"/etkinlikler");
  assert.equal(scheduleNotice("hellim-rehberi",events,"2027-01-10"), null);
  const html = '<a href="/etkinlikler#eleftheria-handmade-27-aralik-2026">Takvim</a><a href="/etkinlikler#hafta-sonu">Hafta sonu</a>';
  assert.equal(calendarLinks(html,events,"2026-12-27"),html);
  assert.equal(calendarLinks(html,events,"2026-12-28"),html.replace("#eleftheria-handmade-27-aralik-2026",""));
});

test("an opening or single performance does not archive a continuing programme", () => {
  const shows = [
    ["lefkosa-harmonia-cypria-yeni-yil-konseri-2026", "2026-12-25", "2026-12-26"],
    ["fikri-karayel-girne-rocks-lyra-19-aralik-2026", "2026-12-26", "2026-12-27"],
    ["lefkosa-iplik-pazari-yeni-yil-2026", "2026-12-27", "2026-12-28"],
    ["lefkosa-belediye-tiyatrosu-aralik-2026", "2027-01-25", "2027-01-26"],
  ];
  for (const [slug, last, after] of shows) {
    const first = { ...events[0], articleSlug: slug, startsOn: "2026-12-19", endsOn: "2026-12-19" };
    assert.equal(scheduleNotice(slug, [first], last), null);
    assert.match(scheduleNotice(slug, [first], after)!.note, /^Arşiv · Program/);
  }
  for (const slug of ["lefkosa-crossover-ogrenci-sanat-fuari", "girne-cocuk-sanat-atolyeleri-2026"]) {
    const opening = { ...events[0], articleSlug: slug, startsOn: "2026-12-24", endsOn: "2026-12-24" };
    assert.match(scheduleNotice(slug, [opening], "2026-12-24")!.href, /^\/etkinlikler#/);
    assert.equal(scheduleNotice(slug, [opening], "2026-12-25"), null);
  }
});

test("older programmes without calendar links expire only after the last announced day", () => {
  const exhibition = "lefkosa-heritage-reimagined-ortak-miras-sergisi-2026";
  assert.equal(scheduleNotice(exhibition, [], "2026-11-30"), null);
  const notice = scheduleNotice(exhibition, [], "2026-12-01");
  assert.match(notice!.note, /^Arşiv .*30 Kasım 2026/);
  assert.equal(notice!.href, "/etkinlikler");
  assert.match(scheduleNotice("the-cut-of-her-jib-kibris-turnesi", [], "2026-12-01")!.note, /28 Kasım 2026/);
  assert.equal(scheduleNotice("kibris-kahvesi-kulturu", [], "2026-12-25"), null);

  // A later calendar correction must override the archived programme.
  const later = { ...events[0], articleSlug: exhibition, startsOn: "2026-12-02", endsOn: "2026-12-04" };
  assert.equal(scheduleNotice(exhibition, [later], "2026-12-03")!.href, "/etkinlikler#" + later.id);
  assert.match(scheduleNotice(exhibition, [later], "2026-12-05")!.note, /4 Aralık 2026/);
});

test("article advertising requires an explicit decision, content and correct origin", () => {
  const approved = articles.find(eligibleEditorialArticle);
  assert.ok(approved);
  assert.equal(eligibleEditorialArticle({...approved, ad_eligible:false}),false);
  assert.equal(eligibleEditorialArticle({...approved, source_url:"https://ugavole.com/haber/new",ad_eligible:undefined}),false);
  assert.equal(eligibleEditorialArticle({...approved, is_ugc:true,ad_eligible:true}),false);
  assert.equal(eligibleEditorialArticle({...approved, content:"<p>Özet</p>"}),false);
  assert.equal(eligibleEditorialArticle({...approved, content:""}),false);
  const prose = [{type:"paragraph" as const,text:"Otobüs durağı terminalin çıkışında. Bilet alırken kalkış saatini ve dönüş için son seferi birlikte kontrol edin."}];
  assert.equal(eligibleDatabaseArticle("syndicated","eligible",prose,approved),false);
  assert.equal(eligibleDatabaseArticle("editorial","eligible",[],approved),false);
  assert.equal(eligibleDatabaseArticle("editorial","eligible",[{type:"paragraph",text:"Metin"}],approved),false);
  assert.equal(eligibleDatabaseArticle("editorial","eligible",prose,approved),true);
  assert.equal(eligibleDatabaseArticle("ugc","off",prose,approved),false);
  assert.equal(eligibleDatabaseArticle("ugc","eligible",prose,{...approved,excerpt:prose[0].text}),false);
});

test("sunset uses Cyprus local date and chronological light phases", () => {
  assert.equal(islandDay(Date.parse("2026-12-19T22:00:01Z")),"2026-12-20");
  assert.equal(nextDay("2026-12-31"),"2027-01-01");
  const times = cities.map(city => solarTimes(city,"2026-12-19"));
  assert.deepEqual(times.map(t=>islandTime(t.sunsetISO)),["16:37","16:37","16:35","16:39","16:35"]);
  for(const time of times) assert.ok(time.sunriseISO < time.goldenHourISO && time.goldenHourISO < time.sunsetISO && time.sunsetISO < time.duskISO);
});

test("an incidental mention in a multi-topic list does not outrank a direct subject match", async () => {
  const { selectRelatedArticles } = await import("../src/lib/content/related");
  const withSlug = (slug: string, title: string, content = "") => ({
    ...articles[0], id: slug, slug, category: "Kültür", title, content, source_url: "https://ugavole.com/haber/" + slug,
  });
  const source = withSlug("kahve", "Kıbrıs kahvesi");
  const list = withSlug("evde", "Evde vakit geçirmek", '<a href="/haber/kahve">Kahve</a><a href="/haber/tren">Tren</a>');
  const guide = withSlug("kahvalti", "Kıbrıs kahvaltısı");
  assert.equal(selectRelatedArticles(source, [list, guide])[0].article.slug, guide.slug);
});
