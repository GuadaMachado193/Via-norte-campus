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
├── index.css            Tailwind + fuente DM Sans
├── data/content.js      TODOS los textos, programas, cifras y el número de WhatsApp
└── components/
    ├── Header.jsx       Barra de navegación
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

## Pendientes (buscá `[COMPLETAR]` y `[CONFIRMAR]`)

- ~~Número de WhatsApp~~ listo (351 521-0450).
- Envío del formulario a tu backend/CRM en `src/components/LeadForm.jsx` (`handleSubmit`).
- PDF del plan de estudios del MBA en `src/components/Mba.jsx`.
- Fotos de "Las más elegidas" en `src/components/Popular.jsx` (ponelas en `public/` o `src/assets/`).
- Email, dirección y teléfono del footer.
- Reconocimiento del título en Argentina (FAQ).
