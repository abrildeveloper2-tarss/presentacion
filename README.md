# CV web y portafolio de Sara Abril Suárez Torres

HTML, CSS y JavaScript sin dependencias ni compilación.

    index.html
    css/   base.css, layout.css, print.css
    js/    main.js
    assets/  qr.png (lo agregas tú)

## Ver en local
Abre `index.html` o ejecuta `python -m http.server` y visita http://localhost:8000.

## Publicar en GitHub Pages
1. Crea un repositorio público, por ejemplo `cv`.
2. En esta carpeta:

       git init
       git add .
       git commit -m "CV web y portafolio"
       git branch -M main
       git remote add origin https://github.com/TU_USUARIO/cv.git
       git push -u origin main

3. En GitHub: Settings > Pages > Deploy from a branch > `main` / `(root)`.
4. La dirección será `https://TU_USUARIO.github.io/cv/`.

Alternativa: arrastra la carpeta a Netlify Drop (https://app.netlify.com/drop).

## Después de publicar
- Escribe la URL en `PORTFOLIO_URL` (`js/main.js`).
- Genera un QR de esa URL, guárdalo como `assets/qr.png` y pruébalo con tu teléfono.
- Sube los cambios.

## Imprimir o guardar en PDF
Usa el botón "Descargar o imprimir CV", elige "Guardar como PDF" y desactiva encabezados y pies de página. La vitrina no se imprime.

## Antes de enviarlo
- Confirma que puedes usar "TSU" (título ya obtenido).
- Revisa los estados de la vitrina y las competencias; deja solo lo que puedas explicar en una entrevista.
- Pide permiso a tu referencia para publicar su nombre.
- Tu teléfono y correo quedarán visibles en internet.
