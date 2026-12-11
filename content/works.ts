// The 19 works, taken from the accepted prototype (live version 1795378873-3709, 23 Nov 2026).
// This file is the content source until the Sanity admin panel is connected; lib/content.ts
// is the only place that reads it, so switching to Sanity changes nothing else.

export type Medium = 'oil-canvas' | 'acrylic-canvas' | 'oil-plywood' | 'oil-paper' | 'oil-acrylic-canvas';

export interface SceneSpot {
  /** photo name without extension, e.g. "scene_01" (phones use "scene_01_m") */
  image: string;
  /** painting position in the photo as fractions [left, top, width, height] */
  box: [number, number, number, number];
  /** focal point used when the photo fills the screen */
  fx: number;
  fy: number;
}

export interface Work {
  /** OBRAZ number, also the image file number (w01 ... w19) */
  n: number;
  slug: string;
  title: { en: string; cs: string; de: string; it: string };
  medium: Medium;
  /** height x width in cm, or diameter for round works */
  size: { h: number; w: number } | { d: number };
  framed?: { h: number; w: number; frame: 'solid-oak' };
  /** width / height of the scan */
  aspect: number;
  note?: { en: string; cs: string; de: string; it: string };
  description?: { en: string[]; cs: string[]; de: string[]; it: string[] };
  scene?: SceneSpot;
  availability: 'available' | 'reserved' | 'sold' | 'private-collection';
}

const spot = (image: string, box: SceneSpot['box'], fx: number, fy: number): SceneSpot => ({ image, box, fx, fy });

