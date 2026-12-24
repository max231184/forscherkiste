// Mitgelieferte Themen.
// Aufbau: T(kennung, bild, titel, bereich, vonKlasse, bisKlasse, [Lernkarten], [Fragen])
// Frage:  [Frage, richtige Antwort, falsche Antwort, falsche Antwort, Erklärung]
// Eigene Themen legst du am einfachsten im Papa-Bereich der App an, nicht hier.

import { PRO_TOPICS } from './topics-pro.js';

export const CATEGORIES = [
  { id: 'natur', name: 'Tiere & Pflanzen', icon: '🌿', color: '#2f8f4e' },
  { id: 'koerper', name: 'Mein Körper', icon: '💪', color: '#d9483b' },
  { id: 'wetter', name: 'Wetter & Zeit', icon: '⛅', color: '#1f78c8' },
  { id: 'technik', name: 'Technik & Versuche', icon: '🔧', color: '#b45a00' },
  { id: 'leben', name: 'Zusammen leben', icon: '🏡', color: '#a63d8f' },
  { id: 'frueher', name: 'Früher & heute', icon: '🏰', color: '#85592f' },
  { id: 'erde', name: 'Erde & Weltall', icon: '🌍', color: '#4a4fc4' },
  { id: 'staunen', name: 'Zum Staunen', icon: '✨', color: '#0b8484' },
];

const T = (id, emoji, title, cat, from, to, pages, qs) => ({
  id, emoji, title, cat, from, to, pages,
  questions: qs.map(([q, right, w1, w2, info]) => ({ q, right, wrong: [w1, w2].filter(Boolean), info })),
});

