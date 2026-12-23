# PIGNUS V2 — Vitrina pública

Sitio estático autocontenido (HTML + CSS + JS, sin build) que presenta
**PIGNUS V2**, la plataforma para PYMES que integra:

- **PIGNUS Crédito** — evaluación con score, planes de pago, cartera, red de
  alerta temprana y KYC INE/CURP.
- **PIGNUS Comercio** — tiendas en línea multi-tenant, catálogo, checkout,
  pedidos, pagos y recibos.
- **PIGNUS ID** — identidad verificada, OTP de teléfono y correo, sesiones
  revocables y roles separados.

## Ver en local

No necesita servidor especial, pero ábrelo por HTTP para que las fuentes y las
rutas relativas funcionen igual que en GitHub Pages:

```bash
python3 -m http.server 8080
# abre http://127.0.0.1:8080/
```

O con `npx serve .` si lo tienes. Abrir `index.html` con `file://` también
funciona, aunque algunos navegadores bloquean fuentes locales.

## Publicar en GitHub Pages

El sitio está en la raíz del repo y no requiere compilación:

1. Sube el repo a GitHub (rama `main`).
2. En **Settings → Pages**, elige **Source: Deploy from a branch**,
   branch `main`, folder `/ (root)` y guarda.
3. Espera a que publique; quedará en `https://<usuario>.github.io/<repo>/`.
4. Si usas dominio propio, agrega el archivo `CNAME` con tu dominio y
   configura el DNS. El `.nojekyll` incluido evita que Jekyll ignore archivos.

Las rutas son relativas, así que funciona igual en la raíz de un dominio o en
un subpath de proyecto (`/pignus-showcase/`).

## Capturas

La galería referencia `docs/screenshots/*.png`:

- `docs/screenshots/credito.png`
- `docs/screenshots/comercio.png`
- `docs/screenshots/identidad.png`
- `docs/screenshots/admin.png`

Si un archivo no existe, el JS mantiene visible una escena ilustrativa en
HTML/CSS. Al añadir el PNG con ese nombre, la captura real reemplaza la escena
automáticamente (ver `docs/screenshots/README.md`).

## Personalizar

- **Correo de contacto:** `index.html`, sección `#contacto` (busca
  `EDITAR: sustituye este correo`). Es un `mailto:` de ejemplo; cámbialo por el
  canal real antes de publicar.
- **Colores y tipografía:** variables CSS al inicio de
  `assets/css/styles.css` (`:root`).
- **Contenido y precios:** todo el texto está en `index.html`.
- **Logo:** `assets/marca/pignus-simbolo.svg` (símbolo de marca de PIGNUS).

## Estructura

```
.
├── index.html                 # Página única: hero, productos, capturas, arquitectura, seguridad, precios, CTA
├── assets/
│   ├── css/styles.css         # Sistema visual, responsive, prefers-reduced-motion
│   ├── js/main.js             # Menú móvil, reveals, fallback de capturas
│   ├── fonts/                 # Fraunces, Inter e Inconsolata (woff2, SIL OFL 1.1)
│   ├── marca/pignus-simbolo.svg
│   └── favicon.svg
├── docs/screenshots/          # Capturas reales (ver README de la carpeta)
├── .nojekyll                  # Evita el procesado de Jekyll en GitHub Pages
└── LICENSE                    # Apache 2.0 (todo el repositorio)
```

## Accesibilidad y movimiento

- HTML semántico, `lang="es-MX"`, skip link, foco visible, menú móvil con
  `aria-expanded`, contraste alto y textos alternativos en capturas.
- `prefers-reduced-motion: reduce` desactiva animaciones, rotaciones y reveals.
- Sin dependencias externas ni peticiones a CDNs: fuentes y estilos locales.

## Licencia

Todo el repositorio (código del sitio, contenido, medios y marca) se distribuye
bajo **Apache License 2.0** — ver [`LICENSE`](LICENSE).

Las fuentes incluidas se distribuyen bajo SIL Open Font License 1.1 (ver
`assets/fonts/README.md` y `assets/fonts/OFL.txt`).
