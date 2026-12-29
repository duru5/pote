// Pre-loaded content. Register levels:
// 1 courant (fine anywhere) · 2 familier (friends) · 3 argot (slang, young/street)
// 4 vulgaire (swear) · 5 très vulgaire / insult (know it, use with care)
export const REGISTERS = {
  1: { label: 'courant', tone: 'sage' },
  2: { label: 'familier', tone: 'ciel' },
  3: { label: 'argot', tone: 'lavande' },
  4: { label: 'vulgaire', tone: 'rose' },
  5: { label: 'très vulgaire', tone: 'framboise' },
};

// Chunks: whole phrases you can drop into a conversation without building grammar.
export const PHRASES = [
  { id: 'p1', fr: "Du coup…", en: "Entonces… / Así que…", reg: 2, ex: "Du coup, on fait quoi ce soir ?", exEn: "Entonces, ¿qué hacemos esta noche?", note: "La muletilla n.º 1 en París. Sirve para empezar casi cualquier frase." },
  { id: 'p2', fr: "En fait…", en: "En realidad… / O sea…", reg: 1, ex: "En fait, j'ai pas trop compris.", exEn: "En realidad, no entendí muy bien." },
  { id: 'p3', fr: "Genre…", en: "Tipo… / Como que…", reg: 2, ex: "Il était genre super énervé.", exEn: "Estaba como súper enojado." },
  { id: 'p4', fr: "J'sais pas", en: "Ni idea / No sé", reg: 2, ex: "J'sais pas, ça dépend.", exEn: "No sé, depende.", note: "Se escribe 'je ne sais pas' y se dice 'chépa'. Al hablar, el 'ne' casi desaparece." },
  { id: 'p5', fr: "Ça te dit de… ?", en: "¿Se te antoja… ? / ¿Te late… ?", reg: 2, ex: "Ça te dit d'aller boire un verre ?", exEn: "¿Vamos por un trago?" },
  { id: 'p6', fr: "J'ai la flemme", en: "Me da flojera", reg: 2, ex: "J'ai trop la flemme de sortir.", exEn: "Me da muchísima flojera salir." },
  { id: 'p7', fr: "C'est pas grave", en: "No pasa nada / Está bien", reg: 1, ex: "T'es en retard ? C'est pas grave.", exEn: "¿Llegas tarde? No pasa nada." },
  { id: 'p8', fr: "Ça marche", en: "Va / Me parece bien", reg: 1, ex: "Demain 19h ? — Ça marche !", exEn: "¿Mañana a las 7? — ¡Va!" },
  { id: 'p9', fr: "Carrément", en: "Totalmente / Claro que sí", reg: 2, ex: "Tu viens ? — Carrément !", exEn: "¿Vienes? — ¡Claro que sí!" },
  { id: 'p10', fr: "Grave", en: "Totalmente / Un montón", reg: 2, ex: "T'as aimé ? — Grave.", exEn: "¿Te gustó? — Un montón." },
  { id: 'p11', fr: "Je suis crevé(e)", en: "Estoy agotado", reg: 2, ex: "Je suis crevé, je rentre.", exEn: "Estoy muerto, me voy a casa." },
  { id: 'p12', fr: "Tu m'étonnes", en: "¡No me digas! / ¡Ni me lo digas!", reg: 2, ex: "Il fait froid. — Tu m'étonnes !", exEn: "Hace frío. — ¡Ni me lo digas!" },
  { id: 'p13', fr: "Ça me saoule", en: "Me tiene harto / Me aburre", reg: 2, ex: "Ce boulot me saoule.", exEn: "Este trabajo me tiene harto." },
  { id: 'p14', fr: "Je kiffe", en: "Me encanta / Me late", reg: 2, ex: "Je kiffe trop ce resto.", exEn: "Me encanta este restaurante." },
  { id: 'p15', fr: "Ça va le faire", en: "Va a salir bien / Ya con eso", reg: 2, ex: "T'inquiète, ça va le faire.", exEn: "Tranquilo, va a salir bien." },
  { id: 'p16', fr: "T'inquiète", en: "No te preocupes / Tranqui", reg: 2, ex: "Merci ! — T'inquiète.", exEn: "¡Gracias! — No hay de qué.", note: "También es como los jóvenes dicen 'de nada'." },
  { id: 'p17', fr: "Il y a moyen ?", en: "¿Se puede? / ¿Habrá chance?", reg: 2, ex: "Y a moyen qu'on décale à 20h ?", exEn: "¿Habrá chance de moverlo a las 8?" },
  { id: 'p18', fr: "Je suis chaud(e)", en: "Me apunto / Va, yo le entro", reg: 2, ex: "Un ciné ce soir ? — Je suis chaud !", exEn: "¿Cine esta noche? — ¡Me apunto!" },
  { id: 'p19', fr: "C'est mort", en: "Ni de broma / Ya no se puede", reg: 2, ex: "Le dernier métro ? C'est mort.", exEn: "¿El último metro? Olvídalo." },
  { id: 'p20', fr: "Ça dépend", en: "Depende", reg: 1, ex: "Ça dépend de toi.", exEn: "Depende de ti." },
  { id: 'p21', fr: "Je viens de…", en: "Acabo de (hacer algo)…", reg: 1, ex: "Je viens d'arriver.", exEn: "Acabo de llegar.", note: "El 'acabo de' del español = 'je viens de' en francés." },
  { id: 'p22', fr: "Je vais…", en: "Voy a…", reg: 1, ex: "Je vais manger, j'ai la dalle.", exEn: "Voy a comer, me muero de hambre.", note: "Igual que 'voy a + verbo' en español. El futuro más fácil que hay." },
  { id: 'p23', fr: "J'ai envie de…", en: "Se me antoja / Tengo ganas de…", reg: 1, ex: "J'ai envie d'une glace.", exEn: "Se me antoja un helado." },
  { id: 'p24', fr: "Ça fait longtemps !", en: "¡Cuánto tiempo!", reg: 1, ex: "Salut ! Ça fait longtemps !", exEn: "¡Hola! ¡Cuánto tiempo sin verte!" },
  { id: 'p25', fr: "Quoi de neuf ?", en: "¿Qué hay de nuevo?", reg: 1, ex: "Alors, quoi de neuf ?", exEn: "Bueno, ¿qué hay de nuevo?" },
  { id: 'p26', fr: "Ça roule", en: "Todo bien / Va", reg: 2, ex: "On se voit à 8h ? — Ça roule.", exEn: "¿Nos vemos a las 8? — Va." },
  { id: 'p27', fr: "Je rigole", en: "Es broma", reg: 2, ex: "Mais non, je rigole !", exEn: "¡Nah, es broma!" },
  { id: 'p28', fr: "N'importe quoi", en: "Tonterías / Lo que sea", reg: 1, ex: "Il raconte n'importe quoi.", exEn: "Está diciendo puras tonterías." },
  { id: 'p29', fr: "Ça me va", en: "Me funciona / Me va bien", reg: 1, ex: "Samedi ? Ça me va.", exEn: "¿El sábado? Me va bien." },
  { id: 'p30', fr: "Tu vois ce que je veux dire ?", en: "¿Me entiendes? / ¿Sabes lo que quiero decir?", reg: 1, ex: "C'est bizarre, tu vois ce que je veux dire ?", exEn: "Es raro, ¿me entiendes?" },
  { id: 'p31', fr: "Attends, je réfléchis", en: "Espera, déjame pensar", reg: 1, ex: "Euh… attends, je réfléchis.", exEn: "Eh… espera, déjame pensar.", note: "Tu mejor amigo cuando necesitas tiempo para armar una frase." },
  { id: 'p32', fr: "Comment on dit… ?", en: "¿Cómo se dice… ?", reg: 1, ex: "Comment on dit 'awkward' en français ?", exEn: "¿Cómo se dice 'incómodo' en francés?" },
  { id: 'p33', fr: "Tu peux répéter ?", en: "¿Puedes repetir?", reg: 1, ex: "Pardon, tu peux répéter plus lentement ?", exEn: "Perdón, ¿puedes repetirlo más despacio?" },
  { id: 'p34', fr: "Il faut que j'y aille", en: "Me tengo que ir", reg: 1, ex: "Bon, il faut que j'y aille.", exEn: "Bueno, ya me tengo que ir." },
  { id: 'p35', fr: "On se capte plus tard", en: "Nos vemos al rato", reg: 3, ex: "Ok, on se capte plus tard.", exEn: "Ok, nos vemos al rato." },
];

