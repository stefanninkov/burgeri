# Burgeri Bato!

Landing stranica za Burgeri Bato! - domaći burgeri iz prikolice.
Statična stranica: Vite + vanilla HTML/CSS/JS, bez frameworka.

## Pokretanje lokalno

```bash
npm install
npm run dev
```

Sajt se otvara na adresi koju Vite ispiše (obično `http://localhost:5173/burgeri/`).

Provera produkcijskog builda:

```bash
npm run build
npm run preview
```

## Gde se šta menja

- **Kontakt podaci** (lokacija, radno vreme, telefon, Instagram):
  `src/site.config.js` - sve je na jednom mestu, sa uputstvom u komentaru.
- **Tekstovi i meni**: `index.html`
- **Boje i izgled**: `src/style.css` (paleta je na vrhu fajla)
- **Pečat logo**: `src/stamp.js` (i kopija u `public/favicon.svg`)
- **Fotografije burgera**: u `index.html` su ostavljeni komentari
  `<!-- OVDE: fotografija ... -->` na mestima gde slike treba da idu.
  Dodaj ih sa `loading="lazy"` da stranica ostane brza.

## Deploy na GitHub Pages, korak po korak

Deploy je automatizovan preko GitHub Actions (`.github/workflows/deploy.yml`).
Radi se samo jednom podešavanje, posle toga svaki push na `main` sam objavi sajt.

1. **Uključi GitHub Pages u repozitorijumu** (radi se samo prvi put):
   - Otvori repozitorijum na GitHub-u: `https://github.com/stefanninkov/burgeri`
   - Idi na **Settings** (zupčanik gore desno)
   - U levom meniju klikni **Pages**
   - Pod **Build and deployment > Source** izaberi **GitHub Actions**
     (ne "Deploy from a branch")

2. **Pušni kod na `main` granu**:
   - Ako radiš preko pull request-a: napravi PR ka `main` i klikni **Merge**
   - Ako radiš direktno: `git push origin main`

3. **Sačekaj da se deploy završi**:
   - Otvori karticu **Actions** u repozitorijumu
   - Videćeš workflow "Deploy na GitHub Pages" kako radi (zeleni krug = gotovo,
     obično traje 1-2 minuta)

4. **Otvori sajt**:
   - Adresa je `https://stefanninkov.github.io/burgeri/`
   - Link piše i u Settings > Pages kad je deploy gotov

Od tada: svaka izmena koju pušneš na `main` se automatski objavi za par minuta.
Ništa drugo ne treba da radiš.

### Ako nešto ne radi

- **404 na sajtu**: proveri da je u Settings > Pages izabrano "GitHub Actions"
  kao Source i da je workflow u kartici Actions prošao (zeleno).
- **Sajt se vidi ali bez stilova**: proveri da u `vite.config.js` stoji
  `base: '/burgeri/'` - mora da se poklapa sa imenom repozitorijuma.
- **Workflow pao**: otvori Actions, klikni na crveni run i pogledaj log.
