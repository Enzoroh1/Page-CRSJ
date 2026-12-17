# Club Recreativo San Jorge

Sitio web estático del Club Recreativo San Jorge de Villa Elisa, Entre Ríos.

## Tecnologías

- HTML
- CSS
- JavaScript nativo

No requiere instalar dependencias ni ejecutar un proceso de compilación.

## Estructura

- `index.html`: página principal del club.
- `comision-directiva.html`: autoridades y cargos de la Comisión Directiva.
- `historia.html`: historia del Club Recreativo San Jorge.
- `futbol-profesional.html`, `futbol-femenino.html`, `futbol-veteranos.html`, `futbol-juvenil.html`, `futbol-infantil.html` y `futbol-escuelita.html`: páginas independientes para cada categoría de fútbol.
- `deportes.html`: apartados de Hockey, Natación y Patín Artístico.
- `noticias.html`: sección de noticias del club.
- `estadio.html`: información del Estadio Justo José Lescano.
- `politicas.html`: políticas del sitio.
- `styles.css`: estilos compartidos y secciones del sitio.
- `inicio2.css`: estilos de la portada y navegación principal.
- `script.js`: carrusel de colaboradores y año del footer.
- `inicio2.js`: menú responsive y desplegables de navegación.
- `assets/`: escudo, imagen principal y piezas de colaboradores.

## Vista local

Desde PowerShell, ubicarse en la carpeta del proyecto y ejecutar:

```powershell
py -m http.server 8000
```

Luego abrir `http://localhost:8000` en el navegador. También se puede abrir `index.html` directamente, aunque un servidor local se comporta más parecido al sitio publicado.

## Publicar con GitHub Pages

1. Subir los archivos a la raíz del repositorio, conservando la carpeta `assets/`.
2. En GitHub, abrir **Settings → Pages**.
3. En **Build and deployment**, elegir **Deploy from a branch**.
4. Seleccionar la rama principal y la carpeta `/(root)`, y guardar.

GitHub Pages publicará `index.html` como página de inicio. Los enlaces y recursos del sitio usan rutas relativas para funcionar también bajo la URL del repositorio.
