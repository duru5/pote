// "Le guide": how to get the most out of Pote. Spanish (the app's base language) with French sprinkled in.
export const GUIDE = `
<div class="card tint-peche">
  <div class="tiny">Bienvenue</div>
  <h2 style="margin-top:6px">¡Salut! Soy <em class="fancy">Pote</em>.</h2>
  <p>Piensa en mí como el amigo parisino que te manda una palabra a la hora de la comida, corrige tu francés desordenado sin juzgarte y te deja ensayar conversaciones incómodas antes de que pasen de verdad.</p>
  <p style="margin-bottom:0">La idea es <b>poquito y seguido</b>. Dos minutos en la fila del café le ganan a una hora heroica el domingo. Sin rachas, sin culpa. <i>Tranquille.</i></p>
</div>

<div class="card">
  <h3>🗓️ Tu semana, en gros</h3>
  <ul class="guide-list">
    <li><b>Casi todos los días:</b> una o dos sesiones de <b>2–5 min</b> (toca una notificación, o los botones en <i>Aujourd'hui</i>).</li>
    <li><b>2–3 veces por semana:</b> un <b>Brouillon</b> (entrada de diario). Aunque sean 2 frases sobre tu día.</li>
    <li><b>Una o dos veces por semana:</b> una <b>conversación</b> o una <b>lectura</b> cuando tengas 10–15 min.</li>
    <li><b>Una vez por semana:</b> <b>Le Bilan</b>, el quiz de nivel de 8 minutos. Incluye palabras que fallaste hace poco, y Pote te lo pide en la pantalla de inicio hasta que lo hagas esa semana (de lunes a domingo).</li>
  </ul>
</div>

<div class="card tint-sauge">
  <h3>⏱️ Les sessions (2 · 5 · 10 min)</h3>
  <p>Cada sesión empieza con <b>lo que se te está por olvidar</b> (tus repasos) y luego agrega algo nuevo. Una sesión de 2 minutos es casi puro repaso, con máximo una expresión nueva.</p>
  <ul class="guide-list">
    <li><b>Nouveau</b>: una expresión nueva. <i>Je l'apprends</i> = la usas de inmediato en una frase; <i>Je la connais déjà</i> = demuéstralo: escríbela desde el español, y si aciertas se adelanta. <i>Pas pour moi</i> (link chiquito) la quita para siempre.</li>
    <li><b>Cada tarjeta es un ejercicio</b>, nunca “¿te la sabes?”: <i>completa la frase</i>, <i>completa la conversación</i>, <i>traduce</i> o <i>¿qué quiere decir?</i>. Pote los va rotando para que veas cada palabra en situaciones distintas.</li>
    <li><b>Tu te souviens ?</b> (nivel 1): eliges la respuesta correcta entre 4. Las opciones equivocadas se parecen a propósito: mismo largo, misma estructura, a veces la misma frase con un detalle cambiado. Así no puedes adivinar por el largo o por una palabra que reconoces: tienes que entender las palabras.</li>
    <li><b>🤷 Je sais pas</b>: en todas las preguntas de opción múltiple. Si no lo sabes, tócalo en vez de adivinar. Cuenta como “no lo sé” (la tarjeta vuelve pronto), para que un tiro de suerte nunca parezca aprendizaje.</li>
    <li><b>À toi de le dire</b> (nivel 2): lo escribes tú. Esta es la parte que ataca el “me cuesta armar frases”. Una palabra sube a este nivel cuando la aciertas por 4+ días.</li>
    <li><b>Leçon perso</b>: cada error real de tu Brouillon, conversaciones o Bilan se vuelve una mini-lección: qué querías decir, cómo lo dice el francés, dos ejemplos, y luego lo eliges en una frase nueva. La próxima vez lo dices tú desde el español. Las correcciones basura se quitan solas (ver Mon deck → Ménage du deck).</li>
  </ul>
  <p class="small"><b>La calificación es automática:</b> bien = sigue su calendario, un error chiquito = vuelve un poco antes, mal = vuelve en 10 minutos. Acentos, mayúsculas y apóstrofes no cuentan. Si Pote te marca mal pero tenías razón (un sinónimo, por ejemplo), toca <i>J'avais bon, compte-le juste</i>. Cada respuesta se guarda: ve <b>Moi → Tes réponses</b> para tu % de aciertos por semana y por ejercicio.</p>
  <p>También en la mezcla:</p>
  <ul class="guide-list">
    <li><b>Comment on dit ?</b>: una situación en español, contestas en francés. Aproximado está bien, Pote lo califica.</li>
    <li><b>Écoute</b>: escucha y escribe. Acentos y puntuación no cuentan. Usa <i>Lentement</i> todo lo que quieras.</li>
    <li><b>Grammaire de poche</b>: una idea en 60 segundos, luego una pregunta rápida.</li>
    <li><b>Répète</b>: dilo en voz alta y el teléfono revisa lo que oyó. Murmurar es hacer trampa. 😉</li>
    <li><b>Les bases</b>: las ~170 palabras de todos los días que lees sin problema pero no encuentras al hablar (<i>dimanche, juillet, soixante-dix</i>). Las nuevas empiezan con opción múltiple y luego las escribes. Cinco niveles; el siguiente se abre cuando la mayoría del tuyo está sólido. También está solito desde la pantalla de inicio.</li>
  </ul>
  <p class="small"><b>🔇 Modo silencioso:</b> el botón de bocina arriba en casi todas las pantallas. Pote deja de hablar y los ejercicios de escucha se cambian por otros sin sonido. Tócalo otra vez para el sonido.</p>
  <p class="small"><b>Mot de l'heure:</b> una palabra nueva cada hora de 7h a 22h, con notificación (se apaga en Réglages → Rappels intelligents).</p>
</div>

<div class="card tint-rose">
  <h3>✍️ Le Brouillon: el arma secreta</h3>
  <p>Tu reto es <b>armar ideas</b>, no entender. Así que escribe como piensas: <i>« hier j'ai went au bar avec mes amis y era muy cool »</i>. Mezclar francés, inglés y español es la idea, no un problema.</p>
  <ul class="guide-list">
    <li><b>Corrige-moi</b> te da 3 versiones: <b>correct</b>, <b>naturel</b> (como lo diría en voz alta un parisino de 25 años) y <b>texto</b>.</li>
    <li><b>Aide-moi à réfléchir</b> primero te hace preguntas para que lo encuentres tú. Más lento, pero se queda mucho mejor. Úsalo cuando no estés cansado.</li>
    <li>Lee la versión <b>naturel</b> en voz alta (▶) y róbate las frases. Toca <b>+</b> en cualquier cosa de <i>À garder</i>.</li>
    <li>¿Atorado en algo? La caja de <b>question rapide</b> contesta lo que sea: <i>« c'est quoi la diff entre chelou et bizarre ? »</i>. Toca <b>↩︎ Répondre</b> para seguir la conversación, ahí o debajo de una corrección.</li>
  </ul>
</div>

<div class="card tint-lavande">
  <h3>💬 Les conversations</h3>
  <ul class="guide-list">
    <li>Elige una escena y contesta. Si te congelas, toca <b>Aide-moi</b> o una de las sugerencias.</li>
    <li>Toca <b>ES</b> debajo de un mensaje solo <i>después</i> de intentar entenderlo. Ese es tu entrenamiento de comprensión.</li>
    <li>Las notas 💡 corrigen tu último mensaje. Léelas, pero sigue la conversación: primero la fluidez, <i>la grammaire après</i>.</li>
    <li>Siempre toca <b>Terminer & débrief</b>: te da una calificación, lo que funcionó y frases para robar.</li>
    <li>Empieza con <i>Au café</i> o <i>Soirée chez Max</i>. <i>Le match au bar</i> es donde viven los gros mots.</li>
  </ul>
</div>

<div class="card tint-beurre">
  <h3>📖 Lire</h3>
  <ul class="guide-list">
    <li>Lee todo el párrafo primero, adivina, y <i>luego</i> toca las palabras resaltadas.</li>
    <li>Toca <b>Tout lire</b> y sigue el texto con los ojos. Así tu oído alcanza a tu lectura.</li>
    <li>En las preguntas de comprensión, si no entendiste, toca <b>🤷 Je sais pas</b> y relee: es más honesto que adivinar.</li>
    <li><b>✨ Nouvelle histoire</b> escribe una historia nueva sobre cualquier tema (<i>foot, boulot, rencontre…</i>) a tu nivel.</li>
  </ul>
</div>

<div class="card">
  <h3>🤬 Registros: ¿cuándo lo puedo decir?</h3>
  <p>Cada expresión tiene una etiqueta. Respétala y vas a sonar natural, no raro:</p>
  <p style="line-height:2"><span class="chip sage">courant</span> donde sea · <span class="chip ciel">familier</span> amigos, colegas de tu edad · <span class="chip lavande">argot</span> amigos, menores de ~35 · <span class="chip rose">vulgaire</span> amigos cercanos, nunca tu jefe · <span class="chip framboise">très vulgaire</span> conócelo, casi nunca lo digas</p>
  <p style="margin-bottom:0">Regla de oro: <b>entiende todo, di un nivel abajo</b> de lo que oyes a tu alrededor. En Réglages puedes bajarle al argot en los ejercicios.</p>
</div>

<div class="card tint-ciel">
  <h3>🧭 Le Bilan</h3>
  <p>Unos 8 minutos: escucha (se adapta, se pone más difícil cuando aciertas), vocabulario, una lectura corta, 3 traducciones y un poco de escritura libre. Te da un nivel (A2, B1…), una calificación por habilidad, tus <b>3 problemas principales</b> y <b>en qué enfocarte esta semana</b>. Pote usa todo eso para personalizar tu retroalimentación.</p>
  <p><b>Cada respuesta se guarda al momento.</b> Si sales, se cierra la app o no hay señal, al volver retomas donde ibas. Al terminar ves luego luego tu escucha, vocabulario y lectura; la parte escrita la corrige Pote en segundo plano (1–2 min, o al recuperar señal) y la página se completa sola.</p>
  <p style="margin-bottom:0">No te prepares ni busques nada. Es un termómetro, no un examen.</p>
</div>

<div class="card tint-peche">
  <h3>💪 Leçons → Entraînement</h3>
  <ul class="guide-list">
    <li><b>Verb gym</b>: 60 segundos, todas las formas verbales que puedas escribir. 20 verbos × 6 tiempos (ahora, pasado, “iba”, “voy a ir”, “iré”, “iría”). Practica las formas que más fallas, y cada fallo se vuelve tarjeta. Además, <b>todas las sesiones traen rondas de verbos de opción múltiple</b> con los tiempos mezclados (1 ronda en 2 min, 2 en 5 min, 3 en 10 min): ves una frase en español, completas la misma en francés y, si fallas, te dice por qué. Las que fallas vuelven primero.</li>
    <li><b>À voix haute</b>: ves la frase en español y la <b>dices</b> en francés. Pote compara cómo suena, no cómo se escribe. Si te oyó mal, toca <i>Me oyó mal: lo dije bien</i>. Si el micrófono no funciona dentro de la app (pasa en iPhone), cambia solo al 🎤 del teclado; ponlo en francés (🌐).</li>
    <li><b>Petits mots</b>: <i>y, en, le, lui, dont, où</i>. Las palabritas que en español se dicen de otra forma o no se dicen, dentro de una frase y con la regla.</li>
    <li><b>Vrai français</b>: la misma frase como en el libro (<i>je ne sais pas</i>), normal (<i>j'sais pas</i>) y rápida (<i>chépa</i>). Oyes la rápida y eliges qué quiere decir.</li>
    <li>Los tres también salen en tus sesiones. En modo silencioso, los de hablar y escuchar se cambian por otros.</li>
    <li><b>Dialogues</b>: conversaciones que funcionan <b>sin conexión</b>. Intenta tu propia respuesta primero y luego elige la más natural de 3. Perfecto para un avión.</li>
    <li><b>Kit situation</b>: ¿se viene algo (una cena con franceses, un viaje)? Descríbelo y Pote te arma un kit: frases que vas a necesitar, preguntas que te van a hacer, tips y una simulación para ensayar. Se guarda para usarlo sin conexión.</li>
    <li><b>Écoute du jour</b>: un canal francés al día, abierto en sus YouTube Shorts (clips de un minuto o menos). Ve un clip sin subtítulos, luego con subtítulos, y anota lo que agarraste. Más abajo hay otros canales y una búsqueda por tema (videos de menos de 4 min).</li>
  </ul>
  <p style="margin-bottom:0">En <b>Discuter</b>, toca 🎤 para hablar en vez de escribir, o <b>📞 Mode appel</b> para una llamada solo de voz: primero oyes la respuesta y el texto queda borroso hasta que lo tocas.</p>
</div>

<div class="card">
  <h3>🔔 Les rappels</h3>
  <p style="margin-bottom:0">Máximo <b>2 al día</b>, nunca antes de las 8h ni después de las 21h. Cuando ya practicaste ese día, se detienen. Con <b>Rappels intelligents</b> activado (Réglages, instrucciones en SETUP.md), también se mueven a las horas en que sí contestas, y la mitad te hacen una tarjeta de verdad: « Comment on dit … ? ». ¿Te vas de viaje? <b>Pause</b> en Réglages.</p>
</div>

<div class="card tint-beurre">
  <h3>🇪🇸 Les sous-titres (subtítulos en español)</h3>
  <p>El francés de la propia app (títulos, botones, instrucciones) tiene abajo una <i>línea chiquita en español</i>. Son las rueditas de entrenamiento, y <b>se quitan conforme subes de nivel</b>:</p>
  <ul class="guide-list">
    <li><b>A1</b> (o antes de tu primer Bilan): todo tiene subtítulo.</li>
    <li><b>A2</b>: se van las palabras básicas (<i>Suivant, Retour, Moi, Écoute…</i>).</li>
    <li><b>B1</b>: se van casi todos los títulos y botones; solo quedan las instrucciones largas.</li>
    <li><b>B2</b>: ya no hay español. T'es chez toi.</li>
  </ul>
  <p style="margin-bottom:0">Tu nivel viene de <b>Le Bilan</b>, así que hacerlo cada semana es lo que te sube. Ve dónde estás en <b>Moi → Ton niveau</b>. ¿Los prefieres siempre o nunca? <b>Réglages → Sous-titres espagnols</b>. El francés que estás <i>aprendiendo</i> (palabras, lecturas, chats) nunca los lleva. De eso se trata.</p>
</div>

<div class="card">
  <h3>✈️ Hors ligne (modo avión)</h3>
  <p><b>Tu progreso se guarda en el teléfono en cada respuesta</b>, con o sin internet. No hay nada que “sincronizar” para no perderlo; el respaldo en GitHub se hace solo cuando vuelve la señal.</p>
  <p>Funciona <b>sin internet</b>:</p>
  <ul class="guide-list">
    <li>Todas las sesiones: tarjetas, palabras nuevas, Les bases, escucha, gramática, tus mini-lecciones (Comment on dit? compara tu respuesta con las respuestas modelo)</li>
    <li>Verb gym, los Dialogues, todas las lecturas (y las historias que ya se generaron), los packs de argot y gros mots, las fichas de gramática, tus kits guardados</li>
    <li>Le Bilan completo: escucha, vocabulario y lectura se califican al momento; la parte escrita se corrige al aterrizar 🛬</li>
    <li>Escribir <b>Brouillons</b>: se guardan y se corrigen solos al aterrizar</li>
  </ul>
  <p>Necesita internet: conversaciones con Pote, corregir el diario, la caja de preguntas, historias nuevas, kits nuevos, Écoute (YouTube).</p>
  <p style="margin-bottom:0"><b>Antes de un vuelo:</b> abre la app con wifi un par de minutos, para que se guarde la versión más nueva, se escriba la Histoire du jour y Pote termine de preparar tus tarjetas (si en el inicio aparece una tarjeta 🇪🇸 o “cartes pas encore relues”, deja la app abierta hasta que desaparezca). Descarga también una voz francesa Mejorada en Ajustes de iOS (funcionan sin conexión). Répète puede necesitar internet, según tu iPhone.</p>
</div>

<div class="card">
  <h3>🔑 Clé API y costos</h3>
  <ul class="guide-list">
    <li>Pote usa Claude para todo lo que tiene que calificar o escribir. Una entrada de diario o una respuesta en conversación cuesta como 1–3 centavos de dólar.</li>
    <li>Pon la <b>fecha de expiración</b> de tu clave en Réglages: te aviso 5 días antes (en la app, y como notificación si los recordatorios están activados).</li>
    <li>Si se acaban los créditos o la clave deja de funcionar, aparece un aviso. Todo lo demás sigue funcionando.</li>
  </ul>
</div>

<div class="card tint-sauge">
  <h3>🏆 Les règles d'or</h3>
  <ol class="guide-list">
    <li><b>Dilo en voz alta.</b> Toca ▶, repite, siempre. Tu boca también necesita práctica.</li>
    <li><b>Sé desordenado.</b> Un Brouillon desordenado te enseña más que uno perfecto que nunca escribiste.</li>
    <li><b>Róbate frases, no palabras.</b> <i>« Ça te dit de… »</i> le gana a memorizar <i>dire</i>.</li>
    <li><b>Sé honesto.</b> “Je sais pas” y “Raté” no son fracasos, son el algoritmo haciendo su trabajo.</li>
    <li><b>Usa tu español.</b> <i>Acabo de → je viens de</i>, <i>hace 3 años que → ça fait 3 ans que</i>. Puntos gratis.</li>
    <li><b>Petit à petit, l'oiseau fait son nid.</b> Poco a poco se anda lejos.</li>
  </ol>
</div>
`;