const BASE = [
  // ---------- Klasse 1 und 2 ----------
  T('igel', '🦔', 'Der Igel', 'natur', 1, 2, [
    '🦔 Der Igel hat viele Stacheln. Sie schützen ihn. Bei Gefahr rollt er sich zu einer Kugel zusammen.',
    '🐛 Der Igel frisst gerne Käfer, Raupen und Würmer. Er sucht sein Futter in der Nacht.',
    '🍂 Im Herbst frisst sich der Igel dick und rund. Er baut ein Nest aus Laub.',
    '😴 Im Winter schläft der Igel viele Monate. Das nennt man Winterschlaf. Im Frühling wacht er wieder auf.',
  ], [
    ['Was macht der Igel bei Gefahr?', '⚪ Er rollt sich ein', '🐦 Er fliegt weg', '🌳 Er klettert auf einen Baum', 'Zusammengerollt ist der Igel eine Kugel voller Stacheln.'],
    ['Was frisst der Igel gerne?', '🐛 Käfer und Raupen', '🍫 Schokolade', '🧀 Käse', 'Igel fressen vor allem kleine Tiere. Milch und Süßes machen sie krank.'],
    ['Woraus baut der Igel sein Nest?', '🍂 Aus Laub', '🪨 Aus Steinen', '❄️ Aus Schnee', 'Ein Laubhaufen im Garten hilft dem Igel sehr.'],
    ['Was macht der Igel im Winter?', '😴 Er schläft', '🏊 Er badet', '✈️ Er fliegt in den Süden', 'Der Igel hält Winterschlaf.'],
  ]),
  T('jahreszeiten', '🍁', 'Die vier Jahreszeiten', 'wetter', 1, 2, [
    '🌷 Im Frühling wird es wärmer. Blumen blühen und die Bäume bekommen neue Blätter.',
    '☀️ Im Sommer ist es oft heiß. Die Tage sind lang. Viele Früchte werden reif.',
    '🍁 Im Herbst werden die Blätter bunt und fallen ab. Es wird kühler und windiger.',
    '⛄ Im Winter ist es kalt. Manchmal schneit es. Die Tage sind kurz. Danach kommt wieder der Frühling.',
  ], [
    ['Wie viele Jahreszeiten gibt es?', '4️⃣ Vier', '2️⃣ Zwei', '7️⃣ Sieben', 'Frühling, Sommer, Herbst und Winter.'],
    ['Wann werden die Blätter bunt?', '🍁 Im Herbst', '🌷 Im Frühling', '⛄ Im Winter', 'Im Herbst färben sich die Blätter gelb, rot und braun.'],
    ['Was kommt nach dem Winter?', '🌷 Der Frühling', '🍁 Der Herbst', '☀️ Der Sommer', 'Nach dem Winter beginnt der Frühling.'],
    ['Wann sind die Tage lang und oft heiß?', '☀️ Im Sommer', '⛄ Im Winter', '🍁 Im Herbst', 'Im Sommer scheint die Sonne am längsten.'],
  ]),
  T('sinne', '👀', 'Meine fünf Sinne', 'koerper', 1, 2, [
    '👀 Mit den Augen kannst du sehen: Farben, Formen und Gesichter.',
    '👂 Mit den Ohren kannst du hören: Musik, Stimmen und Vogelgesang.',
    '👃 Mit der Nase kannst du riechen. Mit der Zunge kannst du schmecken: süß, sauer, salzig oder bitter.',
    '🖐️ Mit der Haut kannst du fühlen. Etwas ist warm oder kalt, weich oder rau.',
  ], [
    ['Womit kannst du hören?', '👂 Mit den Ohren', '👃 Mit der Nase', '👀 Mit den Augen', 'Deine Ohren fangen Geräusche ein.'],
    ['Womit schmeckst du ein Eis?', '👅 Mit der Zunge', '👂 Mit den Ohren', '🦶 Mit den Füßen', 'Auf der Zunge sitzen viele kleine Geschmacksknospen.'],
    ['Wie viele Sinne hast du kennengelernt?', '5️⃣ Fünf', '3️⃣ Drei', '9️⃣ Neun', 'Sehen, hören, riechen, schmecken und fühlen.'],
    ['Womit merkst du, dass etwas weich ist?', '🖐️ Mit der Haut', '👃 Mit der Nase', '👂 Mit den Ohren', 'Mit der Haut kannst du fühlen, besonders gut an den Fingern.'],
  ]),
  T('zaehne', '🦷', 'Gesunde Zähne', 'koerper', 1, 2, [
    '🦷 Kinder haben zuerst 20 Milchzähne. Ungefähr mit 6 Jahren fangen sie an zu wackeln und fallen aus.',
    '😁 Danach wachsen die bleibenden Zähne. Auf sie musst du dein ganzes Leben gut aufpassen.',
    '🪥 Putze deine Zähne morgens und abends. Putze außen, innen und auf den Kauflächen.',
    '🍬 Zucker schadet den Zähnen. Bakterien machen daraus Säure. So entsteht ein Loch. Das heißt Karies.',
  ], [
    ['Wie heißen deine ersten Zähne?', '🥛 Milchzähne', '🍯 Honigzähne', '🐭 Mauszähne', 'Kinder haben 20 Milchzähne.'],
    ['Wie oft solltest du mindestens am Tag putzen?', '🪥 Zweimal', '📅 Einmal in der Woche', '🚫 Gar nicht', 'Morgens und abends Zähne putzen!'],
    ['Was schadet deinen Zähnen?', '🍬 Zucker', '💧 Wasser', '🥕 Möhren', 'Aus Zucker machen Bakterien Säure.'],
    ['Wie heißt ein Loch im Zahn?', 'Karies', 'Schnupfen', 'Beule', 'Karies behandelt die Zahnärztin oder der Zahnarzt.'],
  ]),
  T('schulweg', '🚦', 'Sicher zur Schule', 'leben', 1, 2, [
    '🚶 Geh auf dem Gehweg immer weit weg von der Straße, nah an den Häusern.',
    '🚦 Bei Rot bleibst du stehen. Bei Grün darfst du gehen. Schau trotzdem immer, ob die Autos wirklich anhalten.',
    '👀 Ohne Ampel gilt: Am Rand stehen bleiben. Schau nach links, nach rechts und noch einmal nach links.',
    '🔦 Im Dunkeln helfen helle Kleidung und Reflektoren. So sehen dich die Autofahrer besser.',
  ], [
    ['Was machst du bei einer roten Ampel?', '🛑 Stehen bleiben', '🏃 Schnell rennen', '💃 Tanzen', 'Rot heißt: Warten.'],
    ['Wohin schaust du ohne Ampel zuerst?', '⬅️ Nach links', '⬆️ Nach oben', '⬇️ Nach unten', 'Links, rechts und noch einmal links. Von links kommen die ersten Autos.'],
    ['Was hilft dir im Dunkeln?', '🔦 Reflektoren', '🕶️ Eine Sonnenbrille', '🖤 Schwarze Kleidung', 'Reflektoren leuchten im Licht der Autos.'],
    ['Wo gehst du auf dem Gehweg am besten?', '🏠 Nah an den Häusern', '🚗 Ganz nah an der Straße', '🛣️ Auf der Straße', 'Je weiter weg von den Autos, desto sicherer.'],
  ]),
  T('wetter1', '🌦️', 'Wie wird das Wetter?', 'wetter', 1, 2, [
    '☁️ Wolken bestehen aus ganz vielen winzigen Wassertropfen. Werden die Tropfen zu schwer, regnet es.',
    '🌡️ Mit einem Thermometer misst man, wie warm es ist. Bei null Grad gefriert Wasser zu Eis.',
    '🌈 Scheint die Sonne, während es regnet, kannst du einen Regenbogen sehen.',
    '⛈️ Bei Gewitter blitzt und donnert es. Geh dann schnell in ein Haus oder ins Auto. Stell dich nie unter einen Baum!',
  ], [
    ['Woraus bestehen Wolken?', '💧 Aus Wassertropfen', '🐑 Aus Wolle', '🍭 Aus Zuckerwatte', 'Sehr hohe Wolken bestehen sogar aus Eis.'],
    ['Womit misst man, wie warm es ist?', '🌡️ Mit dem Thermometer', '📏 Mit dem Lineal', '⏰ Mit dem Wecker', 'Das Thermometer zeigt die Temperatur in Grad.'],
    ['Was brauchst du für einen Regenbogen?', '🌦️ Sonne und Regen', '🌙 Mond und Sterne', '🌬️ Nur Wind', 'Das Sonnenlicht wird in den Regentropfen in Farben aufgeteilt.'],
    ['Wo bist du bei Gewitter sicher?', '🏠 In einem Haus', '🌳 Unter einem Baum', '🏊 Im See', 'Blitze schlagen oft in Bäume ein. Auch im Wasser ist es gefährlich.'],
  ]),
  T('essen', '🍎', 'Gesund essen', 'koerper', 1, 2, [
    '🍎 Obst und Gemüse enthalten viele Vitamine. Iss jeden Tag etwas davon, am besten ganz bunt.',
    '🍞 Brot, Nudeln und Kartoffeln geben dir Kraft zum Spielen und Denken.',
    '💧 Trink viel Wasser. Dein Körper braucht es jeden Tag.',
    '🍩 Süßigkeiten schmecken lecker. Dein Körper braucht aber nur sehr wenig davon.',
  ], [
    ['Was hat viele Vitamine?', '🍎 Obst und Gemüse', '🍬 Bonbons', '🥤 Limonade', 'Vitamine helfen dir, gesund zu bleiben.'],
    ['Was ist der beste Durstlöscher?', '💧 Wasser', '🥤 Cola', '🍯 Honig', 'Wasser löscht den Durst und hat keinen Zucker.'],
    ['Wovon brauchst du nur sehr wenig?', '🍩 Süßigkeiten', '🥦 Gemüse', '💧 Wasser', 'Ab und zu etwas Süßes ist in Ordnung.'],
    ['Was gibt dir Kraft?', '🍞 Brot und Nudeln', '🧊 Eiswürfel', '🫧 Seifenblasen', 'Dein Körper macht daraus Energie.'],
  ]),
  T('kalender', '📅', 'Tag, Woche und Jahr', 'wetter', 1, 2, [
    '🌅 Ein Tag hat 24 Stunden. Morgens geht die Sonne auf, abends geht sie unter.',
    '📅 Eine Woche hat sieben Tage: Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag und Sonntag.',
    '🎉 Ein Jahr hat zwölf Monate. Der erste Monat heißt Januar, der letzte heißt Dezember.',
    '🎂 Einmal im Jahr hast du Geburtstag. Zwischen zwei Geburtstagen liegen meistens 365 Tage.',
  ], [
    ['Wie viele Tage hat eine Woche?', 'Sieben', 'Fünf', 'Zehn', 'Von Montag bis Sonntag sind es sieben Tage.'],
    ['Welcher Tag kommt nach Montag?', 'Dienstag', 'Freitag', 'Sonntag', 'Montag, Dienstag, Mittwoch …'],
    ['Wie heißt der erste Monat im Jahr?', '🎆 Januar', '☀️ Juli', '🎄 Dezember', 'Am 1. Januar beginnt das neue Jahr.'],
    ['Wie viele Monate hat ein Jahr?', 'Zwölf', 'Vier', 'Zwanzig', 'Vom Januar bis zum Dezember sind es zwölf Monate.'],
  ]),
  T('bauernhof', '🐄', 'Auf dem Bauernhof', 'natur', 1, 2, [
    '🐄 Die Kuh gibt Milch. Aus Milch macht man Käse, Butter und Joghurt. Ihr Kind heißt Kalb.',
    '🐔 Die Henne legt Eier. Der Hahn kräht. Ihre Kinder heißen Küken.',
    '🐑 Das Schaf hat ein dickes Fell aus Wolle. Daraus kann man Pullover machen. Sein Kind heißt Lamm.',
    '🐖 Schweine baden gerne im Schlamm. Das kühlt sie und schützt ihre Haut. Ihre Kinder heißen Ferkel.',
  ], [
    ['Von welchem Tier kommt die Wolle?', '🐑 Vom Schaf', '🐖 Vom Schwein', '🐔 Vom Huhn', 'Schafe werden geschoren. Das tut ihnen nicht weh.'],
    ['Wie heißt das Kind der Kuh?', '🐮 Kalb', '🐷 Ferkel', '🐥 Küken', 'Das Kalb trinkt Milch bei seiner Mutter.'],
    ['Woraus macht man Käse?', '🥛 Aus Milch', '🥚 Aus Eiern', '🌾 Aus Stroh', 'Auch Butter und Joghurt macht man aus Milch.'],
    ['Warum baden Schweine im Schlamm?', '🌊 Zum Abkühlen', '🎨 Weil sie malen', '😴 Zum Schlafen', 'Schweine können kaum schwitzen. Schlamm kühlt sie.'],
  ]),
  T('muell', '♻️', 'Müll richtig trennen', 'leben', 1, 3, [
    '♻️ Aus altem Papier kann man neues Papier machen. Das nennt man Recycling. Dafür müssen wir den Müll trennen.',
    '📰 Zeitungen und Kartons gehören zum Altpapier. Oft ist das eine blaue Tonne.',
    '🍌 Obstschalen und Gemüsereste gehören in den Biomüll. Daraus wird gute Erde.',
    '🌳 Am besten ist Müll, der gar nicht entsteht. Eine Brotdose kannst du jeden Tag wieder benutzen.',
  ], [
    ['Wohin gehört eine Zeitung?', '📰 Zum Altpapier', '🍌 In den Biomüll', '🌳 In den Wald', 'Aus Altpapier wird neues Papier.'],
    ['Wohin gehört eine Bananenschale?', '🍌 In den Biomüll', '📦 Zum Altpapier', '🍾 Zum Altglas', 'Aus Biomüll wird Komposterde.'],
    ['Wie heißt es, wenn aus Altem Neues wird?', '♻️ Recycling', '🎪 Zirkus', '🚲 Radfahren', 'Recycling spart Rohstoffe.'],
    ['Womit machst du weniger Müll?', '🍱 Mit einer Brotdose', '🛍️ Mit vielen Tüten', '🥤 Mit Plastikbechern', 'Eine Brotdose hält viele Jahre.'],
  ]),
  T('feuerwehr', '🚒', 'Die Feuerwehr hilft', 'leben', 1, 3, [
    '🚒 Die Feuerwehr löscht Feuer. Sie hilft auch bei Unfällen und Hochwasser oder rettet Tiere.',
    '📞 Die Notrufnummer ist 112. Du kannst sie kostenlos wählen. Rufe nur an, wenn wirklich jemand Hilfe braucht.',
    '🗣️ Am Telefon sagst du, wo du bist und was passiert ist. Warte auf Fragen und lege nicht auf.',
    '🚪 Wenn es brennt: Geh schnell nach draußen. Versteck dich nicht. Sag einem Erwachsenen Bescheid.',
  ], [
    ['Welche Nummer hat die Feuerwehr?', '1 1 2', '1 2 3', '9 9 9', 'Die 112 gilt in ganz Europa.'],
    ['Was machst du, wenn es brennt?', '🚪 Nach draußen gehen', '🛏️ Unter dem Bett verstecken', '🧸 Spielzeug holen', 'Im Versteck findet dich die Feuerwehr schlecht.'],
    ['Wann rufst du die 112 an?', '🆘 Wenn jemand Hilfe braucht', '😜 Zum Spaß', '🥱 Bei Langeweile', 'Die Leitung muss für echte Notfälle frei bleiben.'],
    ['Was sagst du am Telefon?', '📍 Wo du bist', '🍕 Was du gegessen hast', '🎮 Was du spielst', 'Nur so finden dich die Helfer.'],
  ]),
  T('gefuehle', '😊', 'Meine Gefühle', 'leben', 1, 2, [
    '😊 Jeder Mensch hat Gefühle. Mal bist du fröhlich, mal traurig, wütend oder ängstlich. Alle Gefühle sind erlaubt.',
    '😡 Wenn du wütend bist, atme tief ein und aus. Du kannst auch rennen oder in ein Kissen boxen. Hauen ist nicht in Ordnung.',
    '😢 Wenn du traurig bist, hilft es oft, mit jemandem zu reden. Auch Weinen kann guttun.',
    '🛑 Dein Körper gehört dir. Wenn du etwas nicht möchtest, darfst du laut Nein sagen und dir Hilfe holen.',
  ], [
    ['Welche Gefühle sind erlaubt?', '🌈 Alle', '😊 Nur fröhliche', '🚫 Keine', 'Jedes Gefühl darf da sein.'],
    ['Was hilft gegen Wut?', '🌬️ Tief atmen', '👊 Andere hauen', '💥 Sachen zerstören', 'Tiefes Atmen beruhigt deinen Körper.'],
    ['Was hilft, wenn du traurig bist?', '💬 Mit jemandem reden', '🤐 Nie etwas sagen', '😠 Andere ärgern', 'Geteilter Kummer fühlt sich oft leichter an.'],
    ['Was darfst du sagen, wenn du etwas nicht möchtest?', '🛑 Nein!', '🤫 Gar nichts', '👍 Immer Ja', 'Dein Nein zählt.'],
  ]),
  T('schwimmen', '🛟', 'Schwimmt es oder sinkt es?', 'technik', 1, 2, [
    '🪵 Leg ein Stück Holz ins Wasser: Es schwimmt. Leg einen Stein ins Wasser: Er sinkt.',
    '🎈 Dinge mit viel Luft darin schwimmen gut. Zum Beispiel ein Ball oder ein Schwimmring.',
    '🚢 Ein großes Schiff aus Stahl schwimmt trotzdem. Es ist innen hohl und drückt viel Wasser zur Seite.',
    '🔬 Probier es aus! Eine Kugel aus Knete geht unter. Formst du daraus ein Boot, kann sie schwimmen.',
  ], [
    ['Was passiert mit einem Stein im Wasser?', '⬇️ Er sinkt', '🛟 Er schwimmt', '🫧 Er löst sich sofort auf', 'Steine sind schwer für ihre Größe.'],
    ['Was schwimmt gut?', '⚽ Ein Ball', '🔑 Ein Schlüssel', '🪨 Ein Stein', 'Im Ball ist viel Luft.'],
    ['Warum schwimmt ein großes Schiff?', '🚢 Es ist innen hohl', '🐟 Fische tragen es', '🪶 Es ist aus Federn', 'Es drückt viel Wasser zur Seite. Das Wasser drückt dagegen.'],
    ['Wie schwimmt Knete am besten?', '⛵ Als Boot', '⚫ Als Kugel', '🐍 Als Schlange', 'In der Bootsform ist Platz für Luft.'],
  ]),
  T('dino1', '🦕', 'Die Dinosaurier', 'staunen', 1, 2, [
    '🦕 Dinosaurier lebten vor vielen Millionen Jahren. Damals gab es noch keine Menschen.',
    '🌿 Viele Dinosaurier fraßen Pflanzen. Der Brachiosaurus kam mit seinem langen Hals an hohe Bäume.',
    '🦖 Der Tyrannosaurus Rex war ein Fleischfresser. Seine Zähne waren so lang wie Bananen.',
    '🥚 Dinosaurier legten Eier. Heute finden Forscher ihre Knochen in der Erde.',
  ], [
    ['Gab es Menschen, als die Dinosaurier lebten?', '❌ Nein', '✅ Ja', '', 'Menschen gibt es erst seit viel kürzerer Zeit.'],
    ['Was fraß der T. Rex?', '🥩 Fleisch', '🌿 Blätter', '🍓 Beeren', 'Der Tyrannosaurus Rex war ein Fleischfresser.'],
    ['Was hatte der Brachiosaurus?', '🦒 Einen langen Hals', '🐘 Einen Rüssel', '🪽 Flügel', 'Damit kam er an die Blätter hoher Bäume.'],
    ['Was finden Forscher heute in der Erde?', '🦴 Dinosaurier-Knochen', '🦕 Lebende Dinosaurier', '👟 Dinosaurier-Schuhe', 'Versteinerte Knochen heißen Fossilien.'],
  ]),
  T('mond', '🌙', 'Sonne, Mond und Sterne', 'erde', 1, 3, [
    '☀️ Die Sonne ist ein riesiger, heißer Stern. Sie gibt uns Licht und Wärme.',
    '🌙 Der Mond kreist um die Erde. Er leuchtet nicht selbst. Die Sonne strahlt ihn an.',
    '🌓 Mal siehst du den ganzen Mond, mal nur eine Sichel. Dazwischen liegen ungefähr zwei Wochen.',
    '👨‍🚀 Im Jahr 1969 waren die ersten Menschen auf dem Mond. Dort kann man sehr hoch hüpfen.',
  ], [
    ['Was ist die Sonne?', '⭐ Ein Stern', '🌙 Ein Mond', '💡 Eine Lampe', 'Sie ist der Stern, der uns am nächsten ist.'],
    ['Warum leuchtet der Mond?', '☀️ Die Sonne strahlt ihn an', '🔥 Er brennt', '🔋 Er hat Batterien', 'Der Mond wirft das Sonnenlicht zu uns zurück.'],
    ['Waren schon Menschen auf dem Mond?', '✅ Ja', '❌ Nein', '', '1969 landeten dort die ersten Menschen.'],
    ['Worum kreist der Mond?', '🌍 Um die Erde', '⭐ Um einen Stern', '☁️ Um eine Wolke', 'Für eine Runde braucht er etwa einen Monat.'],
  ]),
  T('schulefrueher', '🏫', 'Schule früher', 'frueher', 1, 3, [
    '🏫 Vor über 100 Jahren sah Schule anders aus. Oft saßen viele Kinder aus mehreren Klassen in einem Raum.',
    '✍️ Schulanfänger schrieben auf Schiefertafeln. Mit einem Schwamm konnte man alles wieder wegwischen.',
    '🤫 Die Lehrer waren sehr streng. Wer nicht gehorchte, wurde oft sogar geschlagen. Das ist heute verboten.',
    '🚜 Viele Kinder mussten nach der Schule auf dem Feld oder im Haushalt mitarbeiten.',
  ], [
    ['Worauf schrieben Schulanfänger früher?', '⬛ Auf Schiefertafeln', '📱 Auf Tablets', '🍞 Auf Brot', 'Die Tafeln konnte man immer wieder benutzen.'],
    ['Wie waren die Lehrer früher oft?', '😠 Sehr streng', '🤡 Sehr lustig', '🤖 Aus Blech', 'Heute dürfen Lehrer Kinder nicht mehr schlagen.'],
    ['Was taten viele Kinder nach der Schule?', '🚜 Mitarbeiten', '🎮 Videospiele spielen', '📺 Fernsehen', 'Fernseher und Videospiele gab es noch nicht.'],
    ['Womit wischte man die Tafel ab?', '🧽 Mit einem Schwamm', '🧹 Mit einem Besen', '🍃 Mit einem Blatt', 'Der Schwamm hing oft außen am Schulranzen.'],
  ]),
  T('eichhoernchen', '🐿️', 'Das Eichhörnchen', 'natur', 1, 2, [
    '🐿️ Das Eichhörnchen klettert super. Mit seinem buschigen Schwanz hält es das Gleichgewicht.',
    '🌰 Es frisst Nüsse, Samen und Zapfen. Im Herbst vergräbt es viele Vorräte.',
    '🏠 Hoch im Baum baut es ein rundes Nest. Das Nest heißt Kobel.',
    '🌱 Im Winter schläft es viel, wacht aber auf und frisst. Das heißt Winterruhe. Aus vergessenen Nüssen wachsen neue Bäume.',
  ], [
    ['Wie heißt das Nest des Eichhörnchens?', 'Kobel', 'Höhle', 'Stall', 'Der Kobel ist rund und sitzt hoch im Baum.'],
    ['Was vergräbt das Eichhörnchen im Herbst?', '🌰 Nüsse', '🪙 Münzen', '🐟 Fische', 'Das ist sein Vorrat für den Winter.'],
    ['Wofür braucht es den buschigen Schwanz?', '🤸 Für das Gleichgewicht', '🎨 Zum Malen', '🧹 Zum Putzen', 'Der Schwanz steuert auch beim Springen.'],
    ['Was wächst aus vergessenen Nüssen?', '🌳 Neue Bäume', '🍄 Pilze', '🐿️ Eichhörnchen', 'So hilft das Eichhörnchen dem Wald.'],
  ]),
  T('tierrekorde', '🏆', 'Rekorde im Tierreich', 'staunen', 1, 5, [
    '🐋 Der Blauwal ist das größte Tier der Welt. Er kann etwa 30 Meter lang werden.',
    '🐆 Der Gepard ist das schnellste Tier an Land. Er läuft kurz so schnell wie ein Auto auf der Landstraße.',
    '🦒 Die Giraffe ist das höchste Tier. Sie kann in ein Fenster im ersten Stock schauen.',
    '🐘 Der Afrikanische Elefant ist das schwerste Tier an Land. Er wiegt so viel wie mehrere Autos.',
  ], [
    ['Welches Tier ist das größte der Welt?', '🐋 Der Blauwal', '🐘 Der Elefant', '🦒 Die Giraffe', 'Der Blauwal ist sogar größer als die meisten Dinosaurier.'],
    ['Welches Tier läuft am schnellsten?', '🐆 Der Gepard', '🐢 Die Schildkröte', '🐘 Der Elefant', 'Er schafft etwa 100 Kilometer in der Stunde, aber nur ganz kurz.'],
    ['Welches Tier ist das höchste?', '🦒 Die Giraffe', '🐎 Das Pferd', '🐻 Der Bär', 'Giraffen werden bis über fünf Meter hoch.'],
    ['Welches Tier an Land ist das schwerste?', '🐘 Der Elefant', '🐆 Der Gepard', '🐄 Die Kuh', 'Ein großer Bulle wiegt mehr als sechs Tonnen.'],
  ]),

  // ---------- Übergang Klasse 2 bis 4 ----------
  T('magnet', '🧲', 'Magnete', 'technik', 2, 4, [
    '🧲 Ein Magnet zieht Dinge aus Eisen an, zum Beispiel Nägel oder Büroklammern. Holz, Plastik und Papier zieht er nicht an.',
    '↔️ Jeder Magnet hat zwei Pole: einen Nordpol und einen Südpol. Dort ist seine Kraft am stärksten.',
    '🤝 Verschiedene Pole ziehen sich an. Gleiche Pole stoßen sich ab.',
    '🧭 Die Erde ist selbst wie ein großer Magnet. Deshalb zeigt eine Kompassnadel nach Norden.',
  ], [
    ['Was zieht ein Magnet an?', '📎 Eine Büroklammer', '🪵 Ein Holzstück', '📄 Ein Blatt Papier', 'Büroklammern sind meistens aus Stahl. Darin steckt Eisen.'],
    ['Was passiert bei zwei gleichen Polen?', 'Sie stoßen sich ab', 'Sie ziehen sich an', 'Es passiert gar nichts', 'Nur verschiedene Pole ziehen sich an.'],
    ['Wie heißen die Pole eines Magneten?', 'Nordpol und Südpol', 'Ostpol und Westpol', 'Vorderpol und Hinterpol', 'Oft ist der Nordpol rot und der Südpol grün.'],
    ['Welches Gerät nutzt den Magnetismus der Erde?', '🧭 Der Kompass', '🌡️ Das Thermometer', '⚖️ Die Waage', 'Seine Nadel ist ein kleiner Magnet.'],
  ]),
  T('geld', '💶', 'Rund ums Geld', 'leben', 2, 4, [
    '🐚 Früher tauschten die Menschen Waren, zum Beispiel Eier gegen Mehl. Später nutzten sie Muscheln, Metall und dann Münzen.',
    '💶 In Deutschland bezahlen wir mit Euro. Ein Euro hat 100 Cent. Viele Länder in Europa haben auch den Euro.',
    '👷 Die meisten Erwachsenen verdienen Geld mit ihrer Arbeit. Davon bezahlen sie Wohnung, Essen und Kleidung.',
    '🐷 Wer nicht alles ausgibt, kann sparen. So reicht das Geld später für einen größeren Wunsch.',
  ], [
    ['Wie viel Cent hat ein Euro?', '100', '10', '1000', 'Zwei 50-Cent-Münzen sind zusammen ein Euro.'],
    ['Was machten die Menschen, bevor es Geld gab?', 'Sie tauschten Waren', 'Sie zahlten mit Karte', 'Sie druckten Scheine', 'Das nennt man Tauschhandel.'],
    ['Was bedeutet sparen?', 'Geld für später aufheben', 'Alles sofort ausgeben', 'Geld verlieren', 'Sparen hilft bei größeren Wünschen.'],
    ['Womit bezahlen wir in Deutschland?', 'Mit Euro', 'Mit Dollar', 'Mit Muscheln', 'Euro-Bargeld gibt es seit 2002.'],
  ]),
  T('astronaut', '🧑‍🚀', 'Leben im Weltall', 'erde', 2, 5, [
    '🛰️ Hoch über der Erde fliegt die Raumstation ISS. In etwa 90 Minuten umrundet sie einmal die ganze Erde.',
    '🎈 In der Raumstation schweben alle. Man nennt das Schwerelosigkeit. Deshalb muss man alles festmachen, sogar den Löffel.',
    '🛌 Astronauten schlafen in Schlafsäcken, die an der Wand befestigt sind. Sonst würden sie durch den Raum treiben.',
    '🏋️ Im All werden Muskeln und Knochen schwächer. Darum treiben Astronauten jeden Tag etwa zwei Stunden Sport.',
  ], [
    ['Wie lange braucht die ISS für eine Runde um die Erde?', 'Etwa 90 Minuten', 'Etwa eine Woche', 'Etwa ein Jahr', 'So sieht die Besatzung rund 16 Sonnenaufgänge am Tag.'],
    ['Warum machen Astronauten viel Sport?', 'Damit ihre Muskeln stark bleiben', 'Weil ihnen kalt ist', 'Damit die Station schneller fliegt', 'Beim Schweben werden die Muskeln kaum gebraucht.'],
    ['Wie schlafen Astronauten?', 'In befestigten Schlafsäcken', 'In Hängematten draußen', 'In normalen Betten', 'Ohne Befestigung würden sie davonschweben.'],
    ['Wie heißt es, wenn alles schwebt?', 'Schwerelosigkeit', 'Winterruhe', 'Rückenwind', 'Oben und unten spielt dann keine Rolle.'],
  ]),

  // ---------- Klasse 3 und 4 ----------
  T('wasserkreislauf', '💧', 'Der Kreislauf des Wassers', 'wetter', 3, 4, [
    '☀️ Die Sonne erwärmt das Wasser in Meeren, Seen und Flüssen. Ein Teil davon wird zu unsichtbarem Wasserdampf und steigt auf. Das heißt Verdunstung.',
    '☁️ Weit oben ist es kalt. Dort wird aus dem Wasserdampf wieder flüssiges Wasser. Viele winzige Tröpfchen bilden eine Wolke. Das heißt Kondensation.',
    '🌧️ Werden die Tropfen zu schwer, fallen sie herunter: als Regen, Schnee oder Hagel. Alles zusammen nennt man Niederschlag.',
    '🏞️ Ein Teil versickert im Boden und wird zu Grundwasser. An einer Quelle kommt es wieder heraus. Bäche und Flüsse tragen es zurück ins Meer.',
    '🔄 Dann beginnt alles von vorn. Das Wasser auf der Erde geht also nicht verloren. Vielleicht hat schon ein Dinosaurier dein Wasser getrunken!',
  ], [
    ['Wie heißt es, wenn Wasser zu Wasserdampf wird?', 'Verdunstung', 'Kondensation', 'Versickerung', 'Wärme lässt Wasser schneller verdunsten.'],
    ['Was passiert mit Wasserdampf in kalter Höhe?', 'Er wird zu Tröpfchen', 'Er verschwindet für immer', 'Er wird zu Sand', 'So entstehen Wolken.'],
    ['Was gehört NICHT zum Niederschlag?', 'Wind', 'Schnee', 'Hagel', 'Niederschlag ist Wasser, das vom Himmel fällt.'],
    ['Wie heißt Wasser, das sich unter der Erde sammelt?', 'Grundwasser', 'Salzwasser', 'Leitungswasser', 'Ein großer Teil unseres Trinkwassers kommt aus dem Grundwasser.'],
    ['Was treibt den Wasserkreislauf an?', 'Die Sonne', 'Der Mond', 'Die Fische', 'Ihre Wärme lässt das Wasser verdunsten.'],
  ]),
  T('wald', '🌲', 'Die Stockwerke des Waldes', 'natur', 3, 4, [
    '🏢 Ein Wald ist aufgebaut wie ein Haus mit mehreren Stockwerken. In jedem Stockwerk leben andere Pflanzen und Tiere.',
    '🍄 Ganz unten ist die Bodenschicht mit Moos, Pilzen und Laub. Hier leben Käfer, Asseln und Würmer. Darunter liegen die Wurzeln.',
    '🌿 In der Krautschicht wachsen Farne, Gräser und Blumen. In der Strauchschicht stehen Sträucher wie Haselnuss und Holunder.',
    '🌳 Ganz oben ist die Baumschicht. Hier wohnen Specht, Eule und Eichhörnchen. Laubbäume sind zum Beispiel Eiche und Buche, Nadelbäume Fichte und Kiefer.',
    '🫁 Wälder sind wichtig: Bäume geben Sauerstoff ab, speichern Wasser und kühlen die Luft. Lass keinen Müll liegen und bleib auf den Wegen.',
  ], [
    ['Welche Schicht liegt ganz oben?', 'Die Baumschicht', 'Die Krautschicht', 'Die Strauchschicht', 'Dort bilden die Baumkronen ein Dach.'],
    ['Wo wachsen Moos und Pilze?', 'In der Bodenschicht', 'In der Baumschicht', 'In der Strauchschicht', 'Dort ist es feucht und schattig.'],
    ['Welcher Baum ist ein Nadelbaum?', '🌲 Die Fichte', '🌳 Die Buche', '🌳 Die Eiche', 'Fichten haben Nadeln, Buchen und Eichen haben Blätter.'],
    ['Welche Pflanze gehört zur Strauchschicht?', 'Die Haselnuss', 'Das Moos', 'Die Kiefer', 'Sträucher haben viele dünne Stämme.'],
    ['Was geben Bäume an die Luft ab?', 'Sauerstoff', 'Rauch', 'Salz', 'Den Sauerstoff brauchen wir zum Atmen.'],
  ]),
  T('strom', '💡', 'Strom und Stromkreis', 'technik', 3, 4, [
    '💡 Eine Lampe leuchtet nur, wenn der Stromkreis geschlossen ist. Der Strom fließt dann von der Batterie zur Lampe und wieder zurück.',
    '🔌 Ein Schalter kann den Stromkreis öffnen und schließen. Ist er offen, geht das Licht aus.',
    '🥄 Metalle wie Kupfer leiten Strom gut. Sie heißen Leiter. Plastik, Gummi und Glas leiten nicht. Das sind Nichtleiter.',
    '⚠️ Strom aus der Steckdose ist lebensgefährlich! Experimentiere nur mit Batterien. Wasser und Strom gehören nie zusammen.',
    '🌬️ Strom kommt zum Beispiel aus Windrädern, Wasserkraftwerken und Solaranlagen. Diese Energien gehen nicht aus. Sie heißen erneuerbar.',
  ], [
    ['Wann leuchtet die Lampe?', 'Wenn der Stromkreis geschlossen ist', 'Wenn der Stromkreis offen ist', 'Wenn die Batterie fehlt', 'Der Strom braucht einen Weg hin und zurück.'],
    ['Was leitet Strom gut?', 'Kupfer', 'Gummi', 'Glas', 'Deshalb ist in Kabeln oft Kupfer.'],
    ['Warum ist um ein Kabel Plastik?', 'Plastik leitet keinen Strom', 'Plastik macht Strom', 'Plastik leuchtet', 'Die Hülle schützt dich vor einem Stromschlag.'],
    ['Womit darfst du experimentieren?', '🔋 Mit Batterien', '🔌 Mit der Steckdose', '⚡ Mit einer Stromleitung', 'Strom aus der Steckdose ist lebensgefährlich.'],
    ['Welche Energie ist erneuerbar?', '🌬️ Windkraft', '⛏️ Kohle', '🛢️ Erdöl', 'Wind weht immer wieder. Kohle und Öl sind irgendwann aufgebraucht.'],
  ]),
  T('skelett', '🦴', 'Knochen und Muskeln', 'koerper', 3, 4, [
    '🦴 Dein Skelett stützt deinen Körper. Erwachsene haben ungefähr 206 Knochen. Babys haben mehr, weil einige später zusammenwachsen.',
    '🛡️ Knochen schützen auch: Der Schädel schützt das Gehirn, die Rippen schützen Herz und Lunge.',
    '🔗 An den Gelenken treffen sich Knochen. Knie, Ellenbogen und Schultern machen dich beweglich.',
    '💪 Muskeln bewegen die Knochen. Ein Muskel kann nur ziehen, nicht schieben. Darum arbeiten oft zwei zusammen: Einer beugt den Arm, der andere streckt ihn.',
    '🏃 Bewegung macht Knochen und Muskeln stark. Trag deinen Schulranzen auf beiden Schultern. Das ist gut für die Wirbelsäule.',
  ], [
    ['Was schützt dein Gehirn?', 'Der Schädel', 'Die Rippen', 'Das Knie', 'Ein Helm schützt zusätzlich beim Radfahren.'],
    ['Was ist ein Gelenk?', 'Eine Stelle, an der sich Knochen treffen', 'Ein besonders harter Zahn', 'Ein Muskel im Bauch', 'Gelenke machen dich beweglich.'],
    ['Was kann ein Muskel?', 'Ziehen', 'Schieben', 'Ziehen und schieben', 'Darum braucht jeder Muskel einen Gegenspieler.'],
    ['Was schützen die Rippen?', 'Herz und Lunge', 'Das Gehirn', 'Die Füße', 'Die Rippen bilden den Brustkorb.'],
    ['Etwa wie viele Knochen haben Erwachsene?', '206', '20', '2000', 'Etwa die Hälfte davon steckt in Händen und Füßen.'],
  ]),
  T('karte', '🧭', 'Karten und Himmelsrichtungen', 'erde', 3, 4, [
    '🧭 Es gibt vier Haupthimmelsrichtungen: Norden, Osten, Süden und Westen. Merkspruch: Nie ohne Seife waschen!',
    '☀️ Im Osten geht die Sonne auf, im Süden nimmt sie ihren Lauf, im Westen will sie untergehen, im Norden ist sie nie zu sehen.',
    '🗺️ Eine Karte zeigt die Landschaft von oben, stark verkleinert. Auf den meisten Karten ist oben Norden.',
    '📏 Der Maßstab sagt, wie stark verkleinert wurde. Bei 1 zu 100.000 ist ein Zentimeter auf der Karte in Wirklichkeit ein Kilometer.',
    '🔑 Die Legende erklärt Farben und Zeichen. Blau bedeutet Wasser, Grün oft Wald oder tiefes Land.',
  ], [
    ['Wo geht die Sonne auf?', 'Im Osten', 'Im Westen', 'Im Norden', 'Im Osten geht die Sonne auf, im Westen geht sie unter.'],
    ['Was ist auf den meisten Karten oben?', 'Norden', 'Süden', 'Osten', 'Dann liegt Osten rechts und Westen links.'],
    ['Was erklärt die Legende?', 'Farben und Zeichen', 'Das Wetter', 'Den Preis der Karte', 'Sie steht meistens am Rand der Karte.'],
    ['Was sagt der Maßstab?', 'Wie stark verkleinert wurde', 'Wie alt die Karte ist', 'Wie warm es dort ist', 'So kannst du echte Entfernungen ausrechnen.'],
    ['Welche Farbe hat Wasser auf Karten?', '🔵 Blau', '🟤 Braun', '🟢 Grün', 'Seen, Flüsse und Meere sind blau eingezeichnet.'],
  ]),
  T('deutschland', '🇩🇪', 'Deutschland und seine Länder', 'erde', 3, 5, [
    '🇩🇪 Deutschland besteht aus 16 Bundesländern. Die Hauptstadt ist Berlin. Dort arbeiten Bundestag und Bundesregierung.',
    '🗺️ Bayern ist das größte Bundesland nach Fläche. In Nordrhein-Westfalen leben die meisten Menschen. Das kleinste Land ist Bremen.',
    '🏙️ Berlin, Hamburg und Bremen sind Stadtstaaten. Sie sind Stadt und Bundesland zugleich.',
    '🏔️ Im Süden liegen die Alpen mit der Zugspitze. Sie ist mit 2962 Metern der höchste Berg Deutschlands. Im Norden liegen Nordsee und Ostsee.',
    '🌍 Deutschland hat neun Nachbarländer: Dänemark, Polen, Tschechien, Österreich, die Schweiz, Frankreich, Luxemburg, Belgien und die Niederlande.',
  ], [
    ['Wie viele Bundesländer hat Deutschland?', '16', '9', '27', 'Jedes hat eine eigene Landeshauptstadt oder ist selbst eine Stadt.'],
    ['Wie heißt die Hauptstadt Deutschlands?', 'Berlin', 'München', 'Hamburg', 'Berlin ist auch die größte Stadt Deutschlands.'],
    ['Welches Bundesland hat die größte Fläche?', 'Bayern', 'Bremen', 'Hessen', 'Bayern ist ungefähr 70.000 Quadratkilometer groß.'],
    ['Was ist ein Stadtstaat?', 'Eine Stadt, die auch Bundesland ist', 'Eine Stadt ohne Autos', 'Eine besonders alte Stadt', 'Berlin, Hamburg und Bremen sind Stadtstaaten.'],
    ['Wie heißt der höchste Berg Deutschlands?', 'Zugspitze', 'Brocken', 'Mont Blanc', 'Die Zugspitze ist 2962 Meter hoch.'],
  ]),
  T('bayern', '🥨', 'Unser Bayern', 'erde', 3, 4, [
    '🥨 Bayern liegt im Südosten Deutschlands. Die Landeshauptstadt ist München. Offiziell heißt das Land Freistaat Bayern.',
    '🗺️ Bayern hat sieben Regierungsbezirke: Oberbayern, Niederbayern, Oberpfalz, Oberfranken, Mittelfranken, Unterfranken und Schwaben.',
    '🏞️ Der längste Fluss in Bayern ist die Donau. In sie fließen Iller, Lech, Isar und Inn. Dazu gibt es einen Merkspruch: Iller, Lech, Isar, Inn fließen rechts zur Donau hin.',
    '🏰 Berühmt ist das Schloss Neuschwanstein. König Ludwig der Zweite ließ es bauen. Jedes Jahr kommen sehr viele Besucher.',
    '🦁 Im bayerischen Wappen siehst du Löwen und weiß-blaue Rauten. Der größte See ganz in Bayern ist der Chiemsee.',
  ], [
    ['Wie heißt die Landeshauptstadt von Bayern?', 'München', 'Nürnberg', 'Augsburg', 'München ist auch die größte Stadt Bayerns.'],
    ['Wie viele Regierungsbezirke hat Bayern?', 'Sieben', 'Drei', 'Sechzehn', 'Drei davon liegen in Franken.'],
    ['In welchen Fluss fließen Isar und Inn?', 'In die Donau', 'In den Rhein', 'In die Elbe', 'Iller, Lech, Isar, Inn fließen rechts zur Donau hin.'],
    ['Wer ließ Neuschwanstein bauen?', 'König Ludwig II.', 'Kaiser Karl der Große', 'Ein Ritter aus Rom', 'Er wird auch Märchenkönig genannt.'],
    ['Welche Farben haben die Rauten?', 'Weiß und Blau', 'Rot und Gelb', 'Schwarz und Grün', 'Du findest sie auch auf der bayerischen Fahne.'],
  ]),
  T('biene', '🐝', 'Die Honigbiene', 'natur', 2, 4, [
    '🐝 Honigbienen leben in einem großen Volk zusammen. Im Sommer sind das bis zu 50.000 Tiere.',
    '👑 In jedem Volk gibt es eine Königin. Sie legt die Eier, im Sommer bis zu 2000 am Tag. Die Arbeiterinnen erledigen alle anderen Aufgaben.',
    '🌸 Bienen sammeln süßen Nektar aus Blüten. Daraus machen sie Honig. Dabei tragen sie Blütenstaub von Blüte zu Blüte.',
    '🍎 Das nennt man Bestäubung. Nur aus bestäubten Blüten werden Äpfel, Kirschen und viele andere Früchte.',
    '💃 Hat eine Biene viele Blüten gefunden, tanzt sie. Mit dem Schwänzeltanz zeigt sie den anderen den Weg.',
  ], [
    ['Wer legt im Bienenvolk die Eier?', '👑 Die Königin', 'Die Arbeiterinnen', 'Der Imker', 'Ein Imker ist ein Mensch, der Bienen hält.'],
    ['Woraus machen Bienen Honig?', 'Aus Nektar', 'Aus Wasser und Zucker', 'Aus Blättern', 'Nektar ist der süße Saft in den Blüten.'],
    ['Warum sind Bienen so wichtig?', 'Sie bestäuben Blüten', 'Sie verjagen Vögel', 'Sie gießen Blumen', 'Ohne Bestäubung gäbe es viel weniger Obst.'],
    ['Wie zeigen Bienen den Weg zu Blüten?', 'Mit einem Tanz', 'Mit einer Karte', 'Mit lauten Rufen', 'Der Schwänzeltanz verrät Richtung und Entfernung.'],
  ]),
  T('blume', '🌷', 'So wächst eine Pflanze', 'natur', 2, 4, [
    '🌱 Im Samen schläft eine kleine Pflanze. Mit Wasser und Wärme wacht sie auf. Sie beginnt zu keimen.',
    '🥕 Die Wurzel hält die Pflanze fest und saugt Wasser und Nährstoffe auf. Der Stängel bringt beides nach oben.',
    '🍃 Die Blätter fangen Sonnenlicht ein. Damit stellt die Pflanze aus Wasser und Luft ihre eigene Nahrung her. Das heißt Fotosynthese.',
    '🌷 Die bunten Blüten locken Insekten an. Nach der Bestäubung entstehen Früchte mit neuen Samen.',
    '🌬️ Samen gehen auf Reisen: Löwenzahn fliegt mit dem Wind, Kletten hängen sich an Tierfell, Vögel tragen Kerne weit weg.',
  ], [
    ['Was braucht ein Samen zum Keimen?', 'Wasser und Wärme', 'Dunkelheit und Eis', 'Salz und Sand', 'Licht braucht die Pflanze vor allem, sobald sie Blätter hat.'],
    ['Welcher Teil saugt das Wasser auf?', 'Die Wurzel', 'Die Blüte', 'Das Blatt', 'Die Wurzel hält die Pflanze auch fest.'],
    ['Wozu sind bunte Blüten da?', 'Sie locken Insekten an', 'Sie fangen Regen auf', 'Sie halten warm', 'Die Insekten bestäuben die Blüten.'],
    ['Wie reist der Löwenzahnsamen?', '🌬️ Mit dem Wind', '🐟 Mit Fischen', '🚂 Mit dem Zug', 'Jeder Samen hat einen kleinen Fallschirm.'],
  ]),
  T('ritter', '⚔️', 'Ritter und Burgen', 'frueher', 3, 4, [
    '🏰 Im Mittelalter, vor etwa 500 bis 1000 Jahren, lebten in Europa Ritter. Viele Burgen standen auf Bergen. So sah man Feinde schon von weitem.',
    '🛡️ Dicke Mauern, ein Burggraben und eine Zugbrücke schützten die Burg. Der höchste Turm heißt Bergfried. Dorthin flüchtete man bei Gefahr.',
    '👦 Mit 7 Jahren wurde ein Junge Page. Mit 14 wurde er Knappe und half einem Ritter. Mit etwa 21 bekam er den Ritterschlag.',
    '⚔️ Eine Ritterrüstung wog ungefähr 20 bis 25 Kilogramm. Bei Turnieren zeigten die Ritter ihr Können.',
    '🥶 Das Leben auf der Burg war nicht bequem. Es war kalt, dunkel und zugig. Oft war nur ein Raum richtig geheizt, die Kemenate.',
  ], [
    ['Wie heißt der höchste Turm einer Burg?', 'Bergfried', 'Kemenate', 'Zugbrücke', 'Er war oft die letzte Zuflucht.'],
    ['Was wurde ein Junge mit 7 Jahren?', 'Page', 'König', 'Ritter', 'Erst Page, dann Knappe, dann Ritter.'],
    ['Warum standen viele Burgen auf Bergen?', 'Um Feinde früh zu sehen', 'Weil es dort wärmer war', 'Damit man Ski fahren konnte', 'Außerdem war der Angriff bergauf viel schwerer.'],
    ['Wie schwer war eine Rüstung etwa?', '20 bis 25 Kilogramm', '1 bis 2 Kilogramm', '200 Kilogramm', 'Das ist so schwer wie ein Kind in der ersten Klasse.'],
    ['Was war die Kemenate?', 'Ein beheizter Raum', 'Ein Pferdestall', 'Ein Gefängnis', 'In vielen anderen Räumen war es im Winter bitterkalt.'],
  ]),
  T('steinzeit', '🔥', 'Leben in der Steinzeit', 'frueher', 3, 5, [
    '🪨 In der Steinzeit machten Menschen viele Werkzeuge aus Stein, vor allem aus Feuerstein. Auch Holz, Knochen und Geweih nutzten sie.',
    '🏹 In der Altsteinzeit zogen die Menschen umher. Sie jagten Tiere und sammelten Beeren, Nüsse und Wurzeln. Man nennt sie Jäger und Sammler.',
    '🔥 Das Feuer war sehr wichtig. Es gab Wärme und Licht, hielt wilde Tiere fern und man konnte darauf Essen garen.',
    '🎨 In Höhlen malten die Menschen Pferde, Bisons und Mammuts an die Wände. Einige Bilder sind über 30.000 Jahre alt.',
    '🌾 In der Jungsteinzeit wurden viele Menschen Bauern. Sie bauten Häuser, pflanzten Getreide an und hielten Tiere. Sie wurden sesshaft.',
  ], [
    ['Woraus waren viele Werkzeuge?', 'Aus Feuerstein', 'Aus Plastik', 'Aus Stahl', 'Feuerstein bricht mit sehr scharfen Kanten.'],
    ['Wie lebten die Menschen in der Altsteinzeit?', 'Als Jäger und Sammler', 'Als Bauern in Dörfern', 'Als Händler in Städten', 'Sie folgten oft den Tierherden.'],
    ['Wozu nutzte man das Feuer NICHT?', 'Zum Schmelzen von Stahl', 'Zum Wärmen', 'Zum Garen von Essen', 'Stahl konnte man erst viel später herstellen.'],
    ['Was bedeutet sesshaft?', 'Fest an einem Ort wohnen', 'Viel sitzen', 'Immer weiterziehen', 'Bauern mussten bei ihren Feldern bleiben.'],
    ['Was malten Menschen an Höhlenwände?', 'Tiere', 'Autos', 'Buchstaben', 'Die Schrift wurde erst viel später erfunden.'],
  ]),
  T('fahrrad', '🚲', 'Sicher mit dem Fahrrad', 'leben', 3, 4, [
    '🔧 Ein verkehrssicheres Fahrrad hat zwei Bremsen, eine helle Klingel, Licht vorne und hinten und viele Reflektoren.',
    '⛑️ Trag immer einen Helm. Er muss gerade sitzen und fest geschlossen sein. Nach einem schweren Sturz brauchst du einen neuen.',
    '🚸 Bis zum 8. Geburtstag müssen Kinder auf dem Gehweg oder einem baulich getrennten Radweg fahren. Bis zum 10. Geburtstag dürfen sie den Gehweg noch benutzen.',
    '➡️ Ohne Schilder und Ampeln gilt: Rechts vor links. Wer von rechts kommt, darf zuerst fahren.',
    '↩️ Vor dem Abbiegen: Schau dich um und gib ein Handzeichen. Achte besonders auf Lastwagen. Der Fahrer kann dich im toten Winkel nicht sehen.',
  ], [
    ['Wie viele Bremsen braucht dein Fahrrad?', 'Zwei', 'Eine', 'Keine', 'Beide müssen unabhängig voneinander funktionieren.'],
    ['Was gilt ohne Schilder und Ampeln?', 'Rechts vor links', 'Links vor rechts', 'Der Schnellere zuerst', 'Wer von rechts kommt, hat Vorfahrt.'],
    ['Was machst du vor dem Abbiegen?', 'Umschauen und Handzeichen geben', 'Augen zu und los', 'Laut singen', 'So wissen die anderen, wohin du willst.'],
    ['Was ist der tote Winkel?', 'Ein Bereich, den der Fahrer nicht sieht', 'Eine Sackgasse', 'Ein kaputter Reifen', 'Halte immer Abstand zu Lastwagen.'],
    ['Was machst du mit dem Helm nach einem schweren Sturz?', 'Einen neuen besorgen', 'Einfach weiter tragen', 'Mit Klebeband reparieren', 'Feine Risse sieht man oft nicht.'],
  ]),
  T('feuer', '🕯️', 'Was braucht ein Feuer?', 'technik', 3, 4, [
    '🔥 Ein Feuer braucht drei Dinge: einen brennbaren Stoff, Sauerstoff und genug Hitze. Man nennt das Verbrennungsdreieck.',
    '🧯 Nimmst du eines davon weg, geht das Feuer aus. Genau das macht die Feuerwehr.',
    '🕯️ Stülpst du ein Glas über eine Kerze, geht sie aus. Der Sauerstoff reicht dann nicht mehr. Mach diesen Versuch nur mit einem Erwachsenen!',
    '💧 Wasser kühlt das Feuer. Aber Vorsicht: Brennendes Fett nie mit Wasser löschen! Es gibt eine gefährliche Stichflamme. Besser ist ein Deckel.',
    '🚨 Rauch ist sehr giftig. Bleib bei Rauch unten am Boden, verlasse das Haus und ruf die 112.',
  ], [
    ['Was gehört NICHT zum Verbrennungsdreieck?', 'Wasser', 'Sauerstoff', 'Hitze', 'Das dritte ist ein brennbarer Stoff.'],
    ['Warum geht die Kerze unter dem Glas aus?', 'Der Sauerstoff reicht nicht mehr', 'Das Glas ist zu kalt', 'Es ist zu dunkel', 'Ohne genug Sauerstoff kann nichts brennen.'],
    ['Wie löscht man brennendes Fett?', 'Mit einem Deckel', 'Mit Wasser', 'Mit Pusten', 'Wasser führt zu einer gefährlichen Stichflamme.'],
    ['Wo bleibst du bei Rauch?', 'Unten am Boden', 'Oben auf dem Schrank', 'Mitten im Rauch', 'Rauch steigt nach oben. Unten ist die Luft besser.'],
    ['Welche Nummer rufst du bei Feuer?', '112', '110', '115', 'Unter 110 erreichst du die Polizei.'],
  ]),
  T('gemeinde', '🗳️', 'Gemeinde und Demokratie', 'leben', 4, 5, [
    '🏘️ Du lebst in einer Gemeinde oder Stadt. Sie kümmert sich um Schulen, Spielplätze, Straßen, Wasser und die Feuerwehr.',
    '🗳️ Die Erwachsenen wählen den Gemeinderat und die Bürgermeisterin oder den Bürgermeister. Der Rat bespricht wichtige Fragen und stimmt ab.',
    '🤝 Das nennt man Demokratie: Die Menschen bestimmen durch Wahlen mit. Alle Stimmen zählen gleich viel und niemand muss sagen, wen er gewählt hat.',
    '💶 Die Gemeinde braucht Geld. Das bekommt sie aus Steuern und Gebühren. Damit bezahlt sie zum Beispiel das Schwimmbad.',
    '🙋 Auch Kinder können mitreden: als Klassensprecherin oder Klassensprecher und in manchen Orten im Kinderrat. Kinderrechte gelten auf der ganzen Welt.',
  ], [
    ['Wer leitet eine Gemeinde?', 'Bürgermeisterin oder Bürgermeister', 'Königin oder König', 'Die Schulleitung', 'Er oder sie arbeitet mit dem Gemeinderat zusammen.'],
    ['Was bedeutet Demokratie?', 'Die Menschen bestimmen mit', 'Einer bestimmt alles', 'Niemand entscheidet etwas', 'Das Wort kommt aus dem Griechischen: Herrschaft des Volkes.'],
    ['Woher bekommt die Gemeinde Geld?', 'Aus Steuern und Gebühren', 'Aus einem Schatz', 'Vom Taschengeld der Kinder', 'Damit bezahlt sie Dinge für alle.'],
    ['Wie viel zählt eine Stimme bei der Wahl?', 'Alle zählen gleich viel', 'Reiche zählen doppelt', 'Ältere zählen mehr', 'Gleiche Wahl ist ein wichtiger Grundsatz.'],
    ['Wer vertritt deine Klasse?', 'Die Klassensprecher', 'Der Gemeinderat', 'Der Hausmeister', 'Auch sie werden gewählt.'],
  ]),
  T('luft', '🎈', 'Luft ist nicht nichts', 'technik', 3, 4, [
    '🎈 Luft kannst du nicht sehen, aber sie braucht Platz. Das merkst du, wenn du einen Luftballon aufbläst.',
    '🥛 Versuch: Stopf ein Taschentuch in ein Glas und tauch es umgedreht gerade ins Wasser. Das Tuch bleibt trocken, weil die Luft das Wasser draußen hält.',
    '🔥 Warme Luft dehnt sich aus und steigt nach oben. Darum fliegt ein Heißluftballon.',
    '🌬️ Wind ist bewegte Luft. Er treibt Segelboote und Windräder an.',
    '🫁 Luft besteht zum größten Teil aus Stickstoff. Etwa ein Fünftel ist Sauerstoff. Den brauchen Menschen und Tiere zum Leben.',
  ], [
    ['Warum bleibt das Tuch im Glas trocken?', 'Die Luft hält das Wasser draußen', 'Das Tuch ist aus Plastik', 'Das Glas ist verzaubert', 'Luft braucht Platz.'],
    ['Was macht warme Luft?', 'Sie steigt nach oben', 'Sie sinkt nach unten', 'Sie wird zu Wasser', 'Deshalb ist es oben im Zimmer oft am wärmsten.'],
    ['Was ist Wind?', 'Bewegte Luft', 'Kaltes Licht', 'Unsichtbares Wasser', 'Er entsteht, weil die Sonne die Luft unterschiedlich erwärmt.'],
    ['Welchen Teil der Luft brauchen wir zum Atmen?', 'Sauerstoff', 'Rauch', 'Staub', 'Etwa ein Fünftel der Luft ist Sauerstoff.'],
  ]),
  T('internet', '🛡️', 'Sicher im Internet', 'leben', 3, 5, [
    '🌐 Das Internet verbindet Computer auf der ganzen Welt. Du kannst darin lernen, spielen und mit anderen sprechen.',
    '🔒 Verrate Fremden nie deinen vollen Namen, deine Adresse, deine Schule oder dein Passwort. Schick ihnen keine Fotos.',
    '🔑 Ein gutes Passwort ist lang und schwer zu erraten. Dein Name oder dein Geburtstag sind schlechte Passwörter.',
    '🤔 Nicht alles im Internet stimmt. Prüfe, wer etwas geschrieben hat, und schau auf mindestens einer zweiten Seite nach.',
    '🗣️ Macht dir etwas Angst oder ist jemand gemein? Antworte nicht. Zeig es einem Erwachsenen, dem du vertraust. Du bist nicht schuld.',
  ], [
    ['Was darfst du Fremden im Internet sagen?', 'Deine Lieblingsfarbe', 'Deine Adresse', 'Dein Passwort', 'Persönliche Daten bleiben geheim.'],
    ['Welches Passwort ist am besten?', 'Tiger!Lampe7Wolke', '123456', 'Der eigene Vorname', 'Lange Passwörter aus mehreren Wörtern sind schwer zu erraten.'],
    ['Stimmt alles, was im Internet steht?', 'Nein, man muss es prüfen', 'Ja, immer', 'Nur am Wochenende', 'Vergleiche immer mehrere Quellen.'],
    ['Was tust du, wenn dir etwas Angst macht?', 'Einem Erwachsenen zeigen', 'Für mich behalten', 'Gemein antworten', 'Hilfe holen ist mutig und klug.'],
  ]),

  // ---------- Klasse 4 und 5 ----------
  T('herz', '❤️', 'Herz, Blut und Atmung', 'koerper', 4, 5, [
    '❤️ Dein Herz ist ein Muskel, etwa so groß wie deine Faust. Es pumpt das Blut durch den ganzen Körper, ungefähr 100.000-mal am Tag.',
    '🩸 Arterien bringen das Blut vom Herzen weg. Venen bringen es zum Herzen zurück. Beides sind Blutgefäße.',
    '🫁 Beim Einatmen kommt Luft in die Lunge. Der Sauerstoff geht dort ins Blut. Verbrauchte Luft mit Kohlenstoffdioxid atmest du wieder aus.',
    '🔬 Rote Blutkörperchen tragen den Sauerstoff. Weiße Blutkörperchen bekämpfen Krankheitserreger. Blutplättchen verschließen Wunden.',
    '🏃 Beim Rennen brauchen deine Muskeln mehr Sauerstoff. Darum schlägt das Herz schneller und du atmest öfter. Du fühlst es am Puls.',
  ], [
    ['Wie groß ist dein Herz ungefähr?', 'Wie deine Faust', 'Wie dein Kopf', 'Wie eine Erbse', 'Es wächst mit dir mit.'],
    ['Was machen Arterien?', 'Sie führen Blut vom Herzen weg', 'Sie führen Blut zum Herzen hin', 'Sie bekämpfen Bakterien', 'Venen führen das Blut zum Herzen zurück.'],
    ['Welche Blutkörperchen tragen Sauerstoff?', 'Die roten', 'Die weißen', 'Die grünen', 'Sie geben dem Blut auch seine Farbe.'],
    ['Wo geht der Sauerstoff ins Blut?', 'In der Lunge', 'Im Magen', 'In den Knochen', 'Das passiert in winzigen Lungenbläschen.'],
    ['Warum schlägt dein Herz beim Rennen schneller?', 'Muskeln brauchen mehr Sauerstoff', 'Weil dir langweilig ist', 'Damit du leichter wirst', 'Das Blut muss schneller durch den Körper.'],
  ]),
  T('wirbeltiere', '🐸', 'Die fünf Gruppen der Wirbeltiere', 'natur', 4, 5, [
    '🦴 Tiere mit einer Wirbelsäule heißen Wirbeltiere. Es gibt fünf große Gruppen: Säugetiere, Vögel, Kriechtiere, Lurche und Fische.',
    '🐕 Säugetiere bringen fast alle lebende Junge zur Welt und säugen sie mit Milch. Auch Wal, Fledermaus und Mensch gehören dazu.',
    '🐦 Vögel haben Federn und legen Eier mit harter Schale. Säugetiere und Vögel sind gleichwarm: Ihre Körpertemperatur bleibt fast immer gleich.',
    '🦎 Kriechtiere wie Eidechsen und Schlangen haben eine trockene Haut mit Schuppen. Lurche wie Frösche haben eine feuchte Haut. Ihre Jungen leben meist im Wasser.',
    '🐟 Fische leben im Wasser und atmen mit Kiemen. Fische, Lurche und Kriechtiere sind meist wechselwarm: Ihre Temperatur hängt von der Umgebung ab.',
  ], [
    ['Zu welcher Gruppe gehört der Wal?', 'Säugetiere', 'Fische', 'Lurche', 'Er atmet mit Lungen und säugt seine Jungen.'],
    ['Womit atmen Fische?', 'Mit Kiemen', 'Mit Federn', 'Mit den Flossen', 'Kiemen holen den Sauerstoff aus dem Wasser.'],
    ['Was haben alle Wirbeltiere?', 'Eine Wirbelsäule', 'Vier Beine', 'Ein Fell', 'Insekten und Spinnen haben keine Wirbelsäule.'],
    ['Zu welcher Gruppe gehört der Frosch?', '🐸 Lurche', 'Kriechtiere', 'Säugetiere', 'Aus seinen Eiern schlüpfen Kaulquappen.'],
    ['Was heißt wechselwarm?', 'Die Temperatur hängt von der Umgebung ab', 'Das Tier schwitzt oft', 'Das Tier wechselt sein Fell', 'Darum sonnen sich Eidechsen gerne.'],
  ]),
  T('kontinente', '🌍', 'Kontinente und Ozeane', 'erde', 4, 5, [
    '🌍 Die Landflächen der Erde teilt man meist in sieben Kontinente ein: Asien, Afrika, Nordamerika, Südamerika, Antarktika, Europa und Australien.',
    '🌊 Mehr als zwei Drittel der Erde sind mit Wasser bedeckt. Die fünf Ozeane sind Pazifik, Atlantik, Indischer Ozean, Südpolarmeer und Arktischer Ozean.',
    '🏔️ Asien ist der größte Kontinent. Dort steht auch der höchste Berg der Welt, der Mount Everest. Er ist rund 8849 Meter hoch.',
    '🧊 Antarktika liegt am Südpol und ist fast ganz von Eis bedeckt. Dort leben Pinguine, aber keine Eisbären. Die gibt es nur im Norden.',
    '🌐 Der Äquator ist eine gedachte Linie um die Mitte der Erde. Er teilt sie in Nordhalbkugel und Südhalbkugel.',
  ], [
    ['Welcher Kontinent ist der größte?', 'Asien', 'Europa', 'Australien', 'In Asien leben auch die meisten Menschen.'],
    ['Welcher Ozean ist der größte?', 'Der Pazifik', 'Der Atlantik', 'Der Indische Ozean', 'Er ist größer als alle Kontinente zusammen.'],
    ['Wo leben keine Eisbären?', 'Am Südpol', 'In der Arktis', 'In Grönland', 'Eisbären und Pinguine begegnen sich in der Natur nie.'],
    ['Was ist der Äquator?', 'Eine gedachte Linie um die Erde', 'Ein hoher Berg', 'Ein tiefer Fluss', 'Dort ist es das ganze Jahr sehr warm.'],
    ['Wie heißt der höchste Berg der Welt?', 'Mount Everest', 'Zugspitze', 'Kilimandscharo', 'Er liegt im Himalaya-Gebirge.'],
  ]),
  T('europa', '🇪🇺', 'Europa entdecken', 'erde', 4, 5, [
    '🇪🇺 Europa hat mehr als 40 Länder. 27 davon arbeiten in der Europäischen Union zusammen, kurz EU.',
    '⭐ Die Europaflagge zeigt zwölf goldene Sterne auf blauem Grund. Sie stehen für Einheit, nicht für die Zahl der Länder.',
    '🏛️ Bekannte Hauptstädte sind Paris in Frankreich, Rom in Italien, Madrid in Spanien, Wien in Österreich und Warschau in Polen.',
    '🏔️ Die Alpen ziehen sich durch acht Länder. Ihr höchster Berg ist der Mont Blanc. Der längste Fluss Europas ist die Wolga in Russland.',
    '🚄 In vielen Ländern Europas kannst du ohne Grenzkontrolle reisen und mit dem Euro bezahlen.',
  ], [
    ['Wie viele Sterne hat die Europaflagge?', 'Zwölf', 'Siebenundzwanzig', 'Fünfzig', 'Sie stehen im Kreis für Einheit.'],
    ['Wie heißt die Hauptstadt von Italien?', 'Rom', 'Madrid', 'Wien', 'In Rom steht das berühmte Kolosseum.'],
    ['Wie viele Länder gehören zur EU?', '27', '12', '100', 'Deutschland ist seit dem Anfang dabei.'],
    ['Wie heißt der höchste Berg der Alpen?', 'Mont Blanc', 'Zugspitze', 'Mount Everest', 'Er ist über 4800 Meter hoch.'],
    ['Zu welchem Land gehört Paris?', '🇫🇷 Frankreich', '🇵🇱 Polen', '🇪🇸 Spanien', 'Dort steht der Eiffelturm.'],
  ]),
  T('aegypten', '🏺', 'Das alte Ägypten', 'frueher', 4, 5, [
    '🏜️ Vor rund 5000 Jahren entstand am Nil ein mächtiges Reich. Der Fluss trat jedes Jahr über die Ufer und machte den Boden fruchtbar.',
    '👑 Der Herrscher hieß Pharao. Die Menschen verehrten ihn wie einen Gott. Unter ihm standen Beamte, Priester, Handwerker und Bauern.',
    '🔺 Die Pyramiden waren Gräber für Pharaonen. Für die Cheops-Pyramide brauchte man etwa 2,3 Millionen Steinblöcke. Gebaut haben sie viele Tausend Arbeiter.',
    '⚱️ Die Ägypter glaubten an ein Leben nach dem Tod. Darum machten sie aus wichtigen Toten Mumien und gaben ihnen Schätze mit ins Grab.',
    '📜 Sie schrieben mit Bildzeichen, den Hieroglyphen. Als Schreibmaterial diente Papyrus, das man aus einer Pflanze herstellte. Daher kommt unser Wort Papier.',
  ], [
    ['Wie hieß der Herrscher in Ägypten?', 'Pharao', 'Kaiser', 'Häuptling', 'Ein berühmter Pharao war Tutanchamun.'],
    ['Wozu dienten die Pyramiden?', 'Als Gräber', 'Als Wohnhäuser', 'Als Aussichtstürme', 'Dort sollten die Pharaonen ewig ruhen.'],
    ['Welcher Fluss war für Ägypten so wichtig?', 'Der Nil', 'Der Rhein', 'Der Amazonas', 'Seine Überschwemmungen brachten fruchtbaren Schlamm.'],
    ['Wie heißen die ägyptischen Schriftzeichen?', 'Hieroglyphen', 'Runen', 'Noten', 'Lange Zeit konnte sie niemand mehr lesen.'],
    ['Warum machte man Mumien?', 'Man glaubte an ein Leben nach dem Tod', 'Um Diebe zu erschrecken', 'Weil Särge zu teuer waren', 'Der Körper sollte erhalten bleiben.'],
  ]),
  T('rom', '🏛️', 'Die Römer', 'frueher', 4, 5, [
    '🐺 Eine Sage erzählt: Romulus gründete Rom im Jahr 753 vor Christus. Er und sein Bruder Remus sollen von einer Wölfin gesäugt worden sein.',
    '🏛️ Aus der Stadt wurde ein Weltreich rund um das Mittelmeer. Auch Teile des heutigen Deutschlands gehörten dazu, zum Beispiel Regensburg und Augsburg.',
    '🧱 Der Limes war eine Grenzanlage mit Wachtürmen. Er trennte das Römische Reich vom freien Germanien.',
    '🛁 Die Römer waren tolle Baumeister. Sie bauten gerade Straßen, Wasserleitungen und Badehäuser. Diese Bäder hießen Thermen.',
    '🗣️ Ihre Sprache war Latein. Viele deutsche Wörter stammen davon ab: Fenster von fenestra, Mauer von murus, Straße von strata.',
  ], [
    ['Wer gründete Rom der Sage nach?', 'Romulus', 'Julius Cäsar', 'Tutanchamun', 'Merkspruch: Sieben, fünf, drei, Rom schlüpft aus dem Ei.'],
    ['Was war der Limes?', 'Eine Grenzanlage', 'Ein Kuchen', 'Ein Kampfspiel', 'Reste davon kann man heute noch besichtigen.'],
    ['Wie hießen die römischen Badehäuser?', 'Thermen', 'Arenen', 'Tempel', 'Dort traf man sich auch zum Reden.'],
    ['Welche Sprache sprachen die Römer?', 'Latein', 'Englisch', 'Griechisch', 'Auch Italienisch, Spanisch und Französisch stammen vom Latein ab.'],
    ['Welches Wort kommt von „fenestra“?', 'Fenster', 'Ferien', 'Feuer', 'Die Germanen lernten Glasfenster durch die Römer kennen.'],
  ]),
  T('zellen', '🔬', 'Winzige Bausteine: Zellen', 'technik', 5, 5, [
    '🔬 Alle Lebewesen bestehen aus Zellen. Die meisten sind so klein, dass man sie nur mit dem Mikroskop sieht.',
    '🧍 Dein Körper besteht aus vielen Billionen Zellen. Manche Lebewesen, wie das Pantoffeltierchen, haben nur eine einzige.',
    '🧬 Tier- und Pflanzenzellen haben eine Zellmembran, Zellplasma und einen Zellkern. Der Zellkern steuert die Zelle.',
    '🌿 Pflanzenzellen haben zusätzlich eine feste Zellwand, eine große Vakuole und oft Chloroplasten. In den Chloroplasten findet die Fotosynthese statt.',
    '👁️ Beim Mikroskop schaust du durch das Okular. Unten sitzt das Objektiv. Multipliziere beide Zahlen, dann kennst du die Vergrößerung: 10 mal 40 ergibt 400-fach.',
  ], [
    ['Woraus bestehen alle Lebewesen?', 'Aus Zellen', 'Aus Knochen', 'Aus Blättern', 'Manche bestehen aus nur einer einzigen Zelle.'],
    ['Was steuert die Zelle?', 'Der Zellkern', 'Die Zellwand', 'Die Vakuole', 'Im Zellkern liegt die Erbinformation.'],
    ['Was haben nur Pflanzenzellen?', 'Eine Zellwand', 'Einen Zellkern', 'Eine Zellmembran', 'Verglichen mit Tierzellen: Zellwand, große Vakuole und Chloroplasten.'],
    ['Okular 10-fach, Objektiv 40-fach: Wie stark ist die Vergrößerung?', '400-fach', '50-fach', '30-fach', '10 mal 40 ergibt 400.'],
    ['Wo findet die Fotosynthese statt?', 'In den Chloroplasten', 'Im Zellkern', 'In der Zellmembran', 'Dort sitzt der grüne Farbstoff Chlorophyll.'],
  ]),
  T('klimazonen', '🌡️', 'Die Klimazonen der Erde', 'wetter', 5, 5, [
    '🌡️ Wetter ist das, was heute draußen passiert. Klima ist das durchschnittliche Wetter über viele Jahre, meist 30.',
    '☀️ Die Sonne strahlt am Äquator fast senkrecht auf die Erde. Dort ist es heiß. An den Polen kommen die Strahlen flach an. Dort ist es kalt.',
    '🌴 So entstehen Klimazonen: die Tropen am Äquator, dann die Subtropen, die gemäßigte Zone und die Polargebiete.',
    '🍂 Deutschland liegt in der gemäßigten Zone. Hier gibt es vier Jahreszeiten. Sie entstehen, weil die Erdachse schräg steht.',
    '🏭 Durch Kohle, Öl und Gas gelangt viel Kohlenstoffdioxid in die Luft. Dadurch wird es auf der Erde wärmer. Weniger Energie zu verbrauchen hilft dem Klima.',
  ], [
    ['Was ist Klima?', 'Durchschnittliches Wetter über viele Jahre', 'Das Wetter von morgen', 'Ein starker Sturm', 'Meist betrachtet man 30 Jahre.'],
    ['In welcher Zone liegt Deutschland?', 'In der gemäßigten Zone', 'In den Tropen', 'Im Polargebiet', 'Hier gibt es vier Jahreszeiten.'],
    ['Warum ist es am Äquator heiß?', 'Die Sonne strahlt fast senkrecht', 'Dort gibt es viele Vulkane', 'Er liegt viel näher an der Sonne', 'Senkrechte Strahlen erwärmen den Boden stärker.'],
    ['Warum gibt es Jahreszeiten?', 'Weil die Erdachse schräg steht', 'Weil der Mond sich dreht', 'Weil Wolken wandern', 'Mal ist die Nordhalbkugel, mal die Südhalbkugel stärker zur Sonne geneigt.'],
    ['Welches Gas erwärmt die Erde zusätzlich?', 'Kohlenstoffdioxid', 'Sauerstoff', 'Stickstoff', 'Es entsteht beim Verbrennen von Kohle, Öl und Gas.'],
  ]),

  // ---------- Allgemeines Wissen für Größere ----------
  T('planeten', '🪐', 'Unser Sonnensystem', 'erde', 3, 5, [
    '☀️ In der Mitte unseres Sonnensystems steht die Sonne. In sie würde die Erde mehr als eine Million Mal hineinpassen.',
    '🪐 Acht Planeten kreisen um die Sonne: Merkur, Venus, Erde, Mars, Jupiter, Saturn, Uranus und Neptun.',
    '🧠 So merkst du sie dir: Mein Vater erklärt mir jeden Sonntag unseren Nachthimmel. Die Anfangsbuchstaben zeigen die Reihenfolge.',
    '🟠 Jupiter ist der größte Planet. Merkur ist der kleinste. Der Mars heißt Roter Planet, weil in seinem Boden Rost steckt.',
    '🌍 Die Erde braucht ein Jahr für eine Runde um die Sonne. Dabei dreht sie sich um sich selbst, einmal in 24 Stunden. So entstehen Tag und Nacht.',
  ], [
    ['Wie viele Planeten kreisen um unsere Sonne?', 'Acht', 'Fünf', 'Zwölf', 'Pluto zählt seit 2006 als Zwergplanet.'],
    ['Welcher Planet ist der größte?', 'Jupiter', 'Erde', 'Mars', 'Alle anderen Planeten zusammen wiegen weniger als Jupiter.'],
    ['Warum ist der Mars rot?', 'In seinem Boden steckt Rost', 'Er brennt', 'Dort wachsen rote Blumen', 'Rost besteht aus Eisen und Sauerstoff.'],
    ['Wodurch entstehen Tag und Nacht?', 'Die Erde dreht sich um sich selbst', 'Die Sonne geht aus', 'Der Mond verdeckt die Sonne', 'Eine Drehung dauert 24 Stunden.'],
    ['Welcher Planet ist der Sonne am nächsten?', 'Merkur', 'Neptun', 'Saturn', 'Merkur ist auch der kleinste Planet.'],
  ]),
  T('vulkane', '🌋', 'Vulkane', 'staunen', 3, 5, [
    '🌋 Tief unter der Erde ist es so heiß, dass Gestein schmilzt. Dieses flüssige Gestein heißt Magma.',
    '🔥 Bei einem Ausbruch steigt Magma nach oben. Sobald es herauskommt, heißt es Lava. Sie kann über 1000 Grad heiß sein.',
    '🧩 Die Erdkruste besteht aus riesigen Platten, die sich langsam bewegen. Viele Vulkane liegen dort, wo Platten aneinanderstoßen.',
    '🏛️ Im Jahr 79 brach in Italien der Vesuv aus. Die Stadt Pompeji wurde unter Asche begraben. Heute kann man sie besichtigen.',
    '🌱 Vulkane zerstören nicht nur. Aus ihrer Asche wird sehr fruchtbarer Boden. Auch ganze Inseln wie Hawaii sind durch Vulkane entstanden.',
  ], [
    ['Wie heißt flüssiges Gestein im Inneren der Erde?', 'Magma', 'Lava', 'Asche', 'Erst an der Oberfläche heißt es Lava.'],
    ['Wie heiß kann Lava sein?', 'Über 1000 Grad', 'Etwa 100 Grad', 'Etwa 30 Grad', 'Wasser kocht schon bei 100 Grad.'],
    ['Welche Stadt begrub der Vesuv?', 'Pompeji', 'Paris', 'Rom', 'Das geschah im Jahr 79 nach Christus.'],
    ['Wo liegen viele Vulkane?', 'An den Rändern der Erdplatten', 'Nur am Nordpol', 'Nur in Wüsten', 'Rund um den Pazifik liegt der Feuerring.'],
    ['Was ist gut an Vulkanasche?', 'Sie macht den Boden fruchtbar', 'Man kann sie essen', 'Sie kühlt die Lava', 'Darum wohnen viele Menschen trotz der Gefahr dort.'],
  ]),
  T('dino2', '🦖', 'Dinosaurier für Profis', 'staunen', 3, 5, [
    '⏳ Dinosaurier beherrschten die Erde mehr als 160 Millionen Jahre lang. Diese Zeit teilt man in Trias, Jura und Kreide ein.',
    '🦴 Wir kennen sie durch Fossilien. Das sind versteinerte Reste wie Knochen, Zähne, Eier und Fußspuren. Forschende auf diesem Gebiet heißen Paläontologen.',
    '🛡️ Triceratops hatte drei Hörner und einen großen Nackenschild. Stegosaurus trug Platten auf dem Rücken und Stacheln am Schwanz.',
    '☄️ Vor etwa 66 Millionen Jahren schlug ein riesiger Asteroid ein. Staub verdunkelte die Sonne. Die meisten Dinosaurier starben aus.',
    '🐦 Eine Gruppe überlebte: die Vögel! Sie stammen von kleinen, gefiederten Raubsauriern ab. Der Spatz im Garten ist also ein Dino-Verwandter.',
  ], [
    ['Wie heißen versteinerte Reste von Lebewesen?', 'Fossilien', 'Kristalle', 'Magnete', 'Auch Fußspuren können Fossilien sein.'],
    ['Welche Tiere stammen von Dinosauriern ab?', '🐦 Vögel', '🐋 Wale', '🐘 Elefanten', 'Viele kleine Raubsaurier hatten schon Federn.'],
    ['Wann starben die meisten Dinosaurier aus?', 'Vor etwa 66 Millionen Jahren', 'Vor etwa 1000 Jahren', 'Vor etwa 5000 Jahren', 'Damals schlug ein riesiger Asteroid ein.'],
    ['Wie viele Hörner hatte Triceratops?', 'Drei', 'Eins', 'Fünf', 'Der Name bedeutet Dreihorngesicht.'],
    ['Wer erforscht Dinosaurier?', 'Paläontologen', 'Astronomen', 'Apotheker', 'Astronomen erforschen die Sterne.'],
  ]),
  T('erfindungen', '💡', 'Erfindungen, die alles veränderten', 'staunen', 3, 5, [
    '🛞 Das Rad wurde vor mehr als 5000 Jahren erfunden. Damit konnte man schwere Lasten viel leichter bewegen.',
    '📖 Um 1450 erfand Johannes Gutenberg in Mainz den Buchdruck mit beweglichen Buchstaben. Bücher wurden dadurch viel billiger.',
    '🚗 1886 meldete Carl Benz sein Auto mit Benzinmotor als Patent an. Seine Frau Bertha machte damit 1888 die erste lange Fahrt, über 100 Kilometer.',
    '✈️ 1903 flogen die Brüder Wright in den USA mit einem Motorflugzeug. Der erste Flug dauerte nur 12 Sekunden.',
    '🌿 Manche Erfindung ist von der Natur abgeschaut: Der Klettverschluss funktioniert wie eine Klette im Hundefell. Das nennt man Bionik.',
  ], [
    ['Was erfand Johannes Gutenberg?', 'Den Buchdruck mit beweglichen Buchstaben', 'Das Fahrrad', 'Das Telefon', 'So konnten viel mehr Menschen Bücher lesen.'],
    ['Wer machte die erste lange Autofahrt?', 'Bertha Benz', 'Brüder Wright', 'Johannes Gutenberg', 'Unterwegs kaufte sie das Benzin in der Apotheke.'],
    ['Wie lange dauerte der erste Flug der Brüder Wright?', '12 Sekunden', '12 Stunden', '12 Tage', 'Nur 66 Jahre später waren Menschen auf dem Mond.'],
    ['Wovon ist der Klettverschluss abgeschaut?', 'Von der Klette', 'Vom Igel', 'Von der Spinne', 'Kletten haben winzige Häkchen.'],
    ['Wie heißt das Lernen von der Natur?', 'Bionik', 'Physik', 'Musik', 'Das Wort setzt sich aus Biologie und Technik zusammen.'],
  ]),
  T('ozean', '🐙', 'Geheimnisse der Tiefsee', 'staunen', 3, 5, [
    '🌊 Ab etwa 200 Metern Tiefe beginnt die Tiefsee. Weiter unten, ab ungefähr 1000 Metern, ist es völlig dunkel und eiskalt.',
    '🕳️ Die tiefste Stelle liegt im Marianengraben im Pazifik. Sie ist rund 11 Kilometer tief. Der Mount Everest würde darin verschwinden.',
    '🎣 Der Anglerfisch hat eine leuchtende Angel am Kopf. Damit lockt er Beute an. Licht von Lebewesen heißt Biolumineszenz.',
    '🐙 Ein Krake hat acht Arme, drei Herzen und blaues Blut. Er ist sehr schlau und kann sogar Gläser öffnen.',
    '🥤 Viel Plastikmüll landet im Meer und schadet den Tieren. Weniger Plastik zu benutzen hilft ihnen.',
  ], [
    ['Wie viele Herzen hat ein Krake?', 'Drei', 'Eins', 'Acht', 'Acht ist die Zahl seiner Arme.'],
    ['Wie lockt der Anglerfisch seine Beute an?', 'Mit Licht', 'Mit Musik', 'Mit Futter', 'Leuchtende Bakterien wohnen in seiner Angel.'],
    ['Wie tief ist die tiefste Stelle des Meeres?', 'Rund 11 Kilometer', 'Rund 100 Meter', 'Rund 1 Kilometer', 'Sie liegt im Marianengraben.'],
    ['Wie ist es in der Tiefsee?', 'Dunkel und kalt', 'Hell und warm', 'Trocken und heiß', 'Sonnenlicht kommt dort nicht hin.'],
    ['Was schadet den Meerestieren?', 'Plastikmüll', 'Salz im Wasser', 'Wellen', 'Manche Tiere verwechseln Plastik mit Futter.'],
  ]),
  T('ki', '🤖', 'Computer, Roboter und KI', 'technik', 3, 5, [
    '💻 Ein Computer rechnet mit nur zwei Zeichen: 0 und 1. Daraus werden Buchstaben, Bilder, Musik und Spiele.',
    '📝 Ein Programm ist eine genaue Anleitung für den Computer. Er macht Schritt für Schritt, was darin steht. So eine Anleitung nennt man Algorithmus.',
    '🤖 Ein Roboter ist eine Maschine, die sich nach einem Programm bewegt. Sensoren sind seine Sinne, Motoren seine Muskeln.',
    '🧠 Künstliche Intelligenz, kurz KI, lernt aus vielen Beispielen. Sie kann Bilder erkennen, übersetzen und Texte schreiben.',
    '🤔 KI fühlt nichts und macht Fehler, auch wenn sie sehr sicher klingt. Darum prüfen Menschen, was sie sagt. Selbst denken bleibt wichtig!',
  ], [
    ['Mit welchen Zeichen rechnet ein Computer?', '0 und 1', 'A bis Z', '1 bis 10', 'Man nennt das Binärsystem.'],
    ['Was ist ein Algorithmus?', 'Eine Schritt-für-Schritt-Anleitung', 'Ein kaputter Computer', 'Ein Roboterarm', 'Auch ein Kochrezept ist so ähnlich.'],
    ['Woraus lernt KI?', 'Aus vielen Beispielen', 'Aus Träumen', 'Aus Batterien', 'Je besser die Beispiele, desto besser das Ergebnis.'],
    ['Hat KI immer recht?', 'Nein, sie macht Fehler', 'Ja, immer', '', 'Prüfe wichtige Antworten immer nach.'],
    ['Was sind die „Sinne“ eines Roboters?', 'Sensoren', 'Motoren', 'Schrauben', 'Damit erkennt er zum Beispiel Hindernisse.'],
  ]),
];

