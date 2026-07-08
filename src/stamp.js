// Pečat "BURGERI BATO!" kao SVG komponenta.
// Isti dizajn je iskopiran u public/favicon.svg (favicon ne može da učita
// Google fontove, pa se tamo oslanja na sistemske). Ako menjaš pečat ovde,
// prekopiraj izmene i u public/favicon.svg.

export function stampSvg({ size = 150, className = '' } = {}) {
  return `
<svg class="${className}" width="${size}" height="${size}" viewBox="0 0 200 200"
     role="img" aria-label="Burgeri Bato! pečat: Domaće, sveže, iz prikolice, sa ljubavlju"
     xmlns="http://www.w3.org/2000/svg">
  <g transform="rotate(-7 100 100)" fill="#8F250F">
    <circle cx="100" cy="100" r="93" fill="none" stroke="#8F250F" stroke-width="5"/>
    <circle cx="100" cy="100" r="64" fill="none" stroke="#8F250F" stroke-width="2"/>
    <path id="pecat-gore" d="M 100,100 m -78,0 a 78,78 0 1,1 156,0" fill="none"/>
    <path id="pecat-dole" d="M 100,100 m -80,0 a 80,80 0 1,0 160,0" fill="none"/>
    <text font-family="Karla, Arial, sans-serif" font-weight="700" font-size="16" letter-spacing="3.5">
      <textPath href="#pecat-gore" startOffset="50%" text-anchor="middle">DOMAĆE · SVEŽE</textPath>
    </text>
    <text font-family="Caveat, 'Segoe Script', cursive" font-weight="700" font-size="19" letter-spacing="1">
      <textPath href="#pecat-dole" startOffset="50%" text-anchor="middle">iz prikolice, sa ljubavlju</textPath>
    </text>
    <text x="100" y="94" text-anchor="middle" font-family="'Alfa Slab One', Georgia, serif" font-size="25">BURGERI</text>
    <text x="100" y="126" text-anchor="middle" font-family="'Alfa Slab One', Georgia, serif" font-size="28">BATO!</text>
    <circle cx="22" cy="100" r="3"/>
    <circle cx="178" cy="100" r="3"/>
  </g>
</svg>`;
}
