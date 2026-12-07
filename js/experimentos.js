"use strict";
/* ===== Experimentos (Psicología, 2.º de Bachillerato) =====
   (05-12-2026, sesión «psicologia») Sección nueva de docs/42 (apartado 3.2), muestra de la fase 3: una ficha por
   experimento clásico (pregunta, montaje, resultado, interpretación, críticas, puentes con la filosofía) y, en algunas,
   «Pruébalo tú» (demostraciones en el navegador que no guardan ni envían nada) o un debate con razones de los dos lados.
   SOLO WEB MAESTRA LOCAL: la sección #experimentos está en SOLO_LOCAL de tools/check_solo_local.js y en el NAV_DROP de
   los dos constructores; este fichero, en su DEAD/DROPF.
   Enlace profundo: #experimentos/<id> (VIEW_LOADERS de app.js → loadExperimento).
   Cautelas (docs/35): nada recoge preferencias ni clasifica personas (6.13, 10.14); Asch, visual y en grande (6.11). */
const EXPERIMENTOS = [
 {
  "id": "wundt",
  "tema": "psi-psicologia",
  "titulo": "El laboratorio de Leipzig",
  "quien": "Wilhelm Wundt, Universidad de Leipzig, desde 1879",
  "figura": null,
  "pregunta": "¿Se puede medir algo de la mente?",
  "montaje": "Wundt y sus alumnos montaron experimentos sencillos y muy controlados. En uno típico, un observador entrenado esperaba una señal (un sonido, una luz) y debía pulsar una tecla en cuanto la percibiera; un cronoscopio medía el tiempo en milésimas de segundo. Después se complicaba la tarea: pulsar solo si la luz era de un color, o elegir entre dos teclas. Además, el observador describía con cuidado lo que había experimentado: era la introspección controlada.",
  "resultado": "Los tiempos eran regulares y aumentaban de forma ordenada con cada paso mental añadido: distinguir llevaba más tiempo que reaccionar sin más, y elegir, más que distinguir. Restando unos tiempos de otros se podía calcular, en milisegundos, cuánto duraba un acto mental.",
  "interpretacion": "Fue la demostración de que los procesos mentales ocurren en el tiempo y se pueden medir, contra lo que había dicho Kant. El método de restar tiempos, que venía del fisiólogo holandés Franciscus Donders, sigue siendo la base de la psicología cognitiva. Por el laboratorio pasaron estudiantes de todo el mundo, que fundaron los suyos al volver a sus países.",
  "criticas": "La otra mitad del método, la introspección, no sobrevivió: observadores de laboratorios distintos describían cosas distintas, y no había forma de decidir quién tenía razón. De esa crisis nació el conductismo. Además, Wundt pensaba que el experimento solo servía para los procesos más simples; para el pensamiento, el lenguaje o las costumbres proponía otro camino, comparar culturas.",
  "filosofia": [
   [
    "hf-kant",
    2,
    "Kant: qué puedo conocer"
   ],
   [
    "fil-t3",
    6,
    "El saber científico"
   ],
   [
    "hf-antropologia",
    3,
    "La psique en Aristóteles"
   ]
  ],
  "pensar": "Medir cuánto tarda un pensamiento, ¿es conocer el pensamiento? ¿Qué se queda fuera de la medida?"
 },
 {
  "id": "hans",
  "tema": "psi-psicologia",
  "titulo": "El caballo que sabía contar",
  "quien": "Oskar Pfungst, Berlín, 1907",
  "figura": null,
  "pregunta": "¿Cómo sabemos que un resultado no lo ha producido, sin querer, quien investiga?",
  "montaje": "Wilhelm von Osten, un maestro jubilado, mostraba en público a su caballo Hans, que respondía con golpes de casco a sumas, fracciones y preguntas sobre el calendario. Una comisión de expertos no encontró fraude. Pfungst, un joven psicólogo, hizo entonces lo que nadie había hecho: cambiar una sola cosa cada vez. Probó con quien preguntaba a la vista y oculto tras una pantalla, y con preguntas cuya respuesta conocía quien las hacía y otras que no conocía.",
  "resultado": "Hans acertaba casi siempre cuando podía ver a alguien que supiera la respuesta, y casi nunca en caso contrario. Pfungst observó que, al acercarse el caballo al número correcto, quien preguntaba se tensaba y, al llegar, se relajaba o levantaba apenas la cabeza. El caballo había aprendido a parar en ese momento. Nadie lo hacía a propósito: el propio Pfungst no podía evitar esas señales aunque lo intentara.",
  "interpretacion": "El caballo no sabía aritmética, pero era un observador extraordinario. Y las personas emitimos señales sin saberlo. Desde entonces se habla del <strong>efecto Hans el Listo</strong>: quien investiga puede transmitir la respuesta que espera. Es la razón de los diseños ciegos y de doble ciego.",
  "criticas": "No hay críticas al estudio, que es un modelo de control experimental; lo que hay son muchos casos posteriores del mismo error, por ejemplo en la investigación sobre el lenguaje de los simios o en los perros que «detectan» lo que su guía espera que encuentren.",
  "filosofia": [
   [
    "fil-t3",
    6,
    "El saber científico: el método"
   ],
   [
    "fil-t4",
    12,
    "Las falacias y los sesgos"
   ]
  ],
  "pensar": "Von Osten era honrado y murió convencido de que su caballo pensaba. ¿Basta la buena fe para no engañarse?"
 },
 {
  "id": "pigmalion",
  "tema": "psi-psicologia",
  "titulo": "El efecto Pigmalión",
  "quien": "Robert Rosenthal y Lenore Jacobson, 1968",
  "figura": null,
  "pregunta": "¿Cambian las expectativas de un profesor el rendimiento de sus alumnos?",
  "montaje": "En una escuela primaria de California se pasó a todos los alumnos un test de inteligencia. A los maestros se les dijo que era una prueba nueva, capaz de detectar a los niños que iban a «despegar» intelectualmente durante el curso, y se les dio una lista con esos nombres. En realidad, la lista, alrededor de una quinta parte de cada clase, se había hecho por sorteo. Ocho meses después se volvió a pasar el test.",
  "resultado": "En los dos primeros cursos, los niños señalados habían mejorado en el test bastante más que sus compañeros. En los cursos superiores no hubo diferencias claras.",
  "interpretacion": "Rosenthal lo explicó como una <strong>profecía que se cumple a sí misma</strong>: los maestros, sin darse cuenta, trataban de otra manera a quienes creían prometedores (más atención, más tiempo para responder, más ánimo), y ese trato producía la mejora. El nombre viene del mito de Pigmalión, el escultor que se enamoró de su estatua y la vio cobrar vida.",
  "criticas": "El estudio recibió críticas serias desde el principio: el test no era fiable con niños tan pequeños, el efecto se concentraba en unos pocos alumnos y los intentos de repetirlo dieron resultados irregulares. Las revisiones posteriores concluyen que las expectativas del profesorado sí influyen, pero poco, y sobre todo al principio de curso, cuando aún no conoce a sus alumnos. La versión popular, según la cual basta creer en alguien para transformarlo, exagera mucho.",
  "filosofia": [
   [
    "fil-t2",
    5,
    "Cultura, identidad y diversidad: la socialización"
   ],
   [
    "fil-t6",
    12,
    "Feminismo y perspectiva de género: las expectativas"
   ]
  ],
  "pensar": "Si lo que se espera de ti influye un poco en lo que llegas a hacer, ¿qué expectativas has recibido tú? ¿Y cuáles transmites a los demás?"
 },
 {
  "id": "cerebro-dividido",
  "tema": "psi-cerebro",
  "titulo": "El cerebro dividido",
  "quien": "Roger Sperry y Michael Gazzaniga, Instituto de Tecnología de California, desde 1962; premio Nobel a Sperry en 1981",
  "figura": null,
  "pregunta": "¿Qué pasa con la mente cuando los dos hemisferios del cerebro dejan de comunicarse?",
  "montaje": "A algunos pacientes con una epilepsia muy grave se les cortó el cuerpo calloso, el haz de fibras que une los hemisferios, para que las crisis no se extendieran. En la vida diaria apenas se notaba. Sperry y Gazzaniga idearon una forma de hablar con cada hemisferio por separado: el paciente miraba un punto fijo y se proyectaba una palabra o una imagen durante una fracción de segundo a un lado. Lo que aparece a la izquierda llega solo al hemisferio derecho, y al revés.",
  "resultado": "Si la imagen llegaba al hemisferio izquierdo, el paciente la nombraba sin dificultad. Si llegaba al derecho, decía no haber visto nada; pero con la mano izquierda, que controla ese hemisferio, podía elegir al tacto el objeto correcto entre varios. En otro estudio, al hemisferio derecho se le mostró la orden «camina»; el paciente se levantó, y cuando se le preguntó por qué, respondió sin dudar: «Voy a por un refresco».",
  "interpretacion": "Cada hemisferio puede percibir, recordar y decidir por su cuenta, y el lenguaje depende sobre todo del izquierdo. Gazzaniga llamó <strong>intérprete</strong> al sistema del hemisferio izquierdo que fabrica una explicación coherente de lo que hacemos, aunque no conozca la causa real. La unidad de la conciencia depende, en parte, de que los hemisferios estén conectados.",
  "criticas": "Son pocos pacientes, todos con años de epilepsia grave, lo que obliga a ser prudentes al generalizar. Estudios recientes indican que estos pacientes conservan más unidad de la que se creía en algunas tareas. Y de aquí no se sigue la idea popular de personas «de hemisferio izquierdo» o «de hemisferio derecho».",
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
   ],
   [
    "fil-conciencia-espejo",
    5,
    "Los sesgos: la mente se engaña sobre sí misma"
   ]
  ],
  "pensar": "El hemisferio izquierdo inventa una razón para lo que hizo el derecho, y la persona se la cree. ¿Cuántas de las razones que damos de nuestros actos se fabrican después?"
 },
 {
  "id": "taxistas",
  "tema": "psi-cerebro",
  "titulo": "Los taxistas de Londres",
  "quien": "Eleanor Maguire y sus colegas, University College de Londres, 2000",
  "figura": null,
  "pregunta": "¿Cambia el cerebro de un adulto con lo que aprende?",
  "montaje": "Para conseguir la licencia, los taxistas de Londres pasan varios años memorizando unas 25.000 calles y miles de lugares, y superan un examen muy exigente. Maguire comparó con resonancia magnética el cerebro de dieciséis taxistas con el de cincuenta hombres de edad parecida que no lo eran.",
  "resultado": "La parte posterior del hipocampo de los taxistas era mayor que la de los demás, y la parte anterior, algo menor. El tamaño de la parte posterior aumentaba con los años de oficio.",
  "interpretacion": "El hipocampo interviene en la memoria espacial, y el uso intenso parece modificarlo: es un ejemplo de <strong>plasticidad</strong> en el cerebro adulto. La relación con los años de experiencia sugiere que el oficio causa el cambio, y no que quienes ya tenían un hipocampo así se hicieran taxistas.",
  "criticas": "El primer estudio era una comparación en un momento dado, que no prueba la causa. En 2011, Maguire y Katherine Woollett siguieron a aspirantes durante años: el hipocampo creció en quienes aprobaron el examen, y no en quienes lo dejaron ni en el grupo de control. El coste: los taxistas rendían algo peor en otras tareas de memoria visual.",
  "filosofia": [
   [
    "fil-t2",
    4,
    "¿Naturaleza o cultura?"
   ],
   [
    "hf-etica",
    4,
    "Aristóteles: nos hacemos con lo que hacemos repetidamente"
   ]
  ],
  "pensar": "Si lo que haces a diario cambia tu cerebro, ¿qué estás entrenando ahora mismo sin habértelo propuesto?"
 },
 {
  "id": "libet",
  "tema": "psi-cerebro",
  "titulo": "El experimento de Libet",
  "quien": "Benjamin Libet y sus colegas, Universidad de California en San Francisco, 1983; crítica de Aaron Schurger, 2012",
  "figura": null,
  "prueba": "reaccion",
  "cifras": [
   [
    "≈ 550 ms",
    "antes del movimiento empieza la actividad cerebral que lo prepara"
   ],
   [
    "≈ 200 ms",
    "antes del movimiento aparece la intención consciente"
   ]
  ],
  "pregunta": "¿Decidimos conscientemente nuestros actos, o nos enteramos después?",
  "montaje": "Los participantes miraban un reloj con un punto que giraba deprisa. Debían flexionar la muñeca cuando quisieran y, después, decir dónde estaba el punto en el momento en que sintieron el impulso de moverse. Mientras tanto, se registraba con electrodos la actividad eléctrica de su cerebro y de los músculos.",
  "resultado": "La actividad cerebral que precede al movimiento, el llamado potencial de preparación, empezaba unos 550 milisegundos antes del movimiento. La intención consciente se situaba solo unos 200 milisegundos antes. La actividad cerebral iba, pues, unos 350 milisegundos por delante de la conciencia de querer moverse.",
  "interpretacion": "Muchos lo leyeron como una prueba de que el cerebro decide antes que «nosotros» y de que la voluntad libre es una ilusión. Libet no lo creía: en los 200 milisegundos que quedan, la conciencia podría vetar el movimiento. La voluntad libre sería, más que iniciar, poder frenar.",
  "criticas": "Se discute casi todo. Decir cuándo se sintió una intención es una medida poco fiable. Mover un dedo sin motivo no se parece a una decisión importante, tomada con razones. Y en 2012 Aaron Schurger propuso que el potencial de preparación no es una decisión inconsciente, sino el vaivén normal de la actividad cerebral, que facilita el movimiento cuando sube por azar: la decisión no estaría tomada de antemano.",
  "filosofia": [
   [
    "fil-metafisica",
    7,
    "¿Somos libres? Determinismo, indeterminismo, libertarismo y compatibilismo"
   ],
   [
    "fil-t5",
    2,
    "La libertad, condición de la moral"
   ],
   [
    "hf-spinoza-sistema",
    7,
    "Spinoza: creemos ser libres porque ignoramos las causas"
   ]
  ],
  "pensar": "Un compatibilista diría que da igual cuándo empieza la actividad cerebral: una decisión es libre si sale de tus razones y nadie te obliga. ¿Te convence?"
 },
 {
  "id": "muller-lyer",
  "tema": "psi-percepcion",
  "titulo": "La ilusión de Müller-Lyer",
  "quien": "Franz Carl Müller-Lyer, 1889; explicación de Richard Gregory; estudio transcultural de Segall, Campbell y Herskovits, 1966",
  "figura": "mullerlyer",
  "pregunta": "¿Por qué dos líneas iguales parecen de distinta longitud, aunque sepamos que son iguales?",
  "montaje": "Se dibujan dos segmentos de la misma longitud. Uno acaba en puntas de flecha que miran hacia fuera («&lt;—&gt;») y el otro en puntas que miran hacia dentro, como colas de flecha («&gt;—&lt;»). Se pide a la persona que diga cuál es más largo, o que ajuste uno hasta que parezcan iguales.",
  "resultado": "Casi todo el mundo ve más largo el segmento con las puntas hacia dentro («&gt;—&lt;»), y la ilusión no desaparece al medir las líneas. En 1966, Segall, Campbell y Herskovits encontraron que la ilusión era más fuerte en personas de entornos llenos de edificios con ángulos rectos que en personas de otros entornos.",
  "interpretacion": "Richard Gregory propuso que el cerebro interpreta las puntas como esquinas en profundidad (la esquina de una habitación vista desde dentro o un edificio visto desde fuera) y aplica la constancia de tamaño: agranda la línea que cree más lejana. El estudio transcultural sugiere que esa interpretación se aprende, en parte, del entorno.",
  "criticas": "La explicación de Gregory no es la única: la ilusión aparece también con figuras sin aspecto de esquina, y se han propuesto explicaciones por la forma en que el sistema visual promedia los contornos. Los datos transculturales se han reanalizado y discutido (diferencias en la pigmentación de la retina, en la escolarización, en la forma de pasar las pruebas).",
  "filosofia": [
   [
    "fil-t3",
    1,
    "El conocimiento humano: la percepción y sus engaños"
   ],
   [
    "hf-descartes-makro",
    6,
    "La duda metódica: el engaño de los sentidos"
   ],
   [
    "hf-platon",
    4,
    "La alegoría de la caverna"
   ]
  ]
 },
 {
  "id": "gorila",
  "tema": "psi-percepcion",
  "titulo": "El gorila invisible",
  "quien": "Daniel Simons y Christopher Chabris, 1999",
  "figura": null,
  "pregunta": "¿Vemos todo lo que tenemos delante de los ojos?",
  "montaje": "Los participantes veían un vídeo de dos equipos, uno de camiseta blanca y otro de camiseta negra, pasándose un balón de baloncesto. La tarea era contar los pases del equipo blanco. En mitad del vídeo, una persona disfrazada de gorila cruzaba la escena, se paraba en el centro, se golpeaba el pecho y salía. En otra versión cruzaba una mujer con un paraguas.",
  "resultado": "Al terminar se preguntaba a los participantes si habían visto algo raro. Casi la mitad no había visto al gorila. Cuando volvían a ver el vídeo sin contar pases, muchos no se creían que fuera el mismo.",
  "interpretacion": "Es la ceguera por falta de atención: lo que no atendemos puede no llegar a la conciencia, aunque esté en el centro de la imagen y dure varios segundos. Mirar no es ver: la atención selecciona, y lo no seleccionado se pierde.",
  "criticas": "El efecto se ha replicado muchas veces, pero su tamaño depende de la dificultad de la tarea y de lo que se parezca lo inesperado a lo que se ignora (el gorila negro pasa más desapercibido para quien ignora al equipo negro). Una vez conocido el experimento, ya no funciona con esa persona.",
  "filosofia": [
   [
    "fil-t3",
    1,
    "El conocimiento humano: mirar no es ver"
   ],
   [
    "fil-conciencia-espejo",
    5,
    "Los sesgos: la mente se engaña sobre sí misma"
   ]
  ],
  "pensar": "Si un testigo no vio algo que tenía delante, ¿quiere decir que mintió? ¿Y si asegura que vio algo con toda claridad?"
 },
 {
  "id": "stroop",
  "tema": "psi-percepcion",
  "titulo": "El efecto Stroop",
  "quien": "John Ridley Stroop, 1935",
  "figura": null,
  "prueba": "stroop",
  "pregunta": "¿Puede un proceso automático, como leer, estorbar a lo que intentamos hacer a propósito?",
  "montaje": "Stroop pidió a sus participantes que nombraran el color de la tinta de una lista de palabras. En una lista, las palabras eran nombres de colores escritos en otro color (la palabra ROJO en tinta azul). En otra, había manchas o palabras neutras de colores.",
  "resultado": "Nombrar el color de la tinta costaba bastante más tiempo, y producía más errores, cuando la palabra nombraba otro color.",
  "interpretacion": "Para un lector adulto, leer es automático: no puede dejar de hacerlo. La palabra se procesa aunque no se quiera, y compite con la respuesta que sí se quiere dar (el color). El efecto muestra la diferencia entre procesos automáticos y procesos controlados, que exigen atención.",
  "criticas": "Es uno de los efectos más sólidos de la psicología y se usa en muchas versiones. Lo discutido es su explicación exacta (velocidad de procesamiento, control atencional o competencia entre respuestas).",
  "filosofia": [
   [
    "hf-etica",
    4,
    "La teoría aristotélica de las virtudes: el hábito"
   ],
   [
    "hf-racionalismo",
    3,
    "Hume: la costumbre"
   ]
  ],
  "pensar": "Aristóteles decía que la virtud se adquiere por hábito, hasta que actuar bien sale solo. ¿Es buena o mala noticia que lo automático se imponga a lo que queremos hacer?"
 },
 {
  "id": "amplitud",
  "tema": "psi-memoria",
  "titulo": "¿Cuántas cosas caben en la mente? La amplitud de memoria",
  "quien": "George Miller, 1956; Nelson Cowan, 2001",
  "figura": null,
  "prueba": "span",
  "pregunta": "¿Cuánta información podemos mantener a la vez en la memoria a corto plazo?",
  "montaje": "La prueba clásica es la de <strong>amplitud de dígitos</strong>: se leen o se muestran series de cifras, de una en una, y la persona debe repetirlas en el mismo orden. Se empieza con series cortas y se alarga hasta que falla. George Miller reunió en 1956 los resultados de muchos estudios de este tipo en un artículo famoso, «El mágico número siete, más o menos dos».",
  "resultado": "Los adultos suelen repetir sin error unas siete cifras, con una variación de dos arriba o abajo. Pero la cifra depende de lo que se cuente como «elemento»: si las cifras se agrupan en bloques con sentido (una fecha, un número conocido), caben muchas más.",
  "interpretacion": "Miller propuso que la memoria a corto plazo no se mide en cifras ni en letras, sino en <strong>bloques</strong> de información con sentido: agrupar (<em>chunking</em>) es la forma de ampliarla. Nelson Cowan revisó los datos en 2001 y concluyó que, cuando se impide repasar y agrupar, el límite real está en torno a cuatro bloques.",
  "criticas": "La amplitud depende de la longitud de las palabras (caben menos palabras largas que cortas, porque se tarda más en repasarlas), de la lengua y de la práctica. Por eso hoy se habla menos de un número fijo y más de un límite de la memoria de trabajo que depende de la tarea.",
  "filosofia": [
   [
    "fil-t3",
    1,
    "El conocimiento humano: la memoria por dentro"
   ]
  ],
  "pensar": "Si la memoria a corto plazo es tan pequeña, ¿qué papel tienen la escritura, las notas y el móvil? ¿Son parte de nuestra memoria?"
 },
 {
  "id": "ebbinghaus",
  "tema": "psi-memoria",
  "titulo": "La curva del olvido",
  "quien": "Hermann Ebbinghaus, 1885; réplica de Jaap Murre y Joeri Dros, 2015",
  "figura": "olvido",
  "pregunta": "¿A qué ritmo olvidamos lo que aprendemos?",
  "montaje": "Ebbinghaus fue a la vez investigador y único participante. Para que el significado no ayudara, inventó unas dos mil sílabas sin sentido, de consonante, vocal y consonante (como «DAX» o «BOK»). Aprendía listas de ellas hasta poder recitarlas sin error y, al cabo de un tiempo (veinte minutos, una hora, un día, un mes), medía cuánto le costaba volver a aprenderlas. El tiempo que se ahorraba la segunda vez le servía de medida de lo que aún recordaba.",
  "resultado": "El olvido es muy rápido al principio: en la primera hora había perdido más de la mitad, y al día siguiente, unos dos tercios. Después el olvido se frena y lo que queda dura mucho tiempo. También observó que repartir el estudio en varios días era más eficaz que concentrarlo en uno.",
  "interpretacion": "Fue la primera vez que un proceso mental superior se midió con un experimento, y la curva se convirtió en una de las regularidades más conocidas de la psicología. De ella salen dos consejos de estudio que siguen vigentes: repasar pronto, antes de que el olvido sea grande, y repartir los repasos en el tiempo.",
  "criticas": "Un solo participante, que era además el investigador, y un material sin sentido muy distinto de lo que se aprende en la vida real: lo que tiene significado se olvida más despacio. Aun así, cuando Murre y Dros repitieron el experimento en 2015, con el mismo método, obtuvieron una curva muy parecida.",
  "filosofia": [
   [
    "fil-t3",
    1,
    "El conocimiento humano: la memoria por dentro"
   ],
   [
    "hf-fe-razon",
    2,
    "Agustín: el tiempo, la memoria y el sujeto"
   ]
  ],
  "pensar": "Ebbinghaus eligió sílabas sin sentido para medir la memoria «pura». ¿Existe una memoria sin significado, o recordar es siempre recordar algo que nos importa?"
 },
 {
  "id": "falsos-recuerdos",
  "tema": "psi-memoria",
  "titulo": "Falsos recuerdos",
  "quien": "Elizabeth Loftus y John Palmer, 1974; Henry Roediger y Kathleen McDermott, 1995",
  "figura": null,
  "prueba": "drm",
  "pregunta": "¿Podemos recordar con seguridad algo que no ha ocurrido?",
  "montaje": "Dos experimentos complementarios. Loftus y Palmer mostraron a 45 estudiantes vídeos de accidentes de coche y les preguntaron a qué velocidad iban los coches cuando «se estrellaron», «colisionaron», «chocaron», «se golpearon» o «se tocaron» (cada grupo oía un solo verbo). En un segundo experimento, una semana después, preguntaron si habían visto cristales rotos (no había). Roediger y McDermott, a partir de un trabajo de James Deese de 1959, leían listas de palabras relacionadas con otra que no se decía (cama, descanso, almohada… pero no «sueño») y después pedían recordarlas o reconocerlas.",
  "resultado": "Con «se estrellaron», los estudiantes calcularon de media unos 65 km/h; con «se tocaron», unos 51. Una semana después, el 32 % de quienes oyeron «se estrellaron» dijo haber visto cristales rotos, frente al 14 % de quienes oyeron «se golpearon». En las listas de palabras, la palabra que no se había dicho se «recordaba» muy a menudo, y en el reconocimiento se aceptaba casi tanto como las que sí estaban, con la misma seguridad.",
  "interpretacion": "La memoria no guarda una copia, sino que reconstruye a partir de lo que se entendió: el significado general («cosas del dormir», «un choque violento») rellena los huecos. La información posterior al suceso se mezcla con el recuerdo, y no sabemos distinguir de dónde viene cada parte.",
  "criticas": "Los estudios de laboratorio usan sucesos sin consecuencias para el participante; algunos autores dudan de que los recuerdos importantes se deformen igual. Pero los casos reales de identificaciones erróneas de testigos, revisados con pruebas de ADN, apuntan en la misma dirección. Implantar recuerdos complejos, como en el estudio de Loftus y Pickrell de 1995, tiene además límites éticos claros.",
  "filosofia": [
   [
    "fil-t3",
    1,
    "El conocimiento humano: ¿podemos fiarnos de lo que percibimos y recordamos?"
   ],
   [
    "fil-t2",
    7,
    "El problema de la identidad personal"
   ],
   [
    "hf-descartes-makro",
    27,
    "Filosofía y cine: Memento"
   ]
  ],
  "pensar": "Si un recuerdo falso se vive igual que uno verdadero, ¿qué podría distinguirlos? ¿Alguien de fuera, un documento, una foto? ¿Y si la foto también se ha retocado?"
 },
 {
  "id": "pavlov",
  "tema": "psi-aprendizaje",
  "titulo": "Los perros de Pávlov",
  "quien": "Iván Pávlov, San Petersburgo, desde finales del siglo XIX; premio Nobel de Fisiología o Medicina en 1904 por sus estudios sobre la digestión",
  "figura": null,
  "pregunta": "¿Cómo llega un estímulo que no significa nada a provocar una respuesta automática?",
  "montaje": "Pávlov estudiaba la digestión y medía la saliva de los perros con un tubo conectado a la boca. Observó que los perros empezaban a salivar antes de la comida, al ver u oír a quien se la traía. Para estudiarlo, presentaba un estímulo neutro (un sonido, una luz, un roce en la piel) justo antes de dar la comida, y repetía el emparejamiento muchas veces. Después presentaba el estímulo solo y medía las gotas de saliva.",
  "resultado": "Tras varios emparejamientos, el estímulo solo provocaba salivación. Si se presentaba muchas veces sin comida, la respuesta se apagaba (extinción), pero tras un descanso volvía, más débil (recuperación espontánea). Los perros respondían también a estímulos parecidos (generalización), y aprendían a distinguir el que iba seguido de comida de los que no (discriminación).",
  "interpretacion": "Pávlov lo explicó como la formación de nuevas conexiones en la corteza cerebral, un «reflejo condicionado» que se suma a los innatos. Watson tomó el condicionamiento como la pieza básica de todo aprendizaje, y con él fundó el conductismo.",
  "criticas": "Hoy se sabe que el condicionamiento no es una simple asociación mecánica por contigüidad: el animal aprende qué estímulo <em>predice</em> otro. Si un estímulo ya predecía la comida, añadir otro no produce aprendizaje (el «bloqueo» descrito por Leon Kamin en 1969). Y la biología hace unas asociaciones mucho más fáciles que otras (Garcia y Koelling, 1966).",
  "filosofia": [
   [
    "hf-racionalismo",
    3,
    "Hume: la costumbre y la expectativa"
   ],
   [
    "fil-t2",
    4,
    "¿Naturaleza o cultura?: el conductismo"
   ]
  ],
  "pensar": "Hume dijo que esperamos que el futuro se parezca al pasado por costumbre, no por razón. ¿Esperamos nosotros como esperaba el perro de Pávlov, o hay alguna diferencia?"
 },
 {
  "id": "albert",
  "tema": "psi-aprendizaje",
  "titulo": "El pequeño Albert",
  "quien": "John B. Watson y Rosalie Rayner, Universidad Johns Hopkins, 1920",
  "figura": null,
  "pregunta": "¿Se pueden aprender las emociones, como el miedo, igual que la salivación de los perros de Pávlov?",
  "montaje": "Watson y Rayner comprobaron primero que un bebé de unos nueve meses, al que llamaron Albert, no tenía miedo a una rata blanca, a un conejo ni a otros objetos peludos, pero sí lloraba ante un ruido fuerte. Cuando tenía once meses, cada vez que tocaba la rata golpeaban con un martillo una barra de acero detrás de su cabeza.",
  "resultado": "Tras siete emparejamientos repartidos en dos sesiones, Albert lloraba y se apartaba al ver la rata sola. Días después, el miedo se había extendido a un conejo, a un perro, a un abrigo de piel y a una máscara de Papá Noel. El experimento no siguió: la madre se lo llevó del hospital antes de que intentaran quitarle el miedo.",
  "interpretacion": "Watson lo presentó como prueba de que las emociones se aprenden por condicionamiento y de que muchas fobias de los adultos podían tener ese origen. Cuatro años después, Mary Cover Jones mostró el camino inverso: quitar un miedo acercando el objeto temido poco a poco en una situación agradable.",
  "criticas": "Hay críticas de método: un solo bebé, medidas poco precisas, y resultados que otros no lograron repetir del todo. Y sobre todo éticas: se provocó miedo a un bebé sin intentar después deshacerlo. Hoy ningún comité de ética lo aprobaría. Además, la identidad real de Albert y lo que fue de él siguen discutidos entre historiadores.",
  "filosofia": [
   [
    "fil-t2",
    4,
    "¿Naturaleza o cultura?: el conductismo"
   ],
   [
    "hf-etica-deber",
    3,
    "La ética kantiana: la persona como fin"
   ]
  ],
  "pensar": "¿Puede justificar el valor de un conocimiento el daño hecho a alguien que no podía consentir? Compara este caso con el de Milgram."
 },
 {
  "id": "bobo",
  "tema": "psi-aprendizaje",
  "titulo": "El muñeco Bobo",
  "quien": "Albert Bandura, Dorothea Ross y Sheila Ross, Universidad de Stanford, 1961",
  "figura": null,
  "pregunta": "¿Se aprende una conducta solo con verla, sin que nadie la premie?",
  "montaje": "Unos 72 niños y niñas de entre tres y seis años pasaban de uno en uno a una sala de juegos. Un tercio veía a un adulto que, durante unos diez minutos, pegaba con un mazo a un muñeco hinchable, el muñeco Bobo, lo lanzaba al aire y le gritaba frases como «¡Dale en la nariz!». Otro tercio veía a un adulto jugar tranquilamente, sin hacer caso al muñeco, y el último tercio no veía a ningún adulto. Después, a cada niño se le frustraba un poco (le enseñaban juguetes muy atractivos y se los quitaban) y se le dejaba en una sala con el muñeco y otros juguetes.",
  "resultado": "Los niños que habían visto al adulto agresivo pegaban mucho más al muñeco, y muchos repetían exactamente los mismos golpes y las mismas frases. Los chicos imitaban más la agresión física que las chicas, y los dos imitaban más a un modelo de su mismo sexo.",
  "interpretacion": "Se puede aprender una conducta nueva solo con observarla, sin refuerzo directo: es el aprendizaje vicario u observacional. Bandura distinguió entre aprender una conducta y ejecutarla: en estudios posteriores, los niños que vieron castigar al modelo lo imitaban menos, pero si se les ofrecía un premio por imitarlo, lo hacían, porque lo habían aprendido igual.",
  "criticas": "Pegar a un muñeco hecho para recibir golpes no es lo mismo que agredir a una persona, y la situación de laboratorio era artificial. También se ha discutido la ética de frustrar a niños pequeños y enseñarles conductas agresivas. El experimento se ha usado mucho en el debate sobre la violencia en la televisión y los videojuegos, donde los resultados de la investigación son más matizados.",
  "filosofia": [
   [
    "fil-t2",
    5,
    "Cultura, identidad y diversidad: la socialización"
   ],
   [
    "hf-etica",
    4,
    "La teoría aristotélica de las virtudes: el hábito y la imitación"
   ]
  ],
  "pensar": "Aristóteles decía que el aprendiz empieza imitando a quien ya es virtuoso. Si imitamos lo que vemos, ¿qué responsabilidad tienen los modelos? ¿Y quién elige a los modelos?"
 },
 {
  "id": "wason",
  "tema": "psi-pensamiento",
  "titulo": "La tarea de selección de Wason",
  "quien": "Peter Wason, Londres, 1966; versión con contenido familiar de Richard Griggs y James Cox, 1982",
  "figura": null,
  "prueba": "wason",
  "pregunta": "¿Comprobamos nuestras hipótesis buscando lo que podría refutarlas?",
  "montaje": "Se muestran cuatro tarjetas. Cada una tiene una letra por un lado y un número por el otro; se ven E, K, 4 y 7. La regla es: «Si una tarjeta tiene una vocal por un lado, tiene un número par por el otro». Se pide señalar las tarjetas que hay que girar, y solo esas, para saber si la regla es falsa.",
  "resultado": "La respuesta correcta es la E y el 7, y solo alrededor de uno de cada diez participantes la da. La mayoría elige la E y el 4, o solo la E. En cambio, con un contenido familiar de normas sociales («si alguien bebe cerveza, tiene más de dieciocho años»; las tarjetas son «cerveza», «refresco», «25 años» y «16 años»), casi todo el mundo acierta: hay que mirar «cerveza» y «16 años».",
  "interpretacion": "Wason vio en el error un <strong>sesgo de confirmación</strong>: buscamos casos que confirmen la regla (el 4) y descuidamos los que podrían refutarla (el 7), justo lo contrario de lo que pide la lógica. Que la versión de la cerveza sea fácil sugiere que no razonamos con reglas formales vacías, sino con esquemas ligados al contenido: detectar a quien se salta una norma es algo para lo que estamos bien preparados.",
  "criticas": "Se discute por qué la versión familiar es más fácil: unos lo atribuyen a esquemas aprendidos de permisos y obligaciones; otros, como Leda Cosmides, a una capacidad evolucionada para detectar tramposos. También se ha señalado que la tarea abstracta es ambigua para muchos participantes, que entienden la regla como si fuera en los dos sentidos.",
  "filosofia": [
   [
    "fil-t4",
    12,
    "Las falacias: los sesgos cognitivos"
   ],
   [
    "fil-t3",
    6,
    "El saber científico: confirmar y refutar"
   ]
  ],
  "pensar": "Karl Popper sostuvo que una teoría científica no se prueba acumulando casos a favor, sino buscando el caso que la refute. ¿Por qué nos cuesta tanto pensar así?"
 },
 {
  "id": "linda",
  "tema": "psi-pensamiento",
  "titulo": "El problema de Linda",
  "quien": "Amos Tversky y Daniel Kahneman, 1983",
  "figura": null,
  "prueba": "linda",
  "pregunta": "¿Juzgamos la probabilidad por la lógica o por el parecido con un caso típico?",
  "montaje": "Se daba a los participantes una breve descripción: «Linda tiene 31 años, es soltera, franca y muy brillante. Estudió filosofía. Como estudiante, le preocupaban mucho la discriminación y la justicia social, y participó en manifestaciones antinucleares». Después se les pedía ordenar varias afirmaciones según su probabilidad, entre ellas «Linda es cajera de banco» y «Linda es cajera de banco y activista feminista».",
  "resultado": "En una de las versiones, alrededor del 85 % de los participantes juzgó más probable «cajera de banco y activista feminista» que «cajera de banco». El error aparecía también entre estudiantes con formación en estadística.",
  "interpretacion": "Es la <strong>falacia de la conjunción</strong>: la probabilidad de que se den dos cosas a la vez nunca puede ser mayor que la de una sola de ellas. Tversky y Kahneman lo explicaron por el heurístico de <strong>representatividad</strong>: la descripción se parece mucho a la de una activista, y ese parecido sustituye al cálculo de probabilidades.",
  "criticas": "Gerd Gigerenzer y otros objetaron que muchos participantes entienden «probable» en un sentido cotidiano, como «creíble» o «que encaja con la historia», y no en sentido matemático. Cuando la pregunta se plantea con frecuencias («de cada 100 personas como Linda, ¿cuántas son…?»), el error baja mucho. Aun así, el efecto no desaparece del todo.",
  "filosofia": [
   [
    "fil-t4",
    12,
    "Las falacias: los heurísticos de Tversky y Kahneman"
   ],
   [
    "fil-t4",
    3,
    "Deducción e inducción"
   ]
  ],
  "pensar": "Una historia con más detalles nos parece más creíble, aunque cada detalle la haga menos probable. ¿Dónde has visto aprovechar este efecto: en un juicio, en un bulo, en un anuncio?"
 },
 {
  "id": "duncker",
  "tema": "psi-pensamiento",
  "titulo": "La vela de Duncker",
  "quien": "Karl Duncker, 1935 (en alemán; la traducción inglesa, de 1945, es la que lo hizo famoso)",
  "figura": null,
  "pregunta": "¿Nos impide lo que ya sabemos de un objeto ver otros usos?",
  "montaje": "Se daba a los participantes una vela, una caja de cartón con chinchetas y una caja de cerillas, sobre una mesa junto a una pared de corcho. La tarea era fijar la vela a la pared, encendida, de modo que la cera no goteara en la mesa. En una condición, la caja se entregaba llena de chinchetas; en otra, vacía y con las chinchetas al lado.",
  "resultado": "La solución es vaciar la caja, clavarla en la pared con una chincheta y poner la vela encima. Cuando la caja venía vacía, la mayoría la encontraba; cuando venía llena, muchos menos, y tardaban más. Muchos intentaban clavar la vela directamente o pegarla con cera derretida.",
  "interpretacion": "Duncker lo llamó <strong>fijación funcional</strong>: un objeto que se nos presenta con una función (la caja como recipiente) nos cuesta verlo con otra (la caja como soporte). Es un caso de cómo la experiencia previa, que casi siempre ayuda, a veces estorba para resolver problemas nuevos.",
  "criticas": "El resultado se ha replicado muchas veces. Se ha visto también que la fijación es menor en niños pequeños, que aún no han fijado las funciones de los objetos, y que disminuye si se nombran las piezas por separado («vela», «caja», «chinchetas»).",
  "filosofia": [
   [
    "fil-t3",
    6,
    "El saber científico"
   ]
  ],
  "pensar": "¿Qué otros «usos habituales» te impiden ver soluciones: de objetos, de palabras, de personas a las que siempre ves en el mismo papel?"
 },
 {
  "id": "schachter",
  "tema": "psi-emocion",
  "titulo": "Adrenalina y contexto: Schachter y Singer",
  "quien": "Stanley Schachter y Jerome Singer, Universidad de Minnesota, 1962",
  "figura": null,
  "pregunta": "¿Basta la activación del cuerpo para sentir una emoción, o hace falta interpretarla?",
  "montaje": "Se dijo a unos estudiantes varones que se probaba el efecto de una vitamina sobre la vista. En realidad, a la mayoría se les inyectó adrenalina, que acelera el corazón y hace temblar las manos, y a otros un placebo. A unos se les informó de los efectos reales de la inyección; a otros no se les dijo nada o se les dieron efectos falsos. Después esperaban en una sala con un cómplice que se comportaba de forma eufórica (jugaba con aviones de papel) o cada vez más enfadada (protestaba por un cuestionario ofensivo).",
  "resultado": "Quienes sabían que la inyección les iba a activar apenas se contagiaron del cómplice. Quienes no lo sabían tendieron a sentirse y a comportarse como él: más alegres con el eufórico, más irritados con el enfadado.",
  "interpretacion": "Schachter y Singer propusieron la <strong>teoría de los dos factores</strong>: una emoción necesita activación del cuerpo y una etiqueta cognitiva que la explique. Si no tengo una explicación para mi activación, la busco en lo que me rodea. La misma activación puede vivirse como alegría o como ira.",
  "criticas": "Las diferencias que encontraron fueron pequeñas, y los intentos de repetir el experimento han dado resultados irregulares: la activación sin explicación suele vivirse más bien como algo desagradable, no como cualquier emoción. Hoy tampoco se aceptaría inyectar una sustancia engañando a los participantes. Aun así, la idea de que interpretamos nuestra activación, y a veces la atribuimos mal, se ha confirmado por otras vías, como el estudio del puente de Dutton y Aron.",
  "filosofia": [
   [
    "fil-t2",
    2,
    "El cuerpo y la mente: las emociones, el cuerpo que valora"
   ],
   [
    "hf-helenismo",
    2,
    "El estoicismo: la pasión como juicio"
   ]
  ],
  "pensar": "Si la misma activación puede ser alegría o enfado según cómo la interprete, ¿hasta qué punto elegimos nuestras emociones? Los estoicos dirían que mucho. ¿Y tú?"
 },
 {
  "id": "rotuladores",
  "tema": "psi-emocion",
  "titulo": "Premios que quitan las ganas",
  "quien": "Mark Lepper, David Greene y Richard Nisbett, Universidad de Stanford, 1973",
  "figura": null,
  "pregunta": "¿Qué le pasa a una actividad que nos gusta cuando nos premian por hacerla?",
  "montaje": "Se eligió a niños de preescolar a los que les gustaba mucho dibujar con rotuladores. A un grupo se le prometió un diploma con una cinta dorada si dibujaban; a otro se le dio el mismo diploma por sorpresa, al terminar; y un tercero no recibió nada. Una o dos semanas después, los investigadores observaron, sin ser vistos, cuánto tiempo dedicaba cada niño a dibujar en su tiempo libre.",
  "resultado": "Los niños a los que se había prometido el premio dibujaban aproximadamente la mitad de tiempo que los otros dos grupos, y sus dibujos se valoraron como de peor calidad. El premio por sorpresa no tuvo ese efecto.",
  "interpretacion": "Es el <strong>efecto de sobrejustificación</strong>: cuando hay una razón externa para hacer algo, dejamos de atribuirlo a que nos gusta («dibujo por el premio»), y al desaparecer el premio desaparece el motivo. La motivación extrínseca puede desplazar a la intrínseca. No ocurre con los premios inesperados ni con los elogios que informan de lo bien hecho.",
  "criticas": "El efecto se ha confirmado en muchos estudios, pero su tamaño y sus condiciones se discuten: aparece sobre todo cuando la tarea ya era interesante y el premio se anuncia y se percibe como un control. En tareas aburridas, los premios ayudan. La discusión entre los defensores del refuerzo y los de la motivación intrínseca sigue abierta.",
  "filosofia": [
   [
    "fil-t5",
    5,
    "La ética formal de Kant: obrar por deber o por inclinación"
   ],
   [
    "hf-etica",
    3,
    "Aristóteles: la actividad que se busca por sí misma"
   ]
  ],
  "pensar": "Aristóteles distinguía lo que se busca por sí mismo de lo que se busca por otra cosa. ¿Qué pasa con el estudio cuando solo importa la nota?"
 },
 {
  "id": "malvavisco",
  "tema": "psi-emocion",
  "titulo": "La prueba del malvavisco",
  "quien": "Walter Mischel, Universidad de Stanford, hacia 1970; réplica de Tyler Watts, Greg Duncan y Haonan Quan, 2018",
  "figura": null,
  "pregunta": "¿Predice la capacidad de esperar a los cuatro años cómo irá la vida después?",
  "montaje": "Un niño de unos cuatro años se sentaba ante una mesa con un dulce (un malvavisco, una galleta). El investigador le explicaba que tenía que salir un rato: si esperaba a que volviera sin comérselo, tendría dos; si no quería esperar, podía tocar una campanilla y comerse uno. El adulto tardaba unos quince minutos en volver.",
  "resultado": "Unos niños esperaban y otros no; los que esperaban solían distraerse, taparse los ojos o cantar. En los seguimientos de los años ochenta y noventa, los que habían esperado más tenían de adolescentes mejores resultados escolares y mejor manejo de la frustración. En 2018, una réplica con unos novecientos niños, de familias más variadas, encontró una relación mucho más débil, que casi desaparecía al tener en cuenta el nivel económico y educativo de la familia.",
  "interpretacion": "Mischel lo interpretó como una medida temprana del autocontrol, y subrayó que es una habilidad que se aprende: los niños que esperan usan estrategias (no mirar, pensar en otra cosa). La réplica de 2018 sugiere otra lectura: esperar depende de la confianza en que la promesa se cumplirá, y esa confianza depende del entorno en que uno ha crecido.",
  "criticas": "La muestra original era pequeña y de hijos de profesores y estudiantes de una universidad. Otro estudio (Celeste Kidd y sus colegas, 2013) mostró que los niños esperan mucho menos si el adulto acaba de incumplir una promesa. El experimento se popularizó como prueba de que la «fuerza de voluntad» decide el éxito, una conclusión que los datos no sostienen.",
  "filosofia": [
   [
    "fil-t2",
    2,
    "El cuerpo y la mente: desear y querer"
   ],
   [
    "fil-t5",
    4,
    "Las grandes éticas materiales: la akrasía"
   ],
   [
    "fil-helenismo",
    1,
    "Epicuro: el cálculo de los placeres"
   ]
  ],
  "pensar": "Si esperar depende de haber aprendido que las promesas se cumplen, ¿a quién atribuimos el autocontrol: a la persona o a su entorno?"
 },
 {
  "id": "forer",
  "tema": "psi-personalidad",
  "titulo": "El efecto Forer",
  "quien": "Bertram Forer, 1949",
  "figura": null,
  "prueba": "forer",
  "pregunta": "¿Por qué nos reconocemos en los horóscopos y en muchos test de personalidad?",
  "montaje": "Forer pasó a sus 39 estudiantes de psicología un test de personalidad y, una semana después, entregó a cada uno un «informe individual» con su resultado. Les pidió que valoraran de 0 a 5 hasta qué punto los describía. En realidad, todos habían recibido el mismo texto: trece frases que Forer había sacado, en su mayor parte, de un libro de horóscopos comprado en un quiosco.",
  "resultado": "La valoración media fue de 4,3 sobre 5. Casi todos consideraron que el informe los describía muy bien. Solo al pedir que levantaran la mano quienes tenían una frase concreta, descubrieron que todos tenían la misma hoja.",
  "interpretacion": "Las frases eran vagas («a veces…», «tiendes a…»), en su mayoría halagadoras y verdaderas para casi cualquiera («tienes una gran necesidad de que los demás te aprecien»). Además, cada estudiante creía que el informe se había hecho para él, y recordaba los ejemplos de su vida que encajaban. Paul Meehl lo llamó después <strong>efecto Barnum</strong>, por el empresario de circo que decía tener «algo para cada cual».",
  "criticas": "El efecto se ha repetido muchas veces con la misma lista de frases, y la media sigue rondando el 4 sobre 5. Es mayor cuando la persona cree que el informe es solo para ella, cuando confía en quien lo da y cuando las frases son positivas. No demuestra que todos los test sean falsos, sino que sentirse bien descrito no prueba que un test sea válido.",
  "filosofia": [
   [
    "fil-t4",
    12,
    "Las falacias y los sesgos"
   ],
   [
    "fil-t3",
    6,
    "El saber científico: ciencia y pseudociencia"
   ]
  ],
  "pensar": "¿Qué tendría que tener una descripción de ti para que no valiera para casi todos tus compañeros? ¿Cumple eso tu horóscopo?"
 },
 {
  "id": "harlow",
  "tema": "psi-personalidad",
  "titulo": "Las madres de alambre y de felpa",
  "quien": "Harry Harlow, Universidad de Wisconsin, 1958",
  "figura": null,
  "pregunta": "¿Nace el vínculo con la madre del alimento o de otra cosa?",
  "montaje": "Harlow separó de sus madres a crías de macaco rhesus recién nacidas y las crio con dos «madres» artificiales. Una era un cilindro de alambre; la otra, un cilindro igual forrado de felpa. Para la mitad de las crías, el biberón estaba en la madre de alambre; para la otra mitad, en la de felpa. Se midió cuánto tiempo pasaban con cada una y a cuál acudían cuando se las asustaba con un juguete ruidoso.",
  "resultado": "Todas las crías, también las que comían en la madre de alambre, pasaban la mayor parte del día abrazadas a la de felpa: entre quince y dieciocho horas, frente a una o dos con la de alambre. Cuando se asustaban, corrían a la de felpa, y desde ella se atrevían después a explorar.",
  "interpretacion": "El vínculo no depende de quién da de comer, como sostenían los conductistas y parte del psicoanálisis, sino del <strong>contacto reconfortante</strong>. La madre funciona como una <strong>base segura</strong>. Los estudios de Harlow dieron un apoyo decisivo a la teoría del apego de John Bowlby y cambiaron la manera de cuidar a los niños en hospitales y orfanatos.",
  "criticas": "Las crías criadas solo con madres artificiales tuvieron de adultas graves problemas de conducta y de relación, y experimentos posteriores de Harlow sobre aislamiento total causaron un sufrimiento extremo a los animales. Son uno de los casos que impulsaron la regulación ética de la experimentación con animales. También hay que ser prudentes al trasladar a los humanos lo observado en monos.",
  "filosofia": [
   [
    "fil-t2",
    4,
    "¿Naturaleza o cultura?: nacemos inacabados"
   ],
   [
    "fil-t5",
    11,
    "Ética del cuidado y ética aplicada"
   ]
  ],
  "pensar": "El experimento enseñó algo valioso sobre el cuidado a costa del sufrimiento de los animales. ¿Lo justifica? ¿Con qué criterio lo decidirías?"
 },
 {
  "id": "rosenhan",
  "tema": "psi-personalidad",
  "titulo": "Estar cuerdo en lugares de locos",
  "quien": "David Rosenhan, 1973 (revista Science); revisión crítica de Susannah Cahalan, 2019",
  "figura": null,
  "cifras": [
   [
    "8",
    "personas sanas ingresadas en hospitales psiquiátricos"
   ],
   [
    "19 días",
    "de media hasta recibir el alta (entre 7 y 52)"
   ],
   [
    "0",
    "descubiertas por el personal; sí por otros pacientes"
   ]
  ],
  "pregunta": "¿Distingue un hospital psiquiátrico a una persona sana de una enferma?",
  "montaje": "Según el artículo, ocho personas sin trastornos, entre ellas el propio Rosenhan, se presentaron en doce hospitales de Estados Unidos diciendo que oían voces que decían «vacío», «hueco» y «golpe». Era el único síntoma que fingían. Una vez ingresadas, dejaban de fingir, se comportaban con normalidad y decían que ya no oían nada.",
  "resultado": "Todas fueron ingresadas, casi todas con diagnóstico de esquizofrenia. Tardaron entre siete y cincuenta y dos días en recibir el alta, con el diagnóstico de «esquizofrenia en remisión». El personal interpretaba como síntomas conductas normales, como tomar notas. Varios pacientes, en cambio, sospecharon que no estaban enfermas.",
  "interpretacion": "Rosenhan concluyó que el diagnóstico dependía más del contexto que de la persona: una vez puesta la etiqueta, todo se leía a través de ella. El estudio contribuyó a que los manuales de diagnóstico se hicieran más precisos, con criterios explícitos, a partir del DSM-III (1980).",
  "criticas": "Ya en su día se le objetó que decir que se oyen voces es un síntoma serio, y que ingresar a quien lo cuenta no es un error. En 2019, la periodista Susannah Cahalan, tras revisar los archivos de Rosenhan, encontró incoherencias entre el artículo y las historias clínicas y no logró identificar a la mayoría de los supuestos participantes. Hoy el estudio se cita con mucha cautela.",
  "filosofia": [
   [
    "hf-posmodernidad",
    5,
    "Foucault: saber, poder y la categoría de lo «normal»"
   ],
   [
    "fil-t3",
    6,
    "El saber científico"
   ]
  ],
  "pensar": "Un estudio que denunciaba la poca fiabilidad de los diagnósticos resulta ser él mismo poco fiable. ¿Invalida eso su conclusión, o solo la deja sin probar?"
 },
 {
  "id": "asch",
  "tema": "psi-social",
  "titulo": "Las líneas de Asch",
  "quien": "Solomon Asch, años cincuenta (1951, 1955, 1956)",
  "figura": "asch",
  "cifras": [
   [
    "3 de cada 4",
    "se conformaron al menos una vez con una respuesta obviamente falsa"
   ],
   [
    "1 de cada 3",
    "respuestas, en los ensayos con presión, siguió al grupo equivocado"
   ],
   [
    "1 aliado",
    "bastaba para que la conformidad se desplomara"
   ]
  ],
  "pregunta": "¿Cambiamos lo que decimos, aunque sea evidente que es falso, para coincidir con el grupo?",
  "montaje": "Un participante se sentaba con un grupo de siete a nueve personas que en realidad eran cómplices del investigador. Se les mostraba una línea modelo y otras tres, y había que decir en voz alta cuál de las tres medía lo mismo que la modelo. La respuesta era obvia. En la mayoría de los ensayos con presión, todos los cómplices daban, uno tras otro, la misma respuesta equivocada antes que el participante.",
  "resultado": "En los ensayos con presión, alrededor de un tercio de las respuestas de los participantes siguieron al grupo equivocado. Unas tres cuartas partes se conformaron al menos una vez; una cuarta parte no se conformó nunca. Cuando un solo cómplice daba la respuesta correcta, la conformidad se desplomaba. Cuando el participante respondía por escrito, sin que el grupo lo oyera, también bajaba mucho.",
  "interpretacion": "Es sobre todo influencia normativa: en entrevistas posteriores, muchos de los que se conformaron dijeron que sabían que el grupo se equivocaba, pero no querían destacar. Algunos llegaron a dudar de su vista (influencia informativa).",
  "criticas": "Los participantes eran estudiantes universitarios varones de Estados Unidos en los años cincuenta. Las réplicas dan niveles de conformidad distintos: un metaanálisis de Rod Bond y Peter Smith (1996) encontró que en Estados Unidos la conformidad bajó con los años y que es más alta en culturas más colectivistas. También se ha señalado que dos tercios de las respuestas fueron independientes: el experimento muestra tanto la presión como la resistencia a ella.",
  "filosofia": [
   [
    "hf-ilustracion",
    2,
    "«Sapere aude»: atrévete a pensar por ti mismo"
   ],
   [
    "fil-t6",
    1,
    "El ser humano, un animal social y político"
   ]
  ],
  "pensar": "Un solo aliado bastaba para romper la presión. ¿Qué te dice eso sobre lo que vale decir en voz alta lo que ves?"
 },
 {
  "id": "milgram",
  "tema": "psi-social",
  "titulo": "La obediencia: Milgram",
  "quien": "Stanley Milgram, Universidad de Yale, 1961-1962 (publicado en 1963 y en Obediencia a la autoridad, 1974)",
  "figura": null,
  "cifras": [
   [
    "65 %",
    "llegó a los 450 voltios (26 de 40) en la versión publicada en 1963"
   ],
   [
    "≈ 30 %",
    "si tenía que poner él mismo la mano del alumno sobre la placa"
   ],
   [
    "≈ 10 %",
    "si otros dos «maestros» se negaban a seguir"
   ]
  ],
  "pregunta": "¿Hasta dónde obedece una persona corriente a una autoridad que le ordena hacer daño a otra?",
  "montaje": "Se decía a los participantes que el estudio trataba del castigo y el aprendizaje. El participante hacía de «maestro»; un cómplice, de «alumno», atado en otra sala. Por cada error, el maestro debía darle una descarga eléctrica, subiendo de 15 en 15 voltios hasta 450. Las descargas eran falsas, pero el maestro no lo sabía y oía protestas y gritos. Si dudaba, el investigador le decía frases fijas como «El experimento requiere que continúe».",
  "resultado": "En la versión publicada en 1963, 26 de 40 participantes (el 65 %) llegaron hasta los 450 voltios. Muchos mostraban una gran tensión. Con el alumno en la misma sala la obediencia bajaba; con el investigador dando órdenes por teléfono, más aún; y cuando otros dos «maestros» se negaban, solo alrededor del 10 % llegaba al final.",
  "interpretacion": "Milgram habló de un estado agéntico: quien obedece deja de verse como autor de sus actos. Haslam y Reicher proponen otra lectura: los participantes no obedecían a ciegas, sino que se identificaban con el proyecto científico del investigador, y dejaban de hacerlo cuando la orden era más tajante.",
  "criticas": "Diana Baumrind (1964) criticó el sufrimiento y el engaño. Gina Perry revisó los archivos (2012) y señaló que los investigadores se salían a veces del guion y que no todos los participantes creían que las descargas fueran reales. Jerry Burger (2009) repitió el experimento con cambios éticos, parando a los 150 voltios: alrededor del 70 % estaba dispuesto a seguir.",
  "filosofia": [
   [
    "hf-capitalismo",
    8,
    "Hannah Arendt: la banalidad del mal"
   ],
   [
    "fil-t5",
    4,
    "Las grandes éticas materiales: ¿existe el carácter estable? (Milgram, Harman, Doris)"
   ],
   [
    "fil-t6",
    14,
    "Los totalitarismos del siglo XX"
   ]
  ],
  "debate": {
   "pregunta": "¿Es lícito engañar a los participantes de un experimento?",
   "favor": [
    "Hay conductas que no se pueden estudiar si la persona sabe lo que se mide: si sabes que es un test de obediencia, no obedeces igual.",
    "El conocimiento obtenido (cómo se produce la obediencia a órdenes injustas) puede proteger a mucha gente en el futuro.",
    "Si al final se explica todo y se cuida a la persona, el daño puede ser pequeño y pasajero."
   ],
   "contra": [
    "Sin información verdadera no hay consentimiento de verdad: la persona acepta algo distinto de lo que vive.",
    "Algunos participantes de Milgram sufrieron una tensión muy fuerte; el daño no siempre se ve ni se repara con una explicación.",
    "Usar a una persona solo como medio para conocer choca con la idea kantiana de tratarla siempre también como fin."
   ],
   "pensar": "¿Hay alguna condición que haga aceptable el engaño? Intenta formularla como una regla general y busca un caso que la ponga en apuros."
  }
 }
];

