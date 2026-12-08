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
  { id: 'p1', fr: "Du coup…", en: "So… / As a result…", reg: 2, ex: "Du coup, on fait quoi ce soir ?", exEn: "So, what are we doing tonight?", note: "The #1 filler word in Paris. Use it to start almost anything." },
  { id: 'p2', fr: "En fait…", en: "Actually… / Basically…", reg: 1, ex: "En fait, j'ai pas trop compris.", exEn: "Actually, I didn't really get it." },
  { id: 'p3', fr: "Genre…", en: "Like…", reg: 2, ex: "Il était genre super énervé.", exEn: "He was like, super mad." },
  { id: 'p4', fr: "J'sais pas", en: "I dunno", reg: 2, ex: "J'sais pas, ça dépend.", exEn: "I dunno, it depends.", note: "Written 'je ne sais pas', said 'chépa'. The 'ne' basically disappears in speech." },
  { id: 'p5', fr: "Ça te dit de… ?", en: "Do you feel like… ?", reg: 2, ex: "Ça te dit d'aller boire un verre ?", exEn: "Wanna go grab a drink?" },
  { id: 'p6', fr: "J'ai la flemme", en: "I can't be bothered", reg: 2, ex: "J'ai trop la flemme de sortir.", exEn: "I really can't be bothered to go out." },
  { id: 'p7', fr: "C'est pas grave", en: "No worries / It's fine", reg: 1, ex: "T'es en retard ? C'est pas grave.", exEn: "You're late? No big deal." },
  { id: 'p8', fr: "Ça marche", en: "Sounds good / Works for me", reg: 1, ex: "Demain 19h ? — Ça marche !", exEn: "Tomorrow 7pm? — Sounds good!" },
  { id: 'p9', fr: "Carrément", en: "Totally / For sure", reg: 2, ex: "Tu viens ? — Carrément !", exEn: "You coming? — Totally!" },
  { id: 'p10', fr: "Grave", en: "Totally / Big time", reg: 2, ex: "T'as aimé ? — Grave.", exEn: "Did you like it? — Big time." },
  { id: 'p11', fr: "Je suis crevé(e)", en: "I'm exhausted", reg: 2, ex: "Je suis crevé, je rentre.", exEn: "I'm dead tired, I'm heading home." },
  { id: 'p12', fr: "Tu m'étonnes", en: "No kidding / Tell me about it", reg: 2, ex: "Il fait froid. — Tu m'étonnes !", exEn: "It's cold. — Tell me about it!" },
  { id: 'p13', fr: "Ça me saoule", en: "It's getting on my nerves / It bores me", reg: 2, ex: "Ce boulot me saoule.", exEn: "This job is doing my head in." },
  { id: 'p14', fr: "Je kiffe", en: "I love it / I'm into it", reg: 2, ex: "Je kiffe trop ce resto.", exEn: "I'm obsessed with this restaurant." },
  { id: 'p15', fr: "Ça va le faire", en: "It'll work out / It'll do", reg: 2, ex: "T'inquiète, ça va le faire.", exEn: "Don't worry, it'll be fine." },
  { id: 'p16', fr: "T'inquiète", en: "Don't worry about it", reg: 2, ex: "Merci ! — T'inquiète.", exEn: "Thanks! — Don't mention it.", note: "Also how young people say 'you're welcome'." },
  { id: 'p17', fr: "Il y a moyen ?", en: "Is it possible? / Any chance?", reg: 2, ex: "Y a moyen qu'on décale à 20h ?", exEn: "Any chance we push to 8pm?" },
  { id: 'p18', fr: "Je suis chaud(e)", en: "I'm down / I'm up for it", reg: 2, ex: "Un ciné ce soir ? — Je suis chaud !", exEn: "Movie tonight? — I'm down!" },
  { id: 'p19', fr: "C'est mort", en: "No way / It's not happening", reg: 2, ex: "Le dernier métro ? C'est mort.", exEn: "The last metro? Forget it." },
  { id: 'p20', fr: "Ça dépend", en: "It depends", reg: 1, ex: "Ça dépend de toi.", exEn: "It depends on you." },
  { id: 'p21', fr: "Je viens de…", en: "I just (did something)…", reg: 1, ex: "Je viens d'arriver.", exEn: "I just arrived.", note: "Spanish 'acabo de' = French 'je viens de'." },
  { id: 'p22', fr: "Je vais…", en: "I'm going to…", reg: 1, ex: "Je vais manger, j'ai la dalle.", exEn: "I'm gonna eat, I'm starving.", note: "Same as Spanish 'voy a + verb'. Easiest future tense there is." },
  { id: 'p23', fr: "J'ai envie de…", en: "I feel like / I want to…", reg: 1, ex: "J'ai envie d'une glace.", exEn: "I feel like an ice cream." },
  { id: 'p24', fr: "Ça fait longtemps !", en: "Long time no see!", reg: 1, ex: "Salut ! Ça fait longtemps !", exEn: "Hey! It's been ages!" },
  { id: 'p25', fr: "Quoi de neuf ?", en: "What's new?", reg: 1, ex: "Alors, quoi de neuf ?", exEn: "So, what's new?" },
  { id: 'p26', fr: "Ça roule", en: "All good / Sounds good", reg: 2, ex: "On se voit à 8h ? — Ça roule.", exEn: "See you at 8? — All good." },
  { id: 'p27', fr: "Je rigole", en: "I'm kidding", reg: 2, ex: "Mais non, je rigole !", exEn: "Nah, I'm just kidding!" },
  { id: 'p28', fr: "N'importe quoi", en: "Nonsense / Whatever", reg: 1, ex: "Il raconte n'importe quoi.", exEn: "He's talking nonsense." },
  { id: 'p29', fr: "Ça me va", en: "That works for me", reg: 1, ex: "Samedi ? Ça me va.", exEn: "Saturday? Works for me." },
  { id: 'p30', fr: "Tu vois ce que je veux dire ?", en: "You know what I mean?", reg: 1, ex: "C'est bizarre, tu vois ce que je veux dire ?", exEn: "It's weird, you know what I mean?" },
  { id: 'p31', fr: "Attends, je réfléchis", en: "Hold on, let me think", reg: 1, ex: "Euh… attends, je réfléchis.", exEn: "Uh… hold on, let me think.", note: "Your best friend when you need time to build a sentence." },
  { id: 'p32', fr: "Comment on dit… ?", en: "How do you say… ?", reg: 1, ex: "Comment on dit 'awkward' en français ?", exEn: "How do you say 'awkward' in French?" },
  { id: 'p33', fr: "Tu peux répéter ?", en: "Can you say that again?", reg: 1, ex: "Pardon, tu peux répéter plus lentement ?", exEn: "Sorry, can you say that again more slowly?" },
  { id: 'p34', fr: "Il faut que j'y aille", en: "I gotta go", reg: 1, ex: "Bon, il faut que j'y aille.", exEn: "Right, I gotta head out." },
  { id: 'p35', fr: "On se capte plus tard", en: "Catch you later", reg: 3, ex: "Ok, on se capte plus tard.", exEn: "Ok, catch you later." },
];

