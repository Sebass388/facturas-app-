import { DatabaseSync } from "node:sqlite";

const bd = new DatabaseSync(new URL("../../../bd/facturas.db", import.meta.url));

export function listar() {
  return bd.prepare("SELECT id, codigoproducto, cantidad, total, fecha FROM pedido ORDER BY id DESC").all();
}

export function crear(pedido) {
  const r = bd.prepare("INSERT INTO pedido (codigoproducto, cantidad, total, fecha) VALUES (?, ?, ?, ?)")
    .run(pedido.codigoproducto, pedido.cantidad, pedido.total, pedido.fecha);
  return Number(r.lastInsertRowid);
}