export const WORKS: Work[] = [
  { n: 1, slug: 'immortality', title: { en: 'Immortality', cs: 'Nesmrtelnost', de: 'Unsterblichkeit', it: 'Immortalità' }, medium: 'oil-canvas', size: { h: 188, w: 80 }, aspect: 0.4208,
    scene: spot('scene_01', [0.3506, 0.3692, 0.2878, 0.4517], 0.4945, 0.595), availability: 'available' },
  { n: 2, slug: 'wedding', title: { en: 'Wedding', cs: 'Svatba', de: 'Hochzeit', it: 'Nozze' }, medium: 'acrylic-canvas', size: { h: 40, w: 30 }, aspect: 0.7515,
    note: { en: 'Part of a series of four paintings.', cs: 'Součást série čtyř obrazů.', de: 'Teil einer Serie von vier Gemälden.', it: 'Parte di una serie di quattro dipinti.' },
    scene: spot('scene_02', [0.4576, 0.5014, 0.0948, 0.1851], 0.505, 0.594), availability: 'available' },
  { n: 3, slug: 'van-gogh', title: { en: 'Van Gogh', cs: 'Van Gogh', de: 'Van Gogh', it: 'Van Gogh' }, medium: 'oil-canvas', size: { h: 40, w: 30 }, aspect: 0.7488,
    scene: spot('scene_03', [0.851, 0.29, 0.145, 0.129], 0.9235, 0.3545), availability: 'available' },
  { n: 4, slug: 'putin', title: { en: 'Putin', cs: 'Putin', de: 'Putin', it: 'Putin' }, medium: 'oil-canvas', size: { h: 30, w: 25 }, aspect: 0.8529,
    scene: spot('scene_04', [0.6219, 0.7537, 0.1046, 0.1779], 0.6742, 0.8426), availability: 'available' },
  { n: 5, slug: 'orgasm', title: { en: 'Orgasm', cs: 'Orgasmus', de: 'Orgasmus', it: 'Orgasmo' }, medium: 'oil-canvas', size: { h: 40, w: 30 }, aspect: 0.8338,
    scene: spot('scene_05', [0.378, 0.6459, 0.2923, 0.2321], 0.5242, 0.762), availability: 'available' },
  { n: 6, slug: 'christ', title: { en: 'Christ', cs: 'Kristus', de: 'Christus', it: 'Cristo' }, medium: 'oil-canvas', size: { h: 80, w: 188 }, aspect: 2.3697,
    scene: spot('scene_06', [0.3054, 0.5286, 0.3887, 0.287], 0.4997, 0.6721), availability: 'available' },
  { n: 7, slug: 'birth', title: { en: 'Birth', cs: 'Zrození', de: 'Geburt', it: 'Nascita' }, medium: 'oil-plywood', size: { h: 40, w: 60 }, aspect: 1.4981,
    scene: spot('scene_07', [0.3295, 0.4967, 0.341, 0.2233], 0.5, 0.6083), availability: 'available' },
  { n: 8, slug: 'father', title: { en: 'Father', cs: 'Otec', de: 'Vater', it: 'Padre' }, medium: 'oil-canvas', size: { h: 100, w: 120 }, aspect: 1.1919,
    scene: spot('scene_08', [0.1368, 0.4649, 0.1162, 0.1728], 0.195, 0.5513), availability: 'available' },
  { n: 9, slug: 'woman-of-my-dreams', title: { en: 'Woman of My Dreams', cs: 'Žena mých snů', de: 'Die Frau meiner Träume', it: 'La donna dei miei sogni' }, medium: 'oil-canvas', size: { h: 130, w: 100 }, aspect: 0.772,
    scene: spot('scene_09', [0.757, 0.452, 0.046, 0.1562], 0.78, 0.5301), availability: 'available' },
  { n: 10, slug: 'tantra', title: { en: 'Tantra', cs: 'Tantra', de: 'Tantra', it: 'Tantra' }, medium: 'oil-canvas', size: { d: 72 }, aspect: 1,
    scene: spot('scene_10', [0.32, 0.4449, 0.2154, 0.3385], 0.4276, 0.6142), availability: 'available' },
  { n: 11, slug: 'friendship', title: { en: 'Friendship', cs: 'Přátelství', de: 'Freundschaft', it: 'Amicizia' }, medium: 'acrylic-canvas', size: { h: 140, w: 70 }, aspect: 0.5,
    scene: spot('scene_11', [0.3957, 0.5879, 0.2124, 0.2824], 0.5019, 0.7291), availability: 'available' },
  { n: 12, slug: 'ancestors', title: { en: 'Ancestors', cs: 'Předkové', de: 'Ahnen', it: 'Antenati' }, medium: 'oil-canvas', size: { h: 120, w: 100 }, aspect: 0.8393,
    scene: spot('scene_12', [0.4244, 0.5746, 0.2737, 0.2167], 0.5613, 0.6829), availability: 'available' },
  { n: 13, slug: 'self-portrait', title: { en: 'Self-Portrait', cs: 'Autoportrét', de: 'Selbstporträt', it: 'Autoritratto' }, medium: 'acrylic-canvas', size: { h: 80, w: 80 }, aspect: 1.004,
    scene: spot('scene_13', [0.429, 0.2422, 0.1732, 0.2578], 0.5156, 0.3711), availability: 'available' },
  { n: 14, slug: 'money', title: { en: 'Money', cs: 'Peníze', de: 'Geld', it: 'Soldi' }, medium: 'oil-acrylic-canvas', size: { h: 70, w: 70 }, aspect: 1.004,
    scene: spot('scene_14', [0.352, 0.3653, 0.2963, 0.2956], 0.5001, 0.5131), availability: 'available' },
  { n: 15, slug: 'the-present-moment', title: { en: 'The Present Moment', cs: 'Přítomný okamžik', de: 'Der gegenwärtige Augenblick', it: 'Il momento presente' }, medium: 'oil-paper', size: { h: 30, w: 40 },
    framed: { h: 37, w: 47, frame: 'solid-oak' }, aspect: 1.2866,
    scene: spot('scene_15', [0.4556, 0.6081, 0.1295, 0.1505], 0.5204, 0.6833), availability: 'available' },
  { n: 16, slug: 'i-bumblebee', title: { en: 'I, Bumblebee', cs: 'Já, čmelák', de: 'Ich, die Hummel', it: 'Io, bombo' }, medium: 'oil-paper', size: { h: 30, w: 40 },
    framed: { h: 37, w: 47, frame: 'solid-oak' }, aspect: 1.2821,
    scene: spot('scene_16', [0.6208, 0.1419, 0.1732, 0.2031], 0.7074, 0.2434), availability: 'available' },
  { n: 17, slug: 'passion', title: { en: 'Passion', cs: 'Vášeň', de: 'Leidenschaft', it: 'Passione' }, medium: 'oil-paper', size: { h: 30, w: 40 },
    framed: { h: 37, w: 47, frame: 'solid-oak' }, aspect: 1.2825,
    scene: spot('scene_17', [0.6196, 0.3962, 0.1774, 0.2069], 0.7083, 0.4996), availability: 'available' },
  { n: 18, slug: 'wolfgang-amadeus-mozart', title: { en: 'Wolfgang Amadeus Mozart', cs: 'Wolfgang Amadeus Mozart', de: 'Wolfgang Amadeus Mozart', it: 'Wolfgang Amadeus Mozart' }, medium: 'oil-paper', size: { h: 30, w: 40 },
    framed: { h: 37, w: 47, frame: 'solid-oak' }, aspect: 1.2784,
    scene: spot('scene_18', [0.3696, 0.5181, 0.2604, 0.3057], 0.4998, 0.671), availability: 'available' },
  { n: 19, slug: 'trust', title: { en: 'Trust', cs: 'Důvěra', de: 'Vertrauen', it: 'Fiducia' }, medium: 'oil-paper', size: { h: 30, w: 40 },
    framed: { h: 37, w: 47, frame: 'solid-oak' }, aspect: 1.2715,
    scene: spot('scene_19', [0.5701, 0.4282, 0.1574, 0.1855], 0.6488, 0.5209), availability: 'available' },
];

/**
 * Painting texts. English: Nini's Google Doc "List of Paintings with the TEXT" (26 Nov 2026),
 * dashes replaced by commas or colons. Czech: translation, 26 Nov 2026, to be checked by Nini.
 * 8 Dec 2026: texts added for 11, 12 and 14; 13 renamed from Bumblebee to Self-Portrait with a new text.
 * 11 Dec 2026: Italian added (from Czech, edited by a native speaker).
 * 11 Dec 2026: German added (from Czech, checked by a native-speaker editor).
 * 9 Dec 2026: all texts replaced by Nini's final edited files (ota_texts_EN_edited / ota_texts_CZ_edited); 12 renamed Ancestors / Předkové.
 */
