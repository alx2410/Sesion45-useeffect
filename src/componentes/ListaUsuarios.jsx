import { useState, useEffect } from "react";

export function ListaUsuarios() {
  const [nombre, setNombre] = useState("");
  const [usuarios, setUsuarios] = useState([]);

  // Al cargar el componente, leemos los datos de localStorage
  useEffect(() => {
    const data = localStorage.getItem("usuarios");
    if (data) {
      setUsuarios(JSON.parse(data));
    }
  }, []);

  // Guardar usuarios en localStorage cada vez que cambie la lista
  useEffect(() => {
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
  }, [usuarios]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (nombre.trim() === "") return;

    setUsuarios([...usuarios, nombre.trim()]);
    setNombre(""); // limpiar input
  };

  return (
    <div style={{ textAlign: "center", marginTop: "2rem" }}>
      <h1>Lista de Usuarios</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          placeholder="Escribe un nombre"
        />
        <button type="submit">Añadir</button>
      </form>

      <ul style={{ listStyle: "none", padding: 0, marginTop: "1rem" }}>
        {usuarios.map((user, index) => (
          <li key={index}>{user}</li>
        ))}
      </ul>
    </div>
  );
}
