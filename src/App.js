import React, { useEffect, useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [clientes, setClientes] = useState([]);
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [editId, setEditId] = useState(null);
  const [editNombre, setEditNombre] = useState('');
  const [editEmail, setEditEmail] = useState('');

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/clientes')
      .then(res => setClientes(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post('http://127.0.0.1:8000/api/clientes', { nombre, email })
      .then(res => {
        setClientes([...clientes, res.data]);
        setNombre('');
        setEmail('');
      })
      .catch(err => console.error(err));
  };

  const handleEdit = (cliente) => {
    setEditId(cliente.id);
    setEditNombre(cliente.nombre);
    setEditEmail(cliente.email);
  };

  const handleUpdate = (id) => {
    axios.put(`http://127.0.0.1:8000/api/clientes/${id}`, { nombre: editNombre, email: editEmail })
      .then(res => {
        setClientes(clientes.map(c => c.id === id ? res.data : c));
        setEditId(null);
      })
      .catch(err => console.error(err));
  };

  const handleDelete = (id) => {
    axios.delete(`http://127.0.0.1:8000/api/clientes/${id}`)
      .then(() => setClientes(clientes.filter(c => c.id !== id)))
      .catch(err => console.error(err));
  };

  return (
    <div className="container mt-5 bg-dark text-light p-4 rounded">
      <h1 className="text-center mb-4">Lista de Clientes</h1>

      {/* Formulario de creación */}
      <form onSubmit={handleSubmit} className="p-4 bg-secondary rounded shadow-sm">
        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <input
            type="email"
            className="form-control"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <button type="submit" className="btn btn-primary w-100">Agregar Cliente</button>
      </form>

      {/* Lista con edición inline */}
      <ul className="list-group mt-4">
        {clientes.map(cliente => (
          <li key={cliente.id} className="list-group-item bg-dark text-light d-flex justify-content-between align-items-center border-info">
            {editId === cliente.id ? (
              <div className="w-100">
                <input
                  type="text"
                  className="form-control mb-2"
                  value={editNombre}
                  onChange={(e) => setEditNombre(e.target.value)}
                />
                <input
                  type="email"
                  className="form-control mb-2"
                  value={editEmail}
                  onChange={(e) => setEditEmail(e.target.value)}
                />
                <button className="btn btn-success btn-sm me-2" onClick={() => handleUpdate(cliente.id)}>Guardar</button>
                <button className="btn btn-secondary btn-sm" onClick={() => setEditId(null)}>Cancelar</button>
              </div>
            ) : (
              <>
                <span>{cliente.nombre} - {cliente.email}</span>
                <div>
                  <button className="btn btn-warning btn-sm me-2" onClick={() => handleEdit(cliente)}>Editar</button>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(cliente.id)}>Eliminar</button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
