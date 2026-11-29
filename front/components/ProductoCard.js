"use client";
import { useState } from "react";

export default function ProductoCard({ producto, onPedir }) {
  const { codigo, nombre, stock, valorunitario } = producto;
  const [cantidad, setCantidad] = useState(1);

  return (
    <div style={{ border: "1px solid #ccc", borderRadius: 8, padding: 12 }}>
      <h3>{nombre}</h3>
      <p>Código: {codigo}</p>
      <p>Stock: {stock}</p>
      <p>Precio: ${valorunitario.toLocaleString("es-CO")}</p>
      <input
        type="number"
        min="1"
        value={cantidad}
        onChange={(e) => setCantidad(Number(e.target.value))}
        style={{ width: 60, marginRight: 8 }}
      />
      <button onClick={() => onPedir(codigo, cantidad)}>Pedir</button>
    </div>
  );
}