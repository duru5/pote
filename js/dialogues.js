// Offline conversations: pre-written, lightly branching. Each step: they say something,
// you try your own answer (optional), then pick one of 3. q: 2 = what a Parisian would say,
// 1 = understandable but stiff, 0 = wrong or awkward. r = how they react to that choice.
export const DIALOGUES = [
  {
    id: 'd1', title: 'Au comptoir', sub: 'Order at a busy bar', lvl: 'A2',
    steps: [
      { them: "Bonsoir ! Qu'est-ce que je vous sers ?", en: 'Evening! What can I get you?', opts: [
        { fr: "Bonsoir ! Une pinte de blonde, s'il vous plaît.", en: 'Evening! A pint of lager, please.', q: 2, why: 'Greeting back + order + s\'il vous plaît: perfect bar French.', r: 'Ça marche.' },
        { fr: "Je voudrais avoir une bière, s'il vous plaît.", en: 'I would like to have a beer, please.', q: 1, why: '"Je voudrais avoir" is textbook; just "une bière" or "une pinte" is how people order.', r: 'Pression ? Une demi ou une pinte ?' },
        { fr: 'Je suis une bière.', en: 'I am a beer.', q: 0, why: '"Je suis" = I am. In English "I\'ll have", in French you just name it: "Une bière, s\'il vous plaît."', r: '… Pardon ? Vous voulez une bière ?' },
      ] },
      { them: "Je vous mets ça sur une note ou vous réglez tout de suite ?", en: 'Shall I start a tab or are you paying now?', opts: [
        { fr: 'Je règle tout de suite, je peux payer par carte ?', en: "I'll pay now, can I pay by card?", q: 2, why: 'Reuses their verb (régler) and asks a natural follow-up.', r: 'Oui, sans contact, allez-y.' },
        { fr: 'Note, merci.', en: 'Tab, thanks.', q: 1, why: 'Understood, but a bit abrupt. "Mettez-le sur une note, merci" sounds friendlier.', r: "D'accord, c'est noté." },
        { fr: 'Je suis réglé.', en: 'I am settled.', q: 0, why: '"Je suis réglé" doesn\'t mean anything here. "Je règle" = I\'ll pay.', r: '… Vous payez maintenant, alors ?' },
      ] },
      { them: "Vous êtes pas d'ici, vous, non ?", en: "You're not from around here, are you?", opts: [
        { fr: "Non, je viens des États-Unis. Ça s'entend tant que ça ?", en: 'No, I\'m from the US. Is it that obvious?', q: 2, why: '"Ça s\'entend" = you can hear it. Answer + question back keeps the chat alive.', r: 'Un peu, mais vous vous débrouillez bien !' },
        { fr: 'Non. Je suis américain.', en: "No. I'm American.", q: 1, why: 'Fine, but it closes the conversation. Add a question back.', r: 'Ah, cool. Bonne soirée alors !' },
        { fr: 'Non, je suis pas de ici.', en: '(No, I\'m not from here.)', q: 0, why: '"de ici" → "d\'ici". French glues de + vowel together: d\'ici, d\'accord.', r: 'Ah, d\'accord. Bienvenue !' },
      ] },
      { them: "Vous êtes là pour longtemps ?", en: 'Are you here for long?', opts: [
        { fr: "Juste une semaine, malheureusement. Vous avez des bons plans dans le quartier ?", en: 'Just a week, sadly. Any good spots around here?', q: 2, why: '"Des bons plans" = good tips/spots. Super useful phrase.', r: 'Allez au Canal Saint-Martin, c\'est sympa le soir.' },
        { fr: "Une semaine.", en: 'A week.', q: 1, why: 'Correct and short. Fine at a busy bar!', r: 'Profitez bien alors.' },
        { fr: "Je suis ici pour sept jours de long.", en: '(literal: I am here for seven days of long.)', q: 0, why: 'Word-for-word English. "Pour une semaine" or "une petite semaine" is it.', r: '… Une semaine ? Ok, cool.' },
      ] },
      { them: "Allez, bonne soirée !", en: 'Right, have a good evening!', opts: [
        { fr: 'Merci, vous aussi ! À plus.', en: 'Thanks, you too! See you.', q: 2, why: '"Vous aussi" back + a casual "à plus".', r: '😊' },
        { fr: 'Bonne soirée à vous aussi.', en: 'Good evening to you too.', q: 2, why: 'Also perfect, slightly more polite.', r: '😊' },
        { fr: 'Bon soir !', en: 'Good evening! (as a greeting)', q: 1, why: '"Bonsoir" says hello. To wish a good evening when leaving: "Bonne soirée".', r: '😊' },
      ] },
    ],
  },
  {
    id: 'd2', title: 'En soirée', sub: 'Meet someone at a party', lvl: 'A2',
    steps: [
      { them: "Salut ! Moi c'est Léa. Tu connais Max comment ?", en: "Hi! I'm Léa. How do you know Max?", opts: [
        { fr: "Salut Léa ! Moi c'est Sam. On bosse ensemble, et toi ?", en: "Hi Léa! I'm Sam. We work together, and you?", q: 2, why: '"Moi c\'est…" mirrors her, "on bosse" is casual for "we work", and you ask back.', r: "Ah trop bien ! Moi on était à la fac ensemble." },
        { fr: "Bonjour. Je m'appelle Sam. Je travaille avec Max.", en: 'Hello. My name is Sam. I work with Max.', q: 1, why: 'Correct but textbook-stiff for a party. "Salut, moi c\'est…" fits better.', r: "Ah, d'accord. Enchantée !" },
        { fr: "Salut ! Je connais Max par le travail de moi.", en: '(Hi! I know Max by the work of me.)', q: 0, why: '"Le travail de moi" → "mon travail", or just "on bosse ensemble".', r: 'Ah… par ton travail ? Cool.' },
      ] },
      { them: "Et tu fais quoi dans la vie ?", en: 'So what do you do?', opts: [
        { fr: "Je bosse dans la tech. C'est cool mais ça prend la tête des fois.", en: "I work in tech. It's cool but it does my head in sometimes.", q: 2, why: '"Ça prend la tête" = it\'s exhausting/annoying. Adds personality.', r: 'Ah ouais, je vois le genre 😅' },
        { fr: "Je suis étudiant.", en: "I'm a student.", q: 1, why: 'Fine. Add one detail so she has something to bounce off.', r: 'Ah ouais ? Tu étudies quoi ?' },
        { fr: "Je fais un étudiant.", en: '(I make a student.)', q: 0, why: 'With jobs/status French uses être and no article: "Je suis étudiant."', r: '… Ah, tu es étudiant ?' },
      ] },
      { them: "T'as goûté le gâteau de Max ? Il est ouf.", en: "Have you tried Max's cake? It's insane.", opts: [
        { fr: "Pas encore, mais si tu dis qu'il est ouf, j'y vais direct !", en: "Not yet, but if you say it's insane, I'm going right now!", q: 2, why: 'Reuses her slang (ouf) and "direct" = right away. Very natural.', r: 'Ramène-m\'en une part au passage 😂' },
        { fr: "Non, je n'ai pas goûté.", en: "No, I haven't tasted.", q: 1, why: '"Goûter" needs an object here: "je l\'ai pas goûté" or just "pas encore".', r: 'Faut que tu goûtes !' },
        { fr: "Oui, il est fou, il a mangé beaucoup.", en: '(Yes, he is crazy, he ate a lot.)', q: 0, why: '"Il est ouf" was about the cake (= amazing), not Max.', r: '😂 Non, le gâteau est ouf, pas Max !' },
      ] },
      { them: "Tu fais quoi ce week-end ? On va peut-être à une expo.", en: "What are you up to this weekend? We might go to an exhibition.", opts: [
        { fr: "Rien de prévu ! Je veux bien venir si ça vous dérange pas.", en: "Nothing planned! I'd love to come if you don't mind.", q: 2, why: '"Je veux bien" = I\'d like to (softer than "je veux"). "Si ça vous dérange pas" = if you don\'t mind.', r: 'Grave, viens ! Je te file mon numéro.' },
        { fr: "Je ne sais pas. Peut-être.", en: "I don't know. Maybe.", q: 1, why: 'Correct, a bit closed. "Rien de prévu" invites more.', r: 'Ok, dis-moi si tu veux venir.' },
        { fr: "Je vais aller à aller avec vous.", en: '(I am going to go to go with you.)', q: 0, why: 'One "aller" is enough: "Je vais venir avec vous" or "Je viens avec vous".', r: '😄 Tu veux venir ? Avec plaisir.' },
      ] },
    ],
  },
  {
    id: 'd3', title: 'Perdu dans le métro', sub: 'Ask for directions', lvl: 'A2',
    steps: [
      { them: "Oui ? Je peux vous aider ?", en: 'Yes? Can I help you?', opts: [
        { fr: "Excusez-moi, je cherche la ligne 4, c'est par où ?", en: "Excuse me, I'm looking for line 4, which way is it?", q: 2, why: '"C\'est par où ?" = which way? Short and very Parisian.', r: 'Vous prenez le couloir à droite, puis vous suivez les panneaux.' },
        { fr: "Où est la ligne 4 ?", en: 'Where is line 4?', q: 1, why: 'Understood but a bit blunt. Start with "Excusez-moi".', r: 'Euh… par là, à droite.' },
        { fr: "Je suis perdu, aide-moi la ligne 4.", en: '(I\'m lost, help me the line 4.)', q: 0, why: 'Use vous with strangers and a full question: "Vous pourriez m\'aider ? Je cherche la ligne 4."', r: 'La ligne 4 ? C\'est à droite.' },
      ] },
      { them: "Vous allez où exactement ?", en: 'Where are you going exactly?', opts: [
        { fr: "À Saint-Germain. C'est direct ou il faut changer ?", en: 'To Saint-Germain. Is it direct or do I have to change?', q: 2, why: '"Il faut changer ?" = do I need to change trains? Essential metro phrase.', r: "C'est direct, sept ou huit stations." },
        { fr: "Je vais à Saint-Germain.", en: "I'm going to Saint-Germain.", q: 2, why: 'Perfectly fine.', r: 'Ah, c\'est direct avec la 4.' },
        { fr: "Je vais en Saint-Germain.", en: '(I go in Saint-Germain.)', q: 0, why: 'Cities/places: "à". "En" is for feminine countries (en France).', r: 'À Saint-Germain ? C\'est direct.' },
      ] },
      { them: "Par contre, y a des travaux ce week-end, ça risque d'être bondé.", en: "But there's work on the line this weekend, it might be packed.", opts: [
        { fr: "Ah mince ! Bon, tant pis, merci beaucoup !", en: 'Oh shoot! Oh well, thanks a lot!', q: 2, why: '"Mince" = shoot (polite swear), "tant pis" = oh well.', r: 'Je vous en prie, bon courage !' },
        { fr: "Bondé ? Ça veut dire quoi ?", en: 'Packed? What does that mean?', q: 2, why: 'Asking is always a good move. "Ça veut dire quoi ?" is the most useful question there is.', r: 'Bondé, ça veut dire plein de monde, blindé.' },
        { fr: "Oui, merci, au revoir.", en: 'Yes, thanks, goodbye.', q: 1, why: 'Polite, but did you understand? It\'s fine to ask!', r: 'Au revoir !' },
      ] },
    ],
  },
  {
    id: 'd4', title: 'Annuler par texto', sub: 'Cancel plans without being rude', lvl: 'A2+',
    steps: [
      { them: "Toujours ok pour ce soir ? 20h devant le ciné 🎬", en: 'Still on for tonight? 8pm outside the cinema', opts: [
        { fr: "Ah mince, je suis vraiment désolé mais je vais devoir annuler, je suis crevé 😩", en: "Ah shoot, really sorry but I'm going to have to cancel, I'm wiped out", q: 2, why: '"Je vais devoir annuler" (futur proche!) + "crevé" = exhausted. Apologetic and casual.', r: "Oh nooon 😢 Pas grave, repose-toi !" },
        { fr: "Non. Je ne peux pas venir.", en: "No. I can't come.", q: 1, why: 'Correct, but cold by text. Add a "désolé" and a reason.', r: "Ah… ok. Tout va bien ?" },
        { fr: "Je suis fatigué donc je reste à maison.", en: '(I am tired so I stay at house.)', q: 0, why: '"À la maison" needs the article. Also add an apology.', r: "Ok… repose-toi alors." },
      ] },
      { them: "On décale à quand alors ?", en: "So when shall we move it to?", opts: [
        { fr: "Samedi, ça te va ? Je t'invite pour me faire pardonner.", en: "Does Saturday work for you? My treat, to make it up to you.", q: 2, why: '"Ça te va ?" = does that work for you? "Pour me faire pardonner" = to make it up to you.', r: "Deal ! Samedi alors 😘" },
        { fr: "Peut-être la semaine prochaine.", en: 'Maybe next week.', q: 1, why: 'Vague. Propose a day: it shows you actually want to see them.', r: "Ok, dis-moi quand t'es dispo." },
        { fr: "On décale à samedi si tu es libre de toi.", en: '(We move to Saturday if you are free of you.)', q: 0, why: '"Si t\'es libre" is enough. No "de toi".', r: "Samedi ça marche 👍" },
      ] },
    ],
  },
  {
    id: 'd5', title: "L'addition entre potes", sub: 'Splitting the bill', lvl: 'B1',
    steps: [
      { them: "Bon, on fait comment pour l'addition ?", en: "Right, how are we doing the bill?", opts: [
        { fr: "On fait moitié-moitié ? Ou chacun paie ce qu'il a pris, comme tu veux.", en: "Split it half-half? Or everyone pays for what they had, up to you.", q: 2, why: '"Moitié-moitié" and "chacun paie ce qu\'il a pris" are the two classic options.', r: "Chacun sa part, j'ai pris qu'une salade 😅" },
        { fr: "Je paie tout !", en: "I'll pay for everything!", q: 1, why: 'Generous! Correct French. Expect a fight about it though 😄', r: "Quoi ? Non non, on partage !" },
        { fr: "Nous divisons le billet.", en: '(We divide the banknote.)', q: 0, why: '"Billet" = banknote/ticket. The bill is "l\'addition", and you "partage".', r: "Le billet ? Ah, l'addition ! On partage, ok." },
      ] },
      { them: "Je te fais un virement, t'as Lydia ou Wero ?", en: "I'll transfer you, do you have Lydia or Wero?", opts: [
        { fr: "J'ai Wero, vas-y envoie quand tu veux, y a pas d'urgence.", en: "I have Wero, send it whenever, no rush.", q: 2, why: '"Y a pas d\'urgence" = no rush. Lydia/Wero are what Venmo is in the US.', r: "Top, c'est envoyé !" },
        { fr: "C'est quoi Lydia ?", en: "What's Lydia?", q: 2, why: 'Good question! Lydia and Wero are French payment apps, like Venmo.', r: "C'est une appli pour s'envoyer des sous, comme Venmo." },
        { fr: "Tu peux me faire virement.", en: '(You can me make transfer.)', q: 1, why: 'Close! Needs the article: "Tu peux me faire un virement".', r: "Ok, je te fais un virement." },
      ] },
    ],
  },
];
