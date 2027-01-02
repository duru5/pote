// Spanish subtitles (field still called 'en' in code) for the app's own French (titles, buttons, instructions).
// Each entry fades once your level (from Le Bilan) reaches its tier:
//   1 → gone at A2 (the very basic words)   2 → gone at B1   3 → gone at B2 (longer sentences)
// Learning content (vocab, readings, chats) is never glossed here: that's what you're learning.

const T = {
  // tabs & navigation
  "Aujourd'hui": ["Hoy", 1], 'Brouillon': ["Borrador / diario", 2], 'Leçons': ["Lecciones", 1], 'Moi': ["Yo", 1],
  'Réglages': ["Ajustes", 2], 'Retour': ["Atrás", 1], 'Suivant': ["Siguiente", 1], 'Voir': ["Ver", 1], 'Passer': ["Saltar", 2],
  'Session': ["Sesión", 1], 'Bravo': ["Bien hecho", 1], 'Oups.': ["Ups.", 1], 'Ajouter': ["Agregar", 1], 'Supprimer': ["Borrar", 2],
  'Copier': ["Copiar", 2], 'Exporter': ["Exportar", 1], 'Importer': ["Importar", 1], 'Tester': ["Probar", 1], 'Détails': ["Detalles", 1],
  'Recommencer': ["Empezar de nuevo", 2], 'Réessaie': ["Inténtalo otra vez", 2], 'Vérifier': ["Revisar", 2], "C'est parti": ["Vamos", 2],
  // home
  "T'as combien de temps ?": ["¿Cuánto tiempo tienes?", 2], 'min · vite fait': ["rapidito", 2], 'min · tranquille': ["con calma", 2], 'min · motivé': ["con ganas", 2],
  'courant': ["estándar", 2], 'familier': ["informal", 2], 'argot': ["argot", 2], 'vulgaire': ["vulgar", 2], 'très vulgaire': ["muy vulgar", 2],
  'Mot du jour': ["Palabra del día", 1], 'Cette semaine': ["Esta semana", 1], 'Discuter': ["Platicar", 2], 'Conversations simulées': ["Conversaciones simuladas", 2],
  'Lire': ["Leer", 1], 'Histoires & textos': ["Historias y mensajes", 2], 'Bilan': ["Check-in semanal", 2], 'Le Bilan': ["El check-in semanal", 2],
  'Ton niveau, chaque semaine': ["Tu nivel, cada semana", 2], 'Écris n\'importe comment': ["Escribe como puedas", 2], 'dispo': ["listo", 2],
  'Nouveau ici ?': ["¿Eres nuevo?", 1], '2 minutes pour comprendre comment tirer le max de Pote.': ["2 minutos para aprender a sacarle todo el jugo a Pote.", 3],
  'Lire le guide': ["Leer la guía", 1], "Fais 2 minutes aujourd'hui pour la garder.": ["Haz 2 minutos hoy para no perderla.", 3], "C'est fait pour aujourd'hui. À demain !": ["Listo por hoy. ¡Hasta mañana!", 2],
  "C'est ton record. À demain !": ["Es tu récord. ¡Hasta mañana!", 2], 'On repart : 2 minutes et ta série commence.': ["Volvemos a empezar: 2 minutos y arranca tu racha.", 3], '2 minutes et ta série commence.': ["2 minutos y arranca tu racha.", 3],
  'Objectif': ["Meta", 2], 'Ta série': ["Tu racha", 2], 'bonnes réponses': ["aciertos", 2], "7 derniers jours, comparés aux 7 d'avant": ["Últimos 7 días, comparados con los 7 anteriores", 3], 'Ton objectif': ["Tu meta", 2], 'Mesurer mon niveau': ["Medir mi nivel", 2],
  '✓ dans ton deck': ["en tu mazo", 2], 'dans ton deck': ["en tu mazo", 2], 'Ajouter à mon deck': ["Agregar a mi mazo", 2],
  'Mode hors ligne': ["Modo sin conexión", 2], 'Hors ligne': ["Sin conexión", 2], 'Plus de crédits API': ["Sin créditos de API", 2],
  'Ta clé API a expiré': ["Tu clave API expiró", 2], 'Ta clé API ne marche plus': ["Tu clave API dejó de funcionar", 2],
  'Quand expire ta clé API ? Je te préviendrai.': ["¿Cuándo expira tu clave API? Te aviso.", 3], 'Branche ton pote': ["Conecta a tu cuate (agrega la clave API)", 2],
  'Sans clé API': ["Sin clave API", 2], 'Branche Claude d\'abord.': ["Conecta Claude primero.", 2],
  // session drills
  'Tu te souviens ?': ["¿Te acuerdas?", 2], 'À toi de le dire': ["Te toca decirlo", 2], 'Nouveau': ["Nuevo", 1], 'Comment on dit ?': ["¿Cómo se dice?", 2],
  'Écoute': ["Escucha", 1], 'Corrige-toi': ["Corrige tu error", 2], 'Leçon perso': ["De tus errores", 2], 'Grammaire de poche': ["Gramática de bolsillo", 2], 'Répète': ["Repite", 1],
  'Ça veut dire quoi ?': ["¿Qué quiere decir?", 2], 'Ça veut dire…': ["Quiere decir…", 2], 'Comment tu dis :': ["¿Cómo dices…?", 2],
  'Dans ma tête': ["Lo dije en mi cabeza", 2], 'Dis-le': ["Dilo", 1], 'Je connaissais': ["Ya lo sabía", 2], 'Nouveau pour moi': ["Nuevo para mí", 2], 'Je la connais déjà': ["Ya me la sé", 2], "Je l'apprends": ["Me la aprendo", 2], 'Complète la phrase :': ["Completa la frase:", 2], 'Complète la conversation :': ["Completa la conversación:", 2], 'Comment tu dis en français :': ["¿Cómo lo dices en francés?", 2], 'Choisis': ["Elige una", 1], 'Écris-le': ["Escríbelo", 1], 'Plus tard': ["Luego", 1], "C'est parti": ["Vamos", 1], 'Tes réponses': ["Tus respuestas", 1], 'Tes mots': ["Tus palabras", 1],
  'Pas pour moi — ne plus me le montrer': ["No es para mí — no me la vuelvas a mostrar", 3], 'Raté': ["Fallé", 2], 'Dur': ["Difícil", 1], 'Bien': ["Bien", 1], 'Facile': ["Fácil", 1],
  'Tu avais écrit :': ["Habías escrito:", 2], 'Corrige-le.': ["Corrígelo.", 2], 'Écoute et écris ce que t\'entends.': ["Escucha y escribe lo que oyes.", 3],
  'Écoute et choisis le sens.': ["Escucha y elige el significado.", 3], 'Écoute, puis répète à voix haute.': ["Escucha y repite en voz alta.", 3],
  'Écouter': ["Escucha", 1], 'Lentement': ["Despacio", 2], 'Un indice ?': ["¿Una pista?", 2], 'Voir la réponse': ["Ver la respuesta", 2],
  'Comme un Parisien :': ["Como un parisino:", 2], 'Je l\'avais': ["Me la sabía", 2], 'Pote réfléchit…': ["Pote está pensando…", 2],
  'Les mots soulignés n\'ont pas été reconnus. Réessaie en articulant.': ["No se reconocieron las palabras subrayadas. Inténtalo otra vez, articulando.", 3],
  'Encore': ["Otra vez", 1],
  // journal
  'Écrire un brouillon': ["Escribir un borrador", 2], 'Tes brouillons': ["Tus borradores", 2], 'Envoyer à Pote': ["Mandar a Pote", 2],
  'Écris comme tu peux, même en mélangeant. Touche « ES » pour traduire.': ["Escribe como puedas, mezclando idiomas si quieres. Toca “ES” para traducir.", 3],
  '3 à 5 phrases. Mélange si tu bloques.': ["De 3 a 5 frases. Mezcla idiomas si te atoras.", 3], 'Aide-moi': ["Ayúdame", 1],
  'Aide-moi à réfléchir': ["Ayúdame a pensarlo", 2], 'Corrige-moi': ["Corrígeme", 2], 'Réfléchis d\'abord…': ["Piensa primero…", 2],
  'Pote lit ton brouillon…': ["Pote está leyendo tu borrador…", 2], 'Ce qui a marché': ["Lo que funcionó", 2], 'Corrections': ["Correcciones", 1],
  'Version naturelle :': ["Versión natural:", 2], 'Correct': ["Correcto", 1], 'Naturel (à l\'oral)': ["Natural (hablado)", 2], 'Par texto': ["Por mensaje", 2],
  'Voir les versions': ["Ver las versiones", 2], 'Phrases à voler': ["Frases para robar", 2], 'Ce que t\'as écrit': ["Lo que escribiste", 2],
  'En attente': ["En espera (sin conexión)", 2], 'Corriger maintenant': ["Corregir ahora", 2],
  'Pote corrigera ce brouillon automatiquement dès que t\'auras du réseau.': ["Pote corregirá este borrador solito en cuanto tengas señal.", 3],
  'Elle sera corrigée automatiquement dès que t\'auras du réseau.': ["Se corregirá solita en cuanto tengas señal.", 3],
  // lessons
  'Lecture': ["Lectura", 1], 'Les essentiels': ["Lo esencial", 2], 'Argot & verlan': ["Argot y verlan", 2], 'Gros mots': ["Groserías", 2],
  'Mon deck': ["Mi mazo", 1], 'Quand, comment, à qui': ["Cuándo, cómo, con quién", 2], 'Pour quand t\'as 10–15 minutes.': ["Para cuando tengas 10–15 minutos.", 3],
  'Nouvelle histoire': ["Nueva historia", 1], 'Touche un mot souligné pour la traduction.': ["Toca una palabra subrayada para ver la traducción.", 3],
  'T\'as compris ?': ["¿Le entendiste?", 2], 'Tout ajouter à mon deck': ["Agregar todo a mi mazo", 2], 'Terminer & débrief': ["Terminar y repasar", 2],
  'Débrief': ["Repaso", 1], 'avec Pote en personnage': ["con Pote en personaje", 2], 'Ton objectif :': ["Tu objetivo:", 2],
  'Une question rapide ?': ["¿Una pregunta rápida?", 2], 'Traduction': ["Traducción", 1], 'Vocabulaire': ["Vocabulario", 1],
  'À reconnaître': ["Para reconocer", 2], 'à reconnaître': ["para reconocer", 2], 'À dire': ["Para decir", 2], 'à dire': ["para decir", 2], 'erreur': ["error", 2],
  'Erreurs': ["Errores", 2], 'À garder': ["Para guardar", 2], 'À retravailler': ["Para repasar", 2],
  // bilan & me
  'Ton check-in de la semaine': ["Tu check-in de la semana", 2], 'Ton bilan': ["Tus resultados", 2], 'Tes 3 points à travailler': ["Tus 3 puntos a trabajar", 2],
  'Tes réponses': ["Tus respuestas", 2], 'Partie écrite en attente': ["Parte escrita pendiente", 2], 'Niveau': ["Nivel", 1], 'Activités': ["Actividades", 1],
  'Tes erreurs fréquentes': ["Tus errores frecuentes", 2], 'Voir les dernières': ["Ver los últimos", 2], 'Ton niveau': ["Tu nivel", 1],
  'Fais ton premier bilan pour savoir où t\'en es.': ["Haz tu primer check-in para saber dónde estás.", 3],
  'Rien encore. Écris un brouillon et Pote commencera à repérer tes habitudes.': ["Nada todavía. Escribe un borrador y Pote empezará a detectar tus hábitos.", 3],
  'Rien pour l\'instant. Ajoute des mots depuis Leçons !': ["Nada todavía. ¡Agrega palabras desde Lecciones!", 3],
  '3 phrases à traduire + 1 à écrire': ["3 frases para traducir + 1 para escribir", 3], '60 secondes chacune': ["60 segundos cada una", 2],
  '4 écoutes': ["4 audios", 2], '5 expressions': ["5 expresiones", 1], '1 petit texte': ["1 textito", 2], '3 façons de le dire': ["3 formas de decirlo", 2],
  // settings
  'Clé API Claude': ["Clave API de Claude", 1], 'Ton prénom': ["Tu nombre", 2], 'Quelques infos sur toi (pour des exemples perso)': ["Algo sobre ti (para ejemplos personalizados)", 3],
  'Voix': ["Voz", 1], 'Voix française': ["Voz francesa", 1], 'Vitesse :': ["Velocidad:", 2], 'Tester la voix': ["Probar la voz", 1],
  'Argot & gros mots dans les exercices': ["Argot y groserías en los ejercicios", 2], 'Familier seulement': ["Solo informal", 2], 'Tout (même les insultes)': ["Todo (hasta insultos)", 2],
  'Rappels (notifications)': ["Recordatorios (notificaciones)", 1], 'Activer les rappels': ["Activar recordatorios", 2], 'Mes données': ["Mis datos", 1],
  'Tout est stocké sur ce téléphone. Exporte de temps en temps pour une sauvegarde.': ["Todo se guarda en este teléfono. Exporta de vez en cuando como respaldo.", 3],
  'Tout effacer': ["Borrar todo", 2], 'Le guide': ["La guía", 1], 'Le guide de Pote': ["La guía de Pote", 1], 'Automatique': ["Automático", 1],
  'Ta clé expire le… (je te préviens 5 jours avant)': ["Tu clave expira el… (te aviso 5 días antes)", 3],
  'Traductions anglaises': ["Subtítulos en español", 1], 'Selon mon niveau': ["Según mi nivel", 2], 'Toujours': ["Siempre", 1], 'Jamais': ["Nunca", 1],
  'Pas trouvé': ["No encontrado", 2], 'Commencer le bilan': ["Empezar el check-in", 2], 'Refaire le bilan': ["Repetir el check-in", 2],
  'Ton test de niveau : ~8 min, une fois par semaine.': ["Tu examen de nivel: ~8 min, una vez por semana.", 3], 'Sous-titres anglais': ["Subtítulos en español", 1],
  'Nouveau niveau !': ["¡Nuevo nivel!", 1], 'Pas encore mesuré': ["Sin medir todavía", 2], 'Cartes': ["Tarjetas", 1],
  'Compréhension': ["Comprensión", 1], 'Vocab & argot': ["Vocabulario y argot", 2], 'Expression': ["Hablar y escribir", 2], 'Historique': ["Historial", 1],
  // v1.4
  'Entraînement': ["Entrenamiento", 1], '60 secondes': ["60 segundos", 1], 'Écoute du jour': ["Escucha del día", 2], 'Du vrai français': ["Francés de verdad", 2],
  'Kit situation': ["Kit de situación", 1], 'Prépare un moment': ["Prepárate para un momento real", 2], 'Dialogues': ["Diálogos", 1], 'Sans internet': ["Sin internet", 2], 'sans internet': ["sin internet", 2],
  'Ta réponse ?': ["¿Tu respuesta?", 2], 'Voir les choix': ["Ver las opciones", 2], 'Choisis': ["Elige una", 1], 'Nickel !': ["¡Perfecto!", 2], 'Ça passe, mais…': ["Funciona, pero…", 2], 'Aïe.': ["Auch.", 1], 'Fini !': ["¡Listo!", 1],
  'Temps': ["Tiempos", 1], "C'est parti · 60 s": ["Vamos · 60 s", 2], 'Les 20 verbes': ["Los 20 verbos", 1],
  'Tes progrès': ["Tu progreso", 1], 'Minutes par semaine': ["Minutos por semana", 1], 'Mots ajoutés au deck': ["Palabras agregadas al mazo", 2],
  "Erreurs : 2 dernières semaines vs 2 d'avant": ["Errores: últimas 2 semanas vs las 2 anteriores", 3], 'Coût API': ["Costo de API", 1], 'estimation': ["estimado", 1], 'Ce mois-ci': ["Este mes", 1], 'Mois dernier': ["Mes pasado", 1],
  'On va te demander': ["Te van a preguntar", 2], 'Bon à savoir': ["Bueno saberlo", 2], 'Répète la scène': ["Ensaya la escena", 2], 'Appel': ["Llamada", 1], 'Supprimer ce kit': ["Borrar este kit", 2],
  "C'est quoi, la situation ?": ["¿Cuál es la situación?", 2], 'Quand ? (optionnel)': ["¿Cuándo? (opcional)", 2], 'Prépare-moi un kit': ["Hazme un kit", 2], 'Mes kits': ["Mis kits", 1],
  'Une réponse possible': ["Una respuesta posible", 2], 'Comment écouter': ["Cómo escuchar", 2], "T'as compris quoi ?": ["¿Qué entendiste?", 2],
  'Qui parle, de quoi ? (en français si tu peux)': ["¿Quién habla, de qué? (en francés si puedes)", 3], 'Des mots ou expressions entendus': ["Palabras o frases que oíste", 2],
  'Enregistrer': ["Guardar", 1], 'Corriger en brouillon': ["Que me lo corrijan como borrador", 2], 'Sauvegarde de la semaine': ["Respaldo semanal", 2], 'Sauvegarder': ["Respaldar", 1],
  'Lecture automatique': ["Reproducir audio automáticamente", 1], 'Rappels intelligents': ["Recordatorios inteligentes", 2], 'Coût API': ["Costo de API", 3], 'Autres chaînes': ["Otros canales", 2], 'clips courts': ["clips cortos", 2], 'Un sujet précis ?': ["¿Un tema en particular?", 2], 'Ouvrir les Shorts': ["Abrir los Shorts", 2], 'pour apprenants': ["para estudiantes", 2], 'vrais Français': ["franceses de verdad", 2], 'Histoire du jour': ["Historia del día", 2], 'Histoires précédentes': ["Historias anteriores", 2], 'Ajoutés à ton deck': ["Agregadas a tu mazo", 2], "J'ai fini ✓": ["Listo ✓", 1], 'Traduire & ajouter': ["Traducir y agregar", 2], 'Retirer': ["Quitar", 2], '+ Ajouter': ["+ Agregar", 1], 'Ce mois-ci': ["Este mes", 2], 'Mois dernier': ["Mes pasado", 2], '7 derniers jours': ["Últimos 7 días", 2], 'Ce mois-ci, par activité': ["Este mes, por actividad", 2], 'fin du mois': ["fin de mes", 2], 'Indice ?': ["¿Pista?", 2], 'Corrige la partie surlignée': ["Corrige la parte resaltada", 2], 'Pote te corrige': ["Pote te corrige", 2], 'Envoyer': ["Enviar", 1],  'Sauvegarde auto sur GitHub': ["Respaldo automático en GitHub", 2], 'Sauvegarder maintenant': ["Respaldar ahora", 2], 'Restaurer depuis GitHub': ["Restaurar desde GitHub", 2], 'Synchroniser': ["Sincronizar", 1], 'Pause (vacances)': ["Pausa (vacaciones)", 1], 'Mode appel': ["Modo llamada", 1], 'Mode texte': ["Modo texto", 1], 'Appuie et parle': ["Toca y habla", 2], 'Pote prépare ton kit…': ["Pote está armando tu kit…", 2],
  // v2.0
  'Je sais pas': ['No sé', 1], 'Reprendre': ['Retomar', 2], 'On reprend ?': ['¿Seguimos?', 2], 'Recommencer à zéro': ['Empezar de cero', 2], 'Ton quiz est en pause': ['Tu quiz está en pausa', 2],
  'Tes réponses sont gardées. Reprends où t\'en étais.': ['Tus respuestas están guardadas. Sigue donde ibas.', 3], 'Pote corrige ta partie écrite…': ['Pote corrige tu parte escrita…', 2], 'Ton deck passe à l\'espagnol': ['Tu mazo se pasa al español', 2],
  'Ton quiz de la semaine': ['Tu quiz de la semana', 2], 'Ton premier quiz de niveau': ['Tu primer quiz de nivel', 2], 'à faire': ['pendiente', 2], 'Sous-titres espagnols': ['Subtítulos en español', 1],
};
const RX = [
  [/^Ouvrir \((.*)\)$/, 'Abrir ($1)', 1],
  [/^Encore (\d+) min$/, 'Otros $1 min', 1], [/^Série gardée\. Encore (\d+) min pour ton objectif\.$/, 'Racha a salvo. Te faltan $1 min para tu meta.', 3], [/^(\d+) phrases toutes faites$/, '$1 frases hechas', 2], [/^(\d+) cartes$/, '$1 tarjetas', 1],
[/^(\d+) expressions$/, '$1 expresiones', 1], [/^Salut(.*)$/, 'Hola$1', 1],
  [/^(\d+) à revoir maintenant/, '$1 por repasar ahora', 2], [/^prochain dans (\d+) j$/, 'la próxima en $1 días', 2],
];

