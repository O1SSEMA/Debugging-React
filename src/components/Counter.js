import React, { useState, useEffect } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  const [autoIncrement, setAutoIncrement] = useState(false);

  // PROBLÈME INTENTIONNEL 10: useEffect qui cause une boucle infinie
  useEffect(() => {
    if (autoIncrement) {
      const timer = setInterval(() => {
        setCount(count + 1); // PROBLÈME: Capture de la valeur stale de count
      }, 1000);
      
      // Nettoyage correct du timer
      return () => clearInterval(timer);
    }
  }, [autoIncrement, count]); // count dans les dépendances cause la boucle

  // PROBLÈME INTENTIONNEL 11: Fonction qui ne respecte pas l'immutabilité
  const reset = () => {
    // Cette fonction semble correcte mais pourrait avoir des effets de bord
    setCount(0);
    setAutoIncrement(false);
  };

  // PROBLÈME INTENTIONNEL 12: Calcul dérivé qui pourrait être optimisé
  const getCountStatus = () => {
    // Recalculé à chaque rendu même si count n'a pas changé
    if (count < 0) return { message: 'Négatif', color: 'red' };
    if (count === 0) return { message: 'Zéro', color: 'gray' };
    if (count < 10) return { message: 'Petit nombre', color: 'blue' };
    if (count < 50) return { message: 'Nombre moyen', color: 'orange' };
    return { message: 'Grand nombre', color: 'green' };
  };

  const status = getCountStatus();

  return (
    <div>
      <h3>Compteur Interactif</h3>
      <div style={{fontSize: '24px', margin: '20px 0'}}>
        Valeur: <span style={{color: status.color, fontWeight: 'bold'}}>{count}</span>
      </div>
      <div style={{color: status.color, marginBottom: '15px'}}>
        Statut: {status.message}
      </div>
      
      <div>
        <button onClick={() => setCount(count - 1)}>-1</button>
        <button onClick={() => setCount(count + 1)}>+1</button>
        <button onClick={() => setCount(count + 5)}>+5</button>
        <button onClick={() => setCount(count - 5)}>-5</button>
        <button onClick={reset}>Reset</button>
      </div>
      
      <div style={{marginTop: '15px'}}>
        <label>
          <input 
            type="checkbox"
            checked={autoIncrement}
            onChange={(e) => setAutoIncrement(e.target.checked)}
          />
          Auto-incrément (chaque seconde)
        </label>
      </div>
      
      {autoIncrement && (
        <div className="error" style={{marginTop: '10px'}}>
          ⚠️ Mode auto-incrément activé - Vérifiez la console pour les performances !
        </div>
      )}
    </div>
  );
}

export default Counter;
