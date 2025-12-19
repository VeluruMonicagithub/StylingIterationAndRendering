import React, {useState} from 'react';
const ComponentA = () => <h2 style={{ color: 'green' }}>Status is TRUE</h2>;
const ComponentB = () => <h2 style={{ color: 'red' }}>Status is FALSE</h2>;
const StatusToggle = () =>{
  const [status, setStatus] = useState(false);
  return(
    <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'Arial' }}>
      <h1>Status Toggle</h1>
      <div style={{ margin: '20px' }}>
        {status ? <ComponentA /> : <ComponentB />}
      </div>
      <button 
        onClick={() => setStatus(!status)}
        style={{
          padding: '10px 20px',
          fontSize: '16px',
          cursor: 'pointer',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '5px'
        }}
      >
        Toggle Status
      </button>
    </div>
  );
};
export default StatusToggle;