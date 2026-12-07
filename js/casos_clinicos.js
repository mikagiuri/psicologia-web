"use strict";
/* ===== Casos clínicos (Psicología, 2.º de Bachillerato) =====
   (05-12-2026, sesión «psicologia») Sección nueva de docs/42 (apartado 3.2), aprobada por el profesor el 05-12 con casos
   históricos documentados y casos simulados. Cada caso pide distinguir, razonar y preguntar; no diagnosticar.
   - Históricos: personas reales cuyo caso está publicado y es materia de los manuales (Henry Molaison, Clive Wearing).
   - Simulados: escritos para el aula, sin parecido con nadie real, sin nombre propio, y nunca sobre el propio grupo.
   SOLO WEB MAESTRA LOCAL: sección #casos_clinicos en SOLO_LOCAL de tools/check_solo_local.js y en el NAV_DROP de los dos
   constructores; este fichero, en su DEAD/DROPF. (El nombre no es «casos» porque casosview.js y casos.css, el visor de
   Perseguidos y Comunidades, sí se publican y el guardián vigila los ficheros por el prefijo de la sección.)
   Enlace profundo: #casos_clinicos/<id> (VIEW_LOADERS de app.js → loadCasoClinico). Usa expEsc y expApartado de
   js/experimentos.js, que se carga antes. */
