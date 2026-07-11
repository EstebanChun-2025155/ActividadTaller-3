import { readFile, writeFile } from "fs/promises";
import { Cliente } from "../models/cliente";

export class ClienteRepository {
    private ruta = "./src/data/clientes.json";

    async obtenerClientes(): Promise<Cliente[]> {
        try {
            const contenido = await readFile(this.ruta, "utf-8");

            if (contenido.trim() === "") {
                return [];
            }

            return JSON.parse(contenido) as Cliente[];
        } catch (error) {
            console.log("Error al leer el archivo de clientes.");
            return [];
        }
    }

    async guardarClientes(clientes: Cliente[]): Promise<void> {
        try {
            const contenido = JSON.stringify(clientes, null, 2);

            await writeFile(this.ruta, contenido, "utf-8");
        } catch (error) {
            console.log("Error al guardar el archivo de clientes.");
        }
    }
}