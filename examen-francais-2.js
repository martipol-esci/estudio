/* Modelos de examen 6–11 · Français A1 · nivel difícil.
   Mismo formato que examen-francais.js (sur 20 · 2 heures), pero con más ítems por ejercicio, trampas típicas
   (elisión, nous voyageons / mangeons, toujours → jamais, tout → rien, ton amie, pays femenino / masculino / plural)
   y ejercicios que mezclan todo el temario: être, avoir, aller, faire, verbos en -ER, negación, à / au / en / aux,
   dans / chez, posesivos de todas las personas, il fait / il y a, estaciones y temperatura, femenino de
   nacionalidades y profesiones, un / une / des, pronombres tónicos, tu / vous, preguntas con quel / quelle,
   avoir faim / soif / froid / chaud / peur, números y fecha, familia, trabajo, avión y maleta, gustos y frecuencia. */
(function () {
const EX = window.EXAMENES && window.EXAMENES.francais;
if (!EX) return;
const B = '..................';
const L = (items, start) => `<ol${start ? ` start="${start}"` : ''}>` + items.map(t => `<li>${t}</li>`).join('') + '</ol>';
const VF = (items) => '<ol>' + items.map(t => `<li>${t} &nbsp; ☐ Vrai ☐ Faux<br>Justification : ${B}${B}</li>`).join('') + '</ol>';
const VFo = (items) => '<ol>' + items.map(t => `<li>${t} &nbsp; ☐ Vrai ☐ Faux</li>`).join('') + '</ol>';
const QCM = (items) => '<ol>' + items.map(([t, o]) => `<li>${t}<br>☐ ${o.join(' &nbsp; ☐ ')}</li>`).join('') + '</ol>';
const PROD = (n, task, s) => ({ n: `Exercice ${n} · Production écrite`, p: 4, q: task + '<br><i>Critères : réalisation de la tâche (tous les points demandés), vocabulaire, grammaire et conjugaison, organisation (salutation, formule finale). Moins de 60 mots : pénalisation.</i>', l: 14, s });

EX.modelos.push(

/* ================= MODÈLE 6 · une nouvelle collègue (difficile) ================= */
{ tema: 'Une nouvelle collègue · niveau difficile', secciones: [
  { h: 'Partie I – Grammaire et lexique (8 points)', qs: [
    { n: 'Exercice 1. Conjuguez au présent. Attention aux verbes irréguliers et à l’élision.', p: 2,
      q: L([`Nous ${B} (manger) à la cantine à midi.`, `Vous ${B} (faire) le planning de la semaine ?`, `Les stagiaires ${B} (aller) à la réunion à 9 heures.`, `J’ ${B} (avoir) froid dans ce bureau !`, `Mon chef et moi, nous ${B} (être) dans le même service.`, `Tu ${B} (préférer) le thé ou le café ?`, `Elles ${B} (faire) des photocopies.`, `J’ ${B} (étudier) le français le soir.`]) + '<i>0,25 par réponse</i>',
      s: L(['mangeons (on garde le e : mangeons)', 'faites (jamais « faisez »)', 'vont', 'ai (avoir froid)', 'sommes', 'préfères (é → è : tu préfères)', 'font', 'étudie (j’ + voyelle)']) },
    { n: 'Exercice 2. Répondez NON à chaque question avec une phrase complète.', p: 1.5,
      q: L(['Tu travailles le dimanche ?', 'Elle arrive toujours en retard ?', 'Vous mangez tout à la cantine ?', 'Il aime son bureau ?', 'Ils écoutent la radio au travail ?', 'Tu habites à Paris ?']),
      s: L(['Non, je ne travaille pas le dimanche.', 'Non, elle n’arrive jamais en retard. (toujours → jamais, n’ devant voyelle)', 'Non, nous ne mangeons rien à la cantine. (tout → rien)', 'Non, il n’aime pas son bureau.', 'Non, ils n’écoutent pas la radio au travail.', 'Non, je n’habite pas à Paris.']) },
    { n: 'Exercice 3. Complétez avec un adjectif possessif. Attention au possesseur.', p: 1.5,
      q: L([`Je te présente ${B} amie Léa. (à moi)`, `Monsieur Durand, voici ${B} badge. (à vous)`, `Les employés aiment ${B} directrice. (à eux)`, `Nous rangeons ${B} dossiers. (à nous)`, `Elle oublie toujours ${B} agenda. (à elle)`, `Tu as ${B} adresse électronique ? (à toi)`]),
      s: L(['mon (amie commence par une voyelle → mon)', 'votre', 'leur (une seule directrice)', 'nos', 'son', 'ton (adresse : féminin + voyelle → ton)']) },
    { n: 'Exercice 4. Complétez avec À, AU, EN, AUX, DANS ou CHEZ.', p: 1.5,
      q: L([`Notre filiale est ${B} Mexique.`, `Je travaille ${B} Renault, ${B} Lyon.`, `Les réunions ont lieu ${B} la salle 3.`, `Mon frère habite ${B} Pays-Bas.`, `Elle part ${B} Irlande la semaine prochaine.`, `Ce soir, je dîne ${B} mes parents.`]),
      s: L(['au (pays masculin)', 'chez (entreprise / personne) · à (ville)', 'dans (un lieu fermé)', 'aux (pluriel)', 'en (pays féminin / voyelle)', 'chez (personnes)']) },
    { n: 'Exercice 5. Écrivez le féminin et accordez la phrase.', p: 1,
      q: L([`Il est informaticien et canadien. → Elle est ${B} et ${B}.`, `C’est un vendeur coréen. → C’est une ${B} ${B}.`, `Mon directeur est grec. → Ma ${B} est ${B}.`, `Un infirmier belge → une ${B} belge.`]),
      s: L(['informaticienne · canadienne', 'vendeuse · coréenne', 'directrice · grecque', 'infirmière (belge ne change pas)']) },
    { n: 'Exercice 6. Écrivez la question avec QUEL / QUELLE (registre formel, VOUS).', p: 0.5,
      q: L([`${B} ? — Je suis comptable.`, `${B} ? — 06 45 12 30 18.`]),
      s: L(['Quelle est votre profession ?', 'Quel est votre numéro de téléphone ?']) }
  ]},
  { h: 'Partie II – Compréhension orale (4 points)', qs: [
    { n: 'Exercice 7. Écoutez la conversation entre deux collègues.', p: 4,
      audio: 'Bonjour, tu es la nouvelle stagiaire ? — Oui, je m’appelle Inès. Je suis portugaise, mais j’habite à Barcelone avec ma sœur. — Moi, c’est Thomas. Je suis assistant commercial. Tu travailles dans quel service ? — Au service marketing, avec madame Leroy. — Ah, ma directrice ! Elle est très sympathique. Le matin, nous faisons souvent une réunion à neuf heures et quart. Tu as faim ? Il y a une cafétéria au deuxième étage. — Non merci, mais j’ai soif. Il fait très chaud ici ! — Oui, il fait vingt-huit degrés dans le bureau. Le climatiseur ne marche jamais !',
      q: 'A. Vrai ou faux ? (0,5 par réponse)' + VFo(['Inès est portugaise.', 'Inès habite seule.', 'Thomas est directeur commercial.', 'Madame Leroy est la directrice du service marketing.']) + 'B. Répondez. (0,5 par réponse)' + L(['À quelle heure est la réunion du matin ?', 'Où est la cafétéria ?', 'Inès a faim ou soif ?', 'Quelle est la température dans le bureau ?'], 5), l: 4,
      s: 'A. 1 Vrai · 2 Faux (elle habite avec sa sœur) · 3 Faux (il est assistant commercial) · 4 Vrai.<br>B. 5 À neuf heures et quart. · 6 Au deuxième étage. · 7 Elle a soif. · 8 Vingt-huit degrés.' }
  ]},
  { h: 'Partie III – Compréhension écrite (4 points)', qs: [
    { n: 'Exercice 8. Lisez le courriel de Julien.', p: 4,
      ctx: 'Objet : Mon nouveau travail<br>Salut Camille,<br>Depuis lundi, je travaille chez Decathlon, à Lille, dans le service des ressources humaines. Mes collègues sont très sympas : Sarah est marocaine, elle est responsable du recrutement, et Paolo est italien, il est informaticien. Nous déjeunons toujours ensemble à la cantine. Le soir, je rentre à pied parce qu’il y a beaucoup d’embouteillages. Je n’aime pas beaucoup Lille en hiver : il fait froid, il pleut souvent et il y a du brouillard. Mais au printemps, c’est très joli ! Le week-end, je fais du vélo avec mon cousin.<br>Et toi ? Tu aimes ton travail à Madrid ?<br>Bises, Julien',
      q: 'A. Vrai ou faux ? Justifiez avec une phrase du texte. (0,5 par réponse)' + VF(['Julien travaille dans le service marketing.', 'Paolo est informaticien.', 'Julien rentre chez lui en voiture.', 'Julien adore Lille en hiver.']) + `B. Complétez. (0,25 par réponse) Entreprise : ${B} · Ville : ${B} · Nationalité de Sarah : ${B} · Activité du week-end : ${B}<br>C. Quel temps fait-il à Lille en hiver ? Donnez deux éléments. (1 point)`, l: 3,
      s: 'A. 1 Faux : « dans le service des ressources humaines » · 2 Vrai : « il est informaticien » · 3 Faux : « je rentre à pied » · 4 Faux : « Je n’aime pas beaucoup Lille en hiver ».<br>B. Decathlon · Lille · marocaine · du vélo (avec son cousin).<br>C. Il fait froid, il pleut souvent et il y a du brouillard (deux éléments).' }
  ]},
  { h: 'Partie IV – Production écrite (4 points)', qs: [
    PROD(9, 'Vous commencez un nouveau travail dans une entreprise francophone. Écrivez un courriel à un(e) ami(e) (60 à 80 mots). Dites dans quelle entreprise, dans quelle ville et dans quel service vous travaillez ; présentez deux collègues (prénom, nationalité, profession) ; décrivez une habitude avec un adverbe de fréquence ; dites ce que vous aimez et ce que vous détestez ; parlez du temps qu’il fait.',
      'Exemple (≈ 78 mots) : « Salut Lucas ! Je travaille chez L’Oréal, à Paris, dans le service communication. Ma collègue Yuki est japonaise, elle est graphiste, et Ahmed est tunisien, il est comptable. Nous prenons souvent un café ensemble à dix heures. J’adore mon bureau, mais je déteste le métro le matin : il y a trop de monde ! Il fait froid et il pleut, mais j’aime l’automne à Paris. Et toi, comment ça va ? Bises, Martí »')
  ]}
]},

/* ================= MODÈLE 7 · vacances en famille au Québec (difficile) ================= */
{ tema: 'Vacances en famille · niveau difficile', secciones: [
  { h: 'Partie I – Grammaire et lexique (8 points)', qs: [
    { n: 'Exercice 1. Complétez le texte avec les verbes au présent.', p: 2,
      q: `Cet été, ma famille et moi, nous (1) ${B} (voyager) au Canada. Mes parents (2) ${B} (adorer) la nature. Ma petite sœur (3) ${B} (avoir) peur des ours ! Mon père (4) ${B} (aller) à la pêche tous les matins et nous (5) ${B} (faire) des randonnées. Le soir, vous (6) ${B} (être) fatigués ? Non, nous (7) ${B} (regarder) les étoiles. Et toi, tu (8) ${B} (aller) où en vacances ?<br><i>0,25 par réponse</i>`,
      s: L(['voyageons', 'adorent', 'a (avoir peur)', 'va', 'faisons', 'êtes', 'regardons', 'vas']) },
    { n: 'Exercice 2. Transformez à la forme négative.', p: 1.5,
      q: L(['Ma grand-mère voyage toujours en avion.', 'Les enfants mangent tout.', 'J’aime les moustiques.', 'Nous allons à la plage.', 'Mon oncle fait du ski.', 'Tu as froid ?']),
      s: L(['Ma grand-mère ne voyage jamais en avion.', 'Les enfants ne mangent rien.', 'Je n’aime pas les moustiques.', 'Nous n’allons pas à la plage.', 'Mon oncle ne fait pas de ski. (on accepte aussi : ne fait pas du ski)', 'Tu n’as pas froid ?']) },
    { n: 'Exercice 3. Complétez avec IL FAIT ou IL Y A, puis indiquez la saison avec la bonne préposition.', p: 1.5,
      q: L([`${B} de la neige et ${B} moins dix degrés. C’est ${B} hiver.`, `${B} beau et ${B} du soleil. C’est ${B} été.`, `${B} du vent et ${B} des feuilles par terre. C’est ${B} automne.`, `${B} doux et ${B} des fleurs. C’est ${B} printemps.`]),
      s: L(['Il y a · il fait · en hiver', 'Il fait · il y a · en été', 'Il y a · il y a · en automne', 'Il fait · il y a · au printemps (⚠ au printemps, les autres saisons avec en)']) },
    { n: 'Exercice 4. Complétez avec le mot de la famille.', p: 1,
      q: L([`La mère de ma mère est ma ${B}.`, `Le frère de mon père est mon ${B}.`, `La fille de ma tante est ma ${B}.`, `Le fils de mon frère est mon ${B}.`, `Le mari de ma mère est mon ${B} (ou mon beau-père).`, `Je n’ai pas de mari, je suis ${B}.`, `Mes parents sont mariés ; mes grands-parents sont ${B} : ils ne sont plus ensemble.`, `Les parents de mes parents sont mes ${B}.`]),
      s: L(['grand-mère', 'oncle', 'cousine', 'neveu', 'père', 'célibataire', 'divorcés', 'grands-parents']) },
    { n: 'Exercice 5. Possessifs : complétez.', p: 1,
      q: L([`Mes cousins visitent Montréal avec ${B} parents.`, `Élise cherche ${B} valise et ${B} passeport.`, `Les enfants, où sont ${B} chaussures ?`, `Mon frère et moi, nous prêtons ${B} voiture à ${B} oncle.`]),
      s: L(['leurs', 'sa · son', 'vos', 'notre · notre']) },
    { n: 'Exercice 6. Pronoms toniques : complétez.', p: 1,
      q: L([`${B}, je suis espagnol. Et ${B}, Pierre ?`, `Mon frère adore le ski. ${B}, il fait du snowboard.`, `Mes sœurs ? ${B}, elles détestent le froid.`, `Ma mère et moi, ${B}, nous préférons la montagne.`]),
      s: L(['Moi · toi', 'Lui', 'Elles', 'nous']) }
  ]},
  { h: 'Partie II – Compréhension orale (4 points)', qs: [
    { n: 'Exercice 7. Écoutez le message de Chloé à son amie.', p: 4,
      audio: 'Salut Manon, c’est Chloé ! Je suis à Québec avec ma famille : mes parents, mon petit frère Hugo et ma grand-mère. Nous sommes ici pour deux semaines. Il fait froid, il fait moins cinq degrés, et il y a beaucoup de neige. Hugo adore faire du ski, mais moi, je préfère le patin à glace. Ma grand-mère ne sort jamais : elle a toujours froid ! Le soir, nous mangeons dans un petit restaurant. Je rentre le vingt-trois décembre. Bisous !',
      q: 'A. Vrai ou faux ? (0,5 par réponse)' + VFo(['Chloé est à Québec avec ses amis.', 'Elle reste deux semaines.', 'Il fait moins quinze degrés.', 'Hugo adore le ski.']) + 'B. Répondez. (0,5 par réponse)' + L(['Quelle activité préfère Chloé ?', 'Pourquoi la grand-mère ne sort jamais ?', 'Où mange la famille le soir ?', 'Quand rentre Chloé ? (date)'], 5), l: 4,
      s: 'A. 1 Faux (avec sa famille) · 2 Vrai · 3 Faux (moins cinq) · 4 Vrai.<br>B. 5 Le patin à glace. · 6 Elle a toujours froid. · 7 Dans un petit restaurant. · 8 Le 23 décembre.' }
  ]},
  { h: 'Partie III – Compréhension écrite (4 points)', qs: [
    { n: 'Exercice 8. Lisez la carte postale.', p: 4,
      ctx: 'Chère Mamie,<br>Nous sommes à Nice, dans le sud de la France, pour les vacances de Pâques. Il fait doux, il fait vingt degrés, mais il y a parfois du vent. Papa va à la plage tous les jours ; Maman, elle, préfère visiter les musées. Mon frère Léo a douze ans aujourd’hui ! Nous faisons une fête ce soir chez nos amis Martin. Moi, je n’aime pas beaucoup la mer, mais j’adore les glaces italiennes. Nous rentrons à Barcelone le 14 avril.<br>Gros bisous,<br>Alba',
      q: 'A. Vrai ou faux ? Justifiez. (0,5 par réponse)' + VF(['La famille est en vacances en été.', 'La mère va à la plage tous les jours.', 'Léo a douze ans.', 'Alba adore la mer.']) + `B. Complétez. (0,25 par réponse) Ville : ${B} · Température : ${B} · Lieu de la fête : ${B} · Date du retour : ${B}<br>C. Écrivez en lettres l’âge de Léo et la température. (1 point)`, l: 3,
      s: 'A. 1 Faux : « pour les vacances de Pâques » (au printemps) · 2 Faux : « Maman, elle, préfère visiter les musées » · 3 Vrai : « Léo a douze ans aujourd’hui » · 4 Faux : « je n’aime pas beaucoup la mer ».<br>B. Nice · vingt degrés · chez leurs amis Martin · le 14 avril.<br>C. douze ans · vingt degrés.' }
  ]},
  { h: 'Partie IV – Production écrite (4 points)', qs: [
    PROD(9, 'Vous êtes en vacances avec votre famille dans un pays francophone. Écrivez une carte postale ou un courriel à un(e) ami(e) (60 à 80 mots). Dites où vous êtes (ville et pays), avec qui (au moins trois membres de la famille) et pour combien de temps ; décrivez le temps et la saison ; dites ce que chaque personne aime faire ; utilisez au moins une phrase négative avec « ne… jamais ».',
      'Exemple : « Chère Laura, je suis à Bruxelles, en Belgique, avec mes parents, ma sœur et mon cousin pour une semaine. C’est l’automne : il fait frais et il pleut souvent. Mon père adore les musées, ma mère préfère le shopping et ma sœur fait du vélo. Mon cousin ne mange jamais de chocolat : c’est bizarre en Belgique ! Moi, j’aime beaucoup les gaufres. Je rentre le 15 octobre. Bises, Martí » (≈ 75 mots).')
  ]}
]},

/* ================= MODÈLE 8 · dans l’avion et à l’aéroport (difficile) ================= */
{ tema: 'Voyage en avion · niveau difficile', secciones: [
  { h: 'Partie I – Grammaire et lexique (8 points)', qs: [
    { n: 'Exercice 1. Choisissez la bonne forme.', p: 2,
      q: QCM([['Nous ___ en avion pour Genève.', ['voyagons', 'voyageons', 'voyagez']], ['Vous ___ un passeport ?', ['avez', 'avons', 'êtes']], ['Les passagers ___ fatigués.', ['sont', 'ont', 'font']], ['Je ___ peur en avion.', ['suis', 'ai', 'fais']], ['Tu ___ à Paris pour le travail ?', ['va', 'vas', 'allez']], ['Ils ___ la queue à l’embarquement.', ['font', 'faisent', 'fait']], ['Elle ___ la fenêtre.', ['préfére', 'préfère', 'préfèrent']], ['Nous ___ un sandwich dans l’avion.', ['mangons', 'mangeons', 'mangez']]]) + '<i>0,25 par réponse</i>',
      s: L(['voyageons', 'avez', 'sont', 'ai', 'vas', 'font', 'préfère', 'mangeons']) },
    { n: 'Exercice 2. Vocabulaire : qu’est-ce que c’est ? Écrivez le mot avec UN, UNE ou DES.', p: 1.5,
      q: L(['On le montre à la douane pour passer la frontière.', 'On met la tête dessus pour dormir dans l’avion.', 'On les met sur les oreilles pour écouter de la musique.', 'On l’utilise pour couper la viande.', 'On l’attache pour la sécurité au décollage.', 'On les lit pour avoir des informations : Le Monde, El País…']),
      s: L(['un passeport', 'un oreiller', 'des écouteurs', 'un couteau', 'une ceinture (de sécurité)', 'des journaux']) },
    { n: 'Exercice 3. Complétez avec À, AU, EN ou AUX.', p: 1.5,
      q: L([`Le vol part de Barcelone et arrive ${B} Montréal, ${B} Canada.`, `Mon escale est ${B} Émirats arabes unis.`, `Elle passe une semaine ${B} Belgique, puis trois jours ${B} Luxembourg.`, `Nous habitons ${B} Japon, ${B} Tokyo.`, `Tu vas ${B} Chine ou ${B} Inde ?`, `Ils travaillent ${B} États-Unis, ${B} New York.`]),
      s: L(['à · au', 'aux', 'en · au', 'au · à', 'en · en', 'aux · à']) },
    { n: 'Exercice 4. Remettez les mots dans l’ordre (phrase négative).', p: 1,
      q: L(['pas / l’ / n’ / avion / je / aime', 'jamais / il / ne / dort / avion / en', 'rien / nous / mangeons / ne', 'ma / n’ / pas / valise / trouve / je']),
      s: L(['Je n’aime pas l’avion.', 'Il ne dort jamais en avion.', 'Nous ne mangeons rien.', 'Je ne trouve pas ma valise.']) },
    { n: 'Exercice 5. Formules de politesse et souhaits : complétez.', p: 1,
      q: L([`Au départ de l’avion, on dit : « Bon ${B} ! »`, `Pour un anniversaire : « Bon ${B} ! »`, `Avant de manger : « Bon ${B} ! »`, `Le soir, on dit : « Bonne ${B} ! »`, `Pour accepter poliment : « Oui, ${B}. »`, `Pour s’excuser quand on passe : « ${B}, madame. »`]),
      s: L(['voyage', 'anniversaire', 'appétit', 'soirée / nuit', 'avec plaisir / merci', 'Pardon / Excusez-moi']) },
    { n: 'Exercice 6. Écrivez les nombres en lettres.', p: 1,
      q: L(['Porte 17', 'Siège 44', 'Vol de 58 passagers', 'Il fait 31 degrés à l’arrivée.']),
      s: L(['dix-sept', 'quarante-quatre', 'cinquante-huit', 'trente et un']) }
  ]},
  { h: 'Partie II – Compréhension orale (4 points)', qs: [
    { n: 'Exercice 7. Écoutez l’annonce et la conversation dans l’avion.', p: 4,
      audio: 'Mesdames et messieurs, bienvenue à bord du vol AF trois cent quarante-deux à destination de Paris. La durée du vol est d’une heure et quarante minutes. À Paris, il fait douze degrés et il y a des nuages. Merci d’attacher votre ceinture. — Pardon monsieur, c’est le siège vingt-trois ? — Oui, c’est ici. Vous allez à Paris pour le travail ? — Non, je rends visite à ma fille. Elle habite à Paris avec son mari. Et vous ? — Moi, je travaille chez Air France, mais aujourd’hui je suis en vacances. J’ai faim : vous avez des biscuits ? — Oui, bien sûr, voilà !',
      q: 'A. Vrai ou faux ? (0,5 par réponse)' + VFo(['Le vol va à Paris.', 'Le vol dure deux heures et quarante minutes.', 'À Paris, il fait beau.', 'La dame voyage pour le travail.']) + 'B. Répondez. (0,5 par réponse)' + L(['Quelle est la température à Paris ?', 'Quel est le numéro du siège ?', 'Qui habite à Paris ?', 'Que demande l’homme ? Pourquoi ?'], 5), l: 4,
      s: 'A. 1 Vrai · 2 Faux (une heure quarante) · 3 Faux (il y a des nuages) · 4 Faux (elle rend visite à sa fille).<br>B. 5 Douze degrés. · 6 Vingt-trois. · 7 Sa fille et son mari (son gendre). · 8 Des biscuits, parce qu’il a faim.' }
  ]},
  { h: 'Partie III – Compréhension écrite (4 points)', qs: [
    { n: 'Exercice 8. Lisez la liste de Marta pour sa valise et son message.', p: 4,
      ctx: 'Salut Kevin !<br>Je pars à Dakar, au Sénégal, le 2 mars pour un stage dans une ONG. Dans ma valise, je mets des tee-shirts, des lunettes de soleil, une crème solaire et mon ordinateur. Je ne prends pas de manteau : là-bas, il fait toujours chaud ! J’ai un peu peur parce que je ne parle pas wolof, mais mes collègues parlent français. Le vol dure cinq heures et j’ai une escale à Casablanca, au Maroc. Dans l’avion, je dors toujours avec mon oreiller et mes écouteurs. Tu viens me voir en avril ?<br>Marta',
      q: 'A. Vrai ou faux ? Justifiez. (0,5 par réponse)' + VF(['Marta part en vacances.', 'Elle prend un manteau.', 'Le vol est direct.', 'Ses collègues parlent français.']) + `B. Complétez. (0,25 par réponse) Destination : ${B} · Date de départ : ${B} · Ville de l’escale : ${B} · Durée du vol : ${B}<br>C. Citez quatre objets de la valise ou de l’avion avec leur article. (1 point)`, l: 3,
      s: 'A. 1 Faux : « pour un stage dans une ONG » · 2 Faux : « Je ne prends pas de manteau » · 3 Faux : « j’ai une escale à Casablanca » · 4 Vrai : « mes collègues parlent français ».<br>B. Dakar, au Sénégal · le 2 mars · Casablanca · cinq heures.<br>C. Par exemple : des tee-shirts, des lunettes de soleil, une crème solaire, un ordinateur, un oreiller, des écouteurs.' }
  ]},
  { h: 'Partie IV – Production écrite (4 points)', qs: [
    PROD(9, 'Vous partez demain en voyage dans un pays francophone. Écrivez un courriel à un(e) ami(e) (60 à 80 mots). Dites où vous allez (ville et pays), avec qui et pourquoi ; dites la date et l’heure du départ ; décrivez ce que vous mettez dans votre valise (au moins quatre objets avec un / une / des) ; dites quel temps il fait là-bas ; dites ce que vous faites toujours ou ne faites jamais dans l’avion.',
      'Exemple : « Salut Inés ! Demain, je pars à Genève, en Suisse, avec mon frère pour un séminaire. Le vol part le 12 janvier à huit heures. Dans ma valise, je mets un manteau, des gants, une écharpe et un ordinateur, parce qu’il fait moins deux degrés et il y a de la neige ! Dans l’avion, je lis toujours un magazine, mais je ne dors jamais. Et toi, tu voyages bientôt ? Bises, Martí » (≈ 75 mots).')
  ]}
]},

/* ================= MODÈLE 9 · goûts, habitudes et semaine (difficile) ================= */
{ tema: 'Goûts et habitudes · niveau difficile', secciones: [
  { h: 'Partie I – Grammaire et lexique (8 points)', qs: [
    { n: 'Exercice 1. Conjuguez au présent (verbes en -ER et irréguliers).', p: 2,
      q: L([`Le samedi, mes amis et moi, nous ${B} (jouer) au football.`, `Est-ce que vous ${B} (aimer) la musique classique ?`, `Mon colocataire ${B} (faire) la cuisine tous les soirs.`, `Je n’ ${B} (aller) jamais à la piscine le lundi.`, `Mes sœurs ${B} (détester) le sport.`, `Tu ${B} (être) libre ce week-end ?`, `Nous ${B} (commencer) les cours à huit heures et demie.`, `Vous ${B} (avoir) des frères et sœurs ?`]) + '<i>0,25 par réponse</i>',
      s: L(['jouons', 'aimez', 'fait', 'vais', 'détestent', 'es', 'commençons (c → ç devant o)', 'avez']) },
    { n: 'Exercice 2. Remplacez l’émoticône par un verbe de goût (adorer, aimer, préférer, ne pas aimer, détester).', p: 1.5,
      q: L(['Je 😍😍 le cinéma.', 'Mon père 🙁🙁 les chats.', 'Nous 😍 bien la cuisine thaïlandaise.', 'Elles ⚖ le thé au café.', 'Tu 🙁 le football ?', 'Vous 😍😍 voyager.']),
      s: L(['J’adore le cinéma.', 'Mon père déteste les chats.', 'Nous aimons bien la cuisine thaïlandaise.', 'Elles préfèrent le thé au café.', 'Tu n’aimes pas le football ?', 'Vous adorez voyager.']) },
    { n: 'Exercice 3. Fréquence : ordonnez du plus fréquent au moins fréquent, puis complétez.', p: 1.5,
      q: `a) rarement · toujours · parfois · ne… jamais · souvent → ${B}${B}<br>b) Je vais au cinéma une fois par an : je vais ${B} au cinéma.<br>c) Il ne fait pas de sport, zéro fois : il ${B} fait ${B} de sport.<br>d) Nous mangeons des pâtes cinq fois par semaine : nous mangeons ${B} des pâtes.`,
      s: 'a) toujours > souvent > parfois > rarement > ne… jamais<br>b) rarement<br>c) il ne fait jamais de sport<br>d) souvent (ou toujours)' },
    { n: 'Exercice 4. Trouvez et corrigez l’erreur dans chaque phrase.', p: 1.5,
      q: L(['Je ne aime pas le rugby.', 'Nous faisons du ski au hiver.', 'Elle habite en Portugal.', 'Il a vingt ans et il est faim.', 'Ma amie s’appelle Lucie.', 'Vous faisez du yoga ?']),
      s: L(['Je n’aime pas le rugby. (élision)', 'Nous faisons du ski en hiver.', 'Elle habite au Portugal. (pays masculin)', 'Il a faim. (avoir faim)', 'Mon amie s’appelle Lucie. (voyelle → mon)', 'Vous faites du yoga ?']) },
    { n: 'Exercice 5. TU ou VOUS ? Écrivez la question pour demander l’âge.', p: 1,
      q: L(['À votre nouveau voisin de 80 ans.', 'À votre cousin de 10 ans.', 'À la directrice de votre école.', 'À deux amis.']),
      s: L(['Quel âge avez-vous ? (vous de politesse)', 'Quel âge as-tu ? / Tu as quel âge ?', 'Quel âge avez-vous ?', 'Quel âge avez-vous ? (vous pluriel)']) },
    { n: 'Exercice 6. Écrivez la date en lettres.', p: 0.5,
      q: L(['Mon anniversaire : 21/03', 'L’examen : 09/12']),
      s: L(['le vingt et un mars', 'le neuf décembre']) }
  ]},
  { h: 'Partie II – Compréhension orale (4 points)', qs: [
    { n: 'Exercice 7. Écoutez Lucas qui parle de sa semaine.', p: 4,
      audio: 'Bonjour, je m’appelle Lucas, j’ai dix-neuf ans et je suis étudiant en commerce à Bordeaux. Du lundi au jeudi, j’ai cours de huit heures à quinze heures. Le mardi et le jeudi, je fais de la natation. Le vendredi soir, je vais souvent au restaurant avec mes amis. J’adore la cuisine japonaise, mais je déteste le poisson cru ! Le dimanche, je ne fais rien : je regarde des séries. Je ne vais jamais en boîte de nuit, je préfère les concerts.',
      q: 'A. Vrai ou faux ? (0,5 par réponse)' + VFo(['Lucas a dix-neuf ans.', 'Il étudie à Bordeaux.', 'Il fait de la natation le lundi.', 'Il adore le poisson cru.']) + 'B. Répondez. (0,5 par réponse)' + L(['Quels jours Lucas a-t-il cours ?', 'Que fait-il le vendredi soir ?', 'Que fait-il le dimanche ?', 'Qu’est-ce qu’il préfère aux boîtes de nuit ?'], 5), l: 4,
      s: 'A. 1 Vrai · 2 Vrai · 3 Faux (le mardi et le jeudi) · 4 Faux (il déteste le poisson cru).<br>B. 5 Du lundi au jeudi. · 6 Il va souvent au restaurant avec ses amis. · 7 Il ne fait rien, il regarde des séries. · 8 Les concerts.' }
  ]},
  { h: 'Partie III – Compréhension écrite (4 points)', qs: [
    { n: 'Exercice 8. Lisez l’annonce et la réponse.', p: 4,
      ctx: '<b>Annonce :</b> Cherche colocataire à Lyon, appartement de 70 m² près de l’université. Nous sommes deux filles, Emma (française, étudiante en droit) et Yasmine (algérienne, infirmière). Nous aimons le calme et la cuisine. Nous ne fumons pas.<br><b>Réponse :</b> Bonjour ! Je m’appelle Nora, je suis suisse et j’ai vingt ans. Je suis étudiante en architecture. Je suis très calme : je lis beaucoup et je fais du yoga tous les matins. J’adore faire des gâteaux ! Je ne fume jamais. Par contre, je joue du piano le soir : c’est un problème ? Mon numéro : zéro six, quarante-sept, trente, seize, cinquante-neuf.',
      q: 'A. Vrai ou faux ? Justifiez. (0,5 par réponse)' + VF(['Yasmine est étudiante en droit.', 'Nora est suisse.', 'Nora fume parfois.', 'Nora fait du yoga le soir.']) + `B. Complétez. (0,25 par réponse) Ville de l’appartement : ${B} · Âge de Nora : ${B} · Études de Nora : ${B} · Numéro de Nora (en chiffres) : ${B}<br>C. Pourquoi Nora est-elle une bonne colocataire ? Donnez deux raisons. Quel problème possible mentionne-t-elle ? (1 point)`, l: 3,
      s: 'A. 1 Faux : « Yasmine (algérienne, infirmière) » · 2 Vrai : « je suis suisse » · 3 Faux : « Je ne fume jamais » · 4 Faux : « tous les matins ».<br>B. Lyon · vingt ans · architecture · 06 47 30 16 59.<br>C. Elle est calme, elle ne fume jamais, elle adore faire des gâteaux (cuisine). Problème : elle joue du piano le soir.' }
  ]},
  { h: 'Partie IV – Production écrite (4 points)', qs: [
    PROD(9, 'Vous répondez à une annonce pour trouver un(e) colocataire francophone. Écrivez un message (60 à 80 mots). Présentez-vous (nom, âge, nationalité, études ou profession) ; décrivez votre semaine avec au moins trois adverbes de fréquence ; dites ce que vous adorez, ce que vous préférez et ce que vous détestez ; donnez votre numéro de téléphone en lettres ; posez une question au / à la colocataire.',
      'Exemple : « Bonjour ! Je m’appelle Martí, j’ai dix-huit ans et je suis espagnol. Je suis étudiant en commerce international. Je vais toujours à l’université le matin, je fais souvent du football et je cuisine parfois. J’adore la musique, je préfère le calme le soir et je déteste le désordre. Mon numéro est le zéro six, douze, trente-quatre, cinquante-six, vingt. Et toi, quelles sont tes habitudes ? À bientôt ! » (≈ 75 mots).')
  ]}
]},

/* ================= MODÈLE 10 · inscription et coordonnées (difficile) ================= */
{ tema: 'Inscription et coordonnées · niveau difficile', secciones: [
  { h: 'Partie I – Grammaire et lexique (8 points)', qs: [
    { n: 'Exercice 1. Complétez le dialogue avec être, avoir, aller, faire ou un verbe en -ER.', p: 2,
      q: `— Bonjour, vous (1) ${B} (être) Madame Roux ? — Oui, c’est moi. — Vous (2) ${B} (avoir) une réservation ? — Oui, mon mari et moi, nous (3) ${B} (rester) trois nuits. — Très bien. Vous (4) ${B} (aller) au congrès ? — Non, nous (5) ${B} (faire) du tourisme. Mes enfants (6) ${B} (arriver) demain. — Ils (7) ${B} (avoir) quel âge ? — Ma fille (8) ${B} (avoir) quinze ans et mon fils douze.<br><i>0,25 par réponse</i>`,
      s: L(['êtes', 'avez', 'restons', 'allez', 'faisons', 'arrivent', 'ont', 'a']) },
    { n: 'Exercice 2. Écrivez la question (registre formel). Variez QUEL / QUELLE / QUELS / QUELLES et COMMENT.', p: 2,
      q: L([`${B} ? — Rossi, R-O-S-S-I.`, `${B} ? — Je suis italienne.`, `${B} ? — 12, rue Victor Hugo, à Lyon.`, `${B} ? — Je suis architecte.`, `${B} ? — anna.rossi@mail.it`, `${B} ? — Avec deux S.`, `${B} ? — J’ai trente-quatre ans.`, `${B} ? — Je parle italien, français et anglais.`]),
      s: L(['Quel est votre nom ? / Comment vous vous appelez ?', 'Quelle est votre nationalité ?', 'Quelle est votre adresse ?', 'Quelle est votre profession ?', 'Quelle est votre adresse électronique ?', 'Comment ça s’écrit ?', 'Quel âge avez-vous ?', 'Quelles langues parlez-vous ?']) },
    { n: 'Exercice 3. UN, UNE ou DES ?', p: 1,
      q: L([`Dans notre entreprise, il y a ${B} directeur, ${B} assistante et ${B} stagiaires.`, `J’ai ${B} ordinateur, ${B} imprimante et ${B} classeurs.`, `C’est ${B} entreprise française avec ${B} filiales en Espagne.`]),
      s: L(['un · une · des', 'un · une · des', 'une · des']) },
    { n: 'Exercice 4. Fonctions dans l’entreprise : qui fait quoi ?', p: 1,
      q: L(['Il dirige l’entreprise : le / la ' + B, 'Elle répond au téléphone et organise l’agenda du chef : l’' + B, 'Il s’occupe des comptes et de l’argent : le ' + B, 'Elle recrute le personnel : la responsable des ' + B]),
      s: L(['directeur / directrice (général·e)', 'assistante', 'comptable', 'ressources humaines']) },
    { n: 'Exercice 5. Mettez au féminin toute la phrase.', p: 1,
      q: L(['Mon cousin est un acteur américain très connu.', 'Le serveur est allemand et il est sympathique.']),
      s: L(['Ma cousine est une actrice américaine très connue.', 'La serveuse est allemande et elle est sympathique.']) },
    { n: 'Exercice 6. Épelez ou écrivez en chiffres.', p: 1,
      q: L(['Écrivez en chiffres : quarante-sept, cinquante-trois, trente et un, dix-neuf.', 'Écrivez en lettres le code postal : 08 015 → zéro huit, ' + B]),
      s: L(['47 · 53 · 31 · 19', 'zéro huit, zéro, quinze (ou : zéro huit, zéro, un, cinq)']) }
  ]},
  { h: 'Partie II – Compréhension orale (4 points)', qs: [
    { n: 'Exercice 7. Écoutez l’inscription dans une école de langues et complétez la fiche.', p: 4,
      audio: 'Bonjour, je voudrais m’inscrire au cours de français. — Bien sûr. Quel est votre nom ? — Kowalski. — Comment ça s’écrit ? — K-O-W-A-L-S-K-I. — Et votre prénom ? — Ewa. — Quelle est votre nationalité ? — Je suis polonaise. — Vous avez quel âge ? — Vingt-six ans. — Quelle est votre profession ? — Je suis infirmière à l’hôpital Saint-Louis. — Votre numéro de téléphone ? — Zéro six, vingt-deux, quarante et un, dix-huit, cinquante-cinq. — Et vous êtes mariée ? — Non, je suis célibataire. — Parfait, le cours commence le lundi cinq octobre.',
      q: `Fiche d’inscription (0,5 par réponse) : Nom : ${B} · Prénom : ${B} · Nationalité : ${B} · Âge : ${B} · Profession : ${B} · Téléphone : ${B} · Situation de famille : ${B} · Début du cours : ${B}`, l: 2,
      s: 'Kowalski · Ewa · polonaise · 26 ans · infirmière · 06 22 41 18 55 · célibataire · le lundi 5 octobre.' }
  ]},
  { h: 'Partie III – Compréhension écrite (4 points)', qs: [
    { n: 'Exercice 8. Lisez la présentation sur le site de l’entreprise.', p: 4,
      ctx: 'Notre équipe à Bruxelles<br>Je m’appelle Karim Benali, je suis belge et je suis le directeur de l’agence. J’ai quarante-deux ans, je suis marié et j’ai trois enfants. Ma collaboratrice, Sophie Martin, est française : elle est responsable du service clients. Elle parle anglais, espagnol et néerlandais. Notre comptable, Pedro Gomes, est brésilien. Il travaille avec nous depuis cinq ans. Le vendredi, nous déjeunons toujours ensemble dans un restaurant du centre. Nous ne travaillons jamais le week-end ! Pour nous contacter : agence.bruxelles@voyagesplus.be',
      q: 'A. Vrai ou faux ? Justifiez. (0,5 par réponse)' + VF(['Karim est français.', 'Karim a trois enfants.', 'Sophie parle quatre langues (avec le français).', 'L’équipe travaille le samedi.']) + `B. Complétez le tableau. (0,25 par réponse) Sophie : nationalité ${B}, fonction ${B} · Pedro : nationalité ${B}, profession ${B}<br>C. Écrivez trois questions formelles que vous pouvez poser à Karim (âge, situation de famille, adresse électronique) avec leurs réponses. (1 point)`, l: 4,
      s: 'A. 1 Faux : « je suis belge » · 2 Vrai : « j’ai trois enfants » · 3 Vrai : français + anglais, espagnol, néerlandais · 4 Faux : « Nous ne travaillons jamais le week-end ».<br>B. Sophie : française, responsable du service clients · Pedro : brésilien, comptable.<br>C. Quel âge avez-vous ? — J’ai quarante-deux ans. · Quelle est votre situation de famille ? / Vous êtes marié ? — Je suis marié. · Quelle est votre adresse électronique ? — agence.bruxelles@voyagesplus.be' }
  ]},
  { h: 'Partie IV – Production écrite (4 points)', qs: [
    PROD(9, 'Vous écrivez un courriel formel à une école de langues à Paris pour vous inscrire à un cours d’été (60 à 80 mots). Utilisez VOUS. Donnez votre nom (épelé), votre âge, votre nationalité, votre profession ou vos études, votre adresse électronique et votre numéro de téléphone ; dites pourquoi vous voulez apprendre le français ; posez deux questions avec QUEL / QUELLE (prix, horaires…). Formules de politesse au début et à la fin.',
      'Exemple : « Madame, Monsieur, je m’appelle Martí Pol (P-O-L), j’ai dix-huit ans et je suis espagnol. Je suis étudiant en commerce international à Barcelone. Je voudrais m’inscrire au cours d’été parce que je veux travailler en France. Mon adresse électronique est marti.pol@mail.com et mon numéro est le zéro six, douze, trente-quatre, cinquante-six, vingt. Quels sont les horaires du cours ? Quel est le prix ? Cordialement, Martí Pol » (≈ 75 mots).')
  ]}
]},

/* ================= MODÈLE 11 · examen de synthèse (très difficile) ================= */
{ tema: 'Synthèse de tout le temario · très difficile', secciones: [
  { h: 'Partie I – Grammaire et lexique (8 points)', qs: [
    { n: 'Exercice 1. Complétez le texte avec les verbes au présent.', p: 2,
      q: `Je m’appelle Hugo. J’ (1) ${B} (avoir) vingt ans et je (2) ${B} (être) étudiant à Montréal. Mes parents (3) ${B} (habiter) en Suisse. Le week-end, mes colocataires et moi, nous (4) ${B} (aller) au marché et nous (5) ${B} (manger) ensemble. Vous (6) ${B} (faire) quoi le samedi ? Mon ami Malik (7) ${B} (préférer) rester à la maison. Ses sœurs (8) ${B} (faire) du hockey sur glace !<br><i>0,25 par réponse</i>`,
      s: L(['ai', 'suis', 'habitent', 'allons', 'mangeons', 'faites', 'préfère', 'font']) },
    { n: 'Exercice 2. Phrase négative avec la bonne négation (pas, jamais, rien).', p: 1.5,
      q: L(['Elle oublie toujours son parapluie.', 'J’achète tout au supermarché.', 'Nous avons faim.', 'Ils écoutent le professeur.', 'Tu arrives toujours à l’heure.', 'Je regarde tout.']),
      s: L(['Elle n’oublie jamais son parapluie.', 'Je n’achète rien au supermarché.', 'Nous n’avons pas faim.', 'Ils n’écoutent pas le professeur.', 'Tu n’arrives jamais à l’heure.', 'Je ne regarde rien.']) },
    { n: 'Exercice 3. Complétez avec la bonne préposition (à, au, en, aux, dans, chez).', p: 1.5,
      q: L([`Je suis ${B} Bruxelles, ${B} Belgique, ${B} mon oncle.`, `Les clés sont ${B} mon sac.`, `Ma sœur travaille ${B} Pays-Bas et mon frère ${B} Maroc.`, `Nous partons ${B} Mexique, puis ${B} Argentine.`]),
      s: L(['à · en · chez', 'dans', 'aux · au', 'au · en']) },
    { n: 'Exercice 4. Possessifs : réécrivez en changeant le possesseur.', p: 1,
      q: L(['C’est ma voiture. (à nous) → C’est ' + B, 'Ce sont mes livres. (à eux) → Ce sont ' + B, 'C’est mon adresse. (à elle) → C’est ' + B, 'Ce sont mes amies. (à vous) → Ce sont ' + B]),
      s: L(['notre voiture', 'leurs livres', 'son adresse (féminin + voyelle → son)', 'vos amies']) },
    { n: 'Exercice 5. Météo, saisons et sensations : complétez.', p: 1,
      q: L([`${B} printemps, ${B} doux et ${B} des fleurs.`, `Il fait moins huit degrés : j’ ${B} froid !`, `${B} été, il fait trente-cinq degrés : nous ${B} chaud et ${B} soif.`, `${B} hiver, ${B} de la neige à la montagne.`]),
      s: L(['Au · il fait · il y a', 'ai (avoir froid)', 'En · avons · avons', 'En · il y a']) },
    { n: 'Exercice 6. Choisissez : être, avoir ou faire ?', p: 1,
      q: L([`Il ${B} beau aujourd’hui.`, `J’ ${B} peur des chiens.`, `Elle ${B} médecin.`, `Nous ${B} le planning.`, `Ils ${B} vingt ans.`, `Vous ${B} fatigués ?`, `Tu ${B} du sport ?`, `C’ ${B} mon frère.`]),
      s: L(['fait', 'ai', 'est', 'faisons', 'ont', 'êtes', 'fais', 'est']) }
  ]},
  { h: 'Partie II – Compréhension orale (4 points)', qs: [
    { n: 'Exercice 7. Écoutez l’interview d’une étudiante Erasmus.', p: 4,
      audio: 'Bonjour Elena, vous êtes d’où ? — Je suis grecque, d’Athènes. J’habite à Toulouse pour mon Erasmus. — Vous habitez seule ? — Non, j’habite chez une famille française : la mère est professeure et le père est cuisinier. Ils ont deux enfants, un garçon de huit ans et une fille de quatorze ans. — Vous aimez Toulouse ? — Oui, j’adore ! Mais en hiver, il pleut souvent et il fait froid. Moi, j’ai toujours froid ! — Qu’est-ce que vous faites le week-end ? — Je visite la région avec mes amis : nous allons souvent à la montagne, dans les Pyrénées. Je ne vais jamais à la discothèque, je préfère les randonnées. Je rentre en Grèce le trente juin.',
      q: 'A. Vrai ou faux ? (0,5 par réponse)' + VFo(['Elena est grecque.', 'Elle habite seule.', 'Le père de la famille est professeur.', 'Elle adore Toulouse.']) + 'B. Répondez. (0,5 par réponse)' + L(['Quel âge ont les enfants de la famille ?', 'Quel temps fait-il à Toulouse en hiver ?', 'Où va-t-elle souvent le week-end ?', 'Quand rentre-t-elle en Grèce ?'], 5), l: 4,
      s: 'A. 1 Vrai · 2 Faux (chez une famille française) · 3 Faux (il est cuisinier ; la mère est professeure) · 4 Vrai.<br>B. 5 Huit ans et quatorze ans. · 6 Il pleut souvent et il fait froid. · 7 À la montagne, dans les Pyrénées. · 8 Le trente juin.' }
  ]},
  { h: 'Partie III – Compréhension écrite (4 points)', qs: [
    { n: 'Exercice 8. Lisez le blog de Tom.', p: 4,
      ctx: 'Mon année au Canada<br>Je m’appelle Tom, je suis anglais et j’ai vingt-deux ans. Cette année, je travaille à Québec, au Canada, dans un hôtel : je suis réceptionniste. Ma collègue Mei est chinoise, elle est cuisinière. Les clients sont très sympathiques, mais ils arrivent souvent tard ! Je travaille cinq jours par semaine, mais je ne travaille jamais le dimanche. Le climat est difficile : en hiver, il fait moins vingt degrés et il y a beaucoup de neige. En été, il fait chaud et il y a des moustiques ! Ma saison préférée, c’est l’automne : les arbres sont rouges et oranges. Mon rêve ? Aller en Suisse l’année prochaine avec ma copine, Julie.',
      q: 'A. Vrai ou faux ? Justifiez. (0,5 par réponse)' + VF(['Tom est canadien.', 'Mei est réceptionniste.', 'Tom travaille le dimanche.', 'Tom préfère l’été.']) + `B. Complétez. (0,25 par réponse) Lieu de travail : ${B} · Température en hiver : ${B} · Problème de l’été : ${B} · Projet : ${B}<br>C. Réécrivez la phrase « Je travaille cinq jours par semaine » en parlant de Tom et Mei (« Ils… »), puis à la forme négative. (1 point)`, l: 3,
      s: 'A. 1 Faux : « je suis anglais » · 2 Faux : « elle est cuisinière » · 3 Faux : « je ne travaille jamais le dimanche » · 4 Faux : « Ma saison préférée, c’est l’automne ».<br>B. un hôtel à Québec (au Canada) · moins vingt degrés · les moustiques · aller en Suisse avec sa copine.<br>C. Ils travaillent cinq jours par semaine. → Ils ne travaillent pas cinq jours par semaine.' }
  ]},
  { h: 'Partie IV – Production écrite (4 points)', qs: [
    PROD(9, 'Vous vivez une année à l’étranger dans un pays francophone. Écrivez un article pour le blog de votre université (60 à 80 mots). Présentez-vous (nom, âge, nationalité) ; dites où vous habitez (ville, pays, chez qui) ; présentez deux personnes de votre entourage avec des possessifs (mon, ma, leur…) ; décrivez le temps qu’il fait selon deux saisons ; parlez de vos goûts et de vos habitudes (adverbes de fréquence) ; utilisez au moins deux négations différentes (ne… pas, ne… jamais, ne… rien).',
      'Exemple : « Je m’appelle Martí, j’ai dix-huit ans et je suis espagnol. J’habite à Genève, en Suisse, chez une famille suisse. Ma « mère » s’appelle Claire, elle est avocate, et son fils Léo a dix ans. En hiver, il fait froid et il y a de la neige ; au printemps, il fait doux. J’adore le ski et je vais souvent au lac. Je ne mange jamais de fromage fondu et je ne fais rien le dimanche ! » (≈ 78 mots).')
  ]}
]}

);
})();
