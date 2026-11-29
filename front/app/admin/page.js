"use client";
import { useState } from "react";
import Link from "next/link";

const API = "http://localhost:3001/api";
const vacio = { codigo: "", nombre: "", stock: "", valorunitario: "" };

export default function Admin() {
  const [form, setForm] = useState(vacio);
  const [mensaje, setMensaje] = useState("");

  function cambiar(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function guardar(e) {
    e.preventDefault();
    try {
      const respuesta = await fetch(`${API}/productos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          codigo: form.codigo,
          nombre: form.nombre,
          stock: Number(form.stock),
          valorunitario: Number(form.valorunitario)
        })
      });
      const datos = await respuesta.json();
      if (!respuesta.ok) {
        setMensaje(datos.errores ? datos.errores.join(" ") : datos.error);
        return;
      }
      setMensaje(`Producto ${datos.codigo} creado. Míralo en el catálogo.`);
      setForm(vacio);
    } catch (error) {
      setMensaje("No se pudo conectar con la API.");
    }
  }

  return (
    <main style={{ padding: 24, maxWidth: 400 }}>
      <h1>Administración</h1>
      <p><Link href="/">Volver al catálogo</Link></p>
      {mensaje && <p style={{ background: "#e8f0fe", padding: 8 }}>{mensaje}</p>}
      <form onSubmit={guardar} style={{ display: "grid", gap: 8 }}>
        <input name="codigo" placeholder="Código" value={form.codigo} onChange={cambiar} />
        <input name="nombre" placeholder="Nombre" value={form.nombre} onChange={cambiar} />
        <input name="stock" type="number" placeholder="Stock" value={form.stock} onChange={cambiar} />
        <input name="valorunitario" type="number" placeholder="Valor unitario" value={form.valorunitario} onChange={cambiar} />
        <button type="submit">Guardar producto</button>
      </form>
    </main>
  );
}