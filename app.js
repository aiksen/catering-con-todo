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

// Cada tarjeta enlaza a #cotizar-<tipo>. El tipo se toma de ahí, así también
// funciona al abrir el enlace en otra pestaña, recargar o volver atrás.
const elige = hash => {
  const o = [...$("tipo").options].find(x => x.dataset.k && "#cotizar-" + x.dataset.k === hash);
  if (!o) return;
  o.selected = true;
  $("elegido").textContent = "Elegiste: " + o.text;
  $("elegido").hidden = false;
};
$("tipos").addEventListener("click", e => {
  const a = e.target.closest("a");
  if (a) elige(a.hash);
});
$("tipo").addEventListener("change", () => { $("elegido").hidden = true; });
addEventListener("hashchange", () => elige(location.hash));
addEventListener("pageshow", () => elige(location.hash));
elige(location.hash);

/* ---------- Nombre ---------- */
// Se comparan palabras completas, nunca trozos, para no rechazar nombres reales.
const NUNCA = new Set(("weon weona weones hueon hueona huevon huevona guevon guevona aweonao aweona aweonado aweonada ahueonao ahueona "
  + "ahuevonado ahuevonada ctm csm conchetumare conchatumadre conchesumare conchasumadre culiao culia culiado culiada qliao qlia "
  + "ql maricon puta puto putas putos mierda culo caca pene vagina pichula pajero cagon chupalo chupala chupame chupa").split(" "));
// También son nombres o apellidos: solo se rechazan si no hay otro nombre al lado.
const SOLAS_NO = new Set("pico gay concha tula verga poto chucha raja zorra perra".split(" "));
const RELLENO = new Set("el la los las un una soy muy tu mi don dona".split(" "));

const nombreValido = nombre => {
  // Letras de cualquier idioma, tildes, espacios, guiones, apóstrofos, puntos y algún número.
  if (!/^\p{L}[\p{L}\p{M}\d .,&'’´`\-]*$/u.test(nombre)) return false;
  if ((nombre.match(/\p{L}/gu) || []).length < 2 || (nombre.match(/\d/g) || []).length > 4) return false;
  if (/(\p{L})\1{3,}/iu.test(nombre)) return false;

  const cifras = { 0: "o", 1: "i", 3: "e", 4: "a", 5: "s", 7: "t" };
  const base = nombre.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/(\p{L})\1{2,}/gu, "$1");
  let palabras = base.split(/[^\p{L}\d]+/u).filter(Boolean)
    .map(p => /\d/.test(p) && /\p{L}\d+\p{L}/u.test(p) ? p.replace(/[013457]/g, d => cifras[d]) : p.replace(/\d+$/, ""))
    .filter(Boolean);
  // "p i c o" se lee como una sola palabra.
  if (palabras.length > 2 && palabras.every(p => p.length === 1)) palabras = [palabras.join("")];

  if (palabras.some(p => NUNCA.has(p))) return false;
  if (/\bconch[ae] (de |e )?(tu|su) ma(d?re)\b/.test(palabras.join(" "))) return false;
  const propias = palabras.filter(p => !RELLENO.has(p));
  return propias.length > 0 && !propias.every(p => SOLAS_NO.has(p));
};
$("nombre").addEventListener("input", () => $("nombre").setCustomValidity(""));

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
  if (!nombreValido(nombre)) {
    $("nombre").setCustomValidity("Escribe tu nombre o sobrenombre.");
    $("nombre").reportValidity();
    return;
  }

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
}