// Slang & swear words. Up to date as of late 2026; 'trend' notes whether it's fresh or a bit dated.
export const SLANG = [
  { id: 's1', fr: "Wesh", en: "¡Ey! / ¿Qué onda?", reg: 3, ex: "Wesh, bien ou quoi ?", exEn: "Ey, ¿todo bien?", note: "Viene del árabe. Saludo, muletilla o sorpresa. Súper común entre menores de 35." },
  { id: 's2', fr: "Bien ou quoi ?", en: "¿Todo bien?", reg: 3, ex: "Wesh frérot, bien ou quoi ?", exEn: "Ey carnal, ¿todo bien?", note: "Respuesta: 'Bien et toi ?' o 'Tranquille'." },
  { id: 's3', fr: "Frérot / Frère", en: "Hermano / Carnal", reg: 3, ex: "Merci frérot.", exEn: "Gracias, carnal." },
  { id: 's4', fr: "Sah", en: "Neta / Te lo juro", reg: 3, ex: "Sah, c'était trop bien.", exEn: "Neta, estuvo buenísimo.", note: "Del árabe 'saha'. Muy actual. 'Sah quel plaisir' es un meme." },
  { id: 's5', fr: "En vrai", en: "La neta / Siendo honesto", reg: 2, ex: "En vrai, je suis d'accord avec toi.", exEn: "La neta, estoy de acuerdo contigo.", note: "Todo el mundo lo dice. Con eso empieza la mitad de las opiniones." },
  { id: 's6', fr: "Avoir le seum", en: "Estar ardido / Tener coraje", reg: 3, ex: "J'ai le seum, on a perdu.", exEn: "Qué coraje, perdimos." },
  { id: 's7', fr: "Chelou", en: "Raro / Sospechoso", reg: 3, ex: "Ce mec est chelou.", exEn: "Ese tipo está bien raro.", note: "Verlan de 'louche'." },
  { id: 's8', fr: "Relou", en: "Pesado / Latoso", reg: 3, ex: "T'es relou là.", exEn: "Estás de latoso.", note: "Verlan de 'lourd'." },
  { id: 's9', fr: "Ouf", en: "Una locura / Brutal", reg: 3, ex: "Le concert était ouf !", exEn: "¡El concierto estuvo brutal!", note: "Verlan de 'fou'. 'De ouf' = una locura de: 'c'est bon de ouf' (está buenísimo)." },
  { id: 's10', fr: "Vénère", en: "Encabronado / Furioso", reg: 3, ex: "Il est vénère contre moi.", exEn: "Está furioso conmigo.", note: "Verlan de 'énervé'." },
  { id: 's11', fr: "Meuf", en: "Chava / Novia", reg: 3, ex: "C'est ma meuf.", exEn: "Es mi novia.", note: "Verlan de 'femme'. Bien entre amigos, puede sonar vulgar con desconocidos." },
  { id: 's12', fr: "Mec", en: "Tipo / Novio", reg: 2, ex: "Son mec est sympa.", exEn: "Su novio es buena onda." },
  { id: 's13', fr: "Gênant", en: "Qué oso / Incómodo", reg: 2, ex: "Trop gênant ce moment.", exEn: "Qué oso ese momento." },
  { id: 's14', fr: "C'est carré", en: "Está resuelto / Sólido", reg: 3, ex: "Le plan est carré.", exEn: "El plan está sólido." },
  { id: 's15', fr: "Askip", en: "Al parecer / Dicen que", reg: 3, ex: "Askip il quitte Paris.", exEn: "Dicen que se va de París.", note: "De 'à ce qu'il paraît'. Sobre todo por mensaje, pero también se dice." },
  { id: 's16', fr: "Tkt", en: "No te preocupes (por mensaje)", reg: 3, ex: "Tkt je gère.", exEn: "Tranqui, yo me encargo.", note: "Así se escribe 't'inquiète' por mensaje." },
  { id: 's17', fr: "Mdr", en: "JAJAJA", reg: 2, ex: "Mdr t'es con.", exEn: "JAJAJA eres un tonto.", note: "'Mort de rire'. 'Ptdr' = 'pété de rire', más fuerte." },
  { id: 's18', fr: "Jpp", en: "Ya no puedo / Me muero (por mensaje)", reg: 3, ex: "Jpp de cette vidéo.", exEn: "Me muero con este video.", note: "'J'en peux plus'." },
  { id: 's19', fr: "Le boulot", en: "Trabajo / Chamba", reg: 2, ex: "Je sors du boulot.", exEn: "Acabo de salir de la chamba." },
  { id: 's20', fr: "La thune", en: "Dinero / Lana", reg: 3, ex: "J'ai plus de thune.", exEn: "Estoy sin un peso.", note: "También 'le fric', 'la maille', 'les sous' (más suave)." },
  { id: 's21', fr: "Avoir la dalle", en: "Morirse de hambre", reg: 3, ex: "J'ai la dalle, on mange ?", exEn: "Me muero de hambre, ¿comemos?" },
  { id: 's22', fr: "Kiffer", en: "Encantar / Gustar mucho", reg: 2, ex: "Il te kiffe, c'est sûr.", exEn: "Le gustas, seguro." },
  { id: 's23', fr: "Se taper un délire", en: "Echar relajo / Reírse un montón", reg: 3, ex: "On s'est tapé un délire hier.", exEn: "Nos reímos un montón ayer." },
  { id: 's24', fr: "Ça passe", en: "Está bien / Funciona", reg: 2, ex: "Ça passe, t'inquiète.", exEn: "Está bien, no te preocupes." },
  { id: 's25', fr: "C'est chaud", en: "Está difícil / Está en chino", reg: 2, ex: "Arriver à 8h ? C'est chaud.", exEn: "¿Llegar a las 8? Está difícil." },
  { id: 's26', fr: "Bader", en: "Bajonearse / Agüitarse", reg: 3, ex: "Je bade un peu ce soir.", exEn: "Estoy medio agüitado esta noche." },
  { id: 's27', fr: "Être en PLS", en: "Estar hecho pedazos / Hecho un desastre", reg: 3, ex: "Après la soirée, j'étais en PLS.", exEn: "Después de la fiesta estaba hecho pedazos.", note: "PLS = posición lateral de seguridad (primeros auxilios). Súper común." },
  { id: 's28', fr: "Un truc de ouf", en: "Algo de locos", reg: 3, ex: "Il m'est arrivé un truc de ouf.", exEn: "Me pasó algo de locos." },
  { id: 's29', fr: "Ghoster", en: "Hacer ghosting", reg: 2, ex: "Elle m'a ghosté.", exEn: "Me hizo ghosting.", note: "Anglicismo. También 'crush', 'date', 'chill', 'flex'." },
  { id: 's30', fr: "Flex", en: "Presumir", reg: 3, ex: "Arrête de flex avec ta montre.", exEn: "Deja de presumir tu reloj." },
  { id: 's31', fr: "Cheum", en: "Feo", reg: 3, ex: "Ce pull est cheum.", exEn: "Ese suéter está feo.", note: "Verlan de 'moche'." },
  { id: 's32', fr: "Gova", en: "Coche / Carro", reg: 3, ex: "Il a une nouvelle gova.", exEn: "Tiene carro nuevo.", note: "Verlan de 'voiture' (más o menos). 'Caisse' es más común." },
  { id: 's33', fr: "Zarbi", en: "Raro", reg: 3, ex: "C'est zarbi, non ?", exEn: "Qué raro, ¿no?", note: "Verlan de 'bizarre'." },
  { id: 's34', fr: "Tranquille / Tranquillou", en: "Tranqui / Sin estrés", reg: 2, ex: "Ça va ? — Tranquille.", exEn: "¿Todo bien? — Tranqui." },
  { id: 's35', fr: "Bref", en: "En fin / Total", reg: 1, ex: "Bref, j'ai raté le train.", exEn: "En fin, perdí el tren." },
  { id: 's36', fr: "Daron / Daronne", en: "Papá / Mamá", reg: 3, ex: "Mes darons sont là ce week-end.", exEn: "Mis papás están aquí este fin." },
  { id: 's37', fr: "Bouffer / La bouffe", en: "Comer / Comida", reg: 2, ex: "On bouffe où ?", exEn: "¿Dónde comemos?" },
  { id: 's38', fr: "Pécho", en: "Ligar / Agarrar", reg: 3, ex: "Il a pécho en soirée.", exEn: "Ligó con alguien en la fiesta." },
  { id: 's39', fr: "Être en mode…", en: "Estar en modo …", reg: 2, ex: "Je suis en mode chill ce soir.", exEn: "Esta noche estoy en modo tranqui." },
  { id: 's40', fr: "Ça part en couille", en: "Se está yendo a la mierda", reg: 4, ex: "La soirée part en couille.", exEn: "La fiesta se está saliendo de control.", pack: 'gros' },
  // Gros mots
  { id: 'g1', fr: "Putain", en: "¡Carajo! / ¡Chin!", reg: 4, ex: "Putain, j'ai oublié mes clés !", exEn: "¡Carajo, se me olvidaron las llaves!", note: "LA grosería francesa. Tan común como una coma. Versión suave: 'punaise' o 'purée'.", pack: 'gros' },
  { id: 'g2', fr: "Merde", en: "Mierda", reg: 4, ex: "Merde, il pleut.", exEn: "Mierda, está lloviendo.", note: "Leve. También 'bonne merde' = mucha mierda (teatro: buena suerte).", pack: 'gros' },
  { id: 'g3', fr: "Mince / Zut", en: "¡Chin! / ¡Rayos!", reg: 1, ex: "Mince, j'ai raté le bus.", exEn: "Chin, se me fue el camión.", note: "Versiones seguras que puedes decir frente a la abuelita de cualquiera.", pack: 'gros' },
  { id: 'g4', fr: "Bordel", en: "Desmadre / ¡Maldita sea!", reg: 4, ex: "C'est quoi ce bordel ?", exEn: "¿Qué es este desmadre?", note: "Literalmente 'burdel'. 'Ta chambre, c'est le bordel' = tu cuarto es un desmadre.", pack: 'gros' },
  { id: 'g5', fr: "Con / Conne", en: "Idiota / Pendejo", reg: 4, ex: "T'es con ou quoi ?", exEn: "¿Eres tonto o qué?", note: "Entre amigos es casi cariñoso. 'C'est con' = qué tontería / qué lástima.", pack: 'gros' },
  { id: 'g6', fr: "Connard / Connasse", en: "Cabrón / Pendejo", reg: 5, ex: "Quel connard ce mec.", exEn: "Qué cabrón.", note: "Un insulto de verdad. No lo uses con desconocidos.", pack: 'gros' },
  { id: 'g7', fr: "Chiant", en: "Insoportable / Aburridísimo", reg: 4, ex: "Ce film est chiant.", exEn: "Esta película es aburridísima.", pack: 'gros' },
  { id: 'g8', fr: "Fais chier", en: "Qué hueva / Qué fastidio", reg: 4, ex: "Fais chier, le métro est en grève.", exEn: "Uf, el metro está en huelga.", note: "'Tu me fais chier' = me estás hartando.", pack: 'gros' },
  { id: 'g9', fr: "J'en ai rien à foutre", en: "Me vale madres", reg: 4, ex: "Franchement, j'en ai rien à foutre.", exEn: "La neta, me vale madres.", note: "Más suave: 'je m'en fiche'. Intermedio: 'je m'en fous'.", pack: 'gros' },
  { id: 'g10', fr: "Ta gueule", en: "Cállate / Cierra la boca", reg: 5, ex: "Oh, ta gueule !", exEn: "¡Ay, cállate!", note: "Grosero, pero entre amigos cercanos es cotorreo. 'Ferme-la' es más suave.", pack: 'gros' },
  { id: 'g11', fr: "Se casser", en: "Irse / Largarse", reg: 2, ex: "Allez, on se casse.", exEn: "Ándale, vámonos de aquí.", note: "'Casse-toi !' = ¡lárgate!", pack: 'gros' },
  { id: 'g12', fr: "Foutre le bordel", en: "Armar desmadre / Causar caos", reg: 4, ex: "Il fout le bordel partout.", exEn: "Arma desmadre donde sea.", pack: 'gros' },
  { id: 'g13', fr: "Enfoiré", en: "Cabrón / Desgraciado", reg: 5, ex: "Ah l'enfoiré, il m'a eu !", exEn: "¡Ah, el desgraciado me ganó!", note: "Puede ser juguetón ('me ganaste, cabrón') o duro. Todo depende del tono.", pack: 'gros' },
  { id: 'g14', fr: "Bordel de merde", en: "¡Maldita sea! / ¡Me lleva!", reg: 5, ex: "Bordel de merde, encore en panne !", exEn: "¡Me lleva, otra vez descompuesto!", pack: 'gros' },
  { id: 'g15', fr: "Bâtard", en: "Cabrón / Imbécil", reg: 5, ex: "Quel bâtard.", exEn: "Qué imbécil.", note: "Fuerte. Entre adolescentes es también un insulto para todo.", pack: 'gros' },
];

