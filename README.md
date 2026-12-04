# FloraDesk

FloraDesk est une application web de gestion d’inventaire pour une pépinière. Le projet répond au brief YouCode avec du HTML, Tailwind CSS et du JavaScript natif, sans framework.

## Fonctionnalités présentes

- Chargement des plantes depuis `data.json` et affichage de fiches dans une grille adaptative.
- Ajout, modification et suppression avec confirmation.
- Validation du nom, de la catégorie, de l’exposition, de la quantité, du prix et de l’URL d’image.
- Badge « Stock critique » lorsque le stock est inférieur ou égal à 5.
- Indicateurs du nombre de références en stock, des unités et de la valeur totale en DH.
- Recherche par nom commun, filtre par catégorie et tri par nom, prix ou quantité.
- Recherche météo par ville avec Open-Meteo : conditions actuelles et conseil d’arrosage.
- Sauvegarde de l’inventaire dans `localStorage` sous la clé `plants`.

## Lancer l’application

Le navigateur doit servir le dossier en HTTP pour pouvoir charger `data.json` avec `fetch`. Depuis la racine du projet, lancez un serveur statique, par exemple :

```bash
python -m http.server 8000
```

Ouvrez ensuite [http://localhost:8000](http://localhost:8000). Le style Tailwind et le service météo nécessitent une connexion Internet. Aucune installation npm n’est nécessaire.

## Organisation des fichiers

| Fichier | Rôle |
| --- | --- |
| `index.html` | Structure et interface de l’application |
| `main.js` | Événements, rendu et liaison des fonctionnalités |
| `plant.js` | Chargement, filtrage, tri, indicateurs et stockage de l’inventaire |
| `data.json` | Données initiales des plantes |
| `js/Validation.js` | Règles de validation des champs |
| `js/WeatherService.js` | Géocodage et météo Open-Meteo, descriptions et conseils |
| `js/LocalSrorageService.js` | Ancien helper de ville météo, non branché au parcours actuel |

## Fonctionnement des données

Au premier lancement, l’application lit `data.json`, puis enregistre les plantes dans le stockage local du navigateur. Les ajouts, modifications et suppressions mettent à jour cette copie locale. Pour repartir des données du fichier, effacez la clé `plants` dans le stockage local du navigateur puis rechargez la page.

La météo utilise l’API de géocodage Open-Meteo pour trouver une ville, puis l’API Forecast pour récupérer la température, le vent, les précipitations et le code météo. Aucun compte ni clé API n’est configuré dans ce projet. La ville météo n’est pas encore mémorisée après rechargement.

## État et finitions à prévoir

Le code couvre les fonctions principales demandées. Avant la soutenance, il reste à vérifier l’interface dans plusieurs tailles d’écran et à compléter les finitions relevées dans le code :

- étendre la recherche au nom scientifique ;
- ajouter un état vide explicite pour un inventaire sans résultat ;
- vérifier les états de chargement et d’erreur du chargement de l’inventaire ;
- mémoriser la dernière ville météo ;
- relire l’accessibilité, les libellés et la langue de la page.

Le dépôt ne contient pas encore de configuration de déploiement ni de preuve de suivi Agile. Le fonctionnement en navigateur n’a pas été vérifié pour cette livraison documentaire.

## Sources météo

- [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api)
- [Open-Meteo Forecast API](https://open-meteo.com/en/docs)
