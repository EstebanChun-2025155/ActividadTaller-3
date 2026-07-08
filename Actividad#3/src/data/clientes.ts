import { Cliente } from "../models/cliente";
import { TipoCliente } from "../models/tipoCliente";

export const clientes: Cliente[] = [
    {
        id: 1,
        nombre: "Carlos López",
        dpi: "1234567890101",
        telefono: 45678901,
        correo: "carlos@gmail.com",
        tipoCliente: TipoCliente.FRECUENTE
    },
    {
        id: 2,
        nombre: "María Pérez",
        dpi: "2234567890101",
        telefono: 55678901,
        correo: "maria@hotmail.com",
        tipoCliente: TipoCliente.VIP
    }
];