/* ---------- vista ---------- */
let experimentoActual = null;
function expEsc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]); }
/* títulos de los apartados enlazados, leídos de la propia teoría (sin el número del apartado) */
/* (05-12) En la web de Psicología del alumnado, los temas de Filosofía e HF no están: tools/build_psicologia.js deja en
   window.PSI_EXTERNOS el título, el apartado y la dirección de cada destino en su web publicada. */
function expApartado(k, n){
  const T = typeof THEORY !== "undefined" ? THEORY[k] : null;
  if (!T) return (typeof window !== "undefined" && window.PSI_EXTERNOS && window.PSI_EXTERNOS[k + "/" + n]) || null;
  const d = document.createElement("div"); d.innerHTML = T.html || "";
  const h = [...d.children].filter(x => x.tagName === "H2")[n - 1];
  return { tema: String(T.title).replace(/^Exploración\s*-\s*/, ""), sec: h ? h.textContent.replace(/^\s*\d+\.\s*/, "").trim() : null };
}
function expFuera(a){ return a.url ? ' <span role="img" aria-label="se abre en otra web">↗</span>' : ""; }
function expHref(a, k, n){ return a.url ? 'href="' + expEsc(a.url) + '" target="_blank" rel="noopener"' : 'href="#teoria/' + k + "/" + n + '"'; }
const EXP_MATERIA = { fil: "Filosofía 1.º", hf: "Historia de la Filosofía", ipc: "Pensamiento crítico", psi: "Psicología" };
function expFigura(tipo){
  if (tipo === "mullerlyer") return '<figure class="exp-fig"><svg viewBox="0 0 420 170" role="img" aria-label="Dos segmentos de la misma longitud: el de arriba acaba en puntas de flecha que miran hacia fuera y el de abajo en puntas que miran hacia dentro; el de abajo parece más largo">' +
    '<g stroke="currentColor" stroke-width="4" fill="none" stroke-linecap="round">' +
    '<line x1="110" y1="50" x2="310" y2="50"/><polyline points="135,28 110,50 135,72"/><polyline points="285,28 310,50 285,72"/>' +
    '<line x1="110" y1="125" x2="310" y2="125"/><polyline points="85,103 110,125 85,147"/><polyline points="335,103 310,125 335,147"/></g></svg>' +
    '<figcaption>Las dos líneas horizontales miden lo mismo. Mídelas en la pantalla si no te lo crees.</figcaption></figure>';
  if (tipo === "asch") return '<figure class="exp-fig"><svg viewBox="0 0 440 230" role="img" aria-label="Tarjeta de Asch: a la izquierda la línea modelo; a la derecha tres líneas, A, B y C; la B mide lo mismo que la modelo">' +
    '<g stroke="currentColor" stroke-width="7" stroke-linecap="round"><line x1="70" y1="40" x2="70" y2="180"/>' +
    '<line x1="230" y1="75" x2="230" y2="180"/><line x1="310" y1="40" x2="310" y2="180"/><line x1="390" y1="20" x2="390" y2="180"/></g>' +
    '<g fill="currentColor" font-size="22" font-weight="700" text-anchor="middle"><text x="70" y="215">modelo</text><text x="230" y="215">A</text><text x="310" y="215">B</text><text x="390" y="215">C</text></g></svg>' +
    '<figcaption>La respuesta es la B. Imagina que las siete personas que hablan antes que tú dicen «la A».</figcaption></figure>';
  if (tipo === "olvido") return '<figure class="exp-fig"><svg viewBox="0 0 440 230" role="img" aria-label="Curva del olvido: lo retenido cae muy deprisa en las primeras horas y después se estabiliza">' +
    '<g stroke="currentColor" stroke-width="2" fill="none"><line x1="50" y1="20" x2="50" y2="190"/><line x1="50" y1="190" x2="420" y2="190"/></g>' +
    '<path d="M50,20 C62,110 80,120 110,128 S200,150 260,155 S360,160 415,162" fill="none" stroke="var(--psi,currentColor)" stroke-width="4"/>' +
    '<g fill="currentColor" font-size="15"><text x="44" y="26" text-anchor="end">100 %</text><text x="44" y="194" text-anchor="end">0</text>' +
    '<text x="50" y="212" text-anchor="middle">aprendido</text><text x="140" y="212" text-anchor="middle">1 día</text><text x="400" y="212" text-anchor="middle">1 mes</text></g></svg>' +
    '<figcaption>Forma aproximada de la curva de Ebbinghaus (dibujo esquemático, no a escala exacta).</figcaption></figure>';
  return "";
}
function loadExperimento(id){
  const host = document.getElementById("experimentosbody"); if (!host) return;
  const e = EXPERIMENTOS.find(x => x.id === id) || EXPERIMENTOS[0];
  experimentoActual = e.id;
  const T = typeof THEORY !== "undefined" ? THEORY : {};
  /* más de seis fichas: plegadas en una línea con la elegida y el total (regla 4.7 de docs/35), agrupadas por tema */
  const porTema = {}; EXPERIMENTOS.forEach(x => (porTema[x.tema] = porTema[x.tema] || []).push(x));
  const chips = '<details class="exp-lista"><summary><b>' + expEsc(e.titulo) + '</b> · ' + EXPERIMENTOS.length + ' experimentos</summary>' +
    Object.keys(porTema).map(tk => '<div class="exp-grupo"><span class="flabel">' + expEsc(T[tk] ? T[tk].title.split(":")[0] : tk) + '</span><div class="chips exp-chips">' +
      porTema[tk].map(x => '<button class="chip" type="button" data-exp="' + x.id + '" aria-pressed="' + (x.id === e.id) + '">' + expEsc(x.titulo) + '</button>').join("") + '</div></div>').join("") + '</details>';
  const tema = T[e.tema] ? '<p class="exp-tema">Tema: <a href="#teoria/' + e.tema + '">' + expEsc(T[e.tema].title) + '</a></p>' : "";
  const enl = (e.filosofia || []).map(([k, n, lab]) => {
    const a = expApartado(k, n); if (!a) return "";
    const mat = EXP_MATERIA[a.subject || (T[k] || {}).subject] || "";
    return '<li><a ' + expHref(a, k, n) + '>' + expEsc(mat + " · " + a.tema + (a.sec ? " — " + a.sec : "")) + expFuera(a) + '</a></li>';
  }).join("");
  const bloque = (t, h) => h ? '<h3>' + t + '</h3><p>' + h + '</p>' : "";
  const cifras = e.cifras ? '<div class="exp-cifras">' + e.cifras.map(([n, t]) => '<div><b>' + expEsc(n) + '</b><span>' + expEsc(t) + '</span></div>').join("") + '</div>' : "";
  const deb = e.debate ? '<h3>Para debatir: ' + expEsc(e.debate.pregunta) + '</h3><div class="exp-debate"><div><h4>Razones a favor</h4><ul>' + e.debate.favor.map(x => '<li>' + expEsc(x) + '</li>').join("") +
    '</ul></div><div><h4>Razones en contra</h4><ul>' + e.debate.contra.map(x => '<li>' + expEsc(x) + '</li>').join("") + '</ul></div></div><p><strong>Para pensar:</strong> ' + expEsc(e.debate.pensar) + '</p>' : "";
  host.innerHTML = chips + '<article class="exp-ficha"><h2 class="exp-h">' + expEsc(e.titulo) + '</h2><p class="exp-quien">' + expEsc(e.quien) + '</p>' + tema +
    '<p class="exp-preg"><strong>La pregunta.</strong> ' + expEsc(e.pregunta) + '</p>' + expFigura(e.figura) +
    bloque("Cómo se hizo", e.montaje) + bloque("Qué salió", expEsc(e.resultado)) + cifras + bloque("Cómo se interpretó", expEsc(e.interpretacion)) + bloque("Críticas y réplicas", expEsc(e.criticas)) +
    (e.prueba ? '<h3>Pruébalo tú</h3><div id="exp-prueba"></div>' : "") +
    (e.pensar ? '<p><strong>Para pensar:</strong> ' + expEsc(e.pensar) + '</p>' : "") + deb +
    (enl ? '<h3>En Filosofía</h3><ul class="exp-puentes">' + enl + '</ul>' : "") + '</article>';
  host.querySelectorAll("[data-exp]").forEach(b => b.addEventListener("click", () => { loadExperimento(b.dataset.exp); try { history.replaceState(null, "", "#experimentos/" + b.dataset.exp); } catch (_){} }));
  const caja = document.getElementById("exp-prueba");
  if (e.prueba === "stroop") expStroop(caja);
  else if (e.prueba === "span") expSpan(caja);
  else if (e.prueba === "drm") expDrm(caja);
  else if (e.prueba === "wason") expWason(caja);
  else if (e.prueba === "linda") expLinda(caja);
  else if (e.prueba === "forer") expForer(caja);
  else if (e.prueba === "reaccion") expReaccion(caja);
}

