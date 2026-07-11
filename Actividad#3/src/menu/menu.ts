import { rl } from "../utils/readline";
import {listarCliente,buscarCliente,crearCliente,editarCliente,eliminarCliente} from "../services/clienteService";
import {listarProducto,buscarProducto,crearProducto,editarProducto,eliminarProducto} from "../services/productoService";

export function mostrarMenu(): void {
  console.log("\n===== MENÚ PRINCIPAL =====");
  console.log("1. Listar clientes");
  console.log("2. Buscar cliente");
  console.log("3. Crear cliente");
  console.log("4. Editar cliente");
  console.log("5. Eliminar cliente");
  console.log("6. Listar productos");
  console.log("7. Buscar producto");
  console.log("8. Crear producto");
  console.log("9. Editar producto");
  console.log("10. Eliminar producto");
  console.log("0. Salir");

  rl.question("Seleccione una opción: ", async (opcion) => {
    switch (opcion.trim()) {
      case "1": {
        const clientes = await listarCliente();
        console.table(clientes);
        mostrarMenu();
        break;
      }

      case "2": {
        rl.question("Ingrese el ID del cliente: ", async (idInput) => {
          const cliente = await buscarCliente(Number(idInput));
          console.log(cliente || "Cliente no encontrado.");
          mostrarMenu();
        });
        break;
      }

      case "3":
        crearCliente(mostrarMenu);
        break;

      case "4":
        editarCliente(mostrarMenu);
        break;

      case "5":
        eliminarCliente(mostrarMenu);
        break;

      case "6": {
        const productos = await listarProducto();
        console.table(productos);
        mostrarMenu();
        break;
      }

      case "7": {
        rl.question("Ingrese el ID del producto: ", async (idInput) => {
          const producto = await buscarProducto(Number(idInput));
          console.log(producto || "Producto no encontrado.");
          mostrarMenu();
        });
        break;
      }

      case "8":
        crearProducto(mostrarMenu);
        break;

      case "9":
        editarProducto(mostrarMenu);
        break;

      case "10":
        eliminarProducto(mostrarMenu);
        break;

      case "0":
        console.log("Programa finalizado.");
        rl.close();
        break;

      default:
        console.log("Opción no válida.");
        mostrarMenu();
    }
  });
}
