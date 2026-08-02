# Centre d'Affaires Ulysse — refonte niveau Awwwards

Refonte complète de la landing page **en conservant le thème existant** :
crème `#ebe6dc`, ink `#111111`, bannière `#f5e642`, Archivo Black + Cormorant
Garamond italique. Aucune dépendance ajoutée.

---

## Installation

Le dossier reprend exactement l'arborescence du projet. Sauvegardez, puis
écrasez :

```bash
cp -r ulysse-awwwards/app        ulysse/
cp -r ulysse-awwwards/components ulysse/
cp -r ulysse-awwwards/hooks      ulysse/
cp -r ulysse-awwwards/lib        ulysse/
cp    ulysse-awwwards/tailwind.config.ts ulysse/

cd ulysse && rm -rf .next && npm run dev
```

`package.json`, `next.config.ts`, `tsconfig.json` et `postcss.config.mjs` sont
inchangés (fournis pour référence). Le dossier `files/` de votre archive
contenait d'anciennes copies non utilisées : il peut être supprimé.

---

## Direction retenue

**Le vocabulaire du plan d'architecte.** Un centre d'affaires se raconte en
lots, en surfaces et en références — pas en adjectifs. Trame de plan en fond,
fiches techniques, références de lot réelles (`BP-204`, `CW-01`, `SR-A`), et une
face utilitaire monospace (**IBM Plex Mono**) réservée aux données. Les trois
familles d'origine sont conservées telles quelles.

**Signature du héros :** la bande visuelle s'encastre physiquement entre
« VOTRE » et « *Espace* », comme un plan glissé dans une maquette.

---

## Ce qui change, section par section

| Section | Avant | Après |
|---|---|---|
| Chargement | — | Rideau d'ouverture : compteur 000→100, deux panneaux qui se séparent, scroll verrouillé. Une fois par session. |
| Hero | Carte posée sur photo | Composition éditoriale : titre / bande image parallaxe / contrepoint serif + tableau de repères |
| Manifeste | — | Texte révélé mot à mot au scroll (effet **unique** sur la page) |
| Services | 4 cartes en grille | Fiches empilées en sticky, réf. de lot, copy réécrite |
| Espaces | Carrousel `overflow-x` | **Scroll horizontal épinglé** + fiches techniques + compteur et jauge |
| Atouts | 4 blocs | 6 postes, médaillon photo au survol |
| Chiffres | 3 stats | 4 compteurs XL, jaune en accent unique |
| Contact | Carte centrée | Split éditorial, colonne gauche sticky, lien itinéraire |
| Footer | Liste de liens | Colonnes structurées + wordmark ULYSSE évidé qui se remplit |
| Header | Pas de nav mobile | Hide-on-scroll + menu plein écran mobile |

---

## Corrections d'anomalies présentes dans le code d'origine

1. **`SectionHeading.tsx` et `MagneticButton.tsx` référençaient `text-accent`,
   `text-offwhite`, `bg-offwhite`, `hover:bg-accent`** — ces couleurs n'existaient
   pas dans `tailwind.config.ts`. Les composants ne s'affichaient donc jamais
   correctement. Des alias `accent` / `offwhite` sont désormais définis, et
   `MagneticButton` est réécrit sur les vrais tokens.
2. **Aucune navigation mobile.** Sous `lg`, la nav gauche disparaissait et rien
   ne la remplaçait. Menu plein écran ajouté.
3. **Les modificateurs d'opacité Tailwind (`ink/25`, `cream-light/50`…) ne
   fonctionnaient pas** : les couleurs pointaient vers des variables hexa. Les
   tokens sont passés en canaux RVB avec `<alpha-value>`. Les alias
   `var(--color-ink)` restent valides pour le CSS et le JS.
4. **Le curseur personnalisé n'était câblé nulle part.** `setCursor` n'était
   appelé par aucune section : l'anneau restait en état par défaut. Il est
   maintenant piloté partout (`Visiter`, `Détails`, `Itinéraire`).
5. **`useActiveSection` listait `#apropos`**, jamais atteint en pratique, et
   l'ordre du tableau ne suivait pas l'ordre du DOM — la pilule active se
   trompait de section. Corrigé.
6. **`aria-label` manquant sur le logo**, pas de lien d'évitement clavier, pas
   de `:focus-visible`. Ajoutés.

---

## Qualité de base

- Responsive jusqu'à 360 px ; le scroll épinglé bascule en défilement natif
  sous `md` et au pointeur grossier.
- `prefers-reduced-motion` respecté partout : intro court-circuitée, parallaxes
  neutralisés, marquees arrêtés, curseur système restitué.
- Focus clavier visible, lien « Aller au contenu », `Échap` ferme le menu.
- Métadonnées OpenGraph/Twitter et données structurées `LocalBusiness`
  (adresse, horaires, téléphone) ajoutées dans `app/layout.tsx`.
- `next build` passe sans erreur ni avertissement de types.

---

## Points à personnaliser

- **Les photos sont des placeholders Unsplash.** Les vrais visuels du bâtiment
  changeront tout : c'est le levier le plus rentable qui reste.
- Les données des lots (`SPACES` dans `Espaces.tsx`) sont plausibles mais
  inventées — remplacez-les par les surfaces et disponibilités réelles.
- Le taux d'occupation de 96 % dans `Stats.tsx` est à vérifier avant mise en
  ligne.
- Le formulaire ne fait qu'un `setState`. Il reste à brancher sur une route
  `app/api/contact/route.ts` ou un service tiers.