/* ---------- Pruébalo tú: Stroop. No guarda ni envía nada; los tiempos se quedan en la pantalla. ---------- */
function expStroop(box){
  if (!box) return;
  const COL = [["ROJO", "#c62828"], ["AZUL", "#1565c0"], ["VERDE", "#2e7d32"], ["AMARILLO", "#b58900"]];
  const N = 12;
  let fase = null, i = 0, t0 = 0, errores = 0, lista = [], tiempos = {};
  const genera = congruente => Array.from({ length: N }, () => {
    const c = Math.floor(Math.random() * 4); let p = c;
    if (!congruente) while (p === c) p = Math.floor(Math.random() * 4);
    return { palabra: COL[p][0], tinta: c };
  });
  const botones = COL.map((c, j) => '<button type="button" class="fbtn exp-sb" data-c="' + j + '">' + c[0].charAt(0) + c[0].slice(1).toLowerCase() + '</button>').join("");
  const inicio = () => {
    box.innerHTML = '<p>Pulsa el botón del <strong>color de la tinta</strong>, no el de la palabra. Primero una ronda en la que coinciden y después otra en la que no. Ve tan rápido como puedas sin equivocarte. Nada de esto se guarda.</p>' +
      '<button type="button" class="fbtn" data-ini="c">Empezar: ronda 1</button>';
    box.querySelector("[data-ini]").addEventListener("click", () => ronda("c"));
  };
  const ronda = f => {
    fase = f; i = 0; errores = 0; lista = genera(f === "c");
    box.innerHTML = '<p class="exp-sinfo">' + (f === "c" ? "Ronda 1: la palabra y la tinta coinciden" : "Ronda 2: la palabra y la tinta no coinciden") + ' · <span class="exp-sn"></span></p>' +
      '<p class="exp-sw" aria-live="polite"></p><div class="exp-sbtns">' + botones + '</div>';
    box.querySelectorAll(".exp-sb").forEach(b => b.addEventListener("click", () => resp(+b.dataset.c)));
    t0 = performance.now(); pinta();
  };
  const pinta = () => {
    const it = lista[i], w = box.querySelector(".exp-sw");
    w.textContent = it.palabra; w.style.color = COL[it.tinta][1];
    box.querySelector(".exp-sn").textContent = (i + 1) + " de " + N;
  };
  const resp = c => {
    if (c !== lista[i].tinta) errores++;
    i++;
    if (i < N) return pinta();
    tiempos[fase] = { s: (performance.now() - t0) / 1000, e: errores };
    if (fase === "c"){
      box.innerHTML = '<p>Ronda 1 terminada: ' + tiempos.c.s.toFixed(1) + ' s y ' + tiempos.c.e + ' errores.</p><button type="button" class="fbtn" data-ini="i">Ronda 2</button>';
      box.querySelector("[data-ini]").addEventListener("click", () => ronda("i"));
    } else {
      const d = tiempos.i.s - tiempos.c.s;
      box.innerHTML = '<table><thead><tr><th>Ronda</th><th>Tiempo</th><th>Errores</th></tr></thead><tbody>' +
        '<tr><td>Coinciden</td><td>' + tiempos.c.s.toFixed(1) + ' s</td><td>' + tiempos.c.e + '</td></tr>' +
        '<tr><td>No coinciden</td><td>' + tiempos.i.s.toFixed(1) + ' s</td><td>' + tiempos.i.e + '</td></tr></tbody></table>' +
        '<p>' + (d > 0 ? "En la segunda ronda has tardado " + d.toFixed(1) + " s más. Es el efecto Stroop: la palabra se lee sola y estorba." : "Esta vez no has tardado más en la segunda ronda. Pasa a veces con pocos ensayos o con práctica; en grupos grandes, el efecto aparece casi siempre.") + '</p>' +
        '<button type="button" class="fbtn" data-ini="c">Repetir</button>';
      box.querySelector("[data-ini]").addEventListener("click", () => { tiempos = {}; ronda("c"); });
    }
  };
  inicio();
}

