import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

function ClienteForm({ onVolver }) {
  const [cliente, setCliente] = useState({
    nombre: "",
    correo: "",
    telefono: "",
    estado: "activo",
  });

  // Actualizar campos del formulario
  const handleChange = (e) => {
    setCliente({ ...cliente, [e.target.name]: e.target.value });
  };

  // Enviar cliente al backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8080/api/clientes", cliente);
      toast.success("✅ Cliente creado exitosamente.");
      onVolver();
    } catch (error) {
      console.error("Error al crear cliente:", error);
      toast.error("❌ Error al crear cliente. Verifica la conexión o los datos.");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        backgroundColor: "#0d1117",
        height: "100vh",
        width: "100vw",
        position: "fixed",
        top: 0,
        left: 0,
      }}
    >
      <div
        className="card shadow-lg p-4"
        style={{
          maxWidth: "500px",
          width: "100%",
          backgroundColor: "#161b22",
          color: "white",
          borderRadius: "12px",
        }}
      >
        <h2 className="text-center fw-bold mb-4">
          Crear <span className="text-primary">Cliente</span>
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Nombre</label>
            <input
              type="text"
              name="nombre"
              className="form-control"
              placeholder="Ej: Juan Pérez"
              value={cliente.nombre}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Correo</label>
            <input
              type="email"
              name="correo"
              className="form-control"
              placeholder="ejemplo@correo.com"
              value={cliente.correo}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Teléfono</label>
            <input
              type="text"
              name="telefono"
              className="form-control"
              placeholder="Ej: 3001234567"
              value={cliente.telefono}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-4">
            <label className="form-label">Estado</label>
            <select
              name="estado"
              className="form-select"
              value={cliente.estado}
              onChange={handleChange}
            >
              <option value="activo">Activo</option>
              <option value="inactivo">Inactivo</option>
            </select>
          </div>

          <div className="d-flex justify-content-between">
            <button
              type="button"
              className="btn btn-secondary px-4"
              onClick={onVolver}
            >
              Volver
            </button>
            <button type="submit" className="btn btn-primary px-4">
              Guardar Cliente
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ClienteForm;
