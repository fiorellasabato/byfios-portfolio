/* =========================================================================
   PACKAGING FOLIO — datos de cada pack (por número)
   Todo lo que figura acá está tomado de lo impreso en el propio pack.
   Campos (todos opcionales; los vacíos no se muestran):
     nombre, tipo, marca, breve (descripción corta), modelo, colores,
     caracteristicas: [ ... ], descripcion, rediseno (número del pack anterior que rediseña)
   Las imágenes de cada pack salen de assets/js/packaging-hojas.js (tools/troqueles.py).
   ========================================================================= */
window.PACK_INFO = {
  /* ——— 2026 ——— */
  112: {
    nombre: "Argos", tipo: "Auriculares in-ear", marca: "TUNE",
    breve: "Touch, 5 hs y conexión automática.",
    caracteristicas: ["Versión inalámbrica 6.0", "Rango hasta 10 m", "Caja de carga 250 mAh", "Frecuencia 20 Hz - 20 KHz", "Tiempo de carga hasta 1,5 h", "SBC high sound", "Deep bass", "Conexión automática", "Sensibilidad touch", "Batería hasta 5 hs", "Incluye auriculares + cable USB-C"]
  },
  113: {
    nombre: "Clip Ear 2B!", tipo: "Auricular open ear", marca: "TUNE",
    breve: "Sonido abierto, IPX4 y 5 hs.",
    caracteristicas: ["Versión inalámbrica 6.0", "Rango hasta 10 m", "Caja de carga 230 mAh", "Frecuencia 20 Hz - 20 KHz", "Tiempo de carga hasta 2 hs", "Sonido abierto", "Entrada USB-C", "Diseño ergonómico", "Sensibilidad touch", "Batería hasta 5 hs", "Waterproof IPX4", "Incluye auriculares + cable USB-C"]
  },
  114: {
    nombre: "QM", tipo: "Magnetic powerbank 5.000 mAh", marca: "TUNE",
    breve: "Carga inalámbrica de 15 W.",
    caracteristicas: ["Entrada tipo C: 5V-3A, 9V-2A", "Salida tipo C: 5V-3A, 9V-2.22A, 12V-1.67A", "Salida USB-A: 5V-3A, 5V-4.5A, 9V-2A, 12V-1.5A", "Inalámbrico: 5W / 7,5W / 10W / 15W", "Potencia hasta 22,5 W", "Material: aluminio", "Carga magnética", "Type C / USB", "Fuerte adherencia"]
  },
  115: {
    nombre: "QM", tipo: "Magnetic powerbank 10.000 mAh", marca: "TUNE", rediseno: 87,
    breve: "Carga inalámbrica de 15 W.",
    caracteristicas: ["Entrada tipo C: 5V=3A, 9V=2A, 12V=1.5A", "Salida tipo C: 5V=3A, 9V=2.23A, 12V=1.67A", "Inalámbrico: 5W / 7,5W / 10W / 15W", "Potencia hasta 22,5 W", "Material: aluminio", "Portable", "Carga rápida", "Tecnología PD + Q.C 3.0", "Diseño elegante", "Compatibilidad universal", "Conexión confiable", "Carga magnética", "Fuerte adherencia"]
  },
  116: {
    nombre: "Your phone deserves to shine", tipo: "Back pack para fundas", marca: "TUNE", rediseno: 117,
    breve: "Tinta holográfica total."
  },

  /* ——— 2025: con troquel ——— */
  122: { nombre: "Q2", tipo: "Powerbank + charger · 12.000 mAh", marca: "TUNE", breve: "Cargá todos tus dispositivos.", caracteristicas: ["12.000 mAh", "Enchufe de pared", "Portable", "Base de carga", "Carga turbo", "Carga simultánea", "Tecnología PD + Q.C 3.0", "Triple puerto de carga", "Indicador de batería", "Tres modos de carga"], rediseno: 38 },
  121: { nombre: "Zyr@", tipo: "Teclado plegable", marca: "TUNE", breve: "Teclado plegable con patrón pixelado.", colores: "Milk tea, rosa", caracteristicas: ["Energía 3.7V", "Versión wireless V5.0", "67 teclas", "Tiempo de espera 10 minutos", "Batería 150 mAh", "Distancia de transmisión hasta 15 m", "Ultra liviano", "Múltiple conexión", "Carga tipo C", "Diseño compacto"] },
  107: { nombre: "Colección Ñam-Ñam", tipo: "Mordedor coleccionable", marca: "TUNE", breve: "Mordedor coleccionable.", caracteristicas: ["6,1 × 12,3 cm"] },
  64: { nombre: "Colección Cristal", tipo: "Mordedor coleccionable", marca: "TUNE", breve: "Mordedor coleccionable.", caracteristicas: ["6,1 × 12,3 cm"] },
  63: { nombre: "TB2", tipo: "Intercomunicador", marca: "TUNE", breve: "Intercomunicador wireless para casco.", caracteristicas: ["Versión wireless 5.3", "Batería 1000 mAh", "Tiempo de carga hasta 2.5 hs", "Play time hasta 25 hs", "Distancia hasta 10 m", "Energía 5V", "Resistencia al agua IPX6", "Frecuencia 2.408-2480GHz", "Impedancia 32Ω", "Sensibilidad 115±3dB", "Adaptable", "Entrada USB-C", "Cancelación de ruido ambiental"], descripcion: "Intercomunicador Wireless para casco con sonido estéreo y micrófono condensador. Batería de larga duración, resistente al agua. Ideal para mantenerte conectado en ruta." },
  104: { nombre: "TB3", tipo: "Intercomunicador", marca: "TUNE", breve: "Hablá entre cascos sin usar las manos.", caracteristicas: ["Versión wireless 5.4", "Batería 1000 mAh", "Tiempo de carga hasta 2.5 hs", "Play time hasta 25 hs", "Distancia hasta 10 m", "Energía 5V", "Waterproof IPX6", "Frecuencia 2.408-2480GHz", "Impedancia 32Ω", "Sensibilidad 115±3dB", "Conexión dual simultánea", "Sonido estéreo", "Micrófono condensador", "Llamadas manos libres"], descripcion: "El TB3 permite hablar entre cascos, escuchar música y atender llamadas sin usar las manos. Con audio potente, conexión inalámbrica estable y batería de larga duración, es ideal para viajes en moto, incluso bajo lluvia." },
  110: { nombre: "E4", tipo: "Holder", marca: "TUNE", breve: "Brazo extensible y fijación segura.", caracteristicas: ["Fácil instalación", "Montaje antishock", "Material reforzado", "Bloqueo de seguridad", "Giro 360°", "Adaptable", "Brazo extensible", "Fijación segura"], descripcion: "Soporte con sistema de fijación segura y brazo extensible, compatible con celulares grandes. Su diseño envolvente y el cabezal giratorio garantizan estabilidad y comodidad en cada trayecto." },
  68: { nombre: "V9", tipo: "Cargador dual para moto", marca: "TUNE", breve: "Cargador dual con tapa protectora.", caracteristicas: ["Material ABS", "Entrada 10V-24V", "Salida USB-A 18 W", "Salida USB-C 36 W", "Doble puerto", "Material reforzado", "Protección contra sobrecarga", "Resistente a salpicaduras", "Encendido automático", "Carga rápida"], descripcion: "El cargador doble para moto tiene una instalación fácil en manubrio o retrovisor. Equipado con tapa protectora que enciende y apaga automáticamente el cargador, y sistema inteligente que ajusta la carga según tu dispositivo. Diseño resistente al agua y a las condiciones del camino." },
  95: { nombre: "E7", tipo: "Holder hermético", marca: "TUNE", breve: "Funda impermeable, IP67.", caracteristicas: ["Waterproof IP67", "Cierre hermético", "Pantalla operable", "Giro 360°", "Adaptable", "Fácil instalación", "Protección total", "Material reforzado"], descripcion: "Soporte con funda impermeable, adaptable a diferentes dispositivos. Protegé tu smartphone del agua, el polvo y los golpes, manteniéndolo siempre accesible durante el viaje." },
  85: { nombre: "E9", tipo: "Holder", marca: "TUNE", breve: "Soporte con amortiguador y cierre rápido.", caracteristicas: ["Montaje antishock", "Amortiguador de vibraciones", "Fácil instalación", "Material reforzado", "Adaptable", "Bloqueo de seguridad", "Giro 360°"], descripcion: "Soporte profesional con cierre rápido, amortiguador integrado y giro total. Compatible con celulares grandes, fabricado con materiales reforzados y adaptable para diferentes manubrios. Ideal para motos, bicis y cuatriciclos." },
  93: { nombre: "Speed", tipo: "Cargador rápido", marca: "TUNE", rediseno: 19, breve: "20 W, USB-C/USB, PD y QC 3.0.", caracteristicas: ["Entrada 3A", "Salida 20 W", "Puerto USB / USB-C", "Alta calidad y durabilidad", "Resistencia a altas temperaturas", "Alto rendimiento"] },
  88: { nombre: "Dash", tipo: "Cargador rápido", marca: "TUNE", breve: "20 W, USB-C/USB, PD y QC 3.0.", caracteristicas: ["Entrada 100-240V", "Salida USB-C hasta 20 W", "Salida USB-A hasta 18 W", "Puerto USB / USB-C", "2 puertos PD + QC3.0", "Alta durabilidad", "Resistencia al calentamiento", "Chip integrado, mayor eficiencia"] },
  69: { nombre: "Edge", tipo: "Cargador rápido múltiple", marca: "TUNE", breve: "65 W, Type-C, 2 PD y QC 3.0.", caracteristicas: ["Salida 12V", "Puerto USB / Type-C", "Capacidad 3.25A", "3 puertos 2PD + QC3.0", "Alta calidad y durabilidad", "Alto rendimiento"] },
  80: { nombre: "ION", tipo: "Kit premium turbo", marca: "TUNE", rediseno: 50, breve: "Evita la sobrecarga.", caracteristicas: ["35 W", "PD3.0 · QC3.0", "Entrada 3A", "Salida 5V", "Puertos USB / Type-C", "Largo del cable 120 cm", "Diámetro del cable OD 4.5 mm", "Material de policarbonato", "Transferencia de datos 3.0", "Luz LED", "Resistencia a altas temperaturas", "Alta calidad y durabilidad", "Carga rápida y segura", "Quick Charge 3.0", "Versiones USB-C y Lighting", "Incluye cargador y cable Type-C"], descripcion: "Cuando el dispositivo está completamente cargado, el modo lento cambia automáticamente y la fuente de alimentación baja es más segura." },
  105: { nombre: "Pop Phone", tipo: "Soporte para celular", marca: "TUNE", rediseno: 59, breve: "Pegá sobre tu celular, tablet o funda.", caracteristicas: ["Estilo", "Soporte", "Agarre"] },
  77: { nombre: "Anillo", tipo: "Ring holder · tune by Ringo", marca: "TUNE", breve: "Pegá sobre tu celular, tablet o funda.", caracteristicas: ["Soporte", "Agarre"] },
  103: { nombre: "Stickers", tipo: "Stickers 3D", marca: "TUNE", breve: "¡Pegalas donde quieras!", caracteristicas: ["En tu celular", "En tu notebook", "En tu termo"] },
  119: { nombre: "Plop", tipo: "Bolsa acuática", marca: "TUNE", breve: "Waterproof bag con cierre." },
  120: { nombre: "Charm", tipo: "Zipper-bag · línea accesorios summer", marca: "TUNE", breve: "Bolsa con cierre, dos medidas.", caracteristicas: ["60 × 101 mm", "60 × 125 mm"] },
  106: { nombre: "Universal", tipo: "Libreta", marca: "TUNE", breve: "Cierre magnético y porta tarjetas.", caracteristicas: ["Cierre magnético", "Porta tarjetas", "Protección 360°", "Seguridad completa", "Diseño elegante", "Materiales de calidad"] },
  84: { nombre: "No te límites", tipo: "Back pack para fundas · colección verano", marca: "TUNE", breve: "Usalo como quieras." },
  67: { nombre: "Road", tipo: "Cargador para auto", marca: "TUNE", breve: "30 W, PD y QC 3.0.", caracteristicas: ["Entrada 12-24V", "Salida USB-C 30 W", "Salida USB-A 18 W", "Material: PC a prueba de fuego", "Cable 1 m - OD 3.5 mm", "Carga rápida", "Carga optimizada", "Alto rendimiento", "Resistente a altas temperaturas"] },
  94: { nombre: "Axis", tipo: "Estación de carga", marca: "TUNE", breve: "Carga tres dispositivos a la vez.", caracteristicas: ["Material aluminio + ABS", "Entrada USB-C", "Salida celular hasta 15 W", "Salida auriculares 2.5 W", "Salida reloj 3 W", "Incluye cable", "Modo noche", "Carga rápida inteligente", "Base giratoria automática", "Diseño compacto", "Alineación magnética", "Seguridad térmica", "3 en 1: smartphone, auriculares, smartwatch"], descripcion: "Carga inalámbrica inteligente para tres dispositivos al mismo tiempo. Su base rotatoria automática se adapta al ángulo ideal para tu celular, con conexión magnética precisa para una experiencia sin esfuerzo. Ideal para escritorio o mesa de noche, con un diseño compacto, resistente y elegante en aluminio." },
  118: { nombre: "Hyper", tipo: "Estación de carga", marca: "TUNE", breve: "Carga hasta cuatro equipos.", caracteristicas: ["Entrada 9V-4A", "Salidas 5V-2A", "Potencia 10 W", "Material ABS + PC", "Cable 1 m", "Carga inalámbrica", "Carga múltiple", "Puerto de entrada", "Doble puerto de salida", "Smartphone, lápiz digital, smartwatch y auriculares"], descripcion: "La estación Hyper permite cargar varios dispositivos simultáneamente. Ofrece carga inalámbrica para hasta cuatro equipos: smartphone, lápiz digital, smartwatch y auriculares. Además, incluye dos puertos USB. *Requiere una fuente de energía QC2.0/QC3.0 para su funcionamiento." },
  65: { nombre: "Eco Case", tipo: "Pack para funda reciclable", marca: "TUNE", breve: "Funda 100% reciclable y reutilizable.", caracteristicas: ["A prueba de sudor", "Acabado mate", "Protección contra caídas", "Suavidad interna", "Composición reciclada", "Material texturado", "Pack 105 × 193 mm"], descripcion: "Funda fabricada en material eco-consciente y resistente, de alto rendimiento que combina protección contra golpes, un diseño delgado y una textura personalizable. Eco Case es 100% reciclable y reutilizable, no tóxica y segura." },
  82: { nombre: "Notebook Case", tipo: "Pack con cierre hermético para funda de notebook", marca: "TUNE", breve: "Protegé con onda." },
  79: { nombre: "T10", tipo: "Estabilizador selfie stick", marca: "TUNE", breve: "Selfie stick, estabilizador y trípode.", caracteristicas: ["Material aluminio + ABS", "Versión wireless 5.0", "Distancia de transmisión hasta 10 m", "Batería 1000 mAh", "Energía de carga 5V", "Tiempo de uso hasta 3 hs", "Cargador USB-C", "Rotación 360°", "Giro continuo 360°", "Seguimiento facial", "Brazo extensible", "Estabilizador automático", "Cámara con seguimiento integrado", "Control remoto desmontable"], descripcion: "El Estabilizador Selfie Stick T10 combina equilibrio, versatilidad y tecnología inteligente. Su estabilizador automático con seguimiento facial mantiene el teléfono nivelado, incluso en movimiento. Ideal para creadores de contenido, videollamadas y grabaciones sin necesidad de usar las manos." },
  73: { nombre: "T5", tipo: "Selfie stick", marca: "TUNE", breve: "Stick extensible hasta 113 cm.", caracteristicas: ["Material aluminio + ABS", "Versión wireless 5.2", "Longitud plegada 22 cm", "Longitud máxima extendida 113 cm", "Rotación de 360° y 270°", "Soporte triangular de 60°", "Trípode reforzado", "Obturador inalámbrico desmontable", "Doble posición"] },
  108: { nombre: "Mobile led light", tipo: "Luz led para celular", marca: "TUNE", breve: "Luz led con tres modos.", caracteristicas: ["Tres modos de luz", "Adaptable a trípodes", "Agarre para celulares", "Indicador de batería", "+/- intensidad", "Encendido / apagado / modos", "Carga micro USB y tipo C"] },
  97: { nombre: "R9", tipo: "Wireless microphone", marca: "TUNE", breve: "Micrófono con cancelación de ruido.", caracteristicas: ["Distancia hasta 7 m", "Voltaje de carga 4.8V - 5.4V", "Duración de batería hasta 4 hs", "Micrófono con cancelación de sonido", "Wireless 2.4G", "Puerto de carga tipo C", "Batería 60 mAh", "Frecuencia 20-20 kHz", "Versiones tipo C y Lightning", "Paravientos de micrófono", "Conexión estable y sin interferencias", "Alta sensibilidad"] },
  75: { nombre: "T6", tipo: "Selfie stick", marca: "TUNE", breve: "Stick con trípode y obturador.", caracteristicas: ["Material aluminio + ABS", "Soporte de montaje 5,9-8,0 cm", "Longitud plegada 21,5 cm", "Longitud extendida 73 cm", "Tamaño 21,5 × 3,8 × 3,2 cm", "Peso 155 g", "Trípode estable y reforzado", "Botón on/off", "Obturador inalámbrico", "Doble posición"], descripcion: "El Selfie Stick es compatible con Android 4.4 o superior, e iOS 5.1 o superior." },
  72: { nombre: "Soporte magnético", tipo: "Soporte para celular", marca: "TUNE", breve: "Ventosa y adhesión magnética.", caracteristicas: ["Ventosa", "Adhesión magnética", "Portable", "Utilizar solo en dispositivos con MagSafe"], descripcion: "Deslizar el botón hacia la derecha para adherir la ventosa. Despegar el brazo mecánico. Utilizar solo en dispositivos con MagSafe." },
  117: { nombre: "Your phone deserves to shine", tipo: "Back pack para fundas", marca: "TUNE", breve: "Tinta holográfica combinada." },

  /* ——— 2024 y 2025: nombre y tipo tal como figuran en el frente; marca solo si el logo se ve ——— */
  30: { nombre: "Fruit Sound", tipo: "Parlante inalámbrico", marca: "Spiker by TUNE", breve: "Con forma de fruta.", modelo: "F026", caracteristicas: ["Material plástico ABS", "Versión wireless v5.4", "Distancia hasta 10 m", "Altavoz 3W / 4Ω", "Batería 3,7V / 300 mAh", "Play time hasta 3 h"] },
  29: { nombre: "K12D-L", tipo: "Selfie stick", marca: "TUNE", breve: "Trípode con luz y control remoto.", caracteristicas: ["Material acero inoxidable", "Soporte de montaje 6,3-9 cm", "Longitud plegable 19,6 cm", "Longitud 107 cm", "Tamaño 52 × 34,3 × 196 mm", "Trae cable de carga", "Luz integrada", "Rotación 360°", "Plegable", "Wireless", "Resistente", "Compatible con iOS y Android"], rediseno: 5 },
  31: { nombre: "Pool Float", tipo: "Parlante inalámbrico", marca: "Spiker by TUNE", breve: "Flotante, waterproof IPX7.", modelo: "F26", caracteristicas: ["Material plástico", "Versión wireless 5.4", "Distancia hasta 10 m", "Altavoz 3W / 4Ω", "Batería 3,7V / 300 mAh", "Play time hasta 3 h", "Incluye USB", "Incluye inflador", "IPX7", "A prueba de agua"], rediseno: 6, descripcion: "El waterproof IPX7, permite que el parlante pool float pueda soportar la inmersión en agua hasta una profundidad de 1 mts, durante aproximadamente 30 minutos. Asegurando que puedas disfrutar de tu música favorita sin preocupaciones. Con su diseño atractivo, podrás añadir un toque divertido mientras explorás el mundo." },
  32: { nombre: "Colorbeat SP32", tipo: "Parlante", marca: "Spiker by TUNE", breve: "Parlante con luz LED, IPX6.", modelo: "VQ-SP32", caracteristicas: ["Material TPU + ABS", "Versión wireless v5.3", "Distancia hasta 10 m", "Altavoz 5W / 4Ω", "Batería 1500 mAh", "Play time hasta 3 hs", "Tiempo de carga 2 hs", "Luz LED", "USB", "Waterproof IPX6", "Tarjeta SD"] },
  33: { nombre: "E-1300", tipo: "Mouse inalámbrico", marca: "TUNE", breve: "Recargable, hasta 1600 DPI.", caracteristicas: ["Resolución 800-1200-1600 DPI", "Conexión 2,4 GHz + 5,1", "Cantidad de botones 4", "Distancia inalámbrica 10 metros", "Tamaño 113 × 57 × 25 mm", "Peso 68 g", "Voltaje CC 3,7V", "Corriente 20mA", "Recarga con cable micro USB", "Windows 7/8/10/11", "Mac OS 10 o posterior", "Confortable", "Gran precisión"], rediseno: 1 },
  124: { nombre: "Sparkle", tipo: "Smartwatch", marca: "TUNE", breve: "Pantalla 1.28\" full touch.", caracteristicas: ["Pantalla 1.28\" full touch", "Duración hasta 3 días", "Frecuencia cardíaca", "Pantalla táctil", "Varios modos deportivos", "Notificaciones, llamadas y mensajes", "Manual y app por código QR"] },
  123: { nombre: "QB", tipo: "Powerbank 5.000 mAh", marca: "TUNE", breve: "Compacto, salida 2.4A.", caracteristicas: ["5.000 mAh", "Doble puerto de carga", "Indicador de batería", "Type C / USB", "Salida 2.4A", "Entrada micro USB / type C", "Pack 173 × 91 × 25 mm"] },
  125: { nombre: "Funda para auriculares", tipo: "Funda para estuche de auriculares", marca: "TUNE", breve: "Protegé, decorá y personalizá.", caracteristicas: ["Protegé", "Decorá", "Personalizá"] },
  126: { nombre: "Fundas", tipo: "Back pack para fundas", marca: "TUNE", breve: "Protegé con onda." },
  127: { nombre: "Overlay", tipo: "Funda libreta para tablet", marca: "TUNE", breve: "Funda libreta magnética.", caracteristicas: ["Soporta polvo", "Riel deslizante 360°", "Auto-encendido inteligente", "Protección de cámara", "Soporte magnético", "Botones sensibles al tacto"], descripcion: "La funda Overlay de Nano TPU, combina diseño y funcionalidad al conectarse magnéticamente a un soporte estilo libreta. Con la posibilidad de ajustar la posición de tu tablet en tres diferentes ángulos, disfrutarás de una experiencia visual cómoda y personalizada en todo momento. Esta funda ofrece protección completa para los bordes, mientras que sus botones sensibles al tacto garantizan un uso fluido y preciso." },
  128: { nombre: "Shield", tipo: "Funda smart cover para tablet · teclado inalámbrico incluido", marca: "TUNE", breve: "Con teclado inalámbrico incluido.", caracteristicas: ["Teclado inalámbrico", "Protección 360°", "Se convierte en soporte", "Funcionalidad inteligente", "Diseño elegante", "Materiales de calidad", "Tiempo de carga hasta 3 horas", "Rango de alcance hasta 10 metros"], descripcion: "Elevá tu experiencia digital con la funda Shield, diseñada para ofrecer una protección de 360°. Su funcionalidad plegable la convierte fácilmente en un soporte para permitir una óptima y máxima visualización. Su teclado inalámbrico te ofrece una experiencia integral para realizar las actividades diarias desde la comodidad de tu Tablet." },
  34: { nombre: "QB", tipo: "Powerbank 10.000 mAh", marca: "TUNE", breve: "Doble puerto, salida 2.4A.", caracteristicas: ["10.000 mAh", "Doble puerto de salida", "Indicador de batería", "Salida 2.4A", "Entrada micro USB / type C", "Pack 173 × 91 × 25 mm"] },
  35: { nombre: "Q12", tipo: "Selfie stick · obturador inalámbrico", marca: "TUNE", breve: "Aluminio y trípode, 73 cm.", caracteristicas: ["Material aluminio + ABS", "Soporte de montaje 5,9-8,0 cm", "Longitud plegada 21,5 cm", "Longitud extendida 73 cm", "Tamaño 21,5 × 3,8 × 3,2 cm", "Peso 155 g", "Trípode", "Portable", "Obturador inalámbrico", "Doble posición", "Compatible con iOS / Android"], rediseno: 4 },
  36: { nombre: "QB", tipo: "Powerbank 20.000 mAh", marca: "TUNE", breve: "Triple puerto, salida 2.4A.", caracteristicas: ["20.000 mAh", "Triple puerto de carga", "Indicador de batería", "Type C / USB", "Salida 2.4A", "Entrada micro USB / type C", "Pack 173 × 91 × 35 mm"] },
  39: { nombre: "Hi10", tipo: "Auricular in-ear high definition · tipo C", marca: "TUNE", breve: "Auricular con cable tipo C.", modelo: "VQ-H52", caracteristicas: ["Impedancia 32Ω", "Sensibilidad 104dB±3dB", "Respuesta de frecuencia 20Hz-20KHz", "Puerto type c 3.5mm", "Diámetro 10 mm", "Potencia del altavoz 5W", "Sonido HD", "Micrófono", "Control de volumen"] },
  37: { nombre: "Kit Fast", tipo: "Kit cargador y cable", marca: "TUNE", breve: "2 USB y cable de 1 m.", modelo: "VQ-T23", colores: "Rosa, blanco, negro", caracteristicas: ["Salida 5V", "Puerto 2 USB", "Largo 1 m", "Capacidad 2.4A", "Diámetro del cable OD3.5mm", "Carga rápida", "Protección segura", "Protección de batería", "Alto rendimiento"], descripcion: "La protección contra alto voltaje actúa como un escudo ante posibles fluctuaciones eléctricas. Su diseño eficiente aprovecha al máximo la energía, brindando una carga rápida sin comprometer la calidad ni la seguridad." },
  38: { nombre: "Q2", tipo: "Powerbank + charger · 12.000 mAh", marca: "TUNE", breve: "Powerbank y cargador en uno.", caracteristicas: ["12.000 mAh", "Enchufe de pared", "Portable", "Base de carga", "Carga turbo", "Carga simultánea", "Carga rápida PD + Q.C 3.0", "Triple puerto de carga", "Indicador de batería", "Tres modos de carga"] },
  40: { nombre: "Bubble", tipo: "Smartwatch", marca: "TUNE", breve: "Pantalla 1.83\" full touch.", caracteristicas: ["Pantalla 1.83\" full touch", "Duración hasta 2 días", "Pantalla táctil", "Frecuencia cardíaca", "Varios modos deportivos", "Notificaciones, llamadas y mensajes", "Manual y app por código QR"] },
  41: { nombre: "Hi6!", tipo: "Auricular in-ear high definition", marca: "TUNE", breve: "Sonido HD, micrófono y volumen.", modelo: "VQ-H35", caracteristicas: ["Impedancia 32Ω", "Sensibilidad 97dB±3dB", "Respuesta de frecuencia 20Hz-20KHz", "Puerto auxiliar 3.5mm", "Sonido HD", "Micrófono", "Control de volumen"] },
  42: { nombre: "Nexus", tipo: "Smartwatch", marca: "TUNE", breve: "Pantalla 2.04\" AMOLED.", caracteristicas: ["Pantalla 2.04\" AMOLED", "Duración 7 días (*)", "Llamadas inalámbricas", "Resistente al agua", "Pantalla táctil", "Varios modos deportivos", "Notificaciones, llamadas y mensajes", "Manual y app por código QR"], descripcion: "(*) El tiempo de duración de la batería puede variar según el uso." },
  43: { nombre: "Hi5!", tipo: "Auricular in-ear high definition", marca: "TUNE", breve: "Sonido HD, micrófono y volumen.", modelo: "VQ-H24", caracteristicas: ["Impedancia 16Ω", "Sensibilidad 97dB±3dB", "Respuesta de frecuencia 20Hz-20KHz", "Puerto auxiliar 3.5mm", "Sonido HD", "Micrófono", "Control de volumen"] },
  44: { nombre: "Orbit", tipo: "Smartwatch", marca: "TUNE", breve: "GPS y pantalla 1.43\" AMOLED.", modelo: "VQ-SM04", caracteristicas: ["Pantalla 1.43\" AMOLED", "GPS", "Duración 7 días", "Llamadas inalámbricas", "Frecuencia cardíaca", "Resistencia al agua 5ATM", "Manual y app por código QR"] },
  45: { nombre: "Heaven", tipo: "Auricular vincha inalámbrico", marca: "TUNE", breve: "Plegable, HiFi sound y pure bass.", modelo: "BT200", caracteristicas: ["Rango de alcance hasta 10 m", "Tamaño 40 mm", "Impedancia 32Ω", "Sensibilidad 108dB +/-3dB", "Frecuencia 20Hz-20kHz", "Batería 150mAh", "Play time hasta 5 horas", "Wireless", "Micro SD play", "FM radio", "Micrófono integrado", "USB cable"], descripcion: "Equipados con batería recargable, los auriculares Heaven permiten disfrutar de horas de música y llamadas sin interrupciones. Su diseño ligero y plegable los convierte en el compañero perfecto para llevar a todas partes. Para mayor versatilidad, cuenta con cable de audio desmontable. Además, con su función de llamadas manos libres y control de voz, la comunicación nunca será un problema." },
  46: { nombre: "Infinity Plus", tipo: "Smartwatch", marca: "TUNE", breve: "Pantalla 1.43\" AMOLED.", caracteristicas: ["Pantalla 1.43\" AMOLED", "Duración hasta 7 días", "Llamadas wireless", "Resistente al agua", "Pantalla táctil", "Varios modos deportivos", "Notificaciones, llamadas y mensajes", "Manual y app por código QR"] },
  47: { nombre: "Bop", tipo: "Auriculares vincha con cable", marca: "TUNE", breve: "¡Divertite con Bop!", colores: "Negro, rosa", caracteristicas: ["Altavoz 40 mm", "Rango de frecuencia 20-2000Hz", "Sensibilidad 105dB±3dB", "Cable auxiliar 3.5mm", "Impedancia 32Ω±15%", "Longitud del cable 1.2 m", "Micrófono integrado"], rediseno: 10, descripcion: "Sumergite en un mundo lleno de sonidos emocionantes y graves profundos que harán vibrar tus sentidos. Nuestro auricular con cable, combina un diseño colorido y divertido con una calidad de sonido excepcional. Ya sea que estés disfrutando de tus canciones favoritas, viendo películas o jugando, nuestro auricular con cable te sumergirá en un mundo de entretenimiento sin límites." },
  48: { nombre: "Colorbeat SP02", tipo: "Parlante", marca: "Spiker by TUNE", breve: "Parlante con luces LED, IPX6.", caracteristicas: ["Versión wireless v5.3", "Distancia hasta 10 m", "Altavoz 10W × 2 / 4Ω", "Batería 5V / 3000 mAh", "Play time hasta 5 hs", "Luz LED", "Waterproof IPX6", "Potencia 20W", "USB", "Tarjeta SD"], descripcion: "Equipado con una potente batería de litio de 3000 mAh, ColorBeat SP02 te permite disfrutar de hasta 5 horas de reproducción ininterrumpida. Sus luces LED bailarán al ritmo de la música, creando un ambiente vibrante y lleno de energía. Su diseño compacto con correa te invitará a llevarlo a todas partes, pudiendo disfrutarlo al aire libre gracias a su resistencia IPX6. Disfrutá de un sonido estéreo envolvente que incluye conexión en serie (1+1), lo que permite enlazarlo en simultáneo con otros dispositivos." },
  49: { nombre: "Apolo", tipo: "Auriculares in-ear TWS", marca: "TUNE", breve: "Inalámbricos con correa incluida.", caracteristicas: ["Versión V5.3", "Tiempo de carga del auricular 1.5 h", "Rango de alcance 10 m", "Duración de batería 5 hs", "Impedancia 32Ω", "Sensibilidad 90±4dB", "Frecuencia 20Hz-20KHz", "Sonido estéreo", "Estuche de carga", "iOS / Android", "Correa incluida", "Touch control"] },
  50: { nombre: "ION", tipo: "Kit premium turbo · Lighting", marca: "TUNE", breve: "Kit turbo de 35 W, PD 3.0 y QC 3.0.", caracteristicas: ["Salida 5V", "Puertos USB / Type-C", "Largo 120 cm", "Capacidad 3A", "Diámetro del cable OD 4.5 mm", "Luz LED", "Resistencia a altas temperaturas", "Transferencia de datos USB 3.0", "Alta calidad y durabilidad", "Carga rápida segura", "Quick Charge 3.0", "PD 3.0 · 35W"], rediseno: 8, descripcion: "El control inteligente evita la sobrecarga. Cuando el dispositivo está completamente cargado, el modo lento cambia automáticamente y la fuente de alimentación baja es más segura." },
  51: { nombre: "Drumbeat F38", tipo: "Parlante", marca: "Spiker by TUNE", breve: "Parlante compacto, 6 hs de play time.", modelo: "F38", caracteristicas: ["Material plástico", "Versión de wireless v5.4", "Distancia hasta 5 m", "Altavoz 3W / 4Ω", "Batería 3.7V / 1200 mAh", "Play time hasta 6 hs"] },
  52: { nombre: "Zerox", tipo: "Control inalámbrico", marca: "TUNE", breve: "Play without limits.", caracteristicas: ["Conexión con smartphone, laptop y consolas", "Indicadores LED de carga", "Cable micro USB incluido"], descripcion: "Zerox es un control inalámbrico, el cual podés conectar con múltiples dispositivos, tales como smartphone, laptop y consolas de videojuego. Incluye indicadores LED que te permiten visualizar el estado de carga, y así saber cuándo está listo para jugar. Trae cable micro USB para una carga segura." },
  53: { nombre: "Acquabeat F122", tipo: "Parlante sumergible", marca: "Spiker by TUNE", breve: "Parlante sumergible IPX7.", modelo: "F122", caracteristicas: ["Material plástico y silicona", "Versión de wireless v5.4", "Distancia hasta 10 m", "Altavoz 10W / 4Ω", "Batería 3.7V / 2000 mAh", "Play time hasta 8 hs", "IPX7 waterproof", "Profundidad hasta 1 m", "Inmersión hasta 30 min"], descripcion: "El parlante Acquabeat F122 cuenta con certificación IPX7, asegurando que puedas disfrutar de tu música sin preocupaciones, pudiendo sumergirlo en agua hasta 30 minutos a una profundidad de 1 metro." },
  54: { nombre: "Soporte ventosa", tipo: "Soporte para auto", marca: "TUNE", breve: "Súper adherente.", caracteristicas: ["Seguro", "Universal", "Giro 360°", "Ajustable", "Rotación de 360°, ajustable a la mayoría de los smartphones", "Súper adherente, para usar en el auto o en el hogar", "Máximo agarre en tu celular, hecho con goma de máxima resistencia", "Fácil colocación"] },
  55: { nombre: "Acquabeat F132", tipo: "Parlante", marca: "Spiker by TUNE", breve: "Waterproof IPX7, USB y SD.", modelo: "F132", caracteristicas: ["Material plástico", "Versión de wireless v5.4", "Distancia hasta 10 m", "Altavoz 5W / 4Ω", "Batería 3.7V / 1200 mAh", "Play time hasta 3 hs", "USB", "Tarjeta SD", "Waterproof IPX7"] },
  56: { nombre: "2 en 1", tipo: "Soporte para auto", marca: "TUNE", breve: "Para ventilación o ventosa.", caracteristicas: ["Uso ventosa", "Uso ventilación", "Rotación 360°", "Ajustable", "Fácil colocación"], descripcion: "Este soporte de auto 2 en 1 te da la opción de colocarlo en la ventilación o utilizar su ventosa. Combina funcionalidad y diseño para ofrecerte una herramienta indispensable en tu día a día." },
  57: { nombre: "Drumbeat F319", tipo: "Parlante", marca: "Spiker by TUNE", breve: "Parlante con 2 altavoces, 4000 mAh.", modelo: "F319", caracteristicas: ["Material plástico ABS", "Versión de wireless v5.4", "Distancia hasta 10 m", "Altavoz 2 × 8W / 4Ω", "Batería 3.7V / 4000 mAh", "Play time hasta 4 horas", "Tarjeta SD", "USB", "Correa", "Cable AUX"], descripcion: "Preparate para una experiencia sonora sin igual con el parlante Drumbeat F319. Este parlante es compatible con tarjetas SD y USB, ofreciendo versatilidad en tus opciones de reproducción. Gracias a sus 2 altavoces y su poderosa batería de 4000mAh asegura de 4 horas de reproducción continua." },
  58: { nombre: "Soporte de escritorio", tipo: "Soporte plegable", marca: "TUNE", breve: "Plegable, rotación 360°.", caracteristicas: ["Plegable", "Estabilidad completa", "Ajuste libre de ángulo", "Antideslizante", "Rotación de 360°", "Bordes redondeados", "All in one transportable"], descripcion: "El soporte plegable de escritorio, ofrece una combinación perfecta de funcionalidad y estilo. Su diseño antideslizante con ajuste libre de ángulo, garantiza una experiencia de visualización cómoda y sin preocupaciones en cualquier superficie. Sus bordes y esquinas redondeadas protegen los dispositivos de posibles daños, mientras que la rotación de 360° brinda la flexibilidad necesaria para adaptar el dispositivo a cualquier posición." },
  59: { nombre: "Pop Phone", tipo: "Soporte para celular", marca: "TUNE", breve: "Pegá sobre tu celular, tablet o funda.", caracteristicas: ["Retraíble", "Expandible", "Personalización", "Función de soporte", "Mejor agarre", "Materialidad poliuretano termoplástico", "Pack por 1 unidad"] },
  60: { nombre: "Flash", tipo: "Kit cargador y cable Lighting", marca: "TUNE", breve: "Kit de 3.1A y 15.5 W.", caracteristicas: ["Salida 5V", "Puerto 2 USB", "Largo del cable 125 cm", "Capacidad 3.1A · 15.5W", "Entrada 180V-240V · 50/60Hz · 0.8A", "Antideslizante", "Protección térmica"], rediseno: 28, descripcion: "La carga de 3.1A garantiza un rendimiento óptimo mientras protege tus dispositivos contra sobrecalentamientos. Diseñado con un revestimiento antideslizante y equipado con protección térmica, brinda una conexión estable y segura en todo momento." },
  61: { nombre: "Horizon", tipo: "Smartwatch", marca: "TUNE", breve: "Pantalla 1.43\" full touch.", modelo: "VQ-SM03", caracteristicas: ["Pantalla 1.43\" full touch", "Duración 5 días", "Llamadas inalámbricas", "Frecuencia cardíaca", "IP68", "Pantalla táctil", "Varios modos deportivos", "Notificaciones, llamadas y mensajes", "Manual y app por código QR"] },
  62: { nombre: "Tempered Plus", tipo: "Vidrio templado", marca: "TUNE", breve: "Absorción magnética.", caracteristicas: ["Anti-shock", "Absorción magnética", "Anti oleosidad", "Suave al tacto", "Cobertura total", "Adhesión perfecta", "Espesor 0.3 mm · calidad 9H", "Transparencia perfecta"], rediseno: 27 },
  66: { nombre: "Trip", tipo: "Cargador para auto", marca: "TUNE", breve: "PD, QC 3.0 y 38 W, con cable.", caracteristicas: ["Entrada 12-24V", "Salida USB-C 20W", "Salida USB-A 18W", "Material PC a prueba de fuego", "Cable de 1 m · OD 3.5 mm", "Dos puertos USB-C / USB", "Incluye cable USB-C / Type C o USB-C / Lighting", "Carga rápida", "Carga optimizada", "Alto rendimiento", "Resistente a altas temperaturas", "PD · QC 3.0 · 38W"] },
  74: { nombre: "Smart Ring", tipo: "Anillo inteligente", marca: "TUNE", breve: "Acero inoxidable, apto natación.", caracteristicas: ["Versión wireless 5.2", "Batería 18 mAh", "Tiempo de carga hasta 1.5 h", "Tiempo de uso hasta 7 días", "Material acero inoxidable", "Temperatura corporal", "Ciclo menstrual", "Presión arterial", "Medición de oxígeno", "Contador de pasos", "Sensor cardíaco", "Apto natación", "Contador de calorías"] },
  76: { nombre: "Soporte plegable", tipo: "Soporte · regalo corporativo", marca: "TUNE", breve: "Extendible, con base firme.", caracteristicas: ["Extendible", "Base firme", "Antideslizante", "Ángulo 0-135°"] },
  78: { nombre: "V8", tipo: "Multi charger", marca: "TUNE", breve: "Cargador para moto con encendedor.", modelo: "YF-325", caracteristicas: ["Material ABS", "Entrada 10V-24V", "Salida USB-A 18 W", "Salida USB-C 36 W", "Carga rápida", "Encendedor incluido", "Doble puerto", "Material reforzado", "Voltímetro digital"], descripcion: "Cargador multifunción para moto, con encendedor integrado, doble salida USB + Tipo C y voltímetro digital. Se instala en manubrios de distintos tipos o retrovisores. Su cubierta protectora y diseño compacto lo hacen ideal para rutas y uso diario." },
  81: { nombre: "Hallow", tipo: "Auricular vincha", marca: "TUNE", breve: "Plegable, HiFi sound y pure bass.", modelo: "VQ-B03", colores: "Negro, blanco", caracteristicas: ["Versión inalámbrica 5.4+EDR", "Batería 200 mAh", "Tiempo de carga hasta 1,5 hs", "Play time hasta 8 hs", "Distancia 10 m", "Potencia 5W × 2", "Frecuencia 20Hz-20kHz", "Impedancia 32Ω", "Sensibilidad 110 ± 3 dB a 1 kHz", "Batería recargable", "Vincha ajustable", "HiFi sound", "Pure bass"], descripcion: "Equipados con batería recargable, los auriculares Hallow permiten disfrutar de horas de música y llamadas sin interrupciones. Su diseño ligero y plegable los convierte en el compañero perfecto para llevar a todas partes. Para mayor versatilidad, cuenta con cable de audio desmontable. Además, con su función de llamadas manos libres y control de voz, la comunicación nunca será un problema." },
  83: { nombre: "Foresty", tipo: "Auricular inalámbrico infantil", marca: "TUNE", breve: "Coleccionables Max y Pepy.", modelo: "G05D", caracteristicas: ["Versión wireless 5.4", "Distancia hasta 10 metros", "Play time hasta 5 horas", "Batería auricular 30 mAh", "Batería estuche 200 mAh", "Tiempo de carga hasta 1 hora", "Entrada de carga USB-C", "Controles táctiles", "Frecuencia 20Hz-20kHz", "Compatibilidad iOS y Android", "Sonido estéreo", "Emparejamiento automático", "Almohadillas de goma", "¡Incluye correa!", "¡Coleccionalos!"] },
  86: { nombre: "ZEY-1", tipo: "Teclado plegable", marca: "TUNE", breve: "Inalámbrico, 67 teclas.", colores: "Negro, blanco", caracteristicas: ["Energía 3.7V", "Versión wireless V5.0", "67 teclas", "Tiempo de espera 10 minutos", "Batería 150 mAh", "Distancia de transmisión hasta 15 m", "Ultra liviano", "Múltiple conexión", "Carga tipo C", "Diseño compacto"] },
  87: { nombre: "QM", tipo: "Magnetic powerbank 10.000 mAh", marca: "TUNE", breve: "10.000 mAh con carga inalámbrica.", modelo: "P27", caracteristicas: ["Entrada tipo C 5V-3A, 9V-2A", "Salida tipo C 5V-3A, 9V-2.22A, 12V-1.67A", "Salida USB-A 5V-3A, 5V-4.5A, 9V-2A, 12V-1.5A", "Inalámbrico 5W / 7,5W / 10W / 15W", "Potencia hasta 22,5 W", "Material aluminio", "Carga magnética", "Type C / USB", "Fuerte adherencia", "Portable", "Carga rápida", "Tecnología PD + Q.C 3.0", "Diseño elegante", "Compatibilidad universal", "Conexión confiable"] },
  89: { nombre: "Tech d", tipo: "Cable USB-C · 100 W", marca: "TUNE", breve: "Carga turbo y 20 Gbps.", modelo: "VQ-D41", caracteristicas: ["USB-C / Type C", "USB-C / Lighting", "Transferencia 20 Gbps", "Carga turbo", "USB 3.2", "Diámetro OD5.0 mm", "Resolución 8K / 60Hz / Cinema", "Aluminio y trenzado", "5A", "1 m"] },
  90: { nombre: "Tech b", tipo: "Cable USB · 10 W", marca: "TUNE", breve: "Cable de carga de 2A.", caracteristicas: ["USB / Type C", "USB / Lighting", "Material resistente", "Cable de carga de 2A", "Compatible con múltiples dispositivos", "1 m"] },
  91: { nombre: "Tech c", tipo: "Cable USB-C to L · 30 W", marca: "TUNE", breve: "Trenzado, carga rápida.", modelo: "VQ-D13", caracteristicas: ["USB-C / Type C", "USB-C / Lighting", "Carga rápida", "USB 2.0", "Material trenzado", "Compatible con múltiples dispositivos", "3A", "1 m"] },
  92: { nombre: "EOS", tipo: "Auricular inalámbrico", marca: "TUNE", breve: "Estuche con pantalla táctil a color.", modelo: "TP100", caracteristicas: ["Versión wireless V5.4", "Tiempo de carga hasta 1.5 hs", "Play time hasta 6 hs", "Impedancia 16Ω", "Batería 500 mAh", "Frecuencia 20Hz-20kHz", "Distancia hasta 10 m", "Resistencia al agua IPX6", "Cargador USB-C", "Incluye cable y manual", "Bajos fuertes", "Indicador de batería", "Sonido espacial dinámico", "Cancelación de ruido de mic", "Pantalla táctil"], descripcion: "EOS combina tecnología avanzada con una experiencia inmersiva única, gracias a su estuche con pantalla táctil a color, te permite controlar funciones clave. Un nuevo estándar en auriculares smarts, interfaz táctil, máxima autonomía y sonido envolvente." },
  96: { nombre: "Nimbus", tipo: "Smartwatch", marca: "TUNE", breve: "Pantalla 1.83\" y llamadas.", modelo: "VQ-SM02", colores: "Azul, negro, rosa", caracteristicas: ["Pantalla 1.83\" full touch", "Duración hasta 7 días", "Pantalla táctil", "Llamadas inalámbricas", "Frecuencia cardíaca", "Varios modos deportivos", "Resistencia al agua IP68"] },
  98: { nombre: "Lumina", tipo: "Auriculares earbuds ANC + ENC", marca: "TUNE", breve: "Con cancelación de ruido.", modelo: "BH101", caracteristicas: ["Versión 5.3", "Rango de alcance 10 m", "Caja de carga 300 mAh", "Frecuencia 20Hz-20kHz", "Tiempo de carga 2 horas", "Incluye cable", "Duración de hasta 5 hs", "Cancelación de ruido ambiental", "Indicador batería LED", "Conexión V5.3", "Sensor táctil", "Micrófono incorporado", "Carga tipo C"] },
  99: { nombre: "A!", tipo: "Auricular open-ear · tecnología OWS", marca: "TUNE", breve: "Open-ear con transmisión ósea.", modelo: "T80", caracteristicas: ["Batería de la caja 450 mAh", "Tiempo de carga hasta 2 h", "Tiempo de uso hasta 5 h", "Impedancia 20Ω", "Distancia hasta 10 m", "Cargador USB-C", "Versión wireless 6.0", "Resistencia al agua IPX6", "Incluye cable y manual", "Alto rendimiento", "Play time hasta 10 h", "Diseño ergonómico", "Indicador de batería", "Transmisión ósea"], descripcion: "Los auriculares A! con su diseño tipo Open-Ear se adapta cómodamente a tu oreja transmitiendo por el canal óseo aquello que estés sintonizando, brindándote comodidad total sin aislarte del entorno. Este diseño ergonómico y ajuste seguro hacen que sean ideales para tu ritmo diario, entrenamiento o desplazamientos." },
  100: { nombre: "BH32 · Corporate gift", tipo: "Auricular ANC + ENC", marca: "TUNE", breve: "Regalo corporativo del BH32.", modelo: "BH32", caracteristicas: ["Conexión V5.3", "Sensor táctil", "Carga tipo C", "Duración de hasta 5 hs", "Cancelación de ruido", "Indicador batería LED", "Micrófono incorporado"] },
  101: { nombre: "Boreal", tipo: "Auriculares in-ear ANC + ENC", marca: "TUNE", breve: "Con cancelación de ruido.", modelo: "BH32", caracteristicas: ["Versión 5.3", "Rango de alcance 10 m", "Caja de carga 300 mAh", "Frecuencia 20Hz-20kHz", "Tiempo de carga 2 horas", "Incluye cable", "Duración de hasta 5 hs", "Cancelación de ruido", "Indicador batería LED", "Conexión V5.3", "Sensor táctil", "Micrófono incorporado", "Carga tipo C"] },
  102: { nombre: "B!", tipo: "Auricular open-ear clip · tecnología OWS", marca: "TUNE", breve: "Open-ear clip con transmisión ósea.", modelo: "TZ18", caracteristicas: ["Batería de la caja 250 mAh", "Tiempo de carga hasta 1.5 h", "Tiempo de uso hasta 5 h", "Distancia hasta 10 m", "Cargador USB-C", "Versión wireless 6.0", "Frecuencia 50Hz-15kHz", "Incluye cable y manual", "Alto rendimiento", "Play time hasta 5 h", "Diseño ergonómico", "Clip design", "Transmisión ósea", "Touch control"], descripcion: "Los auriculares B! con su diseño tipo Open-Ear Clip se adapta cómodamente a tu oreja transmitiendo por el canal óseo aquello que estés sintonizando, brindándote comodidad total sin aislarte del entorno. Este diseño ergonómico y ajuste seguro hacen que sean ideales para tu ritmo diario, entrenamiento o desplazamientos." },
  109: { nombre: "Colorbeat JK27", tipo: "Parlante", marca: "Spiker by TUNE", breve: "Parlante portátil, IPX5.", modelo: "KA5", caracteristicas: ["Versión wireless V5.3", "Tiempo de carga hasta 4 hs", "Play time hasta 8 hs", "Potencia 10W × 2", "Batería 2400 mAh", "Frecuencia 60Hz-18kHz", "Distancia hasta 10 m", "Resistencia al agua IPX5", "2 bocinas y 2 diagramas", "Incluye manual y cable", "Luz LED", "Sonido envolvente", "Tarjeta SD"], descripcion: "El Colorbeat JK27 está diseñado para que disfrutes tu música donde quieras. Su base antideslizante y anti-impacto, lo hace ideal para usar en movimiento, y su resistencia al agua IPX5 lo hace perfecto para exteriores. Disfrutá de un sonido estéreo envolvente que incluye conexión en serie (1+1), lo que permite enlazarlo en simultáneo con otros dispositivos." },
  111: { nombre: "Colorbeat JL84", tipo: "Parlante", marca: "Spiker by TUNE", breve: "Parlante portátil, IPX5.", modelo: "KA9", caracteristicas: ["Material TPU + ABS", "Versión wireless V5.3", "Distancia hasta 10 m", "Frecuencia 60Hz-18kHz", "Altavoz 15W / 3Ω", "Batería 1800 mAh", "Play time hasta 5 hs", "Tiempo de carga hasta 4 hs", "Resistencia al agua IPX5", "Frecuencia equilibrada", "Sonido envolvente", "Audio inmersivo", "Luz LED", "Tarjeta SD"] },
  /* ——— 2023 ——— */
  1: {
    nombre: "E-1300",
    tipo: "Mouse inalámbrico",
    marca: "TUNE",
    breve: "Plug & play y recargable.",
    colores: "Negro, blanco",
    caracteristicas: ["Resolución 800-1200-1600 DPI", "Conexión 2,4 GHz + BT 5.1", "4 botones", "Distancia inalámbrica 10 m", "Tamaño 113 × 57 × 25 mm", "Peso 68 g", "Voltaje CC 3,7 V", "Corriente 20 mA", "Batería recargable", "Carga por cable micro USB", "Windows 2000 / XP / 2003 / Vista / Win 7 / 8 / 10 / 11", "Mac OS 10 o posterior"]
  },
  2: {
    nombre: "Wave",
    tipo: "Parlante inalámbrico",
    marca: "Spiker",
    breve: "Parlante con luces audiorítmicas.",
    modelo: "F322",
    caracteristicas: ["Versión V5.3", "Distancia inalámbrica 10 m", "Potencia 5 W", "Batería 1500 mAh", "Hasta 4 hs", "USB", "Radio FM", "Tarjeta extraíble", "A prueba de agua", "Incluye correa de viaje desmontable"]
  },
  3: {
    nombre: "T70",
    tipo: "Gaming mouse",
    marca: "TUNE",
    breve: "Mouse gamer con luces RGB, 7200 DPI.",
    caracteristicas: ["Transmisor óptico para juegos de gama alta", "6 resoluciones ajustables hasta 7200 DPI", "Efecto de luz de respiración LED RGB", "Diseño ergonómico para jugadores profesionales", "8 botones", "Textura 3D antideslizante", "Tamaño L145 × W81 × H42 mm", "Peso 135 g ± 5 g", "Conexión USB", "Cable de 1,8 m", "Plug and play"]
  },
  4: {
    nombre: "Q12",
    tipo: "Selfie stick · obturador inalámbrico",
    marca: "TUNE",
    breve: "Stick de 73 cm con trípode.",
    caracteristicas: ["Material aluminio + ABS", "Soporte de montaje 5,9-8,0 cm", "Longitud plegada 21,5 cm", "Longitud extendida 73 cm", "Tamaño 21,5 × 3,8 × 3,2 cm", "Peso 155 g", "Batería CR1632 (reemplazable)", "Trípode", "Portable", "Doble posición", "Compatible con iOS / Android"]
  },
  5: {
    nombre: "K12D-L",
    tipo: "Selfie stick",
    marca: "TUNE",
    breve: "Con luz integrada y rotación 360°.",
    caracteristicas: ["Material acero inoxidable", "Soporte de montaje 6,3-9 cm", "Longitud plegable 19,6 cm", "Longitud 107 cm", "Tamaño 52 × 34,3 × 196 mm", "Batería CR1632 (reemplazable)", "Wireless", "Resistente", "Compatible con iOS y Android"]
  },
  6: {
    nombre: "Pool Float",
    tipo: "Parlante inalámbrico",
    marca: "Spiker",
    breve: "Parlante flotante, waterproof IPX67.",
    modelo: "F-26",
    caracteristicas: ["Wireless JL5.3", "Parlante 3 W", "Duración hasta 4 hs", "Grado waterproof IPX7", "300 mAh", "Incluye inflador", "Incluye USB"],
    descripcion: "Gracias a su nivel waterproof IPX67, el parlante Pool Float resistirá el agua y el polvo, asegurando que puedas disfrutar de tu música favorita sin preocupaciones. Con su diseño atractivo, podrás añadir un toque divertido mientras explorás el mundo."
  },
  7: {
    nombre: "Spark",
    tipo: "Auriculares in-ear",
    marca: "TUNE",
    breve: "¡Mantené el ritmo!",
    modelo: "S-101",
    colores: "Blanco, negro",
    caracteristicas: ["Versión 5.3", "Alcance 10 m", "Frecuencia 20 Hz-20 kHz", "Reproducción 2-4 horas", "Tiempo de carga 2 horas", "Incluye estuche de carga, cable y manual"],
    descripcion: "Gracias a su diseño ergonómico, se ajusta perfectamente a la forma de tu oreja y se mantiene en su lugar, incluso durante los entrenamientos más intensos. Cuenta con un estuche recargable, con batería de larga duración que permite hasta 4 horas de tiempo de reproducción y conversación."
  },
  12: {
    nombre: "Aura",
    tipo: "Auriculares in-ear",
    marca: "TUNE",
    breve: "Sonido estéreo y touch control.",
    modelo: "i15",
    caracteristicas: ["Impedancia 30 Ω", "Sensibilidad 96 ± 3 dB", "Respuesta de frecuencia 20 Hz-20 kHz", "Tiempo de uso 3-4 hs", "Versión V5.0 + EDR", "Distancia de transmisión 12 m", "iOS / Android"]
  },
  8: {
    nombre: "ION",
    tipo: "Kit premium turbo · cargador y cable",
    marca: "TUNE",
    breve: "Evita la sobrecarga.",
    caracteristicas: ["35 W", "Lighting · PD3.0 · QC3.0", "Salida 5 V", "Puertos USB / Type-C", "Largo del cable 120 cm", "Capacidad 3 A", "Diámetro del cable OD 4.5 mm", "Material de policarbonato", "Transferencia de datos USB 3.0", "Quick Charge 3.0", "Carga rápida y segura", "Luz LED", "Resistencia a altas temperaturas", "Alta calidad y durabilidad", "Incluye cargador y cable Type-C"],
    descripcion: "Cuando el dispositivo está completamente cargado, el modo lento cambia automáticamente y la fuente de alimentación baja es más segura."
  },
  10: {
    nombre: "Bop",
    tipo: "Auriculares vincha con cable",
    marca: "TUNE",
    breve: "¡Divertite con Bop!",
    colores: "Negro, rosa",
    caracteristicas: ["Conducción 40 mm", "Respuesta de frecuencia 20-20000 Hz", "Sensibilidad 95 dB ± 3 dB", "Cable auxiliar 3,5 mm", "Impedancia 32 Ω ± 15%", "Longitud del cable 1,2 m", "Micrófono integrado"],
    descripcion: "Sumergite en un mundo lleno de sonidos emocionantes y graves profundos que harán vibrar tus sentidos. Nuestro auricular con cable combina un diseño colorido y divertido con una calidad de sonido excepcional. Ya sea que estés disfrutando de tus canciones favoritas, viendo películas o jugando, nuestro auricular con cable te sumergirá en un mundo de entretenimiento sin límites."
  },
  15: {
    nombre: "Strong Glass",
    tipo: "Protector de vidrio · pegamento completo",
    marca: "TUNE",
    breve: "Anti-shock y capa oleofóbica.",
    caracteristicas: ["Anti-shock", "Capa oleofóbica", "Suave al tacto", "Rechaza el polvo", "Guía de instalación en 4 pasos"]
  },
  16: { nombre: "You're sooooo fashion", tipo: "Bolsa con cierre para fundas", marca: "TUNE", breve: "Bolsa transparente con cierre zip." },
  17: {
    nombre: "Essential",
    tipo: "Smartwatch",
    marca: "TUNE",
    breve: "Pantalla 1.80” full touch screen.",
    caracteristicas: ["Pantalla táctil", "Llamadas inalámbricas", "Frecuencia cardíaca", "Varios modos deportivos", "Notificaciones de llamadas y mensajes"]
  },
  19: {
    nombre: "Speed",
    tipo: "Cargador rápido",
    marca: "TUNE",
    breve: "20 W, Type-C / USB.",
    caracteristicas: ["Salida 20 W", "Puerto USB / Type-C", "PD", "QC3.0", "Capacidad 3 A", "Largo 1 m", "Alta calidad y durabilidad", "Resistencia a altas temperaturas", "Alto rendimiento"]
  },
  20: {
    nombre: "Harmony",
    tipo: "Auricular",
    marca: "TUNE",
    breve: "Cancelación avanzada de ruido.",
    modelo: "VQ-B08ANC",
    caracteristicas: ["Wireless 5.3 smart chip", "Unidad de manejo 40 mm", "Frecuencia 20 Hz-20 kHz", "Sensibilidad 115 dB", "Sensibilidad del micrófono 40-42 dB", "Impedancia 32 ohms", "Batería Li-ion 3.7 V, 400 mAh", "Voltaje de carga DC 4.75-5.25 V", "Rango de transmisión 10-15 m", "Tiempo de carga 1.5 h", "Reproducción 16-25 h (con ANC 8-15 h)", "HFP, A2DP, AVRCP", "Micrófono integrado", "Ficha de carga tipo-C", "Vincha ajustable", "Botones de control"],
    descripcion: "Compatible con cualquier smartphone, reproductores de música, dispositivos de juegos portátiles y computadoras. Micrófono integrado con botón de respuesta de llamada/fin de llamada/silencio que te permite cambiar sin problemas entre llamadas y música."
  },
  22: {
    nombre: "Verve",
    tipo: "Smartwatch",
    marca: "TUNE",
    breve: "Pantalla 1.96” full touch screen.",
    caracteristicas: ["Duración 7 días", "Pantalla táctil", "Llamadas bluetooth", "Frecuencia cardíaca", "Varios modos deportivos", "Notificaciones de llamadas y mensajes"]
  },
  25: {
    nombre: "Protector cerámico",
    tipo: "Protector de pantalla",
    marca: "TUNE",
    breve: "Protector cerámico con borde curvo.",
    caracteristicas: ["HD anti-shock", "Adhesivo de silicona óptica", "Revestimiento de PET óptico", "Material cerámico", "Film reforzado, gran visualización y alta sensibilidad", "Delgado: solo 0,3 mm", "Película anti-rotura", "Adhesión de silicona avanzada", "Película flexible", "Anti oleosidad", "Suave al tacto"]
  },
  26: {
    nombre: "Anti-espía",
    tipo: "Vidrio templado",
    marca: "TUNE",
    breve: "Vidrio con borde curvo.",
    caracteristicas: ["HD anti-shock", "Absorción magnética", "Anti-espía", "Anti oleosidad", "Calidad 9H", "Película anti-rotura", "Adhesión perfecta al equipo", "Nano-recubrimiento"]
  },
  27: {
    nombre: "Tempered Plus",
    tipo: "Vidrio templado",
    marca: "TUNE",
    breve: "Capa adhesiva de absorción magnética.",
    caracteristicas: ["Cobertura total", "Adhesión perfecta", "Espesor 0.3 mm, calidad 9H", "Transparencia perfecta", "Anti-shock", "Absorción magnética", "Anti oleosidad", "Suave al tacto", "Guía de instalación en 5 pasos"]
  },
  28: {
    nombre: "Kit Flash",
    tipo: "Kit cargador y cable",
    marca: "TUNE",
    breve: "Carga rápida y segura.",
    caracteristicas: ["Salida 5 V", "2 USB", "Largo 1 m", "Capacidad 2.4 A", "Diámetro del cable OD 3.5 mm", "Protección de sobrevoltaje", "Protección de batería", "Alto rendimiento"],
    descripcion: "La protección contra alto voltaje actúa como un escudo ante posibles fluctuaciones eléctricas. Su diseño eficiente aprovecha al máximo la energía, brindando una carga rápida sin comprometer la calidad ni la seguridad."
  },
  21: {
    nombre: "Nova",
    tipo: "Auriculares in-ear",
    marca: "TUNE",
    breve: "Sonido estéreo y touch control.",
    modelo: "A6S",
    caracteristicas: ["Versión V5.1", "Tiempo de llamada 3 hs", "Tiempo de reproducción 3 hs", "Distancia de transmisión 10 m", "Tiempo de espera 80 hs", "Tiempo de carga 1 h", "Recarga del estuche 2 hs", "iOS / Android"]
  },

  /* ——— 2022 ——— */
  9: {
    nombre: "Infinity",
    tipo: "Smartwatch",
    marca: "TUNE",
    breve: "Pantalla 1.28” full touch screen.",
    caracteristicas: ["Duración 7 días", "Pantalla táctil", "Llamadas bluetooth", "Frecuencia cardíaca", "Varios modos deportivos", "Notificaciones de llamadas y mensajes"]
  },
  11: {
    nombre: "Spirit",
    tipo: "Smartwatch",
    marca: "TUNE",
    breve: "Pantalla 0.96” full touch screen.",
    caracteristicas: ["Duración 4 días", "Frecuencia cardíaca", "Varios modos deportivos"]
  },
  13: {
    nombre: "Ultimate",
    tipo: "Smartwatch",
    marca: "TUNE",
    breve: "Pantalla 1.80” full touch screen.",
    caracteristicas: ["Duración 5 días", "Pantalla táctil", "Llamadas bluetooth", "Frecuencia cardíaca", "Varios modos deportivos", "Notificaciones de llamadas y mensajes"]
  },
  14: {
    nombre: "Serene",
    tipo: "Auriculares in-ear TWS",
    marca: "TUNE",
    breve: "Auriculares de estilo único.",
    modelo: "VQ-BH66",
    colores: "Blanco, negro",
    caracteristicas: ["Duración 4,5 h", "Standby 50 h", "Carga 1,5 h", "Alcance 10 m", "Batería del auricular 30 mAh / 3.7 V", "Batería del estuche 300 mAh", "BT HFP / HSP / A2DP / AVRCP", "Touch control", "Emparejamiento automático", "Eliminación de ruido", "Sonido HiFi", "Diseño ergonómico, ultra livianos"],
    descripcion: "Con un diseño inspirado en la serenidad, los auriculares Serene tienen un estilo único. Su conexión inalámbrica te permite conectarte a largas distancias y mantener una conexión estable en todo momento. Eliminá los cables con su tecnología TWS (True Wireless Stereo) y disfrutá plenamente de la música, ritmos y melodías que fluyen libremente."
  }
};
