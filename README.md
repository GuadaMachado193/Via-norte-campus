# Landing Enovus University · Vía Norte Campus

Landing de Admisión 2027 hecha con **Vite + React + Tailwind CSS v4**.

## Cómo arrancar

Necesitás Node.js 18 o más nuevo. En la terminal de VS Code, dentro de esta carpeta:

```bash
npm install
npm run dev
```

Abrí la dirección que muestra la terminal (normalmente http://localhost:5173).

Para generar la versión final para subir al hosting:

```bash
npm run build
```

Queda en la carpeta `dist/`.

## Dónde está cada cosa

```
src/
├── App.jsx              Arma la página y guarda el programa elegido
├── assets/              Logos y fotos de "Las más elegidas"
├── lib/hubspot.js       Envío del formulario a HubSpot
├── index.css            Tailwind + fuentes (Source Serif 4 y Public Sans)
├── data/content.js      TODOS los textos, programas, cifras y el número de WhatsApp
└── components/
    ├── TopBar.jsx       Barra superior con admisión, WhatsApp y email
    ├── Header.jsx       Logos y navegación
    ├── Hero.jsx         Portada con el formulario
    ├── LeadForm.jsx     Formulario de captación (validación incluida)
    ├── AdmissionBand.jsx  Banda naranja "5 ingresos al año"
    ├── Offer.jsx        Tecnicaturas, licenciaturas y posgrados
    ├── Popular.jsx      Programas más elegidos
    ├── Trust.jsx        Respaldo internacional
    ├── Mba.jsx          Sección del MBA
    ├── Faq.jsx          Preguntas frecuentes (acordeón)
    ├── FinalCta.jsx     Llamado final
    ├── Footer.jsx       Pie de página
    ├── WhatsAppFloat.jsx  Botón flotante de WhatsApp
    ├── Icon.jsx         Ícono SVG reutilizable
    └── ui.js            Clases de botones compartidas
```

## Pendientes (pedir a Enovus / Vía Norte)

- Política de privacidad (Ley 25.326) para el formulario.
- Aranceles y formas de pago.
- Fechas de los 5 ingresos 2027.
- Planes de estudio en PDF de todas las carreras (van en `public/planes` y se listan en `studyPlans` de `src/data/content.js`).
- Dirección física, si tienen.
- Fuente de las cifras (91% empleabilidad, 94% satisfacción, +200.000 alumnos).
- Redes sociales (pendiente conectar con Meta).
- Portal ID y Form ID del HubSpot de la cuenta nueva (en `src/lib/hubspot.js`).
