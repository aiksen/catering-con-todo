# Catering con Todo

Web de presentación de la empresa de catering de Santiago de Chile [@cateringcontodo](https://www.instagram.com/cateringcontodo/).

Son dos páginas, `index.html` y `clientes.html`, que comparten `estilo.css` y el logo de `img/`, sin instalación ni compilación: abre `index.html` en el navegador.

## Pendiente de sustituir

- Fotos de portada, matrimonios, cumpleaños y eventos privados (las actuales son de referencia, no propias)
- Opiniones reales de clientes (la sección está oculta con `hidden` en `index.html`)

El formulario abre WhatsApp (+56 9 9820 6325) con el mensaje escrito; el cliente pulsa enviar.

Al cambiar `estilo.css` o `app.js`, cambia también el `?v=` de su enlace, para que los navegadores no usen la versión anterior.

"Nuestros trabajos" muestra el perfil de Instagram en un marco aislado (`app.js`). Solo aparece si la cuenta es pública y permite insertarse; si no, queda un enlace al perfil.

## Seguridad

- Cada página lleva una Content-Security-Policy que solo permite archivos propios y el marco de Instagram. Por eso no funcionan los `<script>`, los `style="…"` ni los recursos de otras webs añadidos en el HTML.
- `app.js` valida y limpia los campos. No se guarda ni se envía nada a un servidor propio.
- No subas aquí contraseñas, claves ni datos de clientes: el repositorio es público.
