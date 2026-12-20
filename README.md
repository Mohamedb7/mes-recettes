# Mes recettes PDF

Application web (sans serveur, optimisée iPhone) pour consulter, rechercher, mettre en favoris, envoyer et télécharger vos PDF de cuisine, stockés dans le dossier **« pdf Cuisine »** du Google Drive de la personne connectée (créé automatiquement s'il n'existe pas).

Fichiers : `index.html`, `manifest.json`, `icon-180.png`, `icon-512.png`. Tout est statique.

## 1. Créer l'identifiant Google (5 min, une seule fois)

Le connecteur Google Drive de Claude ne sert qu'à moi pour travailler. Une application web a besoin de son propre identifiant OAuth :

1. https://console.cloud.google.com → créer un projet (ex. « Recettes »).
2. **API et services → Bibliothèque** → activer **Google Drive API**.
3. **Écran de consentement OAuth** → type *Externe* → renseigner le nom de l'appli et votre e-mail. Ajouter la portée `.../auth/drive`. Laisser en mode **Test** et ajouter dans *Utilisateurs de test* les comptes Google autorisés (jusqu'à 100). Pour ouvrir à n'importe qui, il faudra la validation Google (portée « restreinte »).
4. **Identifiants → Créer des identifiants → ID client OAuth → Application Web**.
   - *Origines JavaScript autorisées* : l'adresse où l'appli sera hébergée (ex. `https://votrenom.github.io`), et `http://localhost:8080` pour tester.
5. Copier l'ID client (`xxxx.apps.googleusercontent.com`). Au premier lancement l'appli le demande, ou collez-le dans `GOOGLE_CLIENT_ID` en haut du script de `index.html`.

## 2. Héberger (HTTPS obligatoire)

Déposez les 4 fichiers sur GitHub Pages, Netlify, Cloudflare Pages, etc. Test local : `python3 -m http.server 8080` puis http://localhost:8080.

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
