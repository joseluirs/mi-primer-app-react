import UserItem from './UserItem';

const UserList = ({ users, deleteUser, selectUser }) => {
  if (users.length === 0) {
    return (
      <div className="empty-list">
        <p>📭 No hay usuarios registrados</p>
        <p className="hint">Agrega tu primer usuario usando el formulario</p>
      </div>
    );
  }

  return (
    <div className="user-list">
      {users.map(user => (
        <UserItem 
          key={user.id}
          user={user}
          deleteUser={deleteUser}
          selectUser={selectUser}
        />
      ))}
    </div>
  );
};

export default UserList;