// Slang & swear words. Up to date as of late 2026; 'trend' notes whether it's fresh or a bit dated.
export const SLANG = [
  { id: 's1', fr: "Wesh", en: "Hey / Yo / What's up", reg: 3, ex: "Wesh, bien ou quoi ?", exEn: "Yo, you good?", note: "From Arabic. Greeting, filler, or surprise. Super common under 35." },
  { id: 's2', fr: "Bien ou quoi ?", en: "You good?", reg: 3, ex: "Wesh frérot, bien ou quoi ?", exEn: "Yo bro, you good?", note: "Answer: 'Bien et toi ?' or 'Tranquille'." },
  { id: 's3', fr: "Frérot / Frère", en: "Bro", reg: 3, ex: "Merci frérot.", exEn: "Thanks bro." },
  { id: 's4', fr: "Sah", en: "For real / I swear", reg: 3, ex: "Sah, c'était trop bien.", exEn: "For real, it was so good.", note: "From Arabic 'saha'. Very current. 'Sah quel plaisir' is a meme." },
  { id: 's5', fr: "En vrai", en: "Honestly / For real though", reg: 2, ex: "En vrai, je suis d'accord avec toi.", exEn: "Honestly, I agree with you.", note: "Everyone says this. Starts half of all opinions." },
  { id: 's6', fr: "Avoir le seum", en: "To be salty / gutted", reg: 3, ex: "J'ai le seum, on a perdu.", exEn: "I'm so salty, we lost." },
  { id: 's7', fr: "Chelou", en: "Weird / sketchy", reg: 3, ex: "Ce mec est chelou.", exEn: "That guy is sketchy.", note: "Verlan of 'louche'." },
  { id: 's8', fr: "Relou", en: "Annoying / a pain", reg: 3, ex: "T'es relou là.", exEn: "You're being annoying.", note: "Verlan of 'lourd'." },
  { id: 's9', fr: "Ouf", en: "Crazy / insane", reg: 3, ex: "Le concert était ouf !", exEn: "The concert was insane!", note: "Verlan of 'fou'. 'De ouf' = crazily: 'c'est bon de ouf'." },
  { id: 's10', fr: "Vénère", en: "Pissed off", reg: 3, ex: "Il est vénère contre moi.", exEn: "He's pissed at me.", note: "Verlan of 'énervé'." },
  { id: 's11', fr: "Meuf", en: "Girl / girlfriend", reg: 3, ex: "C'est ma meuf.", exEn: "That's my girlfriend.", note: "Verlan of 'femme'. Fine among friends, can sound crude to strangers." },
  { id: 's12', fr: "Mec", en: "Guy / boyfriend", reg: 2, ex: "Son mec est sympa.", exEn: "Her boyfriend is nice." },
  { id: 's13', fr: "Gênant", en: "Cringe / awkward", reg: 2, ex: "Trop gênant ce moment.", exEn: "That moment was so cringe." },
  { id: 's14', fr: "C'est carré", en: "It's sorted / Solid", reg: 3, ex: "Le plan est carré.", exEn: "The plan is solid." },
  { id: 's15', fr: "Askip", en: "Apparently", reg: 3, ex: "Askip il quitte Paris.", exEn: "Apparently he's leaving Paris.", note: "From 'à ce qu'il paraît'. Mostly texting, also said out loud." },
  { id: 's16', fr: "Tkt", en: "Don't worry (text)", reg: 3, ex: "Tkt je gère.", exEn: "Don't worry, I got it.", note: "Text spelling of 't'inquiète'." },
  { id: 's17', fr: "Mdr", en: "LOL", reg: 2, ex: "Mdr t'es con.", exEn: "LOL you're dumb.", note: "'Mort de rire'. 'Ptdr' = 'pété de rire', stronger." },
  { id: 's18', fr: "Jpp", en: "I can't anymore / I'm dying (text)", reg: 3, ex: "Jpp de cette vidéo.", exEn: "I'm dying at this video.", note: "'J'en peux plus'." },
  { id: 's19', fr: "Le boulot", en: "Work / job", reg: 2, ex: "Je sors du boulot.", exEn: "I'm just leaving work." },
  { id: 's20', fr: "La thune", en: "Money / cash", reg: 3, ex: "J'ai plus de thune.", exEn: "I'm broke.", note: "Also 'le fric', 'la maille', 'les sous' (softer)." },
  { id: 's21', fr: "Avoir la dalle", en: "To be starving", reg: 3, ex: "J'ai la dalle, on mange ?", exEn: "I'm starving, shall we eat?" },
  { id: 's22', fr: "Kiffer", en: "To love / be into", reg: 2, ex: "Il te kiffe, c'est sûr.", exEn: "He's into you, for sure." },
  { id: 's23', fr: "Se taper un délire", en: "To have a laugh / go off on a bit", reg: 3, ex: "On s'est tapé un délire hier.", exEn: "We had such a laugh yesterday." },
  { id: 's24', fr: "Ça passe", en: "It's fine / It works", reg: 2, ex: "Ça passe, t'inquiète.", exEn: "It's fine, don't worry." },
  { id: 's25', fr: "C'est chaud", en: "It's tough / dicey", reg: 2, ex: "Arriver à 8h ? C'est chaud.", exEn: "Get there by 8? That's tough." },
  { id: 's26', fr: "Bader", en: "To feel down / have a bad trip", reg: 3, ex: "Je bade un peu ce soir.", exEn: "I'm kinda down tonight." },
  { id: 's27', fr: "Être en PLS", en: "To be wrecked / a mess", reg: 3, ex: "Après la soirée, j'étais en PLS.", exEn: "After the party I was a total wreck.", note: "PLS = recovery position (first aid). Hugely common." },
  { id: 's28', fr: "Un truc de ouf", en: "Something crazy", reg: 3, ex: "Il m'est arrivé un truc de ouf.", exEn: "Something crazy happened to me." },
  { id: 's29', fr: "Ghoster", en: "To ghost", reg: 2, ex: "Elle m'a ghosté.", exEn: "She ghosted me.", note: "Anglicisme. Also 'crush', 'date', 'chill', 'flex'." },
  { id: 's30', fr: "Flex", en: "To show off", reg: 3, ex: "Arrête de flex avec ta montre.", exEn: "Stop flexing your watch." },
  { id: 's31', fr: "Cheum", en: "Ugly", reg: 3, ex: "Ce pull est cheum.", exEn: "That sweater is ugly.", note: "Verlan of 'moche'." },
  { id: 's32', fr: "Gova", en: "Car", reg: 3, ex: "Il a une nouvelle gova.", exEn: "He's got a new ride.", note: "Verlan of 'voiture' (sort of). 'Caisse' is more common." },
  { id: 's33', fr: "Zarbi", en: "Weird", reg: 3, ex: "C'est zarbi, non ?", exEn: "That's weird, no?", note: "Verlan of 'bizarre'." },
  { id: 's34', fr: "Tranquille / Tranquillou", en: "Chill / No stress", reg: 2, ex: "Ça va ? — Tranquille.", exEn: "You good? — Chillin'." },
  { id: 's35', fr: "Bref", en: "Anyway", reg: 1, ex: "Bref, j'ai raté le train.", exEn: "Anyway, I missed the train." },
  { id: 's36', fr: "Daron / Daronne", en: "Dad / Mom", reg: 3, ex: "Mes darons sont là ce week-end.", exEn: "My folks are here this weekend." },
  { id: 's37', fr: "Bouffer / La bouffe", en: "To eat / food", reg: 2, ex: "On bouffe où ?", exEn: "Where are we eating?" },
  { id: 's38', fr: "Pécho", en: "To hook up with / pick up", reg: 3, ex: "Il a pécho en soirée.", exEn: "He hooked up with someone at the party." },
  { id: 's39', fr: "Être en mode…", en: "To be in … mode", reg: 2, ex: "Je suis en mode chill ce soir.", exEn: "I'm in chill mode tonight." },
  { id: 's40', fr: "Ça part en couille", en: "It's going to shit", reg: 4, ex: "La soirée part en couille.", exEn: "The party is going off the rails.", pack: 'gros' },
  // Gros mots
  { id: 'g1', fr: "Putain", en: "Fuck / Damn", reg: 4, ex: "Putain, j'ai oublié mes clés !", exEn: "Fuck, I forgot my keys!", note: "THE French swear. Punctuation-level common. Soft version: 'punaise' or 'purée'.", pack: 'gros' },
  { id: 'g2', fr: "Merde", en: "Shit", reg: 4, ex: "Merde, il pleut.", exEn: "Shit, it's raining.", note: "Mild. Also 'bonne merde' = break a leg (theatre).", pack: 'gros' },
  { id: 'g3', fr: "Mince / Zut", en: "Darn / Shoot", reg: 1, ex: "Mince, j'ai raté le bus.", exEn: "Darn, I missed the bus.", note: "Safe versions you can say in front of anyone's grandma.", pack: 'gros' },
  { id: 'g4', fr: "Bordel", en: "Mess / Damn it", reg: 4, ex: "C'est quoi ce bordel ?", exEn: "What the hell is this mess?", note: "Literally 'brothel'. 'Ta chambre, c'est le bordel' = your room's a mess.", pack: 'gros' },
  { id: 'g5', fr: "Con / Conne", en: "Idiot / dumbass", reg: 4, ex: "T'es con ou quoi ?", exEn: "Are you dumb or what?", note: "Between friends it's almost affectionate. 'C'est con' = that's dumb / too bad.", pack: 'gros' },
  { id: 'g6', fr: "Connard / Connasse", en: "Asshole / bitch", reg: 5, ex: "Quel connard ce mec.", exEn: "What an asshole.", note: "An actual insult. Don't use with strangers.", pack: 'gros' },
  { id: 'g7', fr: "Chiant", en: "Annoying / boring as hell", reg: 4, ex: "Ce film est chiant.", exEn: "This movie is boring as hell.", pack: 'gros' },
  { id: 'g8', fr: "Fais chier", en: "This sucks / So annoying", reg: 4, ex: "Fais chier, le métro est en grève.", exEn: "Ugh, the metro's on strike.", note: "'Tu me fais chier' = you're pissing me off.", pack: 'gros' },
  { id: 'g9', fr: "J'en ai rien à foutre", en: "I don't give a fuck", reg: 4, ex: "Franchement, j'en ai rien à foutre.", exEn: "Honestly, I don't give a fuck.", note: "Softer: 'je m'en fiche'. Medium: 'je m'en fous'.", pack: 'gros' },
  { id: 'g10', fr: "Ta gueule", en: "Shut up / Shut your mouth", reg: 5, ex: "Oh, ta gueule !", exEn: "Oh, shut up!", note: "Rude, but between close friends it's banter. 'Ferme-la' is milder.", pack: 'gros' },
  { id: 'g11', fr: "Se casser", en: "To leave / get out", reg: 2, ex: "Allez, on se casse.", exEn: "Come on, let's get out of here.", note: "'Casse-toi !' = get lost.", pack: 'gros' },
  { id: 'g12', fr: "Foutre le bordel", en: "To make a mess / cause chaos", reg: 4, ex: "Il fout le bordel partout.", exEn: "He causes chaos everywhere.", pack: 'gros' },
  { id: 'g13', fr: "Enfoiré", en: "Bastard", reg: 5, ex: "Ah l'enfoiré, il m'a eu !", exEn: "Ah, the bastard got me!", note: "Can be playful ('you got me, you bastard') or harsh. Tone is everything.", pack: 'gros' },
  { id: 'g14', fr: "Bordel de merde", en: "Goddammit / Fucking hell", reg: 5, ex: "Bordel de merde, encore en panne !", exEn: "Fucking hell, broken again!", pack: 'gros' },
  { id: 'g15', fr: "Bâtard", en: "Bastard / jerk", reg: 5, ex: "Quel bâtard.", exEn: "What a jerk.", note: "Strong. Among teens also an all-purpose insult.", pack: 'gros' },
];