// Gibt es eine Profi-Fassung, ist das Grundthema nur noch für die Klassen davor gedacht.
// (Zellen und Klimazonen sind auch als Grundthema Stoff ab Klasse 4.)
const withPro = new Set(PRO_TOPICS.map((t) => t.base));
const limit = (t) => (!withPro.has(t.id) ? t : t.from === 5 ? { ...t, from: 4, to: 4 } : { ...t, from: Math.min(t.from, 3), to: 3 });
export const TOPICS = [...BASE.map(limit), ...PRO_TOPICS];

export const FIGURES = [
  ['🐣', 'Küki'], ['🐿️', 'Nussi'], ['🦊', 'Fuchsi'], ['🐢', 'Schildi'], ['🐧', 'Pingo'], ['🐨', 'Kuschel'],
  ['🦉', 'Schlaula'], ['🐬', 'Flipsi'], ['🦁', 'Leo'], ['🐼', 'Bambu'], ['🦄', 'Glitzer'], ['🐙', 'Okto'],
  ['🦖', 'Rexi'], ['🐯', 'Tigo'], ['🦋', 'Flatterli'], ['🐺', 'Wolfram'], ['🦈', 'Haiko'], ['🐘', 'Benno'],
  ['🦜', 'Plappi'], ['🐆', 'Blitz'], ['🤖', 'Robo'], ['👽', 'Zorp'], ['🐉', 'Funki'], ['🦚', 'Prachtus'],
];

