# Selenium QA en 7 días

Guía para preparar una entrevista de QA con Selenium + Python: plan de 7 días, 69 preguntas de entrevista con respuesta, chuleta y progreso guardado en el móvil.

Web estática (HTML, CSS, JS): no necesita instalar nada ni compilar.

## Publicarla en Vercel (≈5 minutos)

1. **Descomprime** el zip en tu ordenador.
2. En **GitHub** → botón **New repository** → nombre `selenium-qa-guia` → *Create repository* (puede ser privado).
3. En la página del repo vacío, pulsa **"uploading an existing file"**. Arrastra **todo el contenido** de la carpeta (los archivos y las carpetas `js`, `content`, `icons`; no la carpeta que los contiene) → **Commit changes**.
4. En **vercel.com** → **Add New… → Project** → importa `selenium-qa-guia`.
   - *Framework Preset*: **Other**. No toques nada más → **Deploy**.
5. Abre la URL que te da Vercel (tipo `selenium-qa-guia.vercel.app`) en el **Android con Chrome** → menú ⋮ → **Añadir a pantalla de inicio**.

Para cambiar algo, edita el archivo en GitHub y Vercel lo vuelve a publicar solo.

## Estructura

- `index.html`, `styles.css`: la página
- `js/`: lógica (navegación, progreso, resaltado de código)
- `content/days.js`: los 7 días · `content/questions.js`: preguntas · `content/cheatsheet.js`: chuleta
- `sw.js`, `manifest.webmanifest`, `icons/`: para instalarla y abrirla sin conexión

## Comprobaciones (opcional, para desarrollo)

```
npm test                     # lógica y contenido
node tests/check_python.mjs  # todos los ejemplos de Python compilan
```
