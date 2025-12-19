import React, { useState, useEffect } from 'react';
import TodoCard from './TodoCard.jsx';
const TodoList = () => {
  const [todos, setTodos] = useState([]);
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/todos')
      .then((response) => response.json())
      .then((data) => {
        setTodos(data.slice(0, 15));
      });
    return () => {
      alert("cleanup worked");
    };
  }, []);

  return (
    <div>
      <h3>Todo Items</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)' }}>
        {todos.map((todo) => (
          <TodoCard 
            key={todo.id} 
            userId={todo.userId} 
            title={todo.title} 
            completed={todo.completed} 
          />
        ))}
      </div>
    </div>
  );
};
export default TodoList;