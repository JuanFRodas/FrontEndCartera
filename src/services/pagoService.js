import axios from "axios";

const API_URL = "http://localhost:8080/pagos";

export const pagarCuota = async (idCuota, monto, metodoPago) => {
  try {
    const res = await axios.post(`${API_URL}/pagar/${idCuota}`, null, {
      params: { monto, metodoPago },
    });
    return res.data; // Devuelve el mensaje "Pago registrado correctamente"
  } catch (error) {
    if (error.response) {
      // Error con respuesta del servidor (400, 500, etc.)
      throw new Error(error.response.data);
    } else {
      // Error de conexión o timeout
      throw new Error("No se pudo conectar con el servidor");
    }
  }
};
