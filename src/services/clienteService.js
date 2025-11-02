import axios from "axios";

const API_URL = "http://localhost:8080/api/clientes";

// Obtener todos los clientes
export const obtenerClientes = async () => {
  const respuesta = await axios.get(API_URL);
  return respuesta.data;
};

// Crear un nuevo cliente
export const crearCliente = async (cliente) => {
  const respuesta = await axios.post(API_URL, cliente);
  return respuesta.data;
};
