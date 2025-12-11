const UserItem = ({ user, deleteUser, selectUser }) => {
  return (
    <div className="user-item">
      <div className="user-info">
        <div className="user-header">
          <h3>{user.name}</h3>
          <span className="user-id">ID: {user.id}</span>
        </div>
        <p className="user-email">📧 {user.email}</p>
        {user.phone && <p className="user-phone">📞 {user.phone}</p>}
      </div>
      
      <div className="user-actions">
        <button 
          className="btn-edit"
          onClick={() => selectUser(user)}
          title="Editar usuario"
        >
          ✏️ Editar
        </button>
        
        <button 
          className="btn-delete"
          onClick={() => deleteUser(user.id)}
          title="Eliminar usuario"
        >
          🗑️ Eliminar
        </button>
      </div>
    </div>
  );
};

export default UserItem;    