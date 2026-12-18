# Club Recreativo San Jorge

Sitio web estático del Club Recreativo San Jorge de Villa Elisa, Entre Ríos.

## Tecnologías

- HTML
- CSS
- JavaScript nativo

No requiere instalar dependencias ni ejecutar un proceso de compilación.

## Estructura

- `index.html`: página principal del club.
- `pages/`: páginas interiores del sitio.
  - `pages/club/`: Comisión Directiva e Historia.
  - `pages/deportes/`: Hockey, Patín Artístico y Natación.
  - `pages/futbol/`: páginas independientes para Profesional, Femenino, Veteranos, Juvenil e Infantil.
  - `pages/estadio.html`, `pages/noticias.html` y `pages/politicas.html`: otras secciones del sitio.
- `css/`: hojas de estilo compartidas y de la portada.
- `js/`: menú responsive, desplegables de navegación, carrusel de colaboradores y año del footer.
- `assets/`: escudo, imágenes del club y piezas de colaboradores.

## Vista local

Desde PowerShell, ubicarse en la carpeta del proyecto y ejecutar:

```powershell
py -m http.server 8000
```

Luego abrir `http://localhost:8000` en el navegador. También se puede abrir `index.html` directamente, aunque un servidor local se comporta más parecido al sitio publicado.

## Publicar con GitHub Pages

1. Subir `index.html` y las carpetas `assets/`, `css/`, `js/` y `pages/` a la raíz del repositorio, conservando su estructura.
2. En GitHub, abrir **Settings → Pages**.
3. En **Build and deployment**, elegir **Deploy from a branch**.
4. Seleccionar la rama principal y la carpeta `/(root)`, y guardar.

GitHub Pages publicará `index.html` como página de inicio. Los enlaces y recursos del sitio usan rutas relativas para funcionar también bajo la URL del repositorio.
