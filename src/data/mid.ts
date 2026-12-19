import { hear, off, ok, turn, words } from './make';
import type { Scene } from './types';

// 3・4 年。漢字には、かならずふりがなをつける
export const MID: Scene[] = [
  {
    id: 'mid-feeling',
    course: 'mid',
    title: '気分(きぶん)',
    titleEn: 'How are you?',
    goal: '気分(きぶん)をたずね合(あ)える',
    art: '😄',
    words: words(`
      happy|うれしい|😄
      sad|かなしい|😢
      angry|おこっている|😠
      tired|つかれた|😩
      sleepy|ねむい|🥱
      hungry|おなかがすいた|🤤
      thirsty|のどがかわいた|🚰
      hot|あつい|🥵
      cold|さむい|🥶
      fine|元気(げんき)|🙂
      great|とても元気(げんき)|🤩
      scared|こわい|😱
      surprised|びっくりした|😲
      sick|ぐあいがわるい|🤒
      rest|休(やす)む|🛌
      water|水(みず)|💧
    `),
    listen: [
      hear("I'm happy!", 'うれしい！', 'happy'),
      hear("I'm sleepy. Good night.", 'ねむいよ。おやすみ。', 'sleepy'),
      hear("I'm hungry. I want lunch.", 'おなかがすいた。お昼(ひる)ごはんがほしいな。', 'hungry'),
      hear("It's snowing. I'm cold.", '雪(ゆき)がふっている。さむいよ。', 'cold'),
    ],
    talk: [
      turn('wave', 'Hello! How are you?', 'こんにちは！ 元気(げんき)？',
        ok("I'm great!", 'とても元気(げんき)！', '🤩', "That's nice!", 'それはいいね！'),
        ok("I'm sleepy.", 'ねむいんだ。', '🥱', 'Oh, good morning! Wake up!', 'あらら、おはよう！ 目(め)をさまして！'),
        ok("I'm hungry.", 'おなかがすいた。', '🤤', 'Me, too! Here is an apple.', 'ぼくも！ りんごをどうぞ。'),
        off("I'm a pencil.", 'わたしはえんぴつです。', '✏️')),
      turn('idle', 'Now, ask me!', 'こんどは、ぼくに聞(き)いて！',
        ok('How are you, Moko?', 'モコは元気(げんき)？', '🙂', "I'm tired. I ran a lot.", 'つかれちゃった。たくさん走(はし)ったんだ。'),
        ok('Are you happy?', 'うれしい？', '😄', "Yes! But I'm tired.", 'うん！ でも、つかれちゃった。'),
        off('Goodbye, Moko.', 'さようなら、モコ。', '🚪')),
      turn('tilt', 'I want to rest...', '休(やす)みたいな……。',
        ok('Are you OK?', 'だいじょうぶ？', '🤝', "Yes. You are kind. Thank you!", 'うん。やさしいね。ありがとう！'),
        ok('Here you are. Water.', 'はい、お水(みず)をどうぞ。', '💧', 'Thank you! I feel good!', 'ありがとう！ 元気(げんき)になった！'),
        off("Let's run!", '走(はし)ろう！', '🏃')),
    ],
    trace: ['happy', 'fine'],
    build: [{ en: 'How are you?', ja: '元気(げんき)ですか？' }],
    culture: {
      kind: 'world',
      title: '親指(おやゆび)を立(た)てるしぐさ',
      body: '親指(おやゆび)を立(た)てて「いいね」と伝(つた)える国(くに)は多(おお)いけれど、失礼(しつれい)だと感(かん)じる人(ひと)がいる地域(ちいき)もあるよ。気持(きも)ちは、ことばと表情(ひょうじょう)もいっしょに使(つか)うと伝(つた)わりやすいね。',
      says: [
        { text: 'Good!', ja: 'いいね！' },
        { text: 'Great!', ja: 'すごいね！' },
      ],
    },
  },
  {
    id: 'mid-things',
    course: 'mid',
    title: '持(も)ち物(もの)と数(かず)',
    titleEn: 'How many pencils?',
    goal: '持(も)ち物(もの)と数(かず)を伝(つた)えられる',
    art: '✏️',
    words: words(`
      pencil|えんぴつ|✏️
      pen|ペン|🖊️
      ruler|じょうぎ|📏
      notebook|ノート|📓
      bag|かばん|🎒
      paint|絵(え)の具(ぐ)|🎨
      key|かぎ|🔑
      umbrella|かさ|☂️
      one|1|t:1
      two|2|t:2
      three|3|t:3
      four|4|t:4
      five|5|t:5
      six|6|t:6
      seven|7|t:7
      eight|8|t:8
      nine|9|t:9
      ten|10|t:10
    `),
    listen: [
      hear('I have a ruler.', 'じょうぎを持(も)っているよ。', 'ruler', { others: ['pencil', 'pen', 'notebook', 'key'] }),
      hear('I have five pencils.', 'えんぴつを5本(ほん)持(も)っているよ。', 'five', { q: '何本(なんぼん)かな？', others: ['two', 'four', 'nine', 'six'] }),
      hear("I don't have an umbrella.", 'かさを持(も)っていないよ。', 'umbrella', { q: '持(も)っていないのはどれかな？', others: ['bag', 'pen', 'paint', 'key'] }),
      hear('Seven notebooks, please.', 'ノートを7さつください。', 'seven', { q: '何(なん)さつかな？', others: ['one', 'three', 'eight', 'ten'] }),
    ],
    talk: [
      turn('tilt', "I want to draw. Do you have a pencil?", '絵(え)をかきたいな。えんぴつ、持(も)ってる？',
        ok('Yes, I do.', 'うん、持(も)ってるよ。', '⭕', 'Great!', 'やった！'),
        ok("No, I don't. I have a pen.", 'ううん。ペンなら持(も)ってるよ。', '🖊️', 'A pen is good, too!', 'ペンもいいね！'),
        off("I'm hungry.", 'おなかがすいた。', '🤤')),
      turn('idle', 'How many do you have?', 'いくつ持(も)ってる？',
        ok('Two.', '2本(ほん)。', 't:2', 'One for you, one for me!', 'きみに1本(ぽん)、ぼくに1本(ぽん)！'),
        ok('Five.', '5本(ほん)。', 't:5', 'Wow, five!', 'わあ、5本(ほん)も！'),
        ok('Ten!', '10本(ぽん)！', 't:10', 'Ten! So many!', '10本(ぽん)！ たくさんだね！'),
        off("It's red.", '赤(あか)だよ。', '#e2483d')),
      turn('happy', 'Can I use one?', '1本(ぽん)使(つか)ってもいい？',
        ok('Sure. Here you are.', 'もちろん。はい、どうぞ。', '✏️', 'Thank you! I can draw you!', 'ありがとう！ きみの絵(え)をかくね！'),
        ok('Yes! Let\'s draw together.', 'うん！ いっしょにかこう。', '👫', 'Good idea!', 'いい考(かんが)えだね！'),
        off('Goodbye.', 'さようなら。', '🚪')),
    ],
    trace: ['pen', 'bag'],
    build: [{ en: 'I have five pencils.', ja: 'えんぴつを5本(ほん)持(も)っています。' }],
    culture: {
      kind: 'japan',
      title: 'そろばん',
      body: 'そろばんは、玉(たま)を動(うご)かして計算(けいさん)する道具(どうぐ)。昔(むかし)から使(つか)われていて、今(いま)も3年生(ねんせい)の算数(さんすう)で習(なら)うよ。英語(えいご)では abacus というよ。',
      says: [{ text: 'This is a Japanese abacus.', ja: 'これは日本(にほん)のそろばんです。' }],
    },
  },
  {
    id: 'mid-shop',
    course: 'mid',
    title: '買(か)い物(もの)',
    titleEn: 'What do you want?',
    goal: '野菜屋(やさいや)さんで買(か)い物(もの)ができる',
    art: '🧺',
    words: words(`
      carrot|にんじん|🥕
      potato|じゃがいも|🥔
      onion|玉(たま)ねぎ|🧅
      tomato|トマト|🍅
      corn|とうもろこし|🌽
      cucumber|きゅうり|🥒
      cabbage|キャベツ|🥬
      eggplant|なす|🍆
      mushroom|きのこ|🍄
      pumpkin|かぼちゃ|🎃
      green pepper|ピーマン|🫑
      beans|豆(まめ)|🫘
      garlic|にんにく|🧄
      shop|店(みせ)|🏪
      basket|かご|🧺
      money|お金(かね)|💰
    `),
    listen: [
      hear('I want a carrot.', 'にんじんがほしいな。', 'carrot'),
      hear('Two potatoes, please.', 'じゃがいもを2つください。', 'potato'),
      hear('Do you have corn?', 'とうもろこしはありますか？', 'corn'),
      hear("I don't want onions. I want a pumpkin.", '玉(たま)ねぎはいらない。かぼちゃがほしいな。', 'pumpkin', { q: 'ほしいのはどれかな？', others: ['onion', 'tomato', 'eggplant'] }),
    ],
    talk: [
      turn('wave', "Hello! Welcome to Moko's shop!", 'こんにちは！ モコのお店(みせ)へようこそ！',
        ok('Hello!', 'こんにちは！', '👋', 'Come in, come in!', 'さあ、入(はい)って、入(はい)って！'),
        ok('Hi! Nice shop!', 'やあ！ すてきなお店(みせ)だね！', '🏪', 'Thank you very much!', 'どうもありがとう！'),
        off('Good night.', 'おやすみなさい。', '🌙')),
      turn('idle', 'What do you want?', '何(なに)がほしいですか？',
        ok('I want tomatoes, please.', 'トマトをください。', '🍅', 'Tomatoes! Red and sweet!', 'トマトだね！ 赤(あか)くてあまいよ！'),
        ok('I want carrots, please.', 'にんじんをください。', '🥕', 'Carrots! I love carrots!', 'にんじんだね！ ぼくも大(だい)すき！'),
        ok('I want corn, please.', 'とうもろこしをください。', '🌽', 'Corn! Yellow and yummy!', 'とうもろこしだね！ 黄色(きいろ)くておいしいよ！'),
        off("I'm fine, thank you.", '元気(げんき)です、ありがとう。', '🙂')),
      turn('tilt', 'How many?', 'いくつですか？',
        ok('Two, please.', '2つください。', 't:2', 'One, two. OK!', '1、2。はい！'),
        ok('Three, please.', '3つください。', 't:3', 'One, two, three. OK!', '1、2、3。はい！'),
        ok('Ten, please!', '10こください！', 't:10', 'Wow! You are hungry!', 'わあ！ おなかがすいてるんだね！'),
        off("It's Monday.", '月曜日(げつようび)です。', '📅')),
      turn('happy', 'Here you are!', 'はい、どうぞ！',
        ok('Thank you!', 'ありがとう！', '💐', "You're welcome. See you!", 'どういたしまして。またね！'),
        ok('Thank you. Goodbye!', 'ありがとう。さようなら！', '👋', 'Goodbye! Come again!', 'さようなら！ また来(き)てね！'),
        off("No, I don't.", 'いいえ、ちがいます。', '❌')),
    ],
    trace: ['corn', 'shop'],
    build: [{ en: 'I want two tomatoes, please.', ja: 'トマトを2つください。' }],
    culture: {
      kind: 'world',
      title: 'ハロウィーンのかぼちゃ',
      body: 'ハロウィーンのかぼちゃのランタンは、もともとアイルランドなどで、かぶで作(つく)られていたよ。アメリカに伝(つた)わって、かぼちゃになったんだ。',
      says: [
        { text: 'Trick or treat!', ja: 'おかしをくれないと、いたずらするよ！' },
        { text: 'I want a big pumpkin.', ja: '大(おお)きなかぼちゃがほしいな。' },
      ],
    },
  },
  {
    id: 'mid-food',
    course: 'mid',
    title: '食事(しょくじ)',
    titleEn: 'What food do you like?',
    goal: 'すきな食(た)べ物(もの)と理由(りゆう)を伝(つた)えられる',
    art: '🍕',
    words: words(`
      pizza|ピザ|🍕
      rice|ごはん|🍚
      hamburger|ハンバーガー|🍔
      spaghetti|スパゲッティ|🍝
      curry|カレー|🍛
      sandwich|サンドイッチ|🥪
      soup|スープ|🍲
      salad|サラダ|🥗
      sushi|すし|🍣
      noodles|めん|🍜
      pudding|プリン|🍮
      pie|パイ|🥧
      tea|お茶(ちゃ)|🍵
      meat|肉(にく)|🍖
      shrimp|えび|🍤
      cheese|チーズ|🧀
      donut|ドーナツ|🍩
      delicious|とてもおいしい|😋
    `),
    listen: [
      hear('I like curry and rice.', 'カレーライスがすき。', 'curry'),
      hear('This is my pizza.', 'これはぼくのピザだよ。', 'pizza', { others: ['sandwich', 'soup', 'pie', 'salad'] }),
      hear('A sandwich and tea, please.', 'サンドイッチとお茶(ちゃ)をください。', 'sandwich', { q: '食(た)べるものはどれかな？', others: ['hamburger', 'donut', 'pudding', 'noodles'] }),
      hear("I like sushi. It's delicious.", 'すしがすき。とてもおいしいよ。', 'sushi', { others: ['noodles', 'shrimp', 'spaghetti', 'meat'] }),
    ],
    talk: [
      turn('happy', "It's lunch time! What food do you like?", 'お昼(ひる)ごはんだよ！ どんな食(た)べ物(もの)がすき？',
        ok('I like pizza.', 'ピザがすき。', '🍕', 'Pizza! Hot and yummy!', 'ピザ！ あつあつでおいしいね！'),
        ok('I like curry.', 'カレーがすき。', '🍛', 'Curry! Good choice!', 'カレー！ いいね！'),
        ok('I like sushi.', 'すしがすき。', '🍣', 'Sushi! Very cool!', 'すし！ すてきだね！'),
        off('I like Monday.', '月曜日(げつようび)がすき。', '📅')),
      turn('tilt', 'Oh, why?', 'へえ、どうして？',
        ok("It's delicious.", 'とてもおいしいから。', '😋', 'I see! I want some!', 'なるほど！ ぼくも食(た)べたいな！'),
        ok('I like cheese.', 'チーズがすきだから。', '🧀', 'Cheese is great!', 'チーズ、最高(さいこう)だよね！'),
        ok('My family likes it.', '家族(かぞく)もすきだから。', '👪', "That's so nice!", 'とってもすてきだね！'),
        off("I'm nine.", '9さいです。', 't:9')),
      turn('idle', 'I have dessert. What do you want?', 'デザートがあるよ。何(なに)がほしい？',
        ok('Pudding, please.', 'プリンをください。', '🍮', 'Here you are. Enjoy!', 'はい、どうぞ。めしあがれ！'),
        ok('A donut, please.', 'ドーナツをください。', '🍩', 'Here you are. Enjoy!', 'はい、どうぞ。めしあがれ！'),
        ok("No, thank you. I'm full.", 'いいえ、けっこうです。おなかがいっぱい。', '🙅', 'OK! More for me!', 'わかった！ ぼくが食(た)べちゃおう！')),
    ],
    trace: ['pizza', 'rice'],
    build: [{ en: 'I like pizza and soup.', ja: 'ピザとスープがすきです。' }],
    culture: {
      kind: 'japan',
      title: 'いただきます',
      body: '食(た)べる前(まえ)の「いただきます」は、命(いのち)や作(つく)ってくれた人(ひと)への感謝(かんしゃ)のことば。英語(えいご)にはぴったり同(おな)じことばがないから、意味(いみ)を伝(つた)えてみよう。',
      says: [
        { text: 'Thank you for the food.', ja: '食(た)べ物(もの)をありがとう。' },
        { text: "Let's eat!", ja: '食(た)べよう！' },
      ],
    },
  },
  {
    id: 'mid-guide',
    course: 'mid',
    title: '校内(こうない)の案内(あんない)',
    titleEn: 'This is the gym.',
    goal: '学校(がっこう)の中(なか)を案内(あんない)できる',
    art: '🏫',
    words: words(`
      classroom|教室(きょうしつ)|🧑‍🎓
      music room|音楽室(おんがくしつ)|🎹
      science room|理科室(りかしつ)|🧪
      art room|図工室(ずこうしつ)|🎨
      cooking room|家庭科室(かていかしつ)|🍳
      computer room|パソコン室(しつ)|💻
      library|図書室(としょしつ)|📚
      nurse's office|保健室(ほけんしつ)|🩹
      gym|体育館(たいいくかん)|🏀
      swimming pool|プール|🏊
      playground|校庭(こうてい)|🛝
      restroom|トイレ|🚻
      entrance|入口(いりぐち)|🚪
      go straight|まっすぐ行(い)く|⬆️
      turn right|右(みぎ)に曲(ま)がる|➡️
      turn left|左(ひだり)に曲(ま)がる|⬅️
    `),
    listen: [
      hear('This is the music room.', 'ここは音楽室(おんがくしつ)だよ。', 'music room'),
      hear('Turn right, please.', '右(みぎ)に曲(ま)がってください。', 'turn right', { others: ['turn left', 'go straight'] }),
      hear('My favorite place is the library.', 'お気(き)に入(い)りの場所(ばしょ)は図書室(としょしつ)だよ。', 'library'),
      hear('Go straight. This is the gym.', 'まっすぐ行(い)って。ここが体育館(たいいくかん)だよ。', 'gym', { q: 'どこに着(つ)いたかな？', others: ['classroom', 'art room', 'restroom', 'computer room'] }),
    ],
    talk: [
      turn('wave', 'Wow, a big school! Where is the gym?', 'わあ、大(おお)きな学校(がっこう)！ 体育館(たいいくかん)はどこ？',
        ok('Go straight.', 'まっすぐ行(い)って。', '⬆️', 'Go straight. OK!', 'まっすぐだね。わかった！'),
        ok('Turn right.', '右(みぎ)に曲(ま)がって。', '➡️', 'Turn right. OK!', '右(みぎ)だね。わかった！'),
        ok('Turn left.', '左(ひだり)に曲(ま)がって。', '⬅️', 'Turn left. OK!', '左(ひだり)だね。わかった！'),
        off('I like gyms.', '体育館(たいいくかん)がすき。', '🏀')),
      turn('tilt', "I see a piano. What's this room?", 'ピアノが見(み)えるよ。ここは何(なん)の部屋(へや)？',
        ok('This is the music room.', 'ここは音楽室(おんがくしつ)だよ。', '🎹', 'La, la, baa! I like music!', 'らら、めえ！ 音楽(おんがく)、すき！'),
        off('This is the restroom.', 'ここはトイレだよ。', '🚻'),
        off('This is the swimming pool.', 'ここはプールだよ。', '🏊')),
      turn('idle', "What's your favorite place?", 'きみのお気(き)に入(い)りの場所(ばしょ)は？',
        ok('The library. I like books.', '図書室(としょしつ)。本(ほん)がすきなんだ。', '📚', "Let's read together!", 'いっしょに読(よ)もう！'),
        ok('The playground. I like tag.', '校庭(こうてい)。おにごっこがすきなんだ。', '🛝', "Let's play tag!", 'おにごっこをしよう！'),
        ok('My classroom. I like my friends.', '教室(きょうしつ)。友(とも)だちがすきなんだ。', '🧑‍🎓', 'You have good friends!', 'いい友(とも)だちがいるんだね！')),
    ],
    trace: ['gym', 'library'],
    build: [{ en: 'This is the music room.', ja: 'ここは音楽室(おんがくしつ)です。' }],
    culture: {
      kind: 'japan',
      title: '学校(がっこう)のそうじ',
      body: '日本(にほん)では、子(こ)どもたちが自分(じぶん)で教室(きょうしつ)をそうじする学校(がっこう)が多(おお)いね。そうじの仕事(しごと)をする人(ひと)にまかせる国(くに)も多(おお)いので、おどろかれることがあるよ。',
      says: [{ text: 'We clean our classroom.', ja: 'わたしたちは教室(きょうしつ)をそうじします。' }],
    },
  },
  {
    id: 'mid-time',
    course: 'mid',
    title: '曜日(ようび)と時刻(じこく)',
    titleEn: 'What time is it?',
    goal: '曜日(ようび)と時刻(じこく)で約束(やくそく)ができる',
    art: 'c:3:00',
    words: words(`
      Sunday|日曜日(にちようび)|t:日
      Monday|月曜日(げつようび)|t:月
      Tuesday|火曜日(かようび)|t:火
      Wednesday|水曜日(すいようび)|t:水
      Thursday|木曜日(もくようび)|t:木
      Friday|金曜日(きんようび)|t:金
      Saturday|土曜日(どようび)|t:土
      seven o'clock|7時(じ)|c:7:00
      three o'clock|3時(じ)|c:3:00
      eight thirty|8時(じ)30分(ぷん)|c:8:30
      math|算数(さんすう)|➗
      science|理科(りか)|🔬
      P.E.|体育(たいいく)|🤸
      lunch time|お昼(ひる)の時間(じかん)|🍱
      snack time|おやつの時間(じかん)|🍪
      bedtime|ねる時間(じかん)|🛏️
    `),
    listen: [
      hear("It's Monday.", '月曜日(げつようび)だよ。', 'Monday', { others: ['Sunday', 'Wednesday', 'Friday', 'Tuesday'] }),
      hear("It's eight thirty.", '8時(じ)30分(ぷん)だよ。', 'eight thirty', { q: '何時(なんじ)かな？', others: ["seven o'clock", "three o'clock"] }),
      hear('I like Friday. I have P.E.', '金曜日(きんようび)がすき。体育(たいいく)があるから。', 'Friday', { q: '何曜日(なんようび)がすきかな？', others: ['Monday', 'Thursday', 'Saturday', 'Sunday'] }),
      hear("It's three o'clock. It's snack time!", '3時(じ)だ。おやつの時間(じかん)だよ！', 'snack time', { q: '何(なん)の時間(じかん)かな？', others: ['lunch time', 'bedtime', 'math'] }),
    ],
    talk: [
      turn('idle', 'What day do you like?', '何曜日(なんようび)がすき？',
        ok('I like Sunday.', '日曜日(にちようび)がすき。', 't:日', 'Me, too! No school!', 'ぼくも！ 学校(がっこう)がお休(やす)みだね！'),
        ok('I like Friday.', '金曜日(きんようび)がすき。', 't:金', 'Friday is fun!', '金曜日(きんようび)は楽(たの)しいね！'),
        ok('I like Wednesday.', '水曜日(すいようび)がすき。', 't:水', 'Oh, Wednesday! Nice!', 'おお、水曜日(すいようび)！ いいね！'),
        off('I like carrots.', 'にんじんがすき。', '🥕')),
      turn('happy', "Let's play on Saturday!", '土曜日(どようび)に遊(あそ)ぼう！',
        ok("Yes, let's!", 'うん、遊(あそ)ぼう！', '👫', 'Yay! I can\'t wait!', 'やった！ 待(ま)ちきれないな！'),
        ok('Sorry. Sunday, please.', 'ごめんね。日曜日(にちようび)にして。', 't:日', 'OK! Sunday is good!', 'いいよ！ 日曜日(にちようび)にしよう！'),
        off("It's a ruler.", 'じょうぎだよ。', '📏')),
      turn('tilt', 'What time?', '何時(なんじ)にする？',
        ok("Three o'clock.", '3時(じ)。', 'c:3:00', 'Snack time! Perfect!', 'おやつの時間(じかん)！ ぴったりだね！'),
        ok("Ten o'clock.", '10時(じ)。', 'c:10:00', 'OK! In the morning!', 'わかった！ 午前中(ごぜんちゅう)だね！'),
        off('Two, please.', '2つください。', 't:2')),
      turn('wave', 'Great! See you then!', 'よし！ じゃあ、そのときにね！',
        ok('See you!', 'またね！', '👋', 'See you! Bye-bye!', 'またね！ ばいばい！'),
        ok("OK! Don't be late!", 'うん！ ちこくしないでね！', '⏰', 'I will run!', '走(はし)っていくよ！')),
    ],
    trace: ['Sunday', 'Friday'],
    build: [{ en: "Let's play on Saturday.", ja: '土曜日(どようび)に遊(あそ)ぼう。' }],
    culture: {
      kind: 'world',
      title: '今(いま)、世界(せかい)は何時(なんじ)？',
      body: '場所(ばしょ)によって時刻(じこく)はちがうよ。冬(ふゆ)、日本(にほん)がお昼(ひる)の12時(じ)のとき、イギリスのロンドンは夜中(よなか)の3時(じ)なんだ。',
      says: [
        { text: 'Good afternoon from Tokyo!', ja: '東京(とうきょう)からこんにちは！' },
        { text: 'Good night from London!', ja: 'ロンドンからおやすみ！' },
      ],
    },
  },
];
