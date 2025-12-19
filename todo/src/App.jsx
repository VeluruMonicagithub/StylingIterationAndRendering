import React, { useState } from 'react';
import TodoList from './TodoList';
function App() {
  const [showTodos, setShowTodos] = useState(true);
  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <h1>React Lifecycle & Fetch Lab</h1>
      <button 
        onClick={() => setShowTodos(!showTodos)}
        style={{
          padding: '10px 20px',
          fontSize: '16px',
          backgroundColor: showTodos ? '#ff4d4d' : '#4caf50',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer'
        }}
      >
        {showTodos ? 'Unmount Todos' : 'Mount Todos'}
      </button>
      <hr style={{ margin: '30px 0' }} />
      {showTodos ? <TodoList /> : <h2>TodoList component is unmounted.</h2>}
    </div>
  );
}

export default App;