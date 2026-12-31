// OpenFluent: Japanese course (CEFR A1 to C2). This file holds units 1–10 (A1).
// Japanese is written without spaces, so words are split with | and each word carries its reading in kana.
// The app makes the romaji from the kana, and accepts answers typed in kanji, kana or romaji.
// Word:     [written form, kana reading, english, ...accepted alternatives]
// Sentence: [words separated by |, kana reading per word separated by |, english, ...accepted alternatives, '=alternative word order', '~other correct Japanese sentence']
// Story:    { title, lines: [[speaker, words, readings, English]], q: [[question, [right answer, wrong, wrong]]] }
// Particles are their own words (私|は|学生|です。), so は, へ and を read wa, e and o.
window.OL_COURSES = window.OL_COURSES || {};
window.OL_COURSES.ja = {
  id: 'ja',
  name: 'Japanese',
  native: '日本語',
  color: '#bc002d',
  tts: ['ja-JP', 'ja'],
  script: 'jpn',
  seg: true,
  units: [],
  gloss: {},
  alphabetIntro: 'Japanese mixes three scripts: hiragana for grammar words and endings, katakana for loanwords and names, and kanji for most nouns and verb stems. Each kana is one sound. Tap one to hear it.',
  letterRules: `
    <h3>Long vowels</h3><p>A long vowel lasts twice as long, and it can change the word: <b>おばさん</b> (obasan) is an aunt, <b>おばあさん</b> (obaasan) a grandmother. In katakana the dash <b>ー</b> makes a vowel long: <b>コーヒー</b> (koohii).</p>
    <h3>Small っ</h3><p>A small <b>っ</b> doubles the next consonant with a short pause: <b>きって</b> (kitte, stamp), <b>まっちゃ</b> (matcha).</p>
    <h3>は, へ and を</h3><p>As particles, <b>は</b> is read “wa”, <b>へ</b> “e” and <b>を</b> “o”: <b>わたしはがくせいです</b> (watashi wa gakusei desu).</p>
    <h3>ん</h3><p><b>ん</b> is a whole beat on its own. Before b, p or m it sounds like “m”: <b>しんぶん</b> (shinbun, newspaper) sounds like “shimbun”.</p>`,
  sources: [
    'Council of Europe: CEFR descriptors (A1–C2 topics)',
    'The Japan Foundation: JF Standard for Japanese-Language Education',
    'Agency for Cultural Affairs: Jōyō kanji list (常用漢字表)',
  ],
};
(() => {
const C = window.OL_COURSES.ja;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Greetings', 'Say hello, introduce yourself, say where you are from', `
    <h3>Hello and goodbye</h3>
    <p><b>こんにちは</b> (konnichiwa) is hello during the day, <b>おはようございます</b> good morning and <b>こんばんは</b> good evening. <b>さようなら</b> is a rather final goodbye; friends say <b>じゃあね</b> or <b>またね</b>.</p>
    <h3>さん after names</h3>
    <p>Add <b>さん</b> (san) to other people’s names, never to your own: <b>田中さん</b> is Mr or Ms Tanaka. Japanese people are usually called by their family name.</p>
    <h3>X は Y です</h3>
    <p><b>私は学生です</b> (watashi wa gakusei desu) = I am a student. <b>は</b> marks the topic and is read “wa”; <b>です</b> works like “am / is / are”. When it is clear who you mean, leave <b>私は</b> out: <b>学生です。</b></p>
    <h3>Questions with か</h3>
    <p>Put <b>か</b> at the end to make a question: <b>先生ですか。</b> Are you a teacher? The word order stays the same.</p>`, [
    L('Hello', [
      ['こんにちは', 'こんにちは', 'hello', 'hi', 'good afternoon'],
      ['おはようございます', 'おはようございます', 'good morning'],
      ['こんばんは', 'こんばんは', 'good evening'],
      ['さようなら', 'さようなら', 'goodbye', 'bye'],
      ['ありがとうございます', 'ありがとうございます', 'thank you', 'thanks', 'thank you very much'],
      ['すみません', 'すみません', 'excuse me / sorry', 'excuse me', 'sorry', 'I am sorry'],
      ['はい', 'はい', 'yes'],
    ], [
      ['こんにちは、|田中さん。', 'こんにちは、|たなかさん。', 'Hello, Mr Tanaka.', 'Hello, Ms Tanaka.', 'Hi, Mr Tanaka.', 'Hi, Ms Tanaka.', 'Good afternoon, Mr Tanaka.', 'Good afternoon, Ms Tanaka.', 'Hello, Tanaka.'],
      ['おはようございます、|先生。', 'おはようございます、|せんせい。', 'Good morning, teacher.', 'Good morning, sir.', 'Good morning, miss.'],
      ['ありがとうございます。', 'ありがとうございます。', 'Thank you.', 'Thank you very much.', 'Thanks.', '~ありがとう。'],
      ['すみません。', 'すみません。', 'Excuse me.', 'Sorry.', 'I am sorry.', '~ごめんなさい。'],
      ['はい、|そうです。', 'はい、|そうです。', 'Yes, that is right.', 'Yes, it is.', 'Yes, that is so.', 'Yes, that is correct.', 'Yes, I am.'],
      ['さようなら、|山田さん。', 'さようなら、|やまださん。', 'Goodbye, Mr Yamada.', 'Goodbye, Ms Yamada.', 'Bye, Mr Yamada.', 'Bye, Ms Yamada.', 'Goodbye, Yamada.'],
    ]),
    L('Introductions', [
      ['私', 'わたし', 'I / me', 'I', 'me'],
      ['です', 'です', 'am / is / are (polite)', 'am', 'is', 'are'],
      ['名前', 'なまえ', 'name'],
      ['学生', 'がくせい', 'student'],
      ['先生', 'せんせい', 'teacher'],
      ['はじめまして', 'はじめまして', 'how do you do (when you first meet)', 'how do you do'],
      ['よろしくお願いします', 'よろしくおねがいします', 'nice to meet you (please treat me kindly)', 'nice to meet you', 'pleased to meet you'],
    ], [
      ['はじめまして。', 'はじめまして。', 'How do you do?', 'Nice to meet you.', 'Pleased to meet you.'],
      ['私|は|田中|です。', 'わたし|は|たなか|です。', 'I am Tanaka.', 'My name is Tanaka.', '~田中です。'],
      ['私|は|学生|です。', 'わたし|は|がくせい|です。', 'I am a student.', '~学生です。'],
      ['山田さん|は|先生|です|か。', 'やまださん|は|せんせい|です|か。', 'Is Mr Yamada a teacher?', 'Is Ms Yamada a teacher?', 'Are you a teacher, Mr Yamada?', 'Are you a teacher, Ms Yamada?'],
      ['お名前|は|何|です|か。', 'おなまえ|は|なん|です|か。', 'What is your name?', '~お名前は？'],
      ['よろしくお願いします。', 'よろしくおねがいします。', 'Nice to meet you.', 'Pleased to meet you.'],
    ]),
    L('Where are you from?', [
      ['日本', 'にほん', 'Japan'],
      ['日本人', 'にほんじん', 'Japanese (person)', 'Japanese person', 'Japanese'],
      ['アメリカ', 'アメリカ', 'America / the USA', 'America', 'the USA', 'the US', 'the United States'],
      ['イギリス', 'イギリス', 'Britain / the UK', 'Britain', 'the UK', 'England'],
      ['どこ', 'どこ', 'where'],
      ['から', 'から', 'from'],
      ['も', 'も', 'also / too', 'also', 'too'],
    ], [
      ['どこ|から|来ました|か。', 'どこ|から|きました|か。', 'Where are you from?', 'Where do you come from?', 'Where did you come from?'],
      ['日本|から|来ました。', 'にほん|から|きました。', 'I am from Japan.', 'I come from Japan.', 'I came from Japan.'],
      ['私|は|日本人|です。', 'わたし|は|にほんじん|です。', 'I am Japanese.', 'I am a Japanese person.', '~日本人です。'],
      ['ジョンさん|は|アメリカ|から|来ました。', 'じょんさん|は|あめりか|から|きました。', 'John is from America.', 'John is from the USA.', 'John comes from America.', 'John came from America.'],
      ['エマさん|も|イギリス|から|来ました。', 'えまさん|も|いぎりす|から|きました。', 'Emma is also from Britain.', 'Emma is from Britain too.', 'Emma is also from the UK.', 'Emma is from the UK too.', 'Emma is also from England.', 'Emma is from England too.'],
      ['東京|は|どこ|です|か。', 'とうきょう|は|どこ|です|か。', 'Where is Tokyo?'],
    ]),
  ], { title: 'パーティーで', lines: [
    ['ゆき', 'こんにちは！|私|は|ゆき|です。', 'こんにちは！|わたし|は|ゆき|です。', 'Hello! I am Yuki.'],
    ['トム', 'はじめまして。|トム|です。', 'はじめまして。|とむ|です。', 'How do you do? I am Tom.'],
    ['ゆき', 'トムさん|は|どこ|から|来ました|か。', 'とむさん|は|どこ|から|きました|か。', 'Where are you from, Tom?'],
    ['トム', 'イギリス|から|来ました。|ゆきさん|は？', 'いぎりす|から|きました。|ゆきさん|は？', 'I am from Britain. And you, Yuki?'],
    ['ゆき', '私|は|大阪|から|来ました。', 'わたし|は|おおさか|から|きました。', 'I am from Osaka.'],
    ['トム', 'そうです|か。|よろしくお願いします！', 'そうです|か。|よろしくおねがいします！', 'I see. Nice to meet you!'],
  ], q: [['Where is Tom from?', ['Britain', 'Osaka', 'America']], ['Who is from Osaka?', ['Yuki', 'Tom', 'Nobody']]] }),

  U('Family', 'Family, friends, age and describing people', `
    <h3>My family and yours</h3>
    <p>Japanese has two sets of family words. For your own family you use plain words: <b>父</b> (chichi, my father), <b>母</b> (haha, my mother), <b>兄</b> (ani, my older brother). For somebody else’s family you use polite ones: <b>お父さん</b> (otousan), <b>お母さん</b> (okaasan), <b>お兄さん</b> (oniisan). At home, children also call their parents お父さん and お母さん.</p>
    <h3>の: ’s and of</h3>
    <p><b>私の家族</b> (watashi no kazoku) = my family; <b>田中さんの子供</b> = Mr Tanaka’s child. The owner comes first, as with English ’s.</p>
    <h3>います: having people and animals</h3>
    <p>To say you have a sister or a dog, Japanese says she “is there”: <b>姉がいます</b> (ane ga imasu) = I have an older sister. <b>が</b> (ga) marks who is there. For things you use <b>あります</b> (arimasu) instead.</p>
    <h3>Counting people and years</h3>
    <p><b>一人</b> (hitori) one person, <b>二人</b> (futari) two people, then regular: <b>三人</b> (sannin), <b>四人</b> (yonin). Age takes <b>歳</b> (sai): <b>七歳</b> (nanasai). Twenty is special: <b>二十歳</b> is read <b>はたち</b> (hatachi).</p>
    <h3>い-adjectives</h3>
    <p>Many adjectives end in <b>い</b> and go straight before <b>です</b>: <b>若いです</b> (wakai desu) = is young. <b>兄は背が高いです</b> (ani wa se ga takai desu) = my brother is tall, literally “as for my brother, his height is high”.</p>`, [
    L('My family', [
      ['家族', 'かぞく', 'family'],
      ['父', 'ちち', 'father (my own)', 'father', 'dad', 'my father'],
      ['母', 'はは', 'mother (my own)', 'mother', 'mum', 'mom', 'my mother'],
      ['兄', 'あに', 'older brother (my own)', 'older brother', 'big brother', 'brother'],
      ['姉', 'あね', 'older sister (my own)', 'older sister', 'big sister', 'sister'],
      ['弟', 'おとうと', 'younger brother', 'little brother', 'brother'],
      ['妹', 'いもうと', 'younger sister', 'little sister', 'sister'],
    ], [
      ['私|の|家族|は|四人|です。', 'わたし|の|かぞく|は|よにん|です。', 'There are four people in my family.', 'My family has four people.', 'We are a family of four.', 'There are four of us in my family.', '~家族は四人です。'],
      ['父|は|先生|です。', 'ちち|は|せんせい|です。', 'My father is a teacher.', 'My dad is a teacher.'],
      ['姉|が|一人|います。', 'あね|が|ひとり|います。', 'I have one older sister.', 'I have an older sister.', 'I have one big sister.', 'I have a big sister.'],
      ['弟|と|妹|が|います。', 'おとうと|と|いもうと|が|います。', 'I have a younger brother and a younger sister.', 'I have a younger sister and a younger brother.', 'I have a little brother and a little sister.', 'I have a little sister and a little brother.', '=妹|と|弟|が|います。'],
      ['母|は|大阪|出身|です。', 'はは|は|おおさか|しゅっしん|です。', 'My mother is from Osaka.', 'My mum is from Osaka.', 'My mom is from Osaka.'],
      ['お兄さん|は|学生|です|か。', 'おにいさん|は|がくせい|です|か。', 'Is your older brother a student?', 'Is your big brother a student?', 'Is your brother a student?'],
    ]),
    L('Friends and children', [
      ['友達', 'ともだち', 'friend', 'friends'],
      ['子供', 'こども', 'child', 'kid', 'children'],
      ['男の子', 'おとこのこ', 'boy'],
      ['女の子', 'おんなのこ', 'girl'],
      ['人', 'ひと', 'person', 'people'],
      ['犬', 'いぬ', 'dog'],
      ['猫', 'ねこ', 'cat'],
    ], [
      ['友達|が|たくさん|います。', 'ともだち|が|たくさん|います。', 'I have a lot of friends.', 'I have many friends.', 'I have lots of friends.'],
      ['子供|が|二人|います。', 'こども|が|ふたり|います。', 'I have two children.', 'I have two kids.', 'We have two children.', 'We have two kids.'],
      ['あの|男の子|は|だれ|です|か。', 'あの|おとこのこ|は|だれ|です|か。', 'Who is that boy?'],
      ['田中さん|の|子供|は|女の子|です。', 'たなかさん|の|こども|は|おんなのこ|です。', "Mr Tanaka's child is a girl.", "Ms Tanaka's child is a girl."],
      ['犬|と|猫|が|います。', 'いぬ|と|ねこ|が|います。', 'I have a dog and a cat.', 'I have a cat and a dog.', 'We have a dog and a cat.', 'There is a dog and a cat.', '=猫|と|犬|が|います。'],
      ['山田さん|は|いい|人|です|ね。', 'やまださん|は|いい|ひと|です|ね。', "Mr Yamada is a nice person, isn't he?", "Ms Yamada is a nice person, isn't she?", 'Mr Yamada is a nice person.', 'Ms Yamada is a nice person.', 'Mr Yamada is a good person.', 'Ms Yamada is a good person.'],
    ]),
    L('Age and looks', [
      ['何歳', 'なんさい', 'how old'],
      ['若い', 'わかい', 'young'],
      ['背', 'せ', 'height (of a person)', 'height'],
      ['高い', 'たかい', 'tall / high / expensive', 'tall', 'high', 'expensive'],
      ['低い', 'ひくい', 'short (height) / low', 'short', 'low'],
      ['髪', 'かみ', 'hair'],
      ['長い', 'ながい', 'long'],
    ], [
      ['何歳|です|か。', 'なんさい|です|か。', 'How old are you?', 'How old is he?', 'How old is she?', '~おいくつですか。'],
      ['二十五歳|です。', 'にじゅうごさい|です。', 'I am twenty-five.', 'I am twenty-five years old.', '~私は二十五歳です。'],
      ['兄|は|背|が|高い|です。', 'あに|は|せ|が|たかい|です。', 'My older brother is tall.', 'My big brother is tall.', 'My brother is tall.'],
      ['母|は|若い|です。', 'はは|は|わかい|です。', 'My mother is young.', 'My mum is young.', 'My mom is young.'],
      ['妹|は|髪|が|長い|です。', 'いもうと|は|かみ|が|ながい|です。', 'My younger sister has long hair.', 'My little sister has long hair.', 'My sister has long hair.'],
      ['父|は|背|が|低い|です。', 'ちち|は|せ|が|ひくい|です。', 'My father is short.', 'My dad is short.'],
    ]),
  ], { title: '家族の写真', lines: [
    ['エマ', 'これ|は|家族|の|写真|です|か。', 'これ|は|かぞく|の|しゃしん|です|か。', 'Is this a photo of your family?'],
    ['さくら', 'はい。|父|と|母|と|弟|です。', 'はい。|ちち|と|はは|と|おとうと|です。', 'Yes. My father, my mother and my younger brother.'],
    ['エマ', '弟さん|は|何歳|です|か。', 'おとうとさん|は|なんさい|です|か。', 'How old is your brother?'],
    ['さくら', '十五歳|です。|背|が|高い|です|よ。', 'じゅうごさい|です。|せ|が|たかい|です|よ。', 'He is fifteen. He is tall.'],
    ['エマ', 'この|猫|は？', 'この|ねこ|は？', 'And this cat?'],
    ['さくら', 'ミミ|です。|ミミ|も|家族|です！', 'ミミ|です。|ミミ|も|かぞく|です！', 'That is Mimi. Mimi is family too!'],
  ], q: [["How old is Sakura's brother?", ['Fifteen', 'Twelve', 'Twenty-five']], ['What is the cat called?', ['Mimi', 'Sakura', 'Emma']]] }),

  U('Food and drink', 'Order at a café and a restaurant', `
    <h3>を: the object</h3>
    <p><b>を</b> (o) marks what you eat, drink or buy: <b>コーヒーを飲みます</b> (koohii o nomimasu) = I drink coffee. The verb always comes last.</p>
    <h3>ます, ません, ました</h3>
    <p>Polite verbs end in <b>ます</b> (masu): <b>食べます</b> (tabemasu) = I eat, I will eat. The negative is <b>ません</b> (masen): <b>食べません</b>. The past is <b>ました</b> (mashita): <b>食べました</b>. There is no separate future tense. Dictionaries list the plain form: <b>食べる</b> (taberu), <b>飲む</b> (nomu).</p>
    <h3>好き: to like</h3>
    <p><b>好き</b> (suki) is not a verb but a describing word, “liked”, so what you like takes <b>が</b>: <b>魚が好きです</b> (sakana ga suki desu) = I like fish.</p>
    <h3>Ordering</h3>
    <p><b>Xをください</b> (X o kudasai) = X, please. <b>お願いします</b> (onegaishimasu) is a little softer. Count things with <b>一つ</b> (hitotsu), <b>二つ</b> (futatsu), <b>三つ</b> (mittsu).</p>
    <h3>At the table</h3>
    <p>Say <b>いただきます</b> (itadakimasu) before you eat and <b>ごちそうさまでした</b> (gochisousama deshita) after. You usually pay at the till on the way out, and nobody tips.</p>`, [
    L('Drinks', [
      ['水', 'みず', 'water'],
      ['お茶', 'おちゃ', 'tea (green tea)', 'tea', 'green tea'],
      ['コーヒー', 'コーヒー', 'coffee'],
      ['牛乳', 'ぎゅうにゅう', 'milk'],
      ['ビール', 'ビール', 'beer'],
      ['飲む', 'のむ', 'to drink', 'drink'],
      ['好き', 'すき', 'liked / to like', 'like', 'liked', 'fond of'],
    ], [
      ['コーヒー|を|飲みます。', 'コーヒー|を|のみます。', 'I drink coffee.', 'I will drink coffee.', 'I will have coffee.', 'I am going to have coffee.'],
      ['お茶|を|飲みます|か。', 'おちゃ|を|のみます|か。', 'Will you have some tea?', 'Would you like some tea?', 'Do you drink tea?', 'Will you have tea?'],
      ['牛乳|は|飲みません。', 'ぎゅうにゅう|は|のみません。', 'I do not drink milk.', 'I will not drink milk.'],
      ['ビール|が|好き|です。', 'ビール|が|すき|です。', 'I like beer.', 'I love beer.'],
      ['水|と|ジュース|が|あります。', 'みず|と|ジュース|が|あります。', 'There is water and juice.', 'There are water and juice.', 'We have water and juice.', 'We have juice and water.'],
      ['お水|を|ください。', 'おみず|を|ください。', 'Water, please.', 'Some water, please.', 'Could I have some water, please?', 'Can I have some water, please?', '~水をください。'],
    ]),
    L('Food', [
      ['ご飯', 'ごはん', 'rice / meal', 'rice', 'meal', 'cooked rice'],
      ['パン', 'パン', 'bread'],
      ['肉', 'にく', 'meat'],
      ['魚', 'さかな', 'fish'],
      ['野菜', 'やさい', 'vegetables', 'vegetable', 'veg'],
      ['食べる', 'たべる', 'to eat', 'eat'],
      ['おいしい', 'おいしい', 'delicious / tasty', 'delicious', 'tasty', 'good'],
    ], [
      ['朝ご飯|に|パン|を|食べます。', 'あさごはん|に|パン|を|たべます。', 'I eat bread for breakfast.', 'I have bread for breakfast.'],
      ['魚|が|好き|です。', 'さかな|が|すき|です。', 'I like fish.', 'I love fish.'],
      ['肉|は|あまり|食べません。', 'にく|は|あまり|たべません。', 'I do not eat much meat.', 'I do not really eat meat.', 'I rarely eat meat.', 'I do not eat meat much.'],
      ['この|パン|は|おいしい|です。', 'この|パン|は|おいしい|です。', 'This bread is delicious.', 'This bread is tasty.', 'This bread is good.'],
      ['野菜|を|たくさん|食べます。', 'やさい|を|たくさん|たべます。', 'I eat a lot of vegetables.', 'I eat lots of vegetables.', 'I eat many vegetables.'],
      ['ご飯|を|食べました|か。', 'ごはん|を|たべました|か。', 'Did you eat?', 'Have you eaten?', 'Have you eaten yet?', 'Did you have a meal?'],
    ]),
    L('At the restaurant', [
      ['レストラン', 'レストラン', 'restaurant'],
      ['メニュー', 'メニュー', 'menu'],
      ['ください', 'ください', 'please (give me)', 'please', 'give me'],
      ['一つ', 'ひとつ', 'one (thing)', 'one thing'],
      ['二つ', 'ふたつ', 'two (things)', 'two things'],
      ['お会計', 'おかいけい', 'the bill / the check', 'bill', 'check', 'the bill'],
      ['いただきます', 'いただきます', 'let us eat (said before a meal)', 'thank you for the food', 'bon appetit'],
    ], [
      ['メニュー|を|ください。', 'メニュー|を|ください。', 'The menu, please.', 'Could I have the menu, please?', 'Can I have the menu, please?', 'Menu, please.'],
      ['ラーメン|を|一つ|ください。', 'ラーメン|を|ひとつ|ください。', 'One ramen, please.', 'One bowl of ramen, please.', 'Can I have one ramen, please?', '~ラーメンを一つお願いします。'],
      ['コーヒー|を|二つ|お願いします。', 'コーヒー|を|ふたつ|おねがいします。', 'Two coffees, please.', 'Could I have two coffees, please?', 'Can I have two coffees, please?', '~コーヒーを二つください。'],
      ['お会計|お願いします。', 'おかいけい|おねがいします。', 'The bill, please.', 'The check, please.', 'Could I have the bill, please?', 'Can I have the check, please?', '~お会計をお願いします。'],
      ['この|レストラン|は|おいしい|です。', 'この|レストラン|は|おいしい|です。', 'This restaurant is good.', 'The food at this restaurant is delicious.', 'This restaurant is delicious.'],
      ['いただきます。', 'いただきます。', 'Let us eat.', 'Thank you for the food.', 'Bon appetit.', 'Enjoy your meal.'],
    ]),
  ], { title: 'カフェで', lines: [
    ['店員', 'いらっしゃいませ。|ご注文|は？', 'いらっしゃいませ。|ごちゅうもん|は？', 'Welcome. What would you like?'],
    ['ケン', 'コーヒー|を|一つ|ください。', 'コーヒー|を|ひとつ|ください。', 'One coffee, please.'],
    ['エマ', '私|は|お茶|を|お願いします。', 'わたし|は|おちゃ|を|おねがいします。', 'Tea for me, please.'],
    ['店員', 'ケーキ|も|いかが|です|か。', 'ケーキ|も|いかが|です|か。', 'Would you like some cake too?'],
    ['ケン', 'はい、|チーズケーキ|を|二つ|ください。', 'はい、|チーズケーキ|を|ふたつ|ください。', 'Yes, two cheesecakes, please.'],
    ['エマ', 'いただきます！|わあ、|おいしい！', 'いただきます！|わあ、|おいしい！', 'Let us eat! Wow, it is delicious!'],
  ], q: [['What does Emma drink?', ['Tea', 'Coffee', 'Beer']], ['How many cheesecakes do they order?', ['Two', 'One', 'Three']]] }),

  U('Numbers and time', 'Count, tell the day, prices up to 100', `
    <h3>Numbers</h3>
    <p><b>一</b> ichi, <b>二</b> ni, <b>三</b> san, <b>四</b> yon (or shi), <b>五</b> go, <b>六</b> roku, <b>七</b> nana (or shichi), <b>八</b> hachi, <b>九</b> kyuu (or ku), <b>十</b> juu. Bigger numbers are built like sums: <b>十一</b> (juuichi) = 11, <b>二十</b> (nijuu) = 20, <b>九十八</b> (kyuujuuhachi) = 98, <b>百</b> (hyaku) = 100.</p>
    <h3>Days of the week</h3>
    <table><tr><td>月曜日</td><td>getsuyoubi</td><td>Monday (moon)</td></tr><tr><td>火曜日</td><td>kayoubi</td><td>Tuesday (fire)</td></tr><tr><td>水曜日</td><td>suiyoubi</td><td>Wednesday (water)</td></tr><tr><td>木曜日</td><td>mokuyoubi</td><td>Thursday (wood)</td></tr><tr><td>金曜日</td><td>kin’youbi</td><td>Friday (gold)</td></tr><tr><td>土曜日</td><td>doyoubi</td><td>Saturday (earth)</td></tr><tr><td>日曜日</td><td>nichiyoubi</td><td>Sunday (sun)</td></tr></table>
    <h3>に with times</h3>
    <p>Days and times take <b>に</b> (ni): <b>金曜日に</b> (kin’youbi ni) = on Friday. Words like <b>今日</b> (kyou, today), <b>明日</b> (ashita, tomorrow) and <b>昨日</b> (kinou, yesterday) take no に.</p>
    <h3>Prices</h3>
    <p>Prices are said in <b>円</b> (en, yen): <b>百円</b> (hyakuen) = 100 yen. Ask <b>いくらですか</b> (ikura desu ka), how much is it? <b>全部で</b> (zenbu de) = in total. The past of です is <b>でした</b> (deshita): <b>昨日は日曜日でした</b> = yesterday was Sunday.</p>`, [
    L('Numbers', [
      ['一', 'いち', 'one'],
      ['二', 'に', 'two'],
      ['三', 'さん', 'three'],
      ['四', 'よん', 'four'],
      ['五', 'ご', 'five'],
      ['六', 'ろく', 'six'],
      ['七', 'なな', 'seven'],
    ], [
      ['一、|二、|三。', 'いち、|に、|さん。', 'One, two, three.'],
      ['二|たす|三|は|五|です。', 'に|たす|さん|は|ご|です。', 'Two plus three is five.', 'Two and three make five.', 'Two plus three equals five.'],
      ['六|ひく|四|は|二|です。', 'ろく|ひく|よん|は|に|です。', 'Six minus four is two.', 'Six take away four is two.', 'Six minus four equals two.'],
      ['好き|な|数字|は|七|です。', 'すき|な|すうじ|は|なな|です。', 'My favourite number is seven.', 'My favourite number is 7.'],
      ['一|から|五|まで|数えてください。', 'いち|から|ご|まで|かぞえてください。', 'Please count from one to five.', 'Count from one to five, please.', 'Count from one to five.'],
    ]),
    L('Days', [
      ['今日', 'きょう', 'today'],
      ['明日', 'あした', 'tomorrow'],
      ['昨日', 'きのう', 'yesterday'],
      ['月曜日', 'げつようび', 'Monday'],
      ['金曜日', 'きんようび', 'Friday'],
      ['日曜日', 'にちようび', 'Sunday'],
      ['何曜日', 'なんようび', 'what day (of the week)', 'what day'],
    ], [
      ['今日|は|月曜日|です。', 'きょう|は|げつようび|です。', 'Today is Monday.', 'It is Monday today.'],
      ['明日|は|何曜日|です|か。', 'あした|は|なんようび|です|か。', 'What day is it tomorrow?', 'What day is tomorrow?'],
      ['昨日|は|日曜日|でした。', 'きのう|は|にちようび|でした。', 'Yesterday was Sunday.', 'It was Sunday yesterday.'],
      ['金曜日|に|東京|へ|行きます。', 'きんようび|に|とうきょう|へ|いきます。', 'I am going to Tokyo on Friday.', 'I will go to Tokyo on Friday.', 'I go to Tokyo on Friday.', '=東京|へ|金曜日|に|行きます。'],
      ['土曜日|と|日曜日|は|休み|です。', 'どようび|と|にちようび|は|やすみ|です。', 'I am off on Saturday and Sunday.', 'Saturday and Sunday are days off.', 'I have Saturdays and Sundays off.', 'Saturdays and Sundays are my days off.'],
      ['明日|は|水曜日|です|ね。', 'あした|は|すいようび|です|ね。', "Tomorrow is Wednesday, isn't it?", 'Tomorrow is Wednesday, right?', 'Tomorrow is Wednesday.'],
    ]),
    L('Up to 100', [
      ['八', 'はち', 'eight'],
      ['九', 'きゅう', 'nine'],
      ['十', 'じゅう', 'ten'],
      ['百', 'ひゃく', 'hundred', 'a hundred', 'one hundred'],
      ['円', 'えん', 'yen'],
      ['いくら', 'いくら', 'how much'],
      ['全部', 'ぜんぶ', 'all / everything', 'all', 'everything'],
    ], [
      ['これ|は|いくら|です|か。', 'これ|は|いくら|です|か。', 'How much is this?', 'How much does this cost?', 'How much is it?'],
      ['百円|です。', 'ひゃくえん|です。', 'It is a hundred yen.', 'It is one hundred yen.', 'It costs a hundred yen.', 'A hundred yen.'],
      ['ジュース|は|九十円|です。', 'ジュース|は|きゅうじゅうえん|です。', 'The juice is ninety yen.', 'Juice is ninety yen.', 'The juice costs ninety yen.'],
      ['十、|二十、|三十。', 'じゅう、|にじゅう、|さんじゅう。', 'Ten, twenty, thirty.'],
      ['全部|で|いくら|です|か。', 'ぜんぶ|で|いくら|です|か。', 'How much is it all together?', 'How much is it in total?', 'How much is everything?', 'How much altogether?'],
      ['全部|で|九十八円|です。', 'ぜんぶ|で|きゅうじゅうはちえん|です。', 'That is ninety-eight yen in total.', 'It is ninety-eight yen altogether.', 'That comes to ninety-eight yen.', 'In total it is ninety-eight yen.'],
    ]),
  ], { title: '金曜日にカラオケ', lines: [
    ['ケン', '明日|は|何曜日|です|か。', 'あした|は|なんようび|です|か。', 'What day is it tomorrow?'],
    ['さくら', '金曜日|です|よ。', 'きんようび|です|よ。', 'It is Friday.'],
    ['ケン', '金曜日|に|カラオケ|に|行きませんか。', 'きんようび|に|カラオケ|に|いきませんか。', 'Would you like to go to karaoke on Friday?'],
    ['さくら', 'いい|です|ね！|いくら|です|か。', 'いい|です|ね！|いくら|です|か。', 'Sounds good! How much is it?'],
    ['ケン', '一時間|五百円|です。', 'いちじかん|ごひゃくえん|です。', 'Five hundred yen an hour.'],
    ['さくら', '安い|です|ね。|じゃあ、|金曜日|に！', 'やすい|です|ね。|じゃあ、|きんようび|に！', 'That is cheap. See you on Friday, then!'],
  ], q: [['When are they going to karaoke?', ['On Friday', 'On Monday', 'On Sunday']], ['How much is karaoke for an hour?', ['500 yen', '100 yen', '90 yen']]] }),

  U('Around town', 'Places, directions and transport', `
    <h3>あります and います</h3>
    <p>Things and places “are there” with <b>あります</b> (arimasu), people and animals with <b>います</b> (imasu). <b>XにYがあります</b> = there is a Y at X: <b>近くにコンビニがあります</b> (chikaku ni konbini ga arimasu) = there is a convenience store nearby.</p>
    <h3>Where things are</h3>
    <p>Position words follow the place and <b>の</b>: <b>駅の前</b> (eki no mae) = in front of the station, <b>駅の後ろ</b> (eki no ushiro) = behind the station, <b>学校の近く</b> (gakkou no chikaku) = near the school.</p>
    <h3>Particles for getting around</h3>
    <p><b>へ</b> (e) or <b>に</b> (ni) = to: <b>東京へ行きます</b>. <b>で</b> (de) = by: <b>電車で</b> (densha de) = by train. <b>まで</b> (made) = as far as: <b>駅まで</b>. You get on a train or bus with <b>に</b>: <b>バスに乗ります</b> (basu ni norimasu).</p>
    <h3>Please do: てください</h3>
    <p>To ask someone to do something, use the て form of the verb and <b>ください</b>: <b>行ってください</b> (itte kudasai) = please go, <b>曲がってください</b> (magatte kudasai) = please turn. You will learn how to make the て form later.</p>`, [
    L('In the city', [
      ['駅', 'えき', 'station', 'train station'],
      ['病院', 'びょういん', 'hospital'],
      ['コンビニ', 'コンビニ', 'convenience store', 'corner shop'],
      ['公園', 'こうえん', 'park'],
      ['学校', 'がっこう', 'school'],
      ['スーパー', 'スーパー', 'supermarket'],
      ['近く', 'ちかく', 'near / nearby', 'near', 'nearby', 'close to'],
    ], [
      ['駅|は|どこ|です|か。', 'えき|は|どこ|です|か。', 'Where is the station?', 'Where is the train station?'],
      ['近く|に|コンビニ|が|あります。', 'ちかく|に|コンビニ|が|あります。', 'There is a convenience store nearby.', 'There is a convenience store near here.'],
      ['学校|の|近く|に|公園|が|あります。', 'がっこう|の|ちかく|に|こうえん|が|あります。', 'There is a park near the school.', 'There is a park by the school.'],
      ['病院|は|駅|の|前|です。', 'びょういん|は|えき|の|まえ|です。', 'The hospital is in front of the station.'],
      ['この|近く|に|スーパー|は|あります|か。', 'この|ちかく|に|スーパー|は|あります|か。', 'Is there a supermarket near here?', 'Is there a supermarket around here?', 'Is there a supermarket nearby?'],
      ['公園|に|子供|が|たくさん|います。', 'こうえん|に|こども|が|たくさん|います。', 'There are a lot of children in the park.', 'There are many children in the park.', 'There are lots of kids in the park.'],
    ]),
    L('Directions', [
      ['右', 'みぎ', 'right (direction)', 'right'],
      ['左', 'ひだり', 'left (direction)', 'left'],
      ['まっすぐ', 'まっすぐ', 'straight (ahead)', 'straight', 'straight ahead', 'straight on'],
      ['前', 'まえ', 'front / in front of / before', 'front', 'in front of', 'before'],
      ['後ろ', 'うしろ', 'behind / back', 'behind', 'back'],
      ['曲がる', 'まがる', 'to turn', 'turn'],
      ['ここ', 'ここ', 'here', 'this place'],
    ], [
      ['まっすぐ|行ってください。', 'まっすぐ|いってください。', 'Go straight on, please.', 'Please go straight ahead.', 'Go straight ahead.', 'Go straight.'],
      ['次|の|角|を|右|に|曲がってください。', 'つぎ|の|かど|を|みぎ|に|まがってください。', 'Please turn right at the next corner.', 'Turn right at the next corner.'],
      ['銀行|は|左|です。', 'ぎんこう|は|ひだり|です。', 'The bank is on the left.', 'The bank is on your left.'],
      ['駅|の|後ろ|に|公園|が|あります。', 'えき|の|うしろ|に|こうえん|が|あります。', 'There is a park behind the station.', 'Behind the station there is a park.'],
      ['ここ|は|どこ|です|か。', 'ここ|は|どこ|です|か。', 'Where am I?', 'Where are we?', 'Where is this?', 'What is this place?'],
      ['トイレ|は|あそこ|です。', 'トイレ|は|あそこ|です。', 'The toilet is over there.', 'The toilets are over there.', 'The restroom is over there.', 'The bathroom is over there.'],
    ]),
    L('Transport', [
      ['電車', 'でんしゃ', 'train'],
      ['バス', 'バス', 'bus'],
      ['車', 'くるま', 'car'],
      ['自転車', 'じてんしゃ', 'bicycle', 'bike'],
      ['行く', 'いく', 'to go', 'go'],
      ['歩く', 'あるく', 'to walk', 'walk'],
      ['乗る', 'のる', 'to ride / to get on (transport)', 'ride', 'get on', 'take'],
    ], [
      ['電車|で|行きます。', 'でんしゃ|で|いきます。', 'I go by train.', 'I will go by train.', 'I am going by train.', 'We will go by train.'],
      ['学校|へ|自転車|で|行きます。', 'がっこう|へ|じてんしゃ|で|いきます。', 'I go to school by bicycle.', 'I go to school by bike.', 'I cycle to school.', '=自転車|で|学校|へ|行きます。'],
      ['駅|まで|歩きます。', 'えき|まで|あるきます。', 'I walk to the station.', 'I will walk to the station.'],
      ['バス|に|乗ります。', 'バス|に|のります。', 'I take the bus.', 'I get on the bus.', 'I will take the bus.', 'I ride the bus.'],
      ['父|は|車|で|会社|へ|行きます。', 'ちち|は|くるま|で|かいしゃ|へ|いきます。', 'My father goes to work by car.', 'My father drives to work.', 'My father goes to the office by car.', 'My dad goes to work by car.'],
      ['東京|まで|電車|で|一時間|です。', 'とうきょう|まで|でんしゃ|で|いちじかん|です。', 'It is an hour to Tokyo by train.', 'Tokyo is an hour away by train.', 'It takes an hour to Tokyo by train.'],
    ]),
  ], { title: '駅はどこですか', lines: [
    ['トム', 'すみません、|駅|は|どこ|です|か。', 'すみません、|えき|は|どこ|です|か。', 'Excuse me, where is the station?'],
    ['女の人', '駅|です|か。|この|道|を|まっすぐ|行ってください。', 'えき|です|か。|この|みち|を|まっすぐ|いってください。', 'The station? Go straight along this street.'],
    ['トム', 'まっすぐ|です|ね。', 'まっすぐ|です|ね。', 'Straight on, right?'],
    ['女の人', 'はい。|コンビニ|の|角|を|左|に|曲がってください。', 'はい。|コンビニ|の|かど|を|ひだり|に|まがってください。', 'Yes. Turn left at the corner with the convenience store.'],
    ['トム', '歩いて|何分|です|か。', 'あるいて|なんぷん|です|か。', 'How many minutes is it on foot?'],
    ['女の人', '五分|ぐらい|です|よ。', 'ごふん|ぐらい|です|よ。', 'About five minutes.'],
  ], q: [['Where should Tom turn left?', ['At the convenience store', 'At the bank', 'At the park']], ['How long is the walk?', ['About five minutes', 'About an hour', 'About ten minutes']]] }),

  U('Daily life', 'Everyday actions, languages and work', `
    <h3>The ます form</h3>
    <p>Verbs ending in <b>-る</b> after e or i usually just swap る for ます: <b>食べる → 食べます</b>, <b>見る → 見ます</b> (mimasu). The others change their last sound to the i-row: <b>読む → 読みます</b> (yomimasu), <b>書く → 書きます</b> (kakimasu), <b>話す → 話します</b> (hanashimasu). Only two verbs are irregular: <b>する → します</b> (shimasu, do) and <b>来る → 来ます</b> (kimasu, come).</p>
    <h3>する verbs</h3>
    <p>Many nouns become verbs with <b>します</b>: <b>勉強</b> (benkyou, study) → <b>勉強します</b> = I study.</p>
    <h3>ています: doing now, or for a living</h3>
    <p>The て form plus <b>います</b> describes what is going on now or what someone regularly does: <b>銀行で働いています</b> (ginkou de hataraite imasu) = he works at a bank.</p>
    <h3>Languages</h3>
    <p>Add <b>語</b> (go) to a country: <b>日本語</b> (nihongo), <b>スペイン語</b> (supeingo). English is <b>英語</b> (eigo). <b>分かる</b> (wakaru, understand) takes <b>が</b>: <b>英語が分かります</b> = I understand English. When someone praises your Japanese, a modest <b>いいえ、まだまだです</b> (iie, madamada desu) is the usual answer.</p>`, [
    L('Activities', [
      ['見る', 'みる', 'to see / to watch', 'see', 'watch', 'look'],
      ['読む', 'よむ', 'to read', 'read'],
      ['聞く', 'きく', 'to listen / to ask', 'listen', 'hear', 'ask'],
      ['書く', 'かく', 'to write', 'write'],
      ['本', 'ほん', 'book'],
      ['映画', 'えいが', 'film / movie', 'film', 'movie'],
      ['音楽', 'おんがく', 'music'],
    ], [
      ['毎日|本|を|読みます。', 'まいにち|ほん|を|よみます。', 'I read books every day.', 'I read a book every day.', 'I read every day.'],
      ['週末|に|映画|を|見ます。', 'しゅうまつ|に|えいが|を|みます。', 'I watch films at the weekend.', 'I watch movies on weekends.', 'I watch movies on the weekend.', 'I see a film at the weekend.'],
      ['音楽|を|聞きます|か。', 'おんがく|を|ききます|か。', 'Do you listen to music?'],
      ['手紙|を|書きます。', 'てがみ|を|かきます。', 'I write a letter.', 'I am writing a letter.', 'I will write a letter.', 'I write letters.'],
      ['テレビ|は|あまり|見ません。', 'テレビ|は|あまり|みません。', 'I do not watch much TV.', 'I do not really watch TV.', 'I rarely watch TV.', 'I do not watch TV much.'],
      ['昨日|映画|を|見ました。', 'きのう|えいが|を|みました。', 'I watched a film yesterday.', 'I saw a movie yesterday.', 'I watched a movie yesterday.', 'I saw a film yesterday.', '=映画|を|昨日|見ました。'],
    ]),
    L('Languages', [
      ['日本語', 'にほんご', 'Japanese (language)', 'Japanese', 'the Japanese language'],
      ['英語', 'えいご', 'English (language)', 'English'],
      ['話す', 'はなす', 'to speak / to talk', 'speak', 'talk'],
      ['分かる', 'わかる', 'to understand', 'understand', 'know'],
      ['少し', 'すこし', 'a little / a bit', 'a little', 'a bit', 'a few'],
      ['勉強', 'べんきょう', 'study / studying', 'study', 'studying'],
      ['言葉', 'ことば', 'word / language', 'word', 'words', 'language'],
    ], [
      ['日本語|を|少し|話します。', 'にほんご|を|すこし|はなします。', 'I speak a little Japanese.', 'I speak Japanese a little.', 'I speak a bit of Japanese.'],
      ['英語|が|分かります|か。', 'えいご|が|わかります|か。', 'Do you understand English?', 'Do you speak English?'],
      ['すみません、|分かりません。', 'すみません、|わかりません。', 'Sorry, I do not understand.', 'Excuse me, I do not understand.', 'Sorry, I do not know.'],
      ['毎日|日本語|を|勉強します。', 'まいにち|にほんご|を|べんきょうします。', 'I study Japanese every day.', 'I learn Japanese every day.'],
      ['この|言葉|は|英語|で|何|です|か。', 'この|ことば|は|えいご|で|なん|です|か。', 'What is this word in English?', 'How do you say this word in English?'],
      ['もう一度|お願いします。', 'もういちど|おねがいします。', 'Once more, please.', 'One more time, please.', 'Again, please.', 'Could you say that again, please?'],
    ]),
    L('Work and study', [
      ['会社', 'かいしゃ', 'company / office', 'company', 'office', 'firm'],
      ['会社員', 'かいしゃいん', 'office worker / company employee', 'office worker', 'company employee', 'employee'],
      ['仕事', 'しごと', 'work / job', 'work', 'job'],
      ['働く', 'はたらく', 'to work', 'work'],
      ['大学', 'だいがく', 'university / college', 'university', 'college'],
      ['毎日', 'まいにち', 'every day', 'daily'],
      ['忙しい', 'いそがしい', 'busy'],
    ], [
      ['私|は|会社員|です。', 'わたし|は|かいしゃいん|です。', 'I am an office worker.', 'I am a company employee.', 'I work for a company.', '~会社員です。'],
      ['兄|は|銀行|で|働いています。', 'あに|は|ぎんこう|で|はたらいています。', 'My older brother works at a bank.', 'My brother works at a bank.', 'My older brother is working at a bank.', 'My big brother works at a bank.'],
      ['姉|は|大学|で|英語|を|勉強しています。', 'あね|は|だいがく|で|えいご|を|べんきょうしています。', 'My older sister studies English at university.', 'My sister studies English at university.', 'My older sister is studying English at university.', 'My sister is studying English at university.', 'My sister studies English at college.'],
      ['仕事|は|何|です|か。', 'しごと|は|なん|です|か。', 'What is your job?', 'What do you do?', 'What do you do for work?', 'What do you do for a living?', '~お仕事は何ですか。'],
      ['毎日|忙しい|です。', 'まいにち|いそがしい|です。', 'I am busy every day.', 'I am busy every single day.'],
      ['会社|は|駅|の|近く|です。', 'かいしゃ|は|えき|の|ちかく|です。', 'The office is near the station.', 'My office is near the station.', 'My company is near the station.', 'The company is near the station.'],
    ]),
  ], { title: '言葉の交換', lines: [
    ['マリア', '山本さん|は|英語|を|話します|か。', 'やまもとさん|は|えいご|を|はなします|か。', 'Do you speak English, Mr Yamamoto?'],
    ['山本', '少し|話します。|マリアさん|は|日本語|が|上手|です|ね。', 'すこし|はなします。|マリアさん|は|にほんご|が|じょうず|です|ね。', 'A little. Your Japanese is very good, Maria.'],
    ['マリア', 'いいえ、|まだまだ|です。|毎日|勉強しています。', 'いいえ、|まだまだ|です。|まいにち|べんきょうしています。', 'Oh no, I still have a long way to go. I study every day.'],
    ['山本', 'お仕事|は？', 'おしごと|は？', 'And what do you do?'],
    ['マリア', '大学|で|スペイン語|を|教えています。', 'だいがく|で|スペインご|を|おしえています。', 'I teach Spanish at a university.'],
    ['山本', 'そうです|か。|私|は|会社員|です。|毎日|忙しい|です|よ。', 'そうです|か。|わたし|は|かいしゃいん|です。|まいにち|いそがしい|です|よ。', 'I see. I am an office worker. I am busy every day.'],
  ], q: [['What does Maria teach?', ['Spanish', 'English', 'Japanese']], ["What is Mr Yamamoto's job?", ['Office worker', 'Teacher', 'Student']]] }),

  U('Shopping', 'Colours, clothes and prices', `
    <h3>Colours</h3>
    <p>Some colours are い-adjectives: <b>赤い</b> (akai, red), <b>青い</b> (aoi, blue), <b>白い</b> (shiroi, white), <b>黒い</b> (kuroi, black), <b>黄色い</b> (kiiroi, yellow). Drop the い to get the noun: <b>青が好きです</b> = I like blue. Others are only nouns and take <b>の</b>: <b>緑のシャツ</b> (midori no shatsu) = a green shirt. <b>青</b> also covers the green of traffic lights and fresh leaves.</p>
    <h3>これ, それ, あれ</h3>
    <table><tr><td>これ / この…</td><td>this (near me)</td></tr><tr><td>それ / その…</td><td>that (near you)</td></tr><tr><td>あれ / あの…</td><td>that (over there)</td></tr><tr><td>どれ / どの…</td><td>which</td></tr></table>
    <p><b>これ</b> stands alone; <b>この</b> needs a noun: <b>これは高いです</b>, <b>このかばんは高いです</b>.</p>
    <h3>Three ways to wear</h3>
    <p><b>着る</b> (kiru) for shirts, jackets and coats, <b>はく</b> (haku) for trousers, skirts, socks and shoes, <b>かぶる</b> (kaburu) for hats.</p>
    <h3>Big numbers</h3>
    <p><b>千</b> (sen) = 1,000 and <b>万</b> (man) = 10,000, so 10,000 yen is <b>一万円</b> (ichiman en), not “ten thousand”. Shop staff speak very politely: <b>こちら</b> (kochira) for “this one”, <b>どうぞ</b> (douzo) for “go ahead”.</p>`, [
    L('Colours', [
      ['赤い', 'あかい', 'red'],
      ['青い', 'あおい', 'blue'],
      ['白い', 'しろい', 'white'],
      ['黒い', 'くろい', 'black'],
      ['黄色い', 'きいろい', 'yellow'],
      ['緑', 'みどり', 'green'],
      ['色', 'いろ', 'colour', 'color'],
    ], [
      ['何色|が|好き|です|か。', 'なにいろ|が|すき|です|か。', 'What colour do you like?', 'What is your favourite colour?', 'Which colour do you like?'],
      ['青|が|好き|です。', 'あお|が|すき|です。', 'I like blue.', 'I love blue.'],
      ['この|赤い|かばん|は|いくら|です|か。', 'この|あかい|かばん|は|いくら|です|か。', 'How much is this red bag?', 'How much does this red bag cost?'],
      ['緑|の|シャツ|を|ください。', 'みどり|の|シャツ|を|ください。', 'The green shirt, please.', 'A green shirt, please.', 'I will take the green shirt.'],
      ['黒い|猫|と|白い|犬|が|います。', 'くろい|ねこ|と|しろい|いぬ|が|います。', 'I have a black cat and a white dog.', 'There is a black cat and a white dog.', 'We have a black cat and a white dog.'],
      ['信号|が|青|に|なりました。', 'しんごう|が|あお|に|なりました。', 'The light turned green.', 'The traffic light has turned green.', 'The lights changed to green.'],
    ]),
    L('Clothes', [
      ['服', 'ふく', 'clothes', 'clothing'],
      ['シャツ', 'シャツ', 'shirt'],
      ['靴', 'くつ', 'shoes', 'shoe'],
      ['かばん', 'かばん', 'bag'],
      ['帽子', 'ぼうし', 'hat / cap', 'hat', 'cap'],
      ['着る', 'きる', 'to wear (shirts, coats)', 'wear', 'put on'],
      ['はく', 'はく', 'to wear (trousers, shoes)', 'wear', 'put on'],
    ], [
      ['新しい|服|を|買いました。', 'あたらしい|ふく|を|かいました。', 'I bought new clothes.', 'I bought some new clothes.'],
      ['白い|シャツ|を|着ます。', 'しろい|シャツ|を|きます。', 'I wear a white shirt.', 'I will wear a white shirt.', 'I am going to wear a white shirt.'],
      ['黒い|靴|を|はきます。', 'くろい|くつ|を|はきます。', 'I wear black shoes.', 'I will wear black shoes.', 'I put on black shoes.'],
      ['帽子|を|かぶります。', 'ぼうし|を|かぶります。', 'I put on a hat.', 'I wear a hat.', 'I will wear a hat.'],
      ['この|かばん|は|高い|です|ね。', 'この|かばん|は|たかい|です|ね。', "This bag is expensive, isn't it?", 'This bag is expensive.', 'This bag is pricey.'],
      ['これ|を|試着しても|いい|です|か。', 'これ|を|しちゃくしても|いい|です|か。', 'May I try this on?', 'Can I try this on?', 'Could I try this on?'],
    ]),
    L('Prices', [
      ['買う', 'かう', 'to buy', 'buy'],
      ['安い', 'やすい', 'cheap / inexpensive', 'cheap', 'inexpensive'],
      ['店', 'みせ', 'shop / store', 'shop', 'store'],
      ['大きい', 'おおきい', 'big / large', 'big', 'large'],
      ['小さい', 'ちいさい', 'small / little', 'small', 'little'],
      ['新しい', 'あたらしい', 'new'],
      ['それ', 'それ', 'that (one, near you)', 'that', 'that one', 'it'],
    ], [
      ['それ|は|いくら|です|か。', 'それ|は|いくら|です|か。', 'How much is that?', 'How much is it?', 'How much does that cost?'],
      ['この|店|は|安い|です。', 'この|みせ|は|やすい|です。', 'This shop is cheap.', 'This store is cheap.', 'Things are cheap in this shop.'],
      ['もう少し|大きい|の|は|あります|か。', 'もうすこし|おおきい|の|は|あります|か。', 'Do you have a slightly bigger one?', 'Do you have a bigger one?', 'Is there a slightly bigger one?', 'Do you have one a little bigger?'],
      ['小さい|かばん|を|買いました。', 'ちいさい|かばん|を|かいました。', 'I bought a small bag.', 'I bought a little bag.'],
      ['それ|を|ください。', 'それ|を|ください。', 'I will take that one.', 'That one, please.', 'I will take it.', 'Can I have that, please?'],
      ['新しい|靴|は|一万円|でした。', 'あたらしい|くつ|は|いちまんえん|でした。', 'The new shoes were ten thousand yen.', 'My new shoes were ten thousand yen.', 'My new shoes cost ten thousand yen.', 'The new shoes cost ten thousand yen.'],
    ]),
  ], { title: '服の店で', lines: [
    ['エマ', 'すみません、|この|シャツ|は|いくら|です|か。', 'すみません、|この|シャツ|は|いくら|です|か。', 'Excuse me, how much is this shirt?'],
    ['店員', '三千円|です。|白|と|青|が|あります。', 'さんぜんえん|です。|しろ|と|あお|が|あります。', 'It is three thousand yen. We have it in white and blue.'],
    ['エマ', '青|が|いい|です。|試着しても|いい|です|か。', 'あお|が|いい|です。|しちゃくしても|いい|です|か。', 'I would like the blue one. May I try it on?'],
    ['店員', 'はい、|どうぞ。', 'はい、|どうぞ。', 'Yes, go ahead.'],
    ['エマ', 'ちょっと|小さい|です。|もう少し|大きい|の|は|あります|か。', 'ちょっと|ちいさい|です。|もうすこし|おおきい|の|は|あります|か。', 'It is a bit small. Do you have a bigger one?'],
    ['店員', 'はい、|こちら|は|いかが|です|か。', 'はい、|こちら|は|いかが|です|か。', 'Yes, how about this one?'],
  ], q: [['How much is the shirt?', ['3,000 yen', '300 yen', '10,000 yen']], ['Which colour does Emma want?', ['Blue', 'White', 'Red']]] }),

  U('Home and routine', 'Your home, your day and telling the time', `
    <h3>Telling the time</h3>
    <p><b>時</b> (ji) is o’clock, <b>分</b> (fun or pun) minutes and <b>半</b> (han) half past: <b>三時半</b> (sanji han) = half past three. Watch out for <b>四時</b> (yoji), <b>七時</b> (shichiji) and <b>九時</b> (kuji). <b>午前</b> (gozen, a.m.) and <b>午後</b> (gogo, p.m.) come before the time: <b>午後二時</b> = 2 p.m.</p>
    <h3>Times take に</h3>
    <p>A clock time takes <b>に</b>: <b>六時に起きます</b> (rokuji ni okimasu) = I get up at six. <b>毎</b> (mai) means every: <b>毎日</b> (mainichi), <b>毎朝</b> (maiasa), <b>毎晩</b> (maiban).</p>
    <h3>Where someone is</h3>
    <p><b>Xは[place]にいます</b> says where a person is: <b>母は台所にいます</b> (haha wa daidokoro ni imasu) = my mother is in the kitchen. For things, use あります. “I live in …” uses the ています form: <b>京都に住んでいます</b> (Kyouto ni sunde imasu).</p>
    <h3>Japanese homes</h3>
    <p>You take your shoes off at the entrance, the <i>genkan</i>. People bathe in the evening: you wash and rinse first, and only then get into the hot <b>お風呂</b> (ofuro) to soak, so the water stays clean for the whole family.</p>`, [
    L('At home', [
      ['家', 'いえ', 'house / home', 'house', 'home'],
      ['部屋', 'へや', 'room'],
      ['台所', 'だいどころ', 'kitchen'],
      ['お風呂', 'おふろ', 'bath / bathroom', 'bath', 'bathtub'],
      ['ベッド', 'ベッド', 'bed'],
      ['窓', 'まど', 'window'],
      ['住む', 'すむ', 'to live (somewhere)', 'live'],
    ], [
      ['私|の|家|は|小さい|です。', 'わたし|の|いえ|は|ちいさい|です。', 'My house is small.', 'My home is small.', '~うちは小さいです。'],
      ['部屋|に|ベッド|と|机|が|あります。', 'へや|に|ベッド|と|つくえ|が|あります。', 'There is a bed and a desk in the room.', 'There are a bed and a desk in the room.', 'My room has a bed and a desk.', 'The room has a bed and a desk.'],
      ['母|は|台所|に|います。', 'はは|は|だいどころ|に|います。', 'My mother is in the kitchen.', 'My mum is in the kitchen.', 'My mom is in the kitchen.'],
      ['毎晩|お風呂|に|入ります。', 'まいばん|おふろ|に|はいります。', 'I take a bath every evening.', 'I have a bath every night.', 'I take a bath every night.', 'I have a bath every evening.'],
      ['窓|を|開けてください。', 'まど|を|あけてください。', 'Please open the window.', 'Open the window, please.', 'Could you open the window, please?'],
      ['京都|に|住んでいます。', 'きょうと|に|すんでいます。', 'I live in Kyoto.', 'We live in Kyoto.', 'I am living in Kyoto.'],
    ]),
    L('My day', [
      ['起きる', 'おきる', 'to get up / to wake up', 'get up', 'wake up'],
      ['寝る', 'ねる', 'to sleep / to go to bed', 'sleep', 'go to bed'],
      ['朝', 'あさ', 'morning'],
      ['夜', 'よる', 'night / evening', 'night', 'evening'],
      ['帰る', 'かえる', 'to go home / to return', 'go home', 'return', 'come home', 'go back'],
      ['する', 'する', 'to do', 'do'],
      ['晩ご飯', 'ばんごはん', 'dinner / supper', 'dinner', 'supper', 'evening meal'],
    ], [
      ['毎朝|六時|に|起きます。', 'まいあさ|ろくじ|に|おきます。', 'I get up at six every morning.', 'I wake up at six every morning.', "I get up at six o'clock every morning."],
      ['夜|十一時|に|寝ます。', 'よる|じゅういちじ|に|ねます。', 'I go to bed at eleven at night.', 'I sleep at eleven at night.', "I go to bed at eleven o'clock at night."],
      ['朝|は|いつも|コーヒー|を|飲みます。', 'あさ|は|いつも|コーヒー|を|のみます。', 'I always drink coffee in the morning.', 'In the morning I always drink coffee.', 'I always have coffee in the morning.'],
      ['七時|に|家|に|帰ります。', 'しちじ|に|いえ|に|かえります。', 'I go home at seven.', 'I get home at seven.', 'I come home at seven.', "I go home at seven o'clock."],
      ['晩ご飯|の|後|で|テレビ|を|見ます。', 'ばんごはん|の|あと|で|テレビ|を|みます。', 'I watch TV after dinner.', 'After dinner I watch TV.', 'I watch television after dinner.'],
      ['週末|は|何|を|します|か。', 'しゅうまつ|は|なに|を|します|か。', 'What do you do at the weekend?', 'What do you do on weekends?', 'What are you doing at the weekend?', 'What will you do at the weekend?'],
    ]),
    L('Telling the time', [
      ['時間', 'じかん', 'time / hours', 'time', 'hours'],
      ['今', 'いま', 'now'],
      ['何時', 'なんじ', 'what time'],
      ['半', 'はん', 'half (past)', 'half', 'half past'],
      ['午前', 'ごぜん', 'morning (a.m.)', 'morning', 'a.m.', 'in the morning'],
      ['午後', 'ごご', 'afternoon (p.m.)', 'afternoon', 'p.m.', 'in the afternoon'],
      ['時計', 'とけい', 'clock / watch', 'clock', 'watch'],
    ], [
      ['今|何時|です|か。', 'いま|なんじ|です|か。', 'What time is it now?', 'What time is it?'],
      ['三時|半|です。', 'さんじ|はん|です。', 'It is half past three.', 'It is three thirty.'],
      ['午前|九時|に|会社|へ|行きます。', 'ごぜん|くじ|に|かいしゃ|へ|いきます。', 'I go to the office at nine in the morning.', 'I go to work at nine in the morning.'],
      ['授業|は|午後|二時|から|です。', 'じゅぎょう|は|ごご|にじ|から|です。', 'The class starts at two in the afternoon.', 'Class is from two in the afternoon.', 'The lesson starts at two in the afternoon.'],
      ['時間|が|ありません。', 'じかん|が|ありません。', 'I do not have time.', 'I have no time.', 'There is no time.'],
      ['この|時計|は|五分|遅れています。', 'この|とけい|は|ごふん|おくれています。', 'This clock is five minutes slow.', 'This watch is five minutes slow.'],
    ]),
  ], { title: '朝型と夜型', lines: [
    ['ゆき', 'トムさん|は|毎朝|何時|に|起きます|か。', 'トムさん|は|まいあさ|なんじ|に|おきます|か。', 'What time do you get up in the morning, Tom?'],
    ['トム', '七時|半|です。|ゆきさん|は？', 'しちじ|はん|です。|ゆきさん|は？', 'At half past seven. And you, Yuki?'],
    ['ゆき', '私|は|五時|です。|朝|ジョギング|を|します。', 'わたし|は|ごじ|です。|あさ|ジョギング|を|します。', 'At five. I go jogging in the morning.'],
    ['トム', '五時！|早い|です|ね。|夜|は|何時|に|寝ます|か。', 'ごじ！|はやい|です|ね。|よる|は|なんじ|に|ねます|か。', 'Five! That is early. What time do you go to bed?'],
    ['ゆき', '十時|です。|トムさん|は？', 'じゅうじ|です。|トムさん|は？', 'At ten. And you?'],
    ['トム', 'いつも|一時|ぐらい|です。|だから|朝|は|眠い|です。', 'いつも|いちじ|ぐらい|です。|だから|あさ|は|ねむい|です。', 'Usually around one. That is why I am sleepy in the morning.'],
  ], q: [['What time does Yuki get up?', ['At five', 'At half past seven', 'At ten']], ['Why is Tom sleepy in the morning?', ['He goes to bed late', 'He goes jogging', 'He works at night']]] }),

  U('Weather and free time', 'Seasons, weather and hobbies', `
    <h3>Talking about the weather</h3>
    <p><b>暑い</b> (atsui) is hot weather and <b>寒い</b> (samui) cold weather; a hot drink or a cold hand use other words. Rain and snow “fall”: <b>雨が降ります</b> (ame ga furimasu) = it will rain, <b>雨が降っています</b> (ame ga futte imasu) = it is raining now. Weather small talk is a classic opener: <b>いい天気ですね</b> (ii tenki desu ne).</p>
    <h3>Four seasons</h3>
    <p><b>春</b> (haru), <b>夏</b> (natsu), <b>秋</b> (aki), <b>冬</b> (fuyu). In spring people hold <i>hanami</i>, picnics under the cherry blossoms (<b>桜</b>, sakura); June brings the rainy season, and summers are hot and humid.</p>
    <h3>Liking doing things: のが好き</h3>
    <p>Put <b>の</b> after the dictionary form of a verb to make it a noun: <b>写真を撮るのが好きです</b> (shashin o toru no ga suki desu) = I like taking photos.</p>
    <h3>とても and あまり</h3>
    <p><b>とても</b> (totemo) = very: <b>とても寒いです</b>. <b>あまり</b> (amari) = not very, and it always goes with a negative: <b>あまり見ません</b> = I do not watch it much.</p>`, [
    L('Weather', [
      ['天気', 'てんき', 'weather'],
      ['雨', 'あめ', 'rain'],
      ['雪', 'ゆき', 'snow'],
      ['晴れ', 'はれ', 'sunny weather / clear skies', 'sunny', 'fine weather', 'clear skies'],
      ['暑い', 'あつい', 'hot (weather)', 'hot'],
      ['寒い', 'さむい', 'cold (weather)', 'cold'],
      ['降る', 'ふる', 'to fall (rain, snow)', 'fall', 'rain', 'snow'],
    ], [
      ['今日|は|いい|天気|です|ね。', 'きょう|は|いい|てんき|です|ね。', "It is nice weather today, isn't it?", "Nice weather today, isn't it?", 'The weather is nice today.', 'It is lovely weather today.'],
      ['雨|が|降っています。', 'あめ|が|ふっています。', 'It is raining.', 'It is raining now.'],
      ['明日|は|雪|が|降ります。', 'あした|は|ゆき|が|ふります。', 'It will snow tomorrow.', 'It is going to snow tomorrow.', 'Tomorrow it will snow.'],
      ['今日|は|暑い|です|ね。', 'きょう|は|あつい|です|ね。', "It is hot today, isn't it?", 'It is hot today.'],
      ['外|は|寒い|です。', 'そと|は|さむい|です。', 'It is cold outside.', 'It is cold out.'],
      ['明日|は|晴れ|です。', 'あした|は|はれ|です。', 'It will be sunny tomorrow.', 'Tomorrow will be sunny.', 'Tomorrow will be fine.', 'Tomorrow will be clear.'],
    ]),
    L('Seasons', [
      ['春', 'はる', 'spring'],
      ['夏', 'なつ', 'summer'],
      ['秋', 'あき', 'autumn / fall', 'autumn', 'fall'],
      ['冬', 'ふゆ', 'winter'],
      ['季節', 'きせつ', 'season'],
      ['桜', 'さくら', 'cherry blossom(s)', 'cherry blossom', 'cherry blossoms', 'cherry tree'],
      ['暖かい', 'あたたかい', 'warm'],
    ], [
      ['どの|季節|が|好き|です|か。', 'どの|きせつ|が|すき|です|か。', 'Which season do you like?', 'Which season do you like best?', 'What season do you like?'],
      ['春|は|暖かい|です。', 'はる|は|あたたかい|です。', 'It is warm in spring.', 'Spring is warm.'],
      ['四月|に|桜|が|咲きます。', 'しがつ|に|さくら|が|さきます。', 'The cherry blossoms bloom in April.', 'Cherry blossoms bloom in April.', 'The cherry trees blossom in April.', 'Cherry blossoms come out in April.'],
      ['日本|の|夏|は|とても|暑い|です。', 'にほん|の|なつ|は|とても|あつい|です。', 'Summer in Japan is very hot.', 'Japanese summers are very hot.', 'The summer in Japan is very hot.'],
      ['秋|は|涼しい|です。', 'あき|は|すずしい|です。', 'It is cool in autumn.', 'Autumn is cool.', 'Fall is cool.', 'It is cool in the fall.'],
      ['冬|に|スキー|を|します。', 'ふゆ|に|スキー|を|します。', 'I ski in winter.', 'I go skiing in winter.', 'In winter I ski.'],
    ]),
    L('Hobbies', [
      ['趣味', 'しゅみ', 'hobby', 'hobbies', 'interest'],
      ['スポーツ', 'スポーツ', 'sport / sports', 'sport', 'sports'],
      ['料理', 'りょうり', 'cooking / dish', 'cooking', 'dish', 'cuisine'],
      ['写真', 'しゃしん', 'photo / photograph', 'photo', 'photograph', 'picture'],
      ['撮る', 'とる', 'to take (a photo)', 'take', 'take a photo'],
      ['歌う', 'うたう', 'to sing', 'sing'],
      ['泳ぐ', 'およぐ', 'to swim', 'swim'],
    ], [
      ['趣味|は|何|です|か。', 'しゅみ|は|なん|です|か。', 'What are your hobbies?', 'What is your hobby?', 'What do you do for fun?', '~ご趣味は何ですか。'],
      ['私|の|趣味|は|料理|です。', 'わたし|の|しゅみ|は|りょうり|です。', 'My hobby is cooking.', 'Cooking is my hobby.', '~趣味は料理です。'],
      ['スポーツ|が|好き|です|か。', 'スポーツ|が|すき|です|か。', 'Do you like sport?', 'Do you like sports?'],
      ['写真|を|撮る|の|が|好き|です。', 'しゃしん|を|とる|の|が|すき|です。', 'I like taking photos.', 'I like taking pictures.', 'I love taking photos.'],
      ['夏|は|海|で|泳ぎます。', 'なつ|は|うみ|で|およぎます。', 'In summer I swim in the sea.', 'I swim in the sea in summer.', 'I swim in the ocean in summer.'],
      ['カラオケ|で|歌いました。', 'カラオケ|で|うたいました。', 'I sang at karaoke.', 'We sang at karaoke.', 'We sang karaoke.', 'I sang karaoke.'],
    ]),
  ], { title: '週末の予定', lines: [
    ['ケン', '週末|は|何|を|します|か。', 'しゅうまつ|は|なに|を|します|か。', 'What are you doing at the weekend?'],
    ['エマ', '天気|が|よかったら、|公園|で|写真|を|撮ります。', 'てんき|が|よかったら、|こうえん|で|しゃしん|を|とります。', 'If the weather is good, I am going to take photos in the park.'],
    ['ケン', 'いい|です|ね。|今|桜|が|きれい|です|よ。', 'いい|です|ね。|いま|さくら|が|きれい|です|よ。', 'Nice. The cherry blossoms are beautiful right now.'],
    ['エマ', 'でも、|土曜日|は|雨|です。', 'でも、|どようび|は|あめ|です。', 'But it is going to rain on Saturday.'],
    ['ケン', '日曜日|は|晴れ|です|よ。|一緒に|行きませんか。', 'にちようび|は|はれ|です|よ。|いっしょに|いきませんか。', 'It will be sunny on Sunday. Shall we go together?'],
    ['エマ', 'はい、|ぜひ！', 'はい、|ぜひ！', 'Yes, I would love to!'],
  ], q: [['What does Emma want to do?', ['Take photos in the park', 'Go skiing', 'Sing karaoke']], ['What will the weather be like on Sunday?', ['Sunny', 'Rainy', 'Snowy']]] }),

  U('Past and future', 'What you did and what you are going to do', `
    <h3>The past: ました and でした</h3>
    <p>Verbs: <b>行きます → 行きました</b> (ikimashita, went), negative <b>行きませんでした</b> (ikimasen deshita, did not go). Nouns: <b>雨です → 雨でした</b>. い-adjectives change themselves: <b>楽しい → 楽しかったです</b> (tanoshikatta desu, it was fun). Never say 楽しいでした.</p>
    <h3>Plans: つもり</h3>
    <p>Dictionary form + <b>つもりです</b> = I intend to: <b>日本へ行くつもりです</b> (Nihon e iku tsumori desu) = I plan to go to Japan.</p>
    <h3>Invitations: ませんか and ましょう</h3>
    <p><b>見ませんか</b> (mimasen ka), literally “won’t you watch?”, is a polite invitation: would you like to watch it with me? Answer <b>行きましょう</b> (ikimashou) = let’s go.</p>
    <h3>Time words</h3>
    <table><tr><td>先週 last week</td><td>今週 this week</td><td>来週 next week</td></tr><tr><td>先月 last month</td><td>今月 this month</td><td>来月 next month</td></tr><tr><td>去年 last year</td><td>今年 this year</td><td>来年 next year</td></tr></table>
    <h3>Souvenirs</h3>
    <p>After a trip, Japanese people bring <b>お土産</b> (omiyage), usually local sweets, for family, friends and colleagues.</p>`, [
    L('Yesterday', [
      ['先週', 'せんしゅう', 'last week'],
      ['去年', 'きょねん', 'last year'],
      ['会う', 'あう', 'to meet / to see (someone)', 'meet', 'see'],
      ['楽しい', 'たのしい', 'fun / enjoyable', 'fun', 'enjoyable'],
      ['作る', 'つくる', 'to make', 'make', 'cook'],
      ['遊ぶ', 'あそぶ', 'to play / to hang out', 'play', 'hang out'],
      ['何も', 'なにも', 'nothing / (not) anything', 'nothing', 'anything'],
    ], [
      ['昨日|友達|に|会いました。', 'きのう|ともだち|に|あいました。', 'I met a friend yesterday.', 'I saw a friend yesterday.', 'I met my friend yesterday.', 'I met friends yesterday.', '=友達|に|昨日|会いました。'],
      ['先週|は|とても|楽しかった|です。', 'せんしゅう|は|とても|たのしかった|です。', 'Last week was a lot of fun.', 'Last week was really fun.', 'I had a lot of fun last week.', 'Last week was very enjoyable.'],
      ['去年|大阪|へ|行きました。', 'きょねん|おおさか|へ|いきました。', 'I went to Osaka last year.', 'Last year I went to Osaka.'],
      ['昨日|カレー|を|作りました。', 'きのう|カレー|を|つくりました。', 'I made curry yesterday.', 'Yesterday I made curry.', 'I cooked curry yesterday.'],
      ['日曜日|は|何も|しませんでした。', 'にちようび|は|なにも|しませんでした。', 'I did nothing on Sunday.', 'I did not do anything on Sunday.', 'On Sunday I did nothing.'],
      ['子供|と|公園|で|遊びました。', 'こども|と|こうえん|で|あそびました。', 'I played with the children in the park.', 'I played with my child in the park.', 'I played with my kids in the park.', 'I played with the kids in the park.'],
    ]),
    L('Plans', [
      ['来週', 'らいしゅう', 'next week'],
      ['来年', 'らいねん', 'next year'],
      ['予定', 'よてい', 'plan / schedule', 'plan', 'plans', 'schedule'],
      ['つもり', 'つもり', 'intention (to do)', 'intention', 'intend'],
      ['一緒に', 'いっしょに', 'together', 'with'],
      ['週末', 'しゅうまつ', 'weekend'],
      ['夏休み', 'なつやすみ', 'summer holidays / summer vacation', 'summer holidays', 'summer vacation', 'summer break'],
    ], [
      ['来週|の|予定|は|何|です|か。', 'らいしゅう|の|よてい|は|なん|です|か。', 'What are your plans for next week?', 'What is your plan for next week?', 'What are you doing next week?'],
      ['来年|日本|へ|行く|つもり|です。', 'らいねん|にほん|へ|いく|つもり|です。', 'I plan to go to Japan next year.', 'I am going to go to Japan next year.', 'I intend to go to Japan next year.'],
      ['週末|に|一緒に|映画|を|見ませんか。', 'しゅうまつ|に|いっしょに|えいが|を|みませんか。', 'Would you like to see a film together at the weekend?', 'Shall we watch a movie together at the weekend?', 'Do you want to see a film together at the weekend?', 'Would you like to watch a movie together on the weekend?'],
      ['いい|です|ね。|行きましょう！', 'いい|です|ね。|いきましょう！', 'Sounds good. Let us go!', 'Great, let us go!', 'That sounds good. Let us go!'],
      ['土曜日|は|予定|が|あります。', 'どようび|は|よてい|が|あります。', 'I have plans on Saturday.', 'I have something on on Saturday.', 'I am busy on Saturday.'],
      ['夏休み|に|北海道|へ|行く|つもり|です。', 'なつやすみ|に|ほっかいどう|へ|いく|つもり|です。', 'I plan to go to Hokkaido in the summer holidays.', 'I am going to go to Hokkaido in the summer holidays.', 'I plan to go to Hokkaido during the summer vacation.', 'I am going to Hokkaido for the summer holidays.'],
    ]),
    L('Travel', [
      ['旅行', 'りょこう', 'trip / travel', 'trip', 'travel', 'journey'],
      ['飛行機', 'ひこうき', 'plane / aeroplane', 'plane', 'airplane', 'aeroplane'],
      ['ホテル', 'ホテル', 'hotel'],
      ['お土産', 'おみやげ', 'souvenir / gift from a trip', 'souvenir', 'souvenirs', 'gift'],
      ['空港', 'くうこう', 'airport'],
      ['海', 'うみ', 'sea / ocean', 'sea', 'ocean', 'beach'],
      ['楽しみ', 'たのしみ', 'looking forward (to)', 'looking forward', 'look forward to'],
    ], [
      ['来月|沖縄|へ|旅行します。', 'らいげつ|おきなわ|へ|りょこうします。', 'I am travelling to Okinawa next month.', 'I will travel to Okinawa next month.', 'I am going on a trip to Okinawa next month.', 'Next month I am going to Okinawa.'],
      ['飛行機|で|行きます。', 'ひこうき|で|いきます。', 'I am going by plane.', 'I will go by plane.', 'I will fly.', 'We are going by plane.'],
      ['海|の|近く|の|ホテル|に|泊まります。', 'うみ|の|ちかく|の|ホテル|に|とまります。', 'I will stay at a hotel near the sea.', 'I am staying at a hotel by the sea.', 'We will stay at a hotel near the sea.', 'We are staying at a hotel by the sea.'],
      ['友達|に|お土産|を|買いました。', 'ともだち|に|おみやげ|を|かいました。', 'I bought souvenirs for my friends.', 'I bought a souvenir for my friend.', 'I bought presents for my friends.'],
      ['空港|まで|バス|で|一時間|です。', 'くうこう|まで|バス|で|いちじかん|です。', 'It is an hour to the airport by bus.', 'It takes an hour to the airport by bus.', 'The airport is an hour away by bus.'],
      ['旅行|が|楽しみ|です。', 'りょこう|が|たのしみ|です。', 'I am looking forward to the trip.', 'I am excited about the trip.', 'I cannot wait for the trip.'],
    ]),
  ], { title: '京都のお土産', lines: [
    ['さくら', 'トムさん、|週末|は|何|を|しました|か。', 'トムさん、|しゅうまつ|は|なに|を|しました|か。', 'Tom, what did you do at the weekend?'],
    ['トム', '京都|へ|行きました。|お寺|を|たくさん|見ました。', 'きょうと|へ|いきました。|おてら|を|たくさん|みました。', 'I went to Kyoto. I saw lots of temples.'],
    ['さくら', 'いい|です|ね！|楽しかった|です|か。', 'いい|です|ね！|たのしかった|です|か。', 'How nice! Did you have fun?'],
    ['トム', 'はい、|とても。|これ、|お土産|です。', 'はい、|とても。|これ、|おみやげ|です。', 'Yes, a lot. This is a souvenir for you.'],
    ['さくら', 'ありがとう！|来月|の|予定|は？', 'ありがとう！|らいげつ|の|よてい|は？', 'Thank you! What are your plans for next month?'],
    ['トム', '北海道|へ|行く|つもり|です。|雪|を|見たい|です。', 'ほっかいどう|へ|いく|つもり|です。|ゆき|を|みたい|です。', 'I plan to go to Hokkaido. I want to see the snow.'],
  ], q: [['Where did Tom go at the weekend?', ['Kyoto', 'Hokkaido', 'Okinawa']], ['What does Tom want to see in Hokkaido?', ['Snow', 'Temples', 'The sea']]] }),
);

Object.assign(C.gloss, {
  'は': 'topic marker (as for …), read “wa”', 'か': 'question marker (?)', 'さん': 'Mr / Ms', '何': 'what',
  '田中': 'Tanaka (family name)', '田中さん': 'Mr / Ms Tanaka', '山田さん': 'Mr / Ms Yamada', 'お名前': 'your name (polite)',
  '来ました': 'came', 'そうです': 'that is right / I see', 'ジョンさん': 'John', 'エマさん': 'Emma', '東京': 'Tokyo', '大阪': 'Osaka',
  'ゆき': 'Yuki (a name)', 'ゆきさん': 'Yuki', 'トム': 'Tom', 'トムさん': 'Tom',
  // unit 2
  'の': '’s / of / one / -ing (particle); at the end: soft question or explanation', 'が': 'subject marker (particle) / but', 'と': 'and / with (particle); after a verb: when / if', 'も': 'also / too',
  'います': 'there is / have (people, animals)', '一人': 'one person', '二人': 'two people', '四人': 'four people',
  '出身': 'from (one’s hometown or country)', 'お兄さん': 'older brother (someone else’s)', 'たくさん': 'a lot / many',
  'あの': 'that (over there)', 'だれ': 'who', 'いい': 'good / nice', 'ね': 'isn’t it? / right? (particle)',
  '二十五歳': 'twenty-five years old', '十五歳': 'fifteen years old', 'これ': 'this (one)', 'この': 'this (+ noun)',
  '写真': 'photo', '弟さん': 'younger brother (someone else’s)', 'よ': 'you know (particle for emphasis)', 'ミミ': 'Mimi (a cat’s name)',
  'さくら': 'Sakura (a name)', 'エマ': 'Emma',
  // unit 3
  'を': 'object marker (particle), read “o”', '飲みます': 'drink / will drink', '飲みません': 'do not drink', 'ジュース': 'juice',
  'あります': 'there is / have (things)', 'お水': 'water (polite)', '朝ご飯': 'breakfast', 'に': 'to / at / in / for (particle)',
  '食べます': 'eat / will eat', 'あまり': '(not) much / (not) very', '食べません': 'do not eat', '食べました': 'ate',
  'ラーメン': 'ramen (noodle soup)', 'お願いします': 'please', 'いらっしゃいませ': 'welcome (said in shops)', 'ご注文': 'order (polite)',
  'ケン': 'Ken (a name)', 'ケーキ': 'cake', 'いかが': 'how about (polite)', 'チーズケーキ': 'cheesecake', 'わあ': 'wow',
  // unit 4
  'たす': 'plus', 'ひく': 'minus', 'な': '(links a な-adjective to a noun) / (at the end: musing, wishing)', '数字': 'number (figure)', 'まで': 'until / up to',
  '数えてください': 'please count', 'でした': 'was / were (polite)', 'へ': 'to (direction particle), read “e”', '行きます': 'go / will go',
  '土曜日': 'Saturday', '休み': 'day off / holiday', '水曜日': 'Wednesday', '百円': 'a hundred yen', '九十円': 'ninety yen',
  '二十': 'twenty', '三十': 'thirty', 'で': 'at / in / by / with (particle)', '九十八円': 'ninety-eight yen',
  'カラオケ': 'karaoke', '行きませんか': 'shall we go? / won’t you go?', '一時間': 'one hour', '五百円': 'five hundred yen',
  '安い': 'cheap', 'じゃあ': 'well then', 'ご飯': 'rice / meal',
  // unit 5
  '前': 'front / in front of', '道': 'road / street / way', '次': 'next', '角': 'corner', '行ってください': 'please go',
  '曲がってください': 'please turn', '銀行': 'bank', 'トイレ': 'toilet', 'あそこ': 'over there', '歩きます': 'walk / will walk',
  '乗ります': 'ride / get on', '会社': 'company / office', '女の人': 'woman', '歩いて': 'on foot / walking', '何分': 'how many minutes',
  '五分': 'five minutes', 'ぐらい': 'about / around',
  // unit 6
  '読みます': 'read / will read', '週末': 'weekend', '見ます': 'watch / see', '聞きます': 'listen / hear / ask', '手紙': 'letter',
  '書きます': 'write / will write', 'テレビ': 'TV / television', '見ません': 'do not watch / do not see', '見ました': 'watched / saw',
  '話します': 'speak / will speak', '分かります': 'understand', '分かりません': 'do not understand / do not know',
  '勉強します': 'study / will study', 'もう一度': 'once more / again', '働いています': 'works / is working',
  '勉強しています': 'studies / is studying', '山本さん': 'Mr / Ms Yamamoto', 'マリアさん': 'Maria', '上手': 'good at / skilful',
  'いいえ': 'no', 'まだまだ': 'still a long way to go', 'お仕事': 'job / work (polite)', 'スペイン語': 'Spanish (language)',
  '教えています': 'teaches / is teaching',
  // unit 7
  '何色': 'what colour', '青': 'blue (noun)', 'シャツ': 'shirt', '信号': 'traffic light', 'なりました': 'became / turned',
  '買いました': 'bought', '着ます': 'wear / put on (shirts, coats)', 'はきます': 'wear / put on (trousers, shoes)',
  'かぶります': 'wear / put on (hats)', '試着しても': 'try on (may I…)', 'もう少し': 'a little more', '一万円': 'ten thousand yen',
  '三千円': 'three thousand yen', '白': 'white (noun)', 'どうぞ': 'please / go ahead', 'ちょっと': 'a little / a bit',
  'こちら': 'this one / this way (polite)',
  // unit 8
  '机': 'desk', '毎晩': 'every evening / every night', '入ります': 'enter / get into (a bath)', '開けてください': 'please open',
  '京都': 'Kyoto', '住んでいます': 'live / am living', '毎朝': 'every morning', '六時': 'six o’clock', '起きます': 'get up / wake up',
  '十一時': 'eleven o’clock', '寝ます': 'sleep / go to bed', 'いつも': 'always / usually', '七時': 'seven o’clock',
  '帰ります': 'go home / return', '後': 'after', 'します': 'do / will do', '九時': 'nine o’clock', '授業': 'class / lesson',
  '二時': 'two o’clock', 'ありません': 'there is not / do not have', '遅れています': 'is slow / is late', '三時': 'three o’clock',
  'ジョギング': 'jogging', '五時': 'five o’clock', '早い': 'early / fast', '十時': 'ten o’clock', '一時': 'one o’clock',
  'だから': 'so / that is why', '眠い': 'sleepy',
  // unit 9
  '降っています': 'is falling (raining, snowing)', '降ります': 'falls / will fall (rain, snow)', '外': 'outside', 'どの': 'which (+ noun)',
  '四月': 'April', '咲きます': 'bloom / will bloom', 'とても': 'very', '涼しい': 'cool (weather)', 'スキー': 'skiing / skis',
  '泳ぎます': 'swim / will swim', '歌いました': 'sang', 'よかったら': 'if it is good / if you like', '撮ります': 'take (a photo)',
  'きれい': 'beautiful / pretty / clean', 'でも': 'but', 'ぜひ': 'definitely / I would love to',
  // unit 10
  '会いました': 'met / saw (someone)', '楽しかった': 'was fun', '行きました': 'went', 'カレー': 'curry', '作りました': 'made',
  'しませんでした': 'did not do', '遊びました': 'played / hung out', '行く': 'to go', '見ませんか': 'shall we watch? / would you like to see?',
  '行きましょう': 'let us go', '北海道': 'Hokkaido', '来月': 'next month', '沖縄': 'Okinawa', '旅行します': 'travel / go on a trip',
  '泊まります': 'stay (the night)', 'しました': 'did', 'お寺': 'temple (Buddhist)', 'ありがとう': 'thanks / thank you',
  '見たい': 'want to see',
});
})();
