import {TipoCliente} from "./tipoCliente";

export interface Cliente{
    id: number,
    nombre: string,
    dpi: string,
    telefono: number,
    correo: string,
    tipoCliente: TipoCliente
}