// "Comment on dit ?" production prompts. models = natural spoken answers, first = best.
export const SAY = [
  { id: 'c1', en: "Tell a friend you're running 10 minutes late.", models: ["J'ai dix minutes de retard, désolé !", "Je suis en retard de dix minutes, sorry !"], hint: "avoir … de retard" , lvl: 1 },
  { id: 'c2', en: "Ask someone if they want to grab a drink tonight.", models: ["Ça te dit d'aller boire un verre ce soir ?", "On va boire un verre ce soir ?"], hint: "Ça te dit de…", lvl: 1 },
  { id: 'c3', en: "Say you can't be bothered to cook.", models: ["J'ai la flemme de cuisiner.", "J'ai trop la flemme de faire à manger."], hint: "avoir la flemme de…", lvl: 1 },
  { id: 'c4', en: "Say you just got home.", models: ["Je viens de rentrer.", "Je viens d'arriver chez moi."], hint: "venir de + verb", lvl: 1 },
  { id: 'c5', en: "Say you're going to the gym tomorrow.", models: ["Je vais à la salle demain.", "Demain je vais à la salle."], hint: "la salle (de sport)", lvl: 1 },
  { id: 'c6', en: "Say the movie was really good.", models: ["Le film était trop bien.", "Le film était vraiment bien."], hint: "trop bien = really good", lvl: 1 },
  { id: 'c7', en: "Ask where the nearest metro station is.", models: ["Elle est où, la station de métro la plus proche ?", "Où est la station de métro la plus proche ?"], hint: "la plus proche", lvl: 1 },
  { id: 'c8', en: "Say you didn't understand, and ask them to repeat.", models: ["J'ai pas compris, tu peux répéter ?", "Désolé, j'ai pas compris. Tu peux répéter ?"], hint: "J'ai pas…", lvl: 1 },
  { id: 'c9', en: "Say you're exhausted and going to bed.", models: ["Je suis crevé, je vais me coucher.", "Je suis mort, je vais dormir."], hint: "se coucher", lvl: 1 },
  { id: 'c10', en: "Tell a friend 'no worries, it's fine'.", models: ["T'inquiète, c'est pas grave.", "C'est rien, t'inquiète."], hint: "t'inquiète", lvl: 1 },
  { id: 'c11', en: "Say you've been living in California for 4 years.", models: ["J'habite en Californie depuis quatre ans.", "Ça fait quatre ans que j'habite en Californie."], hint: "depuis + present tense", lvl: 2 },
  { id: 'c12', en: "Say you went out with friends last night.", models: ["Je suis sorti avec des potes hier soir.", "Hier soir, je suis sorti avec des amis."], hint: "sortir takes être", lvl: 2 },
  { id: 'c13', en: "Say you'd love to visit Marseille one day.", models: ["J'aimerais trop visiter Marseille un jour.", "J'adorerais aller à Marseille un jour."], hint: "j'aimerais…", lvl: 2 },
  { id: 'c14', en: "Say honestly, you don't really like techno.", models: ["En vrai, j'aime pas trop la techno.", "Franchement, la techno c'est pas trop mon truc."], hint: "c'est pas mon truc", lvl: 2 },
  { id: 'c15', en: "Ask your friend what they did this weekend.", models: ["T'as fait quoi ce week-end ?", "Qu'est-ce que t'as fait ce week-end ?"], hint: "T'as fait quoi…", lvl: 1 },
  { id: 'c16', en: "Say you're salty because your team lost.", models: ["J'ai le seum, mon équipe a perdu.", "J'ai trop le seum, on a perdu."], hint: "avoir le seum", lvl: 2 },
  { id: 'c17', en: "Say 'that guy is kinda sketchy'.", models: ["Ce mec est un peu chelou.", "Il est chelou, ce mec."], hint: "verlan of louche", lvl: 2 },
  { id: 'c18', en: "Say you need to study for an exam.", models: ["Je dois réviser pour un exam.", "Il faut que je révise pour un examen."], hint: "réviser = to study (for a test)", lvl: 2 },
  { id: 'c19', en: "Ask if it's possible to push dinner to 9pm.", models: ["Y a moyen qu'on décale le dîner à 21h ?", "On peut décaler le dîner à 21h ?"], hint: "décaler = to push back", lvl: 2 },
  { id: 'c20', en: "Say you've never been to Paris but you really want to go.", models: ["Je suis jamais allé à Paris, mais j'ai trop envie d'y aller.", "J'ai jamais été à Paris, mais j'ai vraiment envie d'y aller."], hint: "y aller", lvl: 3 },
  { id: 'c21', en: "Say if you had more time, you'd learn faster.", models: ["Si j'avais plus de temps, j'apprendrais plus vite."], hint: "si + imparfait, conditionnel", lvl: 3 },
  { id: 'c22', en: "Say 'I'm a student, I work in a lab'.", models: ["Je suis étudiant, je bosse dans un labo.", "Je suis étudiant et je travaille dans un laboratoire."], hint: "bosser = to work (familier)", lvl: 2 },
  { id: 'c23', en: "Say you're down for a movie tonight.", models: ["Je suis chaud pour un ciné ce soir.", "Un ciné ce soir ? Carrément."], hint: "être chaud", lvl: 2 },
  { id: 'c24', en: "Tell someone 'I'll text you later'.", models: ["Je t'envoie un message plus tard.", "Je t'écris plus tard."], hint: "envoyer un message / un texto", lvl: 1 },
  { id: 'c25', en: "Say it was so cringe.", models: ["C'était trop gênant.", "C'était hyper gênant."], hint: "gênant", lvl: 1 },
  { id: 'c26', en: "Say you've been waiting for 20 minutes.", models: ["Ça fait vingt minutes que j'attends.", "J'attends depuis vingt minutes."], hint: "ça fait … que", lvl: 2 },
  { id: 'c27', en: "Say you prefer staying in tonight.", models: ["Je préfère rester chez moi ce soir.", "Ce soir je préfère rester à la maison."], hint: "rester chez moi", lvl: 1 },
  { id: 'c28', en: "Ask the waiter for the check.", models: ["L'addition, s'il vous plaît.", "On pourrait avoir l'addition, s'il vous plaît ?"], hint: "l'addition", lvl: 1 },
];

