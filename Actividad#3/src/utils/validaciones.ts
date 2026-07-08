import { Cliente } from "../models/cliente";
import { Producto } from "../models/producto";
import { TipoCliente } from "../models/tipoCliente";

export function convertirNumero(valor: string): number {
    if (valor.trim() === "") {
        return NaN;
    }

    return Number(valor);
}

export function validarCliente(cliente: Omit<Cliente, "id">): string[] {
    const errores: string[] = [];

    if (cliente.nombre.trim() === "") {
        errores.push("El nombre del cliente es obligatorio.");
    }

    if (!/^\d{13}$/.test(cliente.dpi)) {
        errores.push("El DPI debe tener exactamente 13 dígitos.");
    }

    if (
        isNaN(cliente.telefono) ||
        !Number.isInteger(cliente.telefono) ||
        cliente.telefono < 10000000 ||
        cliente.telefono > 99999999
    ) {
        errores.push("El teléfono debe ser un número entero de 8 dígitos.");
    }

    if (
        !cliente.correo.endsWith("@gmail.com") &&
        !cliente.correo.endsWith("@hotmail.com")
    ) {
        errores.push("El correo debe terminar en @gmail.com o @hotmail.com.");
    }

    if (!Object.values(TipoCliente).includes(cliente.tipoCliente)) {
        errores.push("El tipo de cliente debe ser NUEVO, FRECUENTE o VIP.");
    }

    return errores;
}

export function validarProducto(producto: Omit<Producto, "id">): string[] {
    const errores: string[] = [];

    if (producto.nombre.trim() === "") {
        errores.push("El nombre del producto es obligatorio.");
    }

    if (producto.categoria.trim() === "") {
        errores.push("La categoría del producto es obligatoria.");
    }

    if (isNaN(producto.precio) || producto.precio <= 0) {
        errores.push("El precio debe ser un número mayor que 0.");
    }

    if (
        isNaN(producto.stock) ||
        !Number.isInteger(producto.stock) ||
        producto.stock < 0
    ) {
        errores.push("El stock debe ser un número entero mayor o igual a 0.");
    }

    return errores;
}

export function mostrarErrores(errores: string[]): void {
    console.log("\nErrores encontrados:");

    errores.forEach((error) => {
        console.log(`- ${error}`);
    });
}