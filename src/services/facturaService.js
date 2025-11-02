import axios from "axios";

const API_URL = "http://localhost:8080/api/facturas";

// Obtener todas las facturas
export const obtenerFacturas = async () => {
  const respuesta = await axios.get(API_URL);
  return respuesta.data;
};

// Crear una nueva factura
export const crearFactura = async (factura) => {
  const respuesta = await axios.post(API_URL, factura);
  return respuesta.data;
};