// Bilder, die jedes Kind sofort wählen kann. Die Sammelfiguren oben stehen hier absichtlich nicht.
export const AVATARS = [
  ['Tiere', ['🐶', '🐱', '🐰', '🐻', '🐸', '🐵', '🐹', '🐮', '🐷', '🐞', '🐴', '🐭', '🦒', '🦓', '🐝', '🐌', '🦀', '🐳', '🦔', '🦘', '🐊', '🦩']],
  ['Fantasie', ['🧚', '🧜‍♀️', '🧙', '🦸', '🦸‍♀️', '🥷', '🧛', '👸', '🤴', '👻', '👾', '🎃']],
  ['Berufe', ['👩‍🚀', '👨‍🚀', '👩‍🚒', '👨‍🚒', '👩‍🔬', '👨‍🔬', '👩‍🎨', '👨‍🍳', '🕵️', '👷']],
  ['Sport und Spaß', ['⚽', '🏀', '🏓', '🛹', '🚲', '🎸', '🥁', '🎨', '🎮', '🧩', '🎪', '🩰']],
  ['Unterwegs', ['🚀', '🛸', '🏎️', '🚒', '🚜', '🚂', '🚁', '⛵']],
  ['Bunt gemischt', ['🌈', '⭐', '⚡', '🔥', '❄️', '🌻', '🍀', '🍓', '🍕', '🍦', '🍩', '💎']],
];
export const START_AVATARS = AVATARS.flatMap(([, list]) => list);

export const DEFAULT_REWARDS = [
  { emoji: '🍦', title: 'Ein Eis essen gehen', cost: 200 },
  { emoji: '🎬', title: 'Film aussuchen', cost: 300 },
  { emoji: '🎲', title: 'Spieleabend mit Papa', cost: 400 },
];
