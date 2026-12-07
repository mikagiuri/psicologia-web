"use strict";
/* ===== Experimentos (Psicología, 2.º de Bachillerato) =====
   (05-12-2026, sesión «psicologia») Sección nueva de docs/42 (apartado 3.2), muestra de la fase 3: una ficha por
   experimento clásico (pregunta, montaje, resultado, interpretación, críticas, puentes con la filosofía) y, en algunas,
   «Pruébalo tú» (demostraciones en el navegador que no guardan ni envían nada) o un debate con razones de los dos lados.
   SOLO WEB MAESTRA LOCAL: la sección #experimentos está en SOLO_LOCAL de tools/check_solo_local.js y en el NAV_DROP de
   los dos constructores; este fichero, en su DEAD/DROPF.
   Enlace profundo: #experimentos/<id> (VIEW_LOADERS de app.js → loadExperimento).
   Cautelas (docs/35): nada recoge preferencias ni clasifica personas (6.13, 10.14); Asch, visual y en grande (6.11). */
const EXP_FIJOS = {"libet":{"figura":null,"prueba":"reaccion"},"muller-lyer":{"figura":"mullerlyer","prueba":null},"stroop":{"figura":null,"prueba":"stroop"},"amplitud":{"figura":null,"prueba":"span"},"ebbinghaus":{"figura":"olvido","prueba":null},"falsos-recuerdos":{"figura":null,"prueba":"drm"},"wason":{"figura":null,"prueba":"wason"},"linda":{"figura":null,"prueba":"linda"},"forer":{"figura":null,"prueba":"forer"},"asch":{"figura":"asch","prueba":null}};
EXPERIMENTOS.forEach(function(e){ var x = EXP_FIJOS[e.id] || {}; e.figura = x.figura || null; e.prueba = x.prueba || null; });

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