// "Comment on dit ?" production prompts. models = natural spoken answers, first = best.
export const SAY = [
  { id: 'c1', en: "Dile a un amigo que vas 10 minutos tarde.", models: ["J'ai dix minutes de retard, désolé !", "Je suis en retard de dix minutes, sorry !"], hint: "avoir … de retard" , lvl: 1 },
  { id: 'c2', en: "Pregúntale a un amigo si quiere ir por un trago esta noche.", models: ["Ça te dit d'aller boire un verre ce soir ?", "On va boire un verre ce soir ?"], hint: "Ça te dit de…", lvl: 1 },
  { id: 'c3', en: "Di que te da flojera cocinar.", models: ["J'ai la flemme de cuisiner.", "J'ai trop la flemme de faire à manger."], hint: "avoir la flemme de…", lvl: 1 },
  { id: 'c4', en: "Di que acabas de llegar a casa.", models: ["Je viens de rentrer.", "Je viens d'arriver chez moi."], hint: "venir de + verb", lvl: 1 },
  { id: 'c5', en: "Di que mañana vas al gimnasio.", models: ["Je vais à la salle demain.", "Demain je vais à la salle."], hint: "la salle (de sport)", lvl: 1 },
  { id: 'c6', en: "Di que la película estuvo muy buena.", models: ["Le film était trop bien.", "Le film était vraiment bien."], hint: "trop bien = really good", lvl: 1 },
  { id: 'c7', en: "Pregunta dónde está la estación de metro más cercana.", models: ["Elle est où, la station de métro la plus proche ?", "Où est la station de métro la plus proche ?"], hint: "la plus proche", lvl: 1 },
  { id: 'c8', en: "Dile a un amigo que no entendiste y pídele que lo repita.", models: ["J'ai pas compris, tu peux répéter ?", "Désolé, j'ai pas compris. Tu peux répéter ?"], hint: "J'ai pas…", lvl: 1 },
  { id: 'c9', en: "Di que estás agotado y te vas a dormir.", models: ["Je suis crevé, je vais me coucher.", "Je suis mort, je vais dormir."], hint: "se coucher", lvl: 1 },
  { id: 'c10', en: "Dile a un amigo 'no te preocupes, no pasa nada'.", models: ["T'inquiète, c'est pas grave.", "C'est rien, t'inquiète."], hint: "t'inquiète", lvl: 1 },
  { id: 'c11', en: "Di que llevas 4 años viviendo en California.", models: ["J'habite en Californie depuis quatre ans.", "Ça fait quatre ans que j'habite en Californie."], hint: "depuis + present tense", lvl: 2 },
  { id: 'c12', en: "Di que anoche saliste con amigos.", models: ["Je suis sorti avec des potes hier soir.", "Hier soir, je suis sorti avec des amis."], hint: "sortir takes être", lvl: 2 },
  { id: 'c13', en: "Di que te encantaría conocer Marsella algún día.", models: ["J'aimerais trop visiter Marseille un jour.", "J'adorerais aller à Marseille un jour."], hint: "j'aimerais…", lvl: 2 },
  { id: 'c14', en: "Di que, la neta, el techno no te gusta mucho.", models: ["En vrai, j'aime pas trop la techno.", "Franchement, la techno c'est pas trop mon truc."], hint: "c'est pas mon truc", lvl: 2 },
  { id: 'c15', en: "Pregúntale a tu amigo qué hizo este fin de semana.", models: ["T'as fait quoi ce week-end ?", "Qu'est-ce que t'as fait ce week-end ?"], hint: "T'as fait quoi…", lvl: 1 },
  { id: 'c16', en: "Di que estás ardido porque tu equipo perdió.", models: ["J'ai le seum, mon équipe a perdu.", "J'ai trop le seum, on a perdu."], hint: "avoir le seum", lvl: 2 },
  { id: 'c17', en: "Di 'ese tipo está medio raro'.", models: ["Ce mec est un peu chelou.", "Il est chelou, ce mec."], hint: "verlan of louche", lvl: 2 },
  { id: 'c18', en: "Di que tienes que estudiar para un examen.", models: ["Je dois réviser pour un exam.", "Il faut que je révise pour un examen."], hint: "réviser = to study (for a test)", lvl: 2 },
  { id: 'c19', en: "Pregunta si se puede mover la cena a las 9.", models: ["Y a moyen qu'on décale le dîner à 21h ?", "On peut décaler le dîner à 21h ?"], hint: "décaler = to push back", lvl: 2 },
  { id: 'c20', en: "Di que nunca has ido a París pero tienes muchas ganas de ir.", models: ["Je suis jamais allé à Paris, mais j'ai trop envie d'y aller.", "J'ai jamais été à Paris, mais j'ai vraiment envie d'y aller."], hint: "y aller", lvl: 3 },
  { id: 'c21', en: "Di que si tuvieras más tiempo, aprenderías más rápido.", models: ["Si j'avais plus de temps, j'apprendrais plus vite."], hint: "si + imparfait, conditionnel", lvl: 3 },
  { id: 'c22', en: "Di 'soy estudiante, trabajo en un laboratorio'.", models: ["Je suis étudiant, je bosse dans un labo.", "Je suis étudiant et je travaille dans un laboratoire."], hint: "bosser = to work (familier)", lvl: 2 },
  { id: 'c23', en: "Di que te apuntas a ver una peli esta noche.", models: ["Je suis chaud pour un ciné ce soir.", "Un ciné ce soir ? Carrément."], hint: "être chaud", lvl: 2 },
  { id: 'c24', en: "Dile a un amigo 'te escribo al rato'.", models: ["Je t'envoie un message plus tard.", "Je t'écris plus tard."], hint: "envoyer un message / un texto", lvl: 1 },
  { id: 'c25', en: "Di que fue un oso total.", models: ["C'était trop gênant.", "C'était hyper gênant."], hint: "gênant", lvl: 1 },
  { id: 'c26', en: "Di que llevas 20 minutos esperando.", models: ["Ça fait vingt minutes que j'attends.", "J'attends depuis vingt minutes."], hint: "ça fait … que", lvl: 2 },
  { id: 'c27', en: "Di que prefieres quedarte en casa esta noche.", models: ["Je préfère rester chez moi ce soir.", "Ce soir je préfère rester à la maison."], hint: "rester chez moi", lvl: 1 },
  { id: 'c28', en: "Pídele la cuenta al mesero.", models: ["L'addition, s'il vous plaît.", "On pourrait avoir l'addition, s'il vous plaît ?"], hint: "l'addition", lvl: 1 },
];

