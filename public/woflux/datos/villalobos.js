/* WoFlux · LIMPIEZA — club Villalobos. Las tareas, las zonas y la rotación son las de siempre (las del protocolo de julio de 2026);
   aquí no se nombra a ninguna marca ni empresa. */
(function () {
  var DUCHAS = { t: "Duchas: producto FRESC + bote dosificador + manguera azul", nota: "Rociar toda la ducha, dejar actuar de 10 a 15 minutos y aclarar sin dejar cercos" };
  window.CLUB = {
    club: "Villalobos",
    limpieza: "tu empresa de limpieza",
    movil: "+34 681 872 664",
    grupo: "el grupo de limpieza",
    inicioCiclo: "2026-07-06",
    mapa: { img: "img/plano-villalobos.webp", alto: 870, ancho: 1203 },
    turnos: {
      M: {
        nombre: "Mañana", horas: "",
        aviso: "Vestuario masculino: empezar <b>antes de las 06:30</b>. Producto FRESC + manguera azul: dejar actuar de 10 a 15 minutos antes de aclarar.",
        minimos: [
          { titulo: "Tour inicial de inspección", nota: "Lo primero al entrar: recorre TODO el club", tareas: [
            "Detectar incidencias: líquidos derramados, papeles, botellas vacías",
            "Revisar todos los dispensadores y reponer papel y líquido donde falte",
            "Vestuarios: cerrar taquillas abiertas y retirar objetos abandonados",
            { t: "Taquilla con candado (también las amarillas we-lock): FOTO y WhatsApp al club", nota: "El equipo lo gestiona al entrar, a las 09:00" }] },
          { titulo: "Recepción", tareas: ["Mesa y encimera", "Cristalería (vitrinas, mostrador)", "Polvo y huellas en superficies visibles"] },
          { titulo: "Zona vending", tareas: ["Rejilla de la máquina water station", "Cristalería de la tienda", "Polvo en altos de las máquinas"] },
          { titulo: "Pasillo principal y cardio", tareas: ["Mopa y fregado completo del pasillo", "Máquinas de cardio: limpiar las que tengan sudor o churretes"] },
          { titulo: "Abdominales y estiramientos", tareas: ["Quitar las pelusas", "Fregado rápido del suelo"] },
          { titulo: "Vestuario masculino", nota: "Empezar ANTES de las 06:30", tareas: [DUCHAS, "Lavabos y espejos", "Inodoros y urinarios", "Altos de taquillas (polvo)", "Suelo (con máquina si hay suciedad incrustada)"] },
          { titulo: "Vestuario femenino", nota: "Igual que el masculino", tareas: [DUCHAS, "Lavabos y espejos", "Inodoros", "Altos de taquillas (polvo)", "Suelo (con máquina si hay suciedad incrustada)"] },
          { titulo: "Báscula · Hidromasaje · Studio Bike · Posing", tareas: ["Fregado del suelo (en la misma pasada que el pasillo central)", "Sala de hidromasaje: repasar cristales si hay churretes", "Studio Bike: quitar el sudor de las bicicletas con paño desinfectante"] },
          { titulo: "Sala Pilates (actividades dirigidas)", nota: "Lista antes de las 9:30", tareas: ["Mopa y fregado del suelo", "Dejarla lista antes de la primera clase colectiva"] }
        ]
      },
      T: {
        nombre: "Tarde", horas: "",
        aviso: "En el pasillo, <b>solo mopa</b> (no fregar) · vestuarios en versión corta, sin manguera azul · vending, repaso rápido.",
        minimos: [
          { titulo: "Tour inicial de inspección", nota: "Lo primero al entrar", tareas: ["Detectar incidencias: líquidos, papeles, botellas vacías", "Revisar dispensadores y reponer donde falte", "Vestuarios: cerrar taquillas abiertas y retirar objetos"] },
          { titulo: "Recepción", tareas: ["Mesa, encimera y cristalería (repaso rápido)"] },
          { titulo: "Zona vending", nota: "Versión corta", tareas: ["Repaso rápido, sin pararse en la rejilla ni en la cristalería"] },
          { titulo: "Pasillo principal", nota: "Solo mopa: NO fregar, hay unas 1.000 entradas al día", tareas: ["Mopa del pasillo completo (NO fregar)"] },
          { titulo: "Abdominales y estiramientos", tareas: ["Quitar las pelusas", "Fregado rápido del suelo"] },
          { titulo: "Báscula · Hidromasaje · Studio Bike", tareas: ["Fregado del suelo", "Studio Bike: repasar bicicletas con paño"] },
          { titulo: "Vestuario masculino", nota: "Versión corta, sin manguera azul", tareas: ["Urinarios y WC fregados", "Lavabos y espejos repasados"] },
          { titulo: "Vestuario femenino", nota: "Versión corta, sin manguera azul", tareas: ["Inodoros fregados", "Lavabos y espejos repasados"] }
        ]
      }
    },
    zonas: [
      { nombre: "Musculación Libre", color: "#e3342f", espejos: true, suelo: "caucho", mas: ["Mancuernero: polvo en estructuras, soportes y superficies"] },
      { nombre: "Zona media de máquinas", color: "#2fbf71", espejos: false, suelo: "caucho" },
      { nombre: "Hammer", color: "#2f8fe3", espejos: false, suelo: "caucho" },
      { nombre: "Cross + Skill / Eleiko", color: "#ec3fb1", espejos: true, suelo: "caucho" },
      { nombre: "Musculación Guiada", color: "#2e8b8b", espejos: false, suelo: "claro" },
      { nombre: "Cardio", color: "#b4691f", espejos: false, suelo: "claro", pista: "Atención a las pantallas y debajo de las cintas" }
    ],
    domingo: { nombre: "Staff · Dirección · Pasillo de emergencia", color: "#8b93a7", tareas: ["Cuarto staff", "Oficina de dirección", "Pasillo de emergencia", "Repaso de la fachada exterior", "Cristales de la puerta de entrada"] },
    juntas: { dia: 3, titulo: "Miércoles · 2 operarias", texto: "LIMPIEZA INTEGRAL Y PROFUNDA DE LA ZONA: fregado de paredes, polvo en las zonas más altas y recovecos donde se acumule pelusa" },
    comunes: ["Aspirar huecos y bajos de máquinas (palo extensible para los recovecos)", "Máquinas: polvo en las zonas altas y desinfectar respaldos y asientos con el producto apropiado"],
    espejos: "Cristales y espejos en profundidad",
    suelos: { caucho: "Fregar el suelo de caucho con la máquina y su producto", claro: "Fregar el suelo blanco con la máquina · friegasuelos o lejía" }
  };
})();
