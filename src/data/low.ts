import { hear, off, ok, turn, words } from './make';
import type { Scene } from './types';

// 1・2 年。日本語はひらがなとカタカナだけで書く (漢字を使わない)
export const LOW: Scene[] = [
  {
    id: 'low-hello',
    course: 'low',
    title: 'あいさつ',
    titleEn: 'Hello!',
    goal: 'モコと えいごで あいさつが できる',
    art: '👋',
    words: words(`
      hello|こんにちは|👋
      hi|やあ|🙋
      good morning|おはよう|🌅
      good afternoon|こんにちは（ごご）|🌤️
      good night|おやすみ|🌙
      goodbye|さようなら|🚪
      thank you|ありがとう|💐
      sorry|ごめんね|🙇
      please|おねがい|🙏
      yes|はい|⭕
      no|いいえ|❌
      smile|えがお|😊
      friend|ともだち|🧑‍🤝‍🧑
      teacher|せんせい|🧑‍🏫
      school|がっこう|🏫
    `),
    listen: [
      hear('Good morning!', 'おはよう！', 'good morning'),
      hear('Good night.', 'おやすみ。', 'good night'),
      hear('Thank you!', 'ありがとう！', 'thank you'),
      hear('You are my friend.', 'きみは ともだちだよ。', 'friend'),
    ],
    talk: [
      turn('wave', 'Hello!', 'こんにちは！',
        ok('Hello!', 'こんにちは！', '👋', 'Nice smile!', 'いい えがおだね！'),
        ok('Hi!', 'やあ！', '🙋', 'Hi, hi!', 'やあ、やあ！'),
        off('Good night.', 'おやすみ。', '🌙')),
      turn('idle', "I'm Moko. Are you my friend?", 'ぼくは モコ。ともだちに なってくれる？',
        ok('Yes!', 'はい！', '⭕', "Yay! I'm happy!", 'わあい！ うれしいな！'),
        ok('Yes, please!', 'うん、おねがい！', '🙏', 'Thank you, friend!', 'ありがとう、ともだち！'),
        off('Goodbye.', 'さようなら。', '🚪')),
      turn('happy', 'This is for you.', 'これ、きみに あげる。',
        ok('Thank you!', 'ありがとう！', '💐', "You're welcome!", 'どういたしまして！'),
        ok('Wow! Thank you!', 'わあ！ ありがとう！', '🤩', "You're welcome!", 'どういたしまして！'),
        off('Good morning.', 'おはよう。', '🌅')),
      turn('wave', 'Goodbye! See you!', 'さようなら！ またね！',
        ok('Goodbye!', 'さようなら！', '🚪', 'Bye-bye!', 'ばいばい！'),
        ok('See you!', 'またね！', '👋', 'See you soon!', 'また すぐ あおうね！'),
        off('Sorry.', 'ごめんね。', '🙇')),
    ],
    trace: ['hi', 'yes'],
    build: [],
    culture: {
      kind: 'world',
      title: 'せかいの あいさつ',
      body: 'あいさつの しかたは いろいろ。にほんでは おじぎを するね。あくしゅを する くにや、ハグを する くにも あるよ。ことばも ちがうんだ。',
      says: [
        { text: 'Bonjour!', ja: 'ボンジュール（フランスご）', lang: 'fr-FR' },
        { text: '你好!', ja: 'ニーハオ（ちゅうごくご）', lang: 'zh-CN' },
        { text: '¡Hola!', ja: 'オラ（スペインご）', lang: 'es-ES' },
      ],
    },
  },
  {
    id: 'low-name',
    course: 'low',
    title: 'なまえ',
    titleEn: "What's your name?",
    goal: 'どうぶつに なりきって なまえを いえる',
    art: '🐑',
    words: words(`
      name|なまえ|📛
      sheep|ひつじ|🐑
      cat|ねこ|🐱
      dog|いぬ|🐶
      rabbit|うさぎ|🐰
      bear|くま|🐻
      bird|とり|🐦
      fish|さかな|🐟
      lion|ライオン|🦁
      pig|ぶた|🐷
      frog|かえる|🐸
      monkey|さる|🐵
      elephant|ぞう|🐘
      panda|パンダ|🐼
      baby|あかちゃん|👶
      mouse|ねずみ|🐭
    `),
    listen: [
      hear("I'm a cat.", 'わたしは ねこ。', 'cat'),
      hear("I'm a big elephant.", 'ぼくは おおきな ぞう。', 'elephant'),
      hear("Hello! I'm a rabbit.", 'こんにちは！ わたしは うさぎ。', 'rabbit'),
      hear("I'm a little frog.", 'ぼくは ちいさな かえる。', 'frog'),
    ],
    talk: [
      turn('wave', "Baa! I'm a sheep. And you?", 'めえ！ ぼくは ひつじ。きみは？',
        ok("I'm a cat.", 'わたしは ねこ。', '🐱', 'Meow! Hello, cat!', 'にゃあ！ こんにちは、ねこさん！'),
        ok("I'm a dog.", 'わたしは いぬ。', '🐶', 'Woof! Hello, dog!', 'わん！ こんにちは、いぬさん！'),
        ok("I'm a lion.", 'わたしは ライオン。', '🦁', 'Wow! A lion! Hello!', 'わっ！ ライオンだ！ こんにちは！')),
      turn('idle', "My name is Moko. What's your name?", 'ぼくの なまえは モコ。きみの なまえは？',
        ok('My name is Coco.', 'わたしの なまえは ココ。', '📛', 'Hi, Coco! Nice name!', 'やあ、ココ！ いい なまえだね！'),
        ok('My name is Leo.', 'わたしの なまえは レオ。', '📛', 'Hi, Leo! Cool name!', 'やあ、レオ！ かっこいい なまえだね！'),
        off('Thank you.', 'ありがとう。', '💐')),
      turn('happy', 'Nice to meet you!', 'はじめまして！ よろしくね！',
        ok('Nice to meet you, too!', 'こちらこそ よろしくね！', '🤝', "Let's be friends!", 'ともだちに なろう！'),
        ok('Hi, Moko!', 'やあ、モコ！', '🙋', 'Hi! I like you!', 'やあ！ きみが すきだよ！'),
        off('Good night.', 'おやすみ。', '🌙')),
    ],
    trace: ['cat', 'dog'],
    build: [],
    culture: {
      kind: 'world',
      title: 'どうぶつの なきごえ',
      body: 'おなじ ひつじの こえでも、にほんごでは「めえ」、えいごでは「baa（バー）」。Baable の なまえは、この baa から できたよ。',
      says: [
        { text: 'Baa!', ja: 'めえ！（ひつじ）' },
        { text: 'Woof!', ja: 'わん！（いぬ）' },
        { text: 'Meow!', ja: 'にゃあ！（ねこ）' },
      ],
    },
  },
  {
    id: 'low-color',
    course: 'low',
    title: 'いろ',
    titleEn: 'Colors',
    goal: 'すきな いろを つたえられる',
    art: '🌈',
    words: words(`
      red|あか|#e2483d
      blue|あお|#3f7fd6
      yellow|きいろ|#f6cf3a
      green|みどり|#4fa65b
      pink|ピンク|#f39ab5
      white|しろ|#ffffff
      black|くろ|#15181a
      orange|オレンジいろ|#ef8b2c
      purple|むらさき|#8a5bb8
      brown|ちゃいろ|#8a5a35
      rainbow|にじ|🌈
      sun|たいよう|☀️
      flower|はな|🌷
      leaf|はっぱ|🍃
      cherry|さくらんぼ|🍒
      snow|ゆき|❄️
    `),
    listen: [
      hear('Red!', 'あか！', 'red'),
      hear('I like blue.', 'あおが すき。', 'blue'),
      hear('It is a yellow star.', 'きいろい ほしだよ。', 'yellow'),
      hear('Look! A rainbow!', 'みて！ にじだよ！', 'rainbow'),
    ],
    talk: [
      turn('idle', 'I like green. What color do you like?', 'ぼくは みどりが すき。きみは なにいろが すき？',
        ok('I like red.', 'あかが すき。', '#e2483d', 'Red! Like a cherry!', 'あか！ さくらんぼみたいだね！'),
        ok('I like blue.', 'あおが すき。', '#3f7fd6', 'Blue! Like the sky!', 'あお！ そらみたいだね！'),
        ok('I like yellow.', 'きいろが すき。', '#f6cf3a', 'Yellow! Like the sun!', 'きいろ！ おひさまみたいだね！')),
      turn('tilt', 'What color is the snow?', 'ゆきは なにいろ？',
        ok("It's white.", 'しろだよ。', '#ffffff', 'Yes! White, like me!', 'そう！ ぼくと おなじ しろ！'),
        off("It's black.", 'くろだよ。', '#15181a'),
        off("It's green.", 'みどりだよ。', '#4fa65b')),
      turn('happy', 'A flower for me! What color?', 'ぼくに おはなを くれるの？ なにいろ？',
        ok('Pink!', 'ピンク！', '#f39ab5', 'So pretty! Thank you!', 'とっても きれい！ ありがとう！'),
        ok('Purple!', 'むらさき！', '#8a5bb8', 'So cool! Thank you!', 'とっても すてき！ ありがとう！'),
        ok('Orange!', 'オレンジいろ！', '#ef8b2c', 'So bright! Thank you!', 'とっても あかるいね！ ありがとう！')),
    ],
    trace: ['red', 'blue'],
    build: [],
    culture: {
      kind: 'world',
      title: 'おひさまは なにいろ？',
      body: 'えを かくとき、にほんでは おひさまを あかで ぬる ひとが おおいよ。きいろで ぬる ひとが おおい くにも たくさん あるんだ。きみは なにいろで ぬる？',
      says: [
        { text: 'A red sun.', ja: 'あかい おひさま' },
        { text: 'A yellow sun.', ja: 'きいろい おひさま' },
      ],
    },
  },
  {
    id: 'low-like',
    course: 'low',
    title: 'すきなもの',
    titleEn: 'I like apples!',
    goal: 'すきな たべものを つたえられる',
    art: '🍎',
    words: words(`
      apple|りんご|🍎
      banana|バナナ|🍌
      strawberry|いちご|🍓
      grapes|ぶどう|🍇
      melon|メロン|🍈
      peach|もも|🍑
      lemon|レモン|🍋
      cake|ケーキ|🍰
      ice cream|アイスクリーム|🍨
      candy|あめ|🍬
      chocolate|チョコレート|🍫
      milk|ぎゅうにゅう|🥛
      juice|ジュース|🧃
      egg|たまご|🥚
      bread|パン|🍞
      like|すき|💛
    `),
    listen: [
      hear('I like apples.', 'りんごが すき。', 'apple'),
      hear('I like ice cream.', 'アイスクリームが すき。', 'ice cream'),
      hear('Milk, please.', 'ぎゅうにゅうを ください。', 'milk'),
      hear("I don't like lemons.", 'レモンは すきじゃない。', 'lemon'),
    ],
    talk: [
      turn('idle', 'Do you like apples?', 'りんごは すき？',
        ok('Yes, I do.', 'うん、すき。', '⭕', 'Me, too! Yum!', 'ぼくも！ おいしいよね！'),
        ok("No, I don't.", 'ううん、すきじゃない。', '❌', 'I see. Thank you!', 'そうなんだ。おしえてくれて ありがとう！'),
        off("I'm a cat.", 'わたしは ねこ。', '🐱')),
      turn('tilt', 'What do you like?', 'なにが すき？',
        ok('I like bananas.', 'バナナが すき。', '🍌', 'Bananas! Good!', 'バナナ！ いいね！'),
        ok('I like cake.', 'ケーキが すき。', '🍰', 'Cake! Sweet!', 'ケーキ！ あまいね！'),
        ok('I like chocolate.', 'チョコレートが すき。', '🍫', 'Chocolate! Great!', 'チョコレート！ さいこう！')),
      turn('happy', "Let's eat! Juice or milk?", 'たべよう！ ジュースと ぎゅうにゅう、どっち？',
        ok('Juice, please.', 'ジュースを ください。', '🧃', 'Here you are!', 'はい、どうぞ！'),
        ok('Milk, please.', 'ぎゅうにゅうを ください。', '🥛', 'Here you are!', 'はい、どうぞ！'),
        off('Goodbye.', 'さようなら。', '🚪')),
    ],
    trace: ['egg', 'milk'],
    build: [],
    culture: {
      kind: 'japan',
      title: 'おつきみ',
      body: 'あきの まるい つきを みる、にほんの ぎょうじだよ。おだんごや すすきを かざるんだ。おだんごは えいごでも「dango」で つたえられるよ。',
      says: [
        { text: 'I like dango.', ja: 'おだんごが すき。' },
        { text: 'Look at the moon!', ja: 'つきを みて！' },
      ],
    },
  },
  {
    id: 'low-class',
    course: 'low',
    title: 'きょうしつの えいご',
    titleEn: 'Stand up!',
    goal: 'えいごを きいて からだを うごかせる',
    art: '🙌',
    words: words(`
      stand up|たつ|🧍
      sit down|すわる|🪑
      walk|あるく|🚶
      run|はしる|🏃
      jump|とぶ|🦘
      stop|とまる|🛑
      look|みる|👀
      listen|きく|👂
      open|ひらく|📖
      close|とじる|📕
      clap|てを たたく|👏
      sing|うたう|🎤
      draw|えを かく|🖍️
      write|じを かく|✏️
      hand|て|🖐️
      book|ほん|📚
    `),
    listen: [
      hear('Stand up, please.', 'たってください。', 'stand up'),
      hear('Open your book.', 'ほんを ひらいて。', 'open', { others: ['clap', 'run', 'stop', 'sing'] }),
      hear('Clap your hands!', 'てを たたいて！', 'clap', { others: ['open', 'walk', 'write', 'stop'] }),
      hear("Let's jump!", 'ジャンプしよう！', 'jump'),
    ],
    talk: [
      turn('idle', "Let's play! Are you ready?", 'あそぼう！ じゅんびは いい？',
        ok("Yes! I'm ready!", 'うん！ いいよ！', '🙌', "Good! Let's go!", 'よし！ いくよ！'),
        ok('One minute, please.', 'ちょっと まってね。', '✋', 'OK! ... Now, ready!', 'わかった！ …… さあ、じゅんび できたね！'),
        off('Good night.', 'おやすみ。', '🌙')),
      turn('happy', 'Show me! Jump!', 'やってみせて！ ジャンプ！',
        ok('Jump, jump!', 'ぴょん、ぴょん！', '🦘', 'Wow! So high!', 'わあ！ たかい！'),
        off('Sit down.', 'すわる。', '🪑'),
        off('Sing a song.', 'うたを うたう。', '🎤')),
      turn('tilt', 'Now you say, I do!', 'こんどは きみが いって。ぼくが やるよ！',
        ok('Clap your hands!', 'てを たたいて！', '👏', 'Clap, clap, clap!', 'ぱち、ぱち、ぱち！'),
        ok('Run, Moko!', 'はしって、モコ！', '🏃', 'Run, run, run!', 'たったったっ！'),
        ok('Sing, Moko!', 'うたって、モコ！', '🎤', 'La, la, baa!', 'らら、めえ！')),
      turn('nod', 'Good job! Please sit down.', 'じょうず！ すわってね。',
        ok('OK!', 'はい！', '🪑', 'You are great!', 'きみは すごい！'),
        ok('Thank you!', 'ありがとう！', '💐', "You're welcome!", 'どういたしまして！')),
    ],
    trace: ['run', 'jump'],
    build: [],
    culture: {
      kind: 'world',
      title: '「おいで」の てまねき',
      body: 'にほんでは、てのひらを したに むけて「おいで」と するね。アメリカなどでは、てのひらを うえに むけるよ。おなじ きもちでも、しぐさが ちがうんだ。',
      says: [{ text: 'Come here, please.', ja: 'こっちに おいで。' }],
    },
  },
  {
    id: 'low-play',
    course: 'low',
    title: 'あそび',
    titleEn: "Let's play!",
    goal: 'いっしょに あそぼうと さそえる',
    art: '🪁',
    words: words(`
      play|あそぶ|🤸
      ball|ボール|🏐
      kite|たこ|🪁
      bike|じてんしゃ|🚲
      blocks|つみき|🧱
      doll|にんぎょう|🪆
      cards|トランプ|🃏
      puzzle|パズル|🧩
      game|ゲーム|🎮
      rock|グー|✊
      scissors|チョキ|✌️
      paper|パー|✋
      park|こうえん|🌳
      slide|すべりだい|🛝
      together|いっしょに|👫
      winner|かった ひと|🏆
    `),
    listen: [
      hear("Let's play cards.", 'トランプで あそぼう。', 'cards'),
      hear('I have a kite.', 'たこを もっているよ。', 'kite'),
      hear("Let's go to the park.", 'こうえんに いこう。', 'park'),
      hear('It is my bike.', 'ぼくの じてんしゃだよ。', 'bike'),
    ],
    talk: [
      turn('wave', "Hi! Let's play!", 'やあ！ あそぼう！',
        ok("Yes, let's!", 'うん、あそぼう！', '👫', 'Yay!', 'わあい！'),
        ok('OK! What game?', 'いいよ！ なにする？', '🤔', 'Good question!', 'いい しつもんだね！'),
        off('Good morning.', 'おはよう。', '🌅')),
      turn('tilt', 'What do you want to play?', 'なにで あそびたい？',
        ok("Let's fly a kite!", 'たこを あげよう！', '🪁', 'Up, up, up!', 'たかく、たかく！'),
        ok("Let's play ball!", 'ボールで あそぼう！', '🏐', 'OK! Catch!', 'よし！ それっ！'),
        ok("Let's do a puzzle!", 'パズルを しよう！', '🧩', 'I like puzzles!', 'パズル、だいすき！')),
      turn('happy', 'Rock, scissors, paper! One, two, three! I have scissors!', 'じゃんけん！ いち、に、さん！ ぼくは チョキ！',
        ok('I have rock!', 'わたしは グー！', '✊', 'Oh! You are the winner!', 'わあ！ きみの かち！'),
        ok('I have paper!', 'わたしは パー！', '✋', 'I win! Good game!', 'ぼくの かち！ たのしかったね！'),
        ok('I have scissors!', 'わたしも チョキ！', '✌️', 'Same! Good game!', 'あいこだね！ たのしかったね！')),
    ],
    trace: ['ball', 'kite'],
    build: [],
    culture: {
      kind: 'japan',
      title: 'おしょうがつの あそび',
      body: 'たこあげ、こままわし、かるた。むかしから つづく にほんの あそびだよ。モコにも おしえてあげてね。',
      says: [
        { text: "Let's play karuta!", ja: 'かるたで あそぼう！' },
        { text: "Let's fly a kite!", ja: 'たこを あげよう！' },
      ],
    },
  },
];