// Listening bank (dictation + bilan). lvl 1 = slow/basic, 3 = fast/slangy.
export const LISTEN = [
  { id: 'l1', fr: "Je suis en retard, désolé.", en: "Llego tarde, perdón.", lvl: 1 },
  { id: 'l2', fr: "On se retrouve devant le café.", en: "Nos vemos enfrente del café.", lvl: 1 },
  { id: 'l3', fr: "Tu veux boire quelque chose ?", en: "¿Quieres algo de tomar?", lvl: 1 },
  { id: 'l4', fr: "Il fait super beau aujourd'hui.", en: "Hace muy buen tiempo hoy.", lvl: 1 },
  { id: 'l5', fr: "J'ai pas le temps ce soir.", en: "No tengo tiempo esta noche.", lvl: 1 },
  { id: 'l6', fr: "C'est combien, le croissant ?", en: "¿Cuánto cuesta el croissant?", lvl: 1 },
  { id: 'l7', fr: "Je viens de finir le boulot.", en: "Acabo de salir del trabajo.", lvl: 2 },
  { id: 'l8', fr: "T'as fait quoi hier soir ?", en: "¿Qué hiciste anoche?", lvl: 2 },
  { id: 'l9', fr: "Ça fait longtemps qu'on s'est pas vus.", en: "Hace mucho que no nos vemos.", lvl: 2 },
  { id: 'l10', fr: "J'ai trop la flemme de sortir.", en: "Me da muchísima flojera salir.", lvl: 2 },
  { id: 'l11', fr: "Y a moyen qu'on décale à demain ?", en: "¿Habrá chance de pasarlo a mañana?", lvl: 2 },
  { id: 'l12', fr: "Il est vachement sympa, ton pote.", en: "Tu amigo es muy buena onda.", lvl: 2 },
  { id: 'l13', fr: "Le métro est encore en grève, c'est relou.", en: "El metro está otra vez en huelga, qué fastidio.", lvl: 2 },
  { id: 'l14', fr: "Wesh, bien ou quoi ? Ça fait un bail !", en: "Ey, ¿todo bien? ¡Cuánto tiempo!", lvl: 3 },
  { id: 'l15', fr: "En vrai, j'ai le seum, on a perdu de ouf.", en: "La neta, estoy ardido, perdimos feo.", lvl: 3 },
  { id: 'l16', fr: "Askip il s'est fait ghoster par sa meuf.", en: "Dicen que su novia le hizo ghosting.", lvl: 3 },
  { id: 'l17', fr: "Chais pas, on verra bien, tkt.", en: "Ni idea, ya veremos, tranqui.", lvl: 3 },
  { id: 'l18', fr: "Si t'es chaud, on se capte vers vingt heures.", en: "Si te late, nos vemos como a las 8.", lvl: 3 },
  { id: 'l19', fr: "J'ai la dalle, on se fait un kebab ?", en: "Me muero de hambre, ¿vamos por un kebab?", lvl: 3 },
  { id: 'l20', fr: "Putain, j'ai encore oublié mon passe Navigo.", en: "Chin, otra vez se me olvidó el pase del metro.", lvl: 3 },
];