/* ---------- Pruébalo tú: amplitud de dígitos. No guarda ni envía nada. ---------- */
function expSpan(box){
  if (!box) return;
  let n = 4, fallos = 0, mejor = 0, serie = "";
  const inicio = () => {
    box.innerHTML = '<p>Verás una serie de cifras, de una en una. Cuando acabe, escríbelas en el mismo orden. Cada acierto alarga la serie; con dos fallos seguidos de la misma longitud, se acaba. Nada de esto se guarda.</p><button type="button" class="fbtn" data-ini>Empezar</button>';
    box.querySelector("[data-ini]").addEventListener("click", ronda);
  };
  const ronda = () => {
    serie = Array.from({ length: n }, () => Math.floor(Math.random() * 10)).join("");
    box.innerHTML = '<p class="exp-sinfo">Serie de ' + n + ' cifras</p><p class="exp-sw" aria-live="polite"></p>';
    const w = box.querySelector(".exp-sw"); let i = 0;
    const paso = () => {
      if (i < serie.length){ w.textContent = serie[i]; i++; setTimeout(() => { w.textContent = ""; setTimeout(paso, 250); }, 750); }
      else pide();
    };
    setTimeout(paso, 400);
  };
  const pide = () => {
    box.innerHTML = '<p><label>Escribe las ' + n + ' cifras en orden: <input type="text" inputmode="numeric" autocomplete="off" class="exp-in" maxlength="20"></label> <button type="button" class="fbtn" data-ok>Comprobar</button></p>';
    const inp = box.querySelector(".exp-in"); inp.focus();
    const ok = () => {
      const r = inp.value.replace(/\D/g, "");
      if (r === serie){ mejor = n; n++; fallos = 0; box.innerHTML = '<p>¡Bien! Pasas a ' + n + ' cifras.</p><button type="button" class="fbtn" data-sig>Siguiente</button>'; box.querySelector("[data-sig]").addEventListener("click", ronda); }
      else if (++fallos < 2){ box.innerHTML = '<p>Era ' + serie + '. Otra oportunidad con ' + n + ' cifras.</p><button type="button" class="fbtn" data-sig>Siguiente</button>'; box.querySelector("[data-sig]").addEventListener("click", ronda); }
      else fin();
    };
    box.querySelector("[data-ok]").addEventListener("click", ok);
    inp.addEventListener("keydown", ev => { if (ev.key === "Enter") ok(); });
  };
  const fin = () => {
    box.innerHTML = '<p>Tu amplitud de dígitos en esta prueba: <strong>' + (mejor || "menos de 4") + '</strong> cifras. Lo habitual en adultos está entre cinco y nueve. Prueba otra vez agrupando las cifras de tres en tres mientras las ves: es el <em>chunking</em>.</p><button type="button" class="fbtn" data-ini>Repetir</button>';
    box.querySelector("[data-ini]").addEventListener("click", () => { n = 4; fallos = 0; mejor = 0; ronda(); });
  };
  inicio();
}

