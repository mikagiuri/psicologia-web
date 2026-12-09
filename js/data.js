// Generado por tools/build_psicologia.js — web de Psicología (2.º de Bachillerato), alumnado.
const WEEK = [];
const SUBJECTS = {
 "psi": {
  "name": "Psicología",
  "kick": "2.º de Bachillerato",
  "color": "var(--psi)",
  "intro": "La asignatura de <strong>Psicología de 2.º de Bachillerato</strong>: once temas de teoría con sus tarjetas y cuestionarios, los experimentos clásicos, casos clínicos para razonar y puentes hacia lo que estudias en Filosofía. Se irá ampliando.",
  "mats": [],
  "tools": [
   [
    "Experimentos",
    "experimentos",
    ""
   ],
   [
    "Casos clínicos",
    "casos_clinicos",
    ""
   ]
  ]
 }
};
const DECKS = {
 "psi-psicologia": {
  "name": "¿Qué es la psicología?",
  "subject": "psi",
  "orden": 1,
  "cards": [
   [
    "🧠",
    "Psicología",
    "Ciencia de la conducta y de los procesos mentales. Metas: describir, explicar, predecir e intervenir."
   ],
   [
    "🏛️",
    "Un pasado largo",
    "Antes de ser ciencia fue filosofía: Aristóteles (Acerca del alma), Descartes, los empiristas y la asociación de ideas."
   ],
   [
    "🤔",
    "La objeción de Kant",
    "La psicología no podría ser ciencia estricta: lo mental no se mide con matemáticas y observarse cambia lo observado (1786)."
   ],
   [
    "🔬",
    "Wundt, 1879",
    "Primer laboratorio de psicología experimental, en Leipzig: nacimiento de la psicología como ciencia independiente."
   ],
   [
    "🧱",
    "Estructuralismo",
    "Wundt y Titchener: los elementos de la conciencia, estudiados por introspección controlada."
   ],
   [
    "🧭",
    "Funcionalismo",
    "William James: para qué sirve la mente, cómo nos ayuda a adaptarnos."
   ],
   [
    "🐀",
    "Conductismo",
    "Watson (1913) y Skinner: solo la conducta observable y su relación con el ambiente. Rechaza la introspección."
   ],
   [
    "💻",
    "Cognitivismo",
    "Desde los años cincuenta: la mente como procesamiento de información; infiere procesos a partir de tiempos y errores."
   ],
   [
    "👀",
    "Observación",
    "Registrar la conducta tal como ocurre. Describe, pero quien se sabe observado cambia."
   ],
   [
    "📋",
    "Estudio de casos",
    "Análisis a fondo de una persona. Sugiere hipótesis; no permite generalizar."
   ],
   [
    "🍦",
    "Correlación no es causalidad",
    "Helados y ahogamientos suben juntos por una tercera variable, el calor."
   ],
   [
    "⚗️",
    "Método experimental",
    "Manipular una variable y medir su efecto en otra, controlando lo demás: el único que establece causas."
   ],
   [
    "🎛️",
    "Variable independiente y dependiente",
    "La que se manipula (horas de sueño) y la que se mide (recuerdo)."
   ],
   [
    "🎲",
    "Asignación al azar",
    "Repartir a los participantes por sorteo, para que los grupos sean equivalentes."
   ],
   [
    "🐴",
    "El caballo Hans",
    "Parecía calcular, pero leía gestos involuntarios de quien preguntaba (Pfungst, 1907)."
   ],
   [
    "🙈",
    "Doble ciego",
    "Ni el participante ni quien lo evalúa saben a qué grupo pertenece: controla las expectativas."
   ],
   [
    "💊",
    "Efecto placebo",
    "Mejoría producida por la creencia de estar recibiendo un tratamiento."
   ],
   [
    "🌍",
    "Muestras poco representativas",
    "Henrich (2010): la mayoría de los participantes eran universitarios de países occidentales y ricos."
   ],
   [
    "🔁",
    "Replicación",
    "Un resultado vale cuando otros lo repiten. En 2015 solo se confirmó con claridad poco más de un tercio de cien estudios."
   ],
   [
    "🔮",
    "Pseudociencia",
    "Se presenta como ciencia sin cumplir sus requisitos: grafología, astrología. Señales: vaguedad, testimonios, promesas totales."
   ],
   [
    "🩺",
    "Psicólogo y psiquiatra",
    "El psicólogo estudia Psicología y trata con técnicas psicológicas; el psiquiatra es médico y puede recetar fármacos."
   ],
   [
    "🗝️",
    "Explicar y comprender",
    "Dilthey: la naturaleza se explica por causas; la vida del alma se comprende por su sentido."
   ]
  ]
 },
 "psi-cerebro": {
  "name": "Mente y cerebro",
  "subject": "psi",
  "orden": 2,
  "cards": [
   [
    "🧠",
    "Localización",
    "Funciones distintas dependen de zonas distintas del cerebro. La frenología de Gall la exageró; Broca la probó en 1861."
   ],
   [
    "🔬",
    "Ramón y Cajal",
    "Demostró que el sistema nervioso está hecho de células individuales, las neuronas. Nobel en 1906."
   ],
   [
    "🌳",
    "Partes de la neurona",
    "Dendritas (reciben), cuerpo celular (integra) y axón (conduce). La mielina acelera la conducción."
   ],
   [
    "⚡",
    "Potencial de acción",
    "Impulso eléctrico del axón. Ley del todo o nada: la intensidad se codifica en la frecuencia de los disparos."
   ],
   [
    "🔗",
    "Sinapsis",
    "Espacio entre dos neuronas, que los neurotransmisores cruzan para excitar o inhibir a la siguiente."
   ],
   [
    "🧪",
    "Neurotransmisores",
    "Acetilcolina, dopamina, serotonina, noradrenalina, GABA, glutamato, endorfinas. Cada uno hace cosas distintas en circuitos distintos."
   ],
   [
    "🗺️",
    "Sistema nervioso",
    "Central (encéfalo y médula) y periférico (somático y autónomo; el autónomo, simpático y parasimpático)."
   ],
   [
    "🩸",
    "Sistema endocrino",
    "Glándulas que liberan hormonas a la sangre; más lento y duradero que el nervioso. El hipotálamo une los dos."
   ],
   [
    "🌰",
    "Amígdala e hipocampo",
    "Sistema límbico: la amígdala interviene en el miedo; el hipocampo, en formar recuerdos nuevos."
   ],
   [
    "🎯",
    "Lóbulo frontal",
    "Movimiento voluntario, planificación, decisión y control de impulsos (corteza prefrontal); área de Broca."
   ],
   [
    "🖐️",
    "Lóbulo parietal",
    "Tacto, sensaciones del cuerpo y orientación en el espacio."
   ],
   [
    "👂",
    "Lóbulo temporal",
    "Audición, comprensión del lenguaje (área de Wernicke) y reconocimiento de objetos y caras."
   ],
   [
    "👁️",
    "Lóbulo occipital",
    "Visión."
   ],
   [
    "🧍",
    "Homúnculo de Penfield",
    "Mapa de la corteza motora y sensorial: manos y labios ocupan más que la espalda, porque exigen más precisión."
   ],
   [
    "🔟",
    "Mito del 10 %",
    "Es falso que usemos solo el 10 % del cerebro: lo usamos todo, aunque no todo a la vez."
   ],
   [
    "🌉",
    "Cuerpo calloso",
    "Haz de fibras que une los dos hemisferios. Si se corta, cada hemisferio puede saber cosas que el otro ignora (Sperry)."
   ],
   [
    "🗣️",
    "Lateralización",
    "En la mayoría, el lenguaje depende sobre todo del hemisferio izquierdo. No hay personas «de un hemisferio»."
   ],
   [
    "📡",
    "EEG y RMf",
    "El electroencefalograma mide la actividad eléctrica (preciso en el tiempo); la resonancia funcional, el consumo de oxígeno (precisa en el espacio)."
   ],
   [
    "🐟",
    "El salmón muerto",
    "Bennett (2009): un análisis descuidado dio «actividad» en el cerebro de un salmón muerto. La neuroimagen exige cuidado estadístico."
   ],
   [
    "🚕",
    "Plasticidad",
    "El cerebro cambia con la experiencia: el hipocampo posterior de los taxistas de Londres es mayor (Maguire, 2000)."
   ],
   [
    "🧬",
    "Heredabilidad",
    "Parte de las diferencias entre personas de una población asociada a diferencias genéticas. No dice cuánto de un individuo «viene de los genes»."
   ],
   [
    "😴",
    "Sueño REM",
    "Fase con movimientos oculares rápidos, gran actividad cerebral y sueños vívidos (Aserinsky y Kleitman, 1953)."
   ],
   [
    "⏱️",
    "Experimento de Libet",
    "La actividad que prepara un movimiento empieza antes de la intención consciente (1983). Su interpretación se discute."
   ],
   [
    "🦇",
    "El problema difícil",
    "Chalmers (1995): ¿por qué la actividad del cerebro va acompañada de experiencia? Nagel (1974): ¿cómo es ser un murciélago?"
   ]
  ]
 },
 "psi-percepcion": {
  "name": "Percepción y atención",
  "subject": "psi",
  "orden": 3,
  "cards": [
   [
    "👁️",
    "Sensación",
    "Captar un estímulo con los receptores sensoriales y convertirlo en impulso nervioso (transducción)."
   ],
   [
    "🧩",
    "Percepción",
    "Organizar e interpretar las señales de los sentidos y darles significado. Es una construcción del cerebro."
   ],
   [
    "⚡",
    "Transducción",
    "Conversión de la energía de un estímulo (luz, sonido, presión) en señales nerviosas."
   ],
   [
    "📏",
    "Umbral absoluto",
    "Intensidad mínima de un estímulo que una persona detecta la mitad de las veces. Lo estudió la psicofísica de Fechner (1860)."
   ],
   [
    "⚖️",
    "Ley de Weber",
    "La diferencia mínima que notamos entre dos estímulos es proporcional al estímulo de partida."
   ],
   [
    "🔄",
    "Adaptación sensorial",
    "Ante un estímulo constante, los receptores responden cada vez menos: dejamos de notar un olor o la ropa sobre la piel."
   ],
   [
    "🔲",
    "Gestalt",
    "Escuela alemana (Wertheimer, Köhler, Koffka) que mostró que percibimos formas enteras, no piezas sueltas."
   ],
   [
    "🏺",
    "Figura y fondo",
    "Separamos lo que destaca (figura) de lo que queda detrás (fondo). Copa de Rubin: copa o dos perfiles, nunca a la vez."
   ],
   [
    "⭕",
    "Ley de cierre",
    "Completamos las figuras incompletas: un círculo con un hueco se sigue viendo como círculo."
   ],
   [
    "✨",
    "Pregnancia",
    "Tendencia a ver la organización más simple, regular y estable que permiten los datos. Resume las leyes de la Gestalt."
   ],
   [
    "🛤️",
    "Claves de profundidad",
    "Monoculares (tamaño relativo, interposición, perspectiva lineal, gradiente de textura) y binoculares (disparidad retiniana, convergencia)."
   ],
   [
    "🚪",
    "Constancia perceptiva",
    "Vemos un objeto con el mismo tamaño, forma o color aunque cambie su imagen en la retina."
   ],
   [
    "↔️",
    "Ilusión de Müller-Lyer",
    "Dos segmentos iguales parecen distintos por las puntas de flecha. Persiste aunque los midas."
   ],
   [
    "⬇️",
    "Procesamiento descendente",
    "Interpretación guiada por lo que sabemos y esperamos. El mismo signo es B en «A B C» y 13 en «12 13 14»."
   ],
   [
    "🦍",
    "Ceguera por falta de atención",
    "No ver algo visible porque la atención está en otra cosa (el gorila de Simons y Chabris, 1999)."
   ],
   [
    "🎨",
    "Efecto Stroop",
    "Se tarda más en decir el color de la tinta si la palabra nombra otro color (Stroop, 1935): leer es automático."
   ],
   [
    "🍸",
    "Efecto cóctel",
    "Seguimos una conversación entre ruido, pero oímos nuestro nombre en otra (Cherry, 1953): el filtro de la atención no es total."
   ],
   [
    "🧩",
    "Agnosia",
    "Ver sin reconocer: la visión funciona, pero la persona no sabe qué objeto tiene delante."
   ],
   [
    "🙂",
    "Prosopagnosia",
    "Incapacidad para reconocer las caras, incluso las de la familia."
   ],
   [
    "🎯",
    "TDAH",
    "Trastorno que empieza en la infancia: dificultad para mantener la atención, exceso de actividad e impulsividad, en varios ámbitos."
   ]
  ]
 },
 "psi-memoria": {
  "name": "Memoria",
  "subject": "psi",
  "orden": 4,
  "cards": [
   [
    "🔐",
    "Codificación, almacenamiento, recuperación",
    "Las tres fases de la memoria: transformar lo percibido para guardarlo, conservarlo y traerlo de nuevo a la conciencia."
   ],
   [
    "🔎",
    "Recuerdo y reconocimiento",
    "Recordar es sacar la información sin ayuda; reconocer, identificarla entre varias. Reconocer es casi siempre más fácil."
   ],
   [
    "🗄️",
    "Modelo multialmacén",
    "Atkinson y Shiffrin (1968): memoria sensorial, a corto plazo y a largo plazo."
   ],
   [
    "⚡",
    "Memoria sensorial",
    "Registro amplio y muy breve. Sperling (1960): la imagen entera está, pero se borra en menos de un segundo."
   ],
   [
    "7️⃣",
    "Capacidad a corto plazo",
    "Unos siete elementos según Miller (1956); hoy se calcula que unos cuatro bloques. Dura segundos si no se repasa."
   ],
   [
    "🧱",
    "Agrupar (chunking)",
    "Juntar elementos en bloques con sentido para que quepan más en la memoria a corto plazo."
   ],
   [
    "📈",
    "Efecto de posición serial",
    "En una lista se recuerdan mejor las primeras palabras (primacía) y las últimas (recencia)."
   ],
   [
    "🛠️",
    "Memoria de trabajo",
    "Baddeley y Hitch (1974): bucle fonológico, agenda visoespacial y ejecutivo central; en 2000, el búfer episódico."
   ],
   [
    "📅",
    "Memoria episódica",
    "Recuerdos de lo vivido, con su lugar y su momento. Tulving la distinguió de la semántica (1972)."
   ],
   [
    "📚",
    "Memoria semántica",
    "Conocimientos generales, sin recuerdo de cuándo se aprendieron."
   ],
   [
    "🚲",
    "Memoria procedimental",
    "Destrezas y hábitos: se muestra al hacer, no al decir."
   ],
   [
    "🧠",
    "Henry Molaison",
    "Operado en 1953: amnesia anterógrada. No formaba recuerdos explícitos nuevos, pero aprendía destrezas (Brenda Milner)."
   ],
   [
    "⏪",
    "Amnesia retrógrada",
    "Pérdida de recuerdos anteriores a una lesión; suele afectar más a los más recientes, aún sin consolidar."
   ],
   [
    "🕳️",
    "Niveles de procesamiento",
    "Craik y Lockhart (1972): se recuerda mejor lo que se procesa por su significado que por su forma."
   ],
   [
    "✍️",
    "Efecto de prueba",
    "Intentar recordar es una forma de aprender: a la semana rinde más que releer (Roediger y Karpicke, 2006)."
   ],
   [
    "📉",
    "Curva del olvido",
    "Ebbinghaus (1885): se olvida muy deprisa al principio y después cada vez más despacio."
   ],
   [
    "🔀",
    "Interferencia",
    "Proactiva: lo antiguo estorba a lo nuevo. Retroactiva: lo nuevo estorba a lo antiguo."
   ],
   [
    "🤿",
    "Dependencia del contexto",
    "Se recuerda mejor en el mismo contexto en que se aprendió (buzos de Godden y Baddeley, 1975)."
   ],
   [
    "👻",
    "Memoria reconstructiva",
    "Bartlett (1932): recordamos a través de esquemas y rellenamos lo que no retuvimos."
   ],
   [
    "🚗",
    "Información engañosa",
    "Loftus y Palmer (1974): «se estrellaron» o «se dieron» en la pregunta cambian el recuerdo del accidente."
   ],
   [
    "📸",
    "Recuerdo de destello",
    "Recuerdo vivo de un momento impactante. Puede cambiar mucho y seguir pareciendo seguro (Neisser y Harsch)."
   ],
   [
    "🪞",
    "Locke y la memoria",
    "La identidad personal llega hasta donde llega la memoria (Ensayo, II, 27, 9). Reid respondió con el caso del valiente oficial."
   ]
  ]
 },
 "psi-aprendizaje": {
  "name": "Aprendizaje",
  "subject": "psi",
  "orden": 5,
  "cards": [
   [
    "📘",
    "Aprendizaje",
    "Cambio relativamente duradero de la conducta o del conocimiento producido por la experiencia."
   ],
   [
    "🦆",
    "Impronta",
    "Las crías de ganso siguen al primer objeto que ven moverse (Lorenz). Aprendizaje con un periodo crítico biológico."
   ],
   [
    "🔇",
    "Habituación",
    "Dejar de responder a un estímulo repetido sin consecuencias, como el ruido de la calle."
   ],
   [
    "🔔",
    "Condicionamiento clásico",
    "Pávlov: un estímulo neutro asociado a otro que provoca una respuesta acaba provocándola él solo."
   ],
   [
    "🍖",
    "EI y RI",
    "Estímulo incondicionado (la comida) y respuesta incondicionada (la saliva): no hace falta aprenderlos."
   ],
   [
    "🎵",
    "EC y RC",
    "Estímulo condicionado (el sonido tras la asociación) y respuesta condicionada (la saliva ante el sonido)."
   ],
   [
    "📉",
    "Extinción y recuperación espontánea",
    "Sin asociación, la respuesta se apaga; tras un descanso reaparece más débil: la extinción tapa, no borra."
   ],
   [
    "🐇",
    "Generalización",
    "Responder a estímulos parecidos al aprendido: el miedo del pequeño Albert pasó de la rata a un conejo y a un abrigo de piel."
   ],
   [
    "😨",
    "Pequeño Albert",
    "Watson y Rayner (1920) condicionaron miedo a un bebé. Muestra cómo nacen fobias; hoy es éticamente inaceptable."
   ],
   [
    "🪜",
    "Desensibilización sistemática",
    "Acercar poco a poco lo temido en un estado de calma (Mary Cover Jones, 1924; Wolpe, 1958)."
   ],
   [
    "🤢",
    "Aversión al sabor",
    "Garcia y Koelling (1966): se aprende en un solo ensayo a evitar un sabor que sentó mal; la biología prepara unas asociaciones más que otras."
   ],
   [
    "🐈",
    "Ley del efecto",
    "Thorndike: las conductas con consecuencias satisfactorias tienden a repetirse."
   ],
   [
    "➕",
    "Refuerzo positivo",
    "Se añade algo agradable y la conducta aumenta."
   ],
   [
    "➖",
    "Refuerzo negativo",
    "Se quita algo desagradable y la conducta aumenta. No es un castigo."
   ],
   [
    "🚫",
    "Castigo positivo y negativo",
    "Se añade algo desagradable o se quita algo agradable, y la conducta disminuye."
   ],
   [
    "🎰",
    "Razón variable",
    "Refuerzo tras un número imprevisible de respuestas: el programa más resistente a la extinción (tragaperras, notificaciones)."
   ],
   [
    "🪄",
    "Moldeamiento",
    "Reforzar aproximaciones sucesivas a la conducta que se quiere enseñar."
   ],
   [
    "😞",
    "Indefensión aprendida",
    "Tras no poder evitar lo desagradable, se deja de intentar aunque se pueda (Seligman y Maier, 1967)."
   ],
   [
    "🍌",
    "Insight",
    "Comprensión súbita: Sultán encaja dos cañas para alcanzar el plátano (Köhler)."
   ],
   [
    "🗺️",
    "Aprendizaje latente",
    "Las ratas de Tolman aprendieron el laberinto sin premio; lo mostraron cuando hubo comida. Mapa cognitivo."
   ],
   [
    "🤡",
    "Aprendizaje vicario",
    "Bandura (1961): los niños imitaron al adulto que pegaba al muñeco Bobo. Se aprende mirando."
   ],
   [
    "💪",
    "Autoeficacia",
    "Creencia en la propia capacidad para lograr algo; influye en cuánto se intenta y se persiste (Bandura, 1977)."
   ],
   [
    "📄",
    "Tabla rasa",
    "Locke: la mente al nacer es un papel en blanco que llena la experiencia. Los conductistas lo llevaron al extremo."
   ],
   [
    "🏛️",
    "El hábito en Aristóteles",
    "«Practicando la justicia nos hacemos justos» (Ética a Nicómaco, II, 1): el carácter se forma con hábitos."
   ]
  ]
 },
 "psi-pensamiento": {
  "name": "Pensamiento, lenguaje e inteligencia",
  "subject": "psi",
  "orden": 6,
  "cards": [
   [
    "🐦",
    "Prototipo",
    "Ejemplar típico de una categoría: un gorrión es «más pájaro» que un pingüino (Rosch). Las categorías tienen bordes borrosos."
   ],
   [
    "👪",
    "Parecidos de familia",
    "Wittgenstein: no hay nada común a todos los juegos, sino una red de semejanzas que se cruzan."
   ],
   [
    "🃏",
    "Tarea de Wason",
    "Para comprobar «si vocal, entonces par» hay que girar la E y el 7; casi todos giran la E y el 4. Buscamos confirmar, no refutar."
   ],
   [
    "🧲",
    "Efecto de la creencia",
    "Aceptamos un argumento no válido si su conclusión nos parece verdadera."
   ],
   [
    "⚡",
    "Heurístico",
    "Atajo mental rápido que suele funcionar, pero falla de forma predecible (Tversky y Kahneman)."
   ],
   [
    "🏦",
    "Problema de Linda",
    "El 85 % juzgó más probable «cajera y feminista» que «cajera»: falacia de la conjunción."
   ],
   [
    "🖼️",
    "Efecto marco",
    "«Se salvarán 200» o «morirán 400»: la misma opción, presentada de otra forma, cambia la decisión."
   ],
   [
    "💸",
    "Aversión a la pérdida",
    "Perder duele más, aproximadamente el doble, de lo que alegra ganar lo mismo (teoría de las perspectivas, 1979)."
   ],
   [
    "🐇🐢",
    "Sistema 1 y Sistema 2",
    "Kahneman: un modo de pensar rápido e intuitivo y otro lento y deliberado. Los errores llegan cuando el 2 no revisa al 1."
   ],
   [
    "🕯️",
    "Fijación funcional",
    "Duncker (1935): costaba usar la caja de chinchetas como soporte de la vela cuando venía llena."
   ],
   [
    "🪣",
    "Disposición mental",
    "Luchins (1942): tras resolver varios problemas con una fórmula, se sigue aplicando aunque haya otra más sencilla."
   ],
   [
    "🌈",
    "Pensamiento divergente",
    "Buscar muchas respuestas posibles; base de la creatividad (Guilford, 1950). El convergente busca la única correcta."
   ],
   [
    "🔤",
    "Niveles del lenguaje",
    "Fonemas, morfemas, sintaxis, semántica y pragmática."
   ],
   [
    "👶",
    "Adquisición del lenguaje",
    "Balbuceo hacia los seis meses, primeras palabras hacia el año, frases de dos palabras hacia los dos años."
   ],
   [
    "🧬",
    "Gramática universal",
    "Chomsky: los niños nacen preparados para aprender cualquier lengua; lo muestran errores como «yo sabo»."
   ],
   [
    "⏳",
    "Periodo crítico",
    "Lenneberg (1967): el lenguaje se adquiere con facilidad hasta la pubertad. Caso de Genie."
   ],
   [
    "🐒",
    "Lenguaje animal",
    "Washoe y Kanzi aprendieron signos y símbolos; Terrace (1979) dudó de que formen frases con sintaxis."
   ],
   [
    "🔵",
    "Sapir-Whorf, fuerte y débil",
    "La versión fuerte (sin palabra no hay idea) no se sostiene; la débil (la lengua orienta la atención) tiene apoyo, como los dos azules del ruso."
   ],
   [
    "🗣️",
    "Habla privada",
    "Vygotski: los niños hablan solos mientras resuelven algo; ese habla se interioriza como pensamiento verbal."
   ],
   [
    "📝",
    "Binet y Simon",
    "Primer test de inteligencia (1905), para detectar qué niños necesitaban ayuda en la escuela. Edad mental."
   ],
   [
    "💯",
    "Cociente intelectual",
    "Compara la puntuación de una persona con la de su grupo de edad; media 100, y dos de cada tres entre 85 y 115."
   ],
   [
    "🎯",
    "Factor g",
    "Spearman (1904): quien puntúa alto en una prueba suele puntuar alto en las demás."
   ],
   [
    "🎨",
    "Inteligencias múltiples",
    "Gardner (1983): lingüística, lógico-matemática, espacial, musical, corporal, interpersonal, intrapersonal y naturalista. Poco apoyo empírico."
   ],
   [
    "📈",
    "Efecto Flynn",
    "El CI medio subió unos tres puntos por década durante el siglo XX: prueba del peso del ambiente."
   ],
   [
    "🀄",
    "Habitación china",
    "Searle (1980): manipular símbolos según reglas no es comprender. Respuesta al test de Turing (1950)."
   ]
  ]
 },
 "psi-emocion": {
  "name": "Emoción y motivación",
  "subject": "psi",
  "orden": 7,
  "cards": [
   [
    "🎭",
    "Emoción",
    "Respuesta breve e intensa ante algo que nos importa: cambios del cuerpo, valoración, expresión y experiencia subjetiva."
   ],
   [
    "🧭",
    "Funciones de la emoción",
    "Adaptativa (prepara para actuar), social (comunica) y motivacional (nos mueve hacia algo o nos aparta)."
   ],
   [
    "😀",
    "Emociones básicas",
    "Ekman: alegría, tristeza, miedo, ira, asco y sorpresa, reconocidas en culturas muy distintas. Barrett lo discute."
   ],
   [
    "🎎",
    "Reglas de expresión",
    "Normas de cada cultura sobre cuándo, dónde y ante quién se muestra cada emoción."
   ],
   [
    "🖊️",
    "Retroalimentación facial",
    "La expresión de la cara influye algo en lo que sentimos; el efecto es pequeño (estudio de 2022 tras réplicas fallidas)."
   ],
   [
    "🫨",
    "Teoría de James-Lange",
    "La emoción es la percepción de los cambios del cuerpo: tengo miedo porque noto que tiemblo."
   ],
   [
    "⚖️",
    "Teoría de Cannon-Bard",
    "Cuerpo y emoción se activan a la vez y por separado."
   ],
   [
    "💉",
    "Teoría de los dos factores",
    "Schachter y Singer (1962): emoción = activación del cuerpo + interpretación de esa activación."
   ],
   [
    "🌉",
    "Atribución errónea de la activación",
    "Dutton y Aron (1974): en un puente colgante, parte del miedo se toma por atracción."
   ],
   [
    "🔎",
    "Valoración cognitiva",
    "Lazarus: la emoción depende de cómo valoro lo que la situación significa para mí."
   ],
   [
    "🐍",
    "Las dos vías del miedo",
    "LeDoux: una vía rápida y tosca a la amígdala nos hace saltar; otra lenta, por la corteza, comprueba si era un palo o una serpiente."
   ],
   [
    "🏃",
    "Lucha o huida",
    "Respuesta del sistema simpático ante una amenaza (Cannon): se acelera el corazón y se frena la digestión."
   ],
   [
    "📍",
    "Marcador somático",
    "Damasio: las emociones marcan las opciones como buenas o malas; sin ellas, la razón no logra decidir."
   ],
   [
    "🔥",
    "Síndrome general de adaptación",
    "Selye (1936): alarma, resistencia y agotamiento."
   ],
   [
    "🛠️",
    "Afrontamiento",
    "Lazarus y Folkman: centrado en el problema (cambiar la situación) o en la emoción (cambiar cómo la vivo)."
   ],
   [
    "📈",
    "Ley de Yerkes-Dodson",
    "El rendimiento mejora con la activación hasta un punto y luego empeora; en tareas difíciles, el punto óptimo es más bajo."
   ],
   [
    "🔄",
    "Reevaluación",
    "Cambiar la interpretación antes de que la emoción crezca. Funciona mejor que suprimir la expresión (Gross)."
   ],
   [
    "🏛️",
    "Epicteto y la terapia cognitiva",
    "«No nos perturban las cosas, sino las opiniones sobre ellas»: la idea que retomaron Ellis y Beck."
   ],
   [
    "💧",
    "Pulsión y homeostasis",
    "Hull: una necesidad crea una tensión que nos empuja a recuperar el equilibrio interno."
   ],
   [
    "🔺",
    "Jerarquía de Maslow",
    "Fisiológicas, seguridad, pertenencia, estima y autorrealización (1943). Muy conocida y con poco apoyo en los datos."
   ],
   [
    "🎨",
    "Sobrejustificación",
    "Premiar lo que ya gustaba puede reducir las ganas de hacerlo (Lepper, Greene y Nisbett, 1973)."
   ],
   [
    "🌱",
    "Autodeterminación",
    "Deci y Ryan: la motivación intrínseca crece con autonomía, competencia y relación."
   ],
   [
    "🍬",
    "Demora de la gratificación",
    "Mischel: esperar para tener dos dulces. La réplica de 2018 mostró que depende mucho del entorno familiar."
   ],
   [
    "↔️",
    "Conflictos de Lewin",
    "Atracción-atracción, evitación-evitación y atracción-evitación."
   ],
   [
    "💪",
    "Relajación muscular progresiva",
    "Jacobson: tensar y soltar los músculos por grupos para aprender a deshacer la tensión."
   ],
   [
    "🧘",
    "Atención plena (mindfulness)",
    "Prestar atención al momento presente, a propósito y sin juzgar (Kabat-Zinn, 1979). Ayuda de forma moderada; no es un remedio para todo."
   ]
  ]
 },
 "psi-personalidad": {
  "name": "Personalidad, desarrollo y salud mental",
  "subject": "psi",
  "orden": 8,
  "cards": [
   [
    "🧍",
    "Personalidad",
    "Patrón relativamente estable de pensar, sentir y comportarse que distingue a una persona."
   ],
   [
    "🌡️",
    "Temperamento y carácter",
    "El temperamento es la base biológica, visible ya en los bebés; el carácter se forma con educación, hábitos y decisiones."
   ],
   [
    "🧊",
    "Inconsciente (Freud)",
    "La mayor parte de la vida psíquica no es consciente; lo reprimido sigue actuando y asoma en sueños, lapsus y síntomas."
   ],
   [
    "⚖️",
    "Ello, yo y superyó",
    "Las pulsiones, el mediador con la realidad y la norma moral interiorizada (El yo y el ello, 1923)."
   ],
   [
    "🛡️",
    "Mecanismos de defensa",
    "Formas inconscientes de protegerse de la angustia: represión, negación, proyección, racionalización, sublimación (Anna Freud, 1936)."
   ],
   [
    "❌",
    "Crítica de Popper a Freud",
    "El psicoanálisis no se puede refutar: explica cualquier conducta y la contraria. Por eso no sería ciencia."
   ],
   [
    "5️⃣",
    "Los Cinco Grandes",
    "Apertura, responsabilidad, extraversión, amabilidad y neuroticismo. Son dimensiones, no tipos."
   ],
   [
    "🔮",
    "Efecto Forer",
    "Aceptamos como retrato personal una descripción vaga y halagadora que vale para casi todos (Forer, 1949). Base de los horóscopos."
   ],
   [
    "🖋️",
    "Test proyectivos",
    "Estímulos ambiguos, como las manchas de Rorschach (1921), para que la persona proyecte su mundo interior. Validez muy discutida."
   ],
   [
    "🌱",
    "Rogers",
    "Sufrimos por la distancia entre el yo real y el yo ideal; para crecer hace falta aceptación incondicional. Terapia centrada en la persona."
   ],
   [
    "🎛️",
    "Locus de control",
    "Rotter (1966): creer que lo que nos pasa depende de nosotros (interno) o de la suerte y de los demás (externo)."
   ],
   [
    "🔁",
    "Determinismo recíproco",
    "Bandura: persona, conducta y entorno se influyen mutuamente."
   ],
   [
    "🧒",
    "Etapas de Piaget",
    "Sensoriomotora, preoperacional, operaciones concretas y operaciones formales."
   ],
   [
    "🤝",
    "Zona de desarrollo próximo",
    "Vygotski: lo que alguien aún no hace solo, pero sí con ayuda."
   ],
   [
    "🐒",
    "Los monos de Harlow",
    "Preferían la «madre» de felpa sin comida a la de alambre con biberón: el vínculo nace del contacto (1958)."
   ],
   [
    "🏠",
    "Apego",
    "Bowlby y Ainsworth: el bebé necesita una base segura desde la que explorar. Apego seguro e inseguro."
   ],
   [
    "🪪",
    "Erikson",
    "Ocho etapas a lo largo de la vida; en la adolescencia, identidad frente a confusión de papeles."
   ],
   [
    "⚖️",
    "Niveles de Kohlberg",
    "Preconvencional (castigo e interés), convencional (aprobación y ley) y posconvencional (principios universales)."
   ],
   [
    "🫶",
    "Gilligan",
    "Junto a la voz de la justicia hay otra voz moral igual de madura: la del cuidado (1982)."
   ],
   [
    "📏",
    "Criterios de trastorno",
    "Estadístico, norma social, sufrimiento y disfunción. Ninguno basta solo; pesan sobre todo los dos últimos."
   ],
   [
    "📚",
    "DSM-5 y CIE-11",
    "Las dos clasificaciones de los trastornos mentales: la de la psiquiatría estadounidense y la de la OMS."
   ],
   [
    "🧩",
    "Modelo biopsicosocial",
    "Engel (1977): en un trastorno intervienen factores biológicos, psicológicos y sociales a la vez."
   ],
   [
    "🏥",
    "Estudio de Rosenhan",
    "Ocho personas sanas ingresadas en psiquiátricos tardaron 19 días de media en salir (1973). Estudio influyente y hoy discutido."
   ],
   [
    "🌧️",
    "Depresión",
    "Tristeza profunda o pérdida de interés casi todo el día durante al menos dos semanas, con cambios en sueño, apetito y energía. No es falta de voluntad."
   ],
   [
    "🚫",
    "Estigma",
    "Rechazo y prejuicios hacia quien tiene un trastorno mental; retrasa pedir ayuda."
   ],
   [
    "💬",
    "¿Funciona la terapia?",
    "Smith y Glass (1977): la persona media que recibe terapia acaba mejor que tres de cada cuatro que no la reciben."
   ],
   [
    "🎢",
    "Trastorno bipolar",
    "Alternan episodios de depresión y de manía (euforia, poco sueño, conductas de riesgo), que duran semanas, a veces meses."
   ]
  ]
 },
 "psi-social": {
  "name": "Psicología social",
  "subject": "psi",
  "orden": 9,
  "cards": [
   [
    "👥",
    "Psicología social",
    "Estudia cómo los pensamientos, sentimientos y conductas se ven influidos por la presencia real, imaginada o implícita de otros."
   ],
   [
    "🔍",
    "Atribución",
    "Explicar las causas de una conducta: por la persona (interna) o por la situación (externa). Heider, 1958."
   ],
   [
    "⚠️",
    "Error fundamental de atribución",
    "Explicar la conducta ajena por la personalidad e infravalorar la situación (Ross, 1977)."
   ],
   [
    "🪞",
    "Sesgo actor-observador",
    "Lo mío lo explico por la situación; lo de los demás, por cómo son."
   ],
   [
    "😣",
    "Disonancia cognitiva",
    "Malestar por el choque entre creencias, o entre creencia y conducta, que nos empuja a reducirlo (Festinger, 1957)."
   ],
   [
    "💵",
    "Experimento de 1 y 20 dólares",
    "Quienes cobraron 1 dólar por mentir valoraron después mejor la tarea aburrida: no tenían otra justificación (Festinger y Carlsmith, 1959)."
   ],
   [
    "📐",
    "Conformidad (Asch)",
    "Unas tres cuartas partes se conformaron al menos una vez con una respuesta obviamente falsa del grupo. Con un aliado, la conformidad se desplomaba."
   ],
   [
    "💡",
    "Influencia informativa",
    "Seguimos al grupo porque creemos que sabe más. Típica de situaciones ambiguas (Sherif y el efecto autocinético)."
   ],
   [
    "🤝",
    "Influencia normativa",
    "Seguimos al grupo para ser aceptados y evitar el rechazo (Asch)."
   ],
   [
    "🗣️",
    "Influencia de la minoría",
    "Una minoría coherente y constante puede cambiar a la mayoría, más despacio pero más hondo (Moscovici)."
   ],
   [
    "⚡",
    "Obediencia (Milgram)",
    "26 de 40 participantes (65 %) llegaron a los 450 voltios ordenados por un investigador (1963). Las descargas eran falsas."
   ],
   [
    "🧑‍💼",
    "Estado agéntico",
    "Según Milgram, quien obedece se ve como instrumento de otro y no como autor de sus actos. Interpretación discutida."
   ],
   [
    "🕳️",
    "Banalidad del mal",
    "Arendt (Eichmann en Jerusalén, 1963): el gran mal puede venir de quien no piensa lo que hace, no de un monstruo."
   ],
   [
    "🔐",
    "Cárcel de Stanford",
    "Zimbardo, 1971. Se contó como prueba del poder de los roles; hoy se critica (a los guardias se les dieron indicaciones; sin grupo de control)."
   ],
   [
    "🚨",
    "Efecto espectador",
    "Cuantos más testigos de una emergencia, menos ayuda cada uno: difusión de la responsabilidad (Darley y Latané, 1968)."
   ],
   [
    "🛋️",
    "Holgazanería social",
    "En una tarea colectiva donde no se ve lo que aporta cada uno, cada persona se esfuerza menos."
   ],
   [
    "🙊",
    "Pensamiento grupal",
    "Grupo muy unido que busca el acuerdo y acalla las dudas, y decide mal (Janis, 1972; Bahía de Cochinos)."
   ],
   [
    "🏷️",
    "Estereotipo, prejuicio, discriminación",
    "Lo que pensamos de un grupo, lo que sentimos hacia él y cómo lo tratamos."
   ],
   [
    "🎨",
    "Grupo mínimo (Tajfel)",
    "Basta un criterio trivial (Klee o Kandinsky) para que favorezcamos a nuestro grupo."
   ],
   [
    "🏕️",
    "Metas supraordenadas",
    "Objetivos que solo se alcanzan cooperando; redujeron la hostilidad entre grupos en Robbers Cave (Sherif, 1954)."
   ],
   [
    "📝",
    "Consentimiento informado",
    "Aceptar libremente participar en una investigación sabiendo en qué consiste, con derecho a retirarse."
   ],
   [
    "🏫",
    "Socialización",
    "Proceso por el que interiorizamos normas, valores y papeles: primaria (familia) y secundaria (escuela, amigos, medios)."
   ],
   [
    "🌏",
    "Yo independiente e interdependiente",
    "Markus y Kitayama (1991): entenderse por los propios rasgos o por las relaciones, según la cultura."
   ],
   [
    "🌍",
    "Muestras WEIRD",
    "Henrich (2010): casi toda la psicología se ha hecho con personas de sociedades occidentales, ricas y con estudios."
   ],
   [
    "🎭",
    "Amenaza del estereotipo",
    "Temer confirmar un estereotipo negativo puede bajar el rendimiento (Steele y Aronson, 1995). Su tamaño se discute."
   ]
  ]
 },
 "psi-afectividad": {
  "name": "Afectividad, vínculos y sexualidad",
  "subject": "psi",
  "orden": 10,
  "cards": [
   [
    "🪞",
    "Autoconcepto",
    "La idea que una persona tiene de sí misma: cómo se describe."
   ],
   [
    "⚖️",
    "Autoestima",
    "La valoración que una persona hace de sí misma. El autoconcepto describe; la autoestima juzga."
   ],
   [
    "➗",
    "Fórmula de James",
    "Autoestima = éxitos / pretensiones (1890). Sube logrando más o pretendiendo menos."
   ],
   [
    "📱",
    "Comparación social",
    "Valorarnos midiéndonos con los demás (Festinger, 1954). Las redes la multiplican."
   ],
   [
    "🤝",
    "Autocompasión",
    "Tratarse con amabilidad cuando algo sale mal, como a un amigo (Neff, 2003)."
   ],
   [
    "🏝️",
    "Base segura",
    "La figura de apego desde la que el niño se atreve a explorar (Ainsworth y Bowlby)."
   ],
   [
    "🚪",
    "Situación extraña",
    "Prueba de Ainsworth: la madre sale y vuelve, y se observa la reacción del niño."
   ],
   [
    "🧸",
    "Tipos de apego",
    "Seguro, evitativo y ambivalente (Ainsworth); después se añadió el desorganizado."
   ],
   [
    "💑",
    "Apego adulto",
    "Hazan y Shaver (1987): el amor de pareja es también un proceso de apego."
   ],
   [
    "🏘️",
    "Proximidad",
    "Nos hacemos amigos sobre todo de quien tenemos cerca (Festinger, Schachter y Back, 1950)."
   ],
   [
    "🔁",
    "Efecto de mera exposición",
    "Lo que vemos muchas veces nos gusta más (Zajonc, 1968)."
   ],
   [
    "🔺",
    "Teoría triangular del amor",
    "Sternberg (1986): intimidad, pasión y compromiso."
   ],
   [
    "🌹",
    "Amor romántico (Sternberg)",
    "Intimidad y pasión, sin compromiso."
   ],
   [
    "🍊",
    "Mito de la media naranja",
    "Creer que hay una sola persona destinada a cada uno. Viene del discurso de Aristófanes en el Banquete de Platón."
   ],
   [
    "🎨",
    "El arte de amar",
    "Fromm (1956): amar se aprende. Cuidado, responsabilidad, respeto y conocimiento."
   ],
   [
    "⛓️",
    "Dependencia afectiva",
    "Necesidad extrema de la otra persona, con miedo intenso a perderla."
   ],
   [
    "💡",
    "Luz de gas",
    "Negar lo ocurrido hasta que la otra persona duda de su memoria y de su juicio."
   ],
   [
    "🔄",
    "Ciclo de la violencia",
    "Walker (1979): tensión, agresión y arrepentimiento, que se repiten."
   ],
   [
    "✅",
    "Consentimiento",
    "Acuerdo libre, consciente, concreto y reversible. El silencio no es un sí."
   ],
   [
    "🧬",
    "Sexo y género",
    "Sexo: características biológicas. Género: lo que cada sociedad espera de hombres y mujeres."
   ],
   [
    "🧭",
    "Orientación e identidad",
    "Orientación: hacia quién se siente atracción. Identidad de género: vivencia interna de ser hombre, mujer u otra identidad."
   ],
   [
    "📋",
    "Estudio de Hooker",
    "1957: expertos no distinguieron a hombres homosexuales de heterosexuales por su ajuste psicológico."
   ],
   [
    "🌧️",
    "Estrés de minorías",
    "Desgaste añadido que causa vivir con discriminación (Meyer, 2003)."
   ]
  ]
 },
 "psi-vida": {
  "name": "La psicología en la vida",
  "subject": "psi",
  "orden": 11,
  "cards": [
   [
    "⚡",
    "Modelo de vulnerabilidad-estrés",
    "El trastorno aparece cuando el estrés supera lo que la vulnerabilidad de la persona permite soportar (Zubin y Spring, 1977)."
   ],
   [
    "🛡️",
    "Factores de protección",
    "Lo que reduce la probabilidad de un problema: vínculos, descanso, sentirse capaz, proyectos."
   ],
   [
    "🌱",
    "Resiliencia",
    "Capacidad de salir adelante a pesar de la adversidad."
   ],
   [
    "🏝️",
    "Estudio de Kauai",
    "Werner siguió 40 años a 698 niños: un tercio de los de alto riesgo salió adelante, casi siempre con un adulto que creyó en ellos."
   ],
   [
    "✨",
    "«Magia corriente»",
    "Masten (2001): la resiliencia nace de recursos comunes, no de dones extraordinarios."
   ],
   [
    "🕯️",
    "Duelo",
    "Reacción normal a una pérdida importante. No es un trastorno."
   ],
   [
    "5️⃣",
    "Fases de Kübler-Ross",
    "Negación, ira, negociación, depresión y aceptación (1969). No son un orden obligado."
   ],
   [
    "📝",
    "Tareas de Worden",
    "Aceptar la pérdida, vivir el dolor, adaptarse al mundo sin la persona y seguir unido a ella mientras se vive."
   ],
   [
    "↔️",
    "Proceso dual",
    "En el duelo se oscila entre mirar a la pérdida y mirar a la vida (Stroebe y Schut, 1999)."
   ],
   [
    "⏳",
    "Duelo prolongado",
    "Dolor que sigue igual de intenso pasados muchos meses y no deja vivir. Conviene tratarlo."
   ],
   [
    "🪤",
    "Adicción",
    "Consumo o conducta que no se logra controlar y que se mantiene pese al daño."
   ],
   [
    "📈",
    "Tolerancia",
    "Hace falta cada vez más para lograr el mismo efecto."
   ],
   [
    "😰",
    "Síndrome de abstinencia",
    "Malestar físico o psíquico cuando falta la sustancia o la conducta."
   ],
   [
    "🧪",
    "Tipos de drogas",
    "Depresoras (alcohol), estimulantes (nicotina, cocaína) y perturbadoras (cannabis, LSD)."
   ],
   [
    "🎯",
    "Circuito de recompensa",
    "Sistema cerebral que nos hace repetir lo placentero (Olds y Milner, 1954). Las drogas lo activan en exceso."
   ],
   [
    "🎰",
    "Razón variable y juego",
    "El premio llega de forma imprevisible: el refuerzo que más cuesta extinguir. Así funcionan las tragaperras."
   ],
   [
    "🐀",
    "El parque de las ratas",
    "Alexander: las ratas con compañía y espacio bebieron mucha menos morfina que las aisladas."
   ],
   [
    "🚫",
    "Acoso escolar",
    "Olweus: intención de dañar, repetición y desequilibrio de fuerzas."
   ],
   [
    "👀",
    "Los papeles en el acoso",
    "Salmivalli (1996): agresor, ayudantes, quienes ríen, quienes callan, defensores y víctima."
   ],
   [
    "😤",
    "Frustración-agresión",
    "Dollard (1939): la agresión nace de la frustración."
   ],
   [
    "🕊️",
    "Declaración de Sevilla",
    "1986: no tiene base científica decir que la violencia está programada en la naturaleza humana."
   ],
   [
    "☎️",
    "024",
    "Línea de atención a la conducta suicida: gratis, confidencial, 24 horas. En peligro inmediato, 112."
   ],
   [
    "🗣️",
    "Hablar del suicidio",
    "Preguntar con calma no aumenta el riesgo. Toda mención se toma en serio."
   ],
   [
    "🔥",
    "Burnout",
    "Agotamiento emocional, trato distante y sensación de ineficacia por el trabajo (Maslach)."
   ],
   [
    "🎛️",
    "Demanda y control",
    "Karasek (1979): desgasta más el trabajo que exige mucho y deja poco margen de decisión."
   ],
   [
    "🧩",
    "Plan «si…, entonces…»",
    "Decidir de antemano cuándo y dónde se hará algo aumenta la probabilidad de hacerlo (Gollwitzer, 1999)."
   ]
  ]
 }
};
const QUIZZES = {
 "psi-psicologia": {
  "name": "¿Qué es la psicología?",
  "subject": "psi",
  "orden": 1,
  "items": [
   {
    "q": "¿Cómo se define hoy la psicología?",
    "o": [
     "Estudio del alma inmortal",
     "Ciencia de la conducta y de los procesos mentales",
     "Arte de leer el pensamiento",
     "Rama de la medicina que receta fármacos"
    ],
    "a": 1,
    "fb": "La conducta es lo observable; los procesos mentales (percibir, recordar, pensar, sentir), lo que se infiere."
   },
   {
    "q": "¿Por qué se toma 1879 como nacimiento de la psicología científica?",
    "o": [
     "Freud publicó La interpretación de los sueños",
     "Wundt fundó en Leipzig el primer laboratorio de psicología experimental",
     "Watson publicó el manifiesto conductista",
     "Darwin publicó El origen de las especies"
    ],
    "a": 1,
    "fb": "El laboratorio de Wundt separó la psicología de la filosofía y de la fisiología."
   },
   {
    "q": "¿Qué objeción puso Kant a una psicología científica?",
    "o": [
     "Que el alma no existe",
     "Que lo mental no se puede medir con matemáticas y que observarse cambia lo observado",
     "Que los animales no tienen mente",
     "Que la experiencia no enseña nada"
    ],
    "a": 1,
    "fb": "Los psicofísicos y Wundt respondieron midiendo umbrales y tiempos de reacción."
   },
   {
    "q": "¿Qué método usaba el estructuralismo de Wundt y Titchener?",
    "o": [
     "La interpretación de sueños",
     "La introspección controlada",
     "El condicionamiento",
     "La neuroimagen"
    ],
    "a": 1,
    "fb": "Pedían a observadores entrenados que describieran los elementos de su experiencia consciente."
   },
   {
    "q": "¿Por qué rechazó el conductismo la introspección?",
    "o": [
     "Porque era demasiado lenta",
     "Porque lo que cada uno dice de su conciencia no lo puede comprobar nadie más",
     "Porque solo servía con niños",
     "Porque la inventó Freud"
    ],
    "a": 1,
    "fb": "Watson propuso estudiar solo la conducta observable, que varios observadores pueden registrar."
   },
   {
    "q": "¿Qué escuela entiende la mente como procesamiento de información?",
    "o": [
     "El psicoanálisis",
     "El cognitivismo",
     "El humanismo",
     "El estructuralismo"
    ],
    "a": 1,
    "fb": "La revolución cognitiva devolvió la mente al laboratorio a mediados del siglo XX, con el ordenador como modelo."
   },
   {
    "q": "Un estudio encuentra que quienes leen más tienen más vocabulario. ¿Qué se puede concluir?",
    "o": [
     "Que leer aumenta el vocabulario, con seguridad",
     "Que las dos cosas van juntas; para saber la causa hace falta un experimento",
     "Que tener vocabulario obliga a leer",
     "Nada en absoluto"
    ],
    "a": 1,
    "fb": "Correlación no es causalidad: puede ser que leer aumente el vocabulario, que quien tiene más vocabulario lea más, o que una tercera variable influya en las dos."
   },
   {
    "q": "En un experimento sobre si la música ayuda a estudiar, ¿cuál es la variable independiente?",
    "o": [
     "La nota en la prueba",
     "Estudiar con música o sin ella",
     "La edad de los participantes",
     "El número de participantes"
    ],
    "a": 1,
    "fb": "La independiente es la que el investigador manipula; la nota es la dependiente, la que mide."
   },
   {
    "q": "¿Para qué sirve repartir a los participantes al azar en los grupos?",
    "o": [
     "Para ahorrar tiempo",
     "Para que los grupos sean equivalentes y la diferencia se deba a la variable manipulada",
     "Para que nadie sepa en qué grupo está",
     "Para tener más participantes"
    ],
    "a": 1,
    "fb": "Sin asignación al azar, los grupos podrían diferenciarse ya antes en algo que explique el resultado."
   },
   {
    "q": "¿Qué descubrió Pfungst sobre el caballo Hans?",
    "o": [
     "Que sabía sumar",
     "Que respondía a gestos involuntarios de quien preguntaba",
     "Que su dueño hacía trampa a propósito",
     "Que oía la respuesta"
    ],
    "a": 1,
    "fb": "Solo acertaba si quien preguntaba conocía la respuesta y el caballo podía verlo."
   },
   {
    "q": "¿Qué controla un diseño de doble ciego?",
    "o": [
     "El tamaño de la muestra",
     "Las expectativas del participante y de quien lo evalúa",
     "La edad de los participantes",
     "El coste del estudio"
    ],
    "a": 1,
    "fb": "Si nadie sabe quién recibe el tratamiento, las expectativas no pueden sesgar el resultado."
   },
   {
    "q": "¿Qué problema señalaron Henrich y sus colegas en 2010?",
    "o": [
     "Que los experimentos son demasiado caros",
     "Que la mayoría de los participantes eran universitarios de países occidentales y ricos",
     "Que los psicólogos no usan estadística",
     "Que no hay comités de ética"
    ],
    "a": 1,
    "fb": "Generalizar a toda la humanidad lo observado en un grupo tan particular es arriesgado."
   },
   {
    "q": "¿Cuál de estas es una señal de pseudociencia?",
    "o": [
     "Publicar los datos para que otros los revisen",
     "Afirmaciones tan vagas que nada podría contradecirlas",
     "Usar grupo de control",
     "Admitir que un resultado no se ha replicado"
    ],
    "a": 1,
    "fb": "Si nada puede refutar una afirmación, no se puede poner a prueba. Es el criterio de Popper."
   },
   {
    "q": "¿Qué diferencia a un psiquiatra de un psicólogo?",
    "o": [
     "El psiquiatra es médico y puede recetar fármacos",
     "El psicólogo es médico",
     "El psiquiatra solo trata a niños",
     "No hay ninguna diferencia"
    ],
    "a": 0,
    "fb": "El psicólogo ha estudiado Psicología y trata con técnicas psicológicas; a menudo trabajan juntos."
   },
   {
    "q": "«La naturaleza la explicamos; la vida del alma la comprendemos». ¿Quién lo dijo y qué plantea?",
    "o": [
     "Kant: que la psicología no puede medir",
     "Dilthey: que las ciencias humanas buscan comprender significados y no solo causas",
     "Popper: que la psicología no es refutable",
     "Comte: que la introspección es imposible"
    ],
    "a": 1,
    "fb": "La psicología actual combina las dos cosas: experimentos que buscan causas y métodos que interpretan."
   }
  ]
 },
 "psi-cerebro": {
  "name": "Mente y cerebro",
  "subject": "psi",
  "orden": 2,
  "items": [
   {
    "q": "¿Qué idea de la frenología de Gall resultó fecunda, aunque la frenología fuera falsa?",
    "o": [
     "Que los bultos del cráneo indican el carácter",
     "Que funciones distintas dependen de zonas distintas del cerebro",
     "Que el alma está en la glándula pineal",
     "Que el corazón es la sede del pensamiento"
    ],
    "a": 1,
    "fb": "La localización se confirmó con Broca en 1861; lo de los bultos del cráneo era pseudociencia."
   },
   {
    "q": "¿Qué demostró Ramón y Cajal?",
    "o": [
     "Que el sistema nervioso es una red continua",
     "Que el sistema nervioso está formado por células individuales, las neuronas",
     "Que el cerebro tiene dos hemisferios",
     "Que las hormonas viajan por la sangre"
    ],
    "a": 1,
    "fb": "Es la doctrina de la neurona, por la que recibió el Nobel en 1906."
   },
   {
    "q": "¿Qué parte de la neurona conduce el impulso hacia otras células?",
    "o": [
     "Las dendritas",
     "El cuerpo celular",
     "El axón",
     "La mielina"
    ],
    "a": 2,
    "fb": "Las dendritas reciben, el cuerpo integra y el axón conduce; la mielina lo recubre y acelera la señal."
   },
   {
    "q": "¿Qué dice la ley del todo o nada?",
    "o": [
     "Que una neurona dispara el impulso entero o no lo dispara",
     "Que usamos todo el cerebro o nada",
     "Que los neurotransmisores excitan siempre",
     "Que la mielina está en todos los axones"
    ],
    "a": 0,
    "fb": "La intensidad de un estímulo se codifica en la frecuencia de los disparos, no en su tamaño."
   },
   {
    "q": "¿Dónde actúan casi todas las drogas y los psicofármacos?",
    "o": [
     "En el núcleo de la neurona",
     "En la sinapsis",
     "En el cuerpo calloso",
     "En la mielina"
    ],
    "a": 1,
    "fb": "Imitan a un neurotransmisor, bloquean su receptor o impiden que se retire."
   },
   {
    "q": "Tras un susto, el corazón se acelera y las pupilas se dilatan. ¿Qué parte del sistema nervioso lo produce?",
    "o": [
     "El sistema somático",
     "La rama simpática del sistema autónomo",
     "La rama parasimpática",
     "El cerebelo"
    ],
    "a": 1,
    "fb": "La simpática activa; la parasimpática devuelve la calma."
   },
   {
    "q": "Una lesión en el hipocampo dificulta sobre todo…",
    "o": [
     "La visión",
     "Formar recuerdos nuevos",
     "El equilibrio",
     "La producción del habla"
    ],
    "a": 1,
    "fb": "Es lo que le ocurrió a Henry Molaison. La visión depende del lóbulo occipital; el equilibrio, del cerebelo."
   },
   {
    "q": "¿En qué lóbulo está la corteza que planifica, decide y controla los impulsos?",
    "o": [
     "Occipital",
     "Temporal",
     "Parietal",
     "Frontal"
    ],
    "a": 3,
    "fb": "La corteza prefrontal, en la parte delantera del lóbulo frontal."
   },
   {
    "q": "En el homúnculo de Penfield, ¿por qué las manos ocupan más corteza que la espalda?",
    "o": [
     "Porque son más grandes",
     "Porque exigen más precisión",
     "Porque están más cerca del cerebro",
     "Por azar"
    ],
    "a": 1,
    "fb": "El espacio en la corteza depende de la precisión del movimiento y de la sensibilidad, no del tamaño."
   },
   {
    "q": "A un paciente con el cuerpo calloso cortado se le muestra un objeto solo al hemisferio derecho. ¿Qué ocurre?",
    "o": [
     "Lo nombra sin problema",
     "Dice no haber visto nada, pero su mano izquierda puede elegirlo",
     "No puede elegirlo con ninguna mano",
     "Lo ve doble"
    ],
    "a": 1,
    "fb": "El hemisferio derecho lo ha visto, pero el lenguaje depende sobre todo del izquierdo, que no ha recibido la información."
   },
   {
    "q": "«Las personas creativas usan más el hemisferio derecho». ¿Qué dice la investigación?",
    "o": [
     "Que es cierto",
     "Que no hay personas que usen más un hemisferio que el otro",
     "Que usan más el izquierdo",
     "Que no usan ninguno"
    ],
    "a": 1,
    "fb": "Un estudio de 2013 con más de mil cerebros no encontró ese patrón. Algunas funciones están lateralizadas, pero los hemisferios trabajan juntos."
   },
   {
    "q": "¿Qué enseña el experimento del salmón muerto?",
    "o": [
     "Que los peces piensan",
     "Que un análisis estadístico descuidado de la neuroimagen puede dar resultados falsos",
     "Que la resonancia no funciona",
     "Que el cerebro sigue activo tras la muerte"
    ],
    "a": 1,
    "fb": "Se publicó como advertencia: las imágenes de cerebros «iluminados» dependen de análisis delicados."
   },
   {
    "q": "¿Qué mostró el estudio de los taxistas de Londres?",
    "o": [
     "Que el cerebro adulto no cambia",
     "Que la experiencia modifica el cerebro: su hipocampo posterior era mayor",
     "Que conducir daña la memoria",
     "Que la inteligencia es innata"
    ],
    "a": 1,
    "fb": "Es un ejemplo de plasticidad: y era mayor cuanto más tiempo llevaban en el oficio."
   },
   {
    "q": "Una heredabilidad del 50 % para un rasgo significa que…",
    "o": [
     "La mitad del rasgo de cada persona viene de sus genes",
     "La mitad de las diferencias entre personas de esa población se asocia a diferencias genéticas",
     "El rasgo no se puede cambiar",
     "El ambiente no influye"
    ],
    "a": 1,
    "fb": "Es un dato sobre una población y un ambiente concretos, no sobre un individuo; si el ambiente cambia, cambia."
   },
   {
    "q": "¿Qué encontró Libet (1983)?",
    "o": [
     "Que la intención consciente va antes que cualquier actividad cerebral",
     "Que la actividad que prepara el movimiento empieza antes de la intención consciente",
     "Que no hay actividad cerebral antes de moverse",
     "Que la voluntad es más rápida que el reflejo"
    ],
    "a": 1,
    "fb": "Algo más de medio segundo antes del movimiento, frente a unos 200 milisegundos de la intención. Qué significa eso para la libertad se sigue discutiendo."
   }
  ]
 },
 "psi-percepcion": {
  "name": "Percepción y atención",
  "subject": "psi",
  "orden": 3,
  "items": [
   {
    "q": "¿Qué diferencia la percepción de la sensación?",
    "o": [
     "La percepción ocurre en los ojos y la sensación en el cerebro",
     "La sensación capta el estímulo; la percepción lo organiza e interpreta",
     "Son dos nombres del mismo proceso",
     "La sensación es consciente y la percepción no"
    ],
    "a": 1,
    "fb": "La sensación es recibir y transducir el estímulo; la percepción, sobre todo en el cerebro, lo organiza y le da significado."
   },
   {
    "q": "Notas que te añaden 10 gramos a una carta, pero no a una mochila de 10 kilos. ¿Qué lo explica?",
    "o": [
     "La adaptación sensorial",
     "La ley de cierre",
     "La ley de Weber: el umbral diferencial es proporcional al estímulo de partida",
     "La ceguera al cambio"
    ],
    "a": 2,
    "fb": "Según la ley de Weber, cuanto mayor es el estímulo de partida, mayor tiene que ser la diferencia para notarla."
   },
   {
    "q": "Entras en una panadería y al rato dejas de notar el olor. ¿Qué fenómeno es?",
    "o": [
     "Adaptación sensorial",
     "Constancia perceptiva",
     "Procesamiento descendente",
     "Efecto Stroop"
    ],
    "a": 0,
    "fb": "Ante un estímulo constante, los receptores responden cada vez menos: el sistema nervioso registra sobre todo los cambios."
   },
   {
    "q": "Ves un círculo dibujado con un hueco y lo sigues viendo como un círculo. ¿Qué ley de la Gestalt actúa?",
    "o": [
     "Proximidad",
     "Cierre",
     "Destino común",
     "Semejanza"
    ],
    "a": 1,
    "fb": "La ley de cierre: completamos las figuras incompletas."
   },
   {
    "q": "¿Qué mostró Wertheimer en 1912 con dos luces que se encendían por turnos?",
    "o": [
     "Que la retina tiene un punto ciego",
     "Que percibimos un movimiento que no está en ninguna de las dos luces",
     "Que los colores dependen de la iluminación",
     "Que la atención funciona como un filtro"
    ],
    "a": 1,
    "fb": "El movimiento aparente lo pone la percepción. Fue el punto de partida de la Gestalt, y es el principio del cine."
   },
   {
    "q": "Una amiga se aleja por la calle y no te parece que encoja. ¿Por qué?",
    "o": [
     "Por la constancia de tamaño",
     "Por la ilusión de Müller-Lyer",
     "Por la ceguera por falta de atención",
     "Porque su imagen en la retina no cambia"
    ],
    "a": 0,
    "fb": "Su imagen en la retina sí se hace más pequeña, pero la constancia de tamaño nos la hace ver del mismo tamaño."
   },
   {
    "q": "¿Cuál de estas claves de profundidad necesita los dos ojos?",
    "o": [
     "La perspectiva lineal",
     "La interposición",
     "La disparidad retiniana",
     "El gradiente de textura"
    ],
    "a": 2,
    "fb": "La disparidad retiniana compara las dos imágenes, un poco distintas, que recibe cada ojo. Las demás funcionan con un solo ojo."
   },
   {
    "q": "¿Qué tiene de particular una ilusión perceptiva?",
    "o": [
     "Desaparece en cuanto sabemos que es falsa",
     "Se percibe algo que no existe",
     "Se mantiene aunque sepamos que es falsa",
     "Solo la sufren personas con problemas de vista"
    ],
    "a": 2,
    "fb": "La ilusión no se corrige al saberla: las líneas de Müller-Lyer se siguen viendo distintas después de medirlas. Si se percibe algo que no existe, es una alucinación."
   },
   {
    "q": "Según Segall, Campbell y Herskovits (1966), ¿en quiénes era más fuerte la ilusión de Müller-Lyer?",
    "o": [
     "En los niños pequeños de cualquier cultura",
     "En quienes viven rodeados de edificios con ángulos rectos",
     "En las personas con más estudios",
     "En nadie: la ilusión es igual en todas las culturas"
    ],
    "a": 1,
    "fb": "Es una pista de que el aprendizaje interviene en la percepción, aunque sus resultados se siguen discutiendo."
   },
   {
    "q": "El mismo signo se lee como B en «A B C» y como 13 en «12 13 14». ¿Qué muestra?",
    "o": [
     "El procesamiento descendente: el contexto guía la interpretación",
     "La ley de Weber",
     "La adaptación sensorial",
     "La disparidad retiniana"
    ],
    "a": 0,
    "fb": "El estímulo no cambia; cambia lo que esperamos. Es procesamiento de arriba abajo."
   },
   {
    "q": "En el experimento de Simons y Chabris (1999), ¿qué le pasó a casi la mitad de los participantes?",
    "o": [
     "Contaron mal los pases",
     "No vieron a la persona disfrazada de gorila",
     "Vieron un gorila que no estaba",
     "Se negaron a terminar la tarea"
    ],
    "a": 1,
    "fb": "Es la ceguera por falta de atención: lo que no atendemos puede no llegar a la conciencia, aunque esté en el centro de la imagen."
   },
   {
    "q": "¿Qué explica mejor el efecto Stroop?",
    "o": [
     "Que vemos peor los colores oscuros",
     "Que leer es un proceso automático que interfiere con nombrar el color",
     "Que la memoria a corto plazo es limitada",
     "Que los colores se perciben por separado de las formas"
    ],
    "a": 1,
    "fb": "Leer es tan automático que la palabra «ROJO» interfiere cuando hay que decir que la tinta es azul."
   },
   {
    "q": "Oyes tu nombre en una conversación ajena, en medio del ruido de una fiesta. ¿Qué pone en duda?",
    "o": [
     "Que la atención sea un filtro que bloquea del todo lo no atendido",
     "Que existan los umbrales sensoriales",
     "Que la percepción sea una construcción",
     "Que haya claves de profundidad"
    ],
    "a": 0,
    "fb": "Si la atención bloqueara del todo los demás canales, no oirías tu nombre. Por eso Treisman propuso que el filtro atenúa en lugar de bloquear."
   },
   {
    "q": "¿Qué filósofo propuso que el espacio y el tiempo son formas de nuestra sensibilidad y no propiedades de las cosas en sí?",
    "o": [
     "Hume",
     "Platón",
     "Kant",
     "Locke"
    ],
    "a": 2,
    "fb": "Para Kant conocemos los fenómenos, las cosas tal como se nos aparecen a través de las formas de la sensibilidad."
   },
   {
    "q": "¿Qué encontró en 2011 el equipo de Richard Held sobre la pregunta de Molyneux?",
    "o": [
     "Que los recién operados reconocían a la vista lo que conocían por el tacto desde el primer momento",
     "Que no lo reconocían justo después de la operación, pero lo aprendían en pocos días",
     "Que nunca llegaban a reconocerlo",
     "Que la pregunta no se puede investigar con personas"
    ],
    "a": 1,
    "fb": "Al principio no transferían lo aprendido por el tacto a la vista, como pensaba Locke; pero lo aprendían deprisa."
   }
  ]
 },
 "psi-memoria": {
  "name": "Memoria",
  "subject": "psi",
  "orden": 4,
  "items": [
   {
    "q": "Te presentan a alguien y a los dos minutos no sabes cómo se llama, porque estabas pensando en otra cosa. ¿En qué fase falló la memoria, probablemente?",
    "o": [
     "En la codificación",
     "En el almacenamiento a largo plazo",
     "En la recuperación",
     "En la consolidación durante el sueño"
    ],
    "a": 0,
    "fb": "Sin atención, la información no llega a codificarse: no pasa de la memoria sensorial."
   },
   {
    "q": "¿Por qué un test de opciones suele ser más fácil que una pregunta abierta?",
    "o": [
     "Porque reconocer es más fácil que recordar",
     "Porque mide la memoria a corto plazo",
     "Porque las opciones borran la interferencia",
     "Porque no necesita codificación"
    ],
    "a": 0,
    "fb": "Reconocer es identificar la información entre varias; recordar es sacarla sin ayuda."
   },
   {
    "q": "¿Qué mostró Sperling (1960) con la tabla de doce letras?",
    "o": [
     "Que solo vemos cuatro letras",
     "Que la imagen entera estaba en la memoria sensorial, pero se borraba enseguida",
     "Que la memoria a corto plazo es ilimitada",
     "Que recordamos mejor las letras del centro"
    ],
    "a": 1,
    "fb": "Si un tono indicaba qué fila decir justo después, acertaban casi todas: la información estaba, pero duraba menos de un segundo."
   },
   {
    "q": "En una lista de quince palabras recuerdas mejor las primeras y las últimas. Si esperas treinta segundos contando antes de responder, ¿qué desaparece?",
    "o": [
     "El efecto de primacía",
     "El efecto de recencia",
     "Los dos",
     "Ninguno"
    ],
    "a": 1,
    "fb": "Las últimas estaban aún en la memoria a corto plazo y se pierden con la espera; las primeras ya habían pasado a largo plazo."
   },
   {
    "q": "Repetir «la, la, la» en voz alta dificulta recordar una lista de palabras, pero no dónde estaban unas figuras. ¿Qué apoya?",
    "o": [
     "El modelo de memoria de trabajo de Baddeley y Hitch",
     "La curva del olvido",
     "La teoría de la represión",
     "El efecto de prueba"
    ],
    "a": 0,
    "fb": "Las palabras usan el bucle fonológico, que la repetición ocupa; las posiciones, la agenda visoespacial."
   },
   {
    "q": "¿Qué tipo de memoria conservaba Henry Molaison cuando aprendía a dibujar en un espejo sin recordar haberlo practicado?",
    "o": [
     "Episódica",
     "Semántica",
     "Procedimental",
     "Sensorial"
    ],
    "a": 2,
    "fb": "Su memoria explícita no formaba recuerdos nuevos, pero la procedimental, que se muestra al hacer, sí funcionaba."
   },
   {
    "q": "«París es la capital de Francia», sin saber cuándo lo aprendiste, es un ejemplo de memoria…",
    "o": [
     "Episódica",
     "Semántica",
     "Procedimental",
     "Implícita"
    ],
    "a": 1,
    "fb": "La memoria semántica guarda conocimientos generales sin su lugar ni su momento."
   },
   {
    "q": "Tras un golpe en la cabeza, alguien no recuerda nada de la media hora anterior. ¿Qué tipo de amnesia es?",
    "o": [
     "Anterógrada",
     "Retrógrada",
     "Procedimental",
     "Semántica"
    ],
    "a": 1,
    "fb": "Se pierden recuerdos de antes de la lesión; los más recientes, aún sin consolidar, son los más frágiles."
   },
   {
    "q": "Según Craik y Lockhart, ¿qué tarea deja mejor recuerdo de una palabra?",
    "o": [
     "Decidir si está en mayúsculas",
     "Contar sus letras",
     "Decidir si encaja en una frase",
     "Decidir si rima con otra"
    ],
    "a": 2,
    "fb": "Procesar el significado es más profundo que procesar la forma o el sonido, y deja una huella más duradera."
   },
   {
    "q": "Según Roediger y Karpicke (2006), ¿qué rinde más una semana después?",
    "o": [
     "Releer el texto varias veces",
     "Intentar escribir lo que se recuerda",
     "Subrayar las ideas principales",
     "Copiar el texto"
    ],
    "a": 1,
    "fb": "Es el efecto de prueba: recordar refuerza lo aprendido. A los cinco minutos rendía más releer, pero a la semana se invertía."
   },
   {
    "q": "¿Qué forma tiene la curva del olvido de Ebbinghaus?",
    "o": [
     "Se olvida al mismo ritmo todo el tiempo",
     "Se olvida poco al principio y mucho después",
     "Se olvida muy deprisa al principio y después cada vez más despacio",
     "No se olvida nada durante el primer día"
    ],
    "a": 2,
    "fb": "En la primera hora perdía más de la mitad; después el olvido se frenaba. La curva se ha replicado (Murre y Dros, 2015)."
   },
   {
    "q": "Cambias de contraseña y ya no recuerdas la anterior. ¿Qué es?",
    "o": [
     "Interferencia proactiva",
     "Interferencia retroactiva",
     "Amnesia anterógrada",
     "Recuerdo de destello"
    ],
    "a": 1,
    "fb": "Lo nuevo estorba a lo antiguo: interferencia retroactiva. Si la antigua te hiciera equivocarte con la nueva, sería proactiva."
   },
   {
    "q": "¿Qué mostraron Loftus y Palmer (1974) con la pregunta del accidente?",
    "o": [
     "Que los testigos recuerdan mejor los detalles violentos",
     "Que una palabra de la pregunta puede cambiar el recuerdo",
     "Que la memoria de los coches es implícita",
     "Que los recuerdos no cambian con el tiempo"
    ],
    "a": 1,
    "fb": "Con «se estrellaron» calculaban más velocidad y, una semana después, más del doble «recordaba» cristales rotos que no estaban en el vídeo."
   },
   {
    "q": "En los recuerdos de destello del estudio del Challenger, ¿qué pasó dos años y medio después?",
    "o": [
     "Los recuerdos eran idénticos a los del primer día",
     "Muchos habían cambiado, y sus autores estaban muy seguros de la nueva versión",
     "Nadie recordaba nada",
     "Solo cambiaban los detalles sin importancia"
    ],
    "a": 1,
    "fb": "La viveza y la seguridad de un recuerdo no garantizan su exactitud."
   },
   {
    "q": "¿Qué objeción hizo Thomas Reid a Locke con el caso del valiente oficial?",
    "o": [
     "Que la memoria no existe",
     "Que el criterio de la memoria lleva a un absurdo: el general sería el oficial y este el niño, pero el general no sería el niño",
     "Que el cuerpo no cambia con los años",
     "Que solo los niños tienen identidad personal"
    ],
    "a": 1,
    "fb": "La identidad debería ser transitiva; con el criterio de la memoria de Locke, no lo es."
   }
  ]
 },
 "psi-aprendizaje": {
  "name": "Aprendizaje",
  "subject": "psi",
  "orden": 5,
  "items": [
   {
    "q": "¿Cuál de estos cambios NO es aprendizaje en sentido psicológico?",
    "o": [
     "Saber montar en bici tras practicar",
     "Dejar de oír el ruido de la calle tras unos días",
     "Estar torpe por el cansancio",
     "Evitar una comida que te sentó mal"
    ],
    "a": 2,
    "fb": "El aprendizaje es un cambio relativamente duradero por la experiencia; el cansancio produce un cambio pasajero."
   },
   {
    "q": "En el experimento de Pávlov, ¿qué es el sonido antes del condicionamiento?",
    "o": [
     "Estímulo incondicionado",
     "Estímulo neutro",
     "Respuesta condicionada",
     "Refuerzo positivo"
    ],
    "a": 1,
    "fb": "Antes de asociarse a la comida no provoca salivación: es neutro. Después pasa a ser estímulo condicionado."
   },
   {
    "q": "Tras extinguir la salivación ante el sonido, el perro descansa y al día siguiente vuelve a salivar un poco al oírlo. ¿Qué es?",
    "o": [
     "Generalización",
     "Discriminación",
     "Recuperación espontánea",
     "Moldeamiento"
    ],
    "a": 2,
    "fb": "La respuesta extinguida reaparece, más débil, tras un descanso: la extinción no borra lo aprendido."
   },
   {
    "q": "El pequeño Albert acabó teniendo miedo también a un conejo y a un abrigo de piel. ¿Qué fenómeno es?",
    "o": [
     "Extinción",
     "Generalización",
     "Habituación",
     "Aprendizaje latente"
    ],
    "a": 1,
    "fb": "Estímulos parecidos al condicionado (la rata blanca) provocan también la respuesta."
   },
   {
    "q": "¿Qué mostraron Garcia y Koelling (1966)?",
    "o": [
     "Que cualquier estímulo se asocia igual de fácil con cualquier consecuencia",
     "Que se aprende enseguida a evitar un sabor que sienta mal, pero no una luz o un sonido",
     "Que las ratas no pueden aprender por condicionamiento",
     "Que el castigo no funciona"
    ],
    "a": 1,
    "fb": "La biología nos prepara para aprender unas asociaciones más que otras."
   },
   {
    "q": "Te pones el cinturón y deja de sonar el pitido del coche; desde entonces te lo pones antes. ¿Qué es?",
    "o": [
     "Refuerzo positivo",
     "Refuerzo negativo",
     "Castigo positivo",
     "Castigo negativo"
    ],
    "a": 1,
    "fb": "Se quita algo desagradable y la conducta aumenta: refuerzo negativo, que no es un castigo."
   },
   {
    "q": "Te quitan el móvil una semana por llegar tarde a casa. Si funciona, ¿qué es?",
    "o": [
     "Refuerzo negativo",
     "Castigo negativo",
     "Castigo positivo",
     "Extinción"
    ],
    "a": 1,
    "fb": "Se quita algo agradable para que la conducta disminuya: castigo negativo."
   },
   {
    "q": "¿Por qué cuesta tanto dejar de mirar las notificaciones?",
    "o": [
     "Porque llegan con refuerzo continuo",
     "Porque llegan con un programa de razón variable, el más resistente a la extinción",
     "Porque son un castigo positivo",
     "Porque producen habituación"
    ],
    "a": 1,
    "fb": "No sabes cuándo habrá algo nuevo, como en una tragaperras, y por eso miras una y otra vez."
   },
   {
    "q": "¿Qué es la ley del efecto?",
    "o": [
     "Las conductas con consecuencias satisfactorias tienden a repetirse",
     "Todo estímulo neutro acaba siendo condicionado",
     "El efecto de un estímulo depende de su intensidad",
     "Aprendemos mirando a otros"
    ],
    "a": 0,
    "fb": "La formuló Thorndike a partir de sus gatos en las cajas problema."
   },
   {
    "q": "Unos perros que no pudieron evitar unas descargas no intentan escapar después, cuando sí pueden. ¿Qué es?",
    "o": [
     "Aprendizaje latente",
     "Insight",
     "Indefensión aprendida",
     "Desensibilización"
    ],
    "a": 2,
    "fb": "Seligman y Maier (1967): aprendieron que hicieran lo que hicieran no servía de nada."
   },
   {
    "q": "Sultán, el chimpancé de Köhler, encaja de pronto dos cañas para alcanzar un plátano. ¿Qué tipo de aprendizaje es?",
    "o": [
     "Por ensayo y error gradual",
     "Por comprensión súbita (insight)",
     "Condicionamiento clásico",
     "Habituación"
    ],
    "a": 1,
    "fb": "No acertó poco a poco: reorganizó la situación de golpe. Es un aprendizaje cognitivo."
   },
   {
    "q": "¿Qué demostraron las ratas de Tolman que recorrían el laberinto sin premio?",
    "o": [
     "Que sin refuerzo no hay aprendizaje",
     "Que habían aprendido el laberinto y lo mostraron cuando hubo comida",
     "Que las ratas no tienen memoria espacial",
     "Que el castigo es más eficaz que el premio"
    ],
    "a": 1,
    "fb": "Fue un aprendizaje latente: formaron un mapa cognitivo del lugar."
   },
   {
    "q": "¿Qué mostró el experimento del muñeco Bobo (1961)?",
    "o": [
     "Que los niños solo aprenden con premios",
     "Que se aprende observando a un modelo, sin refuerzo directo",
     "Que la agresividad es innata",
     "Que el miedo se condiciona"
    ],
    "a": 1,
    "fb": "Los niños imitaron al adulto sin que nadie los reforzara: aprendizaje vicario u observacional."
   },
   {
    "q": "¿Qué criticó Chomsky en su reseña de 1959 al libro de Skinner sobre el lenguaje?",
    "o": [
     "Que el lenguaje se aprende solo por imitación y refuerzo",
     "Que los animales no pueden aprender",
     "Que la psicología debe estudiar la conducta",
     "Que los niños no imitan"
    ],
    "a": 0,
    "fb": "Los niños dominan reglas que nadie les ha enseñado y dicen frases que nunca han oído: el refuerzo no basta."
   },
   {
    "q": "«Practicando la justicia nos hacemos justos». ¿De quién es la idea y qué une con este tema?",
    "o": [
     "De Platón: aprender es recordar",
     "De Aristóteles: el carácter se forma con hábitos",
     "De Hume: la costumbre es la guía de la vida",
     "De Skinner: la libertad es una ilusión"
    ],
    "a": 1,
    "fb": "Ética a Nicómaco, II, 1: las virtudes morales se adquieren por la repetición de actos."
   }
  ]
 },
 "psi-pensamiento": {
  "name": "Pensamiento, lenguaje e inteligencia",
  "subject": "psi",
  "orden": 6,
  "items": [
   {
    "q": "La gente responde más deprisa a «¿un gorrión es un pájaro?» que a «¿un pingüino es un pájaro?». ¿Qué apoya?",
    "o": [
     "La definición clásica de los conceptos",
     "La teoría de los prototipos de Rosch",
     "La hipótesis de Sapir-Whorf",
     "El efecto marco"
    ],
    "a": 1,
    "fb": "Comparamos con un ejemplar típico; el gorrión se parece más al prototipo de pájaro que el pingüino."
   },
   {
    "q": "En la tarea de Wason (E, K, 4, 7; «si vocal, entonces par»), ¿qué tarjetas hay que girar para ver si la regla es falsa?",
    "o": [
     "La E y el 4",
     "La E y el 7",
     "Solo la E",
     "La K y el 4"
    ],
    "a": 1,
    "fb": "La E podría tener un impar detrás y el 7 podría tener una vocal: son las únicas que pueden refutar la regla. El 4 no puede refutarla."
   },
   {
    "q": "¿Por qué casi todo el mundo gira el 4 en la tarea de Wason?",
    "o": [
     "Porque busca casos que confirmen la regla",
     "Porque no entiende las instrucciones",
     "Porque el 4 es par",
     "Porque recuerda mal las tarjetas"
    ],
    "a": 0,
    "fb": "Es el sesgo de confirmación: buscamos lo que confirma, no lo que podría refutar."
   },
   {
    "q": "El 85 % juzgó más probable que Linda fuera «cajera y activista feminista» que «cajera». ¿Por qué es un error?",
    "o": [
     "Porque Linda no existe",
     "Porque la conjunción de dos sucesos no puede ser más probable que uno solo",
     "Porque las cajeras no suelen ser activistas",
     "Porque faltan datos"
    ],
    "a": 1,
    "fb": "Es la falacia de la conjunción: el parecido con el retrato (representatividad) tapa la lógica."
   },
   {
    "q": "«Se salvarán 200 de 600» y «morirán 400 de 600» llevan a decisiones distintas. ¿Qué efecto es?",
    "o": [
     "Aversión a la pérdida",
     "Efecto marco",
     "Anclaje",
     "Disposición mental"
    ],
    "a": 1,
    "fb": "Las opciones son idénticas; solo cambia cómo se presentan."
   },
   {
    "q": "Según la teoría de las perspectivas, ¿cuánto pesa una pérdida frente a una ganancia del mismo tamaño?",
    "o": [
     "Lo mismo",
     "Aproximadamente la mitad",
     "Aproximadamente el doble",
     "Diez veces más"
    ],
    "a": 2,
    "fb": "Perder duele más de lo que alegra ganar lo mismo: aversión a la pérdida."
   },
   {
    "q": "¿Qué es el Sistema 1 de Kahneman?",
    "o": [
     "Un modo de pensar lento y deliberado",
     "Un modo de pensar rápido, automático e intuitivo",
     "El conjunto de reglas de la lógica",
     "La memoria de trabajo"
    ],
    "a": 1,
    "fb": "El Sistema 2 es el lento y deliberado; los errores aparecen cuando no revisa lo que propone el Sistema 1."
   },
   {
    "q": "En el problema de la vela de Duncker, ¿por qué costaba más la solución cuando la caja venía llena de chinchetas?",
    "o": [
     "Por la disposición mental",
     "Por la fijación funcional: se veía la caja solo como recipiente",
     "Por falta de inteligencia",
     "Por la aversión a la pérdida"
    ],
    "a": 1,
    "fb": "La función habitual del objeto impedía verlo como soporte."
   },
   {
    "q": "¿Cuántos usos se te ocurren para un ladrillo? ¿Qué tipo de pensamiento mide esa pregunta?",
    "o": [
     "Convergente",
     "Divergente",
     "Deductivo",
     "Algorítmico"
    ],
    "a": 1,
    "fb": "El pensamiento divergente busca muchas respuestas posibles (Guilford); los test de inteligencia miden sobre todo el convergente."
   },
   {
    "q": "Un niño dice «yo sabo» aunque nunca lo ha oído. ¿Qué apoya?",
    "o": [
     "Que el lenguaje se aprende solo por imitación",
     "Que aplica reglas gramaticales que ha extraído él solo",
     "Que tiene un problema de memoria",
     "Que el lenguaje es pragmático"
    ],
    "a": 1,
    "fb": "Generaliza la regla de los verbos regulares: un argumento de Chomsky contra la imitación y el refuerzo."
   },
   {
    "q": "¿Qué sugiere el caso de Genie, descubierta a los trece años sin haber aprendido a hablar?",
    "o": [
     "Que el lenguaje no se puede aprender nunca después de los cinco años",
     "Que puede haber un periodo crítico para la gramática",
     "Que el vocabulario es innato",
     "Que la hipótesis de Sapir-Whorf es cierta"
    ],
    "a": 1,
    "fb": "Aprendió muchas palabras, pero nunca dominó la gramática. Es un caso único y con muchas variables, así que se interpreta con cautela."
   },
   {
    "q": "Los dani, con solo dos términos básicos de color, recordaban mejor los colores típicos de cada gama, como los hablantes de inglés. ¿Qué cuestiona?",
    "o": [
     "La versión fuerte de Sapir-Whorf",
     "La teoría de los prototipos",
     "La gramática universal",
     "El efecto Flynn"
    ],
    "a": 0,
    "fb": "Sin palabras para esos colores, los percibían y recordaban de forma parecida: la lengua no limita tanto el pensamiento."
   },
   {
    "q": "¿Para qué prepararon Binet y Simon el primer test de inteligencia (1905)?",
    "o": [
     "Para seleccionar a los soldados",
     "Para detectar qué niños necesitaban ayuda en la escuela",
     "Para medir una inteligencia innata y fija",
     "Para restringir la inmigración"
    ],
    "a": 1,
    "fb": "Binet advirtió de que su test no medía algo fijo ni innato; los usos para seleccionar y discriminar vinieron después."
   },
   {
    "q": "¿Qué propuso Spearman con el factor g?",
    "o": [
     "Que hay ocho inteligencias independientes",
     "Que quien puntúa alto en una prueba suele puntuar alto en las demás, por una inteligencia general",
     "Que la inteligencia no se puede medir",
     "Que la inteligencia es solo creatividad"
    ],
    "a": 1,
    "fb": "Gardner y Thurstone propusieron después varias inteligencias o aptitudes, con distinto apoyo empírico."
   },
   {
    "q": "¿Qué muestra el efecto Flynn?",
    "o": [
     "Que el CI es totalmente genético",
     "Que las puntuaciones medias de CI subieron mucho en pocas generaciones, lo que prueba el peso del ambiente",
     "Que los test están mal hechos",
     "Que la inteligencia baja con la edad"
    ],
    "a": 1,
    "fb": "Unos tres puntos por década en el siglo XX: los genes no cambian tan deprisa."
   }
  ]
 },
 "psi-emocion": {
  "name": "Emoción y motivación",
  "subject": "psi",
  "orden": 7,
  "items": [
   {
    "q": "¿Cuál de estos NO es un componente de la emoción?",
    "o": [
     "Los cambios del cuerpo",
     "La valoración de la situación",
     "La expresión y la tendencia a actuar",
     "El cociente intelectual"
    ],
    "a": 3,
    "fb": "Los componentes son el fisiológico, el cognitivo, el expresivo-conductual y el subjetivo."
   },
   {
    "q": "«No lloramos porque estemos tristes: estamos tristes porque lloramos». ¿Qué teoría lo dice?",
    "o": [
     "Cannon-Bard",
     "James-Lange",
     "Dos factores",
     "Valoración cognitiva"
    ],
    "a": 1,
    "fb": "Para James y Lange, la emoción es la percepción de los cambios del cuerpo."
   },
   {
    "q": "¿Qué objetó Cannon a la teoría de James-Lange?",
    "o": [
     "Que las emociones no existen",
     "Que los cambios del cuerpo son demasiado parecidos entre emociones distintas para explicarlas",
     "Que no hay cambios corporales en la emoción",
     "Que la emoción depende de la cultura"
    ],
    "a": 1,
    "fb": "El corazón se acelera igual en el miedo y en la ira: el cuerpo solo no basta para distinguirlas."
   },
   {
    "q": "En el experimento de Schachter y Singer, ¿de qué dependía que los no informados se sintieran eufóricos o enfadados?",
    "o": [
     "De la dosis de adrenalina",
     "De cómo se comportaba el cómplice en la sala",
     "De su personalidad",
     "De la hora del día"
    ],
    "a": 1,
    "fb": "La misma activación se interpretó de una forma u otra según el contexto: activación más interpretación."
   },
   {
    "q": "Los hombres abordados en un puente colgante llamaron más a la entrevistadora. ¿Cómo se explica?",
    "o": [
     "Por la atribución errónea de la activación: tomaron parte del miedo por atracción",
     "Porque el puente era más bonito",
     "Por la ley de Yerkes-Dodson",
     "Por la sobrejustificación"
    ],
    "a": 0,
    "fb": "Dutton y Aron (1974): la activación producida por el miedo se atribuyó en parte a la persona."
   },
   {
    "q": "Saltas hacia atrás al ver algo alargado en el suelo y un instante después ves que es un palo. ¿Qué lo explica?",
    "o": [
     "La jerarquía de Maslow",
     "Las dos vías a la amígdala de LeDoux",
     "El síndrome general de adaptación",
     "El efecto de sobrejustificación"
    ],
    "a": 1,
    "fb": "La vía rápida y tosca dispara la respuesta; la lenta, que pasa por la corteza, la corrige."
   },
   {
    "q": "¿Qué le pasaba a «Elliot», el paciente de Damasio, tras su lesión en la corteza prefrontal?",
    "o": [
     "Perdió la inteligencia",
     "Conservaba la inteligencia, pero apenas sentía emociones y no lograba decidir",
     "Sentía emociones demasiado intensas",
     "Perdió la memoria"
    ],
    "a": 1,
    "fb": "De ahí la hipótesis del marcador somático: sin la señal emocional, la razón no consigue decidir."
   },
   {
    "q": "¿Cuáles son las fases del síndrome general de adaptación de Selye?",
    "o": [
     "Alarma, resistencia y agotamiento",
     "Negación, ira y aceptación",
     "Atención, retención y reproducción",
     "Pulsión, incentivo y logro"
    ],
    "a": 0,
    "fb": "El cuerpo se moviliza, se mantiene activado y, si la exigencia dura demasiado, se agota."
   },
   {
    "q": "No puedes cambiar la fecha de un examen, pero sales a correr para calmarte. ¿Qué tipo de afrontamiento es?",
    "o": [
     "Centrado en el problema",
     "Centrado en la emoción",
     "Supresión",
     "Evitación-evitación"
    ],
    "a": 1,
    "fb": "Actúas sobre cómo vives la situación, no sobre la situación. Hacer un plan de estudio sería centrarse en el problema."
   },
   {
    "q": "Según la ley de Yerkes-Dodson, ¿qué pasa con el rendimiento cuando la activación es muy alta?",
    "o": [
     "Sigue mejorando",
     "Empeora",
     "No cambia",
     "Depende solo de la inteligencia"
    ],
    "a": 1,
    "fb": "Mejora hasta un punto óptimo y después empeora; en las tareas difíciles, ese punto es más bajo."
   },
   {
    "q": "«No me ha saludado: quizá no me ha visto». ¿Qué estrategia de regulación es?",
    "o": [
     "Supresión",
     "Reevaluación",
     "Afrontamiento centrado en el problema",
     "Atribución errónea"
    ],
    "a": 1,
    "fb": "Cambias la interpretación antes de que la emoción crezca. Según Gross, funciona mejor que suprimir la expresión."
   },
   {
    "q": "¿Qué idea de Epicteto retomaron las terapias cognitivas de Ellis y Beck?",
    "o": [
     "Que hay que eliminar todas las emociones",
     "Que no nos perturban las cosas, sino las opiniones que tenemos sobre ellas",
     "Que el placer es el único bien",
     "Que la razón es esclava de las pasiones"
    ],
    "a": 1,
    "fb": "Enquiridión, 5. Examinar las creencias exageradas o falsas alivia el sufrimiento que producen."
   },
   {
    "q": "¿Qué crítica principal recibe la jerarquía de necesidades de Maslow?",
    "o": [
     "Que es demasiado reciente",
     "Que tiene poco apoyo en los datos: perseguimos varias necesidades a la vez y el orden cambia",
     "Que no incluye las necesidades fisiológicas",
     "Que solo vale para animales"
    ],
    "a": 1,
    "fb": "Es una idea muy popular, pero la investigación no confirma un orden fijo."
   },
   {
    "q": "Unos niños a los que les gustaba dibujar reciben un premio anunciado por hacerlo y después dibujan menos. ¿Qué efecto es?",
    "o": [
     "Indefensión aprendida",
     "Sobrejustificación",
     "Demora de la gratificación",
     "Retroalimentación facial"
    ],
    "a": 1,
    "fb": "Lepper, Greene y Nisbett (1973): el premio convirtió un juego en un trabajo y redujo la motivación intrínseca."
   },
   {
    "q": "Según Deci y Ryan, ¿qué tres necesidades alimentan la motivación intrínseca?",
    "o": [
     "Seguridad, estima y autorrealización",
     "Autonomía, competencia y relación",
     "Placer, deber y utilidad",
     "Alarma, resistencia y agotamiento"
    ],
    "a": 1,
    "fb": "Sentir que uno elige, que es capaz y que está unido a otros."
   }
  ]
 },
 "psi-personalidad": {
  "name": "Personalidad, desarrollo y salud mental",
  "subject": "psi",
  "orden": 8,
  "items": [
   {
    "q": "¿Qué diferencia el temperamento del carácter?",
    "o": [
     "El temperamento se aprende y el carácter se hereda",
     "El temperamento es la base biológica; el carácter se forma con la educación y los hábitos",
     "Son sinónimos",
     "El temperamento solo existe en la infancia"
    ],
    "a": 1,
    "fb": "El temperamento se observa ya en los bebés; el carácter se va haciendo."
   },
   {
    "q": "Alguien suspende y dice: «El profesor me tiene manía», cuando en realidad no estudió. ¿Qué mecanismo de defensa es?",
    "o": [
     "Sublimación",
     "Racionalización",
     "Represión",
     "Proyección"
    ],
    "a": 1,
    "fb": "Da una excusa razonable para evitar la explicación que duele. Si atribuyera a otro un sentimiento propio, sería proyección."
   },
   {
    "q": "¿Qué función tiene el superyó en la teoría de Freud?",
    "o": [
     "Buscar la satisfacción inmediata",
     "Mediar con la realidad",
     "Representar la norma moral interiorizada",
     "Guardar los recuerdos de la infancia"
    ],
    "a": 2,
    "fb": "El ello busca satisfacción, el superyó exige, y el yo media entre los dos y la realidad."
   },
   {
    "q": "¿Por qué decía Popper que el psicoanálisis no es científico?",
    "o": [
     "Porque Freud no era médico",
     "Porque no se puede refutar: explica una conducta y también la contraria",
     "Porque usa cuestionarios",
     "Porque estudia la infancia"
    ],
    "a": 1,
    "fb": "Para Popper, una teoría científica tiene que poder chocar con los hechos."
   },
   {
    "q": "¿Cuál de estos NO es uno de los Cinco Grandes?",
    "o": [
     "Apertura a la experiencia",
     "Responsabilidad",
     "Inteligencia",
     "Neuroticismo"
    ],
    "a": 2,
    "fb": "Los cinco son apertura, responsabilidad, extraversión, amabilidad y neuroticismo."
   },
   {
    "q": "Los estudiantes de Forer valoraron con un 4,3 sobre 5 su «informe personal». ¿Qué tenía de particular?",
    "o": [
     "Era muy detallado",
     "Todos habían recibido el mismo texto, sacado de un libro de horóscopos",
     "Lo había escrito cada uno",
     "Estaba basado en su ADN"
    ],
    "a": 1,
    "fb": "Es el efecto Forer: las descripciones vagas y halagadoras nos parecen retratos personales."
   },
   {
    "q": "Según Rogers, ¿de dónde nace buena parte del sufrimiento psicológico?",
    "o": [
     "De las pulsiones reprimidas",
     "De la distancia entre el yo real y el yo ideal",
     "De los refuerzos mal administrados",
     "De los genes"
    ],
    "a": 1,
    "fb": "Por eso su terapia ofrece aceptación incondicional: para que la persona pueda acercar los dos."
   },
   {
    "q": "Un niño de cuatro años cree que hay más zumo en un vaso alto y estrecho que en uno bajo y ancho. ¿En qué etapa de Piaget está?",
    "o": [
     "Sensoriomotora",
     "Preoperacional",
     "Operaciones concretas",
     "Operaciones formales"
    ],
    "a": 1,
    "fb": "Aún no ha adquirido la conservación, que llega con las operaciones concretas, hacia los siete años."
   },
   {
    "q": "¿Qué mostraron los monos de Harlow?",
    "o": [
     "Que el vínculo con la madre nace del alimento",
     "Que el vínculo nace del contacto y la seguridad, no del alimento",
     "Que los monos no forman vínculos",
     "Que el apego es aprendido por refuerzo"
    ],
    "a": 1,
    "fb": "Preferían la madre de felpa, aunque la de alambre era la que daba leche."
   },
   {
    "q": "Según Erikson, ¿cuál es la tarea de la adolescencia?",
    "o": [
     "Aprender a confiar",
     "Construir una identidad propia",
     "Lograr la intimidad",
     "Aceptar la propia vida"
    ],
    "a": 1,
    "fb": "Identidad frente a confusión de papeles: probar, dudar y elegir quién se quiere ser."
   },
   {
    "q": "«No se debe robar porque lo prohíbe la ley y, si todos robaran, sería el caos». ¿En qué nivel de Kohlberg está esa razón?",
    "o": [
     "Preconvencional",
     "Convencional",
     "Posconvencional",
     "En ninguno"
    ],
    "a": 1,
    "fb": "Apela a la ley y al orden social. Preconvencional sería «porque te castigan»; posconvencional, apelar a principios como el valor de la vida."
   },
   {
    "q": "¿Qué le criticó Gilligan a Kohlberg?",
    "o": [
     "Que solo estudió a adultos",
     "Que su modelo solo recogía la voz de la justicia y dejaba fuera la del cuidado",
     "Que los dilemas eran demasiado fáciles",
     "Que el desarrollo moral no existe"
    ],
    "a": 1,
    "fb": "En Una voz diferente (1982) defendió que la ética del cuidado es otra forma madura de razonar moralmente."
   },
   {
    "q": "¿Por qué no basta el criterio estadístico para definir un trastorno mental?",
    "o": [
     "Porque los trastornos son muy frecuentes",
     "Porque ser poco frecuente no es estar enfermo",
     "Porque no se puede medir nada",
     "Porque depende de la cultura"
    ],
    "a": 1,
    "fb": "Un talento extraordinario es infrecuente y no es un trastorno. Por eso se combinan criterios, sobre todo sufrimiento y disfunción."
   },
   {
    "q": "¿Qué propone el modelo biopsicosocial?",
    "o": [
     "Que los trastornos son solo químicos",
     "Que en un trastorno intervienen a la vez factores biológicos, psicológicos y sociales",
     "Que los trastornos son un mito",
     "Que solo importa la infancia"
    ],
    "a": 1,
    "fb": "Engel (1977). Por eso muchos tratamientos combinan fármacos, psicoterapia y cambios en el entorno."
   },
   {
    "q": "¿Cuál de estas afirmaciones sobre la esquizofrenia es correcta?",
    "o": [
     "Es tener doble personalidad",
     "Hace violentas a las personas que la tienen",
     "Supone una pérdida de contacto con la realidad, con alucinaciones o delirios",
     "Se cura con fuerza de voluntad"
    ],
    "a": 2,
    "fb": "No es doble personalidad, y quienes la tienen son con más frecuencia víctimas que agresores."
   }
  ]
 },
 "psi-social": {
  "name": "Psicología social",
  "subject": "psi",
  "orden": 9,
  "items": [
   {
    "q": "Un compañero llega tarde y piensas «es un irresponsable», sin saber qué le ha pasado. ¿Qué sesgo es?",
    "o": [
     "El efecto espectador",
     "El error fundamental de atribución",
     "La disonancia cognitiva",
     "La holgazanería social"
    ],
    "a": 1,
    "fb": "Explicamos la conducta ajena por la personalidad e infravaloramos la situación (un atasco, un problema en casa)."
   },
   {
    "q": "En el experimento de Jones y Harris (1967), ¿qué pensaban los participantes de los autores de las redacciones sobre Castro?",
    "o": [
     "Que no creían lo que habían escrito, porque se les asignó la postura",
     "Que creían lo que habían escrito, aunque sabían que se les asignó la postura",
     "Que habían copiado las redacciones",
     "Nada: no se les preguntó"
    ],
    "a": 1,
    "fb": "Aunque sabían que la postura venía impuesta, atribuían la opinión a la persona: error fundamental de atribución."
   },
   {
    "q": "En el experimento de Festinger y Carlsmith (1959), ¿quiénes valoraron mejor la tarea aburrida?",
    "o": [
     "Los que cobraron 20 dólares",
     "Los que cobraron 1 dólar",
     "Los que no cobraron nada y no mintieron",
     "Todos por igual"
    ],
    "a": 1,
    "fb": "Los de 1 dólar no tenían una justificación externa para haber mentido, y redujeron la disonancia cambiando su opinión sobre la tarea."
   },
   {
    "q": "¿Qué diferencia el experimento de Asch del de Sherif?",
    "o": [
     "Asch usaba una situación ambigua y Sherif una evidente",
     "Sherif usaba una situación ambigua y Asch una con respuesta evidente",
     "Sherif estudiaba la obediencia",
     "Asch no usaba cómplices"
    ],
    "a": 1,
    "fb": "En Sherif, la luz no se movía y no había respuesta correcta clara: influencia informativa. En Asch, la respuesta era obvia: influencia normativa."
   },
   {
    "q": "En los experimentos de Asch, ¿qué reducía más la conformidad?",
    "o": [
     "Que el grupo fuera más numeroso",
     "Que hubiera un solo aliado que diera la respuesta correcta",
     "Que las líneas fueran más parecidas",
     "Que las líneas se mostraran durante más tiempo"
    ],
    "a": 1,
    "fb": "Un solo aliado bastaba para que la conformidad se desplomara. Romper la unanimidad es lo decisivo."
   },
   {
    "q": "Te pones la misma ropa que tus amigos para que no se rían de ti. ¿Qué tipo de influencia es?",
    "o": [
     "Informativa",
     "Normativa",
     "De la minoría",
     "Obediencia"
    ],
    "a": 1,
    "fb": "Normativa: te ajustas para ser aceptado y evitar el rechazo, no porque creas que el grupo sabe más."
   },
   {
    "q": "¿Cuántos participantes llegaron a los 450 voltios en la versión de Milgram publicada en 1963?",
    "o": [
     "Casi ninguno, como predijeron los psiquiatras",
     "26 de 40 (el 65 %)",
     "La mitad exacta",
     "Todos"
    ],
    "a": 1,
    "fb": "26 de los 40 participantes llegaron al final. Antes del experimento, casi todos los consultados habían predicho que muy pocos lo harían."
   },
   {
    "q": "¿Qué variación del experimento de Milgram hundió más la obediencia?",
    "o": [
     "Que el investigador llevara bata",
     "Que otros dos «maestros» se negaran a seguir",
     "Que el alumno estuviera en otra sala",
     "Que las descargas subieran de 15 en 15 voltios"
    ],
    "a": 1,
    "fb": "Cuando otros dos maestros (cómplices) se rebelaban, solo alrededor del 10 % llegaba al final. Ver a otros negarse da permiso para negarse."
   },
   {
    "q": "¿Qué idea de Hannah Arendt se suele relacionar con Milgram?",
    "o": [
     "La voluntad de poder",
     "La banalidad del mal",
     "El imperativo categórico",
     "La mano invisible"
    ],
    "a": 1,
    "fb": "En Eichmann en Jerusalén (1963), Arendt habló de un mal que nace de no pensar lo que se hace, no de ser un monstruo."
   },
   {
    "q": "¿Por qué se lee hoy con cautela el experimento de la cárcel de Stanford (1971)?",
    "o": [
     "Porque duró demasiado tiempo",
     "Porque a los guardias se les dieron indicaciones y no hubo grupo de control",
     "Porque los participantes eran profesionales",
     "Porque nunca llegó a hacerse"
    ],
    "a": 1,
    "fb": "Le Texier (2018) mostró en los archivos que los guardias recibieron indicaciones; además Zimbardo hacía de director y no hubo grupo de control."
   },
   {
    "q": "En el estudio de Darley y Latané (1968), ¿cuándo avisaban más los participantes de la emergencia?",
    "o": [
     "Cuando creían que había otros cuatro oyentes",
     "Cuando creían ser los únicos testigos",
     "Igual en los dos casos",
     "Cuando el investigador estaba presente"
    ],
    "a": 1,
    "fb": "Solos, avisaron el 85 % antes de que acabara el ataque; con otros cuatro oyentes, el 31 %. Es la difusión de la responsabilidad."
   },
   {
    "q": "Un equipo muy unido aprueba un plan arriesgado porque nadie quiere romper el buen ambiente expresando dudas. ¿Qué es?",
    "o": [
     "Facilitación social",
     "Pensamiento grupal",
     "Influencia de la minoría",
     "Grupo mínimo"
    ],
    "a": 1,
    "fb": "Janis llamó pensamiento grupal a esa búsqueda del acuerdo que acalla las dudas, como en Bahía de Cochinos."
   },
   {
    "q": "¿Qué mostraron los experimentos del grupo mínimo de Tajfel?",
    "o": [
     "Que solo discriminamos a grupos con los que hemos tenido conflictos",
     "Que basta un criterio trivial para favorecer al propio grupo",
     "Que los grupos pequeños deciden mejor",
     "Que el contacto siempre reduce el prejuicio"
    ],
    "a": 1,
    "fb": "Sin conocerse ni tener nada en juego, los chicos favorecían a los de su grupo, formado por preferir a Klee o a Kandinsky."
   },
   {
    "q": "¿Qué redujo la hostilidad entre los grupos del campamento de Robbers Cave?",
    "o": [
     "Las competiciones deportivas",
     "El simple contacto en las comidas",
     "Las metas supraordenadas, que solo se alcanzaban cooperando",
     "Separarlos del todo"
    ],
    "a": 2,
    "fb": "El contacto sin más no bastó; sí funcionaron los problemas comunes que solo podían resolver juntos."
   },
   {
    "q": "¿Qué exige hoy la ética de la investigación cuando un experimento engaña a los participantes?",
    "o": [
     "Nada: el engaño está prohibido siempre",
     "Que el engaño sea imprescindible y que al final se explique todo",
     "Que se pague más a los participantes",
     "Que el experimento dure poco"
    ],
    "a": 1,
    "fb": "El engaño solo se admite si es imprescindible, con revisión de un comité de ética y una explicación completa al terminar."
   }
  ]
 },
 "psi-afectividad": {
  "name": "Afectividad, vínculos y sexualidad",
  "subject": "psi",
  "orden": 10,
  "items": [
   {
    "q": "Según la fórmula de William James, ¿de qué dos maneras puede subir la autoestima?",
    "o": [
     "Recibiendo más elogios o comparándose menos",
     "Durmiendo más o estudiando menos",
     "Logrando más o pretendiendo menos",
     "Teniendo más amigos o más dinero"
    ],
    "a": 2,
    "fb": "Autoestima = éxitos / pretensiones: sube si aumentan los logros o si bajan las exigencias."
   },
   {
    "q": "¿Qué concluyó la revisión de Baumeister y sus colegas (2003) sobre la autoestima?",
    "o": [
     "Que es en parte un resultado de que las cosas vayan bien, más que su causa",
     "Que subirla mejora las notas",
     "Que no existe",
     "Que depende solo de los genes"
    ],
    "a": 0,
    "fb": "La autoestima alta sigue al buen rendimiento más que producirlo. Elogiar sin motivo no hace aprender más."
   },
   {
    "q": "En la situación extraña, un niño protesta cuando su madre sale, se calma pronto cuando vuelve y sigue jugando. ¿Qué apego muestra?",
    "o": [
     "Evitativo",
     "Ambivalente",
     "Desorganizado",
     "Seguro"
    ],
    "a": 3,
    "fb": "El apego seguro usa a la figura de apego como base segura: la echa de menos, se consuela con ella y vuelve a explorar."
   },
   {
    "q": "¿Qué propusieron Hazan y Shaver en 1987?",
    "o": [
     "Que el apego infantil determina la vida adulta sin remedio",
     "Que el amor de pareja es también un proceso de apego",
     "Que el amor tiene tres componentes",
     "Que la amistad depende de la distancia entre puertas"
    ],
    "a": 1,
    "fb": "Los adultos se parecen en sus relaciones a los patrones de apego, aunque el apego infantil no es un destino."
   },
   {
    "q": "Festinger, Schachter y Back (1950) vieron que las amistades en una residencia dependían sobre todo de…",
    "o": [
     "La semejanza de ideas",
     "La distancia entre las puertas",
     "El atractivo físico",
     "La edad"
    ],
    "a": 1,
    "fb": "Es el efecto de la proximidad: tratamos más a quien tenemos cerca, y lo familiar nos gusta más."
   },
   {
    "q": "Una pareja lleva treinta años junta: se lo cuentan todo y siguen decididos a estar juntos, pero ya no sienten deseo. Según Sternberg, es…",
    "o": [
     "Amor romántico",
     "Amor fatuo",
     "Encaprichamiento",
     "Amor de compañeros"
    ],
    "a": 3,
    "fb": "Intimidad y compromiso, sin pasión: amor de compañeros."
   },
   {
    "q": "«Si tiene celos, es que me quiere». ¿Qué es esta frase?",
    "o": [
     "Un mito del amor romántico",
     "Un hallazgo de la psicología del apego",
     "Una ley de la Gestalt",
     "La definición de intimidad de Sternberg"
    ],
    "a": 0,
    "fb": "Los celos indican miedo o deseo de control, no cantidad de amor."
   },
   {
    "q": "¿De dónde viene la imagen de la «media naranja»?",
    "o": [
     "De El arte de amar, de Fromm",
     "De la Ética a Nicómaco",
     "Del discurso de Aristófanes en el Banquete de Platón",
     "De los informes Kinsey"
    ],
    "a": 2,
    "fb": "Aristófanes cuenta que los humanos eran dobles, que Zeus los partió y que cada mitad busca la suya."
   },
   {
    "q": "Alguien niega una y otra vez lo que ha hecho («eso no pasó, te lo inventas») hasta que su pareja duda de su propia memoria. ¿Cómo se llama?",
    "o": [
     "Disonancia cognitiva",
     "Luz de gas",
     "Efecto de mera exposición",
     "Apego evitativo"
    ],
    "a": 1,
    "fb": "Es una forma de maltrato psicológico. El nombre viene de una obra de teatro de 1938."
   },
   {
    "q": "¿Por qué el ciclo de la violencia de Walker hace tan difícil dejar una relación de maltrato?",
    "o": [
     "Porque la víctima no se da cuenta de nada",
     "Porque la agresión es siempre leve",
     "Porque la fase de arrepentimiento alimenta la esperanza de que todo cambie",
     "Porque solo ocurre una vez"
    ],
    "a": 2,
    "fb": "Tras la agresión llegan las promesas y el cariño. Funciona como un refuerzo intermitente."
   },
   {
    "q": "¿Cuál de estas situaciones NO es un consentimiento válido?",
    "o": [
     "No decir nada y no resistirse",
     "Decir que sí con ganas",
     "Decir que sí y después cambiar de opinión y decirlo",
     "Decir que sí a una cosa y que no a otra"
    ],
    "a": 0,
    "fb": "El silencio o la falta de resistencia no son un sí. El consentimiento es libre, consciente, concreto y reversible."
   },
   {
    "q": "¿Qué diferencia hay entre orientación sexual e identidad de género?",
    "o": [
     "Ninguna",
     "La orientación es biológica y la identidad, una moda",
     "La identidad se elige y la orientación se aprende",
     "La orientación es hacia quién se siente atracción; la identidad, la vivencia de ser hombre, mujer u otra identidad"
    ],
    "a": 3,
    "fb": "Son cosas distintas: una persona trans puede ser heterosexual, homosexual o bisexual, igual que una persona cis."
   },
   {
    "q": "¿Qué mostró el estudio de Evelyn Hooker (1957)?",
    "o": [
     "Que la homosexualidad es un trastorno",
     "Que el apego seguro es el más frecuente",
     "Que expertos no sabían distinguir a hombres homosexuales de heterosexuales por su ajuste psicológico",
     "Que el amor tiene tres componentes"
    ],
    "a": 2,
    "fb": "No había diferencias de ajuste. La Asociación Estadounidense de Psiquiatría decidió retirar la homosexualidad de su manual en 1973."
   },
   {
    "q": "Según el concepto de estrés de minorías (Meyer), el mayor malestar de las personas LGTBI se debe…",
    "o": [
     "A su orientación o identidad",
     "Al rechazo y la discriminación que sufren",
     "A la falta de autoestima de nacimiento",
     "A que consumen más drogas"
    ],
    "a": 1,
    "fb": "No daña la orientación ni la identidad, sino el trato que se recibe."
   },
   {
    "q": "«No se nace mujer: se llega a serlo». ¿De quién es la frase y qué distingue?",
    "o": [
     "De Butler; distingue amor y amistad",
     "De Fromm; distingue amar y depender",
     "De Ainsworth; distingue apego seguro e inseguro",
     "De Beauvoir; distingue lo biológico de lo que la sociedad entiende por ser mujer"
    ],
    "a": 3,
    "fb": "El segundo sexo (1949): lo que se espera de una mujer no viene dado por la biología."
   }
  ]
 },
 "psi-vida": {
  "name": "La psicología en la vida",
  "subject": "psi",
  "orden": 11,
  "items": [
   {
    "q": "Dos hermanos viven la misma situación difícil y solo uno desarrolla un trastorno. ¿Cómo lo explica el modelo de vulnerabilidad-estrés?",
    "o": [
     "Uno tiene menos fuerza de voluntad",
     "El trastorno es solo genético",
     "Cada uno tiene una vulnerabilidad distinta, y el trastorno aparece cuando el estrés la supera",
     "El ambiente lo decide todo"
    ],
    "a": 2,
    "fb": "Ni todo biología ni todo ambiente: cuenta la combinación."
   },
   {
    "q": "¿Qué tenían en común los niños resilientes del estudio de Kauai (Werner)?",
    "o": [
     "Un vínculo estrecho con al menos un adulto que los cuidó y creyó en ellos",
     "Un cociente intelectual muy alto",
     "Familias ricas",
     "No haber sufrido ninguna adversidad"
    ],
    "a": 0,
    "fb": "Una abuela, un hermano mayor, una maestra: bastaba una persona."
   },
   {
    "q": "¿Qué quiso decir Ann Masten con «magia corriente»?",
    "o": [
     "Que la resiliencia es un don raro",
     "Que el duelo se cura solo",
     "Que las drogas enganchan a todos por igual",
     "Que la resiliencia nace de recursos comunes: vínculos, escuela, confianza"
    ],
    "a": 3,
    "fb": "No es cosa de personas extraordinarias, ni consiste en aguantar en silencio."
   },
   {
    "q": "¿A partir de qué describió Kübler-Ross sus cinco fases?",
    "o": [
     "De encuestas a personas en duelo",
     "De entrevistas con enfermos que iban a morir",
     "De experimentos con animales",
     "De su propia experiencia"
    ],
    "a": 1,
    "fb": "Por eso, y porque no se ha confirmado que se sigan en orden, no son un camino obligado para quien está en duelo."
   },
   {
    "q": "Una chica cuya abuela murió hace dos meses pasa una tarde riéndose con sus amigas y después se siente culpable. Según el modelo del proceso dual…",
    "o": [
     "Está negando la pérdida",
     "Oscilar entre la pérdida y la vida es sano",
     "Ha terminado el duelo",
     "Tiene un duelo prolongado"
    ],
    "a": 1,
    "fb": "Stroebe y Schut: nadie puede ni debe estar todo el tiempo mirando a la pérdida."
   },
   {
    "q": "¿Cuál de estas frases ayuda más a alguien que está de duelo?",
    "o": [
     "«Tienes que ser fuerte»",
     "«Ya pasará»",
     "«Es ley de vida»",
     "«Estoy aquí. ¿Te acompaño a casa?»"
    ],
    "a": 3,
    "fb": "Ayuda estar, escuchar y ofrecer cosas concretas; no las frases que quitan importancia."
   },
   {
    "q": "Alguien necesita beber cada vez más para notar el mismo efecto. ¿Qué señal de adicción es?",
    "o": [
     "Tolerancia",
     "Abstinencia",
     "Pérdida de control",
     "Recaída"
    ],
    "a": 0,
    "fb": "La tolerancia es la necesidad de aumentar la dosis; la abstinencia, el malestar cuando falta."
   },
   {
    "q": "¿A qué grupo de drogas pertenece el alcohol?",
    "o": [
     "Estimulantes",
     "Perturbadoras",
     "Depresoras",
     "Ninguno: no es una droga"
    ],
    "a": 2,
    "fb": "Frena la actividad del sistema nervioso. Que sea legal no lo hace inofensivo."
   },
   {
    "q": "¿Por qué enganchan tanto las máquinas tragaperras y las apuestas?",
    "o": [
     "Porque siempre se gana",
     "Porque el premio llega de forma imprevisible: refuerzo de razón variable",
     "Porque castigan al que pierde",
     "Por el efecto de mera exposición"
    ],
    "a": 1,
    "fb": "Es el programa de refuerzo que más cuesta extinguir, como viste con Skinner."
   },
   {
    "q": "¿Qué sugiere el experimento del parque de las ratas (Alexander)?",
    "o": [
     "Que la morfina no engancha",
     "Que las ratas no sienten placer",
     "Que el aislamiento y la falta de alternativas pesan en la adicción",
     "Que la adicción es solo genética"
    ],
    "a": 2,
    "fb": "Las ratas con compañía y espacio consumieron mucho menos. No todas las repeticiones han dado lo mismo."
   },
   {
    "q": "Según Olweus, ¿qué tres rasgos definen el acoso escolar?",
    "o": [
     "Intención de dañar, repetición y desequilibrio de fuerzas",
     "Violencia física, insultos y robo",
     "Que ocurra en clase, en el patio y en las redes",
     "Agresor, víctima y testigo"
    ],
    "a": 0,
    "fb": "Una pelea aislada entre iguales no es acoso."
   },
   {
    "q": "¿Qué afirma la Declaración de Sevilla sobre la violencia (1986)?",
    "o": [
     "Que la guerra es inevitable",
     "Que la agresión nace siempre de la frustración",
     "Que solo los hombres son violentos",
     "Que no tiene base científica decir que la violencia está programada en la naturaleza humana"
    ],
    "a": 3,
    "fb": "Tenemos capacidad para la violencia y para la cooperación; cuál se desarrolla depende mucho de lo aprendido."
   },
   {
    "q": "Un amigo te dice que a veces piensa en quitarse la vida y te pide que no se lo cuentes a nadie. ¿Qué es lo más adecuado?",
    "o": [
     "Guardar el secreto: lo ha pedido",
     "Cambiar de tema para no darle ideas",
     "Escucharle, tomarle en serio, no prometer el secreto y acompañarle a pedir ayuda",
     "Decirle que eso son tonterías"
    ],
    "a": 2,
    "fb": "Preguntar y escuchar no aumenta el riesgo. El 024 atiende gratis a cualquier hora; en peligro inmediato, el 112."
   },
   {
    "q": "Según Karasek, ¿qué trabajo desgasta más?",
    "o": [
     "El que exige poco",
     "El que exige mucho y deja poco margen para decidir",
     "El que da mucha autonomía",
     "El que se hace en equipo"
    ],
    "a": 1,
    "fb": "Mucha demanda y poco control. El control protege."
   },
   {
    "q": "¿Cuál de estos propósitos tiene más probabilidades de cumplirse, según Gollwitzer?",
    "o": [
     "«Voy a estudiar más»",
     "«Este curso me organizo»",
     "«Tengo que tener más fuerza de voluntad»",
     "«Si son las cinco, entonces me siento a hacer cuatro problemas»"
    ],
    "a": 3,
    "fb": "Un plan «si…, entonces…» con una meta concreta ahorra decidir cada vez."
   }
  ]
 }
};
