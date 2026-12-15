// Offline conversations: pre-written, lightly branching. Each step: they say something,
// you try your own answer (optional), then pick one of 3. q: 2 = what a Parisian would say,
// 1 = understandable but stiff, 0 = wrong or awkward. r = how they react to that choice.
export const DIALOGUES = [
  {
    id: 'd1', title: 'Au comptoir', sub: 'Pedir en un bar lleno', lvl: 'A2',
    steps: [
      { them: "Bonsoir ! Qu'est-ce que je vous sers ?", en: '¡Buenas noches! ¿Qué le sirvo?', opts: [
        { fr: "Bonsoir ! Une pinte de blonde, s'il vous plaît.", en: '¡Buenas noches! Una pinta de rubia, por favor.', q: 2, why: 'Devolver el saludo + pedir + s\'il vous plaît: francés de bar perfecto.', r: 'Ça marche.' },
        { fr: "Je voudrais avoir une bière, s'il vous plaît.", en: 'Quisiera tener una cerveza, por favor.', q: 1, why: '"Je voudrais avoir" es de libro; la gente pide diciendo solo "une bière" o "une pinte".', r: 'Pression ? Une demi ou une pinte ?' },
        { fr: 'Je suis une bière.', en: 'Soy una cerveza.', q: 0, why: '"Je suis" = soy. En español dirías "me da una…"; en francés solo la nombras: "Une bière, s\'il vous plaît."', r: '… Pardon ? Vous voulez une bière ?' },
      ] },
      { them: "Je vous mets ça sur une note ou vous réglez tout de suite ?", en: '¿Le abro una cuenta o paga de una vez?', opts: [
        { fr: 'Je règle tout de suite, je peux payer par carte ?', en: "Pago de una vez, ¿puedo pagar con tarjeta?", q: 2, why: 'Reutiliza su verbo (régler) y hace una pregunta natural.', r: 'Oui, sans contact, allez-y.' },
        { fr: 'Note, merci.', en: 'Cuenta, gracias.', q: 1, why: 'Se entiende, pero un poco seco. "Mettez-le sur une note, merci" suena más amable.', r: "D'accord, c'est noté." },
        { fr: 'Je suis réglé.', en: 'Estoy arreglado.', q: 0, why: '"Je suis réglé" no significa nada aquí. "Je règle" = pago yo.', r: '… Vous payez maintenant, alors ?' },
      ] },
      { them: "Vous êtes pas d'ici, vous, non ?", en: "Usted no es de aquí, ¿verdad?", opts: [
        { fr: "Non, je viens des États-Unis. Ça s'entend tant que ça ?", en: 'No, soy de Estados Unidos. ¿Tanto se nota?', q: 2, why: '"Ça s\'entend" = se nota al oírte. Responder + devolver una pregunta mantiene viva la plática.', r: 'Un peu, mais vous vous débrouillez bien !' },
        { fr: 'Non. Je suis américain.', en: "No. Soy estadounidense.", q: 1, why: 'Bien, pero cierra la conversación. Devuelve una pregunta.', r: 'Ah, cool. Bonne soirée alors !' },
        { fr: 'Non, je suis pas de ici.', en: '(No, no soy de aquí.)', q: 0, why: '"de ici" → "d\'ici". El francés pega de + vocal: d\'ici, d\'accord.', r: 'Ah, d\'accord. Bienvenue !' },
      ] },
      { them: "Vous êtes là pour longtemps ?", en: '¿Se queda mucho tiempo?', opts: [
        { fr: "Juste une semaine, malheureusement. Vous avez des bons plans dans le quartier ?", en: 'Solo una semana, por desgracia. ¿Tiene buenos lugares por aquí que me recomiende?', q: 2, why: '"Des bons plans" = buenos tips/lugares. Frase súper útil.', r: 'Allez au Canal Saint-Martin, c\'est sympa le soir.' },
        { fr: "Une semaine.", en: 'Una semana.', q: 1, why: 'Correcto y corto. ¡En un bar lleno está bien!', r: 'Profitez bien alors.' },
        { fr: "Je suis ici pour sept jours de long.", en: '(literal: estoy aquí por siete días de largo.)', q: 0, why: 'Traducción palabra por palabra. Lo correcto es "pour une semaine" o "une petite semaine".', r: '… Une semaine ? Ok, cool.' },
      ] },
      { them: "Allez, bonne soirée !", en: 'Bueno, ¡que tenga buena noche!', opts: [
        { fr: 'Merci, vous aussi ! À plus.', en: '¡Gracias, igualmente! Nos vemos.', q: 2, why: '"Vous aussi" de vuelta + un "à plus" casual.', r: '😊' },
        { fr: 'Bonne soirée à vous aussi.', en: 'Buena noche para usted también.', q: 2, why: 'También perfecto, un poco más formal.', r: '😊' },
        { fr: 'Bon soir !', en: '¡Buenas noches! (como saludo)', q: 1, why: '"Bonsoir" es para saludar. Para desear buena noche al irte: "Bonne soirée".', r: '😊' },
      ] },
    ],
  },
  {
    id: 'd2', title: 'En soirée', sub: 'Conocer a alguien en una fiesta', lvl: 'A2',
    steps: [
      { them: "Salut ! Moi c'est Léa. Tu connais Max comment ?", en: "¡Hola! Soy Léa. ¿De dónde conoces a Max?", opts: [
        { fr: "Salut Léa ! Moi c'est Sam. On bosse ensemble, et toi ?", en: "¡Hola Léa! Yo soy Sam. Trabajamos juntos, ¿y tú?", q: 2, why: '"Moi c\'est…" le hace espejo, "on bosse" es casual para "trabajamos", y le devuelves la pregunta.', r: "Ah trop bien ! Moi on était à la fac ensemble." },
        { fr: "Bonjour. Je m'appelle Sam. Je travaille avec Max.", en: 'Buenas tardes. Mi nombre es Sam. Trabajo con Max.', q: 1, why: 'Correcto pero acartonado para una fiesta. "Salut, moi c\'est…" queda mejor.', r: "Ah, d'accord. Enchantée !" },
        { fr: "Salut ! Je connais Max par le travail de moi.", en: '(¡Hola! Conozco a Max por el trabajo de mí.)', q: 0, why: '"Le travail de moi" → "mon travail", o simplemente "on bosse ensemble".', r: 'Ah… par ton travail ? Cool.' },
      ] },
      { them: "Et tu fais quoi dans la vie ?", en: '¿Y a qué te dedicas?', opts: [
        { fr: "Je bosse dans la tech. C'est cool mais ça prend la tête des fois.", en: "Trabajo en tech. Está padre pero a veces me agobia.", q: 2, why: '"Ça prend la tête" = agobia, cansa. Le da personalidad.', r: 'Ah ouais, je vois le genre 😅' },
        { fr: "Je suis étudiant.", en: "Soy estudiante.", q: 1, why: 'Bien. Agrega un detalle para que ella tenga de dónde agarrarse.', r: 'Ah ouais ? Tu étudies quoi ?' },
        { fr: "Je fais un étudiant.", en: '(Hago un estudiante.)', q: 0, why: 'Con profesiones el francés usa être y sin artículo: "Je suis étudiant."', r: '… Ah, tu es étudiant ?' },
      ] },
      { them: "T'as goûté le gâteau de Max ? Il est ouf.", en: "¿Ya probaste el pastel de Max? Está de locos.", opts: [
        { fr: "Pas encore, mais si tu dis qu'il est ouf, j'y vais direct !", en: "Todavía no, pero si dices que está de locos, ¡voy ahorita mismo!", q: 2, why: 'Reutiliza su argot (ouf) y "direct" = ahorita mismo. Muy natural.', r: 'Ramène-m\'en une part au passage 😂' },
        { fr: "Non, je n'ai pas goûté.", en: "No, no he probado.", q: 1, why: 'Aquí "goûter" necesita objeto: "je l\'ai pas goûté" o simplemente "pas encore".', r: 'Faut que tu goûtes !' },
        { fr: "Oui, il est fou, il a mangé beaucoup.", en: '(Sí, está loco, comió mucho.)', q: 0, why: '"Il est ouf" hablaba del pastel (= buenísimo), no de Max.', r: '😂 Non, le gâteau est ouf, pas Max !' },
      ] },
      { them: "Tu fais quoi ce week-end ? On va peut-être à une expo.", en: "¿Qué haces este fin? A lo mejor vamos a una expo.", opts: [
        { fr: "Rien de prévu ! Je veux bien venir si ça vous dérange pas.", en: "¡Nada planeado! Me encantaría ir si no les molesta.", q: 2, why: '"Je veux bien" = con gusto (más suave que "je veux"). "Si ça vous dérange pas" = si no les molesta.', r: 'Grave, viens ! Je te file mon numéro.' },
        { fr: "Je ne sais pas. Peut-être.", en: "No sé. Tal vez.", q: 1, why: 'Correcto, un poco cerrado. "Rien de prévu" invita a más.', r: 'Ok, dis-moi si tu veux venir.' },
        { fr: "Je vais aller à aller avec vous.", en: '(Voy a ir a ir con ustedes.)', q: 0, why: 'Con un "aller" basta: "Je vais venir avec vous" o "Je viens avec vous".', r: '😄 Tu veux venir ? Avec plaisir.' },
      ] },
    ],
  },
  {
    id: 'd3', title: 'Perdu dans le métro', sub: 'Pedir indicaciones', lvl: 'A2',
    steps: [
      { them: "Oui ? Je peux vous aider ?", en: '¿Sí? ¿Le puedo ayudar?', opts: [
        { fr: "Excusez-moi, je cherche la ligne 4, c'est par où ?", en: "Disculpe, estoy buscando la línea 4, ¿por dónde es?", q: 2, why: '"C\'est par où ?" = ¿por dónde es? Corto y muy parisino.', r: 'Vous prenez le couloir à droite, puis vous suivez les panneaux.' },
        { fr: "Où est la ligne 4 ?", en: '¿Dónde está la línea 4?', q: 1, why: 'Se entiende pero un poco brusco. Empieza con "Excusez-moi".', r: 'Euh… par là, à droite.' },
        { fr: "Je suis perdu, aide-moi la ligne 4.", en: '(Estoy perdido, ayúdeme la línea 4.)', q: 0, why: 'Usa vous con desconocidos y una pregunta completa: "Vous pourriez m\'aider ? Je cherche la ligne 4."', r: 'La ligne 4 ? C\'est à droite.' },
      ] },
      { them: "Vous allez où exactement ?", en: '¿A dónde va exactamente?', opts: [
        { fr: "À Saint-Germain. C'est direct ou il faut changer ?", en: 'A Saint-Germain. ¿Es directo o tengo que transbordar?', q: 2, why: '"Il faut changer ?" = ¿hay que transbordar? Frase esencial del metro.', r: "C'est direct, sept ou huit stations." },
        { fr: "Je vais à Saint-Germain.", en: "Voy a Saint-Germain.", q: 2, why: 'Perfectamente bien.', r: 'Ah, c\'est direct avec la 4.' },
        { fr: "Je vais en Saint-Germain.", en: '(Voy en Saint-Germain.)', q: 0, why: 'Ciudades/lugares: "à". "En" es para países femeninos (en France).', r: 'À Saint-Germain ? C\'est direct.' },
      ] },
      { them: "Par contre, y a des travaux ce week-end, ça risque d'être bondé.", en: "Pero este fin hay obras en la línea, puede que esté a reventar.", opts: [
        { fr: "Ah mince ! Bon, tant pis, merci beaucoup !", en: '¡Ay, chin! Ni modo, ¡muchas gracias!', q: 2, why: '"Mince" = chin (grosería educada), "tant pis" = ni modo.', r: 'Je vous en prie, bon courage !' },
        { fr: "Bondé ? Ça veut dire quoi ?", en: '¿A reventar? ¿Qué quiere decir?', q: 2, why: 'Preguntar siempre es buena idea. "Ça veut dire quoi ?" es la pregunta más útil que existe.', r: 'Bondé, ça veut dire plein de monde, blindé.' },
        { fr: "Oui, merci, au revoir.", en: 'Sí, gracias, adiós.', q: 1, why: 'Educado, pero ¿entendiste? ¡Está bien preguntar!', r: 'Au revoir !' },
      ] },
    ],
  },
  {
    id: 'd4', title: 'Annuler par texto', sub: 'Cancelar planes sin quedar mal', lvl: 'A2+',
    steps: [
      { them: "Toujours ok pour ce soir ? 20h devant le ciné 🎬", en: '¿Sigue en pie lo de hoy? 8 pm afuera del cine', opts: [
        { fr: "Ah mince, je suis vraiment désolé mais je vais devoir annuler, je suis crevé 😩", en: "Ay chin, perdón de verdad pero voy a tener que cancelar, estoy muerto", q: 2, why: '"Je vais devoir annuler" (¡futur proche!) + "crevé" = agotado. Apenado y casual.', r: "Oh nooon 😢 Pas grave, repose-toi !" },
        { fr: "Non. Je ne peux pas venir.", en: "No. No puedo ir.", q: 1, why: 'Correcto, pero frío por mensaje. Agrega un "désolé" y una razón.', r: "Ah… ok. Tout va bien ?" },
        { fr: "Je suis fatigué donc je reste à maison.", en: '(Estoy cansado entonces me quedo en casa.)', q: 0, why: '"À la maison" necesita el artículo. Y agrega una disculpa.', r: "Ok… repose-toi alors." },
      ] },
      { them: "On décale à quand alors ?", en: "¿Entonces para cuándo lo movemos?", opts: [
        { fr: "Samedi, ça te va ? Je t'invite pour me faire pardonner.", en: "¿Te va el sábado? Yo invito, para compensarte.", q: 2, why: '"Ça te va ?" = ¿te va? "Pour me faire pardonner" = para compensarte.', r: "Deal ! Samedi alors 😘" },
        { fr: "Peut-être la semaine prochaine.", en: 'Tal vez la próxima semana.', q: 1, why: 'Vago. Propón un día: demuestra que de verdad quieres verlos.', r: "Ok, dis-moi quand t'es dispo." },
        { fr: "On décale à samedi si tu es libre de toi.", en: '(Movemos al sábado si estás libre de ti.)', q: 0, why: 'Con "si t\'es libre" basta. Sin "de toi".', r: "Samedi ça marche 👍" },
      ] },
    ],
  },
  {
    id: 'd5', title: "L'addition entre potes", sub: 'Dividir la cuenta', lvl: 'B1',
    steps: [
      { them: "Bon, on fait comment pour l'addition ?", en: "Bueno, ¿cómo le hacemos con la cuenta?", opts: [
        { fr: "On fait moitié-moitié ? Ou chacun paie ce qu'il a pris, comme tu veux.", en: "¿Mitad y mitad? O cada quien paga lo suyo, como quieras.", q: 2, why: '"Moitié-moitié" y "chacun paie ce qu\'il a pris" son las dos opciones clásicas.', r: "Chacun sa part, j'ai pris qu'une salade 😅" },
        { fr: "Je paie tout !", en: "¡Yo invito todo!", q: 1, why: '¡Qué generoso! Francés correcto. Eso sí, prepárate para que se peleen por pagar 😄', r: "Quoi ? Non non, on partage !" },
        { fr: "Nous divisons le billet.", en: '(Dividimos el billete.)', q: 0, why: '"Billet" = billete/boleto. La cuenta es "l\'addition", y se "partage".', r: "Le billet ? Ah, l'addition ! On partage, ok." },
      ] },
      { them: "Je te fais un virement, t'as Lydia ou Wero ?", en: "Te transfiero, ¿tienes Lydia o Wero?", opts: [
        { fr: "J'ai Wero, vas-y envoie quand tu veux, y a pas d'urgence.", en: "Tengo Wero, mándalo cuando quieras, sin prisa.", q: 2, why: '"Y a pas d\'urgence" = sin prisa. Lydia/Wero son las apps de pago entre amigos en Francia.', r: "Top, c'est envoyé !" },
        { fr: "C'est quoi Lydia ?", en: "¿Qué es Lydia?", q: 2, why: '¡Buena pregunta! Lydia y Wero son apps francesas para mandarse dinero, como una transferencia instantánea.', r: "C'est une appli pour s'envoyer des sous, comme Venmo." },
        { fr: "Tu peux me faire virement.", en: '(Puedes me hacer transferencia.)', q: 1, why: '¡Casi! Falta el artículo: "Tu peux me faire un virement".', r: "Ok, je te fais un virement." },
      ] },
    ],
  },
];
