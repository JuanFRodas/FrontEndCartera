import { useEffect, useState } from "react";
import axios from "axios";

function CarteraResumen({ onVolver }) {
  const [cuotas, setCuotas] = useState([]);

  useEffect(() => {
    const cargarCuotas = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/cuotas");
        setCuotas(res.data);
      } catch (error) {
        console.error("Error al cargar cuotas:", error);
        alert("Error al cargar las cuotas");
      }
    };
    cargarCuotas();
  }, []);

  return (
    <div
      style={{
        backgroundColor: "#0d1117",
        color: "white",
        width: "100vw",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        paddingTop: "50px",
        paddingBottom: "50px",
      }}
    >
      <div
        className="card shadow-lg p-4"
        style={{ maxWidth: "1000px", width: "100%", backgroundColor: "#161b22", borderRadius: "12px" }}
      >
        <h2 className="text-center fw-bold mb-4">
          Resumen de <span className="text-primary">Cartera</span>
        </h2>

        <div style={{ overflowX: "auto" }}>
          <table className="table table-dark table-striped">
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Factura</th>
                <th>Nº Cuota</th>
                <th>Fecha de Cobro</th>
                <th>Monto Cuota</th>
                <th>Estado</th>
                <th>Fecha de Venta</th>
              </tr>
            </thead>
            <tbody>
              {cuotas.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center text-secondary">
                    No hay cuotas registradas
                  </td>
                </tr>
              ) : (
                cuotas.map((c) => (
                  <tr key={c.idCuota}>
                    <td>{c.factura?.cliente?.nombre || "—"}</td>
                    <td>{c.factura?.idFactura || "—"}</td>
                    <td>{c.numeroCuota}</td>
                    <td>{c.fechaCobro}</td>
                    <td>${c.montoCuota.toLocaleString()}</td>
                    <td>
                      <span
                        className={`badge ${
                          c.estado === "pagada"
                            ? "bg-success"
                            : c.estado === "vencida"
                            ? "bg-danger"
                            : "bg-warning text-dark"
                        }`}
                      >
                        {c.estado}
                      </span>
                    </td>
                    <td>{c.factura?.fechaEmision || "—"}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="d-flex justify-content-center mt-4">
          <button className="btn btn-secondary px-4 py-2 fw-bold" onClick={onVolver}>
            Volver
          </button>
        </div>
      </div>
    </div>
  );
}

export default CarteraResumen;