// Listening bank (dictation + bilan). lvl 1 = slow/basic, 3 = fast/slangy.
export const LISTEN = [
  { id: 'l1', fr: "Je suis en retard, désolé.", en: "I'm late, sorry.", lvl: 1 },
  { id: 'l2', fr: "On se retrouve devant le café.", en: "Let's meet in front of the café.", lvl: 1 },
  { id: 'l3', fr: "Tu veux boire quelque chose ?", en: "Do you want something to drink?", lvl: 1 },
  { id: 'l4', fr: "Il fait super beau aujourd'hui.", en: "The weather is really nice today.", lvl: 1 },
  { id: 'l5', fr: "J'ai pas le temps ce soir.", en: "I don't have time tonight.", lvl: 1 },
  { id: 'l6', fr: "C'est combien, le croissant ?", en: "How much is the croissant?", lvl: 1 },
  { id: 'l7', fr: "Je viens de finir le boulot.", en: "I just finished work.", lvl: 2 },
  { id: 'l8', fr: "T'as fait quoi hier soir ?", en: "What did you do last night?", lvl: 2 },
  { id: 'l9', fr: "Ça fait longtemps qu'on s'est pas vus.", en: "It's been a long time since we saw each other.", lvl: 2 },
  { id: 'l10', fr: "J'ai trop la flemme de sortir.", en: "I really can't be bothered to go out.", lvl: 2 },
  { id: 'l11', fr: "Y a moyen qu'on décale à demain ?", en: "Any chance we push it to tomorrow?", lvl: 2 },
  { id: 'l12', fr: "Il est vachement sympa, ton pote.", en: "Your friend is really nice.", lvl: 2 },
  { id: 'l13', fr: "Le métro est encore en grève, c'est relou.", en: "The metro is on strike again, it's annoying.", lvl: 2 },
  { id: 'l14', fr: "Wesh, bien ou quoi ? Ça fait un bail !", en: "Yo, you good? It's been ages!", lvl: 3 },
  { id: 'l15', fr: "En vrai, j'ai le seum, on a perdu de ouf.", en: "Honestly, I'm salty, we lost big time.", lvl: 3 },
  { id: 'l16', fr: "Askip il s'est fait ghoster par sa meuf.", en: "Apparently he got ghosted by his girlfriend.", lvl: 3 },
  { id: 'l17', fr: "Chais pas, on verra bien, tkt.", en: "Dunno, we'll see, don't worry.", lvl: 3 },
  { id: 'l18', fr: "Si t'es chaud, on se capte vers vingt heures.", en: "If you're down, let's meet up around 8pm.", lvl: 3 },
  { id: 'l19', fr: "J'ai la dalle, on se fait un kebab ?", en: "I'm starving, shall we grab a kebab?", lvl: 3 },
  { id: 'l20', fr: "Putain, j'ai encore oublié mon passe Navigo.", en: "Damn, I forgot my metro pass again.", lvl: 3 },
];

