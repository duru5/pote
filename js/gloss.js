// English subtitles for the app's own French (titles, buttons, instructions).
// Each entry fades once your level (from Le Bilan) reaches its tier:
//   1 → gone at A2 (the very basic words)   2 → gone at B1   3 → gone at B2 (longer sentences)
// Learning content (vocab, readings, chats) is never glossed here: that's what you're learning.

const T = {
  // tabs & navigation
  "Aujourd'hui": ['Today', 1], 'Brouillon': ['Draft / journal', 2], 'Leçons': ['Lessons', 1], 'Moi': ['Me', 1],
  'Réglages': ['Settings', 2], 'Retour': ['Back', 1], 'Suivant': ['Next', 1], 'Voir': ['Show', 1], 'Passer': ['Skip', 2],
  'Session': ['Session', 1], 'Bravo': ['Well done', 1], 'Oups.': ['Oops.', 1], 'Ajouter': ['Add', 1], 'Supprimer': ['Delete', 2],
  'Copier': ['Copy', 2], 'Exporter': ['Export', 1], 'Importer': ['Import', 1], 'Tester': ['Test', 1], 'Détails': ['Details', 1],
  'Recommencer': ['Start over', 2], 'Réessaie': ['Try again', 2], 'Vérifier': ['Check', 2], "C'est parti": ["Let's go", 2],
  // home
  "T'as combien de temps ?": ['How much time have you got?', 2], 'min · vite fait': ['quick one', 2], 'min · tranquille': ['easy pace', 2], 'min · motivé': ['motivated', 2],
  'courant': ['standard', 2], 'familier': ['casual', 2], 'argot': ['slang', 2], 'vulgaire': ['vulgar', 2], 'très vulgaire': ['very vulgar', 2],
  'Mot du jour': ['Word of the day', 1], 'Cette semaine': ['This week', 1], 'Discuter': ['Chat', 2], 'Conversations simulées': ['Role-play conversations', 2],
  'Lire': ['Read', 1], 'Histoires & textos': ['Stories & texts', 2], 'Bilan': ['Weekly check-in', 2], 'Le Bilan': ['The weekly check-in', 2],
  'Ton niveau, chaque semaine': ['Your level, every week', 2], 'Écris n\'importe comment': ['Write however you can', 2], 'dispo': ['ready', 2],
  'Nouveau ici ?': ['New here?', 1], '2 minutes pour comprendre comment tirer le max de Pote.': ['2 minutes to learn how to get the most out of Pote.', 3],
  'Lire le guide': ['Read the guide', 1], 'Pas de série à tenir. Reviens quand t\'as 2 minutes.': ['No streak to keep. Come back when you have 2 minutes.', 3],
  '✓ dans ton deck': ['in your deck', 2], 'dans ton deck': ['in your deck', 2], 'Ajouter à mon deck': ['Add to my deck', 2],
  'Mode hors ligne': ['Offline mode', 2], 'Hors ligne': ['Offline', 2], 'Plus de crédits API': ['Out of API credits', 2],
  'Ta clé API a expiré': ['Your API key has expired', 2], 'Ta clé API ne marche plus': ['Your API key stopped working', 2],
  'Quand expire ta clé API ? Je te préviendrai.': ["When does your API key expire? I'll remind you.", 3], 'Branche ton pote': ['Connect your buddy (add the API key)', 2],
  'Sans clé API': ['Without an API key', 2], 'Branche Claude d\'abord.': ['Connect Claude first.', 2],
  // session drills
  'Tu te souviens ?': ['Remember this?', 2], 'À toi de le dire': ['Your turn to say it', 2], 'Nouveau': ['New', 1], 'Comment on dit ?': ['How do you say it?', 2],
  'Écoute': ['Listen', 1], 'Corrige-toi': ['Fix your mistake', 2], 'Leçon perso': ['From your mistakes', 2], 'Grammaire de poche': ['Pocket grammar', 2], 'Répète': ['Repeat', 1],
  'Ça veut dire quoi ?': ['What does it mean?', 2], 'Ça veut dire…': ['It means…', 2], 'Comment tu dis :': ['How do you say:', 2],
  'Dans ma tête': ['Said it in my head', 2], 'Dis-le': ['Say it', 1], 'Je connaissais': ['I already knew it', 2], 'Nouveau pour moi': ['New to me', 2], 'Je la connais déjà': ['I already know it', 2], "Je l'apprends": ["I'll learn it", 2], 'Complète la phrase :': ['Fill in the blank:', 2], 'Complète la conversation :': ['Finish the conversation:', 2], 'Comment tu dis en français :': ['How do you say it in French:', 2], 'Choisis': ['Pick one', 1], 'Écris-le': ['Type it', 1], 'Plus tard': ['Later', 1], "C'est parti": ["Let's go", 1], 'Tes réponses': ['Your answers', 1], 'Tes mots': ['Your words', 1],
  'Pas pour moi — ne plus me le montrer': ['Not for me — never show it again', 3], 'Raté': ['Missed', 2], 'Dur': ['Hard', 1], 'Bien': ['Good', 1], 'Facile': ['Easy', 1],
  'Tu avais écrit :': ['You had written:', 2], 'Corrige-le.': ['Fix it.', 2], 'Écoute et écris ce que t\'entends.': ['Listen and type what you hear.', 3],
  'Écoute et choisis le sens.': ['Listen and pick the meaning.', 3], 'Écoute, puis répète à voix haute.': ['Listen, then repeat out loud.', 3],
  'Écouter': ['Listen', 1], 'Lentement': ['Slowly', 2], 'Un indice ?': ['A hint?', 2], 'Voir la réponse': ['Show the answer', 2],
  'Comme un Parisien :': ['Like a Parisian:', 2], 'Je l\'avais': ['I had it', 2], 'Pote réfléchit…': ['Pote is thinking…', 2],
  'Les mots soulignés n\'ont pas été reconnus. Réessaie en articulant.': ["The underlined words weren't recognised. Try again, articulating.", 3],
  'Encore': ['Again', 1],
  // journal
  'Écrire un brouillon': ['Write a draft', 2], 'Tes brouillons': ['Your drafts', 2], 'Envoyer à Pote': ['Send to Pote', 2],
  'Écris comme tu peux, même en mélangeant. Touche « EN » pour traduire.': ['Write however you can, even mixing languages. Tap “EN” to translate.', 3],
  '3 à 5 phrases. Mélange si tu bloques.': ['3 to 5 sentences. Mix languages if you get stuck.', 3], 'Aide-moi': ['Help me', 1],
  'Aide-moi à réfléchir': ['Help me think it through', 2], 'Corrige-moi': ['Correct me', 2], 'Réfléchis d\'abord…': ['Think first…', 2],
  'Pote lit ton brouillon…': ['Pote is reading your draft…', 2], 'Ce qui a marché': ['What worked', 2], 'Corrections': ['Corrections', 1],
  'Version naturelle :': ['Natural version:', 2], 'Correct': ['Correct', 1], 'Naturel (à l\'oral)': ['Natural (spoken)', 2], 'Par texto': ['By text message', 2],
  'Voir les versions': ['See the versions', 2], 'Phrases à voler': ['Phrases to steal', 2], 'Ce que t\'as écrit': ['What you wrote', 2],
  'En attente': ['Waiting (no connection)', 2], 'Corriger maintenant': ['Correct it now', 2],
  'Pote corrigera ce brouillon automatiquement dès que t\'auras du réseau.': ["Pote will correct this draft automatically as soon as you have signal.", 3],
  'Elle sera corrigée automatiquement dès que t\'auras du réseau.': ["It'll be graded automatically as soon as you have signal.", 3],
  // lessons
  'Lecture': ['Reading', 1], 'Les essentiels': ['The essentials', 2], 'Argot & verlan': ['Slang & verlan', 2], 'Gros mots': ['Swear words', 2],
  'Mon deck': ['My deck', 1], 'Quand, comment, à qui': ['When, how, to whom', 2], 'Pour quand t\'as 10–15 minutes.': ['For when you have 10–15 minutes.', 3],
  'Nouvelle histoire': ['New story', 1], 'Touche un mot souligné pour la traduction.': ['Tap an underlined word for its translation.', 3],
  'T\'as compris ?': ['Did you get it?', 2], 'Tout ajouter à mon deck': ['Add all to my deck', 2], 'Terminer & débrief': ['Finish & debrief', 2],
  'Débrief': ['Debrief', 1], 'avec Pote en personnage': ['with Pote in character', 2], 'Ton objectif :': ['Your goal:', 2],
  'Une question rapide ?': ['A quick question?', 2], 'Traduction': ['Translation', 1], 'Vocabulaire': ['Vocabulary', 1],
  'À reconnaître': ['To recognise', 2], 'à reconnaître': ['to recognise', 2], 'À dire': ['To say', 2], 'à dire': ['to say', 2], 'erreur': ['mistake', 2],
  'Erreurs': ['Mistakes', 2], 'À garder': ['Keep', 2], 'À retravailler': ['Work on', 2],
  // bilan & me
  'Ton check-in de la semaine': ['Your weekly check-in', 2], 'Ton bilan': ['Your check-in results', 2], 'Tes 3 points à travailler': ['Your 3 things to work on', 2],
  'Tes réponses': ['Your answers', 2], 'Partie écrite en attente': ['Written part pending', 2], 'Niveau': ['Level', 1], 'Activités': ['Activities', 1],
  'Tes erreurs fréquentes': ['Your frequent mistakes', 2], 'Voir les dernières': ['See the latest', 2], 'Ton niveau': ['Your level', 1],
  'Fais ton premier bilan pour savoir où t\'en es.': ['Do your first check-in to find out where you are.', 3],
  'Rien encore. Écris un brouillon et Pote commencera à repérer tes habitudes.': ['Nothing yet. Write a draft and Pote will start spotting your habits.', 3],
  'Rien pour l\'instant. Ajoute des mots depuis Leçons !': ['Nothing yet. Add words from Lessons!', 3],
  '3 phrases à traduire + 1 à écrire': ['3 sentences to translate + 1 to write', 3], '60 secondes chacune': ['60 seconds each', 2],
  '4 écoutes': ['4 listening clips', 2], '5 expressions': ['5 expressions', 1], '1 petit texte': ['1 short text', 2], '3 façons de le dire': ['3 ways to say it', 2],
  // settings
  'Clé API Claude': ['Claude API key', 1], 'Ton prénom': ['Your first name', 2], 'Quelques infos sur toi (pour des exemples perso)': ['A bit about you (for personal examples)', 3],
  'Voix': ['Voice', 1], 'Voix française': ['French voice', 1], 'Vitesse :': ['Speed:', 2], 'Tester la voix': ['Test the voice', 1],
  'Argot & gros mots dans les exercices': ['Slang & swearing in exercises', 2], 'Familier seulement': ['Casual only', 2], 'Tout (même les insultes)': ['Everything (even insults)', 2],
  'Rappels (notifications)': ['Reminders (notifications)', 1], 'Activer les rappels': ['Turn on reminders', 2], 'Mes données': ['My data', 1],
  'Tout est stocké sur ce téléphone. Exporte de temps en temps pour une sauvegarde.': ['Everything is stored on this phone. Export now and then as a backup.', 3],
  'Tout effacer': ['Erase everything', 2], 'Le guide': ['The guide', 1], 'Le guide de Pote': ["Pote's guide", 1], 'Automatique': ['Automatic', 1],
  'Ta clé expire le… (je te préviens 5 jours avant)': ['Your key expires on… (I\'ll warn you 5 days before)', 3],
  'Traductions anglaises': ['English subtitles', 1], 'Selon mon niveau': ['Based on my level', 2], 'Toujours': ['Always', 1], 'Jamais': ['Never', 1],
  'Pas trouvé': ['Not found', 2], 'Commencer le bilan': ['Start the check-in', 2], 'Refaire le bilan': ['Redo the check-in', 2],
  'Ton test de niveau : ~8 min, une fois par semaine.': ['Your level test: ~8 min, once a week.', 3], 'Sous-titres anglais': ['English subtitles', 1],
  'Nouveau niveau !': ['New level!', 1], 'Pas encore mesuré': ['Not measured yet', 2], 'Cartes': ['Cards', 1],
  'Compréhension': ['Comprehension', 1], 'Vocab & argot': ['Vocab & slang', 2], 'Expression': ['Speaking & writing', 2], 'Historique': ['History', 1],
  // v1.4
  'Entraînement': ['Training', 1], '60 secondes': ['60 seconds', 1], 'Écoute du jour': ['Daily listening', 2], 'Du vrai français': ['Real French', 2],
  'Kit situation': ['Situation kit', 1], 'Prépare un moment': ['Prep for a real moment', 2], 'Dialogues': ['Dialogues', 1], 'Sans internet': ['No internet needed', 2], 'sans internet': ['no internet needed', 2],
  'Ta réponse ?': ['Your answer?', 2], 'Voir les choix': ['See the options', 2], 'Choisis': ['Pick one', 1], 'Nickel !': ['Spot on!', 2], 'Ça passe, mais…': ['That works, but…', 2], 'Aïe.': ['Ouch.', 1], 'Fini !': ['Done!', 1],
  'Temps': ['Tenses', 1], "C'est parti · 60 s": ["Let's go · 60 s", 2], 'Les 20 verbes': ['The 20 verbs', 1],
  'Tes progrès': ['Your progress', 1], 'Minutes par semaine': ['Minutes per week', 1], 'Mots ajoutés au deck': ['Words added to the deck', 2],
  "Erreurs : 2 dernières semaines vs 2 d'avant": ['Mistakes: last 2 weeks vs the 2 before', 3], 'Coût API': ['API cost', 1], 'estimation': ['estimate', 1], 'Ce mois-ci': ['This month', 1], 'Mois dernier': ['Last month', 1],
  'On va te demander': ['They will ask you', 2], 'Bon à savoir': ['Good to know', 2], 'Répète la scène': ['Rehearse the scene', 2], 'Appel': ['Call', 1], 'Supprimer ce kit': ['Delete this kit', 2],
  "C'est quoi, la situation ?": ["What's the situation?", 2], 'Quand ? (optionnel)': ['When? (optional)', 2], 'Prépare-moi un kit': ['Make me a kit', 2], 'Mes kits': ['My kits', 1],
  'Une réponse possible': ['A possible answer', 2], 'Comment écouter': ['How to listen', 2], "T'as compris quoi ?": ['What did you get?', 2],
  'Qui parle, de quoi ? (en français si tu peux)': ['Who is talking, about what? (in French if you can)', 3], 'Des mots ou expressions entendus': ['Words or phrases you heard', 2],
  'Enregistrer': ['Save', 1], 'Corriger en brouillon': ['Get it corrected as a draft', 2], 'Sauvegarde de la semaine': ['Weekly backup', 2], 'Sauvegarder': ['Back up', 1],
  'Lecture automatique': ['Auto-play audio', 1], 'Rappels intelligents': ['Smart reminders', 2], 'Coût API': ['API cost', 3], 'Autres chaînes': ['Other channels', 2], 'clips courts': ['short clips', 2], 'Un sujet précis ?': ['A specific topic?', 2], 'Ouvrir les Shorts': ['Open the Shorts', 2], 'pour apprenants': ['for learners', 2], 'vrais Français': ['real French people', 2], 'Histoire du jour': ['Story of the day', 2], 'Histoires précédentes': ['Previous stories', 2], 'Ajoutés à ton deck': ['Added to your deck', 2], "J'ai fini ✓": ['Done ✓', 1], 'Traduire & ajouter': ['Translate & add', 2], 'Retirer': ['Remove', 2], '+ Ajouter': ['+ Add', 1], 'Ce mois-ci': ['This month', 2], 'Mois dernier': ['Last month', 2], '7 derniers jours': ['Last 7 days', 2], 'Ce mois-ci, par activité': ['This month, by activity', 2], 'fin du mois': ['end of month', 2], 'Indice ?': ['Hint?', 2], 'Corrige la partie surlignée': ['Fix the highlighted part', 2], 'Pote te corrige': ['Pote corrects you', 2], 'Envoyer': ['Send', 1],  'Sauvegarde auto sur GitHub': ['Automatic backup to GitHub', 2], 'Sauvegarder maintenant': ['Back up now', 2], 'Restaurer depuis GitHub': ['Restore from GitHub', 2], 'Synchroniser': ['Sync', 1], 'Pause (vacances)': ['Pause (holidays)', 1], 'Mode appel': ['Call mode', 1], 'Mode texte': ['Text mode', 1], 'Appuie et parle': ['Tap and talk', 2], 'Pote prépare ton kit…': ['Pote is building your kit…', 2],
};
const RX = [
  [/^Ouvrir \((.*)\)$/, 'Open ($1)', 1],
  [/^Encore (\d+) min$/, 'Another $1 min', 1], [/^(\d+) phrases toutes faites$/, '$1 ready-made phrases', 2], [/^(\d+) cartes$/, '$1 cards', 1],
[/^(\d+) expressions$/, '$1 expressions', 1], [/^Salut(.*)$/, 'Hi$1', 1],
  [/^(\d+) à revoir maintenant/, '$1 due for review now', 2], [/^prochain dans (\d+) j$/, 'next one in $1 days', 2],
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
