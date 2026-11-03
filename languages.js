// Language packs for Vocabulary Battleship.
// Each pack has a sample word list (word = translation | sentence = translation | sentence = translation),
// pirate dialogue, ship names, and a few words for feedback. Dialogue lines line up with DIALOGUE_EN
// (same keys, same order), which is what the "English" button in each speech bubble shows.

const DIALOGUE_SPEAKERS = {
  setup: ['crew'],
  start: ['foe', 'crew'],
  hit: ['crew', 'foe', 'crew'],
  miss: ['crew', 'foe', 'crew'],
  sunk: ['crew', 'foe'],
  misfire: ['crew', 'foe'],
  enemyHit: ['foe', 'crew'],
  enemyMiss: ['foe', 'crew'],
  enemySunk: ['foe', 'crew'],
  win: ['crew'],
  lose: ['foe'],
};

const DIALOGUE_EN = {
  setup: [`Hello, Captain! Hide our ships well. Admiral Barnacle is out there… and he cheats at cards.`],
  start: [
    `Ha ha! Every square in my sea hides a word. You'll never find my ships!`,
    `Pick a word and translate it right to fire! If you get it wrong… the cannon won't work.`,
  ],
  hit: [
    `BOOM! Hit at {sq}! Your vocabulary is sharper than a sword!`,
    `ARRR! My ship! Who taught you to translate like that?`,
    `Squawk! HIT! Polly wants a cracker AND a victory!`,
  ],
  miss: [
    `Splash! Perfect translation, but there are only fish at {sq}. 🐟`,
    `Ha ha! You only hit the seaweed!`,
    `Good word, wrong water. The crabs at {sq} say hello. 🦀`,
  ],
  sunk: [
    `We sank their {ship}! Raise the flags! Let's dance!`,
    `NOOO! My dear {ship}! My snacks were on that ship!`,
  ],
  misfire: [
    `The cannon is stuck! “{word}” means “{answer}.” Remember it, Captain!`,
    `Ha! Your cannon is full of soggy vocabulary! (It's “{answer},” by the way.)`,
  ],
  enemyHit: [`Ha ha! I hit you at {sq}!`, `Water is coming in at {sq}! Quick, QUICK!`],
  enemyMiss: [
    `Rats! I missed at {sq}… my eye patch was on the wrong eye.`,
    `Ha! They hit the water at {sq}. Only bubbles!`,
  ],
  enemySunk: [`Bye-bye, {ship}! HA HA HA!`, `Our {ship}… it was a good ship. Goodbye, old friend. 😢`],
  win: [`VICTORY! The sea is ours, Captain! Vocabulary saved us! 🎉`],
  lose: [`The sea belongs to Admiral Barnacle! Study your words and come back, landlubber! 🏴‍☠️`],
};

const SHIPS_EN = { Carrier: 'aircraft carrier', Battleship: 'battleship', Submarine: 'submarine', Destroyer: 'destroyer' };

