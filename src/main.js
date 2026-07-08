import './style.css';
import { stampSvg } from './stamp.js';
import { siteConfig } from './site.config.js';

// Pečat u hero sekciji (ista SVG komponenta je i favicon)
document.querySelector('#pecat').innerHTML = stampSvg({ size: 160 });

// Kontakt kutije se pune iz src/site.config.js
const kontaktMreza = document.querySelector('#kontakt-mreza');
kontaktMreza.innerHTML = siteConfig.kontakt
  .map((kutija) => {
    const vrednost = kutija.url
      ? `<a href="${kutija.url}">${kutija.value}</a>`
      : kutija.value;
    const napomena = kutija.note
      ? `<p class="kontakt-napomena rukom">${kutija.note}</p>`
      : '';
    return `
      <div class="kontakt-kutija">
        <h3>${kutija.label}</h3>
        <p class="kontakt-vrednost">${vrednost}</p>
        ${napomena}
      </div>`;
  })
  .join('');

// Dugme "Pogledaj meni" - gladak skrol do menija, uz poštovanje
// prefers-reduced-motion podešavanja
document.querySelector('#dugme-meni').addEventListener('click', () => {
  const bezAnimacije = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelector('#meni').scrollIntoView({
    behavior: bezAnimacije ? 'auto' : 'smooth',
    block: 'start',
  });
});
