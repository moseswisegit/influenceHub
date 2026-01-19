# InfluenceHub - Visualiseur de Maquettes

## 📋 Description

Ce site web permet de visualiser toutes les maquettes HTML du projet InfluenceHub, de les filtrer par profil (Administrateur, PME, Influenceur), et d'analyser les fonctionnalités manquantes pour chaque profil.

## 🚀 Utilisation

### Ouvrir le site

1. Ouvrez le fichier `index.html` dans votre navigateur web
2. Le site affichera automatiquement toutes les maquettes disponibles

### Fonctionnalités

#### 1. **Filtrage par Profil**
   - Cliquez sur les boutons de filtre en haut de la page pour afficher uniquement les maquettes d'un profil spécifique :
     - **Toutes** : Affiche toutes les maquettes
     - **Administrateur** : Maquettes pour le profil administrateur
     - **PME** : Maquettes pour les entreprises
     - **Influenceur** : Maquettes pour les influenceurs

#### 2. **Recherche**
   - Utilisez la barre de recherche pour trouver une maquette par son nom ou sa catégorie

#### 3. **Visualisation des Maquettes**
   - Cliquez sur une carte de maquette pour l'ouvrir en plein écran dans une modal
   - Fermez la modal en cliquant sur le bouton X ou en cliquant en dehors de la modal

#### 4. **Analyse des Fonctionnalités**
   - Faites défiler jusqu'à la section "Analyse des Fonctionnalités Manquantes"
   - Consultez ce qui manque pour chaque profil :
     - ⚠️ Fonctionnalités manquantes
     - ✓ Fonctionnalités présentes
   - Consultez les recommandations générales pour les priorités de développement

#### 5. **Cahier des Charges**
   - Cliquez sur le bouton "Cahier des Charges" dans le header pour télécharger le document

## 📁 Structure des Fichiers

```
PME app/
├── index.html              # Page principale du visualiseur
├── app.js                  # Logique JavaScript (filtrage, recherche, modal)
├── maquettes-data.js       # Données de toutes les maquettes avec catégorisation
├── README.md               # Ce fichier
└── stitch_bienvenue_sur_influencehub/  # Dossier contenant toutes les maquettes HTML
    └── [dossiers de maquettes]/
        └── code.html
```

## 🎯 Profils Disponibles

### 👤 Administrateur
**Statut** : ⚠️ Fonctionnalités limitées
- Rôle mentionné dans la gestion d'équipe PME
- **Manque** : Tableau de bord, gestion des utilisateurs, modération, etc.

### 🏢 PME
**Statut** : ✅ Bien couvert
- Tableau de bord
- Création de campagnes
- Gestion des candidatures
- Analytics et performance
- Gestion d'équipe

### ⭐ Influenceur
**Statut** : ✅ Bien couvert
- Tableau de bord
- Exploration de campagnes
- Revenus et paiements
- Analytics et performance
- Profil public

## 📊 Statistiques

- **Total de maquettes** : 61
- **Maquettes PME** : ~20
- **Maquettes Influenceur** : ~15
- **Maquettes Communes** : ~25
- **Maquettes Administrateur** : 0 (à créer)

## 🔧 Personnalisation

Pour ajouter ou modifier des maquettes, éditez le fichier `maquettes-data.js` :

```javascript
{
    id: 1,
    name: "Nom de la Maquette",
    path: "chemin/vers/code.html",
    profiles: ["pme", "influenceur"], // ou ["admin"], ["commun"]
    category: "Catégorie"
}
```

## 📝 Notes

- Les maquettes sont chargées depuis le dossier `stitch_bienvenue_sur_influencehub/`
- Le cahier des charges doit être présent dans le même dossier que `index.html`
- Le site utilise Tailwind CSS via CDN (nécessite une connexion internet)

## 🐛 Problèmes Connus

- Si une maquette ne s'affiche pas, vérifiez que le chemin dans `maquettes-data.js` est correct
- Certains navigateurs peuvent bloquer les iframes locales - utilisez un serveur local si nécessaire

## 💡 Suggestions d'Amélioration

1. Ajouter un système de favoris pour marquer les maquettes importantes
2. Ajouter des captures d'écran en miniature pour chaque maquette
3. Créer un mode comparaison pour voir plusieurs maquettes côte à côte
4. Ajouter des statistiques détaillées par catégorie