/* ---------- Pruébalo tú: falsos recuerdos (listas de Deese, Roediger y McDermott). No guarda ni envía nada. ---------- */
function expDrm(box){
  if (!box) return;
  const LISTA = ["cama", "descanso", "despierto", "cansado", "almohada", "bostezo", "siesta", "roncar", "noche", "manta", "pijama", "dormitar"];
  const PRUEBA = [["almohada", true], ["mesa", false], ["siesta", true], ["sueño", false, true], ["noche", true], ["ventana", false], ["bostezo", true], ["descanso", true]];
  let i = 0, resp = [];
  const inicio = () => {
    box.innerHTML = '<p>Verás doce palabras, una cada segundo. Intenta recordarlas. Después tendrás que decir si unas cuantas estaban o no en la lista. Nada de esto se guarda.</p><button type="button" class="fbtn" data-ini>Empezar</button>';
    box.querySelector("[data-ini]").addEventListener("click", lista);
  };
  const lista = () => {
    box.innerHTML = '<p class="exp-sw" aria-live="polite"></p>'; const w = box.querySelector(".exp-sw"); let k = 0;
    const paso = () => { if (k < LISTA.length){ w.textContent = LISTA[k++]; setTimeout(paso, 1000); } else espera(); };
    paso();
  };
  const espera = () => {
    let t = 10;
    box.innerHTML = '<p>Ahora, antes de responder, cuenta hacia atrás de tres en tres desde 100, en voz baja. <span class="exp-sn"></span></p>';
    const sn = box.querySelector(".exp-sn");
    const tic = () => { if (t > 0){ sn.textContent = "Quedan " + t + " s."; t--; setTimeout(tic, 1000); } else { i = 0; resp = []; pregunta(); } };
    tic();
  };
  const pregunta = () => {
    if (i >= PRUEBA.length) return fin();
    box.innerHTML = '<p class="exp-sinfo">' + (i + 1) + ' de ' + PRUEBA.length + ' · ¿Estaba esta palabra en la lista?</p><p class="exp-sw">' + PRUEBA[i][0] + '</p>' +
      '<div class="exp-sbtns"><button type="button" class="fbtn" data-r="1">Sí, estaba</button><button type="button" class="fbtn" data-r="0">No estaba</button></div>';
    box.querySelectorAll("[data-r]").forEach(b => b.addEventListener("click", () => { resp.push(b.dataset.r === "1"); i++; pregunta(); }));
  };
  const fin = () => {
    const ci = PRUEBA.findIndex(x => x[2]), dijoCritica = resp[ci];
    const aciertos = PRUEBA.filter((x, j) => !x[2] && resp[j] === x[1]).length;
    box.innerHTML = '<p>Has acertado ' + aciertos + ' de ' + (PRUEBA.length - 1) + ' palabras normales.</p>' +
      '<p><strong>La palabra «sueño» no estaba en la lista.</strong> ' + (dijoCritica ? "Has dicho que sí: es un falso recuerdo, el mismo que tiene mucha gente en este experimento. Todas las palabras de la lista tenían que ver con dormir, y tu memoria guardó el significado general y rellenó el hueco." : "Has dicho que no: bien visto. Mucha gente, en cambio, la «recuerda», porque todas las palabras de la lista tenían que ver con dormir y la memoria guarda el significado general.") + '</p>' +
      '<p>La lista completa era: ' + LISTA.join(", ") + '.</p><button type="button" class="fbtn" data-ini>Repetir</button>';
    box.querySelector("[data-ini]").addEventListener("click", lista);
  };
  inicio();
}

