import type { Article } from "./news";

const RAILWAY_ID = "editorial-kibris-demiryolu-duraklari-haritasi";
const SOURCES_HEADING = "<h2>Kaynaklar</h2>";

const VISIT_GUIDE = `<h3>Güzelyurt mu, Evrihu mu? Ziyareti güne göre seçin</h3>

<ul>
<li><strong>Güzelyurt: Hafta içi, 08.00–15.30.</strong> Eski Eserler ve Müzeler Dairesi’nin 1 Kasım 2026–31 Mart 2027 tarifesine göre son giriş 15.00, tam bilet 100 TL, öğrenci bileti 50 TL. Hafta sonu ve tatil günleri kapalı. Vaktiniz azsa ambarın önündeki lokomotifle başlayın: Bu, hükümet hattının son trenini çeken 12 numara değil, CMC’nin 3 numaralı makinesi. <a href="https://eemd.gov.ct.tr/Z%C4%B0YARET-SAATLER%C4%B0">Güzelyurt güncel saat ve bilet listesi</a>.</li>
<li><strong>Evrihu (Evrychou): Kış tarifesinde her gün 08.30–16.00, giriş ücretsiz.</strong> Kış tarifesi 16 Eylül–15 Nisan arasında geçerli; resmî tatillerde kapalı. Visit Cyprus erişilebilirlik rehberi zemin kata, bahçeye ve tuvalete erişim olduğunu belirtiyor; üst kat için aynı bilgiyi vermiyor. <a href="https://www.visitcyprus.com/wp-content/uploads/2025/08/accessible_cyprus-2025_NEW.pdf#page=10">Evrihu saat ve erişim bilgileri</a> · <a href="tel:+35722933010">Müze: +357 22 933010</a>.</li>
</ul>
<p>17 Aralık 2026’da kontrol edildi. Ziyaretleri rayların üzerindeki bir güncel rota gibi düşünmeyin; iki müze ayrı birer durak. Saat değişikliği olabileceği için yola çıkmadan önce kaynak sayfalarına bakın.</p>`;

/** Keep seasonal visitor information separate from the historical archive copy. */
export function addRailwayVisitGuide(article: Article): Article {
  if (article.id !== RAILWAY_ID || !article.content?.includes(SOURCES_HEADING)) return article;
  return {
    ...article,
    content: article.content.replace(SOURCES_HEADING, `${VISIT_GUIDE}

${SOURCES_HEADING}`),
    updated_at: "2026-12-17T19:24:50Z",
  };
}
