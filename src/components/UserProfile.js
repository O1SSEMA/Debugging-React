import React, { useState, useEffect } from 'react';

function UserProfile({ user, onUpdateAge, onUpdateName }) {
  const [localAge, setLocalAge] = useState(user.age);
  const [localName, setLocalName] = useState(user.name);

  // PROBLÈME INTENTIONNEL 4: useEffect avec dépendances manquantes
  useEffect(() => {
    console.log('UserProfile rendu avec utilisateur:', user.name);
    // Cette effet devrait avoir user dans les dépendances
  }, []); // Dépendances manquantes !

  const handleAgeSubmit = () => {
    if (onUpdateAge) {
      onUpdateAge(localAge);
    }
  };

  const handleNameSubmit = () => {
    // PROBLÈME INTENTIONNEL 5: Tentative d'appeler une fonction qui pourrait être undefined
    onUpdateName(localName); // Cette fonction n'est pas fournie dans App.js
  };

  return (
    <div>
      <h3>Informations utilisateur</h3>
      <p><strong>Nom:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Âge:</strong> {user.age}</p>
      
      <div style={{marginTop: '15px'}}>
        <div>
          <label>Modifier l'âge: </label>
          <input 
            type="number" 
            value={localAge} 
            onChange={(e) => setLocalAge(parseInt(e.target.value))}
          />
          <button onClick={handleAgeSubmit}>Mettre à jour l'âge</button>
        </div>
        
        <div style={{marginTop: '10px'}}>
          <label>Modifier le nom: </label>
          <input 
            type="text" 
            value={localName} 
            onChange={(e) => setLocalName(e.target.value)}
          />
          <button onClick={handleNameSubmit}>Mettre à jour le nom</button>
        </div>
      </div>
    </div>
  );
}

export default UserProfile;