// Pocket grammar: 60-second ideas that unlock speaking. Each has a 2-question quiz.
export const GRAMMAR = [
  {
    id: 'gr1', title: "Negación hablada: adiós al 'ne'", hook: "Nadie dice 'je ne sais pas'.",
    body: `<p>El francés escrito envuelve el verbo con <b>ne … pas</b>. El francés hablado casi siempre se salta el <b>ne</b>.</p>
<ul><li><i>Je ne sais pas</i> → <b>J'sais pas</b> (se dice “chépa”)</li><li><i>Il n'y a pas</i> → <b>Y a pas</b></li><li><i>Ce n'est pas grave</i> → <b>C'est pas grave</b></li></ul>
<p>Quédate con el <b>pas</b>: es el que lleva el “no”.</p>`,
    quiz: [
      { q: "¿La forma más natural de decirle a un amigo “no me gusta”?", options: ["J'aime pas ça", "Je ne l'aime pas du tout point", "Je pas aime"], a: 0 },
      { q: "“Y a pas de problème” quiere decir…", options: ["No hay problema", "Hay un problema", "¿Hay algún problema?"], a: 0 },
    ],
  },
  {
    id: 'gr2', title: "Hablar del pasado: avoir + participio", hook: "Un solo pasado cubre el 90% de las historias.",
    body: `<p>El <b>passé composé</b> = <b>avoir</b> (conjugado) + participio.</p>
<ul><li>j'<b>ai</b> mangé · t'<b>as</b> vu · il <b>a</b> fait · on <b>a</b> bu</li></ul>
<p>Participios: <b>-er → -é</b> (mangé, parlé), <b>-ir → -i</b> (fini, dormi). Irregulares comunes: fait, vu, bu, pris, eu, été, dit.</p>
<p>Cerebro hispano: es como <i>he comido</i>, pero el francés también lo usa para el pretérito simple (“comí”).</p>`,
    quiz: [
      { q: "“Vi la película”", options: ["J'ai vu le film", "Je vu le film", "J'ai voir le film"], a: 0 },
      { q: "“Tomamos demasiado”", options: ["On a bu trop", "On a trop bu", "On bu trop"], a: 1 },
    ],
  },
  {
    id: 'gr3', title: "Los verbos con être (movimiento)", hook: "Ir, venir, irse usan être.",
    body: `<p>Un grupito de verbos usa <b>être</b> en vez de avoir en el pasado. Sobre todo movimiento y cambio de estado:</p>
<p><b>aller, venir, partir, arriver, sortir, rentrer, rester, tomber, naître, mourir</b> (+ monter, descendre, entrer, retourner, devenir).</p>
<ul><li>Je <b>suis</b> allé(e) · Il <b>est</b> parti · On <b>est</b> sortis</li></ul>
<p>Más todos los verbos reflexivos: je <b>me suis</b> levé.</p>`,
    quiz: [
      { q: "“Salí anoche”", options: ["J'ai sorti hier soir", "Je suis sorti hier soir", "Je sortais hier soir"], a: 1 },
      { q: "“Ella llegó tarde”", options: ["Elle a arrivé en retard", "Elle est arrivée en retard", "Elle arrive en retard hier"], a: 1 },
    ],
  },
  {
    id: 'gr4', title: "'On' en vez de 'nous'", hook: "On = nosotros, en la vida real.",
    body: `<p>En una conversación, <b>on</b> reemplaza a <b>nous</b> casi siempre. Y se conjuga como <b>il</b>, ¡así que es más fácil!</p>
<ul><li><i>Nous allons</i> → <b>On va</b></li><li><i>Nous avons mangé</i> → <b>On a mangé</b></li></ul>
<p>“On y va ?” = “¿Nos vamos?” Lo vas a oír 50 veces al día.</p>`,
    quiz: [
      { q: "“Vamos a la playa”", options: ["On va à la plage", "On allons à la plage", "On vont à la plage"], a: 0 },
      { q: "“On y va ?” quiere decir…", options: ["¿Nos vamos?", "¿Ellos están ahí?", "¿Dónde está?"], a: 0 },
    ],
  },
  {
    id: 'gr5', title: "Futuro sin esfuerzo: aller + verbo", hook: "Je vais + infinitivo. Listo.",
    body: `<p>Exactamente como el español <i>voy a + verbo</i>:</p>
<ul><li>Je <b>vais</b> manger · Tu <b>vas</b> voir · On <b>va</b> sortir · Ils <b>vont</b> venir</li></ul>
<p>El futuro elegante (<i>je mangerai</i>) existe, pero al hablar gana este.</p>`,
    quiz: [
      { q: "“Te voy a llamar”", options: ["Je vais t'appeler", "Je vais appeler toi", "Je t'appeler vais"], a: 0 },
      { q: "“Les va a encantar”", options: ["Ils vont adorer", "Ils va adorer", "Ils vont adorent"], a: 0 },
    ],
  },
  {
    id: 'gr6', title: "Preguntas fáciles", hook: "Solo sube el tono.",
    body: `<p>Olvídate de la inversión (<i>Veux-tu… ?</i>). El francés hablado pregunta con la entonación, o poniendo la palabra interrogativa al final:</p>
<ul><li>Tu viens ? ↗</li><li>Tu fais <b>quoi</b> ? · T'es <b>où</b> ? · Ça coûte <b>combien</b> ?</li><li>O agrega <b>est-ce que</b>: <i>Est-ce que tu viens ?</i></li></ul>`,
    quiz: [
      { q: "La forma más natural de escribir “¿Dónde estás?” por mensaje", options: ["Où es-tu ?", "T'es où ?", "Où tu es est ?"], a: 1 },
      { q: "“¿Qué haces esta noche?”", options: ["Tu fais quoi ce soir ?", "Quoi fais tu ce soir ?", "Tu quoi fais ce soir ?"], a: 0 },
    ],
  },
  {
    id: 'gr7', title: "Le / la: sobrevivir al género", hook: "Adivina con lógica, no te congeles.",
    body: `<p>Te vas a equivocar de género. Igual todos te van a entender. Pistas rápidas:</p>
<ul><li>Casi siempre <b>femenino</b>: termina en <b>-tion, -sion, -té, -ette, -ure, -ence</b> (la nation, la liberté, la voiture)</li><li>Casi siempre <b>masculino</b>: <b>-ment, -age, -eau, -isme</b> (le moment, le fromage, le bateau)</li></ul>
<p>Trampa: <b>le</b> problème, <b>la</b> plage. El cerebro hispano suele acertar, pero no siempre: <i>la leche</i> → <b>le</b> lait.</p>`,
    quiz: [
      { q: "¿Cuál es femenino?", options: ["voyage", "situation", "gâteau"], a: 1 },
      { q: "'La leche' en francés es…", options: ["la lait", "le lait", "les laits"], a: 1 },
    ],
  },
  {
    id: 'gr8', title: "Imparfait: describir la escena", hook: "Estaba haciendo / solía.",
    body: `<p>Passé composé = lo que pasó. <b>Imparfait</b> = el fondo, los hábitos, las descripciones.</p>
<p>Toma la forma de <b>nous</b>, quita <i>-ons</i> y agrega <b>-ais, -ais, -ait, -ions, -iez, -aient</b>.</p>
<ul><li>C'<b>était</b> trop bien · Il <b>faisait</b> froid · Quand j'<b>étais</b> petit…</li></ul>
<p>Cerebro hispano: es la misma división que <i>pretérito</i> vs <i>imperfecto</i>. ¡Ya te lo sabes!</p>`,
    quiz: [
      { q: "“Estuvo buenísimo” (hablando de una fiesta)", options: ["C'a été trop bien", "C'était trop bien", "C'est trop bien été"], a: 1 },
      { q: "“Cuando era niño, jugaba fútbol”", options: ["Quand j'étais petit, je jouais au foot", "Quand j'ai été petit, j'ai joué au foot", "Quand je suis petit, je joue au foot"], a: 0 },
    ],
  },
  {
    id: 'gr9', title: "Depuis y ça fait… que", hook: "Cuánto tiempo lleva pasando algo.",
    body: `<p>Para “llevo 3 años viviendo aquí”, el francés usa el <b>presente</b>:</p>
<ul><li>J'<b>habite</b> ici <b>depuis</b> 3 ans.</li><li><b>Ça fait</b> 3 ans <b>que</b> j'habite ici.</li></ul>
<p>Español: <i>hace 3 años que vivo aquí</i>. ¡La misma estructura!</p>`,
    quiz: [
      { q: "“Llevo un mes aprendiendo francés”", options: ["J'apprends le français depuis un mois", "J'ai appris le français depuis un mois", "J'apprenais le français pour un mois"], a: 0 },
      { q: "“Ça fait une heure que j'attends” quiere decir…", options: ["Esperé hace una hora", "Llevo una hora esperando", "Voy a esperar una hora"], a: 1 },
    ],
  },
  {
    id: 'gr10', title: "Tu vs vous", hook: "A quién le hablas de tú y a quién de usted.",
    body: `<p><b>Tu</b>: amigos, gente de tu edad, casi cualquiera menor de ~35 en un ambiente relajado, apps, bares.</p>
<p><b>Vous</b>: desconocidos mayores que tú, tiendas, meseros, jefes (al principio), y cualquier grupo de personas.</p>
<p>Si dudas con un adulto que no conoces, empieza con <b>vous</b>. Si te dice “on peut se tutoyer”, cambia a tu.</p>`,
    quiz: [
      { q: "Pedirle ayuda a un farmacéutico", options: ["Tu peux m'aider ?", "Vous pouvez m'aider ?"], a: 1 },
      { q: "Alguien de tu edad en una fiesta", options: ["Tu viens d'où ?", "Vous venez d'où, monsieur ?"], a: 0 },
    ],
  },
];

