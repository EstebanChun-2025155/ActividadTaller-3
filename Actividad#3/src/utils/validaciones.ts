import { TipoCliente } from "../models/tipoCliente";

export function validarNombre(nombre: string): boolean {
  return nombre.trim() !== "";
}

export function validarDpi(dpi: string): boolean {
  return /^\d{13}$/.test(dpi.trim());
}

export function validarTelefono(telefono: string): boolean {
  return /^\d{8}$/.test(telefono.trim());
}

export function validarCorreo(correo: string): boolean {
  const valor = correo.trim().toLowerCase();
  return valor.endsWith("@gmail.com") || valor.endsWith("@hotmail.com");
}

export function validarTipoCliente(tipo: string): boolean {
  return Object.keys(TipoCliente).includes(tipo.trim().toUpperCase());
}

export function obtenerTipoCliente(tipo: string): TipoCliente {
  const valor = tipo.trim().toUpperCase();
  if (valor === "FRECUENTE") return TipoCliente.FRECUENTE;
  if (valor === "VIP") return TipoCliente.VIP;
  return TipoCliente.NUEVO;
}

export function validarCategoria(categoria: string): boolean {
  return categoria.trim() !== "";
}

export function validarPrecio(precio: string): boolean {
  if (precio.trim() === "") return false;
  const valor = Number(precio);
  return !Number.isNaN(valor) && valor > 0;
}

export function validarStock(stock: string): boolean {
  if (stock.trim() === "") return false;
  const valor = Number(stock);
  return !Number.isNaN(valor) && Number.isInteger(valor) && valor >= 0;
}

export function validarId(id: number): boolean {
  return Number.isInteger(id) && id > 0;
}
