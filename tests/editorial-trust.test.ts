import assert from "node:assert/strict";
import test from "node:test";
import { load } from "cheerio";
import { renderToStaticMarkup } from "react-dom/server";
import Contact from "../src/app/iletisim/page";
import Suggest from "../src/app/haber-yukle/page";
import Publishing from "../src/app/yayin-ilkeleri/page";
import Privacy from "../src/app/gizlilik/page";
import Cookies from "../src/app/cerez-politikasi/page";
import { socialProfiles } from "../src/lib/social-profiles";

test("reader corrections lead from publishing principles to the site's contact channels", () => {
  const policy = load(renderToStaticMarkup(Publishing()));
  const contact = load(renderToStaticMarkup(Contact()));
  assert.equal(policy("#yapay-zeka").length, 1);
  assert.equal(policy("#duzeltmeler").length, 1);
  assert.equal(policy('a[href="/iletisim#duzeltme"]').length, 1);
  assert.equal(contact("#duzeltme").length, 1);
  assert.equal(contact("#haklar").length, 1);
  for (const profile of [socialProfiles.instagram, socialProfiles.facebook]) {
    assert.ok(contact("a").toArray().some(link => link.attribs.href === profile.url));
  }
});

test("when submissions are disabled readers get an alternative to a dead form", async () => {
  const previous = process.env.NEXT_PUBLIC_UGC_SUBMISSIONS_ENABLED;
  try {
    process.env.NEXT_PUBLIC_UGC_SUBMISSIONS_ENABLED = "false";
    const page = load(renderToStaticMarkup(await Suggest()));
    assert.equal(page("form, input, textarea").length, 0);
    assert.equal(page('a[href="/iletisim#duzeltme"]').length, 1);
    assert.ok(page('a[rel~="me"]').length > 0);
  } finally {
    if (previous === undefined) delete process.env.NEXT_PUBLIC_UGC_SUBMISSIONS_ENABLED;
    else process.env.NEXT_PUBLIC_UGC_SUBMISSIONS_ENABLED = previous;
  }
});

test("privacy notices link to consent choices, vendor data disclosures and ad controls", () => {
  for (const notice of [Privacy, Cookies]) {
    const page = load(renderToStaticMarkup(notice()));
    for (const url of ["#cerez-tercihleri", "https://business.safety.google/privacy/", "https://adssettings.google.com/"]) {
      assert.ok(page(`a[href="${url}"]`).length > 0, `Missing ${url} on ${notice.name}`);
    }
  }
});