/* ---------- Pruébalo tú: tarea de Wason, abstracta y familiar. No guarda ni envía nada. ---------- */
function expWason(box){
  if (!box) return;
  const V = [
    { regla:"Si una tarjeta tiene una vocal por un lado, tiene un número par por el otro.", cartas:["E", "K", "4", "7"], ok:["E", "7"],
      exp:"Hay que girar la E (si detrás hay un impar, la regla es falsa) y el 7 (si detrás hay una vocal, también). La K no importa, y el 4 tampoco: la regla no dice nada de lo que hay detrás de un par." },
    { regla:"Si alguien bebe cerveza, tiene más de dieciocho años. (Cada tarjeta es una persona: por un lado lo que bebe y por el otro su edad.)", cartas:["cerveza", "refresco", "25 años", "16 años"], ok:["cerveza", "16 años"],
      exp:"Hay que mirar la edad de quien bebe cerveza y lo que bebe quien tiene 16 años. Es la misma estructura lógica que la de las letras y los números, y casi todo el mundo la acierta." }];
  let v = 0, sel = new Set();
  const pinta = () => {
    const q = V[v];
    box.innerHTML = '<p class="exp-sinfo">' + (v === 0 ? "Versión abstracta" : "Versión con normas") + '</p><p><strong>Regla:</strong> ' + q.regla + '</p><p>Marca las tarjetas que hay que girar, y solo esas, para saber si la regla es falsa.</p>' +
      '<div class="exp-sbtns">' + q.cartas.map(c => '<button type="button" class="fbtn exp-carta" aria-pressed="' + sel.has(c) + '" data-c="' + c + '">' + c + '</button>').join("") + '</div>' +
      '<p><button type="button" class="fbtn" data-ok>Comprobar</button></p>';
    box.querySelectorAll("[data-c]").forEach(b => b.addEventListener("click", () => { sel.has(b.dataset.c) ? sel.delete(b.dataset.c) : sel.add(b.dataset.c); pinta(); }));
    box.querySelector("[data-ok]").addEventListener("click", () => {
      const bien = sel.size === q.ok.length && q.ok.every(c => sel.has(c));
      box.innerHTML = '<p><strong>' + (bien ? "¡Correcto!" : "No es eso.") + '</strong> Marcaste: ' + ([...sel].join(", ") || "ninguna") + '.</p><p>' + q.exp + '</p>' +
        (v === 0 ? '<button type="button" class="fbtn" data-sig>Probar la versión con normas</button>' : '<button type="button" class="fbtn" data-sig>Repetir</button>');
      box.querySelector("[data-sig]").addEventListener("click", () => { v = v === 0 ? 1 : 0; sel = new Set(); pinta(); });
    });
  };
  pinta();
}

