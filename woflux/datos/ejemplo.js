/* WoFlux · LIMPIEZA — los datos de UN club. limpieza.html (protocolo) y parte.html (parte de turno) se pintan con esto, así que
   para un club nuevo solo se copia este archivo con su nombre (datos/su-club.js) y se abre limpieza.html?club=su-club.
   Todo lo de aquí es inventado. */
window.CLUB = {
  club: "Club Ejemplo",
  limpieza: "Limpiezas Ejemplo",              // quién forma al personal de limpieza
  movil: "+34 600 000 000",                   // el del club, para avisar
  grupo: "Limpieza Club Ejemplo",             // el grupo de WhatsApp del parte
  inicioCiclo: "2026-07-06",                  // un LUNES: esa semana el lunes toca la zona 1
  turnos: {
    M: {
      nombre: "Mañana", horas: "05:00 a 10:30",
      aviso: "El vestuario masculino se empieza <b>antes de las 06:30</b>. Desinfectante en las duchas: dejar actuar de 10 a 15 minutos antes de aclarar.",
      minimos: [
        { titulo: "Vuelta de inspección", nota: "Lo primero al entrar, por todo el club", tareas: [
          "Mirar si hay líquidos derramados, papeles o botellas vacías",
          "Reponer papel y jabón en los dispensadores que lo necesiten",
          "Vestuarios: cerrar taquillas abiertas y retirar objetos olvidados",
          { t: "Taquilla con candado: foto y WhatsApp al club", nota: "La gestiona el equipo al entrar" }] },
        { titulo: "Recepción", tareas: ["Mesa y encimera", "Cristales del mostrador y de las vitrinas", "Polvo y huellas a la vista"] },
        { titulo: "Zona de vending", tareas: ["Rejilla de la fuente de agua", "Cristales de la tienda", "Polvo en lo alto de las máquinas"] },
        { titulo: "Pasillo principal y cardio", tareas: ["Mopa y fregado completo del pasillo", "Máquinas de cardio con marcas de sudor"] },
        { titulo: "Abdominales y estiramientos", tareas: ["Quitar las pelusas del suelo", "Fregado rápido"] },
        { titulo: "Vestuario masculino", nota: "Empezar antes de las 06:30", tareas: [
          { t: "Duchas: desinfectante, dejar actuar y aclarar", nota: "De 10 a 15 minutos, sin dejar cercos" },
          "Lavabos y espejos", "Inodoros y urinarios", "Polvo en lo alto de las taquillas", "Suelo (con máquina si hay suciedad incrustada)"] },
        { titulo: "Vestuario femenino", nota: "Igual que el masculino", tareas: [
          { t: "Duchas: desinfectante, dejar actuar y aclarar", nota: "De 10 a 15 minutos, sin dejar cercos" },
          "Lavabos y espejos", "Inodoros", "Polvo en lo alto de las taquillas", "Suelo (con máquina si hay suciedad incrustada)"] },
        { titulo: "Sala de ciclo", tareas: ["Fregar el suelo", "Repasar las bicicletas con paño desinfectante"] },
        { titulo: "Sala de clases", nota: "Lista antes de las 09:30", tareas: ["Mopa y fregado del suelo", "Dejarla lista antes de la primera clase"] }
      ]
    },
    T: {
      nombre: "Tarde", horas: "16:00 a 18:30",
      aviso: "En el pasillo, <b>solo mopa</b>: es hora punta y el suelo mojado es un riesgo. Los vestuarios y el vending, repaso rápido.",
      minimos: [
        { titulo: "Vuelta de inspección", nota: "Lo primero al entrar", tareas: [
          "Mirar si hay líquidos derramados, papeles o botellas vacías", "Reponer dispensadores",
          "Vestuarios: cerrar taquillas abiertas y retirar objetos olvidados"] },
        { titulo: "Recepción", tareas: ["Mesa, encimera y cristales (repaso)"] },
        { titulo: "Zona de vending", nota: "Solo un repaso", tareas: ["Repaso general, sin pararse en la rejilla"] },
        { titulo: "Pasillo principal", nota: "Solo mopa, sin fregar", tareas: ["Mopa del pasillo completo"] },
        { titulo: "Abdominales y estiramientos", tareas: ["Quitar las pelusas del suelo", "Fregado rápido"] },
        { titulo: "Sala de ciclo", tareas: ["Fregar el suelo", "Repasar las bicicletas"] },
        { titulo: "Vestuario masculino", nota: "Versión corta", tareas: ["Urinarios y WC", "Lavabos y espejos"] },
        { titulo: "Vestuario femenino", nota: "Versión corta", tareas: ["Inodoros", "Lavabos y espejos"] }
      ]
    }
  },
  // Zonas que van rotando: una al día, de lunes a sábado. `plano` = [x, y, ancho, alto] en el plano (960 × 380)
  zonas: [
    { nombre: "Peso libre", color: "#e5484d", espejos: true, suelo: "caucho", mas: ["Mancuerneros: estructura, soportes y superficies"], plano: [398, 176, 276, 190] },
    { nombre: "Fuerza guiada A", color: "#2fbf71", espejos: false, suelo: "caucho", plano: [14, 176, 184, 190] },
    { nombre: "Fuerza guiada B", color: "#3b8eea", espejos: false, suelo: "caucho", plano: [202, 176, 184, 190] },
    { nombre: "Zona funcional", color: "#d94fb0", espejos: true, suelo: "caucho", plano: [686, 176, 260, 190] },
    { nombre: "Cardio: cintas", color: "#16a3a3", espejos: false, suelo: "claro", plano: [222, 14, 224, 150] },
    { nombre: "Cardio: elípticas y bicis", color: "#f08c1a", espejos: false, suelo: "claro", plano: [450, 14, 224, 150] }
  ],
  // El domingo no rota: siempre lo mismo
  domingo: { nombre: "Zonas internas", color: "#8b93a7", tareas: ["Cuarto del equipo", "Oficina de dirección", "Pasillo de emergencia", "Fachada", "Cristales de la entrada"] },
  // El día que coinciden dos personas (0 domingo … 6 sábado)
  juntas: { dia: 3, titulo: "Hoy estáis las dos", texto: "Limpieza a fondo de la zona: paredes, partes altas y rincones donde se acumula pelusa" },
  // Lo que se hace en cualquier zona
  comunes: ["Aspirar huecos y debajo de las máquinas", "Máquinas: polvo de las partes altas y desinfectar asientos y respaldos"],
  espejos: "Cristales y espejos a fondo",
  suelos: { caucho: "Fregar el suelo de caucho con la máquina", claro: "Fregar el suelo claro con la máquina y friegasuelos" },
  resto: [[14, 14, 196, 150, "Recepción"], [686, 14, 260, 150, "Sala de clases"]]
};
