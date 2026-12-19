import { hear, off, ok, turn, words } from './make';
import type { Scene } from './types';

// 5・6 年。3〜5 往復の会話と、短い文の読み書き。漢字には、かならずふりがなをつける
export const HIGH: Scene[] = [
  {
    id: 'high-me',
    course: 'high',
    title: '自己紹介(じこしょうかい)',
    titleEn: 'Nice to meet you.',
    goal: '自分(じぶん)のことを伝(つた)え、相手(あいて)のことも聞(き)ける',
    art: '🤝',
    words: words(`
      birthday|誕生日(たんじょうび)|🎂
      spring|春(はる)|🌸
      summer|夏(なつ)|🌻
      fall|秋(あき)|🍁
      winter|冬(ふゆ)|⛄
      baseball|野球(やきゅう)|⚾
      soccer|サッカー|⚽
      tennis|テニス|🎾
      basketball|バスケットボール|🏀
      badminton|バドミントン|🏸
      table tennis|卓球(たっきゅう)|🏓
      piano|ピアノ|🎹
      guitar|ギター|🎸
      violin|バイオリン|🎻
      dance|おどる|💃
      cook|料理(りょうり)する|🍳
    `),
    listen: [
      hear("Hi, I'm Emma. I'm from Australia. I like tennis.", 'こんにちは、エマです。オーストラリア出身(しゅっしん)です。テニスがすきです。', 'tennis', { q: 'エマがすきなものは？' }),
      hear('My birthday is in August. I like summer.', '誕生日(たんじょうび)は8月(がつ)です。夏(なつ)がすきです。', 'summer', { q: 'すきな季節(きせつ)は？', others: ['spring', 'fall', 'winter'] }),
      hear("I can play the guitar. I can't play the piano.", 'ギターがひけます。ピアノはひけません。', 'guitar', { q: 'ひける楽器(がっき)は？', others: ['piano', 'violin'] }),
      hear("I don't play soccer. I play table tennis on Sundays.", 'サッカーはしません。日曜日(にちようび)に卓球(たっきゅう)をします。', 'table tennis', { q: '日曜日(にちようび)にすることは？', others: ['soccer', 'tennis', 'baseball'] }),
    ],
    talk: [
      turn('wave', 'Hello, my name is Moko. Nice to meet you.', 'こんにちは、モコです。はじめまして。',
        ok('Nice to meet you, too.', 'こちらこそ、はじめまして。', '🤝', "I'm happy to meet you!", '会(あ)えてうれしいな！'),
        ok("Hi, Moko. I'm from Japan.", 'やあ、モコ。わたしは日本(にほん)出身(しゅっしん)です。', '🗾', 'Japan! I like Japan!', '日本(にほん)！ ぼくは日本(にほん)がすきだよ！'),
        off('See you tomorrow.', 'また明日(あした)。', '👋')),
      turn('idle', 'What sport do you like?', 'どんなスポーツがすき？',
        ok('I like soccer.', 'サッカーがすきです。', '⚽', 'Soccer! Are you a good player?', 'サッカー！ 上手(じょうず)なの？'),
        ok('I like badminton.', 'バドミントンがすきです。', '🏸', 'Badminton! So fast!', 'バドミントン！ とても速(はや)いよね！'),
        ok("I don't like sports. I like music.", 'スポーツは苦手(にがて)です。音楽(おんがく)がすきです。', '🎵', 'Music! Me, too!', '音楽(おんがく)！ ぼくもすき！'),
        off("It's in March.", '3月(がつ)です。', '📅')),
      turn('tilt', 'What can you do?', 'どんなことができる？',
        ok('I can cook.', '料理(りょうり)ができます。', '🍳', 'Wow! Please cook for me!', 'わあ！ ぼくにも作(つく)って！'),
        ok('I can dance.', 'おどれます。', '💃', "Great! Let's dance!", 'すごい！ いっしょにおどろう！'),
        ok('I can play the piano.', 'ピアノがひけます。', '🎹', 'Cool! I want to listen!', 'かっこいい！ 聞(き)いてみたいな！')),
      turn('happy', 'Do you have a question for me?', 'ぼくに質問(しつもん)はある？',
        ok('When is your birthday?', '誕生日(たんじょうび)はいつ？', '🎂', "It's in spring. I love flowers!", '春(はる)だよ。花(はな)が大(だい)すき！'),
        ok('What do you like?', '何(なに)がすき？', '💛', 'I like talking with you!', 'きみと話(はな)すのがすき！'),
        off("I'm from Japan.", '日本(にほん)出身(しゅっしん)です。', '🗾')),
    ],
    trace: ['soccer', 'spring'],
    build: [
      { en: 'My birthday is in May.', ja: 'わたしの誕生日(たんじょうび)は5月(がつ)です。' },
      { en: 'I can play the piano.', ja: 'わたしはピアノがひけます。' },
    ],
    culture: {
      kind: 'world',
      title: '世界(せかい)のあいさつ',
      body: 'インドでは、胸(むね)の前(まえ)で手(て)を合(あ)わせて「ナマステ」とあいさつすることがあるよ。握手(あくしゅ)やハグが苦手(にがて)な人(ひと)もいるから、相手(あいて)に合(あ)わせるのが大切(たいせつ)だね。',
      says: [
        { text: 'नमस्ते', ja: 'ナマステ（ヒンディー語(ご)）', lang: 'hi-IN' },
        { text: '안녕하세요', ja: 'アンニョンハセヨ（韓国(かんこく)・朝鮮語(ちょうせんご)）', lang: 'ko-KR' },
        { text: 'Nice to meet you.', ja: 'はじめまして。' },
      ],
    },
  },
  {
    id: 'high-day',
    course: 'high',
    title: '一日(いちにち)の生活(せいかつ)',
    titleEn: 'What time do you get up?',
    goal: '毎日(まいにち)の生活(せいかつ)を伝(つた)え合(あ)える',
    art: '⏰',
    words: words(`
      get up|起(お)きる|⏰
      eat breakfast|朝(あさ)ごはんを食(た)べる|🥐
      brush my teeth|歯(は)をみがく|🪥
      wash my face|顔(かお)をあらう|🧼
      go to school|学校(がっこう)へ行(い)く|🎒
      go home|家(いえ)に帰(かえ)る|🏠
      do my homework|宿題(しゅくだい)をする|📝
      walk the dog|犬(いぬ)の散歩(さんぽ)をする|🐕
      wash the dishes|食器(しょっき)をあらう|🍽️
      clean my room|部屋(へや)をそうじする|🧹
      watch TV|テレビを見(み)る|📺
      take a bath|おふろに入(はい)る|🛁
      go to bed|ねる|🛌
      always|いつも|t:●●●●
      usually|たいてい|t:●●●○
      sometimes|ときどき|t:●●○○
      never|まったくしない|t:○○○○
    `),
    listen: [
      hear('I usually get up at six. Then I walk the dog.', 'たいてい6時(じ)に起(お)きます。それから犬(いぬ)の散歩(さんぽ)をします。', 'walk the dog', { q: '起(お)きたあとにすることは？' }),
      hear('I do my homework before dinner.', '夕(ゆう)ごはんの前(まえ)に宿題(しゅくだい)をします。', 'do my homework', { q: '夕(ゆう)ごはんの前(まえ)にすることは？' }),
      hear('I sometimes wash the dishes.', 'ときどき食器(しょっき)をあらいます。', 'sometimes', { q: 'どのくらいするかな？', others: ['always', 'usually', 'never'] }),
      hear("I don't watch TV on Mondays. I clean my room.", '月曜日(げつようび)はテレビを見(み)ません。部屋(へや)をそうじします。', 'clean my room', { q: '月曜日(げつようび)にすることは？', others: ['watch TV', 'take a bath', 'go home'] }),
    ],
    talk: [
      turn('wave', 'Good morning! What time do you get up?', 'おはよう！ 何時(なんじ)に起(お)きるの？',
        ok('I usually get up at six.', 'たいてい6時(じ)に起(お)きます。', 'c:6:00', 'Six! So early!', '6時(じ)！ 早(はや)いね！'),
        ok('I get up at seven thirty.', '7時(じ)30分(ぷん)に起(お)きます。', 'c:7:30', 'I see. Sleep is important!', 'なるほど。ねるのは大事(だいじ)だよね！'),
        off('I go to bed at nine.', '9時(じ)にねます。', '🛌')),
      turn('tilt', 'What do you do after school?', '放課後(ほうかご)は何(なに)をするの？',
        ok('I always do my homework.', 'いつも宿題(しゅくだい)をします。', '📝', 'Always? You are great!', 'いつも？ すごいね！'),
        ok('I play with my friends.', '友(とも)だちと遊(あそ)びます。', '👫', 'That sounds fun!', '楽(たの)しそう！'),
        ok('I sometimes read books.', 'ときどき本(ほん)を読(よ)みます。', '📚', 'Nice! What book do you like?', 'いいね！ どんな本(ほん)がすき？'),
        off('I eat breakfast.', '朝(あさ)ごはんを食(た)べます。', '🥐')),
      turn('idle', 'Do you help at home?', '家(いえ)でお手伝(てつだ)いはする？',
        ok('Yes. I wash the dishes.', 'はい。食器(しょっき)をあらいます。', '🍽️', 'Your family is happy!', '家族(かぞく)もうれしいね！'),
        ok('Yes. I take out the garbage.', 'はい。ごみを出(だ)します。', '🗑️', 'Good job!', 'えらいね！'),
        ok('Sometimes. I clean the bath.', 'ときどき。おふろをそうじします。', '🛁', 'A clean bath! I love it!', 'きれいなおふろ！ いいね！')),
      turn('happy', 'Ask me about my day!', 'ぼくの一日(いちにち)についても聞(き)いて！',
        ok('What time do you go to bed?', '何時(なんじ)にねるの？', '🛌', 'At eight. I count sheep! One, two...', '8時(じ)だよ。ひつじを数(かぞ)えるんだ！ 1、2……'),
        ok('What do you eat for breakfast?', '朝(あさ)ごはんは何(なに)を食(た)べるの？', '🥐', 'I eat grass. Green and fresh!', '草(くさ)を食(た)べるよ。緑(みどり)で新(あたら)しいの！'),
        off('I get up at seven.', '7時(じ)に起(お)きます。', 'c:7:00')),
    ],
    trace: ['get up', 'always'],
    build: [
      { en: 'I usually get up at six.', ja: 'わたしはたいてい6時(じ)に起(お)きます。' },
      { en: 'What time do you go to bed?', ja: '何時(なんじ)にねますか？' },
    ],
    culture: {
      kind: 'world',
      title: '新学期(しんがっき)はいつ？',
      body: '日本(にほん)の学校(がっこう)は4月(がつ)に始(はじ)まるね。アメリカでは8月(がつ)か9月(がつ)ごろ、オーストラリアでは1月(がつ)の終(お)わりから2月(がつ)ごろに始(はじ)まるよ。',
      says: [{ text: 'Our school year starts in April.', ja: 'わたしたちの学年(がくねん)は4月(がつ)に始(はじ)まります。' }],
    },
  },
  {
    id: 'high-order',
    course: 'high',
    title: '注文(ちゅうもん)と値段(ねだん)',
    titleEn: 'What would you like?',
    goal: 'ていねいに注文(ちゅうもん)し、値段(ねだん)を聞(き)ける',
    art: '📋',
    words: words(`
      steak|ステーキ|🥩
      fried chicken|フライドチキン|🍗
      hot dog|ホットドッグ|🌭
      pancakes|パンケーキ|🥞
      rice ball|おにぎり|🍙
      popcorn|ポップコーン|🍿
      coffee|コーヒー|☕
      drink|飲(の)み物(もの)|🥤
      menu|メニュー|📋
      sweet|あまい|🍯
      spicy|からい|🌶️
      salty|しょっぱい|🧂
      sour|すっぱい|🍋
      one hundred|100|t:100
      three hundred|300|t:300
      nine hundred|900|t:900
      one thousand|1000|t:1000
    `),
    listen: [
      hear("I'd like pancakes, please.", 'パンケーキをお願(ねが)いします。', 'pancakes', { q: '注文(ちゅうもん)したものは？', others: ['steak', 'hot dog', 'popcorn', 'rice ball'] }),
      hear("The steak is nine hundred yen.", 'ステーキは900円(えん)です。', 'nine hundred', { q: 'いくらかな？', others: ['one hundred', 'three hundred', 'one thousand'] }),
      hear("Be careful! This curry is very spicy.", '気(き)をつけて！ このカレーはとてもからいよ。', 'spicy', { q: 'どんな味(あじ)かな？', others: ['sweet', 'salty', 'sour'] }),
      hear("I don't want coffee. I'd like a hot dog.", 'コーヒーはいりません。ホットドッグをお願(ねが)いします。', 'hot dog', { q: 'ほしいものは？', others: ['coffee', 'steak', 'fried chicken'] }),
    ],
    talk: [
      turn('wave', 'Welcome to Cafe Moko! What would you like?', 'カフェ・モコへようこそ！ 何(なに)になさいますか？',
        ok("I'd like pancakes, please.", 'パンケーキをお願(ねが)いします。', '🥞', 'Pancakes! Very sweet!', 'パンケーキですね！ とてもあまいですよ！'),
        ok("I'd like fried chicken, please.", 'フライドチキンをお願(ねが)いします。', '🍗', 'Fried chicken! Good choice!', 'フライドチキンですね！ いいですね！'),
        ok("I'd like a steak, please.", 'ステーキをお願(ねが)いします。', '🥩', 'A steak! Very big!', 'ステーキですね！ とても大(おお)きいですよ！'),
        off("I'm from Brazil.", 'ブラジル出身(しゅっしん)です。', '🌎')),
      turn('tilt', 'Anything to drink?', 'お飲(の)み物(もの)はいかがですか？',
        ok('Orange juice, please.', 'オレンジジュースをお願(ねが)いします。', '🧃', 'Sure!', 'かしこまりました！'),
        ok('Tea, please.', 'お茶(ちゃ)をお願(ねが)いします。', '🍵', 'Sure!', 'かしこまりました！'),
        ok('No, thank you.', 'いいえ、けっこうです。', '🙅', 'All right!', 'わかりました！')),
      turn('idle', 'OK! Is that all?', 'はい！ 以上(いじょう)でよろしいですか？',
        ok('Yes. How much is it?', 'はい。いくらですか？', '💴', "It's nine hundred yen, please.", '900円(えん)です。'),
        ok("That's all. How much?", '以上(いじょう)です。いくらですか？', '💴', "It's nine hundred yen, please.", '900円(えん)です。'),
        off('How old are you?', '何(なん)さいですか？', '🎂')),
      turn('happy', 'Here you are. Enjoy!', 'お待(ま)たせしました。めしあがれ！',
        ok("Thank you. It's delicious!", 'ありがとう。とてもおいしいです！', '😋', 'I am so happy!', 'とてもうれしいです！'),
        ok('Excuse me. A spoon, please.', 'すみません。スプーンをください。', '🥄', 'Oh, sorry! Here you are!', 'あっ、ごめんなさい！ どうぞ！'),
        off('Turn left.', '左(ひだり)に曲(ま)がって。', '⬅️')),
    ],
    trace: ['menu', 'sweet'],
    build: [
      { en: "I'd like pancakes, please.", ja: 'パンケーキをお願(ねが)いします。' },
      { en: 'How much is the steak?', ja: 'ステーキはいくらですか？' },
    ],
    culture: {
      kind: 'world',
      title: 'チップの習慣(しゅうかん)',
      body: 'アメリカのレストランなどでは、料理(りょうり)の代金(だいきん)のほかに、お店(みせ)の人(ひと)へ「チップ」をわたす習慣(しゅうかん)があるよ。日本(にほん)では、ふつうはわたさないね。',
      says: [
        { text: 'This is for you.', ja: 'これをどうぞ。' },
        { text: 'Thank you for your help.', ja: '助(たす)けてくれてありがとう。' },
      ],
    },
  },
  {
    id: 'high-way',
    course: 'high',
    title: '道案内(みちあんない)',
    titleEn: 'Where is the station?',
    goal: '町(まち)で道(みち)を案内(あんない)できる',
    art: '🗺️',
    words: words(`
      station|駅(えき)|🚉
      hospital|病院(びょういん)|🏥
      post office|郵便局(ゆうびんきょく)|🏤
      police station|警察署(けいさつしょ)|🚓
      fire station|消防署(しょうぼうしょ)|🚒
      bank|銀行(ぎんこう)|🏦
      convenience store|コンビニ|🏪
      hotel|ホテル|🏨
      shrine|神社(じんじゃ)|⛩️
      bus stop|バス停(てい)|🚏
      zoo|動物園(どうぶつえん)|🦓
      museum|博物館(はくぶつかん)|🏛️
      amusement park|遊園地(ゆうえんち)|🎡
      castle|城(しろ)|🏯
      bridge|橋(はし)|🌉
      traffic light|信号(しんごう)|🚥
    `),
    listen: [
      hear('Where is the post office?', '郵便局(ゆうびんきょく)はどこですか？', 'post office', { q: 'さがしている場所(ばしょ)は？' }),
      hear('Go straight and turn right. You can see the hospital on your left.', 'まっすぐ行(い)って右(みぎ)に曲(ま)がってください。左(ひだり)に病院(びょういん)が見(み)えます。', 'hospital', { q: '見(み)えてくるものは？' }),
      hear('Turn left at the traffic light. The zoo is by the bridge.', '信号(しんごう)で左(ひだり)に曲(ま)がってください。動物園(どうぶつえん)は橋(はし)のそばです。', 'traffic light', { q: '曲(ま)がる場所(ばしょ)は？', others: ['zoo', 'bridge', 'bus stop'] }),
      hear("It's not a hotel. It's a castle!", 'ホテルではありません。お城(しろ)です！', 'castle', { q: '本当(ほんとう)は何(なに)かな？', others: ['hotel', 'museum', 'shrine'] }),
    ],
    talk: [
      turn('tilt', 'Excuse me. Where is the station?', 'すみません。駅(えき)はどこですか？',
        ok('Go straight for two blocks.', '2ブロックまっすぐ行(い)ってください。', '⬆️', 'Two blocks. I see.', '2ブロックですね。なるほど。'),
        ok('Turn right at the bank.', '銀行(ぎんこう)で右(みぎ)に曲(ま)がってください。', '➡️', 'Right at the bank. I see.', '銀行(ぎんこう)で右(みぎ)ですね。なるほど。'),
        off("It's nine hundred yen.", '900円(えん)です。', '💴')),
      turn('idle', 'Sorry? One more time, please.', 'えっと、もう一度(いちど)お願(ねが)いします。',
        ok('Sure. I can draw a map.', 'もちろん。地図(ちず)をかきますね。', '🗺️', 'A map! You are so kind!', '地図(ちず)！ とても親切(しんせつ)ですね！'),
        ok("OK. Let's go together.", 'はい。いっしょに行(い)きましょう。', '👫', 'Really? Thank you!', '本当(ほんとう)？ ありがとう！'),
        off('I like trains.', '電車(でんしゃ)がすきです。', '🚃')),
      turn('happy', 'Oh, I can see a red gate! What is it?', 'あっ、赤(あか)い門(もん)が見(み)える！ あれは何(なん)ですか？',
        ok("It's a shrine.", '神社(じんじゃ)です。', '⛩️', "It's beautiful!", 'きれいですね！'),
        ok("It's a torii. It's a gate to the shrine.", '鳥居(とりい)です。神社(じんじゃ)への門(もん)です。', '⛩️', 'A torii! Good to know!', '鳥居(とりい)！ いいことを聞(き)きました！'),
        off("It's a hospital.", '病院(びょういん)です。', '🏥')),
      turn('wave', 'Here is the station! Thank you for your help!', '駅(えき)に着(つ)いた！ 助(たす)けてくれてありがとう！',
        ok("You're welcome.", 'どういたしまして。', '😊', 'You are a great guide!', 'すばらしい案内(あんない)でした！'),
        ok('Have a nice trip!', 'よい旅(たび)を！', '🚉', 'Thank you! Goodbye!', 'ありがとう！ さようなら！')),
    ],
    trace: ['station', 'bank'],
    build: [
      { en: 'Where is the bus stop?', ja: 'バス停(てい)はどこですか？' },
      { en: 'Turn right at the bank.', ja: '銀行(ぎんこう)で右(みぎ)に曲(ま)がってください。' },
    ],
    culture: {
      kind: 'japan',
      title: '鳥居(とりい)',
      body: '鳥居(とりい)は神社(じんじゃ)の入口(いりぐち)に立(た)つ門(もん)で、ここから先(さき)が神聖(しんせい)な場所(ばしょ)だと知(し)らせているよ。近(ちか)くの神社(じんじゃ)の鳥居(とりい)は何色(なにいろ)かな？',
      says: [
        { text: 'This is a torii.', ja: 'これは鳥居(とりい)です。' },
        { text: 'You can see a shrine.', ja: '神社(じんじゃ)が見(み)えます。' },
      ],
    },
  },
  {
    id: 'high-travel',
    course: 'high',
    title: '行(い)きたい国(くに)',
    titleEn: 'Where do you want to go?',
    goal: '行(い)きたい国(くに)と、その理由(りゆう)を言(い)える',
    art: '✈️',
    words: words(`
      Australia|オーストラリア|🐨
      America|アメリカ|🗽
      Brazil|ブラジル|🦜
      Canada|カナダ|🦫
      China|中国(ちゅうごく)|🐼
      Egypt|エジプト|🐪
      France|フランス|🥖
      India|インド|🐅
      Italy|イタリア|🍝
      Kenya|ケニア|🦒
      Finland|フィンランド|🎅
      airplane|飛行機(ひこうき)|✈️
      passport|パスポート|🛂
      travel|旅行(りょこう)する|🧳
      mountain|山(やま)|⛰️
      sea|海(うみ)|🌊
      beautiful|美(うつく)しい|✨
    `),
    listen: [
      hear('I want to go to Australia. I want to see koalas.', 'オーストラリアに行(い)きたいです。コアラを見(み)たいです。', 'Australia', { q: '行(い)きたい国(くに)は？', others: ['Canada', 'China', 'Kenya', 'America'] }),
      hear('You can eat good pizza in this country. Ciao!', 'この国(くに)では、おいしいピザが食(た)べられます。チャオ！', 'Italy', { q: 'どの国(くに)の話(はなし)かな？', others: ['Egypt', 'India', 'Brazil'] }),
      hear('In Egypt, you can see the pyramids.', 'エジプトではピラミッドが見(み)られます。', 'Egypt', { q: 'どの国(くに)の話(はなし)かな？', others: ['France', 'Finland', 'China', 'Italy'] }),
      hear("I don't like the sea. I want to go to the mountains.", '海(うみ)は苦手(にがて)です。山(やま)に行(い)きたいです。', 'mountain', { q: '行(い)きたい場所(ばしょ)は？', others: ['sea', 'airplane', 'Canada'] }),
    ],
    talk: [
      turn('happy', "I have an airplane! Where do you want to go?", '飛行機(ひこうき)があるよ！ どこに行(い)きたい？',
        ok('I want to go to Kenya.', 'ケニアに行(い)きたいです。', '🦒', 'Kenya! I see.', 'ケニア！ なるほど。'),
        ok('I want to go to France.', 'フランスに行(い)きたいです。', '🥖', 'France! I see.', 'フランス！ なるほど。'),
        ok('I want to go to Canada.', 'カナダに行(い)きたいです。', '🦫', 'Canada! I see.', 'カナダ！ なるほど。'),
        off('I want a pencil.', 'えんぴつがほしいです。', '✏️')),
      turn('tilt', 'Why do you want to go there?', 'どうしてそこに行(い)きたいの？',
        ok('I want to see the animals.', '動物(どうぶつ)が見(み)たいからです。', '🦁', 'Wonderful! I want to make friends with them!', 'すてき！ ぼくは友(とも)だちになりたいな！'),
        ok('I want to eat good food.', 'おいしいものを食(た)べたいからです。', '😋', 'Yummy! Me, too!', 'おいしそう！ ぼくも！'),
        ok('I want to talk with many people.', 'たくさんの人(ひと)と話(はな)したいからです。', '💬', 'Great! English can help you!', 'いいね！ 英語(えいご)が役(やく)に立(た)つよ！'),
        off('I get up at six.', '6時(じ)に起(お)きます。', 'c:6:00')),
      turn('idle', 'I want to know about Japan. What can I do in Japan?', '日本(にほん)のことが知(し)りたいな。日本(にほん)では何(なに)ができる？',
        ok('You can see Mt. Fuji.', '富士山(ふじさん)が見(み)られます。', '🗻', 'A beautiful mountain!', '美(うつく)しい山(やま)だね！'),
        ok('You can eat sushi.', 'すしが食(た)べられます。', '🍣', 'Delicious! I want to try it!', 'おいしそう！ 食(た)べてみたいな！'),
        ok('You can enjoy festivals.', 'お祭(まつ)りを楽(たの)しめます。', '🏮', 'So exciting!', 'わくわくするね！')),
      turn('wave', "Are you ready? Let's go!", '準備(じゅんび)はいい？ 出発(しゅっぱつ)！',
        ok("Yes! Let's go!", 'はい！ 行(い)こう！', '✈️', 'Three, two, one... Baa!', '3、2、1……めえ！'),
        ok('Wait! My passport!', '待(ま)って！ パスポート！', '🛂', "It's in your bag. Let's go!", 'かばんの中(なか)にあるよ。行(い)こう！')),
    ],
    trace: ['Japan', 'travel'],
    build: [
      { en: 'I want to go to Brazil.', ja: 'わたしはブラジルに行(い)きたいです。' },
      { en: 'You can see the sea.', ja: '海(うみ)が見(み)られます。' },
    ],
    culture: {
      kind: 'world',
      title: '町(まち)の中(なか)の世界(せかい)',
      body: '東京都(とうきょうと)の港区(みなとく)には、約(やく)80の大使館(たいしかん)があるよ。大使館(たいしかん)は、その国(くに)を代表(だいひょう)する仕事(しごと)をするところ。世界(せかい)は近(ちか)くにもあるんだ。',
      says: [
        { text: 'Where are you from?', ja: 'どちらの出身(しゅっしん)ですか？' },
        { text: 'Welcome to our town!', ja: 'わたしたちの町(まち)へようこそ！' },
      ],
    },
  },
  {
    id: 'high-memory',
    course: 'high',
    title: '町(まち)と思(おも)い出(で)',
    titleEn: 'My best memory',
    goal: '町(まち)のよさと、心(こころ)に残(のこ)る思(おも)い出(で)を伝(つた)えられる',
    art: '📷',
    words: words(`
      school trip|修学旅行(しゅうがくりょこう)|🚌
      sports day|運動会(うんどうかい)|🏅
      music festival|音楽会(おんがくかい)|🎼
      field trip|遠足(えんそく)|🥾
      graduation|卒業(そつぎょう)|🎓
      summer vacation|夏休(なつやす)み|🏖️
      camping|キャンプ|⛺
      fireworks|花火(はなび)|🎆
      aquarium|水族館(すいぞくかん)|🐬
      river|川(かわ)|🏞️
      nature|自然(しぜん)|🌲
      town|町(まち)|🏘️
      memory|思(おも)い出(で)|📷
      fun|楽(たの)しい|😆
      exciting|わくわくする|🎢
      ate|食(た)べた|🍴
      saw|見(み)た|👀
    `),
    listen: [
      hear('My best memory is our school trip. We went to Kyoto.', '一番(いちばん)の思(おも)い出(で)は修学旅行(しゅうがくりょこう)です。京都(きょうと)に行(い)きました。', 'school trip', { q: '一番(いちばん)の思(おも)い出(で)は？', others: ['sports day', 'music festival', 'camping', 'graduation'] }),
      hear('I went to the river. I saw fireworks.', '川(かわ)に行(い)きました。花火(はなび)を見(み)ました。', 'fireworks', { q: '見(み)たものは？', others: ['aquarium', 'nature', 'town'] }),
      hear("We don't have an aquarium. We have a beautiful river.", '水族館(すいぞくかん)はありません。美(うつく)しい川(かわ)があります。', 'river', { q: '町(まち)にあるものは？', others: ['aquarium', 'fireworks', 'camping'] }),
      hear('I enjoyed camping. It was fun!', 'キャンプを楽(たの)しみました。楽(たの)しかったです！', 'camping', { q: '楽(たの)しんだことは？', others: ['field trip', 'sports day', 'summer vacation', 'music festival'] }),
    ],
    talk: [
      turn('wave', 'Hi! Tell me about your town.', 'やあ！ きみの町(まち)のことを教(おし)えて。',
        ok('We have a big park.', '大(おお)きな公園(こうえん)があります。', '🌳', 'A big park! I can run there!', '大(おお)きな公園(こうえん)！ 走(はし)れるね！'),
        ok('We have a summer festival.', '夏祭(なつまつ)りがあります。', '🏮', 'A festival! I want to dance!', 'お祭(まつ)り！ おどりたいな！'),
        ok('We have many kind people.', '親切(しんせつ)な人(ひと)がたくさんいます。', '😊', 'That is the best!', 'それが一番(いちばん)だね！'),
        off('I was happy.', 'うれしかったです。', '😄')),
      turn('tilt', 'Nice! What is your best memory?', 'いいね！ 一番(いちばん)の思(おも)い出(で)は何(なに)？',
        ok('My best memory is sports day.', '運動会(うんどうかい)です。', '🏅', 'Sports day! I see.', '運動会(うんどうかい)！ なるほど。'),
        ok('My best memory is our field trip.', '遠足(えんそく)です。', '🥾', 'A field trip! I see.', '遠足(えんそく)！ なるほど。'),
        ok('My best memory is the music festival.', '音楽会(おんがくかい)です。', '🎼', 'The music festival! I see.', '音楽会(おんがくかい)！ なるほど。'),
        off('Go straight, please.', 'まっすぐ行(い)ってください。', '⬆️')),
      turn('idle', 'How was it?', 'どうだった？',
        ok('It was fun.', '楽(たの)しかったです。', '😆', 'I am happy to hear that!', 'それを聞(き)いてうれしいな！'),
        ok('It was exciting.', 'わくわくしました。', '🎢', 'Wow! Good for you!', 'わあ！ よかったね！'),
        ok('It was hard, but I enjoyed it.', '大変(たいへん)だったけれど、楽(たの)しみました。', '💪', 'You did your best!', 'がんばったんだね！'),
        off('It is on Friday.', '金曜日(きんようび)です。', '📅')),
      turn('happy', 'Talking with you is my best memory!', 'きみと話(はな)せたことが、ぼくの一番(いちばん)の思(おも)い出(で)だよ！',
        ok('Thank you, Moko!', 'ありがとう、モコ！', '💐', "Let's talk again!", 'また話(はな)そうね！'),
        ok('Me, too! See you again!', 'わたしも！ また会(あ)おうね！', '👋', 'See you, my friend!', 'またね、友(とも)だち！')),
    ],
    trace: ['memory', 'river'],
    build: [
      { en: 'We have a big park.', ja: 'わたしたちの町(まち)には大(おお)きな公園(こうえん)があります。' },
      { en: 'My best memory is our school trip.', ja: '一番(いちばん)の思(おも)い出(で)は修学旅行(しゅうがくりょこう)です。' },
    ],
    culture: {
      kind: 'japan',
      title: 'お盆(ぼん)と盆(ぼん)おどり',
      body: 'お盆(ぼん)は、先祖(せんぞ)の霊(れい)をむかえて感謝(かんしゃ)する行事(ぎょうじ)。盆(ぼん)おどりも、もとは霊(れい)をなぐさめるおどりだったといわれているよ。今(いま)は、地域(ちいき)の人(ひと)が集(あつ)まる夏(なつ)の楽(たの)しみでもあるね。',
      says: [
        { text: "Let's dance bon-odori!", ja: '盆(ぼん)おどりをおどろう！' },
        { text: 'It was a great summer.', ja: 'とてもよい夏(なつ)でした。' },
      ],
    },
  },
];
