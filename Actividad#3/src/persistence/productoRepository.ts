import { readFile, writeFile } from "fs/promises";
import { Producto } from "../models/producto";

export class ProductoRepository {
    private ruta = "./src/data/productos.json";

    async obtenerProductos(): Promise<Producto[]> {
        try {
            const contenido = await readFile(this.ruta, "utf-8");

            if (contenido.trim() === "") {
                return [];
            }

            return JSON.parse(contenido) as Producto[];
        } catch (error) {
            console.log("Error al leer el archivo de productos.");
            return [];
        }
    }

    async guardarProductos(productos: Producto[]): Promise<void> {
        try {
            const contenido = JSON.stringify(productos, null, 2);

            await writeFile(this.ruta, contenido, "utf-8");
        } catch (error) {
            console.log("Error al guardar el archivo de productos.");
        }
    }
}