import { useState } from "react";
import Home from "./pages/Home";
import ClienteForm from "./components/ClienteForm";
import FacturaForm from "./components/FacturaForm";
import CarteraResumen from "./components/CarteraResumen";
import PagarCuotaForm from "./components/PagarCuotaForm";
import "./App.css";

// 🔥 Importaciones de React Toastify
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const [vista, setVista] = useState("home");

  return (
    <div className="app-container">
      {/* Contenido principal */}
      {vista === "home" && <Home onCambiarVista={setVista} />}
      {vista === "cliente" && <ClienteForm onVolver={() => setVista("home")} />}
      {vista === "factura" && <FacturaForm onVolver={() => setVista("home")} />}
      {vista === "pago" && <PagarCuotaForm onVolver={() => setVista("home")} />}
      {vista === "resumen" && <CarteraResumen onVolver={() => setVista("home")} />}

      <ToastContainer
        position="top-right"    
        autoClose={3000}        
        hideProgressBar={false} 
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"            
      />
    </div>
  );
}

export default App;
