# PolitiQuoi ?

La politique, sans le mal de tête. A static, French-language site that explains politics with facts, attributed perspectives and sources.

## Run it

```bash
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run valider` | Checks the content against the editorial rules |
| `npm test` | Tests the rules, the search and the dot layouts |
| `npm run check` | TypeScript and Astro checks |
| `npm run build` | Validates, then builds the prototype into `dist/` |
| `npm run build:public` | Same, but refuses anything not reviewed by a human |
| `npm run apercu` | Builds a copy in `apercu/` with relative links |

Stack: Astro, TypeScript, YAML, Zod. No database, no paid service, no tracker, no cookie. Set `SITE_URL` and `BASE_PATH` for the final host.

## Edit content without coding

Everything political lives in `content/`, one YAML file per kind of thing. Pages never contain party positions.

1. Add the document to `sources.yaml`. Set `lecture: original` only if you opened the document and found the information in it. Leave `publie_le: null` if the date is unknown.
2. Edit the claim (`themes/`, `actu.yaml`, `dico.yaml`) and cite the source `id`.
3. When a position changes, move the old one to its `historique` list instead of deleting it.
4. Add a line to `corrections.yaml`.
5. Open a pull request. The check runs automatically and names the file and field to fix.

To publish, a second person fills in `relecteur: { nom: …, date: … }` and sets `statut: publie`.

## Rules the code enforces

- Every claim cites a known source.
- Every party has exactly one entry per question, even when nothing was found.
- The eight parties are those of the eight largest Assemblée groups. If group sizes change the ranking, the build fails.
- Seats add up to 577, and energy figures add up to their totals.
- `publie` requires a named reviewer, and every cited source must have been read in the original.
- New content (lesson, SMIC debate, profiles, calendar, déclics, true/false) follows the same rules.
- Text with no source shows « Texte d'exemple » and blocks the public build.
- While a dossier is unreviewed, every page shows a banner and `noindex`.

## Site structure
Five entries (`src/lib/portes.ts`): Je découvre, Je m'informe, Je me questionne, Je compare, Je joue. The site name is in `src/lib/marque.ts`; drawings are in `src/lib/dessins.js`. `docs/experience/` holds the approved prototype and its audit.

## Where things are

```
content/            political content, sources, history, review status
src/lib/schema.ts   shape of the content
src/lib/regles.ts   editorial rules
src/components/     Points (577 dots), Infographie, Quoi (mascot), Src, Type…
src/pages/          one file per page
docs/avant-lancement.md   what must be settled before going public
```
