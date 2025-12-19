const TodoCard = ({ userId, title, completed }) =>{
  const cardStyle = {
    border: '1px solid #ddd',
    padding: '10px',
    margin: '10px',
    borderRadius: '8px',
    backgroundColor: completed ? '#e6fffa' : '#fff5f5'
  };
  return (
    <div style={cardStyle}>
      <h4>User ID: {userId}</h4>
      <p><strong>Task:</strong> {title}</p>
      <p><strong>Status:</strong> {completed ? '\u2705 Completed' : '\u274C Pending'}</p>
    </div>
  );
};
export default TodoCard;