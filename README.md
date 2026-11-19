# Portfolio d'Elvire Ngollo

Site personnel multi-pages (accueil, projets, blog, CV, à propos), prêt à être publié gratuitement sur **GitHub Pages**. Aucune installation n'est nécessaire : tout se fait depuis le site de GitHub.

---

## 1. Mettre le site en ligne (15 minutes)

1. **Connectez-vous** au compte GitHub qui hébergera le site et notez votre pseudo (par exemple `elvire-ngollo`).
2. **Créez un dépôt** : bouton « New repository ».
   - Nom du dépôt : `VOTRE-PSEUDO.github.io` (exactement, en minuscules). Le site sera alors à l'adresse `https://VOTRE-PSEUDO.github.io`.
   - Visibilité : **Public** (obligatoire pour GitHub Pages sur un compte gratuit).
   - Ne cochez rien d'autre, puis cliquez sur « Create repository ».
3. **Déposez les fichiers** : sur la page du dépôt vide, cliquez sur « uploading an existing file ». Ouvrez le dossier décompressé, sélectionnez **tout son contenu** (pas le dossier lui-même) et glissez-le dans la page. Les sous-dossiers sont conservés. Cliquez sur « Commit changes ».
   - Le dossier `_site` n'est pas à envoyer s'il existe : GitHub fabrique le site lui-même.
4. **Activez GitHub Pages** : onglet « Settings », puis « Pages ». Dans « Build and deployment », choisissez *Source : Deploy from a branch*, *Branch : main* et le dossier */ (root)*, puis « Save ».
5. **Modifiez l'adresse** dans `_config.yml` (voir plus bas) : remplacez `VOTRE-PSEUDO` par votre pseudo.
6. Attendez 1 à 2 minutes : l'adresse du site s'affiche en haut de la page « Pages ». L'onglet « Actions » montre l'avancement de chaque mise à jour.

> Si vous préférez un dépôt avec un autre nom (par exemple `portfolio`), le site sera à l'adresse `https://VOTRE-PSEUDO.github.io/portfolio`. Dans ce cas, mettez `baseurl: "/portfolio"` dans `_config.yml`.

**Pour modifier un fichier ensuite** : ouvrez-le sur GitHub, cliquez sur l'icône crayon, modifiez, puis « Commit changes ». Le site se met à jour tout seul en 1 à 2 minutes.

---

## 2. À compléter avant de partager le lien

Tout texte entre `[crochets]` s'affiche **surligné en jaune** sur le site : c'est voulu, pour que rien ne vous échappe. Remplacez-le par vos vraies informations, ou reformulez la phrase sans chiffre. Il ne doit plus rester de jaune.

- [ ] `_config.yml` : `url` (votre pseudo), lien LinkedIn, e-mail.
- [ ] `_data/cv.yml` : vos chiffres, la date de fin d'alternance, le score TOEIC quand vous l'aurez.
- [ ] `_projets/simulateur-onboarding-jira.md` et `_projets/assistant-carriere-ia.md` : liens vers vos applications, période, résultats et retours.
- [ ] `assets/` : déposez votre CV en PDF sous le nom `CV_Elvire_Ngollo.pdf`. Le bouton « Télécharger le PDF » apparaît alors automatiquement sur la page CV.
- [ ] Votre photo est déjà en place (`assets/images/elvire.jpg`, et `elvire-carre.jpg` pour les petits avatars). Pour la changer, remplacez ces deux fichiers en gardant les mêmes noms.
- [ ] Relisez les deux articles de `_posts/` et adaptez-les à votre voix : ils sont publiés sous votre nom.

---

## 3. Où modifier quoi

| Je veux changer… | Fichier |
| --- | --- |
| Mon nom, mon e-mail, LinkedIn, le bandeau « Disponible » | `_config.yml` |
| Le contenu du CV | `_data/cv.yml` |
| Les quatre étapes de ma méthode (accueil et À propos) | `_data/methode.yml` |
| Le grand titre et le texte d'accueil | `index.html` |
| Le texte de la page À propos | `a-propos/index.html` |
| Les couleurs | `assets/css/main.css`, tout en haut : `--accent` (mauve), `--marker` (rose), `--paper` (fond) |
| Les polices | `_includes/head.html` (lien Google Fonts) et `--display` / `--sans` en haut de `main.css` |

Une fois en poste, mettez `open_to_work: false` dans `_config.yml` pour retirer le bandeau « Disponible ».

---

## 4. Publier un article

1. Ouvrez le dossier `modeles/` et copiez le contenu de `nouvel-article.md`.
2. Dans le dossier `_posts/`, créez un fichier (« Add file », puis « Create new file ») nommé `AAAA-MM-JJ-titre-court.md`, par exemple `2026-12-03-bpmn-en-5-minutes.md`.
3. Collez le modèle, remplissez le titre et la description, écrivez votre texte, puis « Commit changes ».
4. Choisissez l'illustration de l'article avec la ligne `illustration:` : `lisible`, `amoa`, `ia` ou `idee`. Elle s'affiche en tête de l'article et en vignette dans la liste.

L'article apparaît sur le blog, sur l'accueil (les trois plus récents) et dans le flux RSS. Un article daté dans le futur ne s'affiche qu'à partir de cette date.

## 5. Ajouter un projet

Même principe avec `modeles/nouveau-projet.md`, à copier dans le dossier `_projets/`. Le champ `ordre` décide de la position : le projet `ordre: 1` est mis en avant sur l'accueil. Le champ `themes` alimente les filtres de la page Projets. Pour afficher une vraie capture d'écran au lieu de l'illustration, ajoutez `image: /assets/images/ma-capture.png`.

---

## 6. Prévisualiser sur votre ordinateur (facultatif)

Inutile pour publier. Si vous voulez voir vos changements avant de les envoyer : installez Ruby, puis dans le dossier du site lancez `bundle install` et `bundle exec jekyll serve`, et ouvrez `http://localhost:4000`.

---

## Bon à savoir

- Le site est construit avec **Jekyll**, le moteur intégré à GitHub Pages : pas de serveur, pas d'abonnement, pas de base de données.
- Aucun numéro de téléphone n'est affiché : un site public est lu par des robots qui collectent les coordonnées. Votre e-mail l'est, comme sur votre CV.
- Les illustrations sont dessinées en code (SVG) : elles prennent automatiquement les couleurs du site, en clair comme en sombre.
- Le site s'affiche en clair ou en sombre selon les réglages du visiteur, avec un bouton pour basculer. Il est adapté au mobile et la page CV s'imprime proprement.