// Pocket grammar: 60-second ideas that unlock speaking. Each has a 2-question quiz.
export const GRAMMAR = [
  {
    id: 'gr1', title: "Spoken negation: drop the 'ne'", hook: "Nobody says 'je ne sais pas'.",
    body: `<p>Written French wraps verbs in <b>ne … pas</b>. Spoken French mostly drops the <b>ne</b>.</p>
<ul><li><i>Je ne sais pas</i> → <b>J'sais pas</b> (said “chépa”)</li><li><i>Il n'y a pas</i> → <b>Y a pas</b></li><li><i>Ce n'est pas grave</i> → <b>C'est pas grave</b></li></ul>
<p>Keep the <b>pas</b>. That's what carries the “not”.</p>`,
    quiz: [
      { q: "Most natural way to say “I don't like it” to a friend?", options: ["J'aime pas ça", "Je ne l'aime pas du tout point", "Je pas aime"], a: 0 },
      { q: "“Y a pas de problème” means…", options: ["There's no problem", "There is a problem", "Is there a problem?"], a: 0 },
    ],
  },
  {
    id: 'gr2', title: "Talk about the past: avoir + past participle", hook: "One past tense covers 90% of stories.",
    body: `<p>The <b>passé composé</b> = <b>avoir</b> (conjugated) + past participle.</p>
<ul><li>j'<b>ai</b> mangé · t'<b>as</b> vu · il <b>a</b> fait · on <b>a</b> bu</li></ul>
<p>Participles: <b>-er → -é</b> (mangé, parlé), <b>-ir → -i</b> (fini, dormi). Common irregulars: fait, vu, bu, pris, eu, été, dit.</p>
<p>Spanish brain: it's like <i>he comido</i>, but French uses it for simple past too (“I ate”).</p>`,
    quiz: [
      { q: "“I saw the movie”", options: ["J'ai vu le film", "Je vu le film", "J'ai voir le film"], a: 0 },
      { q: "“We drank too much”", options: ["On a bu trop", "On a trop bu", "On bu trop"], a: 1 },
    ],
  },
  {
    id: 'gr3', title: "The être verbs (movement)", hook: "Going, coming, leaving use être.",
    body: `<p>A small set of verbs take <b>être</b> instead of avoir in the past. Mostly movement and change of state:</p>
<p><b>aller, venir, partir, arriver, sortir, rentrer, rester, tomber, naître, mourir</b> (+ monter, descendre, entrer, retourner, devenir).</p>
<ul><li>Je <b>suis</b> allé(e) · Il <b>est</b> parti · On <b>est</b> sortis</li></ul>
<p>Plus every reflexive verb: je <b>me suis</b> levé.</p>`,
    quiz: [
      { q: "“I went out last night”", options: ["J'ai sorti hier soir", "Je suis sorti hier soir", "Je sortais hier soir"], a: 1 },
      { q: "“She arrived late”", options: ["Elle a arrivé en retard", "Elle est arrivée en retard", "Elle arrive en retard hier"], a: 1 },
    ],
  },
  {
    id: 'gr4', title: "'On' instead of 'nous'", hook: "On = we, in real life.",
    body: `<p>In conversation, <b>on</b> replaces <b>nous</b> almost always. And it conjugates like <b>il</b>, so it's easier!</p>
<ul><li><i>Nous allons</i> → <b>On va</b></li><li><i>Nous avons mangé</i> → <b>On a mangé</b></li></ul>
<p>“On y va ?” = “Shall we go?” You'll hear it 50 times a day.</p>`,
    quiz: [
      { q: "“We're going to the beach”", options: ["On va à la plage", "On allons à la plage", "On vont à la plage"], a: 0 },
      { q: "“On y va ?” means…", options: ["Shall we go?", "Are they there?", "Where is it?"], a: 0 },
    ],
  },
  {
    id: 'gr5', title: "Future without effort: aller + verb", hook: "Je vais + infinitive. Done.",
    body: `<p>Exactly like Spanish <i>voy a + verb</i>:</p>
<ul><li>Je <b>vais</b> manger · Tu <b>vas</b> voir · On <b>va</b> sortir · Ils <b>vont</b> venir</li></ul>
<p>The fancy future tense (<i>je mangerai</i>) exists, but in speech this one wins.</p>`,
    quiz: [
      { q: "“I'm going to call you”", options: ["Je vais t'appeler", "Je vais appeler toi", "Je t'appeler vais"], a: 0 },
      { q: "“They're gonna love it”", options: ["Ils vont adorer", "Ils va adorer", "Ils vont adorent"], a: 0 },
    ],
  },
  {
    id: 'gr6', title: "Questions the easy way", hook: "Just raise your voice.",
    body: `<p>Forget inversion (<i>Veux-tu… ?</i>). Spoken French asks questions by tone, or by putting the question word at the end:</p>
<ul><li>Tu viens ? ↗</li><li>Tu fais <b>quoi</b> ? · T'es <b>où</b> ? · Ça coûte <b>combien</b> ?</li><li>Or add <b>est-ce que</b>: <i>Est-ce que tu viens ?</i></li></ul>`,
    quiz: [
      { q: "Most natural “Where are you?” by text", options: ["Où es-tu ?", "T'es où ?", "Où tu es est ?"], a: 1 },
      { q: "“What are you doing tonight?”", options: ["Tu fais quoi ce soir ?", "Quoi fais tu ce soir ?", "Tu quoi fais ce soir ?"], a: 0 },
    ],
  },
  {
    id: 'gr7', title: "Le / la: gender survival", hook: "Guess smart, don't freeze.",
    body: `<p>You'll get genders wrong. Everyone will understand you anyway. Quick tells:</p>
<ul><li>Usually <b>feminine</b>: ends in <b>-tion, -sion, -té, -ette, -ure, -ence</b> (la nation, la liberté, la voiture)</li><li>Usually <b>masculine</b>: <b>-ment, -age, -eau, -isme</b> (le moment, le fromage, le bateau)</li></ul>
<p>Trap: <b>le</b> problème, <b>la</b> plage. Spanish brain often guesses right, but not always: <i>la leche</i> → <b>le</b> lait.</p>`,
    quiz: [
      { q: "Which is feminine?", options: ["voyage", "situation", "gâteau"], a: 1 },
      { q: "Spanish 'la leche' → French…", options: ["la lait", "le lait", "les laits"], a: 1 },
    ],
  },
  {
    id: 'gr8', title: "Imparfait: setting the scene", hook: "Was doing / used to.",
    body: `<p>Passé composé = what happened. <b>Imparfait</b> = background, habits, descriptions.</p>
<p>Take the <b>nous</b> form, drop <i>-ons</i>, add <b>-ais, -ais, -ait, -ions, -iez, -aient</b>.</p>
<ul><li>C'<b>était</b> trop bien · Il <b>faisait</b> froid · Quand j'<b>étais</b> petit…</li></ul>
<p>Spanish brain: same split as <i>pretérito</i> vs <i>imperfecto</i>. You already know this!</p>`,
    quiz: [
      { q: "“It was so good” (describing a party)", options: ["C'a été trop bien", "C'était trop bien", "C'est trop bien été"], a: 1 },
      { q: "“When I was a kid, I played soccer”", options: ["Quand j'étais petit, je jouais au foot", "Quand j'ai été petit, j'ai joué au foot", "Quand je suis petit, je joue au foot"], a: 0 },
    ],
  },
  {
    id: 'gr9', title: "Depuis & ça fait… que", hook: "How long something's been going on.",
    body: `<p>English uses “I have been living”. French uses the <b>present</b>:</p>
<ul><li>J'<b>habite</b> ici <b>depuis</b> 3 ans.</li><li><b>Ça fait</b> 3 ans <b>que</b> j'habite ici.</li></ul>
<p>Spanish: <i>hace 3 años que vivo aquí</i>. Same structure!</p>`,
    quiz: [
      { q: "“I've been learning French for a month”", options: ["J'apprends le français depuis un mois", "J'ai appris le français depuis un mois", "J'apprenais le français pour un mois"], a: 0 },
      { q: "“Ça fait une heure que j'attends” means…", options: ["I waited an hour ago", "I've been waiting for an hour", "I'll wait an hour"], a: 1 },
    ],
  },
  {
    id: 'gr10', title: "Tu vs vous", hook: "Who gets which.",
    body: `<p><b>Tu</b>: friends, people your age, anyone under ~35 in casual settings, apps, bars.</p>
<p><b>Vous</b>: strangers older than you, shops, waiters, bosses (at first), and any group of people.</p>
<p>When in doubt with an adult stranger, start with <b>vous</b>. If they say “on peut se tutoyer”, switch.</p>`,
    quiz: [
      { q: "Asking a pharmacist for help", options: ["Tu peux m'aider ?", "Vous pouvez m'aider ?"], a: 1 },
      { q: "Someone your age at a party", options: ["Tu viens d'où ?", "Vous venez d'où, monsieur ?"], a: 0 },
    ],
  },
];

