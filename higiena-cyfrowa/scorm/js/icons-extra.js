/* ============================================================
   Dodatkowe ikony części szkoleń NIS2/KSC - ten sam styl co
   Icons z wzorca (koło-tło navy/teal + biały rysunek, akcent amber).
   Dołączane do obiektu Icons (icons.js musi być wczytany wcześniej).
   ============================================================ */
(function () {
  const NAVY = "#1F3864", TEAL = "#0F6675", AMBER = "#BF8F00", WHITE = "#FFFFFF";
  const badge = (fill, inner) => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
      <circle cx="100" cy="100" r="96" fill="${fill}"/>${inner}</svg>`;

  // Zarząd - trzy postacie przy stole, środkowa wyróżniona
  Icons.board = badge(NAVY, `
    <circle cx="64" cy="86" r="14" fill="${WHITE}" opacity="0.9"/>
    <path d="M38 134c0-16 11-27 26-27s26 11 26 27z" fill="${WHITE}" opacity="0.9"/>
    <circle cx="136" cy="86" r="14" fill="${WHITE}" opacity="0.9"/>
    <path d="M110 134c0-16 11-27 26-27s26 11 26 27z" fill="${WHITE}" opacity="0.9"/>
    <circle cx="100" cy="72" r="17" fill="${AMBER}"/>
    <path d="M70 128c0-19 13-31 30-31s30 12 30 31z" fill="${AMBER}"/>
    <rect x="34" y="140" width="132" height="10" rx="5" fill="${WHITE}" opacity="0.95"/>`);

  // Wykaz - podkładka z listą i znacznikami
  Icons.registry = badge(TEAL, `
    <rect x="54" y="44" width="92" height="116" rx="10" fill="${WHITE}"/>
    <rect x="78" y="34" width="44" height="22" rx="8" fill="${AMBER}"/>
    <path d="M68 82l8 8 14-16" stroke="${TEAL}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="98" y="80" width="38" height="8" rx="4" fill="${NAVY}" opacity="0.85"/>
    <path d="M68 114l8 8 14-16" stroke="${TEAL}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="98" y="112" width="38" height="8" rx="4" fill="${NAVY}" opacity="0.85"/>
    <rect x="68" y="140" width="68" height="8" rx="4" fill="${NAVY}" opacity="0.35"/>`);

  // Zespół i audyt - dwie postacie i lupa
  Icons.team = badge(NAVY, `
    <circle cx="74" cy="78" r="15" fill="${WHITE}"/>
    <path d="M46 132c0-17 12-29 28-29s28 12 28 29z" fill="${WHITE}"/>
    <circle cx="132" cy="94" r="26" fill="none" stroke="${AMBER}" stroke-width="9"/>
    <path d="M151 114l22 22" stroke="${AMBER}" stroke-width="10" stroke-linecap="round"/>
    <path d="M120 94l9 9 15-17" stroke="${WHITE}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);

  // Kary i plan - szala sprawiedliwości
  Icons.penalty = badge(TEAL, `
    <rect x="95" y="40" width="10" height="104" rx="4" fill="${WHITE}"/>
    <rect x="64" y="142" width="72" height="12" rx="6" fill="${WHITE}"/>
    <rect x="48" y="58" width="104" height="9" rx="4.5" fill="${WHITE}"/>
    <circle cx="100" cy="46" r="9" fill="${AMBER}"/>
    <path d="M48 66l-22 46h44z" fill="${WHITE}" opacity="0.92"/>
    <path d="M152 66l-22 46h44z" fill="${AMBER}"/>
    <path d="M26 112c0 12 10 20 22 20s22-8 22-20z" fill="${WHITE}"/>
    <path d="M130 112c0 12 10 20 22 20s22-8 22-20z" fill="${AMBER}"/>`);

  // Dostawcy / łańcuch - ogniwa łańcucha
  Icons.chain = badge(TEAL, `
    <rect x="34" y="78" width="70" height="44" rx="22" fill="none" stroke="${WHITE}" stroke-width="12"/>
    <rect x="96" y="78" width="70" height="44" rx="22" fill="none" stroke="${AMBER}" stroke-width="12"/>`);

  // Kontekst / skala zagrożeń - wykres słupkowy ze strzałką
  Icons.trend = badge(NAVY, `
    <rect x="46" y="110" width="24" height="40" rx="4" fill="${WHITE}" opacity="0.85"/>
    <rect x="82" y="88" width="24" height="62" rx="4" fill="${WHITE}" opacity="0.92"/>
    <rect x="118" y="62" width="24" height="88" rx="4" fill="${AMBER}"/>
    <path d="M44 84l34-26 24 14 40-32" stroke="${WHITE}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M128 38h22v22" stroke="${WHITE}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
})();
