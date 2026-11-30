const base = process.env.BASE_PATH ?? "";

/**
 * `/` picks a language: Armenian or Russian when the browser prefers it,
 * English otherwise. Works on static hosting (no server redirect needed).
 */
const script = `(function(){var b=${JSON.stringify(base)};var l=(navigator.languages||[navigator.language||""]).join(",").toLowerCase();var t=/(^|,)hy/.test(l)?"hy":/(^|,)ru/.test(l)?"ru":"en";location.replace(b+"/"+t+"/"+location.search);})();`;

export default function RootPage() {
  return (
    <>
      <noscript>
        <meta httpEquiv="refresh" content={`0; url=${base}/en/`} />
      </noscript>
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <main style={{ padding: "2rem" }}>
        <a href={`${base}/en/`}>The Brunch Cafe &amp; Kitchen</a>
      </main>
    </>
  );
}
