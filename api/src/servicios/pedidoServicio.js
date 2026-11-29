import * as pedidoRepo from "../repositorios/pedidoRepositorio.js";
import * as productoRepo from "../repositorios/productoRepositorio.js";

export function listarPedidos() {
  return pedidoRepo.listar();
}

export function crearPedido(datos) {
  const errores = [];
  if (typeof datos.codigoproducto !== "string" || datos.codigoproducto.trim() === "") {
    errores.push("El codigo del producto es obligatorio.");
  }
  if (!Number.isInteger(datos.cantidad) || datos.cantidad <= 0) {
    errores.push("La cantidad debe ser un numero entero mayor que 0.");
  }
  if (errores.length > 0) return { errores };

  const producto = productoRepo.buscar(datos.codigoproducto.trim());
  if (!producto) return { noExiste: true };
  if (producto.stock < datos.cantidad) {
    return { errores: [`Stock insuficiente: solo hay ${producto.stock}.`] };
  }

  productoRepo.actualizar(producto.codigo, {
    nombre: producto.nombre,
    stock: producto.stock - datos.cantidad,
    valorunitario: producto.valorunitario
  });

  const pedido = {
    codigoproducto: producto.codigo,
    cantidad: datos.cantidad,
    total: producto.valorunitario * datos.cantidad,
    fecha: new Date().toISOString()
  };
  const id = pedidoRepo.crear(pedido);
  return { pedido: { id, ...pedido } };
}