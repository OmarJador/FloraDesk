
# FloraDesk — Gestion de Pépinière et Météo Agricole

## 1. Présentation du projet

FloraDesk est une application web Front-End responsive développée en JavaScript Vanilla, destinée à faciliter la gestion quotidienne d'une pépinière.

L'application permet de gérer un inventaire de plantes, de suivre les quantités disponibles, de consulter des indicateurs clés et d'obtenir les conditions météorologiques d'une ville grâce à l'API publique Open-Meteo.

L'objectif est de proposer une interface intuitive et dynamique permettant de centraliser les informations relatives aux plantes et d'adapter leur entretien aux conditions climatiques.

## 2. Fonctionnalités principales

### 2.1 Tableau de bord et indicateurs clés

- Affichage du nombre total de références de plantes.
- Calcul de la quantité totale des plantes en stock.
- Calcul de la valeur financière totale de l'inventaire en DH.
- Mise à jour dynamique des indicateurs après chaque opération sur l'inventaire.

### 2.2 Gestion de l'inventaire (CRUD)

- Chargement initial des plantes depuis un fichier JSON local (`plants.json`).
- Affichage des plantes sous forme de cartes.
- Ajout de nouvelles plantes.
- Modification des informations d'une plante existante.
- Suppression d'une plante avec confirmation préalable.
- Affichage automatique d'un indicateur « Stock critique » lorsque la quantité est inférieure ou égale à 5.
- Mise à jour dynamique de l'interface sans rechargement de la page.

**Gestion des données :** Les données sont manipulées en mémoire pendant l'utilisation de l'application. Les modifications ne sont pas conservées après le rechargement de la page.

### 2.3 Consultation météorologique

- Recherche ou sélection d'une ville.
- Récupération des données météorologiques via l'API Open-Meteo.
- Affichage de la température actuelle.
- Affichage de la vitesse du vent et des informations relatives aux précipitations.
- Génération de conseils d'entretien adaptés aux conditions météorologiques :
  - Risque de pluie : réduire l'arrosage extérieur.
  - Forte chaleur : surveiller l'hydratation.
- Gestion des états de chargement et des erreurs lors des requêtes API.

### 2.4 Recherche, filtrage et tri

- Recherche dynamique de plantes par nom.
- Filtrage des plantes par catégorie.
- Tri des résultats selon plusieurs critères :
  - Nom (A-Z / Z-A).
  - Prix croissant ou décroissant.
  - Quantité en stock.
- Affichage d'un message adapté lorsqu'aucun résultat ne correspond aux critères de recherche.

### 2.5 Interface responsive

- Interface adaptée aux ordinateurs, tablettes et smartphones.
- Mise en page flexible grâce aux technologies CSS modernes.
- Organisation claire des différentes sections de l'application.
- Expérience utilisateur adaptée aux différentes tailles d'écran.

## 3. Technologies utilisées

| Technologie | Utilisation |
|---|---|
| HTML5 | Structure sémantique de l'application |
| BOOTSTRAP 6 | Mise en page, styles et responsive design |
| JavaScript Vanilla (ES6+) | Logique métier et interactions dynamiques |
| Fetch API | Récupération des données externes |
| Open-Meteo API | Consultation des données météorologiques |
| JSON | Source initiale des données de l'inventaire |
| Git | Gestion des versions |
| GitHub | Hébergement du code source |

## 4. API utilisées

### Open-Meteo Weather API

Utilisée pour récupérer les données météorologiques d'une ville à partir de ses coordonnées géographiques.

Documentation : https://open-meteo.com/en/docs

### Open-Meteo Geocoding API

Utilisée pour convertir le nom d'une ville en coordonnées géographiques (latitude et longitude), nécessaires à la récupération des données météorologiques.

Documentation : https://open-meteo.com/en/docs/geocoding-api

Les deux API sont publiques et ne nécessitent aucune clé API.

## 5. Structure du projet

```text
FloraDesk/
│
├── .gitignore
├── README.md
├── WMO.json
├── image_placeholder.jpg
├── index.html
├── meteo.js
├── plants.json
├── script.js
└── screenshots/
    ├── dashboard.png
    ├── inventory.png
    └── weather.png
```
## 6. Installation et lancement

### Prérequis

- Un navigateur web moderne.
- Visual Studio Coder.
- L'extension Live Server (requis).

### Procédure d'installation

1. Cloner le dépôt GitHub :

```bash
git clone https://github.com/OmarJador/FloraDesk.git
```

2. Accéder au répertoire du projet :

```bash
cd FloraDesk
```

3. Ouvrir le dossier dans Visual Studio Code.

4. Lancer le fichier `index.html` avec Live Server.

L'utilisation d'un serveur local est recommandée afin de permettre le chargement du fichier JSON et l'exécution des requêtes vers les API externes.

## 7. Captures d'écran

### Tableau de bord

![Tableau de bord](screenshots/dashboard.png)

### Gestion de l'inventaire

![Gestion de l'inventaire](screenshots/inventory.png)

### Consultation météorologique

![Widget météo](screenshots/weather.png)

## 8. Limites et fonctionnalités non implémentées

Certaines fonctionnalités prévues dans le cahier des charges n'ont pas été intégrées dans cette version :

- **Persistance des données :** L'utilisation de `localStorage` n'est pas implémentée. Les modifications apportées à l'inventaire sont conservées uniquement en mémoire et sont perdues après actualisation de la page.
- **Validation Regex :** La validation des champs par expressions régulières n'est pas implémentée.
- **Gestion des erreurs :** La gestion complète des `erreurs` liées au chargement des données JSON, aux requêtes météorologiques et aux interactions utilisateur reste à développer.

## 9. Objectifs pédagogiques

Ce projet permet de mettre en pratique les compétences suivantes :

- Structuration d'interfaces web avec HTML5.
- Création d'interfaces responsives avec CSS3/Tailwind/Bootstrap.
- Manipulation du DOM avec JavaScript.
- Gestion des événements et des interactions utilisateur.
- Manipulation des tableaux et des objets JavaScript.
- Implémentation des opérations CRUD.
- Utilisation des méthodes `map()`, `filter()`, `reduce()`, `find()` et `sort()`.
- Consommation d'API externes avec Fetch API et Async/Await.
- Gestion des erreurs avec Try/Catch.
- Utilisation de Git et GitHub pour le versioning.

## 10. Informations sur le projet

**Nom du projet :** FloraDesk

**Type :** Application web Front-End

**Domaine :** Gestion de pépinière et météo agricole

**Technologies principales :** HTML5, Bootstrap 6 et JavaScript

**Promo/Année :** 2026-2027

---

FloraDesk — Application de gestion d'inventaire et de suivi météorologique pour pépinière.