// Longer readings with glossary and comprehension quiz.
export const READINGS = [
  {
    id: 'r1', title: "Le premier jour", sub: "Llegar a París y encontrar el depa", lvl: 'A2', mins: 6,
    paras: [
      { fr: "Léa arrive à Paris un lundi matin. Il pleut, évidemment. Elle sort de la gare de Lyon avec deux valises énormes et un téléphone presque mort.", en: "Léa llega a París un lunes en la mañana. Está lloviendo, obvio. Sale de la Gare de Lyon con dos maletas enormes y el celular casi muerto." },
      { fr: "Son nouvel appart est dans le onzième, au cinquième étage. Sans ascenseur. Elle monte les escaliers en soufflant et se dit : « Bon, au moins, je vais avoir des mollets de ouf. »", en: "Su nuevo depa está en el distrito 11, en el sexto piso (el quinto, como cuentan en Francia). Sin elevador. Sube las escaleras jadeando y piensa: “Bueno, al menos voy a tener unas pantorrillas de locos.”" },
      { fr: "Sa coloc, Inès, ouvre la porte. « Salut ! T'es Léa ? Entre, entre. Tu veux un café ? » Léa sourit. Elle est crevée, mais elle se sent déjà un peu chez elle.", en: "Su roomie, Inès, abre la puerta. “¡Hola! ¿Tú eres Léa? Pásale, pásale. ¿Quieres un café?” Léa sonríe. Está agotada, pero ya se siente un poco en casa." },
      { fr: "Le soir, elles vont boire un verre dans un petit bar du quartier. Inès connaît tout le monde. « Ici, c'est le meilleur spot du coin, tu verras. »", en: "En la noche van por un trago a un barecito del barrio. Inès conoce a todo el mundo. “Es el mejor lugar de por aquí, ya verás.”" },
    ],
    gloss: [["valises", "maletas"], ["appart", "depa (abreviación de appartement)"], ["étage", "piso"], ["ascenseur", "elevador"], ["en soufflant", "sin aliento, jadeando"], ["mollets", "pantorrillas"], ["coloc", "roomie, compañera de depa"], ["crevée", "agotada"], ["quartier", "barrio"], ["du coin", "de por aquí, del barrio"]],
    quiz: [
      { q: "¿Qué tiempo hace cuando llega Léa?", options: ["Soleado", "Está lloviendo", "Está nevando"], a: 1 },
      { q: "¿Por qué bromea sobre sus pantorrillas?", options: ["Corre mucho", "No hay elevador, muchas escaleras", "Juega fútbol"], a: 1 },
      { q: "¿Quién es Inès?", options: ["Su roomie", "Su hermana", "La bartender"], a: 0 },
    ],
  },
  {
    id: 'r2', title: "Le date raté", sub: "Una primera cita que se tuerce", lvl: 'A2+', mins: 7,
    paras: [
      { fr: "Hugo a un date ce soir. Il a matché avec Camille sur une appli il y a une semaine. Ils ont parlé tous les jours, et elle a l'air trop cool.", en: "Hugo tiene una cita esta noche. Hizo match con Camille en una app hace una semana. Han hablado todos los días y ella parece muy buena onda." },
      { fr: "Ils se retrouvent devant un bar à vin. Hugo est un peu stressé. Il dit « Bonsoir » au lieu de « Salut », et il lui fait la bise… trois fois. Camille rigole : « Trois ? T'es du Sud, toi ? »", en: "Se ven enfrente de un bar de vinos. Hugo está un poco nervioso. Dice “Buenas noches” en vez de “Hola”, y la saluda con besos en la mejilla… tres veces. Camille se ríe: “¿Tres? ¿Eres del sur?”" },
      { fr: "La conversation commence bien. Mais Hugo parle de son ex. Puis encore de son ex. Camille regarde son téléphone. C'est gênant.", en: "La plática empieza bien. Pero Hugo habla de su ex. Luego otra vez de su ex. Camille mira su celular. Qué oso." },
      { fr: "À la fin, elle dit : « C'était sympa ! On se capte ? » Hugo rentre chez lui, content. Trois jours plus tard, toujours pas de message. Il a été ghosté.", en: "Al final ella dice: “¡Estuvo padre! ¿Nos vemos?” Hugo se va a casa feliz. Tres días después, ni un mensaje. Le hicieron ghosting." },
    ],
    gloss: [["un date", "una cita (anglicismo)"], ["a matché", "hizo match (en una app)"], ["appli", "app"], ["a l'air", "parece"], ["se retrouvent", "verse, quedar"], ["au lieu de", "en vez de"], ["fait la bise", "besos en la mejilla (saludo)"], ["rigole", "se ríe"], ["gênant", "incómodo, qué oso"], ["On se capte", "nos vemos"], ["ghosté", "le hicieron ghosting"]],
    quiz: [
      { q: "¿Cuántos besos en la mejilla da Hugo?", options: ["Uno", "Dos", "Tres"], a: 2 },
      { q: "¿Qué sale mal?", options: ["Llega tarde", "No para de hablar de su ex", "Tira el vino"], a: 1 },
      { q: "¿Qué pasa después?", options: ["Se vuelven a ver", "Ella le hace ghosting", "Él le hace ghosting"], a: 1 },
    ],
  },
  {
    id: 'r3', title: "Grève !", sub: "Un martes muy parisino", lvl: 'B1', mins: 7,
    paras: [
      { fr: "Mardi, 7h45. Samir regarde l'appli de la RATP : « Trafic très perturbé, mouvement social. » Encore une grève. Il soupire.", en: "Martes, 7:45. Samir revisa la app de la RATP (el transporte de París): “Tráfico muy perturbado, movimiento social.” Otra huelga. Suspira." },
      { fr: "Il a une réunion importante à 9h à la Défense. En métro, c'est trente minutes. Aujourd'hui, c'est mission impossible. Il prend un Vélib', mais il n'y a plus de vélos électriques. Évidemment.", en: "Tiene una junta importante a las 9 en La Défense. En metro son treinta minutos. Hoy es misión imposible. Agarra una Vélib' (bici pública), pero ya no quedan eléctricas. Obvio." },
      { fr: "Il pédale pendant cinquante minutes, sous la pluie, entre les voitures et les trottinettes. Il arrive trempé, à 9h05. Son chef le regarde : « Ah, Samir ! T'inquiète, la réunion est décalée à 10h. Le chef de projet est bloqué à Châtelet. »", en: "Pedalea cincuenta minutos, bajo la lluvia, entre coches y scooters. Llega empapado a las 9:05. Su jefa lo mira: “¡Ah, Samir! Tranquilo, la junta se movió a las 10. El jefe de proyecto está atorado en Châtelet.”" },
      { fr: "Samir sourit jaune. « Super. Trop bien. » Il va chercher un café et un sèche-mains.", en: "Samir sonríe a fuerzas. “Genial. Perfecto.” Se va a buscar un café y un secador de manos." },
    ],
    gloss: [["perturbé", "perturbado"], ["mouvement social", "huelga (eufemismo: 'movimiento social')"], ["grève", "huelga"], ["soupire", "suspira"], ["réunion", "junta, reunión"], ["trottinettes", "scooters, patinetas"], ["trempé", "empapado"], ["décalée", "pospuesta, movida"], ["bloqué", "atorado"], ["sourit jaune", "sonríe a fuerzas"]],
    quiz: [
      { q: "¿Por qué Samir no puede tomar el metro?", options: ["Es día festivo", "Hay huelga", "Perdió su pase"], a: 1 },
      { q: "¿Cómo llega al trabajo?", options: ["Taxi", "Bici", "Caminando"], a: 1 },
      { q: "¿Qué es irónico al final?", options: ["La junta se pospuso de todos modos", "Lo corrieron", "Su jefa también llegó en bici"], a: 0 },
    ],
  },
  {
    id: 'r4', title: "Le groupe WhatsApp", sub: "Leer francés de mensajes de verdad", lvl: 'B1', mins: 5,
    paras: [
      { fr: "<b>Yanis :</b> wesh la team, ce soir on fait quoi ?? 🍻", en: "Yanis: ey banda, ¿¿qué hacemos hoy??" },
      { fr: "<b>Chloé :</b> jsp jsuis crevée mdr. askip y a une soirée chez Max ?", en: "Chloé: ni idea, estoy muerta jaja. ¿dicen que hay fiesta en casa de Max?" },
      { fr: "<b>Max :</b> ouais venez !! ramenez à boire svp jai rien", en: "Max: sí vengan!! traigan bebidas porfa no tengo nada" },
      { fr: "<b>Yanis :</b> trop chaud. Chloé tu viens ou t'as la flemme 👀", en: "Yanis: me apunto. Chloé vienes o te da flojera 👀" },
      { fr: "<b>Chloé :</b> bon ok jarrive vers 22h. mais si c relou je me casse 😂", en: "Chloé: ok va llego como a las 10. pero si está aburrido me voy" },
      { fr: "<b>Max :</b> tkt ça va être de ouf", en: "Max: tranqui va a estar brutal" },
    ],
    gloss: [["la team", "el grupo / la banda"], ["jsp", "je sais pas, ni idea"], ["askip", "al parecer, dicen que"], ["ramenez", "traigan"], ["svp", "s'il vous plaît, por favor"], ["trop chaud", "me apunto"], ["c relou", "c'est relou, está aburrido / qué hueva"], ["je me casse", "me voy"], ["tkt", "t'inquiète, tranqui"], ["de ouf", "brutal (en buen sentido)"]],
    quiz: [
      { q: "¿Qué le pide Max a la gente que traiga?", options: ["Comida", "Bebidas", "Música"], a: 1 },
      { q: "¿Qué hará Chloé si la fiesta está aburrida?", options: ["Quedarse igual", "Irse", "Llamar a Yanis"], a: 1 },
      { q: "“jsp” quiere decir…", options: ["je suis prête", "je sais pas", "jamais sans pote"], a: 1 },
    ],
  },
  {
    id: 'r5', title: "Au marché", sub: "Plática en el mercado del domingo", lvl: 'A2', mins: 5,
    paras: [
      { fr: "Le dimanche matin, Paul va au marché d'Aligre. Il adore l'ambiance : les vendeurs crient, ça sent le fromage et les fraises.", en: "Los domingos en la mañana, Paul va al mercado de Aligre. Le encanta el ambiente: los vendedores gritan, huele a queso y a fresas." },
      { fr: "« Bonjour ! Je voudrais un kilo de tomates, s'il vous plaît. » Le vendeur lui donne un sac. « Et avec ceci ? » « C'est tout, merci. Ça fait combien ? » « Trois euros cinquante. »", en: "“¡Buenos días! Quisiera un kilo de jitomates, por favor.” El vendedor le da una bolsa. “¿Algo más?” “Es todo, gracias. ¿Cuánto es?” “Tres cincuenta.”" },
      { fr: "Paul paie et goûte une fraise. Le vendeur fait un clin d'œil : « Elles sont bonnes, hein ? Allez, je vous en mets une barquette pour deux euros. » Paul craque. Évidemment.", en: "Paul paga y prueba una fresa. El vendedor le guiña el ojo: “Están buenas, ¿eh? Ándale, te dejo la cajita en dos euros.” Paul cede. Obvio." },
    ],
    gloss: [["marché", "mercado"], ["ambiance", "ambiente"], ["vendeurs", "vendedores"], ["ça sent", "huele a"], ["Je voudrais", "quisiera"], ["Et avec ceci ?", "¿Algo más? (frase clásica de tienda)"], ["Ça fait combien ?", "¿Cuánto es?"], ["goûte", "prueba"], ["clin d'œil", "guiño"], ["barquette", "cajita"], ["craque", "cede"]],
    quiz: [
      { q: "¿Qué compra Paul primero?", options: ["Fresas", "Jitomates", "Queso"], a: 1 },
      { q: "“Et avec ceci ?” quiere decir…", options: ["¿Algo más?", "¿Con este?", "¿Eso es tuyo?"], a: 0 },
      { q: "¿Por qué compra fresas Paul?", options: ["Ya lo tenía planeado", "El vendedor le hace un descuento después de probar", "Se lo pidió un amigo"], a: 1 },
    ],
  },
];