const LANGUAGES = {
  es: {
    name: 'Spanish',
    crew: 'Primera oficial Polly',
    foe: 'Almirante Percebe',
    ships: { Carrier: 'portaaviones', Battleship: 'acorazado', Submarine: 'submarino', Destroyer: 'destructor' },
    correct: '¡Correcto!',
    grades: ['¡Excelente!', '¡Muy bien!', '¡Bien!', '¡Sigue practicando!'],
    words: `el perro = dog | Tengo un perro. = I have a dog. | El perro es pequeño y blanco. = The dog is small and white.
el gato = cat | El gato come pescado. = The cat eats fish. | Mi gato se llama Tito. = My cat's name is Tito.
la casa = house / home | Vivo en una casa azul. = I live in a blue house. | Mi casa tiene tres cuartos. = My house has three rooms.
el libro = book | Leo un libro. = I read a book. | El libro está en la mesa. = The book is on the table.
la mesa = table | La mesa es de madera. = The table is made of wood. | Comemos en la mesa. = We eat at the table.
la silla = chair | La silla es roja. = The chair is red. | Hay muchas sillas en la clase. = There are many chairs in the class.
el agua = water | Bebo agua fría. = I drink cold water. | El agua está en el vaso. = The water is in the glass.
la comida = food / meal | Me gusta la comida mexicana. = I like Mexican food. | La comida está muy rica. = The food is very tasty.
el pan = bread | Como pan con queso. = I eat bread with cheese. | El pan está caliente. = The bread is hot.
la manzana = apple | La manzana es roja. = The apple is red. | Como una manzana todos los días. = I eat an apple every day.
el coche = car | Mi papá tiene un coche nuevo. = My dad has a new car. | El coche es muy rápido. = The car is very fast.
la escuela = school | Voy a la escuela en autobús. = I go to school by bus. | Mi escuela es grande. = My school is big.
el maestro = teacher | El maestro es simpático. = The teacher is nice. | Mi maestro habla español. = My teacher speaks Spanish.
el amigo = friend | Mi amigo se llama Carlos. = My friend's name is Carlos. | Juego al fútbol con mi amigo. = I play soccer with my friend.
la familia = family | Mi familia es grande. = My family is big. | Como con mi familia los domingos. = I eat with my family on Sundays.
el hermano = brother | Tengo un hermano. = I have a brother. | Mi hermano tiene diez años. = My brother is ten years old.
la hermana = sister | Mi hermana es alta. = My sister is tall. | Mi hermana canta muy bien. = My sister sings very well.
el padre = father / dad | Mi padre trabaja mucho. = My father works a lot. | Mi padre cocina los sábados. = My dad cooks on Saturdays.
la madre = mother / mom | Mi madre es doctora. = My mother is a doctor. | Hablo con mi madre por teléfono. = I talk with my mom on the phone.
el día = day | Hoy es un buen día. = Today is a good day. | ¿Qué día es hoy? = What day is today?
la noche = night | ¡Buenas noches, mamá! = Good night, Mom! | Veo la televisión por la noche. = I watch TV at night.
el sol = sun | Hoy hace sol. = It is sunny today. | El sol es amarillo. = The sun is yellow.
la luna = moon | La luna es muy bonita. = The moon is very pretty. | Veo la luna desde mi ventana. = I see the moon from my window.
rojo = red | Me gusta el color rojo. = I like the color red. | Tengo un lápiz rojo. = I have a red pencil.
azul = blue | El cielo es azul. = The sky is blue. | Mi camisa es azul. = My shirt is blue.
verde = green | La hierba es verde. = The grass is green. | Mi color favorito es el verde. = My favorite color is green.
grande = big / large | El elefante es grande. = The elephant is big. | Tengo una familia grande. = I have a big family.
pequeño = small / little | Mi perro es pequeño. = My dog is small. | Vivo en un pueblo pequeño. = I live in a small town.
feliz = happy | Estoy feliz hoy. = I am happy today. | Mi abuela es una persona feliz. = My grandmother is a happy person.
triste = sad | Estoy triste. = I am sad. | El niño está triste porque llueve. = The boy is sad because it is raining.
comer = to eat | Me gusta comer pizza. = I like to eat pizza. | ¿Qué quieres comer? = What do you want to eat?
beber = to drink | Quiero beber agua. = I want to drink water. | Me gusta beber jugo de naranja. = I like to drink orange juice.
hablar = to speak / to talk | Me gusta hablar con mis amigos. = I like to talk with my friends. | Puedo hablar un poco de español. = I can speak a little Spanish.
correr = to run | Me gusta correr en el parque. = I like to run in the park. | Mi perro corre muy rápido. = My dog runs very fast.
escribir = to write | Voy a escribir una carta. = I am going to write a letter. | Me gusta escribir cuentos. = I like to write stories.
leer = to read | Me gusta leer por la noche. = I like to read at night. | Quiero leer este libro. = I want to read this book.`,
    lines: {
      setup: [`¡Hola, capitán! Esconde bien nuestros barcos. El almirante Percebe está por ahí… y hace trampas en las cartas.`],
      start: [
        `¡Ja, ja! Cada casilla de mi mar esconde una palabra. ¡Nunca vas a encontrar mis barcos!`,
        `¡Elige una palabra y tradúcela bien para disparar! Si te equivocas… el cañón no funciona.`,
      ],
      hit: [
        `¡BUM! ¡Tocado en {sq}! ¡Tu vocabulario es más afilado que una espada!`,
        `¡ARRR! ¡Mi barco! ¿Quién te enseñó a traducir así?`,
        `¡Cruac! ¡TOCADO! ¡Polly quiere una galleta Y una victoria!`,
      ],
      miss: [
        `¡Agua! Traducción perfecta, pero en {sq} solo hay peces. 🐟`,
        `¡Ja, ja! ¡Solo le diste a las algas!`,
        `Buena palabra, agua equivocada. Los cangrejos de {sq} te mandan saludos. 🦀`,
      ],
      sunk: [
        `¡HUNDIMOS SU {ship}! ¡Arriba las banderas! ¡A bailar!`,
        `¡NOOO! ¡Mi querido {ship}! ¡Tenía mis meriendas en ese barco!`,
      ],
      misfire: [
        `¡El cañón se atascó! «{word}» significa «{answer}». ¡Recuérdalo, capitán!`,
        `¡Ja! ¡Tu cañón está lleno de vocabulario mojado! (Es «{answer}», por cierto).`,
      ],
      enemyHit: [`¡Ja, ja! ¡Te di en {sq}!`, `¡Entra agua por {sq}! ¡Rápido, RÁPIDO!`],
      enemyMiss: [
        `¡Rayos! Fallé en {sq}… tenía el parche en el ojo equivocado.`,
        `¡Ja! Le dieron al agua en {sq}. ¡Solo burbujas!`,
      ],
      enemySunk: [`¡Adiós, {ship}! ¡JUA, JUA, JUA!`, `Nuestro {ship}… era un buen barco. Adiós, viejo amigo. 😢`],
      win: [`¡VICTORIA! ¡El mar es nuestro, capitán! ¡El vocabulario nos salvó! 🎉`],
      lose: [`¡El mar es del almirante Percebe! ¡Estudia tus palabras y vuelve, marinero de agua dulce! 🏴‍☠️`],
    },
  },

  fr: {
    name: 'French',
    crew: 'Matelot Polly',
    foe: 'Amiral Bernique',
    ships: { Carrier: 'porte-avions', Battleship: 'cuirassé', Submarine: 'sous-marin', Destroyer: 'destroyer' },
    correct: 'Correct !',
    grades: ['Excellent !', 'Très bien !', 'Bien !', 'Continue à pratiquer !'],
    words: `le chien = dog | J'ai un chien. = I have a dog. | Le chien est petit et blanc. = The dog is small and white.
le chat = cat | Le chat mange du poisson. = The cat eats fish. | Mon chat s'appelle Tito. = My cat's name is Tito.
la maison = house / home | J'habite dans une maison bleue. = I live in a blue house. | Ma maison a trois chambres. = My house has three bedrooms.
le livre = book | Je lis un livre. = I am reading a book. | Le livre est sur la table. = The book is on the table.
l'eau = water | Je bois de l'eau froide. = I drink cold water. | L'eau est dans le verre. = The water is in the glass.
le pain = bread | Je mange du pain avec du fromage. = I eat bread with cheese. | Le pain est chaud. = The bread is hot.
la pomme = apple | La pomme est rouge. = The apple is red. | Je mange une pomme tous les jours. = I eat an apple every day.
la voiture = car | Mon père a une nouvelle voiture. = My father has a new car. | La voiture est très rapide. = The car is very fast.
l'école = school | Je vais à l'école en bus. = I go to school by bus. | Mon école est grande. = My school is big.
le professeur = teacher | Le professeur est sympa. = The teacher is nice. | Mon professeur parle français. = My teacher speaks French.
l'ami = friend | Mon ami s'appelle Paul. = My friend's name is Paul. | Je joue au foot avec mon ami. = I play soccer with my friend.
la famille = family | Ma famille est grande. = My family is big. | Je mange avec ma famille le dimanche. = I eat with my family on Sundays.
la mère = mother / mom | Ma mère est médecin. = My mother is a doctor. | Je parle avec ma mère au téléphone. = I talk with my mom on the phone.
le père = father / dad | Mon père travaille beaucoup. = My father works a lot. | Mon père cuisine le samedi. = My dad cooks on Saturdays.
le jour = day | Aujourd'hui, c'est un bon jour. = Today is a good day. | Quel jour sommes-nous ? = What day is it?
la nuit = night | Bonne nuit, maman ! = Good night, Mom! | La nuit, je dors bien. = At night, I sleep well.
rouge = red | J'aime la couleur rouge. = I like the color red. | J'ai un crayon rouge. = I have a red pencil.
bleu = blue | Le ciel est bleu. = The sky is blue. | Ma chemise est bleue. = My shirt is blue.
grand = big / tall | L'éléphant est grand. = The elephant is big. | J'ai une grande famille. = I have a big family.
petit = small / little | Mon chien est petit. = My dog is small. | J'habite dans un petit village. = I live in a small village.
content = happy | Je suis content aujourd'hui. = I am happy today. | Ma grand-mère est contente. = My grandmother is happy.
manger = to eat | J'aime manger de la pizza. = I like to eat pizza. | Qu'est-ce que tu veux manger ? = What do you want to eat?
boire = to drink | Je veux boire de l'eau. = I want to drink water. | J'aime boire du jus d'orange. = I like to drink orange juice.
lire = to read | J'aime lire le soir. = I like to read in the evening. | Je veux lire ce livre. = I want to read this book.`,
    lines: {
      setup: [`Bonjour, capitaine ! Cache bien nos bateaux. L'amiral Bernique est là-bas… et il triche aux cartes.`],
      start: [
        `Ha ha ! Chaque case de ma mer cache un mot. Tu ne trouveras jamais mes bateaux !`,
        `Choisis un mot et traduis-le bien pour tirer ! Si tu te trompes… le canon ne marche pas.`,
      ],
      hit: [
        `BOUM ! Touché en {sq} ! Ton vocabulaire est plus tranchant qu'une épée !`,
        `ARRR ! Mon bateau ! Qui t'a appris à traduire comme ça ?`,
        `Kraaa ! TOUCHÉ ! Polly veut un biscuit ET une victoire !`,
      ],
      miss: [
        `Plouf ! Traduction parfaite, mais en {sq} il n'y a que des poissons. 🐟`,
        `Ha ha ! Tu as seulement touché les algues !`,
        `Bon mot, mauvaise eau. Les crabes de {sq} te disent bonjour. 🦀`,
      ],
      sunk: [
        `NOUS AVONS COULÉ LEUR {ship} ! Levez les drapeaux ! On danse !`,
        `NOOON ! Mon cher {ship} ! Mes goûters étaient sur ce bateau !`,
      ],
      misfire: [
        `Le canon est bloqué ! « {word} » veut dire « {answer} ». Souviens-toi, capitaine !`,
        `Ha ! Ton canon est plein de vocabulaire mouillé ! (C'est « {answer} », au fait.)`,
      ],
      enemyHit: [`Ha ha ! Je t'ai touché en {sq} !`, `L'eau entre en {sq} ! Vite, VITE !`],
      enemyMiss: [
        `Zut ! Raté en {sq}… mon bandeau était sur le mauvais œil.`,
        `Ha ! Ils ont touché l'eau en {sq}. Seulement des bulles !`,
      ],
      enemySunk: [`Adieu, ton {ship} ! HA HA HA !`, `Notre {ship}… c'était un bon bateau. Adieu, vieil ami. 😢`],
      win: [`VICTOIRE ! La mer est à nous, capitaine ! Le vocabulaire nous a sauvés ! 🎉`],
      lose: [`La mer est à l'amiral Bernique ! Étudie tes mots et reviens, moussaillon ! 🏴‍☠️`],
    },
  },

  de: {
    name: 'German',
    crew: 'Matrosin Polly',
    foe: 'Admiral Seepocke',
    ships: { Carrier: 'Flugzeugträger', Battleship: 'Schlachtschiff', Submarine: 'U-Boot', Destroyer: 'Zerstörer' },
    correct: 'Richtig!',
    grades: ['Ausgezeichnet!', 'Sehr gut!', 'Gut!', 'Weiter üben!'],
    words: `der Hund = dog | Ich habe einen Hund. = I have a dog. | Der Hund ist klein und weiß. = The dog is small and white.
die Katze = cat | Die Katze frisst Fisch. = The cat eats fish. | Meine Katze heißt Tito. = My cat's name is Tito.
das Haus = house / home | Ich wohne in einem blauen Haus. = I live in a blue house. | Mein Haus hat drei Zimmer. = My house has three rooms.
das Buch = book | Ich lese ein Buch. = I am reading a book. | Das Buch liegt auf dem Tisch. = The book is on the table.
das Wasser = water | Ich trinke kaltes Wasser. = I drink cold water. | Das Wasser ist im Glas. = The water is in the glass.
das Brot = bread | Ich esse Brot mit Käse. = I eat bread with cheese. | Das Brot ist warm. = The bread is warm.
der Apfel = apple | Der Apfel ist rot. = The apple is red. | Ich esse jeden Tag einen Apfel. = I eat an apple every day.
das Auto = car | Mein Vater hat ein neues Auto. = My father has a new car. | Das Auto ist sehr schnell. = The car is very fast.
die Schule = school | Ich fahre mit dem Bus zur Schule. = I go to school by bus. | Meine Schule ist groß. = My school is big.
der Lehrer = teacher | Der Lehrer ist nett. = The teacher is nice. | Mein Lehrer spricht Deutsch. = My teacher speaks German.
der Freund = friend | Mein Freund heißt Paul. = My friend's name is Paul. | Ich spiele Fußball mit meinem Freund. = I play soccer with my friend.
die Familie = family | Meine Familie ist groß. = My family is big. | Am Sonntag esse ich mit meiner Familie. = On Sunday I eat with my family.
die Mutter = mother / mom | Meine Mutter ist Ärztin. = My mother is a doctor. | Ich telefoniere mit meiner Mutter. = I talk on the phone with my mom.
der Vater = father / dad | Mein Vater arbeitet viel. = My father works a lot. | Mein Vater kocht am Samstag. = My dad cooks on Saturday.
der Tag = day | Heute ist ein schöner Tag. = Today is a nice day. | Welcher Tag ist heute? = What day is today?
die Nacht = night | Gute Nacht, Mama! = Good night, Mom! | In der Nacht schlafe ich. = At night I sleep.
rot = red | Ich mag die Farbe Rot. = I like the color red. | Ich habe einen roten Stift. = I have a red pen.
blau = blue | Der Himmel ist blau. = The sky is blue. | Mein Hemd ist blau. = My shirt is blue.
groß = big / tall | Der Elefant ist groß. = The elephant is big. | Ich habe eine große Familie. = I have a big family.
klein = small / little | Mein Hund ist klein. = My dog is small. | Ich wohne in einem kleinen Dorf. = I live in a small village.
glücklich = happy | Ich bin heute glücklich. = I am happy today. | Meine Oma ist sehr glücklich. = My grandma is very happy.
essen = to eat | Ich esse gern Pizza. = I like to eat pizza. | Was möchtest du essen? = What would you like to eat?
trinken = to drink | Ich möchte Wasser trinken. = I would like to drink water. | Ich trinke gern Orangensaft. = I like to drink orange juice.
lesen = to read | Ich lese gern am Abend. = I like to read in the evening. | Ich möchte dieses Buch lesen. = I want to read this book.`,
    lines: {
      setup: [`Hallo, Kapitän! Versteck unsere Schiffe gut. Admiral Seepocke ist da draußen… und er schummelt beim Kartenspielen.`],
      start: [
        `Ha ha! Jedes Feld in meinem Meer versteckt ein Wort. Du findest meine Schiffe nie!`,
        `Wähle ein Wort und übersetze es richtig, dann schießt die Kanone! Wenn es falsch ist… funktioniert die Kanone nicht.`,
      ],
      hit: [
        `BUMM! Treffer auf {sq}! Dein Wortschatz ist schärfer als ein Schwert!`,
        `ARRR! Mein Schiff! Wer hat dir das Übersetzen so gut beigebracht?`,
        `Kraah! TREFFER! Polly will einen Keks UND einen Sieg!`,
      ],
      miss: [
        `Platsch! Perfekte Übersetzung, aber auf {sq} sind nur Fische. 🐟`,
        `Ha ha! Du hast nur die Algen getroffen!`,
        `Gutes Wort, falsches Wasser. Die Krabben auf {sq} sagen Hallo. 🦀`,
      ],
      sunk: [
        `Ihr {ship} ist versenkt! Flaggen hoch! Wir tanzen!`,
        `NEIN! Mein {ship}! Meine Snacks waren auf dem Schiff!`,
      ],
      misfire: [
        `Die Kanone klemmt! „{word}“ heißt „{answer}“. Merk dir das, Kapitän!`,
        `Ha! Deine Kanone ist voll mit nassem Wortschatz! (Es heißt übrigens „{answer}“.)`,
      ],
      enemyHit: [`Ha ha! Treffer auf {sq}!`, `Wasser kommt rein auf {sq}! Schnell, SCHNELL!`],
      enemyMiss: [
        `Mist! Daneben auf {sq}… meine Augenklappe war auf dem falschen Auge.`,
        `Ha! Sie haben auf {sq} nur Wasser getroffen. Nur Blasen!`,
      ],
      enemySunk: [`Tschüss, {ship}! HA HA HA!`, `Unser {ship}… es war ein gutes Schiff. Tschüss, alter Freund. 😢`],
      win: [`SIEG! Das Meer gehört uns, Kapitän! Der Wortschatz hat uns gerettet! 🎉`],
      lose: [`Das Meer gehört Admiral Seepocke! Lern deine Wörter und komm zurück, Landratte! 🏴‍☠️`],
    },
  },

  zh: {
    name: 'Chinese',
    crew: '鹦鹉波莉',
    foe: '藤壶将军',
    ships: { Carrier: '航空母舰', Battleship: '战列舰', Submarine: '潜艇', Destroyer: '驱逐舰' },
    correct: '对了！',
    grades: ['太棒了！', '很好！', '不错！', '继续加油！'],
    words: `狗 (gǒu) = dog | 我有一只狗。 (Wǒ yǒu yì zhī gǒu.) = I have a dog. | 狗在家里。 (Gǒu zài jiā li.) = The dog is at home.
猫 (māo) = cat | 猫喜欢吃鱼。 (Māo xǐhuan chī yú.) = Cats like to eat fish. | 我的猫叫小白。 (Wǒ de māo jiào Xiǎobái.) = My cat's name is Xiaobai.
家 (jiā) = home / house | 我家很大。 (Wǒ jiā hěn dà.) = My home is big. | 我在家吃饭。 (Wǒ zài jiā chīfàn.) = I eat at home.
书 (shū) = book | 我在看书。 (Wǒ zài kàn shū.) = I am reading a book. | 书在桌子上。 (Shū zài zhuōzi shang.) = The book is on the table.
水 (shuǐ) = water | 我喝水。 (Wǒ hē shuǐ.) = I drink water. | 水很冷。 (Shuǐ hěn lěng.) = The water is cold.
米饭 (mǐfàn) = rice | 我喜欢吃米饭。 (Wǒ xǐhuan chī mǐfàn.) = I like to eat rice. | 米饭很好吃。 (Mǐfàn hěn hǎochī.) = The rice is delicious.
苹果 (píngguǒ) = apple | 这个苹果很红。 (Zhège píngguǒ hěn hóng.) = This apple is very red. | 我每天吃一个苹果。 (Wǒ měitiān chī yí gè píngguǒ.) = I eat an apple every day.
车 (chē) = car | 我爸爸有一辆新车。 (Wǒ bàba yǒu yí liàng xīn chē.) = My dad has a new car. | 这辆车很快。 (Zhè liàng chē hěn kuài.) = This car is very fast.
学校 (xuéxiào) = school | 我坐公共汽车去学校。 (Wǒ zuò gōnggòng qìchē qù xuéxiào.) = I go to school by bus. | 我的学校很大。 (Wǒ de xuéxiào hěn dà.) = My school is big.
老师 (lǎoshī) = teacher | 我的老师很好。 (Wǒ de lǎoshī hěn hǎo.) = My teacher is very nice. | 老师说中文。 (Lǎoshī shuō Zhōngwén.) = The teacher speaks Chinese.
朋友 (péngyou) = friend | 他是我的好朋友。 (Tā shì wǒ de hǎo péngyou.) = He is my good friend. | 我和朋友一起踢足球。 (Wǒ hé péngyou yìqǐ tī zúqiú.) = I play soccer with my friend.
家人 (jiārén) = family | 我家有四口人。 (Wǒ jiā yǒu sì kǒu rén.) = There are four people in my family. | 我爱我的家人。 (Wǒ ài wǒ de jiārén.) = I love my family.
妈妈 (māma) = mom / mother | 我妈妈是医生。 (Wǒ māma shì yīshēng.) = My mom is a doctor. | 我给妈妈打电话。 (Wǒ gěi māma dǎ diànhuà.) = I call my mom.
爸爸 (bàba) = dad / father | 我爸爸工作很忙。 (Wǒ bàba gōngzuò hěn máng.) = My dad is very busy with work. | 爸爸星期六做饭。 (Bàba xīngqīliù zuò fàn.) = Dad cooks on Saturdays.
今天 (jīntiān) = today | 今天很热。 (Jīntiān hěn rè.) = It is hot today. | 今天是星期一。 (Jīntiān shì xīngqīyī.) = Today is Monday.
晚上 (wǎnshang) = evening / night | 晚上好！ (Wǎnshang hǎo!) = Good evening! | 我晚上看书。 (Wǒ wǎnshang kàn shū.) = I read in the evening.
红色 (hóngsè) = red | 我喜欢红色。 (Wǒ xǐhuan hóngsè.) = I like red. | 我有一支红色的笔。 (Wǒ yǒu yì zhī hóngsè de bǐ.) = I have a red pen.
蓝色 (lánsè) = blue | 天空是蓝色的。 (Tiānkōng shì lánsè de.) = The sky is blue. | 我的衣服是蓝色的。 (Wǒ de yīfu shì lánsè de.) = My clothes are blue.
大 (dà) = big / large | 大象很大。 (Dàxiàng hěn dà.) = The elephant is big. | 这个苹果很大。 (Zhège píngguǒ hěn dà.) = This apple is big.
小 (xiǎo) = small / little | 我的猫很小。 (Wǒ de māo hěn xiǎo.) = My cat is small. | 我住在一个小城市。 (Wǒ zhù zài yí gè xiǎo chéngshì.) = I live in a small city.
高兴 (gāoxìng) = happy | 我今天很高兴。 (Wǒ jīntiān hěn gāoxìng.) = I am very happy today. | 认识你很高兴。 (Rènshi nǐ hěn gāoxìng.) = Nice to meet you.
吃 (chī) = to eat | 我喜欢吃饺子。 (Wǒ xǐhuan chī jiǎozi.) = I like to eat dumplings. | 你想吃什么？ (Nǐ xiǎng chī shénme?) = What do you want to eat?
喝 (hē) = to drink | 我想喝水。 (Wǒ xiǎng hē shuǐ.) = I want to drink water. | 我喜欢喝茶。 (Wǒ xǐhuan hē chá.) = I like to drink tea.
看书 (kàn shū) = to read | 我喜欢看书。 (Wǒ xǐhuan kàn shū.) = I like to read. | 我想看这本书。 (Wǒ xiǎng kàn zhè běn shū.) = I want to read this book.`,
    lines: {
      setup: [`你好，船长！把我们的船藏好。藤壶将军就在那边……他打牌还作弊。`],
      start: [
        `哈哈！我的海里每个格子都藏着一个词。你永远找不到我的船！`,
        `选一个词，翻译对了就能开炮！翻译错了……大炮就不能用。`,
      ],
      hit: [
        `轰！{sq}命中！你的词汇比宝剑还厉害！`,
        `啊啊啊！我的船！谁教你翻译得这么好？`,
        `嘎嘎！命中！波莉想要饼干，还想要胜利！`,
      ],
      miss: [
        `扑通！翻译很完美，可是{sq}只有鱼。🐟`,
        `哈哈！你只打到了海草！`,
        `词对了，水错了。{sq}的螃蟹向你问好。🦀`,
      ],
      sunk: [
        `我们击沉了他们的{ship}！升旗！跳舞吧！`,
        `不——！我亲爱的{ship}！我的零食还在那艘船上！`,
      ],
      misfire: [
        `大炮卡住了！“{word}”的意思是“{answer}”。记住它，船长！`,
        `哈！你的大炮里全是湿掉的词汇！（顺便说一下，是“{answer}”。）`,
      ],
      enemyHit: [`哈哈！打中你的{sq}了！`, `{sq}进水了！快，快！`],
      enemyMiss: [
        `可恶！{sq}没打中……我的眼罩戴错眼睛了。`,
        `哈！他们打到了{sq}的水里。只有泡泡！`,
      ],
      enemySunk: [`再见吧，{ship}！哈哈哈！`, `我们的{ship}……它是一艘好船。再见了，老朋友。😢`],
      win: [`胜利！大海是我们的，船长！词汇救了我们！🎉`],
      lose: [`大海属于藤壶将军！好好学你的单词再回来吧，旱鸭子！🏴‍☠️`],
    },
  },

  ja: {
    name: 'Japanese',
    crew: 'オウムのポリー',
    foe: 'フジツボていとく',
    ships: { Carrier: 'くうぼ', Battleship: 'せんかん', Submarine: 'せんすいかん', Destroyer: 'くちくかん' },
    correct: 'せいかい！',
    grades: ['すばらしい！', 'とてもいい！', 'いいね！', 'がんばって！'],
    words: `いぬ (inu) = dog | わたしはいぬがすきです。 (Watashi wa inu ga suki desu.) = I like dogs. | いぬはちいさいです。 (Inu wa chiisai desu.) = The dog is small.
ねこ (neko) = cat | ねこはさかなをたべます。 (Neko wa sakana o tabemasu.) = The cat eats fish. | ねこのなまえはタマです。 (Neko no namae wa Tama desu.) = The cat's name is Tama.
いえ (ie) = house / home | わたしのいえはおおきいです。 (Watashi no ie wa ookii desu.) = My house is big. | いえでばんごはんをたべます。 (Ie de bangohan o tabemasu.) = I eat dinner at home.
ほん (hon) = book | ほんをよみます。 (Hon o yomimasu.) = I read a book. | ほんはつくえのうえにあります。 (Hon wa tsukue no ue ni arimasu.) = The book is on the desk.
みず (mizu) = water | みずをのみます。 (Mizu o nomimasu.) = I drink water. | このみずはつめたいです。 (Kono mizu wa tsumetai desu.) = This water is cold.
ごはん (gohan) = rice / meal | ごはんをたべます。 (Gohan o tabemasu.) = I eat rice. | ごはんはおいしいです。 (Gohan wa oishii desu.) = The meal is delicious.
りんご (ringo) = apple | りんごはあかいです。 (Ringo wa akai desu.) = The apple is red. | まいにちりんごをたべます。 (Mainichi ringo o tabemasu.) = I eat an apple every day.
くるま (kuruma) = car | くるまはあおいです。 (Kuruma wa aoi desu.) = The car is blue. | くるまはとてもはやいです。 (Kuruma wa totemo hayai desu.) = The car is very fast.
がっこう (gakkou) = school | バスでがっこうへいきます。 (Basu de gakkou e ikimasu.) = I go to school by bus. | わたしのがっこうはおおきいです。 (Watashi no gakkou wa ookii desu.) = My school is big.
せんせい (sensei) = teacher | せんせいはやさしいです。 (Sensei wa yasashii desu.) = The teacher is kind. | せんせいはにほんごをはなします。 (Sensei wa nihongo o hanashimasu.) = The teacher speaks Japanese.
ともだち (tomodachi) = friend | ともだちとサッカーをします。 (Tomodachi to sakkaa o shimasu.) = I play soccer with my friend. | ともだちのなまえはケンです。 (Tomodachi no namae wa Ken desu.) = My friend's name is Ken.
かぞく (kazoku) = family | かぞくはよにんです。 (Kazoku wa yonin desu.) = There are four people in my family. | かぞくとごはんをたべます。 (Kazoku to gohan o tabemasu.) = I eat with my family.
おかあさん (okaasan) = mother / mom | おかあさんはいしゃです。 (Okaasan wa isha desu.) = My mother is a doctor. | おかあさんにでんわします。 (Okaasan ni denwa shimasu.) = I call my mom.
おとうさん (otousan) = father / dad | おとうさんはよくはたらきます。 (Otousan wa yoku hatarakimasu.) = My dad works a lot. | おとうさんはどようびにりょうりをします。 (Otousan wa doyoubi ni ryouri o shimasu.) = My dad cooks on Saturdays.
きょう (kyou) = today | きょうはあついです。 (Kyou wa atsui desu.) = It is hot today. | きょうはげつようびです。 (Kyou wa getsuyoubi desu.) = Today is Monday.
よる (yoru) = night | よるにほんをよみます。 (Yoru ni hon o yomimasu.) = I read books at night. | おやすみなさい！ (Oyasuminasai!) = Good night!
あか (aka) = red | あかがすきです。 (Aka ga suki desu.) = I like red. | このりんごはあかいです。 (Kono ringo wa akai desu.) = This apple is red.
あお (ao) = blue | そらはあおいです。 (Sora wa aoi desu.) = The sky is blue. | あおいシャツをきます。 (Aoi shatsu o kimasu.) = I wear a blue shirt.
おおきい (ookii) = big / large | ぞうはおおきいです。 (Zou wa ookii desu.) = The elephant is big. | このりんごはおおきいです。 (Kono ringo wa ookii desu.) = This apple is big.
ちいさい (chiisai) = small / little | ねこはちいさいです。 (Neko wa chiisai desu.) = The cat is small. | ちいさいまちにすんでいます。 (Chiisai machi ni sunde imasu.) = I live in a small town.
うれしい (ureshii) = happy | きょうはうれしいです。 (Kyou wa ureshii desu.) = I am happy today. | とてもうれしいです！ (Totemo ureshii desu!) = I am very happy!
たべる (taberu) = to eat | すしをたべるのがすきです。 (Sushi o taberu no ga suki desu.) = I like to eat sushi. | なにをたべますか。 (Nani o tabemasu ka.) = What will you eat?
のむ (nomu) = to drink | おちゃをのみます。 (Ocha o nomimasu.) = I drink tea. | みずをのみたいです。 (Mizu o nomitai desu.) = I want to drink water.
よむ (yomu) = to read | まんがをよみます。 (Manga o yomimasu.) = I read manga. | このほんをよみたいです。 (Kono hon o yomitai desu.) = I want to read this book.`,
    lines: {
      setup: [`こんにちは、せんちょう！ふねをよくかくしてね。フジツボていとくがいるよ…カードでズルもするよ。`],
      start: [
        `ハハハ！わたしのうみのマスには、ことばがかくれている。おまえはわたしのふねをみつけられない！`,
        `ことばをえらんで、ただしくほんやくしたら、たいほうがうてるよ！まちがえたら…たいほうはうごかない。`,
      ],
      hit: [
        `ドーン！{sq}にめいちゅう！きみのごいはけんよりするどい！`,
        `うわーっ！わたしのふね！だれにほんやくをならったんだ？`,
        `ギャー！めいちゅう！ポリーはクッキーとしょうりがほしい！`,
      ],
      miss: [
        `ザブーン！ほんやくはかんぺき、でも{sq}にはさかなだけ。🐟`,
        `ハハハ！かいそうにしかあたらないぞ！`,
        `いいことば、でもまちがったうみ。{sq}のカニがよろしくって。🦀`,
      ],
      sunk: [
        `てきの{ship}をしずめたよ！はたをあげて！おどろう！`,
        `いやだー！わたしのだいじな{ship}！おやつがのっていたのに！`,
      ],
      misfire: [
        `たいほうがつまった！「{word}」は「{answer}」といういみだよ。おぼえてね、せんちょう！`,
        `ハハ！おまえのたいほうはぬれたことばでいっぱいだ！（ちなみに「{answer}」だよ。）`,
      ],
      enemyHit: [`ハハハ！{sq}にあたったぞ！`, `{sq}からみずがはいってくる！はやく、はやく！`],
      enemyMiss: [
        `しまった！{sq}ははずれた…がんたいをはんたいのめにつけていた。`,
        `やった！{sq}はうみにおちた。あわだけ！`,
      ],
      enemySunk: [`{ship}、さようなら！ハハハ！`, `わたしたちの{ship}…いいふねだった。さようなら、ともよ。😢`],
      win: [`しょうり！うみはわたしたちのもの、せんちょう！ごいがわたしたちをすくった！🎉`],
      lose: [`うみはフジツボていとくのものだ！ことばをべんきょうして、またこい！🏴‍☠️`],
    },
  },

  ko: {
    name: 'Korean',
    crew: '앵무새 폴리',
    foe: '따개비 제독',
    ships: { Carrier: '항공모함', Battleship: '전함', Submarine: '잠수함', Destroyer: '구축함' },
    correct: '정답!',
    grades: ['훌륭해요!', '아주 잘했어요!', '잘했어요!', '계속 연습해요!'],
    words: `개 (gae) = dog | 저는 개가 있어요. (Jeoneun gaega isseoyo.) = I have a dog. | 개가 작아요. (Gaega jagayo.) = The dog is small.
고양이 (goyangi) = cat | 고양이가 생선을 먹어요. (Goyangiga saengseoneul meogeoyo.) = The cat eats fish. | 제 고양이 이름은 나비예요. (Je goyangi ireumeun Nabiyeyo.) = My cat's name is Nabi.
집 (jip) = house / home | 우리 집은 커요. (Uri jibeun keoyo.) = Our house is big. | 집에서 저녁을 먹어요. (Jibeseo jeonyeogeul meogeoyo.) = I eat dinner at home.
책 (chaek) = book | 책을 읽어요. (Chaegeul ilgeoyo.) = I read a book. | 책이 책상 위에 있어요. (Chaegi chaeksang wie isseoyo.) = The book is on the desk.
물 (mul) = water | 물을 마셔요. (Mureul masyeoyo.) = I drink water. | 물이 차가워요. (Muri chagawoyo.) = The water is cold.
밥 (bap) = rice / meal | 밥을 먹어요. (Babeul meogeoyo.) = I eat rice. | 밥이 맛있어요. (Babi masisseoyo.) = The meal is delicious.
사과 (sagwa) = apple | 사과가 빨개요. (Sagwaga ppalgaeyo.) = The apple is red. | 매일 사과를 먹어요. (Maeil sagwareul meogeoyo.) = I eat an apple every day.
차 (cha) = car | 아빠는 새 차가 있어요. (Appaneun sae chaga isseoyo.) = My dad has a new car. | 차가 아주 빨라요. (Chaga aju ppallayo.) = The car is very fast.
학교 (hakgyo) = school | 버스로 학교에 가요. (Beoseuro hakgyoe gayo.) = I go to school by bus. | 우리 학교는 커요. (Uri hakgyoneun keoyo.) = Our school is big.
선생님 (seonsaengnim) = teacher | 선생님은 친절해요. (Seonsaengnimeun chinjeolhaeyo.) = The teacher is kind. | 선생님은 한국어를 가르쳐요. (Seonsaengnimeun hangugeoreul gareuchyeoyo.) = The teacher teaches Korean.
친구 (chingu) = friend | 친구하고 축구를 해요. (Chinguhago chukgureul haeyo.) = I play soccer with my friend. | 제 친구 이름은 민수예요. (Je chingu ireumeun Minsuyeyo.) = My friend's name is Minsu.
가족 (gajok) = family | 우리 가족은 네 명이에요. (Uri gajogeun ne myeongieyo.) = There are four people in my family. | 가족하고 밥을 먹어요. (Gajokhago babeul meogeoyo.) = I eat with my family.
엄마 (eomma) = mom / mother | 엄마는 의사예요. (Eommaneun uisayeyo.) = My mom is a doctor. | 엄마한테 전화해요. (Eommahante jeonhwahaeyo.) = I call my mom.
아빠 (appa) = dad / father | 아빠는 일을 많이 해요. (Appaneun ireul mani haeyo.) = My dad works a lot. | 아빠는 토요일에 요리해요. (Appaneun toyoire yorihaeyo.) = My dad cooks on Saturdays.
오늘 (oneul) = today | 오늘은 더워요. (Oneureun deowoyo.) = It is hot today. | 오늘은 월요일이에요. (Oneureun woryoirieyo.) = Today is Monday.
밤 (bam) = night | 밤에 책을 읽어요. (Bame chaegeul ilgeoyo.) = I read books at night. | 잘 자요! (Jal jayo!) = Good night!
빨간색 (ppalgansaek) = red | 빨간색을 좋아해요. (Ppalgansaegeul joahaeyo.) = I like red. | 빨간색 펜이 있어요. (Ppalgansaek peni isseoyo.) = I have a red pen.
파란색 (paransaek) = blue | 하늘이 파래요. (Haneuri paraeyo.) = The sky is blue. | 파란색 셔츠를 입어요. (Paransaek syeocheureul ibeoyo.) = I wear a blue shirt.
크다 (keuda) = big / large | 코끼리는 커요. (Kokkirineun keoyo.) = The elephant is big. | 이 사과는 커요. (I sagwaneun keoyo.) = This apple is big.
작다 (jakda) = small / little | 고양이가 작아요. (Goyangiga jagayo.) = The cat is small. | 작은 도시에 살아요. (Jageun dosie sarayo.) = I live in a small city.
행복하다 (haengbokhada) = happy | 오늘 행복해요. (Oneul haengbokhaeyo.) = I am happy today. | 우리 할머니는 행복해요. (Uri halmeonineun haengbokhaeyo.) = My grandma is happy.
먹다 (meokda) = to eat | 김밥을 먹고 싶어요. (Gimbabeul meokgo sipeoyo.) = I want to eat gimbap. | 뭐 먹을래요? (Mwo meogeullaeyo?) = What do you want to eat?
마시다 (masida) = to drink | 물을 마시고 싶어요. (Mureul masigo sipeoyo.) = I want to drink water. | 우유를 마셔요. (Uyureul masyeoyo.) = I drink milk.
읽다 (ikda) = to read | 만화책을 읽어요. (Manhwachaegeul ilgeoyo.) = I read comic books. | 이 책을 읽고 싶어요. (I chaegeul ilkko sipeoyo.) = I want to read this book.`,
    lines: {
      setup: [`안녕하세요, 선장님! 우리 배를 잘 숨기세요. 따개비 제독이 저기 있어요… 카드 게임에서 반칙도 해요.`],
      start: [
        `하하! 내 바다의 모든 칸에 단어가 숨어 있지. 넌 절대 내 배를 못 찾아!`,
        `단어를 골라서 맞게 번역하면 대포를 쏠 수 있어요! 틀리면… 대포가 안 돼요.`,
      ],
      hit: [
        `쾅! {sq} 명중! 선장님 어휘가 칼보다 날카로워요!`,
        `으악! 내 배! 누가 너한테 번역을 가르쳤어?`,
        `꽥! 명중! 폴리는 과자도 먹고 싶고 이기고도 싶어요!`,
      ],
      miss: [
        `풍덩! 번역은 완벽한데, {sq}에는 물고기만 있어요. 🐟`,
        `하하! 미역만 맞혔네!`,
        `좋은 단어, 틀린 바다. {sq}의 게들이 인사해요. 🦀`,
      ],
      sunk: [
        `적의 {ship} 침몰! 깃발을 올려요! 춤춰요!`,
        `안 돼! 내 소중한 {ship}! 그 배에 내 간식이 있었는데!`,
      ],
      misfire: [
        `대포가 막혔어요! "{word}" = "{answer}". 기억하세요, 선장님!`,
        `하! 네 대포는 젖은 단어로 가득해! (참고로 정답은 "{answer}"야.)`,
      ],
      enemyHit: [`하하! {sq} 명중이다!`, `{sq}에 물이 들어와요! 빨리, 빨리!`],
      enemyMiss: [
        `이런! {sq} 빗나갔어… 안대를 반대쪽 눈에 했네.`,
        `하! {sq}에는 물만 맞았어요. 거품뿐이에요!`,
      ],
      enemySunk: [`잘 가라, {ship}! 하하하!`, `우리 {ship}… 좋은 배였어요. 잘 가, 오랜 친구. 😢`],
      win: [`승리! 바다는 우리 거예요, 선장님! 어휘가 우리를 구했어요! 🎉`],
      lose: [`바다는 따개비 제독의 것이다! 단어를 공부하고 다시 와라, 풋내기야! 🏴‍☠️`],
    },
  },

  ar: {
    name: 'Arabic',
    crew: 'الببغاء بولي',
    foe: 'الأميرال برنقيل',
    ships: { Carrier: 'حاملة الطائرات', Battleship: 'البارجة', Submarine: 'الغواصة', Destroyer: 'المدمرة' },
    correct: 'صحيح!',
    grades: ['ممتاز!', 'جيد جدا!', 'جيد!', 'واصل التدريب!'],
    words: `كلب (kalb) = dog | عندي كلب. (ʿindī kalb.) = I have a dog. | الكلب صغير. (al-kalb ṣaghīr.) = The dog is small.
قطة (qiṭṭa) = cat | القطة تأكل السمك. (al-qiṭṭa taʾkul as-samak.) = The cat eats fish. | اسم قطتي لولو. (ism qiṭṭatī Lūlū.) = My cat's name is Lulu.
بيت (bayt) = house / home | بيتي كبير. (baytī kabīr.) = My house is big. | آكل في البيت. (ʾākul fī l-bayt.) = I eat at home.
كتاب (kitāb) = book | أقرأ كتابا. (ʾaqraʾ kitāban.) = I am reading a book. | الكتاب على الطاولة. (al-kitāb ʿalā ṭ-ṭāwila.) = The book is on the table.
ماء (māʾ) = water | أشرب الماء. (ʾashrab al-māʾ.) = I drink water. | الماء بارد. (al-māʾ bārid.) = The water is cold.
خبز (khubz) = bread | آكل الخبز مع الجبن. (ʾākul al-khubz maʿa l-jubn.) = I eat bread with cheese. | الخبز ساخن. (al-khubz sākhin.) = The bread is hot.
تفاحة (tuffāḥa) = apple | التفاحة حمراء. (at-tuffāḥa ḥamrāʾ.) = The apple is red. | آكل تفاحة كل يوم. (ʾākul tuffāḥa kull yawm.) = I eat an apple every day.
سيارة (sayyāra) = car | عند أبي سيارة جديدة. (ʿinda ʾabī sayyāra jadīda.) = My father has a new car. | السيارة سريعة جدا. (as-sayyāra sarīʿa jiddan.) = The car is very fast.
مدرسة (madrasa) = school | أذهب إلى المدرسة بالحافلة. (ʾadhhab ʾilā l-madrasa bi-l-ḥāfila.) = I go to school by bus. | مدرستي كبيرة. (madrasatī kabīra.) = My school is big.
معلم (muʿallim) = teacher | المعلم لطيف. (al-muʿallim laṭīf.) = The teacher is nice. | المعلم يتكلم العربية. (al-muʿallim yatakallam al-ʿarabiyya.) = The teacher speaks Arabic.
صديق (ṣadīq) = friend | صديقي اسمه أحمد. (ṣadīqī ismuhu ʾAḥmad.) = My friend's name is Ahmad. | ألعب كرة القدم مع صديقي. (ʾalʿab kurat al-qadam maʿa ṣadīqī.) = I play soccer with my friend.
عائلة (ʿāʾila) = family | عائلتي كبيرة. (ʿāʾilatī kabīra.) = My family is big. | آكل مع عائلتي. (ʾākul maʿa ʿāʾilatī.) = I eat with my family.
أم (ʾumm) = mother / mom | أمي طبيبة. (ʾummī ṭabība.) = My mother is a doctor. | أتكلم مع أمي. (ʾatakallam maʿa ʾummī.) = I talk with my mom.
أب (ʾab) = father / dad | أبي يعمل كثيرا. (ʾabī yaʿmal kathīran.) = My father works a lot. | أبي يطبخ يوم السبت. (ʾabī yaṭbukh yawm as-sabt.) = My father cooks on Saturday.
يوم (yawm) = day | اليوم يوم جميل. (al-yawm yawm jamīl.) = Today is a nice day. | أي يوم اليوم؟ (ʾayy yawm al-yawm?) = What day is today?
ليل (layl) = night | تصبح على خير! (tuṣbiḥ ʿalā khayr!) = Good night! | أقرأ في الليل. (ʾaqraʾ fī l-layl.) = I read at night.
أحمر (ʾaḥmar) = red | أحب اللون الأحمر. (ʾuḥibb al-lawn al-ʾaḥmar.) = I like the color red. | عندي قلم أحمر. (ʿindī qalam ʾaḥmar.) = I have a red pen.
أزرق (ʾazraq) = blue | السماء زرقاء. (as-samāʾ zarqāʾ.) = The sky is blue. | قميصي أزرق. (qamīṣī ʾazraq.) = My shirt is blue.
كبير (kabīr) = big / large | الفيل كبير. (al-fīl kabīr.) = The elephant is big. | عندي عائلة كبيرة. (ʿindī ʿāʾila kabīra.) = I have a big family.
صغير (ṣaghīr) = small / little | قطتي صغيرة. (qiṭṭatī ṣaghīra.) = My cat is small. | أسكن في مدينة صغيرة. (ʾaskun fī madīna ṣaghīra.) = I live in a small city.
سعيد (saʿīd) = happy | أنا سعيد اليوم. (ʾanā saʿīd al-yawm.) = I am happy today. | جدتي سعيدة. (jaddatī saʿīda.) = My grandmother is happy.
يأكل (yaʾkul) = to eat / eats | أحب أن آكل البيتزا. (ʾuḥibb ʾan ʾākul al-bītzā.) = I like to eat pizza. | ماذا تريد أن تأكل؟ (mādhā turīd ʾan taʾkul?) = What do you want to eat?
يشرب (yashrab) = to drink / drinks | أريد أن أشرب الماء. (ʾurīd ʾan ʾashrab al-māʾ.) = I want to drink water. | أحب أن أشرب الشاي. (ʾuḥibb ʾan ʾashrab ash-shāy.) = I like to drink tea.
يقرأ (yaqraʾ) = to read / reads | أحب أن أقرأ. (ʾuḥibb ʾan ʾaqraʾ.) = I like to read. | أريد أن أقرأ هذا الكتاب. (ʾurīd ʾan ʾaqraʾ hādhā l-kitāb.) = I want to read this book.`,
    lines: {
      setup: [`مرحبا يا قبطان! خبّئ سفننا جيدا. الأميرال برنقيل هناك… وهو يغش في الورق.`],
      start: [
        `ها ها! كل مربع في بحري يخبئ كلمة. لن تجد سفني أبدا!`,
        `اختر كلمة وترجمها صحيحا لتطلق المدفع! إذا أخطأت… لن يعمل المدفع.`,
      ],
      hit: [
        `بوم! إصابة في {sq}! مفرداتك أحدّ من السيف!`,
        `آآآه! سفينتي! من علّمك الترجمة هكذا؟`,
        `كاك! إصابة! بولي تريد بسكويتة ونصرا!`,
      ],
      miss: [
        `طرطشة! ترجمة ممتازة، لكن في {sq} يوجد سمك فقط. 🐟`,
        `ها ها! أصبت الأعشاب البحرية فقط!`,
        `كلمة جيدة، ماء خطأ. السرطانات في {sq} تسلّم عليك. 🦀`,
      ],
      sunk: [
        `أغرقنا {ship}! ارفعوا الأعلام! هيا نرقص!`,
        `لااا! {ship} الحبيبة! كانت وجباتي الخفيفة عليها!`,
      ],
      misfire: [
        `المدفع عالق! «{word}» معناها «{answer}». تذكّرها يا قبطان!`,
        `ها! مدفعك مليء بمفردات مبلولة! (الجواب «{answer}» بالمناسبة.)`,
      ],
      enemyHit: [`ها ها! أصبتك في {sq}!`, `الماء يدخل في {sq}! بسرعة، بسرعة!`],
      enemyMiss: [
        `تبًّا! أخطأت في {sq}… كانت عصابة العين على العين الخطأ.`,
        `ها! أصابوا الماء في {sq}. فقاعات فقط!`,
      ],
      enemySunk: [`وداعا، {ship}! ها ها ها!`, `{ship}… كانت سفينة جيدة. وداعا يا صديقتي القديمة. 😢`],
      win: [`النصر! البحر لنا يا قبطان! المفردات أنقذتنا! 🎉`],
      lose: [`البحر للأميرال برنقيل! ادرس كلماتك وارجع! 🏴‍☠️`],
    },
  },
};
