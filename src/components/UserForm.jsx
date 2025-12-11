import { useState, useEffect } from 'react';

const UserForm = ({ addUser, updateUser, userEdit, cancelEdit }) => {
  const [user, setUser] = useState({
    name: '',
    email: '',
    phone: ''
  });

  const [errors, setErrors] = useState({});

  // Cuando seleccionan un usuario para editar
  useEffect(() => {
    if (userEdit) {
      setUser(userEdit);
    } else {
      setUser({ name: '', email: '', phone: '' });
    }
    setErrors({});
  }, [userEdit]);

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
    // Limpiar error del campo al escribir
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: ''
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!user.name.trim()) {
      newErrors.name = 'El nombre es requerido';
    }
    
    if (!user.email.trim()) {
      newErrors.email = 'El email es requerido';
    } else if (!/\S+@\S+\.\S+/.test(user.email)) {
      newErrors.email = 'Email inválido';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    if (userEdit) {
      updateUser(user);
    } else {
      addUser(user);
    }

    // Resetear formulario
    setUser({ name: '', email: '', phone: '' });
    setErrors({});
  };

  return (
    <form className="user-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="name">Nombre completo:</label>
        <input
          type="text"
          id="name"
          name="name"
          placeholder="Ej: Juan Pérez"
          value={user.name}
          onChange={handleChange}
          className={errors.name ? 'error' : ''}
        />
        {errors.name && <span className="error-message">{errors.name}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="email">Email:</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="Ej: usuario@email.com"
          value={user.email}
          onChange={handleChange}
          className={errors.email ? 'error' : ''}
        />
        {errors.email && <span className="error-message">{errors.email}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="phone">Teléfono (opcional):</label>
        <input
          type="text"
          id="phone"
          name="phone"
          placeholder="Ej: 555-1234"
          value={user.phone}
          onChange={handleChange}
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-submit">
          {userEdit ? '💾 Actualizar Usuario' : '➕ Agregar Usuario'}
        </button>

        {userEdit && (
          <button 
            type="button"
            className="btn-cancel"
            onClick={cancelEdit}
          >
            ❌ Cancelar
          </button>
        )}
      </div>
    </form>
  );
};

export default UserForm;