// Role-play scenarios for simulated conversations.
export const SCENARIOS = [
  { id: 'v1', title: "Au café", sub: "Pide y platica con el mesero", role: "Le serveur d'un café parisien, pressé mais sympa, qui vouvoie le client.", goal: "Pide algo de tomar y de comer, pregunta por el wifi, paga.", opener: "Bonjour ! Qu'est-ce que je vous sers ?", lvl: 'A2' },
  { id: 'v2', title: "Soirée chez Max", sub: "Conocer gente en una fiesta en casa", role: "Inès, 27 ans, amie de Max, curieuse et drôle, tutoie, parle avec un peu d'argot.", goal: "Preséntate, di a qué te dedicas, encuentren algo en común, mantén la plática.", opener: "Salut ! Je crois qu'on se connaît pas. Moi c'est Inès. Tu connais Max d'où ?", lvl: 'A2+' },
  { id: 'v3', title: "Premier date", sub: "Bar de vinos, primera cita", role: "Camille, 28 ans, graphiste, un peu taquine, tutoie, aime les voyages et la musique.", goal: "Plática ligera, haz preguntas, cuenta una pequeña historia sobre ti.", opener: "Hey ! Désolée, je suis un peu en retard, le métro était blindé. Ça va, toi ?", lvl: 'B1' },
  { id: 'v4', title: "Coloc en galère", sub: "Tu roomie dejó un desastre. Otra vez.", role: "Théo, le coloc, de mauvaise foi, détendu, tutoie, parle familier.", goal: "Quéjate más o menos con educación, negocia un horario de limpieza.", opener: "Wesh ! Ça va ? Pourquoi tu fais cette tête ?", lvl: 'B1' },
  { id: 'v5', title: "Le match au bar", sub: "Viendo al PSG con un fan", role: "Karim, 32 ans, fan du PSG, passionné, tutoie, chambreur, quelques gros mots quand il s'énerve.", goal: "Platica del partido, reacciona a los goles, echa un poco de carrilla.", opener: "Frérot, t'as vu cette action ? L'arbitre est aveugle ou quoi ?!", lvl: 'B1' },
  { id: 'v6', title: "Pharmacie", sub: "Explica que estás enfermo", role: "La pharmacienne, professionnelle, patiente, vouvoie.", goal: "Describe los síntomas, entiende sus consejos, pregunta cada cuánto tomar la medicina.", opener: "Bonjour, je peux vous aider ?", lvl: 'A2' },
  { id: 'v7', title: "Small talk au boulot", sub: "En la máquina de café con un colega", role: "Julie, collègue, sympa, tutoie, parle de tout et de rien.", goal: "Habla del fin de semana, del trabajo, de los planes para las vacaciones.", opener: "Coucou ! Alors, ce week-end, t'as fait un truc sympa ?", lvl: 'A2+' },
];

// Free-writing prompts for the journal and bilan.
export const WRITE_PROMPTS = [
  "Raconte ta journée d'hier. Qu'est-ce que t'as fait ?",
  "C'est quoi ton plan pour ce week-end ?",
  "Décris ton resto préféré à un pote.",
  "Raconte un moment gênant qui t'est arrivé.",
  "Qu'est-ce qui te saoule en ce moment ?",
  "Si tu pouvais vivre n'importe où, ce serait où ? Pourquoi ?",
  "Explique ton boulot ou tes études à quelqu'un qui n'y connaît rien.",
  "Raconte ton dernier voyage.",
  "Qu'est-ce que t'as mangé aujourd'hui ? C'était bon ?",
  "Envoie un message à un pote pour organiser une soirée.",
];

export const NOTIF_NUDGES = [
  "2 min ? Ton pote a un mot d'argot pour toi.",
  "Petit défi : comment on dit « I can't be bothered » ?",
  "T'as 60 secondes ? Écoute et écris.",
  "Raconte ta journée en 2 phrases. Je corrige.",
  "Une carte à revoir t'attend.",
];
