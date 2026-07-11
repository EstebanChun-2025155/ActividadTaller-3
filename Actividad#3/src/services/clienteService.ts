import { Cliente } from "../models/cliente";
import { rl } from "../utils/readline";
import { ClienteRepository } from "../persistence/clienteRepository";
import {validarNombre,validarDpi,validarTelefono,validarCorreo,validarTipoCliente, obtenerTipoCliente, validarId} from "../utils/validaciones";

const repository = new ClienteRepository();

export async function listarCliente(): Promise<Cliente[]> {
  try {
    return await repository.obtenerClientes();
  } catch {
    return [];
  }
}

export async function buscarCliente(id: number): Promise<Cliente | null> {
  try {
    const clientes = await repository.obtenerClientes();
    return clientes.find((cliente) => cliente.id === id) || null;
  } catch {
    return null;
  }
}

export function crearCliente(callback: () => void): void {
  rl.question("Ingrese el nombre del cliente: ", (nombre) => {
    if (!validarNombre(nombre)) {
      console.log("El nombre no puede estar vacío.");
      callback();
      return;
    }

    rl.question("Ingrese el DPI del cliente: ", (dpi) => {
      if (!validarDpi(dpi)) {
        console.log("El DPI debe contener exactamente 13 dígitos.");
        callback();
        return;
      }

      rl.question("Ingrese el teléfono del cliente: ", (telefono) => {
        if (!validarTelefono(telefono)) {
          console.log("El teléfono debe contener exactamente 8 dígitos.");
          callback();
          return;
        }

        rl.question("Ingrese el correo del cliente: ", (correo) => {
          if (!validarCorreo(correo)) {
            console.log("El correo debe terminar en @gmail.com o @hotmail.com.");
            callback();
            return;
          }

          rl.question(
            "Ingrese el tipo de cliente (NUEVO, FRECUENTE o VIP): ",
            async (tipo) => {
              if (!validarTipoCliente(tipo)) {
                console.log("El tipo de cliente no es válido.");
                callback();
                return;
              }

              try {
                const clientes = await repository.obtenerClientes();

                const nuevoCliente: Cliente = {
                  id: generarIdCliente(clientes),
                  nombre: nombre.trim(),
                  dpi: dpi.trim(),
                  telefono: Number(telefono),
                  correo: correo.trim().toLowerCase(),
                  tipoCliente: obtenerTipoCliente(tipo)
                };

                clientes.push(nuevoCliente);
                await repository.guardarClientes(clientes);

                console.log("Cliente agregado correctamente.");
                console.log(nuevoCliente);
              } catch {
                console.log("No se pudo crear el cliente.");
              }

              callback();
            }
          );
        });
      });
    });
  });
}

export function editarCliente(callback: () => void): void {
  rl.question("Ingrese el ID del cliente que desea editar: ", async (idInput) => {
    const id = Number(idInput);

    if (!validarId(id)) {
      console.log("El ID ingresado no es válido.");
      callback();
      return;
    }

    try {
      const clientes = await repository.obtenerClientes();
      const cliente = clientes.find((cliente) => cliente.id === id);

      if (!cliente) {
        console.log("Este cliente no existe.");
        callback();
        return;
      }

      console.log("Datos actuales:");
      console.log(cliente);

      rl.question("Ingrese el nuevo nombre del cliente: ", (nombre) => {
        if (!validarNombre(nombre)) {
          console.log("El nombre no puede estar vacío.");
          callback();
          return;
        }

        rl.question("Ingrese el nuevo DPI del cliente: ", (dpi) => {
          if (!validarDpi(dpi)) {
            console.log("El DPI debe contener exactamente 13 dígitos.");
            callback();
            return;
          }

          rl.question("Ingrese el nuevo teléfono del cliente: ", (telefono) => {
            if (!validarTelefono(telefono)) {
              console.log("El teléfono debe contener exactamente 8 dígitos.");
              callback();
              return;
            }

            rl.question("Ingrese el nuevo correo del cliente: ", (correo) => {
              if (!validarCorreo(correo)) {
                console.log("El correo debe terminar en @gmail.com o @hotmail.com.");
                callback();
                return;
              }

              rl.question(
                "Ingrese el nuevo tipo de cliente: ",
                async (tipo) => {
                  if (!validarTipoCliente(tipo)) {
                    console.log("El tipo de cliente no es válido.");
                    callback();
                    return;
                  }

                  cliente.nombre = nombre.trim();
                  cliente.dpi = dpi.trim();
                  cliente.telefono = Number(telefono);
                  cliente.correo = correo.trim().toLowerCase();
                  cliente.tipoCliente = obtenerTipoCliente(tipo);

                  try {
                    await repository.guardarClientes(clientes);
                    console.log("Cliente editado correctamente.");
                    console.log(cliente);
                  } catch {
                    console.log("No se pudo editar el cliente.");
                  }

                  callback();
                }
              );
            });
          });
        });
      });
    } catch {
      console.log("No se pudo leer la información de clientes.");
      callback();
    }
  });
}

export function eliminarCliente(callback: () => void): void {
  rl.question("Ingrese el ID del cliente a eliminar: ", async (idInput) => {
    const id = Number(idInput);

    if (!validarId(id)) {
      console.log("El ID ingresado no es válido.");
      callback();
      return;
    }

    try {
      const clientes = await repository.obtenerClientes();
      const index = clientes.findIndex((cliente) => cliente.id === id);

      if (index === -1) {
        console.log("Este cliente no existe.");
        callback();
        return;
      }

      const clienteEliminado = clientes[index];
      clientes.splice(index, 1);
      await repository.guardarClientes(clientes);

      console.log("Cliente eliminado correctamente.");
      console.log(clienteEliminado);
    } catch {
      console.log("No se pudo eliminar el cliente.");
    }

    callback();
  });
}

function generarIdCliente(clientes: Cliente[]): number {
  if (clientes.length === 0) {
    return 1;
  }

  return Math.max(...clientes.map((cliente) => cliente.id)) + 1;
}
