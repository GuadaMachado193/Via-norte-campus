// Todo el contenido de la landing en un solo lugar:
// para cambiar textos, programas o cifras, editá este archivo.

// Número de WhatsApp de admisiones: código de país 54 + 9 + 351 5210450
export const WHATSAPP_NUMBER = '5493515210450'

export const waLink = (program) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hola, quiero información sobre ' + (program || 'los programas de Enovus University'),
  )}`

// Íconos (trazos SVG de 24×24)
export const icons = {
  briefcase: 'M3 7h18v13H3z M8 7V4h8v3',
  users: 'M16 21v-2a4 4 0 0 0-8 0v2 M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  star: 'M12 2l3 7h7l-5.5 4.5 2 7.5-6.5-4.5-6.5 4.5 2-7.5L2 9h7z',
  calendar: 'M3 5h18v16H3z M3 10h18 M8 3v4 M16 3v4',
  shield: 'M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-3z M9 12l2 2 4-4',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 7v5l3 2',
  building: 'M3 21h18 M5 21V7l7-4 7 4v14 M9 21v-6h6v6',
  globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M3 12h18 M12 3a14 14 0 0 1 0 18 M12 3a14 14 0 0 0 0 18',
  leaf: 'M12 22c5-3 8-7 8-12a8 8 0 0 0-16 0c0 5 3 9 8 12z M9 10l2 2 4-4',
  arrow: 'M5 12h14 M13 6l6 6-6 6',
  check: 'M5 12l5 5 9-10',
  chevron: 'M6 9l6 6 6-6',
  chat: 'M21 12a9 9 0 0 1-13.5 7.8L3 21l1.3-4.4A9 9 0 1 1 21 12z',
  logo: 'M12 3l7 18-7-4-7 4 7-18z',
}

// Programas por tipo (sin Comercio Internacional)
export const programs = {
  associate: [
    'Tecnicatura en Administración',
    'Tecnicatura en Informática',
    'Tecnicatura en Programación y Desarrollo',
    'Tecnicatura en Logística',
    'Tecnicatura en Trabajo Social',
  ],
  bachelor: [
    'Licenciatura en Administración de Empresas',
    'Licenciatura en Informática',
    'Licenciatura en Trabajo Social',
  ],
  mba: [
    'MBA · Maestría en Administración de Negocios',
    'MBA en Inteligencia Artificial Aplicada',
    'Maestría en Inteligencia Artificial',
  ],
}

export const programTypes = [
  { id: 'associate', label: 'Tecnicatura', sub: '2 años' },
  { id: 'bachelor', label: 'Licenciatura', sub: '4 años' },
  { id: 'mba', label: 'Posgrado', sub: 'MBA y maestrías' },
]

export const heroStats = [
  { value: '91%', label: 'de empleabilidad', icon: icons.briefcase },
  { value: '+200.000', label: 'alumnos por año en Grupo Enovus', icon: icons.users },
  { value: '94%', label: 'de satisfacción', icon: icons.star },
  { value: '5 ingresos', label: 'al año, cursada bimestral', icon: icons.calendar },
]

// Bloques de oferta académica. `theme` define los colores de cada bloque.
export const blocks = [
  {
    type: 'associate',
    step: '01',
    tag: 'PREGRADO · ASSOCIATE · 2 AÑOS',
    title: 'Tecnicaturas',
    text: 'La opción más corta para formarte en un oficio profesional y salir rápido al mercado laboral.',
    what: 'Una carrera de pregrado, práctica y enfocada en un área concreta. En EE.UU. equivale a un Associate Degree.',
    ideal: 'Querés una salida laboral rápida, sumar una credencial a tu experiencia o dar el primer paso hacia una licenciatura.',
    facts: [['DURACIÓN', '2 años'], ['CARGA', '1.400 h'], ['TÍTULO', 'Associate']],
    theme: 'green',
  },
  {
    type: 'bachelor',
    step: '02',
    tag: 'GRADO · BACHELOR · 4 AÑOS',
    title: 'Licenciaturas',
    text: 'La carrera universitaria completa para crecer profesionalmente sin dejar tu trabajo.',
    what: 'Una carrera de grado con formación integral en tu disciplina. En EE.UU. equivale a un Bachelor’s Degree.',
    ideal: 'Buscás un título universitario completo, acceder a puestos de mayor responsabilidad o seguir luego con un posgrado.',
    facts: [['DURACIÓN', '4 años'], ['CARGA', '2.600 h'], ['TÍTULO', 'Bachelor']],
    theme: 'indigo',
  },
  {
    type: 'mba',
    step: '03',
    tag: 'POSGRADO · MBA Y MAESTRÍAS',
    title: 'MBA y maestrías',
    text: 'Para liderar con visión global y aplicar la inteligencia artificial en los negocios.',
    what: 'Una especialización para quienes ya tienen un título de grado. El MBA dura 14 meses y es asincrónico.',
    ideal: 'Ya tenés tu título y querés liderar equipos, tomar decisiones con datos o especializarte en inteligencia artificial.',
    facts: [['DURACIÓN', '14 meses'], ['REQUISITO', 'Título de grado'], ['TÍTULO', 'Master']],
    theme: 'amber',
  },
]

export const popular = [
  { kind: 'Tecnicatura', name: 'Tecnicatura en Programación y Desarrollo', meta: '2 años · 1.400 h', photo: 'joven programando', type: 'associate', bg: 'bg-emerald-700' },
  { kind: 'Licenciatura', name: 'Licenciatura en Administración de Empresas', meta: '4 años · 2.600 h', photo: 'estudiante con notebook', type: 'bachelor', bg: 'bg-indigo-600' },
  { kind: 'Posgrado', name: 'MBA · Maestría en Administración de Negocios', meta: '14 meses · 100% online', photo: 'profesional en reunión', type: 'mba', bg: 'bg-indigo-950' },
  { kind: 'Posgrado', name: 'Maestría en Inteligencia Artificial', meta: 'Posgrado · 100% online', photo: 'profesional con datos en pantalla', type: 'mba', bg: 'bg-indigo-700' },
]

export const trust = [
  { title: 'Licencia oficial en Utah (EE.UU.)', text: 'Otorgada por el Department of Commerce del estado de Utah, categoría Degree Granting Postsecondary School.', icon: icons.shield },
  { title: 'Estudiá y trabajá a la vez', text: 'Modelos flexibles, 100% online y en español, con acompañamiento continuo.', icon: icons.clock },
  { title: 'Estándares Quality Matters', text: 'Cursos diseñados con el marco de referencia de EE.UU. para calidad en educación online.', icon: icons.star },
  { title: 'Respaldo de Grupo Enovus', text: 'Más de 13 años de trayectoria, más de 200.000 alumnos por año y un equipo de más de 1.500 personas.', icon: icons.building },
  { title: 'Presencia internacional', text: 'Estados Unidos, Colombia, Perú, Ecuador, Chile y Costa Rica. Ahora, también en Argentina.', icon: icons.globe },
  { title: 'Certificación Empresas B', text: 'Un modelo sostenible donde la educación genera impacto social, económico y ambiental.', icon: icons.leaf },
]

export const groupStats = [
  { value: '+13 años', label: 'de trayectoria' },
  { value: '+200.000', label: 'alumnos por año' },
  { value: '+1.500', label: 'personas en el equipo' },
  { value: '6 países', label: 'y en expansión a Argentina' },
]

export const mbaPillars = [
  { n: '01', title: 'Liderazgo', text: 'Visión estratégica, pensamiento crítico, comunicación efectiva y gestión de equipos de alto rendimiento.' },
  { n: '02', title: 'Estrategia', text: 'Decisiones basadas en datos y modelos de negocio eficientes, escalables y sostenibles.' },
  { n: '03', title: 'Negocios en la era digital', text: 'Transformación digital, innovación y nuevas tecnologías con impacto real.' },
  { n: '04', title: 'Finanzas y competitividad', text: 'Gestión de recursos y desempeño financiero para crecer con eficiencia y rentabilidad.' },
]

export const faqs = [
  { q: '¿Qué es Enovus University?', a: 'Es una universidad estadounidense licenciada en el estado de Utah, con programas 100% online y en español. Forma parte de Grupo Enovus, con más de 13 años en educación online.' },
  { q: '¿Está acreditada?', a: 'Enovus University es una universidad nueva: está licenciada en Utah (EE.UU.) y tiene previsto iniciar su proceso de acreditación institucional en 2027. [CONFIRMAR: reconocimiento del título en Argentina].' },
  { q: '¿Qué diferencia hay entre tecnicatura, licenciatura y posgrado?', a: 'La tecnicatura (Associate) es de pregrado: 2 años y 1.400 horas, más corta y aplicada. La licenciatura (Bachelor) es la carrera de grado completa: 4 años y 2.600 horas. El posgrado (MBA y maestrías) es para quienes ya tienen un título de grado.' },
  { q: '¿Cuándo puedo empezar?', a: 'La Admisión 2027 tiene 5 ingresos al año y la cursada es bimestral, así que no tenés que esperar a marzo para empezar.' },
  { q: '¿Cómo es la modalidad?', a: 'Es 100% online y en español, con cursada bimestral y modelos flexibles para que puedas estudiar y trabajar a la vez.' },
]

export const provinces = ['Córdoba', 'Buenos Aires', 'CABA', 'Santa Fe', 'Mendoza', 'Tucumán', 'Otra provincia']
