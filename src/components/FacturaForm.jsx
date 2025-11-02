import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

function FacturaForm({ onVolver }) {
  const [clientes, setClientes] = useState([]);
  const [factura, setFactura] = useState({
    idCliente: "",
    tipoFactura: "",
    fechaEmision: "",
    montoTotal: "",
    saldoPendiente: "",
    numeroCuotas: "",
    frecuenciaPago: "mensual",
    estado: "activa",
  });

  // Cargar clientes desde el backend
  useEffect(() => {
    const cargarClientes = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/clientes");
        setClientes(res.data);
      } catch (error) {
        console.error("Error al cargar clientes:", error);
        toast.error("❌ Error al cargar clientes. Verifica el servidor o la conexión.");
      }
    };
    cargarClientes();
  }, []);

  // Manejar cambios en los inputs
  const handleChange = (e) => {
    setFactura({ ...factura, [e.target.name]: e.target.value });
  };

  // Enviar factura al backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const nuevaFactura = {
        cliente: { idCliente: parseInt(factura.idCliente) },
        tipoFactura: factura.tipoFactura,
        fechaEmision: factura.fechaEmision,
        montoTotal: parseFloat(factura.montoTotal),
        saldoPendiente: parseFloat(factura.saldoPendiente),
        numeroCuotas: parseInt(factura.numeroCuotas),
        frecuenciaPago: factura.frecuenciaPago,
        estado: factura.estado,
      };

      await axios.post("http://localhost:8080/api/facturas", nuevaFactura);
      toast.success("✅ Factura creada exitosamente.");
      onVolver();
    } catch (error) {
      console.error("Error al crear factura:", error);
      toast.error("❌ Error al crear factura. Revisa los datos o el servidor.");
    }
  };

  return (
    <div
      style={{
        backgroundColor: "#0d1117",
        width: "100vw",
        minHeight: "100vh",
        overflowY: "auto",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingTop: "50px",
        paddingBottom: "50px",
      }}
    >
      <div
        className="card shadow-lg p-4"
        style={{
          maxWidth: "550px",
          width: "100%",
          backgroundColor: "#161b22",
          color: "white",
          borderRadius: "12px",
        }}
      >
        <h2 className="text-center fw-bold mb-4">
          Crear <span className="text-primary">Factura</span>
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Cliente</label>
            <select
              name="idCliente"
              className="form-select"
              value={factura.idCliente}
              onChange={handleChange}
              required
            >
              <option value="">Selecciona un cliente</option>
              {clientes.map((cli) => (
                <option key={cli.idCliente} value={cli.idCliente}>
                  {cli.nombre}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">Tipo de factura</label>
            <input
              type="text"
              name="tipoFactura"
              className="form-control"
              placeholder="Ej: Electrónica, Manual"
              value={factura.tipoFactura}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Fecha de emisión</label>
            <input
              type="date"
              name="fechaEmision"
              className="form-control"
              value={factura.fechaEmision}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Monto total</label>
            <input
              type="number"
              name="montoTotal"
              className="form-control"
              placeholder="Ej: 500000"
              value={factura.montoTotal}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Saldo pendiente</label>
            <input
              type="number"
              name="saldoPendiente"
              className="form-control"
              placeholder="Ej: 250000"
              value={factura.saldoPendiente}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Número de cuotas</label>
            <input
              type="number"
              name="numeroCuotas"
              className="form-control"
              placeholder="Ej: 6"
              value={factura.numeroCuotas}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Frecuencia de pago</label>
            <select
              name="frecuenciaPago"
              className="form-select"
              value={factura.frecuenciaPago}
              onChange={handleChange}
            >
              <option value="mensual">Mensual</option>
              <option value="quincenal">Quincenal</option>
              <option value="semanal">Semanal</option>
            </select>
          </div>

          <div className="mb-4">
            <label className="form-label">Estado</label>
            <select
              name="estado"
              className="form-select"
              value={factura.estado}
              onChange={handleChange}
            >
              <option value="activa">Activa</option>
              <option value="pagada">Pagada</option>
              <option value="vencida">Vencida</option>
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
              Guardar Factura
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default FacturaForm;