const CASOS_CLINICOS = [
 {
  "id": "molaison",
  "tema": "psi-memoria",
  "tipo": "Caso histórico",
  "titulo": "Henry Molaison: el hombre que vivía en el presente",
  "resumen": "Henry Molaison (1926-2008) sufría desde niño una epilepsia muy grave. En 1953, a los 27 años, el neurocirujano William Scoville le extirpó parte de los dos lóbulos temporales, incluida la mayor parte de los dos hipocampos. Las crisis se redujeron mucho, pero perdió la capacidad de formar recuerdos explícitos nuevos. En la literatura científica se le conoció durante más de cincuenta años solo por sus iniciales, H. M.; su nombre se hizo público cuando murió.",
  "hechos": [
   "Recordaba bastante bien su vida anterior a la operación, sobre todo la más lejana, aunque había perdido parte de los años inmediatamente anteriores.",
   "Podía mantener una conversación y retener unas cifras durante unos segundos mientras las repetía, pero si se distraía, lo olvidaba todo. No reconocía a investigadores a los que veía desde hacía años.",
   "Brenda Milner le enseñó a dibujar una estrella mirando su mano en un espejo, una tarea difícil para cualquiera. Mejoraba de un día para otro como cualquier persona, pero cada día decía que nunca lo había hecho.",
   "Mantuvo su inteligencia, su lenguaje y su carácter amable. Participó en estudios durante toda su vida, y su cerebro se conserva hoy para la investigación."
  ],
  "preguntas": [
   [
    "¿Qué tipo de amnesia tenía, sobre todo: anterógrada o retrógrada?",
    "Sobre todo anterógrada: no formaba recuerdos explícitos nuevos. Tenía también una amnesia retrógrada parcial, de los años anteriores a la operación."
   ],
   [
    "¿Qué demuestra que mejorara en el dibujo con espejo sin recordar haberlo practicado?",
    "Que la memoria procedimental es un sistema distinto de la memoria explícita, y que no depende de los hipocampos como ella."
   ],
   [
    "¿Qué nos dice su caso sobre la diferencia entre memoria a corto y a largo plazo?",
    "Su memoria a corto plazo funcionaba; lo que fallaba era el paso a largo plazo. Son sistemas distintos, como proponía el modelo multialmacén."
   ]
  ],
  "pensar": "Molaison no podía construir recuerdos de su vida después de 1953, pero seguía siendo amable, curioso y bromista. ¿Qué parte de la identidad se queda cuando no hay recuerdos nuevos?",
  "filosofia": [
   [
    "fil-t2",
    7,
    "El problema de la identidad personal"
   ],
   [
    "hf-fe-razon",
    2,
    "Agustín: el tiempo, la memoria y el sujeto"
   ]
  ]
 },
 {
  "id": "wearing",
  "tema": "psi-memoria",
  "tipo": "Caso histórico",
  "titulo": "Clive Wearing: una memoria de unos segundos",
  "resumen": "Clive Wearing es un músico británico, director de coro y especialista en música antigua. En 1985 sufrió una encefalitis por el virus del herpes que le dañó gravemente los hipocampos y otras zonas del cerebro. Desde entonces no retiene casi nada más allá de unos segundos, y ha perdido también gran parte de los recuerdos de su vida anterior. Su esposa, Deborah Wearing, contó su historia en un libro de 2005.",
  "hechos": [
   "Durante años escribió en un diario, una y otra vez, frases como «Ahora estoy despierto por primera vez», tachando la anterior, porque sentía que acababa de despertar.",
   "Cada vez que veía a su mujer la saludaba con enorme alegría, como si no la viera desde hacía años, aunque hubiera salido de la habitación unos minutos antes.",
   "Seguía sabiendo leer una partitura, tocar el piano y dirigir un coro, y conservaba su carácter y sus gustos.",
   "Sabía quién era su mujer y que la quería, aunque no pudiera recordar casi ningún momento compartido."
  ],
  "preguntas": [
   [
    "¿Qué memorias ha perdido y cuáles conserva?",
    "Ha perdido casi toda la episódica, tanto la de formar recuerdos nuevos (anterógrada) como gran parte de la anterior (retrógrada). Conserva la procedimental (tocar, dirigir) y parte de la semántica."
   ],
   [
    "¿Por qué siente que «acaba de despertar»?",
    "Porque sin memoria episódica no hay un hilo que una el momento presente con los anteriores: cada instante parece el primero."
   ],
   [
    "¿Sirve su caso para apoyar o para criticar el criterio de la memoria de Locke?",
    "Para criticarlo, al menos en parte: ha perdido casi toda su memoria episódica y quienes le conocen siguen reconociéndolo por su carácter, sus destrezas y su afecto."
   ]
  ],
  "pensar": "¿Es Clive Wearing la misma persona que antes de 1985? Prueba a responder con cada criterio: el cuerpo, la memoria, el carácter, el amor por su mujer.",
  "filosofia": [
   [
    "fil-t2",
    7,
    "El problema de la identidad personal"
   ],
   [
    "hf-racionalismo",
    3,
    "Hume: el yo como haz de percepciones"
   ]
  ]
 },
 {
  "id": "caida",
  "tema": "psi-memoria",
  "tipo": "Caso simulado",
  "titulo": "Después de la caída",
  "resumen": "Caso escrito para el aula; no corresponde a ninguna persona real. Un hombre de 52 años se cae de la bicicleta en una carretera de montaña y se golpea la cabeza, aunque llevaba casco. Pierde el conocimiento durante unos minutos. En el hospital le hacen pruebas y no encuentran lesiones graves.",
  "hechos": [
   "Al despertar no recuerda la caída ni los veinte minutos anteriores: dónde estaba, con quién había parado a beber agua.",
   "Durante las seis horas siguientes pregunta varias veces qué ha pasado; se lo explican y, al rato, lo vuelve a preguntar. Después deja de pasarle.",
   "Recuerda perfectamente su vida, su trabajo y a su familia.",
   "Dos semanas después vuelve a montar en bicicleta sin ningún problema, aunque sigue sin recordar el accidente, y cree que nunca lo recordará."
  ],
  "preguntas": [
   [
    "¿Qué tipo de amnesia muestra cada uno de los dos primeros datos?",
    "No recordar los veinte minutos anteriores es amnesia retrógrada; no retener lo que le explican durante seis horas, amnesia anterógrada (la llamada amnesia postraumática)."
   ],
   [
    "¿Por qué se pierden justo los recuerdos más recientes y no los antiguos?",
    "Porque los recuerdos recientes aún no estaban consolidados: el golpe interrumpió el proceso que los fija."
   ],
   [
    "¿Qué memoria conserva cuando vuelve a montar en bicicleta?",
    "La procedimental, que no depende de recordar ningún episodio concreto."
   ],
   [
    "¿Tiene razón en que nunca recordará la caída?",
    "Probablemente sí: lo que no llegó a consolidarse no se puede recuperar. Si un día cree recordarla con detalle, conviene sospechar que ha reconstruido el recuerdo a partir de lo que le han contado."
   ]
  ],
  "pensar": "Si un día «recuerda» la caída con detalles que le han contado otros, ¿es un recuerdo suyo? ¿Cómo podría saberlo?",
  "filosofia": [
   [
    "fil-t3",
    1,
    "El conocimiento humano: ¿podemos fiarnos de lo que recordamos?"
   ]
  ]
 },
 {
  "id": "ascensor",
  "tema": "psi-aprendizaje",
  "tipo": "Caso simulado",
  "titulo": "El miedo al ascensor",
  "resumen": "Caso escrito para el aula; no corresponde a ninguna persona real. Una mujer de 34 años se quedó encerrada en un ascensor durante cuarenta minutos, a oscuras, en un apagón. Pasó mucho miedo y le costaba respirar. Desde entonces sube siempre por las escaleras, también en el edificio donde trabaja, en un octavo piso.",
  "hechos": [
   "Antes del apagón usaba los ascensores sin pensarlo.",
   "Ahora siente el corazón acelerado solo con ver las puertas de un ascensor, y en los últimos meses también en el metro y en habitaciones pequeñas sin ventana.",
   "Cada vez que evita el ascensor y sube por la escalera, siente alivio.",
   "Sabe que el riesgo de quedarse otra vez encerrada es muy pequeño, pero eso no le quita el miedo.",
   "Una psicóloga le propone una terapia de exposición gradual: primero mirar un ascensor, después entrar con la puerta abierta, después subir un piso acompañada…"
  ],
  "preguntas": [
   [
    "En términos de condicionamiento clásico, ¿cuál es el estímulo incondicionado, cuál el estímulo condicionado y cuál la respuesta condicionada?",
    "El encierro a oscuras con sensación de ahogo es el estímulo incondicionado, que provoca miedo sin aprendizaje. El ascensor, antes neutro, se convierte en estímulo condicionado. El miedo ante el ascensor es la respuesta condicionada."
   ],
   [
    "¿Qué fenómeno explica que ahora tenga miedo en el metro y en habitaciones pequeñas?",
    "La generalización: estímulos parecidos al condicionado (espacios cerrados de los que no se puede salir) provocan la misma respuesta."
   ],
   [
    "¿Por qué el miedo no se extingue solo, si nunca más se ha quedado encerrada?",
    "Porque nunca vuelve a encontrarse con el ascensor sin consecuencias: lo evita, y la extinción necesita exposición. Además, el alivio al evitarlo es un refuerzo negativo de la conducta de evitar (se quita algo desagradable y la conducta aumenta)."
   ],
   [
    "¿Por qué saber que el riesgo es pequeño no le quita el miedo?",
    "Porque lo aprendido por condicionamiento no se borra con un razonamiento: es una respuesta emocional automática, como la salivación del perro."
   ],
   [
    "¿Qué principio aplica la terapia de exposición gradual?",
    "El de la extinción y la desensibilización sistemática: enfrentarse poco a poco, y sin consecuencias negativas, a lo temido, hasta que deja de provocar miedo."
   ]
  ],
  "pensar": "La evitación da alivio a corto plazo y mantiene el miedo a largo plazo. ¿Se te ocurre algún otro ejemplo en que lo que alivia ahora empeore las cosas después?",
  "filosofia": [
   [
    "hf-helenismo",
    2,
    "El estoicismo: lo que depende de nosotros"
   ],
   [
    "hf-racionalismo",
    3,
    "Hume: la costumbre"
   ]
  ]
 },
 {
  "id": "genie",
  "tema": "psi-pensamiento",
  "tipo": "Caso histórico",
  "titulo": "Genie: aprender a hablar a los trece años",
  "resumen": "En noviembre de 1970, los servicios sociales de Los Ángeles encontraron a una niña de trece años que había pasado casi toda su vida encerrada en una habitación, atada y aislada, sin que nadie le hablara. En la literatura científica se la conoce con un nombre inventado, Genie, para proteger su identidad. No sabía hablar y apenas entendía unas pocas palabras. Durante varios años, un equipo de investigadores, entre ellos la lingüista Susan Curtiss, estudió cómo aprendía el lenguaje.",
  "hechos": [
   "Aprendió cientos de palabras, a nombrar objetos y colores, y a comunicarse con gestos y dibujos.",
   "Formaba frases cortas, como «Applesauce buy store» («compota comprar tienda»), pero nunca llegó a dominar la gramática: el orden de las palabras, los pronombres, las preguntas o las formas de los verbos.",
   "Era muy buena en tareas espaciales, como montar puzles o reconocer formas.",
   "La investigación terminó a mediados de los años setenta, en medio de disputas entre investigadores, cuidadores y su familia. Pasó por varios hogares de acogida, en algunos fue maltratada, y perdió parte de lo que había aprendido. Hoy vive bajo tutela pública."
  ],
  "preguntas": [
   [
    "¿Qué hipótesis parece apoyar su caso?",
    "La del periodo crítico de Lenneberg: el vocabulario se puede aprender a cualquier edad, pero la gramática se adquiere con facilidad solo antes de la pubertad."
   ],
   [
    "¿Por qué hay que ser prudente al sacar conclusiones de su caso?",
    "Porque es un solo caso, y en él se suman muchas cosas además de la falta de lenguaje: maltrato, desnutrición, aislamiento emocional y quizá algún problema de desarrollo previo que no se puede descartar."
   ],
   [
    "¿Qué diferencia hay entre el vocabulario y la gramática en lo que logró aprender?",
    "Aprendió muchas palabras y su significado, pero no las reglas para combinarlas en frases: dos partes del lenguaje que parecen depender de procesos distintos."
   ],
   [
    "¿Qué problema ético plantea la historia de la investigación?",
    "El conflicto entre estudiarla y cuidarla: los mismos investigadores hacían a veces de cuidadores, y el interés científico pudo pesar más que su bienestar."
   ]
  ],
  "pensar": "Para Aristóteles, el ser humano es el animal que tiene lógos. Si alguien no llega a dominar el lenguaje por lo que le hicieron otros, ¿qué nos dice eso de lo que es «natural» en el ser humano?",
  "filosofia": [
   [
    "fil-t2",
    6,
    "Conciencia, lenguaje y persona"
   ],
   [
    "fil-t2",
    4,
    "¿Naturaleza o cultura?"
   ]
  ]
 },
 {
  "id": "afasia",
  "tema": "psi-pensamiento",
  "tipo": "Caso simulado",
  "titulo": "Las palabras que no salen",
  "resumen": "Caso escrito para el aula; no corresponde a ninguna persona real. Un hombre de 63 años, profesor de matemáticas jubilado, sufre un ictus en el hemisferio izquierdo del cerebro, en la parte de delante del lóbulo frontal. Tras unos días en el hospital, se recupera bien del movimiento, salvo una debilidad en el brazo derecho.",
  "hechos": [
   "Habla con mucho esfuerzo, despacio y con pausas: «Ayer… hijo… coche… médico».",
   "Entiende casi todo lo que se le dice y sigue bien las órdenes sencillas.",
   "Se da cuenta de que se equivoca y se enfada consigo mismo.",
   "Puede cantar canciones que conoce de memoria con más fluidez que cuando habla.",
   "Sigue resolviendo problemas de cálculo sin dificultad."
  ],
  "preguntas": [
   [
    "¿Qué parte del lenguaje parece dañada, y cuál conservada?",
    "Está dañada la producción del habla y de la gramática (habla telegráfica, sin palabras de enlace); se conserva la comprensión."
   ],
   [
    "¿Qué tipo de afasia describe el caso, y quién la estudió primero?",
    "Una afasia de Broca. Paul Broca la describió en 1861 en un paciente que solo podía decir «tan», y localizó la lesión en la parte inferior del lóbulo frontal izquierdo."
   ],
   [
    "¿En qué se diferenciaría una afasia de Wernicke?",
    "En la de Wernicke, descrita por Carl Wernicke en 1874, la persona habla con fluidez pero sin sentido, entiende mal y a menudo no se da cuenta de sus errores. La lesión está en el lóbulo temporal izquierdo."
   ],
   [
    "¿Qué dice el caso sobre la relación entre lenguaje y pensamiento?",
    "Que se puede perder buena parte del habla y conservar el pensamiento (sigue calculando y entiende): lenguaje y pensamiento no son exactamente lo mismo."
   ]
  ],
  "pensar": "Si alguien piensa con claridad pero no puede decirlo, ¿piensa con palabras? ¿Y qué dirías de quien habla con fluidez sin decir nada con sentido?",
  "filosofia": [
   [
    "fil-t2",
    6,
    "Conciencia, lenguaje y persona"
   ],
   [
    "hf-analitica",
    3,
    "Wittgenstein: dos imágenes del lenguaje"
   ]
  ]
 },
 {
  "id": "gage",
  "tema": "psi-emocion",
  "tipo": "Caso histórico",
  "titulo": "Phineas Gage: «ya no era Gage»",
  "resumen": "El 13 de septiembre de 1848, Phineas Gage, capataz de una cuadrilla que construía una vía de tren en Vermont (Estados Unidos), preparaba una carga de pólvora cuando una explosión lanzó contra su cara una barra de hierro de más de un metro. La barra le entró por debajo del pómulo izquierdo y salió por la parte alta de la cabeza, atravesando la parte delantera del cerebro. Gage no perdió el conocimiento y sobrevivió casi doce años. Su médico, John Harlow, publicó el caso.",
  "hechos": [
   "Recuperó el movimiento, el habla y la memoria, y perdió la vista del ojo izquierdo.",
   "Según Harlow, cambió su carácter: el capataz responsable y equilibrado se volvió irreverente, impaciente, incapaz de seguir un plan. Sus conocidos decían que «ya no era Gage».",
   "Estudios recientes de su vida muestran que después trabajó varios años como conductor de diligencias en Chile, un trabajo exigente, lo que sugiere que se recuperó más de lo que cuenta la versión habitual.",
   "Su cráneo y la barra se conservan en un museo de la Universidad de Harvard. En 1994, Hanna Damasio y su equipo reconstruyeron la trayectoria de la barra: la lesión afectó sobre todo a la corteza prefrontal."
  ],
  "preguntas": [
   [
    "¿Qué funciones conservó y cuáles parecen haberse alterado?",
    "Conservó el movimiento, el lenguaje, la memoria y la inteligencia general. Se alteraron la regulación de las emociones, el control de los impulsos y la capacidad de planificar y decidir."
   ],
   [
    "¿Qué papel da este caso a la corteza prefrontal?",
    "El de integrar emoción y decisión: regular los impulsos, anticipar consecuencias y ajustar la conducta a las normas sociales. Es la zona que Damasio relaciona con el marcador somático."
   ],
   [
    "¿Por qué hay que ser prudentes con la versión más conocida del caso?",
    "Porque casi todo lo que se sabe de su cambio de carácter viene de un solo informe, escrito años después, y porque los datos sobre su vida posterior indican una recuperación considerable. El caso se ha exagerado al contarlo."
   ]
  ],
  "pensar": "Si una lesión en una zona del cerebro cambia el carácter de una persona, ¿qué nos dice eso sobre la relación entre la mente y el cuerpo? ¿Y sobre la responsabilidad de cada uno por su carácter?",
  "filosofia": [
   [
    "fil-t2",
    2,
    "El cuerpo y la mente"
   ],
   [
    "fil-metafisica",
    5,
    "Mente y cuerpo hoy"
   ],
   [
    "hf-descartes-makro",
    12,
    "El problema del dualismo"
   ]
  ]
 },
 {
  "id": "oposicion",
  "tema": "psi-emocion",
  "tipo": "Caso simulado",
  "titulo": "Tres meses para el examen",
  "resumen": "Caso escrito para el aula; no corresponde a ninguna persona real. Una mujer de 29 años prepara desde hace un año un examen de oposición que se celebra dentro de tres meses. Estudia nueve horas al día.",
  "hechos": [
   "Desde hace unas semanas duerme mal, le duele la cabeza y ha tenido dos catarros seguidos.",
   "Cuando se sienta a estudiar piensa: «Si suspendo, habré tirado un año entero y todos verán que no valgo». Entonces el corazón se le acelera y lee la misma página varias veces.",
   "Ha dejado de ir a nadar y de ver a sus amigas «para no perder tiempo».",
   "En los simulacros de examen fáciles rinde bien; en los difíciles, donde antes sacaba buena nota, se queda en blanco.",
   "Una amiga le propone hacer juntas un calendario de repasos y volver a nadar dos días por semana."
  ],
  "preguntas": [
   [
    "¿En qué fase del síndrome general de adaptación parece estar, y qué datos lo indican?",
    "Entre la resistencia y el agotamiento: lleva mucho tiempo activada y empiezan a fallar las defensas (duerme mal, enferma con facilidad)."
   ],
   [
    "¿Qué valoración hace de la situación, según el modelo de Lazarus?",
    "La valora como una amenaza muy grande («no valgo») y cree tener pocos recursos. El estrés nace de esa valoración, no solo del examen."
   ],
   [
    "¿Por qué falla en los simulacros difíciles y no en los fáciles?",
    "Por la ley de Yerkes-Dodson: con una activación muy alta, el rendimiento cae antes en las tareas difíciles."
   ],
   [
    "¿Qué tipos de afrontamiento propone su amiga?",
    "El calendario es afrontamiento centrado en el problema; volver a nadar, centrado en la emoción. También se podría reevaluar el pensamiento «todos verán que no valgo»."
   ]
  ],
  "pensar": "Su pensamiento («si suspendo, no valgo») une un hecho con un juicio sobre sí misma. ¿Qué le diría Epicteto? ¿Te parece suficiente esa respuesta?",
  "filosofia": [
   [
    "hf-helenismo",
    2,
    "El estoicismo: lo que depende de nosotros"
   ],
   [
    "hf-helenismo",
    8,
    "Lectura crítica de las terapias filosóficas"
   ]
  ]
 },
 {
  "id": "anna-o",
  "tema": "psi-personalidad",
  "tipo": "Caso histórico",
  "titulo": "Anna O.: la «cura por la palabra»",
  "resumen": "«Anna O.» es el nombre con que el médico vienés Josef Breuer presentó a una paciente a la que trató entre 1880 y 1882, y cuyo caso publicó con Sigmund Freud en los Estudios sobre la histeria (1895). Era una joven de veintiún años que había enfermado mientras cuidaba a su padre, gravemente enfermo. Hoy se sabe que se llamaba Bertha Pappenheim (1859-1936).",
  "hechos": [
   "Tenía parálisis en un brazo y en las piernas, alteraciones de la vista, dificultades para hablar (durante un tiempo solo pudo expresarse en inglés) y momentos de ausencia, sin que los médicos encontraran una causa orgánica.",
   "Breuer observó que algunos síntomas mejoraban cuando ella, bajo hipnosis, contaba el recuerdo cargado de emoción en que habían aparecido por primera vez. Ella misma lo llamó «cura por la palabra» y «limpieza de chimenea».",
   "Freud tomó este caso como punto de partida del psicoanálisis: los síntomas serían la expresión de recuerdos reprimidos, y recordarlos con su emoción, la vía para curarlos.",
   "Los historiadores han mostrado que no se curó como contaba el libro: tras el tratamiento pasó varias temporadas ingresada en sanatorios.",
   "Años después se recuperó. Bertha Pappenheim fue escritora, pionera del trabajo social en Alemania y fundadora, en 1904, de una asociación de mujeres judías que luchó contra la trata de mujeres."
  ],
  "preguntas": [
   [
    "¿Qué idea central del psicoanálisis nace de este caso?",
    "Que un síntoma puede tener un sentido y un origen psíquico (un recuerdo reprimido con su emoción), y que ponerlo en palabras puede aliviarlo."
   ],
   [
    "¿Qué problema tiene usar este caso como prueba de la teoría?",
    "Que es un solo caso, contado por los mismos autores de la teoría, y que la curación que se presentó no fue tal. Es el tipo de dificultad que señalaba Popper."
   ],
   [
    "¿Qué dice la vida posterior de Bertha Pappenheim sobre las etiquetas diagnósticas?",
    "Que una persona no se reduce a su diagnóstico ni a un periodo de su vida: la «paciente Anna O.» fue después una figura pública de primer orden."
   ]
  ],
  "pensar": "Durante un siglo se la conoció como un caso clínico, y no por lo que hizo. ¿Quién cuenta la historia de un paciente? ¿Qué cambia cuando conocemos su nombre y su vida?",
  "filosofia": [
   [
    "hf-sospecha",
    4,
    "Freud: la sospecha psíquica"
   ],
   [
    "fil-t3",
    6,
    "El saber científico: qué hace científica una teoría"
   ]
  ]
 },
 {
  "id": "cansancio",
  "tema": "psi-personalidad",
  "tipo": "Caso simulado",
  "titulo": "«No es pereza»",
  "resumen": "Caso escrito para el aula; no corresponde a ninguna persona real. Un hombre de 41 años, enfermero, lleva dos meses sin ganas de nada. Hace medio año murió su madre y, poco después, le cambiaron a un turno de noche que no quería.",
  "hechos": [
   "Se despierta a las cinco de la mañana y no vuelve a dormirse. Ha perdido cuatro kilos sin proponérselo.",
   "Ha dejado de ir a los ensayos del coro, que era lo que más le gustaba: «me da igual».",
   "Le cuesta concentrarse y ha cometido dos errores en el trabajo, cosa que nunca le había pasado.",
   "Se repite que es un inútil y una carga para su familia.",
   "Su hermano le dice: «Lo que tienes que hacer es animarte y salir más». Su médica de familia le propone una baja breve, derivarlo a psicología y revisar con él si conviene un tratamiento con medicación."
  ],
  "preguntas": [
   [
    "¿Qué datos permiten pensar en una depresión y no solo en tristeza por un duelo?",
    "La duración (dos meses, casi todo el día), la pérdida de interés por lo que le gustaba, los cambios en el sueño y el peso, la dificultad para concentrarse, las ideas de inutilidad y la disfunción en el trabajo."
   ],
   [
    "¿Qué factores biológicos, psicológicos y sociales aparecen?",
    "Sociales: la muerte de su madre y el cambio de turno. Biológicos: la alteración del sueño por el turno de noche. Psicológicos: los pensamientos de inutilidad. El modelo biopsicosocial los considera juntos."
   ],
   [
    "¿Qué tiene de equivocado el consejo del hermano?",
    "Trata la depresión como falta de voluntad. Quien la tiene no puede «animarse» sin más; el consejo, aunque bienintencionado, aumenta la culpa. Es un ejemplo de estigma."
   ],
   [
    "¿Por qué la médica combina varias medidas?",
    "Porque el modelo biopsicosocial pide actuar en varios frentes: reducir la carga (baja), psicoterapia y, si hace falta, medicación."
   ]
  ],
  "pensar": "«Animarse» es lo que le piden. ¿Qué diferencia hay entre no querer y no poder? ¿Cómo se lo explicarías a su hermano?",
  "filosofia": [
   [
    "fil-t5",
    2,
    "La libertad, condición de la moral"
   ],
   [
    "fil-t5",
    11,
    "Ética del cuidado"
   ]
  ]
 },
 {
  "id": "deter",
  "tema": "psi-cerebro",
  "tipo": "Caso histórico",
  "titulo": "Auguste Deter: «me he perdido a mí misma»",
  "resumen": "En noviembre de 1901, Auguste Deter, de 51 años, ingresó en el hospital psiquiátrico de Fráncfort. Su marido contó que en pocos meses había cambiado: olvidaba lo que acababa de hacer, se perdía en su propia casa y desconfiaba de todos. La atendió el médico Alois Alzheimer, que anotó sus conversaciones con ella. Murió en 1906, y Alzheimer estudió su cerebro al microscopio.",
  "hechos": [
   "No recordaba lo que había comido unos minutos antes ni el nombre de su marido, y al escribir se detenía en mitad de una palabra. Repetía: «Por así decirlo, me he perdido a mí misma».",
   "Su cerebro era más pequeño de lo normal y, al microscopio, Alzheimer encontró dos alteraciones: depósitos entre las neuronas (placas) y marañas de fibras dentro de ellas (ovillos).",
   "Alzheimer presentó el caso en un congreso en 1906, sin despertar interés. En 1910, su maestro Emil Kraepelin llamó a esa demencia «enfermedad de Alzheimer».",
   "La historia clínica original, con las notas y una fotografía, se dio por perdida y se encontró en un archivo de Fráncfort en 1995.",
   "Hoy es la causa más frecuente de demencia. Suele empezar mucho más tarde que en el caso de Auguste Deter, y aún no tiene cura."
  ],
  "preguntas": [
   [
    "¿Qué funciones mentales fue perdiendo, y qué te dice eso de las zonas afectadas?",
    "Primero, la memoria de lo reciente y la orientación (el hipocampo, que es de lo primero que se daña); después, el lenguaje y el reconocimiento de personas, a medida que la lesión se extiende por la corteza."
   ],
   [
    "¿Qué aportó Alzheimer que no se pudiera saber solo observando a la paciente?",
    "La relación entre los síntomas y unas alteraciones visibles en el cerebro: mostró que una enfermedad «mental» tenía una base física concreta."
   ],
   [
    "¿Qué postura sobre la relación mente-cerebro apoya un caso así?",
    "Muestra que la memoria, el lenguaje y hasta el sentido de uno mismo dependen del cerebro. Encaja mal con un dualismo en que la mente sea independiente del cuerpo, aunque por sí solo no demuestra que la mente sea solo cerebro."
   ]
  ],
  "pensar": "«Me he perdido a mí misma». Si la enfermedad borra los recuerdos y cambia el carácter, ¿sigue siendo la misma persona? ¿Qué le debemos a quien ya no recuerda quién es?",
  "filosofia": [
   [
    "fil-t2",
    7,
    "El problema de la identidad personal"
   ],
   [
    "fil-t2",
    2,
    "El cuerpo y la mente"
   ],
   [
    "fil-t5",
    11,
    "Ética del cuidado"
   ]
  ]
 },
 {
  "id": "medio-plato",
  "tema": "psi-cerebro",
  "tipo": "Caso simulado",
  "titulo": "Medio plato",
  "resumen": "Caso escrito para el aula; no corresponde a ninguna persona real. Una mujer de 70 años sufre un ictus en el lóbulo parietal del hemisferio derecho. Ve bien, según las pruebas, y habla y razona con normalidad.",
  "hechos": [
   "En las comidas se deja siempre la mitad izquierda del plato, y dice que ha terminado. Si le giran el plato, se come lo que queda.",
   "Al copiar el dibujo de un reloj, coloca los doce números apretados en la mitad derecha.",
   "Se peina y se maquilla solo el lado derecho de la cara.",
   "Cuando su hija le habla desde la izquierda, no se vuelve hacia ella; desde la derecha, responde enseguida.",
   "No se queja de nada: dice que está perfectamente."
  ],
  "preguntas": [
   [
    "¿Es un problema de visión? ¿Qué dato lo descarta?",
    "No: sus ojos y su corteza visual funcionan. Si se le gira el plato, ve la comida. Lo que falla es la atención a la mitad izquierda del espacio."
   ],
   [
    "¿Cómo se llama este síndrome, y con qué hemisferio se relaciona?",
    "Negligencia espacial o heminegligencia. Aparece sobre todo tras lesiones del hemisferio derecho, que tiene un papel principal en la atención al espacio."
   ],
   [
    "¿Por qué no se queja?",
    "Porque no es consciente de lo que le falta: no echa de menos la mitad izquierda del mundo, porque para ella no está. Esa falta de conciencia del propio déficit se llama anosognosia."
   ],
   [
    "¿Qué enseña el caso sobre la percepción?",
    "Que ver no basta para percibir: hace falta atender. Lo que no se atiende no existe para la conciencia, como en el experimento del gorila."
   ]
  ],
  "pensar": "Ella no sabe que le falta medio mundo. ¿Cómo podríamos saber nosotros si hay algo de la realidad que nuestro cerebro no nos deja echar de menos?",
  "filosofia": [
   [
    "fil-t3",
    1,
    "El conocimiento humano: mirar no es ver"
   ],
   [
    "hf-kant",
    3,
    "Fenómeno y noúmeno"
   ]
  ]
 }
];

