"use strict";
{
const $ = id => document.getElementById(id);
const WHATSAPP = "56998206325";

/* ---------- Formulario ---------- */
// Quita caracteres de control e invisibles, que pueden ocultar o alterar el texto.
const limpia = (texto, max) => String(texto)
  .replace(/\r\n?/g, "\n")
  .replace(/[\u0000-\u0009\u000B-\u001F\u007F-\u009F\u200B\u200C\u200E\u200F\u202A-\u202E\u2060-\u2069\uFEFF]/g, "")
  .trim().slice(0, max);
const linea = (id, max) => limpia($(id).value.replace(/\s+/g, " "), max);
const hoy = () => { const d = new Date(); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, "0")).join("-"); };
$("fecha").min = hoy();

$("tipos").addEventListener("click", e => {
  const a = e.target.closest("a[data-t]");
  if (a) $("tipo").value = a.dataset.t;
});

$("f").addEventListener("submit", e => {
  e.preventDefault();
  // Se vuelve a comprobar todo aquí: los límites del HTML se pueden quitar.
  const tipos = [...$("tipo").options].map(o => o.text);
  const tipo = tipos.includes($("tipo").value) ? $("tipo").value : "Otro evento";
  const f = $("fecha").value;
  const fecha = /^\d{4}-\d{2}-\d{2}$/.test(f) && f >= hoy() ? f.split("-").reverse().join("/") : "";
  const n = Number($("pers").value);
  const invitados = Number.isInteger(n) && n >= 1 && n <= 5000 ? n : 0;
  const lugar = linea("lugar", 100), nombre = linea("nombre", 60);
  const detalles = limpia($("msg").value, 600).replace(/\n{3,}/g, "\n\n");
  if (!nombre) { $("nombre").value = ""; $("nombre").reportValidity(); return; }

  const datos = ["Evento: " + tipo];
  if (fecha) datos.push("Fecha: " + fecha);
  if (invitados) datos.push("Invitados: " + invitados);
  if (lugar) datos.push("Lugar: " + lugar);
  if (detalles) datos.push("Detalles: " + detalles);
  const mensaje = "Hola, me gustaría pedir una cotización para un evento.\n\n" + datos.join("\n") + "\n\nGracias,\n" + nombre;
  const url = new URL("https://wa.me/" + WHATSAPP);
  url.search = "text=" + encodeURIComponent(mensaje);
  $("abrir").href = url.href;
  $("listo").hidden = false;
  window.open(url.href, "_blank", "noopener,noreferrer");
});

/* ---------- Instagram ---------- */
// El perfil va en un marco aislado, sin ejecutar código de Instagram en esta página.
// Solo se acepta de él un número: la altura que necesita.
const IG = "https://www.instagram.com", feed = $("feed"), marco = document.createElement("iframe");
marco.title = "Instagram de @cateringcontodo";
marco.setAttribute("sandbox", "allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox");
marco.setAttribute("scrolling", "no");
marco.className = "carga";
marco.src = IG + "/cateringcontodo/embed/?cr=1&v=14&wp=" + Math.round(feed.clientWidth * devicePixelRatio)
  + "&rd=" + encodeURIComponent(location.origin) + "&rp=" + encodeURIComponent(location.pathname);
addEventListener("message", e => {
  if (e.origin !== IG || e.source !== marco.contentWindow) return;
  let m;
  try { m = JSON.parse(e.data); } catch { return; }
  const alto = m && m.type === "MEASURE" && m.details ? Number(m.details.height) : 0;
  if (!(alto >= 100 && alto <= 3000)) return;
  marco.height = Math.ceil(alto);
  if (marco.className) { marco.className = ""; feed.querySelector("a").hidden = true; }
});
feed.prepend(marco);
}
