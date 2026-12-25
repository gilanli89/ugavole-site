import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-16 sm:py-24">
      <p className="font-bold text-ugavole-muted">404</p>
      <h1 className="mt-2 font-editorial text-4xl font-bold text-ugavole-text">Bu sayfayı bulamadık</h1>
      <p className="mt-4 leading-7 text-ugavole-body">Aradığın yazının başlığını, şehrini veya konusunu haber arşivinde ara.</p>
      <form action="/haberler" role="search" className="my-6 flex gap-2">
        <input name="q" type="search" aria-label="Ugavole arşivinde ara" maxLength={100} placeholder="Örneğin Girne veya KIBHAS" className="min-w-0 flex-1 rounded-xl border border-ugavole-border bg-ugavole-surface px-3 py-3 text-ugavole-text" />
        <button className="rounded-xl bg-ugavole-yellow px-5 font-bold text-black">Ara</button>
      </form>
      <nav aria-label="Diğer sayfalar" className="flex flex-wrap gap-5 font-bold underline underline-offset-4">
        <Link href="/">Ana sayfa</Link>
        <Link href="/haberler">Haber arşivi</Link>
        <Link href="/etkinlikler">Etkinlik takvimi</Link>
      </nav>
    </div>
  );
}