const DESCRIPTIONS: Record<number, { en: string[]; cs: string[]; de: string[]; it: string[] }> = {
  1: {
    en: [
      "Immortality carries within itself the idea that everything is possible, a profound and deeply human subject, one that is rarely spoken about.",
      "The time has come for each of us to think more deeply about the state of immortality, to feel it within ourselves and explore what it might mean.",
      "The painting is an inspiration, reminding us that it can be done.",
    ],
    cs: [
      "Nesmrtelnost v sobě nese myšlenku, že je možné všechno. Je to hluboké a veskrze lidské téma, o kterém se mluví jen zřídka.",
      "Nastal čas, aby se každý z nás hlouběji zamyslel nad stavem nesmrtelnosti, pocítil ho v sobě a zkoumal, co by mohl znamenat.",
      "Obraz je inspirací a připomínkou toho, že je to možné.",
    ],
    de: [
      "Die Unsterblichkeit trägt den Gedanken in sich, dass alles möglich ist. Es ist ein tiefes und durch und durch menschliches Thema, über das nur selten gesprochen wird.",
      "Es ist an der Zeit, dass jeder von uns tiefer über den Zustand der Unsterblichkeit nachdenkt, ihn in sich spürt und erforscht, was er bedeuten könnte.",
      "Das Bild ist eine Inspiration und eine Erinnerung daran, dass es möglich ist.",
    ],
    it: [
      "L'immortalità porta in sé l'idea che tutto è possibile. È un tema profondo e umano fino in fondo, di cui si parla solo di rado.",
      "È giunto il momento che ciascuno di noi rifletta più a fondo sullo stato di immortalità, lo senta dentro di sé ed esplori che cosa potrebbe significare.",
      "Il dipinto è un'ispirazione e un promemoria del fatto che è possibile.",
    ],
  },
  2: {
    en: [
      "A search for oneself through the harmony of feminine love, through immersion in the surrounding world and nature.",
      "It is truly an earthly paradise.",
    ],
    cs: [
      "Hledání sebe sama skrze harmonii ženské lásky, skrze ponoření do okolního světa a přírody.",
      "Je to skutečný ráj na zemi.",
    ],
    de: [
      "Die Suche nach sich selbst durch die Harmonie weiblicher Liebe und das Eintauchen in die Welt um uns herum und in die Natur.",
      "Es ist ein wahres Paradies auf Erden.",
    ],
    it: [
      "La ricerca di sé attraverso l'armonia dell'amore femminile, attraverso l'immersione nel mondo circostante e nella natura.",
      "È un vero paradiso in terra.",
    ],
  },
  3: {
    en: [
      "An extraordinary man, overflowing with self-love, impulsive, fleeing from everything that restricted him. Through his painting, he expressed his very essence, believing that one day it would bring him fame.",
      "“Make generous decisions for the greater good. Leave nothing to chance. That is what I excelled at.”",
      "A message from Vincent van Gogh",
    ],
    cs: [
      "Výjimečný muž, přetékající láskou k sobě samému, impulzivní, prchající přede vším, co ho omezovalo. Svou malbou vyjádřil samu svou podstatu a věřil, že mu jednoho dne přinese slávu.",
      "„Dělejte velkorysá rozhodnutí ve prospěch vyššího dobra. Nic neponechávejte náhodě. Právě v tom jsem vynikal.“",
      "Vzkaz od Vincenta van Gogha",
    ],
    de: [
      "Ein außergewöhnlicher Mann, übervoll von Selbstliebe, impulsiv, auf der Flucht vor allem, was ihn einschränkte. Mit seiner Malerei brachte er sein eigentliches Wesen zum Ausdruck und glaubte, dass sie ihm eines Tages Ruhm bringen würde.",
      "„Treffen Sie großzügige Entscheidungen zugunsten des höheren Wohls. Überlassen Sie nichts dem Zufall. Genau darin war ich hervorragend.“",
      "Eine Botschaft von Vincent van Gogh",
    ],
    it: [
      "Un uomo eccezionale, traboccante di amore per se stesso, impulsivo, in fuga da tutto ciò che lo limitava. Con la sua pittura esprime la sua stessa essenza e credeva che un giorno gli avrebbe portato la gloria.",
      "«Prendete decisioni generose a favore del bene superiore. Non lasciate nulla al caso. Proprio in questo eccellevo.»",
      "Messaggio di Vincent van Gogh",
    ],
  },
  4: {
    en: [
      "From the dark green of the jungle, two eyes appear, creating a connection through seeing.",
      "The sun. The earth. A man kneeling on the ground.",
      "The sunlight passes through him and connects with the earth. A beautiful feeling in the body. It simply happened.",
      "A woman's breasts, a flow of energy, the sun, the body, the earth: all connected as one energy of the world.",
      "It happened.",
    ],
    cs: [
      "Z temné zeleně džungle se vynořují dvě oči a vytvářejí spojení skrze pohled.",
      "Slunce. Země. Muž klečící na zemi.",
      "Sluneční světlo jím prochází a spojuje se se zemí. Krásný pocit v těle. Prostě se to stalo.",
      "Ženská ňadra, proud energie, slunce, tělo, Země: vše propojené v jednu energii světa.",
      "Stalo se to.",
    ],
    de: [
      "Aus dem dunklen Grün des Dschungels tauchen zwei Augen auf und schaffen eine Verbindung durch den Blick.",
      "Die Sonne. Die Erde. Ein Mann, der auf dem Boden kniet.",
      "Das Sonnenlicht geht durch ihn hindurch und verbindet sich mit der Erde. Ein schönes Gefühl im Körper. Es ist einfach geschehen.",
      "Weibliche Brüste, ein Energiestrom, die Sonne, der Körper, die Erde: alles verbunden zu einer einzigen Energie der Welt.",
      "Es ist geschehen.",
    ],
    it: [
      "Dal verde scuro della giungla emergono due occhi e creano un legame attraverso lo sguardo.",
      "Il sole. La terra. Un uomo inginocchiato a terra.",
      "La luce del sole lo attraversa e si unisce alla terra. Una bella sensazione nel corpo. È semplicemente accaduto.",
      "Seni di donna, un flusso di energia, il sole, il corpo, la Terra: tutto unito in un'unica energia del mondo.",
      "È accaduto.",
    ],
  },
  5: {
    en: [
      "It shines. It is a release, rising above everything. It heals all. It is transparent, a healing energy that exists within every body. It is a release beyond the mind. It is a painting of rest.",
    ],
    cs: [
      "Září. Je to uvolnění, povznesení se nade vše. Léčí všechno. Je průzračný, léčivá energie, která existuje v každém těle. Je to uvolnění za hranicemi mysli. Je to obraz klidu.",
    ],
    de: [
      "Er strahlt. Es ist eine Befreiung, ein Sich-Erheben über alles. Er heilt alles. Er ist durchsichtig, eine heilende Energie, die in jedem Körper existiert. Es ist eine Befreiung jenseits der Grenzen des Verstandes. Es ist ein Bild der Ruhe.",
    ],
    it: [
      "Risplende. È una liberazione, un elevarsi al di sopra di tutto. Guarisce ogni cosa. È trasparente, un'energia guaritrice che esiste in ogni corpo. È una liberazione oltre i confini della mente. È un dipinto di quiete.",
    ],
  },
  6: {
    en: [
      "He is here with us, within us, standing out through us, yet we neither see Him nor hear Him.",
      "We must learn to listen, to see, to be aware of the world around us, to preserve our self-respect, and to look beyond what is immediately visible.",
      "The realization that He is within us slowly rises to the surface. It awakens, fills the world with light, and opens our understanding.",
    ],
    cs: [
      "Je tady s námi, v nás, vyčnívá z nás, ale nevidíme Ho ani Ho neslyšíme.",
      "Musíme se naučit slyšet, vidět, vnímat svět kolem sebe, zachovat si sebeúctu a dívat se i za hranice toho, co je na první pohled zřejmé.",
      "Poznání, že je v nás, pomalu vystupuje na povrch. Probouzí se, naplňuje svět světlem a otevírá naše porozumění.",
    ],
    de: [
      "Er ist hier bei uns, in uns, ragt aus uns hervor, und doch sehen wir Ihn nicht und hören Ihn nicht.",
      "Wir müssen lernen zu hören, zu sehen, die Welt um uns herum wahrzunehmen, unsere Selbstachtung zu bewahren und auch über das hinauszublicken, was auf den ersten Blick offensichtlich ist.",
      "Die Erkenntnis, dass Er in uns ist, steigt langsam an die Oberfläche. Sie erwacht, erfüllt die Welt mit Licht und öffnet unser Verständnis.",
    ],
    it: [
      "È qui con noi, in noi, emerge da noi, eppure non Lo vediamo né Lo udiamo.",
      "Dobbiamo imparare a udire, a vedere, a percepire il mondo intorno a noi, a conservare il rispetto di noi stessi e a guardare anche oltre i confini di ciò che è evidente a prima vista.",
      "La consapevolezza che Egli è in noi affiora lentamente in superficie. Si risveglia, riempie il mondo di luce e apre la nostra comprensione.",
    ],
  },
  7: {
    en: [
      "The First Painting. Calm came, and everything began to happen on its own. Since then, I have believed in myself. I am the first to see what emerges from my hands. As I look at the painting, I discover more and more. It takes my breath away to see what has come into being through me. The White Angel: a great challenge.",
    ],
    cs: [
      "První obraz. Nastal klid a všechno se začalo dít samo. Od té doby věřím v sebe. Jsem první, kdo vidí, co vzniká pod mýma rukama. Když se na obraz dívám, objevuji v něm stále víc. Bere mi dech vidět, co skrze mě vzniklo. Bílý anděl: velká výzva.",
    ],
    de: [
      "Das erste Bild. Es kehrte Ruhe ein, und alles begann von selbst zu geschehen. Seitdem glaube ich an mich. Ich bin der Erste, der sieht, was unter meinen Händen entsteht. Wenn ich das Bild betrachte, entdecke ich darin immer mehr. Es raubt mir den Atem zu sehen, was durch mich entstanden ist. Der weiße Engel: eine große Herausforderung.",
    ],
    it: [
      "Il primo dipinto. Venne la quiete e tutto cominciò ad accadere da sé. Da allora credo in me stesso. Sono il primo a vedere ciò che nasce sotto le mie mani. Quando guardo il dipinto, vi scopro sempre di più. Mi toglie il respiro vedere ciò che è nato attraverso di me. L'Angelo bianco: una grande sfida.",
    ],
  },
  8: {
    en: [
      "A perceptive, cheerful, and remarkable man who never ceases to surprise, distinguished by his abilities and talent. Unique, full of joy and determination, with a talent that brings him closer to his goals.",
      "Red, primary colours, and shimmering shades. A large-format painting, unique and captivating.",
      "A father needs recognition, appreciation, and understanding.",
      "Message: Knowing how to find a way, believing in one's own abilities, and recognising that the strength we seek has always been within us.",
    ],
    cs: [
      "Prozíravý, usměvavý a úžasný muž, který dokáže překvapovat, vyniká svými schopnostmi a talentem. Je jedinečný, plný radosti a odhodlání, s talentem, který ho přibližuje k jeho cílům.",
      "Červená, základní barvy a třpytivé odstíny. Velkoformátový obraz, jedinečný a okouzlující.",
      "Otec potřebuje uznání, ocenění a pochopení.",
      "Poselství: Umět si poradit, věřit ve vlastní schopnosti a vědět, že síla, kterou hledáme, je už dávno v nás.",
    ],
    de: [
      "Ein weitsichtiger, lächelnder und wunderbarer Mann, der immer wieder überrascht und sich durch seine Fähigkeiten und sein Talent auszeichnet. Er ist einzigartig, voller Freude und Entschlossenheit, mit einem Talent, das ihn seinen Zielen näherbringt.",
      "Rot, Grundfarben und schimmernde Töne. Ein großformatiges Bild, einzigartig und bezaubernd.",
      "Ein Vater braucht Anerkennung, Wertschätzung und Verständnis.",
      "Botschaft: einen Weg finden zu können, an die eigenen Fähigkeiten glauben und wissen, dass die Kraft, die wir suchen, längst in uns ist.",
    ],
    it: [
      "Un uomo lungimirante, sorridente e straordinario, capace di sorprendere, che eccelle per le sue capacità e il suo talento. È unico, pieno di gioia e di determinazione, con un talento che lo avvicina ai suoi obiettivi.",
      "Il rosso, i colori primari e sfumature scintillanti. Un dipinto di grande formato, unico e incantevole.",
      "Un padre ha bisogno di riconoscimento, di apprezzamento e di comprensione.",
      "Messaggio: sapersela cavare, credere nelle proprie capacità e sapere che la forza che cerchiamo è in noi da tempo.",
    ],
  },
  9: {
    en: [
      "While painting this picture, intuition emerged. It came out from deep within: a drop, a wolf in the sea, and it became destiny. The sea simply knows!",
      "The sea is a mysterious universe, where everything remains unknown, where even a thought can drown, and truth eventually rises to the surface.",
      "The sea is destiny! A destiny that exists in infinity.",
      "It feeds on itself.",
    ],
    cs: [
      "Při malování tohoto obrazu se vynořila intuice. Vyšla z hloubi nitra: kapka, vlk v moři, a stal se z toho osud. Moře to prostě ví!",
      "Moře je tajemný vesmír, kde vše zůstává neznámé, kde se může utopit i myšlenka a pravda nakonec vyplave na povrch.",
      "Moře je osud! Osud, který existuje v nekonečnu.",
      "Živí se sám sebou.",
    ],
    de: [
      "Beim Malen dieses Bildes tauchte die Intuition auf. Sie kam aus dem tiefsten Inneren: ein Tropfen, ein Wolf im Meer, und daraus wurde Schicksal. Das Meer weiß es einfach!",
      "Das Meer ist ein geheimnisvolles Universum, in dem alles unbekannt bleibt, in dem sogar ein Gedanke ertrinken kann und die Wahrheit am Ende an die Oberfläche treibt.",
      "Das Meer ist Schicksal! Ein Schicksal, das in der Unendlichkeit existiert.",
      "Es nährt sich von sich selbst.",
    ],
    it: [
      "Dipingendo questo quadro è emersa l'intuizione. È venuta dal profondo dell'animo: una goccia, un lupo nel mare, e ne è nato un destino. Il mare semplicemente lo sa!",
      "Il mare è un universo misterioso, dove tutto resta sconosciuto, dove può annegare persino un pensiero e la verità alla fine viene a galla.",
      "Il mare è destino! Un destino che esiste nell'infinito.",
      "Si nutre di se stesso.",
    ],
  },
  10: {
    en: [
      "Being aware of the other person and being fully present with them. Through touch, tantra brings people closer together all around the world.",
      "A circular painting drawn from life. Tantra brings a moment together. Surrender yourself to it. Tantra releases inhibitions.",
    ],
    cs: [
      "Vnímat druhého člověka a být s ním plně přítomen. Skrze dotek tantra sbližuje lidi po celém světě.",
      "Kruhový obraz čerpaný ze života. Tantra spojuje okamžik. Odevzdejte se mu. Tantra uvolňuje zábrany.",
    ],
    de: [
      "Den anderen Menschen wahrnehmen und ganz bei ihm präsent sein. Durch Berührung bringt Tantra Menschen auf der ganzen Welt einander näher.",
      "Ein rundes Bild, aus dem Leben geschöpft. Tantra verbindet den Augenblick. Geben Sie sich ihm hin. Tantra löst Hemmungen.",
    ],
    it: [
      "Percepire l'altra persona ed essere pienamente presenti con lei. Attraverso il tocco, il tantra avvicina le persone in tutto il mondo.",
      "Un dipinto circolare tratto dalla vita. Il tantra unisce l'istante. Abbandonatevi ad esso. Il tantra scioglie le inibizioni.",
    ],
  },
  11: {
    en: [
      "A long journey, shadows of the past, perseverance in creating a community through goodness.",
    ],
    cs: [
      "Dlouhá cesta, stíny minulosti, vytrvalost při vytváření společenství skrze dobro.",
    ],
    de: [
      "Ein langer Weg, Schatten der Vergangenheit, Beharrlichkeit beim Schaffen einer Gemeinschaft durch das Gute.",
    ],
    it: [
      "Un lungo cammino, ombre del passato, perseveranza nel creare una comunità attraverso il bene.",
    ],
  },
  12: {
    en: [
      "Servants of the future know everything and leave with nothing. They have not attained enlightenment, and this is their challenge: to return to Earth, knowing that they know everything, and to enjoy life here on Earth.",
    ],
    cs: [
      "Služebníci budoucnosti vědí všechno a odcházejí bez ničeho. Nedosáhli osvícení a to je jejich výzva: vrátit se na Zemi s vědomím, že vědí všechno, a užívat si život tady na Zemi.",
    ],
    de: [
      "Die Diener der Zukunft wissen alles und nehmen nichts mit. Sie haben die Erleuchtung nicht erlangt, und das ist ihre Herausforderung: auf die Erde zurückzukehren, im Bewusstsein, dass sie alles wissen, und das Leben hier auf der Erde zu genießen.",
    ],
    it: [
      "I servitori del futuro sanno tutto e se ne vanno senza nulla. Non hanno raggiunto l'illuminazione e questa è la loro sfida: tornare sulla Terra con la consapevolezza di sapere tutto, e godersi la vita qui sulla Terra.",
    ],
  },
  13: {
    en: [
      "I show everyone what is within me: bliss, goodness, love, enlightenment. Let us enjoy it and appreciate the beauty around us. The magic lies in seeing it!",
    ],
    cs: [
      "Ukazuji všem, co je ve mně: blaženost, dobro, láska, osvícení. Užívejme si to a važme si krásy kolem nás. Kouzlo je v tom ji vidět!",
    ],
    de: [
      "Ich zeige allen, was in mir ist: Glückseligkeit, Güte, Liebe, Erleuchtung. Lasst es uns genießen und die Schönheit um uns herum schätzen. Der Zauber liegt darin, sie zu sehen!",
    ],
    it: [
      "Mostro a tutti ciò che è in me: beatitudine, bontà, amore, illuminazione. Godiamocelo e apprezziamo la bellezza intorno a noi. La magia sta nel vederla!",
    ],
  },
  14: {
    en: [
      "Money: “Pay attention to me, enjoy me. I am extraordinary, and I can work miracles.”",
      "Money does good when it is in good hands. The image shows that money has no superficiality. By looking into the painting, by examining, you will see the path towards it.",
      "The message speaks clearly: you have it!",
    ],
    cs: [
      "Peníze: „Věnujte nám pozornost, užívejte si nás. Jsme výjimečné a dokážeme zázraky.“",
      "Peníze konají dobro, když jsou v dobrých rukou. Obraz ukazuje, že v penězích není žádná povrchnost. Když se do obrazu podíváte a budete ho zkoumat, uvidíte cestu k nim.",
      "Poselství mluví jasně: máte to!",
    ],
    de: [
      "Geld: „Schenken Sie mir Aufmerksamkeit, genießen Sie mich. Ich bin außergewöhnlich und kann Wunder vollbringen.“",
      "Geld tut Gutes, wenn es in guten Händen ist. Das Bild zeigt, dass Geld nichts Oberflächliches an sich hat. Wenn Sie in das Bild hineinschauen und es erforschen, werden Sie den Weg zu ihm sehen.",
      "Die Botschaft spricht deutlich: Sie haben es!",
    ],
    it: [
      "I soldi: «Prestateci attenzione, godeteci. Siamo eccezionali e sappiamo fare miracoli.»",
      "I soldi fanno del bene quando sono in buone mani. Il dipinto mostra che nei soldi non c'è alcuna superficialità. Se guarderete dentro il dipinto e lo esplorerete, vedrete la via che porta a loro.",
      "Il messaggio parla chiaro: ce l'avete!",
    ],
  },
  15: {
    en: [
      "I have an image before my eyes, and I perceive. I look within myself without even being aware of it. I don't look elsewhere. I look, I gaze, and it begins to reveal itself to me. It absorbs me completely, with everything it holds.",
      "I see simplicity in life, modesty.",
    ],
    cs: [
      "Mám před očima obraz a vnímám. Dívám se do sebe, aniž bych si to uvědomoval. Nedívám se jinam. Dívám se, hledím a on se mi začíná odhalovat. Zcela mě pohltí, se vším, co v sobě nese.",
      "Vidím v životě jednoduchost, skromnost.",
    ],
    de: [
      "Ich habe ein Bild vor Augen und nehme wahr. Ich schaue in mich hinein, ohne es mir bewusst zu sein. Ich schaue nicht woanders hin. Ich schaue, ich blicke, und es beginnt sich mir zu offenbaren. Es nimmt mich ganz in sich auf, mit allem, was es in sich trägt.",
      "Ich sehe im Leben Einfachheit, Bescheidenheit.",
    ],
    it: [
      "Ho un'immagine davanti agli occhi e percepisco. Guardo dentro di me senza rendermene conto. Non guardo altrove. Guardo, contemplo ed essa comincia a rivelarsi a me. Mi assorbe completamente, con tutto ciò che porta in sé.",
      "Vedo nella vita semplicità, modestia.",
    ],
  },
  16: {
    en: [
      "I was playing with colour and music, and slowly a dark figure appeared. For me, it became a kind of farewell, leaving behind an old life, childhood, people, relationships and everything that belonged to the past.",
      "Then the image changed. I saw myself rising, with white wings. I started to cry. It was simply a feeling of beauty and freedom.",
    ],
    cs: [
      "Hrál jsem si s barvou a hudbou a pomalu se objevila tmavá postava. Stala se pro mě jakýmsi rozloučením, opuštěním starého života, dětství, lidí, vztahů a všeho, co patřilo minulosti.",
      "Pak se obraz proměnil. Viděl jsem se, jak stoupám vzhůru s bílými křídly. Začal jsem plakat. Byl to prostě pocit krásy a svobody.",
    ],
    de: [
      "Ich spielte mit Farbe und Musik, und langsam erschien eine dunkle Gestalt. Sie wurde für mich zu einer Art Abschied, zum Verlassen des alten Lebens, der Kindheit, der Menschen, der Beziehungen und all dessen, was der Vergangenheit angehörte.",
      "Dann verwandelte sich das Bild. Ich sah mich mit weißen Flügeln emporsteigen. Ich begann zu weinen. Es war einfach ein Gefühl von Schönheit und Freiheit.",
    ],
    it: [
      "Giocavo con il colore e la musica e lentamente è apparsa una figura scura. È diventata per me una sorta di commiato, l'abbandono della vecchia vita, dell'infanzia, delle persone, delle relazioni e di tutto ciò che apparteneva al passato.",
      "Poi il dipinto si è trasformato. Mi sono visto salire verso l'alto con ali bianche. Ho cominciato a piangere. Era semplicemente una sensazione di bellezza e di libertà.",
    ],
  },
  17: {
    en: [
      "Passion, an inner strength, an invitation to live. It perceives you and makes you whole. Passion has the power to dissolve negativity. It brings health and reconciliation. Living with passion means being deeply in tune with yourself above all else!",
      "Shining, passion is a state of goodwill that nourishes the body.",
    ],
    cs: [
      "Vášeň, vnitřní síla, pozvání k životu. Vnímá vás a činí vás celistvými. Vášeň má moc rozpustit negativitu. Přináší zdraví a smíření. Žít vášní znamená vnímat sebe sama nade vše!",
      "Září, vášeň je stav dobré vůle a vyživuje tělo.",
    ],
    de: [
      "Leidenschaft, eine innere Kraft, eine Einladung zum Leben. Sie nimmt Sie wahr und macht Sie ganz. Leidenschaft hat die Macht, Negativität aufzulösen. Sie bringt Gesundheit und Versöhnung. Aus Leidenschaft zu leben bedeutet vor allem, ganz im Einklang mit sich selbst zu sein.",
      "Sie strahlt, Leidenschaft ist ein Zustand des guten Willens und nährt den Körper.",
    ],
    it: [
      "La passione, una forza interiore, un invito alla vita. Vi percepisce e vi rende integri. La passione ha il potere di dissolvere la negatività. Porta salute e riconciliazione. Vivere di passione significa percepire se stessi sopra ogni cosa!",
      "Risplende, la passione è uno stato di buona volontà e nutre il corpo.",
    ],
  },
  18: {
    en: [
      "An exceptional man, a catalyst for consciousness. He smiles, rejoices and surrenders to the moment, allowing the music to flow through him.",
      "As he becomes absorbed in the music, the boundaries of the self begin to dissolve. He becomes free, open, and connected to the experience of music itself.",
    ],
    cs: [
      "Výjimečný muž aplikátor vědomí. Usmívá se, raduje se a odevzdává se okamžiku, nechává hudbu proudit skrze sebe.",
      "Jak se do hudby noří, hranice jeho já se začínají rozpouštět. Stává se svobodným, otevřeným a spojeným se samotným prožitkem hudby.",
    ],
    de: [
      "Ein außergewöhnlicher Mann, ein Applikator des Bewusstseins. Er lächelt, freut sich und gibt sich dem Augenblick hin, lässt die Musik durch sich hindurchfließen.",
      "Während er in die Musik eintaucht, beginnen sich die Grenzen seines Ichs aufzulösen. Er wird frei, offen und verbunden mit dem Erleben der Musik selbst.",
    ],
    it: [
      "Un uomo eccezionale, applicatore di coscienza. Sorride, gioisce e si abbandona all'istante, lascia che la musica fluisca attraverso di sé.",
      "Man mano che si immerge nella musica, i confini del suo io cominciano a dissolversi. Diventa libero, aperto e unito all'esperienza stessa della musica.",
    ],
  },
  19: {
    en: [
      "A dead end, an illusion, a sign of nothing good. It binds the heart, holds you back and makes things up.",
      "Free yourself from it. Gain your freedom, enjoy life, and don't torment yourself with foolishness.",
      "The painting says the exact opposite: don't trust blindly, don't look elsewhere. Look into me and enjoy yourself.",
      "The painting cries out: let go of everything. Don't trust what enslaves you.",
      "It invites you to escape, to run from superstition. Beauty awaits you, beauty!",
      "Enjoy being yourself, on your own. In doing so, you will gain depth and freedom, and give that freedom to others.",
    ],
    cs: [
      "Slepá ulička, iluze, znamení ničeho dobrého. Svazuje srdce, drží vás zpátky a vymýšlí si.",
      "Osvoboďte se od ní. Získejte svobodu, užívejte si život a netrapte se hloupostmi.",
      "Obraz říká pravý opak: nedůvěřujte slepě, nedívejte se jinam. Podívejte se do mě a užívejte si.",
      "Obraz volá: pusťte všechno. Nedůvěřujte tomu, co vás zotročuje.",
      "Zve vás k útěku, k útěku před pověrami. Čeká na vás krása, krása!",
      "Užívejte si, že jste sami sebou, sami za sebe. Tím získáte hloubku a svobodu a tu svobodu dáte i druhým.",
    ],
    de: [
      "Eine Sackgasse, eine Illusion, ein Zeichen, das nichts Gutes verheißt. Es fesselt das Herz, hält Sie zurück und erfindet Dinge.",
      "Befreien Sie sich davon. Gewinnen Sie Ihre Freiheit, genießen Sie das Leben und quälen Sie sich nicht mit Dummheiten.",
      "Das Bild sagt genau das Gegenteil: Vertrauen Sie nicht blind, schauen Sie nicht woanders hin. Schauen Sie in mich hinein und genießen Sie sich selbst.",
      "Das Bild ruft: Lassen Sie alles los. Vertrauen Sie nicht dem, was Sie versklavt.",
      "Es lädt Sie zur Flucht ein, zur Flucht vor dem Aberglauben. Die Schönheit erwartet Sie, die Schönheit!",
      "Genießen Sie es, Sie selbst zu sein, für sich allein. So gewinnen Sie Tiefe und Freiheit und schenken diese Freiheit auch anderen.",
    ],
    it: [
      "Un vicolo cieco, un'illusione, un segno che non promette nulla di buono. Lega il cuore, vi trattiene e si inventa le cose.",
      "Liberatevene. Conquistate la libertà, godetevi la vita e non tormentatevi con le sciocchezze.",
      "Il dipinto dice esattamente il contrario: non fidatevi ciecamente, non guardate altrove. Guardate dentro di voi e godetevela.",
      "Il dipinto grida: lasciate andare tutto. Non fidatevi di ciò che vi rende schiavi.",
      "Vi invita alla fuga, alla fuga dalle superstizioni. Vi attende la bellezza, la bellezza!",
      "Godetevi l'essere voi stessi, per conto vostro. Così otterrete profondità e libertà, e quella libertà la donerete anche agli altri.",
    ],
  },
};
for (const w of WORKS) if (DESCRIPTIONS[w.n]) w.description = DESCRIPTIONS[w.n];

/** Works page order (OBRAZ numbers), Sophia 17 Nov 2026 */
export const WORKS_ORDER = [6, 3, 17, 2, 8, 10, 5, 11, 14, 16, 18, 4, 9, 15, 12, 1, 13, 19, 7];

/** Landing scenes: desktop shows horizontal photos, phones vertical ones (work numbers) */
export const LANDING = {
  desktop: [6, 18, 4, 16, 2, 8, 10, 15, 13, 19, 17],
  phone: [1, 14, 7, 5, 9, 12, 3, 11],
};

/** Living photos: a muted looping video laid exactly over the scene photo (22-23 Nov 2026) */
export const LIVING: Record<string, string> = {
  scene_02: 'scene_02.mp4', scene_02_m: 'scene_02.mp4',
  scene_18: 'scene_18.mp4', scene_18_m: 'scene_18.mp4',
  scene_01: 'scene_01c.mp4', scene_01_m: 'scene_01c.mp4',   // 23 Nov timing (on and off every 4 s) on phones too
};
