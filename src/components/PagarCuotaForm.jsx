import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

function PagarCuotaForm({ onVolver }) {
  const [cuotas, setCuotas] = useState([]);
  const [pago, setPago] = useState({
    idCuota: "",
    monto: "",
    metodoPago: "efectivo",
  });

  // Cargar cuotas pendientes
  useEffect(() => {
    const cargarCuotas = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/cuotas");
        // Filtrar solo cuotas pendientes
        const pendientes = res.data.filter((c) => c.estado === "pendiente");
        setCuotas(pendientes);
      } catch (error) {
        console.error("Error al cargar cuotas:", error);
        toast.error("❌ Error al cargar cuotas. Verifica el servidor o la conexión.");
      }
    };
    cargarCuotas();
  }, []);

  // Cambiar valores del formulario
  const handleChange = (e) => {
    setPago({ ...pago, [e.target.name]: e.target.value });
  };

  // Enviar pago al backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!pago.idCuota || !pago.monto) {
        toast.warn("⚠️ Por favor completa todos los campos antes de continuar.");
        return;
      }

      const response = await axios.post(
        `http://localhost:8080/pagos/pagar/${pago.idCuota}`,
        null,
        {
          params: {
            monto: parseFloat(pago.monto),
            metodoPago: pago.metodoPago,
          },
        }
      );

      // Mostrar mensaje del backend o uno genérico
      toast.success(response.data.mensaje || "✅ Pago registrado correctamente");
      onVolver();
    } catch (error) {
      console.error("Error al registrar pago:", error);

      if (error.response) {
        // Si el backend devolvió un mensaje de error
        const msg = error.response.data.mensaje || "❌ Error al registrar el pago.";
        toast.error(msg);
      } else {
        toast.error("🚫 No se pudo conectar con el servidor.");
      }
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
          Registrar <span className="text-primary">Pago</span>
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Selecciona la cuota</label>
            <select
              name="idCuota"
              className="form-select"
              value={pago.idCuota}
              onChange={handleChange}
              required
            >
              <option value="">Selecciona una cuota pendiente</option>
              {cuotas.map((c) => (
  <option key={c.idCuota} value={c.idCuota}>
    Cliente: {c.factura?.cliente?.nombre || "Sin nombre"} — 
    Factura #{c.factura?.idFactura} — 
    Cuota {c.numeroCuota} — 
    ${c.montoCuota}
  </option>
))}

            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">Monto a pagar</label>
            <input
              type="number"
              name="monto"
              className="form-control"
              placeholder="Ej: 50000"
              value={pago.monto}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-4">
            <label className="form-label">Método de pago</label>
            <select
              name="metodoPago"
              className="form-select"
              value={pago.metodoPago}
              onChange={handleChange}
            >
              <option value="efectivo">Efectivo</option>
              <option value="transferencia">Transferencia</option>
              <option value="tarjeta">Tarjeta</option>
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
            <button type="submit" className="btn btn-success px-4">
              Registrar Pago
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default PagarCuotaForm;