// Longer readings with glossary and comprehension quiz.
export const READINGS = [
  {
    id: 'r1', title: "Le premier jour", sub: "Arriving in Paris, finding the apartment", lvl: 'A2', mins: 6,
    paras: [
      { fr: "Léa arrive à Paris un lundi matin. Il pleut, évidemment. Elle sort de la gare de Lyon avec deux valises énormes et un téléphone presque mort.", en: "Léa arrives in Paris on a Monday morning. It's raining, obviously. She comes out of Gare de Lyon with two huge suitcases and an almost-dead phone." },
      { fr: "Son nouvel appart est dans le onzième, au cinquième étage. Sans ascenseur. Elle monte les escaliers en soufflant et se dit : « Bon, au moins, je vais avoir des mollets de ouf. »", en: "Her new apartment is in the 11th, on the sixth floor (fifth in French counting). No elevator. She climbs the stairs, out of breath, and thinks: “Well, at least I'm going to have crazy calves.”" },
      { fr: "Sa coloc, Inès, ouvre la porte. « Salut ! T'es Léa ? Entre, entre. Tu veux un café ? » Léa sourit. Elle est crevée, mais elle se sent déjà un peu chez elle.", en: "Her roommate, Inès, opens the door. “Hi! You're Léa? Come in, come in. Want a coffee?” Léa smiles. She's exhausted, but she already feels a bit at home." },
      { fr: "Le soir, elles vont boire un verre dans un petit bar du quartier. Inès connaît tout le monde. « Ici, c'est le meilleur spot du coin, tu verras. »", en: "In the evening, they go for a drink at a little bar in the neighborhood. Inès knows everyone. “This is the best spot around, you'll see.”" },
    ],
    gloss: [["valises", "suitcases"], ["appart", "apartment (short for appartement)"], ["étage", "floor"], ["ascenseur", "elevator"], ["en soufflant", "out of breath"], ["mollets", "calves"], ["coloc", "roommate"], ["crevée", "exhausted"], ["quartier", "neighborhood"], ["du coin", "around here, local"]],
    quiz: [
      { q: "What's the weather like when Léa arrives?", options: ["Sunny", "Raining", "Snowing"], a: 1 },
      { q: "Why does she joke about her calves?", options: ["She runs a lot", "No elevator, lots of stairs", "She plays soccer"], a: 1 },
      { q: "Who is Inès?", options: ["Her roommate", "Her sister", "The bartender"], a: 0 },
    ],
  },
  {
    id: 'r2', title: "Le date raté", sub: "A first date that goes sideways", lvl: 'A2+', mins: 7,
    paras: [
      { fr: "Hugo a un date ce soir. Il a matché avec Camille sur une appli il y a une semaine. Ils ont parlé tous les jours, et elle a l'air trop cool.", en: "Hugo has a date tonight. He matched with Camille on an app a week ago. They've talked every day, and she seems really cool." },
      { fr: "Ils se retrouvent devant un bar à vin. Hugo est un peu stressé. Il dit « Bonsoir » au lieu de « Salut », et il lui fait la bise… trois fois. Camille rigole : « Trois ? T'es du Sud, toi ? »", en: "They meet in front of a wine bar. Hugo is a little nervous. He says “Good evening” instead of “Hi”, and he greets her with kisses on the cheek… three times. Camille laughs: “Three? Are you from the South?”" },
      { fr: "La conversation commence bien. Mais Hugo parle de son ex. Puis encore de son ex. Camille regarde son téléphone. C'est gênant.", en: "The conversation starts well. But Hugo talks about his ex. Then about his ex again. Camille looks at her phone. It's awkward." },
      { fr: "À la fin, elle dit : « C'était sympa ! On se capte ? » Hugo rentre chez lui, content. Trois jours plus tard, toujours pas de message. Il a été ghosté.", en: "At the end she says: “That was nice! Catch you later?” Hugo goes home, happy. Three days later, still no message. He's been ghosted." },
    ],
    gloss: [["un date", "a date (anglicism)"], ["a matché", "matched (on an app)"], ["appli", "app"], ["a l'air", "seems"], ["se retrouvent", "meet up"], ["au lieu de", "instead of"], ["fait la bise", "kisses on the cheek (greeting)"], ["rigole", "laughs"], ["gênant", "awkward, cringe"], ["On se capte", "catch you later"], ["ghosté", "ghosted"]],
    quiz: [
      { q: "How many cheek kisses does Hugo give?", options: ["One", "Two", "Three"], a: 2 },
      { q: "What goes wrong?", options: ["He's late", "He keeps talking about his ex", "He spills wine"], a: 1 },
      { q: "What happens after?", options: ["They meet again", "She ghosts him", "He ghosts her"], a: 1 },
    ],
  },
  {
    id: 'r3', title: "Grève !", sub: "A very Parisian Tuesday", lvl: 'B1', mins: 7,
    paras: [
      { fr: "Mardi, 7h45. Samir regarde l'appli de la RATP : « Trafic très perturbé, mouvement social. » Encore une grève. Il soupire.", en: "Tuesday, 7:45. Samir checks the RATP (Paris transit) app: “Traffic heavily disrupted, industrial action.” Another strike. He sighs." },
      { fr: "Il a une réunion importante à 9h à la Défense. En métro, c'est trente minutes. Aujourd'hui, c'est mission impossible. Il prend un Vélib', mais il n'y a plus de vélos électriques. Évidemment.", en: "He has an important meeting at 9 at La Défense. By metro it's thirty minutes. Today it's mission impossible. He grabs a Vélib' (city bike), but there are no electric bikes left. Obviously." },
      { fr: "Il pédale pendant cinquante minutes, sous la pluie, entre les voitures et les trottinettes. Il arrive trempé, à 9h05. Son chef le regarde : « Ah, Samir ! T'inquiète, la réunion est décalée à 10h. Le chef de projet est bloqué à Châtelet. »", en: "He pedals for fifty minutes, in the rain, between cars and scooters. He arrives soaked at 9:05. His boss looks at him: “Ah, Samir! Don't worry, the meeting's pushed to 10. The project lead is stuck at Châtelet.”" },
      { fr: "Samir sourit jaune. « Super. Trop bien. » Il va chercher un café et un sèche-mains.", en: "Samir forces a smile. “Great. Awesome.” He goes to find a coffee and a hand dryer." },
    ],
    gloss: [["perturbé", "disrupted"], ["mouvement social", "strike action (euphemism)"], ["grève", "strike"], ["soupire", "sighs"], ["réunion", "meeting"], ["trottinettes", "scooters"], ["trempé", "soaked"], ["décalée", "pushed back"], ["bloqué", "stuck"], ["sourit jaune", "forces a smile"]],
    quiz: [
      { q: "Why can't Samir take the metro?", options: ["It's a holiday", "There's a strike", "He lost his pass"], a: 1 },
      { q: "How does he get to work?", options: ["Taxi", "Bike", "Walking"], a: 1 },
      { q: "What's ironic at the end?", options: ["The meeting was pushed back anyway", "He got fired", "His boss biked too"], a: 0 },
    ],
  },
  {
    id: 'r4', title: "Le groupe WhatsApp", sub: "Reading real texting French", lvl: 'B1', mins: 5,
    paras: [
      { fr: "<b>Yanis :</b> wesh la team, ce soir on fait quoi ?? 🍻", en: "Yanis: yo team, what are we doing tonight??" },
      { fr: "<b>Chloé :</b> jsp jsuis crevée mdr. askip y a une soirée chez Max ?", en: "Chloé: dunno I'm exhausted lol. apparently there's a party at Max's?" },
      { fr: "<b>Max :</b> ouais venez !! ramenez à boire svp jai rien", en: "Max: yeah come!! bring drinks pls I have nothing" },
      { fr: "<b>Yanis :</b> trop chaud. Chloé tu viens ou t'as la flemme 👀", en: "Yanis: so down. Chloé you coming or can't be bothered 👀" },
      { fr: "<b>Chloé :</b> bon ok jarrive vers 22h. mais si c relou je me casse 😂", en: "Chloé: ok fine I'll get there around 10. but if it's lame I'm out" },
      { fr: "<b>Max :</b> tkt ça va être de ouf", en: "Max: don't worry it's gonna be insane" },
    ],
    gloss: [["la team", "the group / squad"], ["jsp", "je sais pas, I dunno"], ["askip", "apparently"], ["ramenez", "bring (plural)"], ["svp", "s'il vous plaît, please"], ["trop chaud", "so down"], ["c relou", "c'est relou, it's lame/annoying"], ["je me casse", "I'm leaving"], ["tkt", "t'inquiète, don't worry"], ["de ouf", "crazy (good)"]],
    quiz: [
      { q: "What does Max ask people to bring?", options: ["Food", "Drinks", "Music"], a: 1 },
      { q: "What will Chloé do if the party is lame?", options: ["Stay anyway", "Leave", "Call Yanis"], a: 1 },
      { q: "“jsp” stands for…", options: ["je suis prête", "je sais pas", "jamais sans pote"], a: 1 },
    ],
  },
  {
    id: 'r5', title: "Au marché", sub: "Sunday market small talk", lvl: 'A2', mins: 5,
    paras: [
      { fr: "Le dimanche matin, Paul va au marché d'Aligre. Il adore l'ambiance : les vendeurs crient, ça sent le fromage et les fraises.", en: "On Sunday mornings, Paul goes to the Aligre market. He loves the atmosphere: the vendors shout, it smells of cheese and strawberries." },
      { fr: "« Bonjour ! Je voudrais un kilo de tomates, s'il vous plaît. » Le vendeur lui donne un sac. « Et avec ceci ? » « C'est tout, merci. Ça fait combien ? » « Trois euros cinquante. »", en: "“Hello! I'd like a kilo of tomatoes, please.” The vendor hands him a bag. “Anything else?” “That's all, thanks. How much is it?” “Three fifty.”" },
      { fr: "Paul paie et goûte une fraise. Le vendeur fait un clin d'œil : « Elles sont bonnes, hein ? Allez, je vous en mets une barquette pour deux euros. » Paul craque. Évidemment.", en: "Paul pays and tastes a strawberry. The vendor winks: “They're good, huh? Go on, I'll give you a punnet for two euros.” Paul caves. Obviously." },
    ],
    gloss: [["marché", "market"], ["ambiance", "vibe, atmosphere"], ["vendeurs", "vendors"], ["ça sent", "it smells of"], ["Je voudrais", "I would like"], ["Et avec ceci ?", "Anything else? (classic shop phrase)"], ["Ça fait combien ?", "How much is it?"], ["goûte", "tastes"], ["clin d'œil", "wink"], ["barquette", "small tray / punnet"], ["craque", "gives in"]],
    quiz: [
      { q: "What does Paul buy first?", options: ["Strawberries", "Tomatoes", "Cheese"], a: 1 },
      { q: "“Et avec ceci ?” means…", options: ["Anything else?", "With this one?", "Is that yours?"], a: 0 },
      { q: "Why does Paul buy strawberries?", options: ["He planned to", "The vendor gives him a deal after a taste", "His friend asked"], a: 1 },
    ],
  },
];

