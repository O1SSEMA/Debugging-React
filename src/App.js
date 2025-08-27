import React, { useState } from 'react';
import TodoList from './components/TodoList';
import Counter from './components/Counter';
import UserProfile from './components/UserProfile';
import ProductList from './components/ProductList';

function App() {
  const [user, setUser] = useState({
    name: 'Jean Dupont',
    email: 'jean.dupont@email.com',
    age: 25
  });

  // PROBLÈME INTENTIONNEL 1: Mauvaise gestion de l'état
  const [todos, setTodos] = useState([
    { id: 1, text: 'Apprendre React', completed: false },
    { id: 2, text: 'Utiliser React DevTools', completed: false },
    { id: 3, text: 'Déboguer l\'application', completed: false }
  ]);

  // PROBLÈME INTENTIONNEL 2: Fonction qui ne met pas à jour correctement l'état
  const updateUserAge = (newAge) => {
    // Cette fonction ne fonctionne pas correctement
    user.age = newAge; // Mutation directe de l'état (problème !)
    console.log('Nouvel âge:', newAge);
  };

  return (
    <div className="container">
      <div className="header">
        <h1>🐛 Application React - Exercice de Débogage</h1>
        <p>Utilisez React Developer Tools pour identifier et corriger les problèmes !</p>
      </div>

      <div className="component-section">
        <h2>👤 Profil Utilisateur</h2>
        <UserProfile 
          user={user} 
          onUpdateAge={updateUserAge}
          // PROBLÈME INTENTIONNEL 3: Prop manquante
          // onUpdateName={updateUserName} // Cette prop est attendue mais pas fournie
        />
      </div>

      <div className="component-section">
        <h2>📋 Liste de Tâches</h2>
        <TodoList 
          todos={todos} 
          setTodos={setTodos}
        />
      </div>

      <div className="component-section">
        <h2>🔢 Compteur</h2>
        <Counter />
      </div>

      <div className="component-section">
        <h2>🛍️ Produits</h2>
        <ProductList />
      </div>
    </div>
  );
}

export default App;