function loadCasoClinico(id){
  const host = document.getElementById("casos_clinicosbody"); if (!host) return;
  const c = CASOS_CLINICOS.find(x => x.id === id) || CASOS_CLINICOS[0];
  const T = typeof THEORY !== "undefined" ? THEORY : {};
  const esc = typeof expEsc === "function" ? expEsc : (s => String(s));
  const lista = '<div class="chips cc-chips">' + CASOS_CLINICOS.map(x => '<button class="chip" type="button" data-cc="' + x.id + '" aria-pressed="' + (x.id === c.id) + '">' + esc(x.titulo.split(":")[0]) + '</button>').join("") + '</div>';
  /* más de seis casos: plegados en una línea con el elegido y el total (regla 4.7 de docs/35) */
  const chips = CASOS_CLINICOS.length > 6 ? '<details class="cc-lista"><summary><b>' + esc(c.titulo.split(":")[0]) + '</b> · ' + CASOS_CLINICOS.length + ' casos</summary>' + lista + '</details>' : lista;
  const tema = T[c.tema] ? '<p class="cc-tema">Tema: <a href="#teoria/' + c.tema + '">' + esc(T[c.tema].title) + '</a></p>' : "";
  const enl = (c.filosofia || []).map(([k, n]) => {
    const a = typeof expApartado === "function" ? expApartado(k, n) : null; if (!a) return "";
    const mat = (typeof EXP_MATERIA !== "undefined" && EXP_MATERIA[a.subject || (T[k] || {}).subject]) || "";
    return '<li><a ' + expHref(a, k, n) + '>' + esc(mat + " · " + a.tema + (a.sec ? " — " + a.sec : "")) + expFuera(a) + '</a></li>';
  }).join("");
  host.innerHTML = '<p class="cc-aviso">Estos casos sirven para entender conceptos, no para diagnosticar a nadie: ni a ti, ni a personas que conozcas. Si tú o alguien cercano lo está pasando mal, habla con una persona adulta de confianza, con orientación o con el médico de familia.</p>' + chips +
    '<article class="cc-ficha"><p class="cc-tipo">' + esc(c.tipo) + '</p><h2 class="cc-h">' + esc(c.titulo) + '</h2>' + tema +
    '<p>' + esc(c.resumen) + '</p><h3>Lo que se sabe</h3><ul>' + c.hechos.map(h => '<li>' + esc(h) + '</li>').join("") + '</ul>' +
    '<h3>Preguntas</h3><ol class="cc-preg">' + c.preguntas.map(([q, r]) => '<li>' + esc(q) + '<details><summary>Lo que tendría que salir</summary><p>' + esc(r) + '</p></details></li>').join("") + '</ol>' +
    '<p><strong>Para pensar:</strong> ' + esc(c.pensar) + '</p>' + (enl ? '<h3>En Filosofía</h3><ul>' + enl + '</ul>' : "") + '</article>';
  host.querySelectorAll("[data-cc]").forEach(b => b.addEventListener("click", () => { loadCasoClinico(b.dataset.cc); try { history.replaceState(null, "", "#casos_clinicos/" + b.dataset.cc); } catch (_){} }));
}