/* ---------- Pruébalo tú: el problema de Linda. No guarda ni envía nada. ---------- */
function expLinda(box){
  if (!box) return;
  box.innerHTML = '<p>Linda tiene 31 años, es soltera, franca y muy brillante. Estudió filosofía. Como estudiante, le preocupaban mucho la discriminación y la justicia social, y participó en manifestaciones antinucleares.</p><p><strong>¿Qué es más probable?</strong></p>' +
    '<div class="exp-sbtns"><button type="button" class="fbtn" data-r="a">Linda es cajera de banco</button><button type="button" class="fbtn" data-r="b">Linda es cajera de banco y activista feminista</button></div>';
  box.querySelectorAll("[data-r]").forEach(b => b.addEventListener("click", () => {
    box.innerHTML = (b.dataset.r === "b" ? '<p><strong>Has elegido lo mismo que la mayoría, pero es un error.</strong>' : '<p><strong>Correcto.</strong>') +
      ' Todas las cajeras de banco y activistas feministas son cajeras de banco, así que la segunda opción no puede ser más probable que la primera. Es la falacia de la conjunción: la descripción se parece a la de una activista, y el parecido tapa la lógica.</p>' +
      '<p>Piensa en frecuencias: de cada 100 personas como Linda, ¿cuántas son cajeras? ¿Y cuántas son cajeras y además feministas? Las segundas están siempre dentro de las primeras.</p><button type="button" class="fbtn" data-ini>Repetir</button>';
    box.querySelector("[data-ini]").addEventListener("click", () => expLinda(box));
  }));
}