const LV = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5, C2: 6 };
export const levelNum = cefr => LV[(String(cefr || '').match(/[ABC][12]/) || ['A1'])[0]];
const clean = s => s.replace(/\s+/g, ' ').replace(/^[^A-Za-zÀ-ÿ0-9«]+/u, '').replace(/[\s▾👋]+$/u, '').trim();

export function lookup(text) {
  const k = clean(text);
  if (!k) return null;
  if (T[k]) return { en: T[k][0], tier: T[k][1] };
  for (const [rx, en, tier] of RX) if (rx.test(k)) return { en: k.replace(rx, en), tier };
  return null;
}
// How many subtitles are still showing at a level (for the "Ton niveau" card).
export function remaining(lvl) {
  const all = Object.values(T);
  return { now: all.filter(([, t]) => lvl <= t).length, total: all.length };
}

const SKIP = '.big-fr,.fr,.ex,.natural,.chat,.gl,.para,.reading,.guide,.slang,.fix,.feedback,textarea,input,select,svg,script,.en-sub,.toast,[data-nogloss]';
const ownText = el => [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join(' ');

// mode: 'auto' | 'always' | 'never'; lvl: numeric level 1..6
export function clear(root) { root.querySelectorAll('.en-sub').forEach(x => x.remove()); root.querySelectorAll('.en-sub-wrap').forEach(x => x.classList.remove('en-sub-wrap')); }
export function apply(root, mode, lvl) {
  if (mode === 'never') return;
  for (const el of root.querySelectorAll('*')) {
    if (el.querySelector(':scope > .en-sub') || el.closest(SKIP)) continue;
    const g = lookup(ownText(el));
    if (!g || (mode === 'auto' && lvl > g.tier)) continue;
    const cs = getComputedStyle(el);
    const inline = el.classList.contains('chip') || (cs.display === 'inline' && ownText(el.parentElement).trim() !== '');
    const span = document.createElement(inline ? 'i' : 'span');
    span.className = 'en-sub' + (span.tagName === 'I' ? ' en-sub-in' : '');
    span.textContent = span.tagName === 'I' ? ` · ${g.en}` : g.en;
    if (span.tagName === 'SPAN' && cs.display.includes('flex') && !cs.flexDirection.startsWith('column')) el.classList.add('en-sub-wrap');
    el.appendChild(span);
  }
}
