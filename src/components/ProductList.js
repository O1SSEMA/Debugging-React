import React, { useState, useEffect } from 'react';

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Simulation de données produits
  const mockProducts = [
    { id: 1, name: 'Ordinateur portable', price: 999, category: 'electronics' },
    { id: 2, name: 'Smartphone', price: 599, category: 'electronics' },
    { id: 3, name: 'Livre React', price: 39, category: 'books' },
    { id: 4, name: 'Chaise de bureau', price: 199, category: 'furniture' },
    { id: 5, name: 'Clavier mécanique', price: 129, category: 'electronics' },
    { id: 6, name: 'Guide JavaScript', price: 45, category: 'books' }
  ];

  // PROBLÈME INTENTIONNEL 13: useEffect qui ne gère pas correctement l'état de chargement
  useEffect(() => {
    // Simulation d'un appel API
    setTimeout(() => {
      setProducts(mockProducts);
      // PROBLÈME: Oubli de setLoading(false) dans certains cas
      if (mockProducts.length > 0) {
        setLoading(false);
      }
      // Si mockProducts est vide, loading reste à true indéfiniment
    }, 2000);
  }, []);

  // PROBLÈME INTENTIONNEL 14: Filtrage qui ne gère pas tous les cas
  const filteredProducts = products.filter(product => {
    if (selectedCategory === 'all') return true;
    // PROBLÈME: Pas de vérification si product.category existe
    return product.category === selectedCategory;
  });

  // PROBLÈME INTENTIONNEL 15: Fonction qui modifie directement l'état
  const addToCart = (productId) => {
    const product = products.find(p => p.id === productId);
    if (product) {
      // PROBLÈME: Mutation directe
      product.inCart = true;
      product.cartQuantity = (product.cartQuantity || 0) + 1;
      
      // Force le re-rendu de manière incorrecte
      setProducts([...products]);
      
      console.log('Produit ajouté au panier:', product.name);
    }
  };

  // PROBLÈME INTENTIONNEL 16: Calcul du total qui pourrait être optimisé
  const calculateTotal = () => {
    // Recalculé à chaque rendu
    return products
      .filter(p => p.inCart)
      .reduce((total, p) => total + (p.price * (p.cartQuantity || 0)), 0);
  };

  if (loading) {
    return (
      <div>
        <p>Chargement des produits...</p>
        {/* PROBLÈME INTENTIONNEL 17: Pas d'indicateur de progrès ou de timeout */}
      </div>
    );
  }

  return (
    <div>
      <h3>Catalogue de Produits</h3>
      
      <div style={{marginBottom: '15px'}}>
        <label>Filtrer par catégorie: </label>
        <select 
          value={selectedCategory} 
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="all">Toutes</option>
          <option value="electronics">Électronique</option>
          <option value="books">Livres</option>
          <option value="furniture">Mobilier</option>
        </select>
      </div>

      <div>
        {filteredProducts.map(product => (
          <div key={product.id} style={{
            border: '1px solid #ddd',
            padding: '10px',
            margin: '5px 0',
            borderRadius: '4px',
            backgroundColor: product.inCart ? '#e8f5e8' : 'white'
          }}>
            <h4>{product.name}</h4>
            <p>Prix: {product.price}€</p>
            <p>Catégorie: {product.category}</p>
            {product.inCart && (
              <p className="success">✅ Dans le panier (Quantité: {product.cartQuantity})</p>
            )}
            <button 
              onClick={() => addToCart(product.id)}
              style={{
                backgroundColor: product.inCart ? '#4caf50' : '#1976d2'
              }}
            >
              {product.inCart ? 'Ajouter encore' : 'Ajouter au panier'}
            </button>
          </div>
        ))}
      </div>

      <div style={{marginTop: '20px', padding: '15px', backgroundColor: '#f0f0f0', borderRadius: '4px'}}>
        <h4>Panier</h4>
        <p>Total: {calculateTotal()}€</p>
        <p>Articles dans le panier: {products.filter(p => p.inCart).length}</p>
      </div>
    </div>
  );
}

export default ProductList;
