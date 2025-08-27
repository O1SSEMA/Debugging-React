# 🐛 Application React - Exercice de Débogage

Une application React éducative conçue pour apprendre le débogage avec React Developer Tools.

## 🎯 Objectif

Cette application contient **17 problèmes intentionnels** que vous devez identifier et corriger en utilisant React Developer Tools. C'est un excellent moyen d'apprendre les techniques de débogage React !

## 🚀 Installation Rapide

1. **Clonez ou téléchargez le projet**
2. **Installez les dépendances**
   ```bash
   npm install
   ```
3. **Installez React Developer Tools**
   - [Chrome Extension](https://chrome.google.com/webstore/detail/react-developer-tools/fmkadmapgofadopljbjfkapdkoienihi)
   - [Firefox Extension](https://addons.mozilla.org/en-US/firefox/addon/react-devtools/)
   - Ou en standalone: `npm install -g react-devtools`

4. **Démarrez l'application**
   ```bash
   npm start
   ```
   
   L'application sera disponible sur `http://localhost:3000`

## 📚 Composants de l'Application

### 👤 **UserProfile**
- Gestion du profil utilisateur
- Problèmes: mutations d'état, props manquantes, useEffect incorrect

### 📋 **TodoList** 
- Liste de tâches interactive
- Problèmes: mutations directes, keys incorrectes, IDs non sécurisés

### 🔢 **Counter**
- Compteur avec auto-incrément
- Problèmes: boucles infinies, calculs non optimisés

### 🛍️ **ProductList**
- Catalogue de produits avec panier
- Problèmes: état de chargement, mutations, optimisations manquantes

## 🔍 Types de Problèmes Inclus

- ❌ **Mutations directes d'état**
- ❌ **Props manquantes ou incorrectes**
- ❌ **useEffect avec dépendances manquantes**
- ❌ **Boucles infinies de re-rendu**
- ❌ **Keys React incorrectes**
- ❌ **Calculs non optimisés**
- ❌ **Gestion d'erreurs manquante**
- ❌ **Fuites mémoire potentielles**

## 🛠️ Comment Déboguer

1. **Ouvrez React Developer Tools** dans votre navigateur (F12 → onglet Components/Profiler)

2. **Inspectez l'arbre des composants** - Vérifiez les props et l'état de chaque composant

3. **Utilisez le Profiler** - Enregistrez des sessions pour identifier les re-rendus excessifs

4. **Surveillez la console** - Recherchez les erreurs et warnings

5. **Testez l'interactivité** - Cliquez sur les boutons et observez le comportement

6. **Consultez le guide détaillé** - Voir `DEBUGGING_GUIDE.md` pour les solutions

## 📋 Checklist de Débogage

- [ ] Aucune erreur dans la console
- [ ] Les états se mettent à jour correctement
- [ ] Pas de re-rendus excessifs
- [ ] Toutes les fonctionnalités marchent comme attendu
- [ ] Performance optimale

## 📖 Documentation

- **`DEBUGGING_GUIDE.md`** - Guide détaillé avec tous les problèmes et solutions
- **`src/`** - Code source avec commentaires sur les problèmes

## 🎓 Ressources d'Apprentissage

- [React Developer Tools Official Guide](https://react.dev/learn/react-developer-tools)
- [React Debugging Best Practices](https://react.dev/learn)
- [React Hooks Documentation](https://react.dev/reference/react)

---

**Bon débogage ! 🐛➡️✨**
