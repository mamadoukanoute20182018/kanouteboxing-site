# KANOUTE – BOXE THAÏ

Site vitrine React + Vite, responsive, prêt pour GitHub et Cloudflare Pages.

## Démarrer en local

1. Installer Node.js (version LTS).
2. Ouvrir ce dossier dans VS Code.
3. Dans le terminal :

```bash
npm install
npm run dev
```

4. Ouvrir l'adresse locale affichée par Vite (généralement http://localhost:5173).

## Construire le site

```bash
npm run build
```

Le site compilé sera dans `dist/`.

## Publier gratuitement avec GitHub + Cloudflare Pages

1. Créer un dépôt GitHub et y envoyer tout le contenu de ce dossier.
2. Créer un compte Cloudflare gratuit, puis ouvrir **Workers & Pages → Create → Pages → Connect to Git**.
3. Sélectionner le dépôt GitHub.
4. Build command : `npm run build`; Build output directory : `dist`.
5. Déployer. Les prochains `git push` déclencheront automatiquement une nouvelle publication.
6. Dans Pages → Custom domains, ajouter le domaine acheté chez Infomaniak. Pour le domaine racine (ex. kanouteboxing.ch), Cloudflare demandera de configurer ses serveurs DNS/nameservers. Le domaine reste enregistré et payé chez Infomaniak.

**Pourquoi Cloudflare Pages plutôt que Vercel Hobby ?** Vercel réserve son offre Hobby à un usage personnel/non commercial. Comme ce site présente des prestations de coaching, Cloudflare Pages est une option gratuite plus adaptée pour héberger les fichiers statiques. Vérifier les conditions et limites en vigueur avant publication.

## Personnalisation

- Textes, liens WhatsApp et Instagram : `src/main.jsx`.
- Styles : `src/style.css`.
- Photos et logo : `public/images/`.
- Numéro WhatsApp actuellement configuré : +41 78 742 25 32.
- E-mail : info@kanouteboxing.ch.

Les liens WhatsApp ouvrent une conversation avec un message adapté au bouton choisi. Les tarifs sont indiqués comme « sur demande ».

## À vérifier avant publication

- Confirmer l'adresse exacte de la salle (la page indique actuellement « devant l'école de Champs-Fréchet »).
- Confirmer que le palmarès (15 combats, 14 victoires, 5 KO, champion suisse 2020) est formulé comme souhaité.
- Vérifier les droits d'utilisation des photos et, si nécessaire, le consentement des personnes reconnaissables.
- Remplacer/ajuster le logo si une version officielle différente est souhaitée.


Informations actualisées : entraînement au club Singto depuis 2019 ; disponibilité tous les jours sur demande, horaires variables selon les disponibilités.

---

## Nouveautés (version améliorée)

Ajouts par rapport à la version précédente, en gardant la même charte (noir / rouge, Oswald) :

- **Bande de palmarès** rouge sous le hero (15 combats · 14 victoires · 5 KO · champion suisse 2020).
- **Section « Comment ça marche »** (`#methode`) : 3 étapes + encart **première séance découverte**.
- **Section « Avis »** (`#avis`) : 3 cartes témoignages **à compléter** (voir ci-dessous).
- **FAQ** (`#faq`) : 6 questions fréquentes en accordéon (ouverture au clic, sans plug-in).
- **Référencement & partage** : balises SEO, aperçu social (WhatsApp / Facebook / Insta), favicon,
  et **fiche entreprise Google** (données structurées `SportsActivityLocation`) dans `index.html`.
- **Accessibilité** : navigation au clavier visible, menu avec `aria-expanded`, et respect de la
  préférence système « réduire les animations ».

## À personnaliser avant publication (important)

1. **Les avis** (section « Avis ») : dans `src/main.jsx`, remplace les 3 textes
   « Espace à compléter… » par de **vrais témoignages** d'élèves (reçus par message ou sur Instagram),
   avec le prénom réel. Ne pas inventer de faux avis.
2. **Le domaine** : dans `index.html`, remplace `https://kanouteboxing.ch/` par ton vrai domaine
   (balises `canonical`, `og:url`, `og:image`, `twitter:image` et la fiche Google). L'image d'aperçu
   utilise `hero-combat.jpg`.
3. (Optionnel) Vérifie l'adresse et les coordonnées GPS dans la fiche Google (`index.html`).
