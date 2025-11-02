import "bootstrap/dist/css/bootstrap.min.css";

function Home({ onCambiarVista }) {
  return (
    <div
      className="d-flex justify-content-center align-items-center text-white text-center vh-100"
      style={{
        backgroundColor: "#0d1117",
      }}
    >
      <div
        className="p-5 rounded shadow"
        style={{
          backgroundColor: "#161b22",
          width: "500px",
        }}
      >
        <h1 className="fw-bold mb-3">
          Gestión de <span className="text-primary">Cartera</span>
        </h1>

        <p className="text-secondary mb-5">
          Administra clientes, facturas y pagos fácilmente desde una sola
          interfaz.
        </p>

        <div className="d-flex flex-column gap-3">
          <button
            className="btn btn-primary btn-lg"
            onClick={() => onCambiarVista("cliente")}
          >
            Crear Cliente
          </button>

          <button
            className="btn btn-success btn-lg"
            onClick={() => onCambiarVista("factura")}
          >
            Crear Factura
          </button>

          <button
            className="btn btn-warning btn-lg text-dark fw-semibold"
            onClick={() => onCambiarVista("pago")}
          >
            Pagar Cuota
          </button>

          <button
          className="btn btn-warning btn-lg text-dark fw-semibold"
          onClick={() => onCambiarVista("resumen")}
          >
          Ver Cartera
          </button>



        </div>

        


        <footer className="text-secondary small mt-5">
          © {new Date().getFullYear()} Sistema de Gestión de Cartera
        </footer>
      </div>
    </div>
  );
}

export default Home;