/* ---------- Pruébalo tú: efecto Forer. No guarda ni envía nada; el «informe» es igual para todos, y se dice al final. ---------- */
function expForer(box){
  if (!box) return;
  const P = [["¿Qué prefieres para descansar?", ["Estar con gente", "Estar a solas", "Depende del día"]], ["Ante un problema, ¿qué haces primero?", ["Lo pienso despacio", "Pruebo algo enseguida", "Lo comento con alguien"]], ["¿Qué te molesta más?", ["Que me metan prisa", "Que me controlen", "Que no cuenten conmigo"]]];
  const INFORME = ["Necesitas que los demás te aprecien y te admiren, y sin embargo tiendes a ser crítico contigo mismo.", "Tienes una capacidad considerable que todavía no has aprovechado del todo.", "Por fuera pareces disciplinado y seguro, pero por dentro a veces te preocupas y dudas.", "A veces eres extravertido y sociable, y otras veces, reservado y prudente.", "Prefieres cierta variedad y te incomoda que te pongan demasiadas limitaciones.", "Te consideras alguien que piensa por su cuenta y no acepta lo que dicen otros sin pruebas suficientes."];
  let i = 0;
  const preg = () => {
    if (i >= P.length) return informe();
    box.innerHTML = '<p class="exp-sinfo">Pregunta ' + (i + 1) + ' de ' + P.length + '</p><p><strong>' + P[i][0] + '</strong></p><div class="exp-sbtns">' + P[i][1].map(o => '<button type="button" class="fbtn" data-o>' + o + '</button>').join("") + '</div>';
    box.querySelectorAll("[data-o]").forEach(b => b.addEventListener("click", () => { i++; preg(); }));
  };
  const informe = () => {
    box.innerHTML = '<p><strong>Tu perfil:</strong></p><ul>' + INFORME.map(x => '<li>' + x + '</li>').join("") + '</ul><p>¿Hasta qué punto te describe? (1 = nada, 5 = muy bien)</p><div class="exp-sbtns">' + [1, 2, 3, 4, 5].map(n => '<button type="button" class="fbtn" data-n="' + n + '">' + n + '</button>').join("") + '</div>';
    box.querySelectorAll("[data-n]").forEach(b => b.addEventListener("click", () => fin(+b.dataset.n)));
  };
  const fin = n => {
    box.innerHTML = '<p>Le has puesto un <strong>' + n + '</strong>. ' + (n >= 4 ? "Como la mayoría: los estudiantes de Forer le pusieron un 4,3 de media." : "Has sido más desconfiado que la mayoría: los estudiantes de Forer le pusieron un 4,3 de media.") + '</p>' +
      '<p><strong>El perfil no dependía de tus respuestas: es el mismo para todo el mundo.</strong> Son frases del tipo de las que usó Forer en 1949, sacadas de un libro de horóscopos. Vuelve a leerlas y fíjate: «a veces… y otras veces…», «por fuera… pero por dentro…». Casi todas valen para cualquiera.</p><button type="button" class="fbtn" data-ini>Repetir</button>';
    box.querySelector("[data-ini]").addEventListener("click", () => { i = 0; inicio(); });
  };
  const inicio = () => {
    box.innerHTML = '<p>Responde a tres preguntas y lee el perfil que resulta. Nada de esto se guarda.</p><button type="button" class="fbtn" data-ini>Empezar</button>';
    box.querySelector("[data-ini]").addEventListener("click", preg);
  };
  inicio();
}

/* ---------- Pruébalo tú: tiempo de reacción simple. No guarda ni envía nada. ---------- */
function expReaccion(box){
  if (!box) return;
  const N = 5; let tiempos = [], t0 = 0, espera = null, listo = false;
  const inicio = () => {
    box.innerHTML = '<p>Cuando el recuadro cambie de color, pulsa lo más rápido que puedas (con el ratón, el dedo o la barra espaciadora). Son ' + N + ' intentos. Nada de esto se guarda.</p><button type="button" class="fbtn" data-ini>Empezar</button>';
    box.querySelector("[data-ini]").addEventListener("click", () => { tiempos = []; ronda(); });
  };
  const ronda = () => {
    listo = false;
    box.innerHTML = '<p class="exp-sinfo">Intento ' + (tiempos.length + 1) + ' de ' + N + '</p><button type="button" class="exp-rt" data-rt>Espera…</button>';
    const b = box.querySelector("[data-rt]"); b.focus();
    b.addEventListener("click", pulsa);
    espera = setTimeout(() => { listo = true; b.classList.add("exp-rt-ya"); b.textContent = "¡Ya!"; t0 = performance.now(); }, 1500 + Math.random() * 2500);
  };
  const pulsa = () => {
    if (!listo){ clearTimeout(espera); box.innerHTML = '<p>Demasiado pronto: has pulsado antes del cambio.</p><button type="button" class="fbtn" data-sig>Repetir el intento</button>'; box.querySelector("[data-sig]").addEventListener("click", ronda); return; }
    tiempos.push(performance.now() - t0);
    if (tiempos.length < N) ronda(); else fin();
  };
  const fin = () => {
    const med = tiempos.reduce((a, b) => a + b, 0) / N;
    box.innerHTML = '<p>Tus tiempos: ' + tiempos.map(t => Math.round(t) + " ms").join(", ") + '.</p><p>Media: <strong>' + Math.round(med) + ' ms</strong>. Lo habitual ante una señal visual está entre 200 y 300 milisegundos; la pantalla y el ratón añaden algo. Ese es el tiempo que tarda la señal en ir del ojo a la corteza, de ahí a la corteza motora y de ahí al dedo. Compáralo con los 200 milisegundos de Libet.</p><button type="button" class="fbtn" data-ini>Repetir</button>';
    box.querySelector("[data-ini]").addEventListener("click", () => { tiempos = []; ronda(); });
  };
  inicio();
}

/* estilos de la sección: aquí y no en un .css, para que nada llegue a las hojas de las webs del alumnado */
(function(){
  if (typeof document === "undefined") return;
  const st = document.createElement("style");
  st.textContent = "#experimentos .exp-rt{display:block;width:100%;max-width:22rem;height:8rem;border-radius:14px;border:2px solid var(--line);background:var(--surface);color:var(--ink);font:700 1.4rem var(--sans);cursor:pointer}#experimentos .exp-rt-ya{background:var(--psi,var(--accent));color:#fff;border-color:transparent}" +
    "#experimentos .exp-chips{display:flex;flex-wrap:wrap;gap:6px;margin:.3rem 0 .8rem}#experimentos .exp-lista{margin:.5rem 0 1rem}#experimentos .exp-lista>summary{cursor:pointer;padding:8px 0}#experimentos .exp-grupo .flabel{display:block;margin-top:.4rem}#experimentos .exp-in{font:inherit;font-size:1.3rem;letter-spacing:.15em;width:10rem;padding:4px 8px}" +
    "#experimentos .exp-ficha{max-width:46rem}#experimentos .exp-h{margin-bottom:.2rem;color:var(--psi,var(--accent))}" +
    "#experimentos .exp-ficha h3{margin:1.4rem 0 .3rem}#experimentos .exp-ficha p{margin:.3rem 0 .8rem}" +
    "#experimentos .exp-cifras{display:grid;gap:12px;margin:1rem 0 1.4rem}@media (min-width:640px){#experimentos .exp-cifras{grid-template-columns:repeat(3,1fr)}}" +
    "#experimentos .exp-cifras div{border:1px solid var(--line);border-radius:12px;padding:12px 14px;background:var(--surface)}" +
    "#experimentos .exp-cifras b{display:block;font:700 2.2rem/1.1 var(--sans);color:var(--psi,var(--accent))}#experimentos .exp-cifras span{font-size:.92rem;color:var(--muted)}" +
    "#experimentos .exp-quien{color:var(--muted);margin-top:0}#experimentos .exp-fig{margin:1rem 0;color:var(--ink)}#experimentos .exp-fig svg{width:100%;max-width:440px;height:auto;display:block}" +
    "#experimentos .exp-fig figcaption{font-size:.9rem;color:var(--muted)}" +
    "#experimentos .exp-debate{display:grid;gap:1rem}@media (min-width:700px){#experimentos .exp-debate{grid-template-columns:1fr 1fr}}" +
    "#experimentos .exp-sw{font:700 2.4rem var(--sans);letter-spacing:.04em;min-height:3rem;margin:.6rem 0}" +
    "#experimentos .exp-sbtns{display:flex;flex-wrap:wrap;gap:8px}#experimentos .exp-sb{min-width:6.5rem}";
  document.head.appendChild(st);
})();
/* al abrir la sección sin ficha pedida, se abre la primera (como hace puentesmapaview.js con su vista) */
(function(){
  const orig = window.show;
  if (typeof orig !== "function") return;
  window.show = function(id){
    orig.apply(this, arguments);
    if (id === "experimentos"){ const h = document.getElementById("experimentosbody"); if (h && !h.innerHTML.trim()) loadExperimento(); }
  };
})();
