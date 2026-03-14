# BookShelf 📚

Une application web élégante et responsive pour parcourir, consulter et commenter des livres sur le développement web et la programmation.

## 🎯 Fonctionnalités

- **Catalogue de livres** : Affichage en grille responsive de tous les livres disponibles
- **Page de détail** : Consultation complète des informations d'un livre (titre, auteur, description, couverture, note)
- **Système d'avis** : Lecture et ajout d'avis/commentaires sur les livres
- **Sélection d'étoiles** : Interface intuitive pour noter les livres
- **Chargement asynchrone** : Utilisation de Fetch API pour charger les données JSON
- **Design moderne** : Typographie Playfair Display et DM Sans, palette de couleurs cohérente
- **Responsive Design** : Adaptation automatique sur mobile, tablette et desktop

## 🛠️ Technologies

- **Frontend** : HTML5, CSS3 (Flexbox, Grid), JavaScript (ES6+)
- **Framework CSS** : Bootstrap 5
- **Polices** : Google Fonts (Playfair Display, DM Sans)
- **Architecture** : Client-side rendering avec fetch API

## 📂 Structure du Projet

```
tp2/
├── index.html              # Page d'accueil - Catalogue de livres
├── book.html               # Page de détail d'un livre
├── css/
│   └── style.css          # Styles personnalisés
├── js/
│   ├── app.js             # Logique de chargement et affichage des livres
│   └── book.js            # Logique de détail et gestion des avis
├── data/
│   ├── books.json         # Données des 15 livres
│   └── reviews.json       # Données des avis/commentaires
└── README.md              # Documentation
```

## 🚀 Installation & Utilisation

### Prérequis
- Navigateur web moderne (Chrome, Firefox, Safari, Edge)
- Serveur web local (optionnel, pour éviter les problèmes CORS)

### Installation locale

1. **Cloner le repository** (ou télécharger les fichiers)
```bash
git clone https://github.com/votre-username/bookshelf.git
cd bookshelf
```

2. **Lancer un serveur local** (Python)
```bash
# Python 3.x
python -m http.server 8000

# Python 2.x
python -m SimpleHTTPServer 8000
```

3. **Ou utiliser Live Server (VS Code)**
   - Installer l'extension "Live Server"
   - Clic droit sur `index.html` → "Open with Live Server"

4. **Ouvrir dans le navigateur**
   - Accéder à `http://localhost:8000`

## 📖 Guide d'utilisation

### Page d'accueil (index.html)
- Parcourez les 15 livres disponibles dans une grille responsive
- Chaque carte affiche : couverture, titre, auteur, note moyenne
- Cliquez sur "Voir Details" pour consulter les informations complètes

### Page de détail (book.html)
- Consultez la **couverture** du livre en haute qualité
- Lisez le **titre, auteur, genre et description**
- Voyez la **note moyenne** et le **nombre d'avis**
- Consultez tous les **avis des lecteurs**
- **Ajoutez votre avis** :
  1. Entrez votre nom
  2. Sélectionnez une note (1-5 étoiles)
  3. Écrivez votre commentaire
  4. Cliquez "Envoyer l'avis"

*Note: Les avis sont stockés en mémoire (navigateur) et disparaîtront après rechargement.*

## 📚 Données

### Livres disponibles (data/books.json)
- JavaScript Guide
- CSS Mastery
- HTML5 & Web Design
- Learning Bootstrap
- React pour les Pros
- Python Data Science
- You Don't Know JS Yet
- Refactoring UI
- Node.js Design Patterns
- SVG Essentials
- Inclusive Components
- Programming TypeScript
- Seven Databases in Seven Weeks
- Testing JavaScript Applications
- The Pragmatic Programmer

### Format des avis
```json
{
  "bookId": 1,
  "user": "Ali",
  "rating": 5,
  "comment": "Excellent livre pour comprendre JavaScript..."
}
```

## 🎨 Palette de couleurs

| Couleur | Hex | Utilisation |
|---------|-----|-------------|
| Primaire | #1a1a2e | Headers, texte principal |
| Accent | #e8a045 | Boutons, accents visuels |
| Surface | #ffffff | Fond des cartes |
| Surface Alt | #f7f4ef | Fond alternatif |
| Texte Muet | #6b7280 | Texte secondaire |

## ⚙️ Configuration

### Modifier la liste des livres
Éditez `data/books.json` pour ajouter/modifier des livres :
```json
{
  "id": 16,
  "title": "Mon Nouveau Livre",
  "author": "Auteur",
  "image": "url-de-la-couverture",
  "description": "Description du livre...",
  "rating": 4.5,
  "genre": "Programmation"
}
```

### Personnaliser les styles
Modifiez `css/style.css` pour adapter les couleurs, polices et dimensions.

## 🔧 Développement

### Ajouter une nouvelle fonctionnalité
1. Créez une branche : `git checkout -b feature/ma-feature`
2. Committez vos changements : `git commit -m 'Ajout de ma-feature'`
3. Poussez les changements : `git push origin feature/ma-feature`
4. Ouvrez une Pull Request

### Fichiers à modifier selon le besoin

| Fichier | Objectif |
|---------|----------|
| `index.html` | Ajouter sections, modifier structure |
| `book.html` | Ajouter champs, modifier layout |
| `js/app.js` | Modifier logique de chargement des livres |
| `js/book.js` | Modifier gestion des avis, formulaires |
| `css/style.css` | Adapter design et responsive |
| `data/books.json` | Mettre à jour la base de livres |
| `data/reviews.json` | Manière alternative pour avis statiques |

## 🐛 Limitations connues

- Les avis sont stockés en mémoire (disparaissent après F5)
- Pas de système d'authentification
- Pas de backend/base de données
- Images chargées depuis Open Library API (peuvent être lentes)

## 🚀 Améliorations futures

- [ ] Intégration avec une API réelle (Google Books, Open Library)
- [ ] Backend Node.js/Express pour persister les avis
- [ ] Base de données (MongoDB, PostgreSQL)
- [ ] Authentification utilisateur
- [ ] Système de favoris/wishlist
- [ ] Recherche et filtrage avancé
- [ ] Pagination
- [ ] Mode sombre

## 📝 Licence

Ce projet est open source et disponible sous la licences MIT.

## 👤 Auteur

Développé par **El MOURABIT MOUAD**  
FST Settat · LST GI · Maroc

## 📞 Support

Pour toute question ou problème, ouvrez une **Issue** sur GitHub.

---

**Dernière mise à jour** : 14 Mars 2026  
**Version** : 1.0.0
