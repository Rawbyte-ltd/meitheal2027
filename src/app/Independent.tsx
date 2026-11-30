/**
 * The independent-project notice. The National Folklore Collection asked on 30 November 2026 that the site make no
 * claim of current or future collaboration with it, and that non-affiliation be stated prominently, not in fine print.
 * Shown on the home, About and Schools pages; the footer on every page says the same in short.
 */
export default function Independent({ lang }: { lang: string }) {
  return lang === "ga" ? (
    <aside className="independent" role="note">
      <b>Tionscadal neamhspleách</b>
      <p>Is é RawByte, comhlacht beag i gCo. an Chabháin, a reáchtálann Meitheal 2027. Níl sé cleamhnaithe le Cnuasach Bhéaloideas Éireann in UCD ná le dúchas.ie, níl a bhformhuiniú aige, agus ní oibríonn sé leo. Luaitear Bailiúchán na Scol 1937–1939 anseo mar stair agus mar inspioráid amháin.</p>
    </aside>
  ) : (
    <aside className="independent" role="note">
      <b>An independent project</b>
      <p>Meitheal 2027 is run by RawByte, a small company in Co. Cavan. It is not affiliated with, or endorsed by, the National Folklore Collection at UCD or dúchas.ie, and does not work with them. The 1937–1939 Schools&apos; Collection is mentioned here as history and inspiration only.</p>
    </aside>
  );
}
