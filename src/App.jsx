// App.jsx - VERSIÓN CORREGIDA CON localStorage
import { useState, useEffect } from 'react';
import './App.css';
import UserForm from './components/UserForm';
import UserList from './components/UserList';

function App() {
  const [users, setUsers] = useState([]);
  const [userEdit, setUserEdit] = useState(null);

  // Cargar usuarios desde localStorage al inicio
  useEffect(() => {
    const savedUsers = localStorage.getItem('crud-users');
    if (savedUsers) {
      setUsers(JSON.parse(savedUsers));
    } else {
      // Solo si no hay datos guardados, usar datos iniciales
      const initialUsers = [
        { id: 1, name: 'Juan Pérez', email: 'juan@example.com', phone: '555-1234' },
        { id: 2, name: 'María García', email: 'maria@example.com', phone: '555-5678' },
        { id: 3, name: 'Carlos López', email: 'carlos@example.com', phone: '555-9012' },
      ];
      setUsers(initialUsers);
    }
  }, []);

  // Guardar en localStorage cada vez que users cambie
  useEffect(() => {
    localStorage.setItem('crud-users', JSON.stringify(users));
  }, [users]);

  // CREATE - Agregar usuario
  const addUser = (user) => {
    const newUser = {
      ...user,
      id: Date.now(),
    };
    setUsers([...users, newUser]);
  };

  // UPDATE - Actualizar usuario
  const updateUser = (updatedUser) => {
    setUsers(users.map(user => 
      user.id === updatedUser.id ? updatedUser : user
    ));
    setUserEdit(null);
  };

  // DELETE - Eliminar usuario
  const deleteUser = (id) => {
    if (window.confirm('¿Estás seguro de eliminar este usuario?')) {
      setUsers(users.filter(user => user.id !== id));
    }
  };

  // SELECT - Seleccionar para editar
  const selectUser = (user) => {
    setUserEdit(user);
  };

  // CANCELAR edición
  const cancelEdit = () => {
    setUserEdit(null);
  };

  // LIMPIAR localStorage y estado
  const clearAll = () => {
    if (window.confirm('¿Borrar todos los usuarios? Esto no se puede deshacer.')) {
      setUsers([]);
      localStorage.removeItem('crud-users');
    }
  };

  return (
    <div className="app">
      <h1>📋 CRUD de Usuarios con React</h1>
      <p className="subtitle">Create, Read, Update, Delete - Datos persisten en localStorage</p>
      
      <div className="container">
        <div className="form-section">
          <h2>{userEdit ? '✏️ Editar Usuario' : '➕ Agregar Usuario'}</h2>
          <UserForm 
            addUser={addUser}
            updateUser={updateUser}
            userEdit={userEdit}
            cancelEdit={cancelEdit}
          />
        </div>

        <div className="list-section">
          <div className="list-header">
            <h2>👥 Lista de Usuarios ({users.length})</h2>
            {users.length > 0 && (
              <button 
                className="btn-clear"
                onClick={clearAll}
              >
                🗑️ Limpiar todo
              </button>
            )}
          </div>
          
          <UserList 
            users={users}
            deleteUser={deleteUser}
            selectUser={selectUser}
          />
        </div>
      </div>
    </div>
  );
}

export default App;