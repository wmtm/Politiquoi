# "The informed citizen's toolkit": approved; phase 1 built (23 December 2026)

Built in phase 1: menu, homepage, profile template with timelines, people pages, comparator, commitment tracker, figures, a first « Avant de voter » page. Not built: party inclusion rule (still eight), photos and logos, supporters-and-critics research, controversies, 22 of the 25 topics.

## Proposed sitemap

- `/` homepage: who's who and news, Avant de voter, debates, one comparison, one hidden consequence, five figures, basics, dates, one game
- **Comprendre** `/comprendre/`: left and right, institutions, voting systems, values behind choices, great decisions, dictionary
- **L'actu** `/actu/`: current developments, background explainers
- **Les partis** `/partis/`: parties, groups, alliances, movements, independents
  - `/partis/<id>/` profile; `/personnes/<id>/` public figure
  - `/assemblee/` hemicycle; `/comparer/` programme comparator
- **Les débats** `/debats/<id>/`: big questions, iceberg, simulations
- **Avant de voter** `/voter/<election>/`: election, issues, candidates, compare, consequences, private notebook
- Secondary: games, calendar, figures `/chiffres/`, search, saved items, sources, method, corrections

Recommendation: replace the five intentions with these five subjects. "Je m'informe", "Je me questionne" and "Je découvre" overlap, and parties are hidden under "Je compare". "Je joue" moves to secondary navigation. Old addresses redirect.

## Who is included

Today: the main party of each of the eight largest Assemblée groups. It leaves out parties behind smaller groups (GDR, UDR, LIOT) and candidates' parties with no large group, such as Place publique, whose candidate the PS supports.

Proposed: a full profile for any party that (a) has a group in the Assemblée or Senate, or a French delegation in the European Parliament, or (b) has a candidate on the Conseil constitutionnel's official list. Until that list exists, declared candidacies are listed separately and labelled. To be checked against Senate and European Parliament data before adoption.

## Keep and reuse

Content schemas and build rules, sources panel, eight short profiles, comparator, hemicycle, debates and iceberg, lesson, dictionary, calendar, games, notebook (`mon-dossier`, already local only).

## New data models

Election, candidate, party (identity fields), person, alliance, programme (dated version), proposal (financing, legal route, timetable), commitment status, vote, historical reform, controversy (procedural status, response), indicator (series, period, limits), content revision. Old programme versions are never overwritten.

## Phases

1. Homepage and navigation; profile and person templates; timelines; comparator; Dit / Proposé / Voté / Fait.
2. Avant de voter, election facts, candidates, issues, notebook, financing analysis, reforms library.
3. Figures explorer, more debates, comparisons, simulations, automated retrieval.

The templates are quick to build. The research is the long part: 25 topics for 8 parties is 200 positions, about 40 of which exist today.

## Editorial risks to settle

- The public site is unreviewed and updates on every push. The brief says not to publish unverified political content.
- Positioning labels and most profile facts rely on one news outlet.
- Controversies and allegations about real people need a named human editor and legal advice before anything is written.
- Uneven documentation between parties can look like bias: show coverage per party.
- Logos and portraits need usage rights.
- Election-period rules (silence period, polls, campaign financing, privacy) need a lawyer.

## Accessibility and maintenance

Keyboard and screen reader audit not yet done. Weekly: news, dates, figures. Monthly: leadership and seats. On each new programme: new dated version. Verification dates change only when a source is reread.