// Role-play scenarios for simulated conversations.
export const SCENARIOS = [
  { id: 'v1', title: "Au café", sub: "Order and chat with the server", role: "Le serveur d'un café parisien, pressé mais sympa, qui vouvoie le client.", goal: "Order a drink and something to eat, ask for the wifi, pay.", opener: "Bonjour ! Qu'est-ce que je vous sers ?", lvl: 'A2' },
  { id: 'v2', title: "Soirée chez Max", sub: "Meet strangers at a house party", role: "Inès, 27 ans, amie de Max, curieuse et drôle, tutoie, parle avec un peu d'argot.", goal: "Introduce yourself, say what you do, find common ground, keep it going.", opener: "Salut ! Je crois qu'on se connaît pas. Moi c'est Inès. Tu connais Max d'où ?", lvl: 'A2+' },
  { id: 'v3', title: "Premier date", sub: "Wine bar, first date", role: "Camille, 28 ans, graphiste, un peu taquine, tutoie, aime les voyages et la musique.", goal: "Small talk, ask questions, tell a short story about yourself.", opener: "Hey ! Désolée, je suis un peu en retard, le métro était blindé. Ça va, toi ?", lvl: 'B1' },
  { id: 'v4', title: "Coloc en galère", sub: "Your roommate left a mess. Again.", role: "Théo, le coloc, de mauvaise foi, détendu, tutoie, parle familier.", goal: "Complain politely-ish, negotiate a cleaning schedule.", opener: "Wesh ! Ça va ? Pourquoi tu fais cette tête ?", lvl: 'B1' },
  { id: 'v5', title: "Le match au bar", sub: "Watching PSG with a fan", role: "Karim, 32 ans, fan du PSG, passionné, tutoie, chambreur, quelques gros mots quand il s'énerve.", goal: "Chat about the game, react to goals, talk trash a little.", opener: "Frérot, t'as vu cette action ? L'arbitre est aveugle ou quoi ?!", lvl: 'B1' },
  { id: 'v6', title: "Pharmacie", sub: "Explain you're sick", role: "La pharmacienne, professionnelle, patiente, vouvoie.", goal: "Describe symptoms, understand her advice, ask how often to take the medicine.", opener: "Bonjour, je peux vous aider ?", lvl: 'A2' },
  { id: 'v7', title: "Small talk au boulot", sub: "Coffee machine with a colleague", role: "Julie, collègue, sympa, tutoie, parle de tout et de rien.", goal: "Talk about the weekend, your work, plans for the holidays.", opener: "Coucou ! Alors, ce week-end, t'as fait un truc sympa ?", lvl: 'A2+' },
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
