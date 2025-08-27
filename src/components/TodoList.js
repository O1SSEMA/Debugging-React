import React, { useState } from 'react';

function TodoList({ todos, setTodos }) {
  const [newTodo, setNewTodo] = useState('');

  // PROBLÈME INTENTIONNEL 6: Mauvaise logique pour basculer l'état completed
  const toggleTodo = (id) => {
    setTodos(todos.map(todo => {
      if (todo.id === id) {
        // PROBLÈME: Mutation directe de l'objet todo
        todo.completed = !todo.completed;
        return todo;
      }
      return todo;
    }));
  };

  // PROBLÈME INTENTIONNEL 7: ID généré de manière non sécurisée
  const addTodo = () => {
    if (newTodo.trim()) {
      const newTodoItem = {
        id: Math.random(), // Problème: ID non unique garanti
        text: newTodo,
        completed: false
      };
      setTodos([...todos, newTodoItem]);
      setNewTodo('');
    }
  };

  // PROBLÈME INTENTIONNEL 8: Suppression qui peut causer des problèmes d'index
  const deleteTodo = (id) => {
    const todoIndex = todos.findIndex(todo => todo.id === id);
    if (todoIndex !== -1) {
      const newTodos = [...todos];
      newTodos.splice(todoIndex, 1);
      setTodos(newTodos);
    }
  };

  return (
    <div>
      <div style={{marginBottom: '15px'}}>
        <input 
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Nouvelle tâche..."
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
        />
        <button onClick={addTodo}>Ajouter</button>
      </div>

      <div>
        {todos.map((todo, index) => (
          // PROBLÈME INTENTIONNEL 9: Utilisation de l'index comme key
          <div key={index} style={{
            display: 'flex', 
            alignItems: 'center', 
            marginBottom: '5px',
            textDecoration: todo.completed ? 'line-through' : 'none'
          }}>
            <input 
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
            />
            <span style={{flex: 1, marginLeft: '10px'}}>{todo.text}</span>
            <button onClick={() => deleteTodo(todo.id)} style={{marginLeft: '10px'}}>
              Supprimer
            </button>
          </div>
        ))}
      </div>

      <div style={{marginTop: '15px'}}>
        <p>Total: {todos.length} tâches</p>
        <p>Complétées: {todos.filter(todo => todo.completed).length}</p>
        <p>Restantes: {todos.filter(todo => !todo.completed).length}</p>
      </div>
    </div>
  );
}

export default TodoList;
