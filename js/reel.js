// "Vrai français": the same sentence the way a book writes it, the way people say it, and the way it comes out fast.
// say = a spelling the phone's voice reads like the fast version. wrong = believable wrong meanings.
const R = (id, clear, mid, real, say, es, wrong, note) => ({ id, clear, mid, real, say: say || real, es, wrong, note });
export const REEL = [
  R('r1', 'Je ne sais pas.', "J'sais pas.", 'Chépa.', 'chépa', 'No sé.', ['No está.', 'No es eso.', 'Ya no más.'], '« Je » + « s » suena « ch »: j\'sais → chais.'),
  R('r2', 'Je suis fatigué.', "J'suis fatigué.", 'Chuis fatigué.', '', 'Estoy cansado.', ['Está cansado.', 'Estás cansado.', 'Estaba cansado.'], '« Je suis » casi siempre suena « chuis ».'),
  R('r3', "Il n'y a pas de problème.", 'Y a pas de problème.', "Y a pas d'problème.", "ya pas d'problème", 'No hay problema.', ['Hay un problema.', 'No es mi problema.', 'Ya no hay problema.'], '« Il n\'y a pas » se queda en « y a pas ».'),
  R('r4', "Qu'est-ce que tu fais ?", "Qu'est-c'que tu fais ?", 'Kess tu fais ?', 'quesse tu fais ?', '¿Qué haces?', ['¿Qué hiciste?', '¿Quién eres?', '¿Dónde estás?'], '« Qu\'est-ce que » se aplasta hasta « kess ».'),
  R('r5', "Qu'est-ce que tu as dit ?", "Qu'est-c'que t'as dit ?", "Kess t'as dit ?", "quesse t'as dit ?", '¿Qué dijiste?', ['¿Qué dices?', '¿Qué hiciste?', '¿Quién lo dijo?'], '« Tu as » → « t\'as ».'),
  R('r6', "Il faut que j'y aille.", "Faut que j'y aille.", "Faut qu'j'y aille.", '', 'Me tengo que ir.', ['Tienes que irte.', 'No me quiero ir.', 'Ya me fui.'], 'El « il » de « il faut » desaparece.'),
  R('r7', "Je te l'ai dit.", "J'te l'ai dit.", "Ch'te l'ai dit.", "chte l'ai dit", 'Te lo dije.', ['Me lo dijiste.', 'Se lo dije a él.', 'Te lo voy a decir.'], '« Je te » → « ch\'te ».'),
  R('r8', 'Je ne te crois pas.', "J'te crois pas.", "Ch'te crois pas.", 'chte crois pas', 'No te creo.', ['No me crees.', 'No lo creo a él.', 'Sí te creo.'], 'El « ne » no se dice; la negación es solo « pas ».'),
  R('r9', 'Je ne peux pas.', "J'peux pas.", "Ch'peux pas.", 'chpeux pas', 'No puedo.', ['No quiero.', 'No puedes.', 'No llueve.'], '« Je p… » → « ch\'p… ».'),
  R('r10', 'Il ne vient pas ce soir.', 'Il vient pas ce soir.', "I' vient pas c'soir.", "i vient pas c'soir", 'Él no viene esta noche.', ['Ellos no vienen esta noche.', 'No vengo esta noche.', 'Él sí viene esta noche.'], 'Antes de consonante, « il » suena « i ».'),
  R('r11', 'Peut-être.', "P't-être.", "P't-êt'.", 'ptète', 'Tal vez.', ['Quizás no.', 'Está listo.', 'Puede ser él.'], 'Se queda en una sola sílaba.'),
  R('r12', "Qu'est-ce qu'il y a ?", "Qu'est-ce qu'y a ?", 'Kess ya ?', 'quesse qu\'ya ?', '¿Qué pasa?', ['¿Quién está ahí?', '¿Qué es eso?', '¿Dónde está?'], '« Il y a » → « ya ».'),
  R('r13', "Ce n'est pas grave.", "C'est pas grave.", "S'pas grave.", 'spa grave', 'No pasa nada.', ['Es grave.', 'No es justo.', 'No está claro.'], '« C\'est pas » se reduce a « s\'pas ».'),
  R('r14', "Tu n'as pas le temps ?", "T'as pas le temps ?", "T'as pas l'temps ?", '', '¿No tienes tiempo?', ['¿No tienes frío?', '¿No tengo tiempo?', '¿No tuviste tiempo?'], '« Tu n\'as pas » → « t\'as pas ».'),
  R('r15', "Il y a quelqu'un ?", "Y a quelqu'un ?", "Y a quéqu'un ?", "ya quéqu'un ?", '¿Hay alguien?', ['¿Hay algo?', '¿Hay alguno más?', '¿No hay nadie?'], 'La « l » de « quelqu\'un » se cae.'),
  R('r16', 'Parce que je suis en retard.', "Parc'que j'suis en retard.", 'Pasque chuis en retard.', 'pasque chuis en retard', 'Porque voy tarde.', ['Porque vas tarde.', 'Aunque voy tarde.', 'Porque es tarde.'], '« Parce que » → « pasque ».'),
  R('r17', 'Il est déjà parti.', "Il est d'jà parti.", "L'est d'jà parti.", 'lé djà parti', 'Ya se fue.', ['Ya me fui.', 'Todavía no se va.', 'Ya se fueron.'], '« Déjà » pierde la primera vocal.'),
  R('r18', 'Est-ce que tu veux venir ?', 'Tu veux venir ?', "Tu veux v'nir ?", '', '¿Quieres venir?', ['¿Puedes venir?', '¿Quieres volver?', '¿Vas a venir?'], 'En la calle se pregunta con pura entonación.'),
  R('r19', "Il n'y en a plus.", "Y en a plus.", "Y en a pu.", 'yen a pu', 'Ya no hay.', ['Hay más.', 'No hay muchos.', 'Todavía hay.'], '« Plus » sin s (« plu », « pu ») = ya no. Con s sonora = más.'),
  R('r20', 'Je me suis trompé.', "J'me suis trompé.", "J'me chuis trompé.", "j'me chui trompé", 'Me equivoqué.', ['Te equivocaste.', 'Me perdí.', 'Me engañaron.'], '« Je me » suena como una sola sílaba.'),
  R('r21', 'Je vais te le dire.', "J'vais te l'dire.", "J'vais t'le dire.", '', 'Te lo voy a decir.', ['Te lo dije.', 'Me lo vas a decir.', 'Se lo voy a decir a él.'], 'De dos « e » seguidas, una se cae.'),
  R('r22', "Il n'est pas là.", 'Il est pas là.', 'Yé pas là.', 'yé pas là', 'No está.', ['No están.', 'Aquí está.', 'No es él.'], '« Il est » dicho rápido → « yé ».'),
  R('r23', 'Je suis en train de manger.', "J'suis en train d'manger.", "Chuis en train d'manger.", '', 'Estoy comiendo.', ['Estoy en el tren.', 'Está comiendo.', 'Voy a comer.'], '« Être en train de » = estar haciendo algo (nada que ver con un tren).'),
  R('r24', 'Je ne le connais pas.', "J'le connais pas.", "J'connais pas.", '', 'No lo conozco.', ['No te conozco.', 'No lo sé hacer.', 'No me conoce.'], 'Al hablar, el « le » muchas veces ni se dice.'),
];
export function pickSet(n, stats = {}, used = new Set(), rnd = Math.random) {
  const w = x => { const r = stats[x.id]; return (r ? 1 - r.ok / r.n : 0.6) + rnd() * 0.35; };
  return REEL.filter(x => !used.has(x.id)).map(x => [w(x), x]).sort((a, b) => b[0] - a[0]).slice(0, n).map(x => x[1]);
}
