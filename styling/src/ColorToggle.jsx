import React, {useState} from 'react';
const ColorToggle = () => {
  const [isRed, setIsRed] = useState(true);
  const divStyle = {
    width: '300px',
    height: '150px',
    margin: '20px auto',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    fontSize: '20px',
    fontWeight: 'bold',
    borderRadius: '10px',
    transition: 'background-color 0.3s ease', 
    backgroundColor: isRed ? 'red' : 'blue'   
  };
  return(
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Conditional Styling</h1>
      <div style={divStyle}>
        The color is {isRed ? 'Red' : 'Blue'}
      </div>
      <button 
        onClick={() => setIsRed(!isRed)}
        style={{
          padding: '10px 25px',
          fontSize: '16px',
          cursor: 'pointer',
          borderRadius: '5px',
          border: '1px solid #333'
        }}
      >
        Change Color
      </button>
    </div>
  );
};
export default ColorToggle;