/* al abrir la sección sin caso pedido, se abre el primero */
(function(){
  const orig = window.show;
  if (typeof orig !== "function") return;
  window.show = function(id){
    orig.apply(this, arguments);
    if (id === "casos_clinicos"){ const h = document.getElementById("casos_clinicosbody"); if (h && !h.innerHTML.trim()) loadCasoClinico(); }
  };
})();

/* estilos: aquí y no en un .css, para que nada llegue a las hojas de las webs del alumnado */
(function(){
  if (typeof document === "undefined") return;
  const st = document.createElement("style");
  st.textContent = "#casos_clinicos .cc-chips{display:flex;flex-wrap:wrap;gap:6px;margin:.5rem 0 1rem}#casos_clinicos .cc-ficha{max-width:46rem}" +
    "#casos_clinicos .cc-aviso{border-left:4px solid var(--psi,var(--accent));padding:6px 12px;background:var(--surface);max-width:46rem}" +
    "#casos_clinicos .cc-tipo{text-transform:uppercase;letter-spacing:.04em;font-size:.78rem;font-weight:600;color:var(--muted);margin:0}" +
    "#casos_clinicos .cc-h{margin:.1rem 0 .3rem;color:var(--psi,var(--accent))}#casos_clinicos h3{margin:1.3rem 0 .3rem}" +
    "#casos_clinicos .cc-preg li{margin-bottom:.6rem}#casos_clinicos details{margin-top:.2rem}#casos_clinicos summary{cursor:pointer;color:var(--muted)}";
  document.head.appendChild(st);
})();
