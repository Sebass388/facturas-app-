"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import ProductoCard from "../components/ProductoCard";

const API = "http://localhost:3001/api";

export default function Catalogo() {
  const [productos, setProductos] = useState([]);
  const [mensaje, setMensaje] = useState("");

  async function cargar() {
    try {
      const respuesta = await fetch(`${API}/productos`);
      const datos = await respuesta.json();
      setProductos(datos);
    } catch (error) {
      setMensaje("No se pudo conectar con la API. ¿Está prendida?");
    }
  }

  useEffect(() => {
    cargar();
  }, []);

  async function pedir(codigo, cantidad) {
    const respuesta = await fetch(`${API}/pedidos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ codigoproducto: codigo, cantidad })
    });
    const datos = await respuesta.json();
    if (!respuesta.ok) {
      setMensaje(datos.errores ? datos.errores.join(" ") : datos.error);
      return;
    }
    setMensaje(`Pedido #${datos.id} confirmado. Total: $${datos.total.toLocaleString("es-CO")}`);
    cargar();
  }

  return (
    <main style={{ padding: 24 }}>
      <h1>Tienda · Catálogo</h1>
      <p><Link href="/admin">Ir a administración</Link></p>
      {mensaje && <p style={{ background: "#e8f0fe", padding: 8 }}>{mensaje}</p>}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
        {productos.map((p) => (
          <ProductoCard key={p.codigo} producto={p} onPedir={pedir} />
        ))}
      </div>
    </main>
  );
}