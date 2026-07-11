import { Producto } from "../models/producto";
import { rl } from "../utils/readline";
import { ProductoRepository } from "../persistence/productoRepository";
import {validarNombre, validarCategoria, validarPrecio, validarStock, validarId} from "../utils/validaciones";

const repository = new ProductoRepository();

export async function listarProducto(): Promise<Producto[]> {
  try {
    return await repository.obtenerProductos();
  } catch {
    return [];
  }
}

export async function buscarProducto(id: number): Promise<Producto | null> {
  try {
    const productos = await repository.obtenerProductos();
    return productos.find((producto) => producto.id === id) || null;
  } catch {
    return null;
  }
}

export function crearProducto(callback: () => void): void {
  rl.question("Ingrese el nombre del producto: ", (nombre) => {
    if (!validarNombre(nombre)) {
      console.log("El nombre del producto no puede estar vacío.");
      callback();
      return;
    }

    rl.question("Ingrese la categoría del producto: ", (categoria) => {
      if (!validarCategoria(categoria)) {
        console.log("La categoría no puede estar vacía.");
        callback();
        return;
      }

      rl.question("Ingrese el precio del producto: ", (precio) => {
        if (!validarPrecio(precio)) {
          console.log("El precio debe ser un número mayor que 0.");
          callback();
          return;
        }

        rl.question("Ingrese el stock del producto: ", async (stock) => {
          if (!validarStock(stock)) {
            console.log("El stock debe ser un entero mayor o igual a 0.");
            callback();
            return;
          }

          try {
            const productos = await repository.obtenerProductos();

            const nuevoProducto: Producto = {
              id: generarIdProducto(productos),
              nombre: nombre.trim(),
              categoria: categoria.trim(),
              precio: Number(precio),
              stock: Number(stock)
            };

            productos.push(nuevoProducto);
            await repository.guardarProductos(productos);

            console.log("Producto agregado correctamente.");
            console.log(nuevoProducto);
          } catch {
            console.log("No se pudo crear el producto.");
          }

          callback();
        });
      });
    });
  });
}

export function editarProducto(callback: () => void): void {
  rl.question("Ingrese el ID del producto que desea editar: ", async (idInput) => {
    const id = Number(idInput);

    if (!validarId(id)) {
      console.log("El ID ingresado no es válido.");
      callback();
      return;
    }

    try {
      const productos = await repository.obtenerProductos();
      const producto = productos.find((producto) => producto.id === id);

      if (!producto) {
        console.log("Este producto no existe.");
        callback();
        return;
      }

      console.log("Datos actuales:");
      console.log(producto);

      rl.question("Ingrese el nuevo nombre del producto: ", (nombre) => {
        if (!validarNombre(nombre)) {
          console.log("El nombre no puede estar vacío.");
          callback();
          return;
        }

        rl.question("Ingrese la nueva categoría del producto: ", (categoria) => {
          if (!validarCategoria(categoria)) {
            console.log("La categoría no puede estar vacía.");
            callback();
            return;
          }

          rl.question("Ingrese el nuevo precio del producto: ", (precio) => {
            if (!validarPrecio(precio)) {
              console.log("El precio debe ser un número mayor que 0.");
              callback();
              return;
            }

            rl.question("Ingrese el nuevo stock del producto: ", async (stock) => {
              if (!validarStock(stock)) {
                console.log("El stock debe ser un entero mayor o igual a 0.");
                callback();
                return;
              }

              producto.nombre = nombre.trim();
              producto.categoria = categoria.trim();
              producto.precio = Number(precio);
              producto.stock = Number(stock);

              try {
                await repository.guardarProductos(productos);
                console.log("Producto editado correctamente.");
                console.log(producto);
              } catch {
                console.log("No se pudo editar el producto.");
              }

              callback();
            });
          });
        });
      });
    } catch {
      console.log("No se pudo leer la información de productos.");
      callback();
    }
  });
}

export function eliminarProducto(callback: () => void): void {
  rl.question("Ingrese el ID del producto a eliminar: ", async (idInput) => {
    const id = Number(idInput);

    if (!validarId(id)) {
      console.log("El ID ingresado no es válido.");
      callback();
      return;
    }

    try {
      const productos = await repository.obtenerProductos();
      const index = productos.findIndex((producto) => producto.id === id);

      if (index === -1) {
        console.log("Este producto no existe.");
        callback();
        return;
      }

      const productoEliminado = productos[index];
      productos.splice(index, 1);
      await repository.guardarProductos(productos);

      console.log("Producto eliminado correctamente.");
      console.log(productoEliminado);
    } catch {
      console.log("No se pudo eliminar el producto.");
    }

    callback();
  });
}

function generarIdProducto(productos: Producto[]): number {
  if (productos.length === 0) {
    return 1;
  }

  return Math.max(...productos.map((producto) => producto.id)) + 1;
}
