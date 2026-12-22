# Mes recettes PDF

Application web (sans serveur, optimisée iPhone) pour consulter, rechercher, mettre en favoris, envoyer et télécharger vos PDF de cuisine, stockés dans le dossier **« pdf Cuisine »** du Google Drive de la personne connectée (créé automatiquement s'il n'existe pas).

Fichiers : `index.html`, `manifest.json`, `icon-180.png`, `icon-512.png`. Tout est statique.

## 1. Créer l'identifiant Google (une seule fois, par le propriétaire)

Les utilisateurs ne voient qu'un bouton « Se connecter avec Google ». Seul le propriétaire fait cette étape, ~5 min :

1. Aller sur https://console.cloud.google.com → créer un projet (ex. « Recettes »).
2. Menu **API et services → Bibliothèque** → chercher **Google Drive API** → *Activer*.
3. **API et services → Écran de consentement OAuth** (ou « Google Auth Platform ») → type **Externe** → nom de l'appli « Mes recettes », e-mail de contact. Dans *Accès aux données*, ajouter la portée `https://www.googleapis.com/auth/drive`. Dans *Utilisateurs de test*, ajouter les adresses Gmail autorisées (jusqu'à 100).
4. **Identifiants → Créer des identifiants → ID client OAuth → Application Web**. Dans **Origines JavaScript autorisées**, ajouter exactement `https://mohamedb7.github.io` (pas de `/mes-recettes`, pas de `/` final). Dans **URI de redirection autorisés**, ajouter exactement `https://mohamedb7.github.io/mes-recettes/` (avec le `/` final).
5. Copier l'ID client (`xxxx.apps.googleusercontent.com`) et l'envoyer au développeur, ou le coller dans `index.html` à la ligne `const GOOGLE_CLIENT_ID = '';`, puis commit.

L'ID client n'est pas secret : il peut rester dans le code public.

Remarque : tant que l'écran de consentement est en mode « Test », seuls les utilisateurs de test peuvent se connecter (et Google affiche « application non validée » → *Paramètres avancés → Continuer*). Ouvrir à tout le monde exige la validation Google de la portée `drive`.

## 2. Héberger (HTTPS obligatoire)

Hébergé sur GitHub Pages : https://mohamedb7.github.io/mes-recettes/ (déploiement automatique à chaque commit sur `main`). Test local : `python3 -m http.server 8080` puis http://localhost:8080.

## 3. Sur iPhone

Ouvrir l'adresse dans Safari → Partager → **Sur l'écran d'accueil**. Les téléchargements passent par la feuille de partage (« Enregistrer dans Fichiers »).

## Fonctions

- Connexion Google, dossier « pdf Cuisine » trouvé ou créé.
- Liste en vignettes, tri A→Z / récents.
- Recherche multi-mots (tous les mots doivent correspondre) sur le nom, et dans le contenu des PDF via la recherche Drive (badge « contenu »).
- Favoris = étoile Drive (synchronisée avec Drive).
- Lecteur PDF intégré (pdf.js), zoom, retour par geste iOS.
- Envoi de plusieurs fichiers (tous types), téléchargement/partage, corbeille Drive.

## Notes

- Portée `drive` choisie pour voir aussi les fichiers déposés à la main dans le dossier. Avec `drive.file`, seuls les fichiers créés par l'appli seraient visibles.
- La session Google dure ~1 h ; le renouvellement est silencieux, sinon un bouton de reconnexion apparaît.
- La recherche dans le contenu dépend de l'indexation de Drive (les PDF scannés sans texte ne seront pas trouvés par contenu).
- Non testé avec un vrai compte Google (je n'ai pas d'identifiant OAuth) : la syntaxe est vérifiée, le parcours de connexion reste à essayer.

## Alertes de dates

À l'ouverture, une alerte (fermable) s'affiche si Noël (25/12) ou un anniversaire (Mon Mari 3/03, Youssef 30/05, Mehdi 31/10, Simo 19/07) est dans 15 jours ou moins, avec des emojis qui tombent en tournant (désactivé si « réduire les animations » est actif). Une fois par jour et par date (`localStorage`, clé `alertesDatesVues`). Les dates sont dans le tableau `DATES` en bas de `index.html`.

## Statistiques d'usage (admin)

En mode admin (5 touches sur le logo en moins de 15 s), une icône graphique apparaît dans l'en-tête et ouvre un tableau par mois et au total : connexions, fichiers ouverts / ajoutés, vidéos ouvertes / ajoutées. Les compteurs sont stockés dans le `localStorage` de l'appareil (clé `usage`) : chaque appareil a ses propres chiffres. Rien n'est affiché hors mode admin.
