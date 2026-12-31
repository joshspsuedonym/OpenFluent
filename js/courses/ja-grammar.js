// OpenFluent grammar for Japanese. The correct choice comes first in each drill.
// Drill: [sentence with ___, [right, wrong, wrong], English, kana reading of the sentence (words split with |, ___ for the gap), [kana reading of each option]]
// Japanese verbs don't change for the person, so there are no verb tables: conjugation is taught in the topics.
window.OL_GRAMMAR = window.OL_GRAMMAR || {};
window.OL_GRAMMAR.ja = {
  topics: [
    { id: 'wa', t: 'X は Y です', lv: 'A1',
      body: `<p><b>は</b> (read “wa”) marks what you are talking about, and <b>です</b> closes the sentence politely: <b>私は学生です。</b> I am a student. Add <b>か</b> to ask: <b>学生ですか。</b></p>
<p>The negative of です is <b>じゃありません</b> (or, more formally, <b>ではありません</b>): <b>先生じゃありません。</b> I am not a teacher.</p>`,
      d: [
        ['私___学生です。', ['は', 'を', 'か'], 'I am a student.', 'わたし|___|がくせい|です。', ['は', 'を', 'か']],
        ['田中さんは先生です___。', ['か', 'は', 'も'], 'Is Mr Tanaka a teacher?', 'たなかさん|は|せんせい|です|___。', ['か', 'は', 'も']],
        ['エマさん___イギリスから来ました。', ['も', 'か', 'を'], 'Emma is also from Britain.', 'エマさん|___|イギリス|から|きました。', ['も', 'か', 'を']],
        ['私は先生___。', ['じゃありません', 'ですか', 'ありません'], 'I am not a teacher.', 'わたし|は|せんせい|___。', ['じゃ|ありません', 'です|か', 'ありません']],
        ['これ___本です。', ['は', 'を', 'で'], 'This is a book.', 'これ|___|ほん|です。', ['は', 'を', 'で']],
        ['山田さん___医者です。', ['は', 'を', 'に'], 'Mr Yamada is a doctor.', 'やまださん|___|いしゃ|です。', ['は', 'を', 'に']],
      ] },
    { id: 'no', t: 'の: my, your, Tanaka’s', lv: 'A1',
      body: `<p><b>の</b> (no) joins two nouns, like English ’s or “of”: <b>私の本</b> (watashi no hon) my book, <b>田中さんの車</b> Mr Tanaka’s car. The owner comes first.</p>
<p>It also says what kind: <b>日本語の先生</b> a Japanese teacher, <b>日本の車</b> a Japanese car. At the end, <b>私のです</b> means “it is mine”, and <b>だれの</b> means “whose”.</p>`,
      d: [
        ['これは私___本です。', ['の', 'は', 'を'], 'This is my book.', 'これ|は|わたし|___|ほん|です。', ['の', 'は', 'を']],
        ['田中さん___車は赤いです。', ['の', 'を', 'で'], 'Mr Tanaka’s car is red.', 'たなかさん|___|くるま|は|あかい|です。', ['の', 'を', 'で']],
        ['日本語___先生はやさしいです。', ['の', 'が', 'に'], 'The Japanese teacher is kind.', 'にほんご|___|せんせい|は|やさしい|です。', ['の', 'が', 'に']],
        ['そのかばんはだれ___ですか。', ['の', 'を', 'に'], 'Whose bag is that?', 'その|かばん|は|だれ|___|です|か。', ['の', 'を', 'に']],
        ['この傘は私___です。', ['の', 'を', 'に'], 'This umbrella is mine.', 'この|かさ|は|わたし|___|です。', ['の', 'を', 'に']],
        ['友だち___お兄さんは医者です。', ['の', 'を', 'で'], 'My friend’s older brother is a doctor.', 'ともだち|___|おにいさん|は|いしゃ|です。', ['の', 'を', 'で']],
      ] },
    { id: 'kosoado', t: 'これ, この, ここ: this and that', lv: 'A1',
      body: `<p>Japanese points with four sets of words. <b>こ</b> is near me, <b>そ</b> near you, <b>あ</b> over there, away from us both, and <b>ど</b> asks “which”.</p>
<table><tr><td></td><td>near me</td><td>near you</td><td>over there</td><td>which?</td></tr>
<tr><td>thing</td><td>これ</td><td>それ</td><td>あれ</td><td>どれ</td></tr>
<tr><td>+ noun</td><td>この本</td><td>その本</td><td>あの本</td><td>どの本</td></tr>
<tr><td>place</td><td>ここ</td><td>そこ</td><td>あそこ</td><td>どこ</td></tr></table>
<p><b>これ</b> (kore) stands alone: <b>これは何ですか。</b> What is this? <b>この</b> (kono) needs a noun after it: <b>この本</b> this book.</p>`,
      d: [
        ['___は何ですか。', ['これ', 'この', 'どの'], 'What is this?', '___|は|なん|です|か。', ['これ', 'この', 'どの']],
        ['___本は私のです。', ['この', 'これ', 'ここ'], 'This book is mine.', '___|ほん|は|わたし|の|です。', ['この', 'これ', 'ここ']],
        ['トイレは___ですか。', ['どこ', 'どの', 'この'], 'Where is the toilet?', 'トイレ|は|___|です|か。', ['どこ', 'どの', 'この']],
        ['___人はだれですか。', ['あの', 'あれ', 'あそこ'], 'Who is that person over there?', '___|ひと|は|だれ|です|か。', ['あの', 'あれ', 'あそこ']],
        ['駅は___です。', ['あそこ', 'あの', 'どの'], 'The station is over there.', 'えき|は|___|です。', ['あそこ', 'あの', 'どの']],
        ['田中さんのかばんは___ですか。', ['どれ', 'どの', 'この'], 'Which one is Mr Tanaka’s bag?', 'たなかさん|の|かばん|は|___|です|か。', ['どれ', 'どの', 'この']],
      ] },
    { id: 'masu', t: 'Verbs: the ます form', lv: 'A1',
      body: `<p>Polite verbs end in <b>ます</b> (masu). The same form covers the present and the future: <b>行きます</b> I go, I will go. Change the ending for the negative and the past.</p>
<table><tr><td></td><td>positive</td><td>negative</td></tr>
<tr><td>now / future</td><td>食べます</td><td>食べません</td></tr>
<tr><td>past</td><td>食べました</td><td>食べませんでした</td></tr></table>
<p><b>ましょう</b> means “let’s”: <b>帰りましょう。</b> <b>ませんか</b> makes a friendly invitation: <b>一緒に食べませんか。</b> Won’t you eat with us?</p>`,
      d: [
        ['昨日映画を___。', ['見ました', '見ます', '見ましょう'], 'I saw a film yesterday.', 'きのう|えいが|を|___。', ['みました', 'みます', 'みましょう']],
        ['明日東京に___。', ['行きます', '行きました', '行きませんでした'], 'I will go to Tokyo tomorrow.', 'あした|とうきょう|に|___。', ['いきます', 'いきました', 'いきませんでした']],
        ['私はお酒を___。', ['飲みません', '飲みましょう', '飲みませんか'], 'I do not drink alcohol.', 'わたし|は|おさけ|を|___。', ['のみません', 'のみましょう', 'のみませんか']],
        ['昨日は何も___。', ['食べませんでした', '食べません', '食べました'], 'I did not eat anything yesterday.', 'きのう|は|なに|も|___。', ['たべませんでした', 'たべません', 'たべました']],
        ['一緒に昼ご飯を___か。', ['食べません', '食べ', '食べて'], 'Would you like to have lunch together?', 'いっしょに|ひるごはん|を|___|か。', ['たべません', 'たべ', 'たべて']],
        ['五時ですね。そろそろ___。', ['帰りましょう', '帰りませんでした', '帰りましたか'], 'It is five o’clock. Let’s head home.', 'ごじ|です|ね。|そろそろ|___。', ['かえりましょう', 'かえりませんでした', 'かえりましたか']],
      ] },
    { id: 'particles', t: 'Particles を, に, で, へ', lv: 'A1',
      body: `<p>Particles come after the word they mark. The four you need first:</p>
<table><tr><td>を (o)</td><td>the object</td><td>パンを食べます</td></tr>
<tr><td>に (ni)</td><td>a time, a goal, where something is</td><td>七時に起きます</td></tr>
<tr><td>で (de)</td><td>where something happens; by, with</td><td>図書館で勉強します, バスで行きます</td></tr>
<tr><td>へ (e)</td><td>towards</td><td>京都へ行きます</td></tr></table>
<p>With 行きます and 来ます both <b>に</b> and <b>へ</b> are fine. Words like 今日, 明日 and 毎日 need no particle.</p>`,
      d: [
        ['パン___食べます。', ['を', 'に', 'へ'], 'I eat bread.', 'パン|___|たべます。', ['を', 'に', 'へ']],
        ['毎日図書館___勉強します。', ['で', 'を', 'へ'], 'I study at the library every day.', 'まいにち|としょかん|___|べんきょうします。', ['で', 'を', 'へ']],
        ['七時___起きます。', ['に', 'で', 'を'], 'I get up at seven.', 'しちじ|___|おきます。', ['に', 'で', 'を']],
        ['バス___会社に行きます。', ['で', 'を', 'に'], 'I go to work by bus.', 'バス|___|かいしゃ|に|いきます。', ['で', 'を', 'に']],
        ['来週、京都___行きます。', ['へ', 'で', 'が'], 'I am going to Kyoto next week.', 'らいしゅう、|きょうと|___|いきます。', ['へ', 'で', 'が']],
        ['箸___ご飯を食べます。', ['で', 'を', 'に'], 'I eat rice with chopsticks.', 'はし|___|ごはん|を|たべます。', ['で', 'を', 'に']],
      ] },
    { id: 'adj', t: 'い- and な-adjectives', lv: 'A1',
      body: `<p>Japanese has two kinds of adjectives. <b>い-adjectives</b> (高い, 寒い) change their own ending; <b>な-adjectives</b> (静か, きれい) work like nouns and take な before a noun: <b>静かな町</b> a quiet town, but <b>高い山</b> a high mountain.</p>
<table><tr><td></td><td>い: 高い</td><td>な: 静か</td></tr>
<tr><td>is</td><td>高いです</td><td>静かです</td></tr>
<tr><td>is not</td><td>高くないです</td><td>静かじゃありません</td></tr>
<tr><td>was</td><td>高かったです</td><td>静かでした</td></tr>
<tr><td>was not</td><td>高くなかったです</td><td>静かじゃありませんでした</td></tr></table>
<p><b>いい</b> (good) is irregular: よくない, よかった.</p>`,
      d: [
        ['この町は___です。', ['静か', '静かな', '静かの'], 'This town is quiet.', 'この|まち|は|___|です。', ['しずか', 'しずかな', 'しずかの']],
        ['___部屋ですね。', ['きれいな', 'きれい', 'きれいの'], 'It is a clean room, isn’t it?', '___|へや|です|ね。', ['きれいな', 'きれい', 'きれいの']],
        ['昨日は___です。', ['寒かった', '寒い', '寒いでした'], 'It was cold yesterday.', 'きのう|は|___|です。', ['さむかった', 'さむい', 'さむいでした']],
        ['この映画は___です。', ['おもしろくない', 'おもしろいじゃない', 'おもしろくじゃない'], 'This film is not interesting.', 'この|えいが|は|___|です。', ['おもしろくない', 'おもしろいじゃない', 'おもしろくじゃない']],
        ['天気が___ですね。', ['いい', 'いいな', 'よく'], 'The weather is nice, isn’t it?', 'てんき|が|___|です|ね。', ['いい', 'いいな', 'よく']],
        ['テストは___です。', ['よくなかった', 'いくなかった', 'いいじゃなかった'], 'The test did not go well.', 'テスト|は|___|です。', ['よくなかった', 'いくなかった', 'いいじゃなかった']],
      ] },
    { id: 'aru', t: 'There is: あります and います', lv: 'A1',
      body: `<p>“There is” has two verbs. <b>あります</b> is for things and plants, <b>います</b> for people and animals.</p>
<p>Say the place first with <b>に</b>, then the thing with <b>が</b>: <b>机の上に本があります。</b> There is a book on the desk. To say where a known thing is, start with it and <b>は</b>: <b>猫はいすの下にいます。</b> The cat is under the chair.</p>
<p>Places: <b>上</b> on, <b>下</b> under, <b>中</b> in, <b>前</b> in front of, <b>後ろ</b> behind, <b>となり</b> next to.</p>`,
      d: [
        ['机の上に本が___。', ['あります', 'います', 'です'], 'There is a book on the desk.', 'つくえ|の|うえ|に|ほん|が|___。', ['あります', 'います', 'です']],
        ['公園に子どもが___。', ['います', 'あります', 'いります'], 'There are children in the park.', 'こうえん|に|こども|が|___。', ['います', 'あります', 'いります']],
        ['猫はいすの下に___。', ['います', 'あります', 'あるです'], 'The cat is under the chair.', 'ねこ|は|いす|の|した|に|___。', ['います', 'あります', 'あるです']],
        ['駅の前___銀行があります。', ['に', 'で', 'を'], 'There is a bank in front of the station.', 'えき|の|まえ|___|ぎんこう|が|あります。', ['に', 'で', 'を']],
        ['冷蔵庫に牛乳が___か。', ['あります', 'います', 'です'], 'Is there any milk in the fridge?', 'れいぞうこ|に|ぎゅうにゅう|が|___|か。', ['あります', 'います', 'です']],
        ['教室にだれ___いません。', ['も', 'が', 'を'], 'There is nobody in the classroom.', 'きょうしつ|に|だれ|___|いません。', ['も', 'が', 'を']],
      ] },
    { id: 'counters', t: 'Counting things: 三つ, 三人, 三枚', lv: 'A2',
      body: `<p>Japanese counts with a counter after the number, chosen by the shape or kind of thing. The thing comes first, then the number: <b>りんごを三つください。</b></p>
<table><tr><td>つ</td><td>things in general</td><td>一つ, 二つ, 三つ</td></tr>
<tr><td>人</td><td>people</td><td>一人 (hitori), 二人 (futari), 三人</td></tr>
<tr><td>枚</td><td>flat things: paper, tickets, shirts</td><td>一枚, 二枚</td></tr>
<tr><td>本</td><td>long things: bottles, pens</td><td>一本 (ippon), 二本, 三本 (sanbon)</td></tr>
<tr><td>冊</td><td>books</td><td>一冊 (issatsu)</td></tr>
<tr><td>匹</td><td>small animals</td><td>一匹 (ippiki), 三匹 (sanbiki)</td></tr>
<tr><td>台</td><td>machines, cars</td><td>一台</td></tr></table>
<p>Sounds change at 1, 3, 6, 8 and 10: 一本 <i>ippon</i>, 三本 <i>sanbon</i>, 六本 <i>roppon</i>.</p>`,
      d: [
        ['りんごを___ください。', ['三つ', '三人', '三枚'], 'Three apples, please.', 'りんご|を|___|ください。', ['みっつ', 'さんにん', 'さんまい']],
        ['家族は___です。', ['四人', '四つ', '四本'], 'There are four people in my family.', 'かぞく|は|___|です。', ['よにん', 'よっつ', 'よんほん']],
        ['切手を___買いました。', ['五枚', '五本', '五人'], 'I bought five stamps.', 'きって|を|___|かいました。', ['ごまい', 'ごほん', 'ごにん']],
        ['ビールを___お願いします。', ['二本', '二人', '二枚'], 'Two bottles of beer, please.', 'ビール|を|___|おねがいします。', ['にほん', 'ふたり', 'にまい']],
        ['庭に猫が___います。', ['一匹', '一本', '一枚'], 'There is a cat in the garden.', 'にわ|に|ねこ|が|___|います。', ['いっぴき', 'いっぽん', 'いちまい']],
        ['先月、本を___読みました。', ['三冊', '三台', '三枚'], 'I read three books last month.', 'せんげつ、|ほん|を|___|よみました。', ['さんさつ', 'さんだい', 'さんまい']],
      ] },
    { id: 'te', t: 'The て form', lv: 'A2',
      body: `<p>The <b>て form</b> links actions (“and then”) and builds many patterns: <b>〜てください</b> please, <b>〜てもいいです</b> you may, <b>〜てはいけません</b> you must not, <b>〜ています</b> -ing.</p>
<table><tr><td>る-verbs</td><td>食べる → 食べて</td></tr>
<tr><td>う, つ, る</td><td>買う → 買って, 待つ → 待って, 取る → 取って</td></tr>
<tr><td>む, ぶ, ぬ</td><td>読む → 読んで, 遊ぶ → 遊んで, 死ぬ → 死んで</td></tr>
<tr><td>く / ぐ</td><td>書く → 書いて, 泳ぐ → 泳いで</td></tr>
<tr><td>す</td><td>話す → 話して</td></tr>
<tr><td>irregular</td><td>する → して, 来る → 来て, 行く → 行って</td></tr></table>`,
      d: [
        ['朝ご飯を___、学校に行きます。', ['食べて', '食べって', '食べいて'], 'I eat breakfast and go to school.', 'あさごはん|を|___、|がっこう|に|いきます。', ['たべて', 'たべって', 'たべいて']],
        ['ここで写真を___もいいですか。', ['撮って', '撮りて', '撮んで'], 'May I take photos here?', 'ここ|で|しゃしん|を|___|も|いい|です|か。', ['とって', 'とりて', 'とんで']],
        ['手紙を___ください。', ['書いて', '書って', '書きて'], 'Please write a letter.', 'てがみ|を|___|ください。', ['かいて', 'かって', 'かきて']],
        ['駅まで___行きました。', ['歩いて', '歩って', '歩きて'], 'I walked to the station.', 'えき|まで|___|いきました。', ['あるいて', 'あるって', 'あるきて']],
        ['友だちと___、楽しかったです。', ['話して', '話いて', '話って'], 'I talked with my friends and it was fun.', 'ともだち|と|___、|たのしかった|です。', ['はなして', 'はないて', 'はなって']],
        ['本を___、寝ました。', ['読んで', '読って', '読いて'], 'I read a book and went to sleep.', 'ほん|を|___、|ねました。', ['よんで', 'よって', 'よいて']],
        ['ここでたばこを___はいけません。', ['吸って', '吸んで', '吸いて'], 'You must not smoke here.', 'ここ|で|たばこ|を|___|は|いけません。', ['すって', 'すんで', 'すいて']],
      ] },
    { id: 'teiru', t: 'ている: -ing and states', lv: 'A2',
      body: `<p><b>て form + いる</b> has two meanings. With actions it is “-ing”: <b>テレビを見ています。</b> I am watching TV. With changes it is the state that results: <b>結婚しています</b> I am married, <b>住んでいます</b> I live (there), <b>知っています</b> I know.</p>
<p>“I don’t know” is <b>知りません</b>, not 知っていません. In speech いる often shrinks: <b>見てる</b>, <b>知ってる</b>.</p>`,
      d: [
        ['今、弟はテレビを___。', ['見ています', '見ていります', '見るています'], 'My younger brother is watching TV now.', 'いま、|おとうと|は|テレビ|を|___。', ['みています', 'みていります', 'みるています']],
        ['姉は大阪に___。', ['住んでいます', '住みています', '住んでいります'], 'My older sister lives in Osaka.', 'あね|は|おおさか|に|___。', ['すんでいます', 'すみています', 'すんでいります']],
        ['田中さんの電話番号を___か。', ['知っています', '知りています', '知っていります'], 'Do you know Mr Tanaka’s phone number?', 'たなかさん|の|でんわばんごう|を|___|か。', ['しっています', 'しりています', 'しっていります']],
        ['いいえ、___。', ['知りません', '知っていません', '知りていません'], 'No, I don’t know.', 'いいえ、|___。', ['しりません', 'しっていません', 'しりていません']],
        ['兄はもう___。', ['結婚しています', '結婚しいます', '結婚していります'], 'My older brother is already married.', 'あに|は|もう|___。', ['けっこんしています', 'けっこんしいます', 'けっこんしていります']],
        ['雨が___ね。', ['降っています', '降りています', '降んでいます'], 'It is raining, isn’t it?', 'あめ|が|___|ね。', ['ふっています', 'ふりています', 'ふんでいます']],
      ] },
    { id: 'tai', t: 'Wanting: たい and ほしい', lv: 'A2',
      body: `<p>To want to <i>do</i> something, put <b>たい</b> on the verb stem: 行きます → <b>行きたいです</b> (ikitai desu) I want to go. たい ends like an い-adjective: <b>行きたくない</b>, <b>行きたかった</b>.</p>
<p>To want a <i>thing</i>, use <b>ほしい</b> with が: <b>新しい車がほしいです。</b></p>
<p>Both speak for yourself. For other people, say <b>〜たがっています</b> or <b>ほしがっています</b>: <b>妹は犬をほしがっています。</b></p>`,
      d: [
        ['日本に___です。', ['行きたい', '行くたい', '行ったい'], 'I want to go to Japan.', 'にほん|に|___|です。', ['いきたい', 'いくたい', 'いったい']],
        ['今日は何も___です。', ['食べたくない', '食べたい', '食べないたい'], 'I don’t want to eat anything today.', 'きょう|は|なに|も|___|です。', ['たべたくない', 'たべたい', 'たべないたい']],
        ['新しいパソコンが___です。', ['ほしい', 'ほしがって', 'したい'], 'I want a new computer.', 'あたらしい|パソコン|が|___|です。', ['ほしい', 'ほしがって', 'したい']],
        ['子どものとき、医者に___です。', ['なりたかった', 'なりたい', 'なりたくて'], 'As a child I wanted to become a doctor.', 'こども|の|とき、|いしゃ|に|___|です。', ['なりたかった', 'なりたい', 'なりたくて']],
        ['妹は犬を___います。', ['ほしがって', 'ほしくて', 'ほしい'], 'My younger sister wants a dog.', 'いもうと|は|いぬ|を|___|います。', ['ほしがって', 'ほしくて', 'ほしい']],
        ['何が___ですか。', ['飲みたい', '飲みます', '飲んで'], 'What would you like to drink?', 'なに|が|___|です|か。', ['のみたい', 'のみます', 'のんで']],
      ] },
    { id: 'plain', t: 'Plain forms: 食べる, 食べない, 食べた', lv: 'A2',
      body: `<p>With friends and family, and inside longer sentences, Japanese uses <b>plain forms</b> instead of です and ます.</p>
<table><tr><td>polite</td><td>plain</td><td>plain negative</td><td>plain past</td></tr>
<tr><td>食べます</td><td>食べる</td><td>食べない</td><td>食べた</td></tr>
<tr><td>行きます</td><td>行く</td><td>行かない</td><td>行った</td></tr>
<tr><td>買います</td><td>買う</td><td>買わない</td><td>買った</td></tr>
<tr><td>します</td><td>する</td><td>しない</td><td>した</td></tr>
<tr><td>来ます</td><td>来る (kuru)</td><td>来ない (konai)</td><td>来た (kita)</td></tr>
<tr><td>あります</td><td>ある</td><td>ない</td><td>あった</td></tr>
<tr><td>学生です</td><td>学生だ</td><td>学生じゃない</td><td>学生だった</td></tr></table>
<p>For う-verbs the negative changes the last sound to the あ row: 書く → 書かない; う becomes わ: 買う → 買わない. The plain past is the て form with た: 読んで → 読んだ.</p>`,
      d: [
        ['明日は学校に___。', ['行かない', '行きない', '行くない'], 'I’m not going to school tomorrow.', 'あした|は|がっこう|に|___。', ['いかない', 'いきない', 'いくない']],
        ['昨日、友だちとカラオケに___。', ['行った', '行いた', '行きた'], 'Yesterday I went to karaoke with a friend.', 'きのう、|ともだち|と|カラオケ|に|___。', ['いった', 'いいた', 'いきた']],
        ['お金が全然___。', ['ない', 'あらない', 'ありない'], 'I have no money at all.', 'おかね|が|ぜんぜん|___。', ['ない', 'あらない', 'ありない']],
        ['あの人は先生___。', ['だ', 'い', 'な'], 'That person is a teacher.', 'あの|ひと|は|せんせい|___。', ['だ', 'い', 'な']],
        ['宿題はもう___よ。', ['した', 'しった', 'すた'], 'I already did my homework.', 'しゅくだい|は|もう|___|よ。', ['した', 'しった', 'すた']],
        ['毎日日本語を___。', ['話す', '話る', '話う'], 'I speak Japanese every day.', 'まいにち|にほんご|を|___。', ['はなす', 'はなる', 'はなう']],
      ] },
    { id: 'ga', t: 'は or が', lv: 'A2',
      body: `<p><b>は</b> sets the topic: what you are talking about, often something already known. <b>が</b> marks the subject when it is new or the point of the sentence.</p>
<p>Use <b>が</b>: after question words (<b>だれが来ましたか。</b>), for things you just notice (<b>あ、バスが来ました！</b>), and with 好き, きらい, 上手, わかる, ある and いる: <b>私はすしが好きです。</b></p>
<p>Both can appear in one sentence: <b>象は鼻が長いです。</b> As for elephants, their trunks are long. <b>は</b> can also contrast: <b>肉は食べますが、魚は食べません。</b></p>`,
      d: [
        ['だれ___来ましたか。', ['が', 'は', 'を'], 'Who came?', 'だれ|___|きました|か。', ['が', 'は', 'を']],
        ['私はすし___好きです。', ['が', 'に', 'で'], 'I like sushi.', 'わたし|は|すし|___|すき|です。', ['が', 'に', 'で']],
        ['あ、バス___来ました！', ['が', 'を', 'に'], 'Oh, the bus is here!', 'あ、|バス|___|きました！', ['が', 'を', 'に']],
        ['田中さんはテニス___上手です。', ['が', 'を', 'に'], 'Mr Tanaka is good at tennis.', 'たなかさん|は|テニス|___|じょうず|です。', ['が', 'を', 'に']],
        ['象___鼻が長いです。', ['は', 'を', 'に'], 'Elephants have long trunks.', 'ぞう|___|はな|が|ながい|です。', ['は', 'を', 'に']],
        ['どれ___ゆきさんのかばんですか。', ['が', 'は', 'を'], 'Which one is your bag, Yuki?', 'どれ|___|ゆきさん|の|かばん|です|か。', ['が', 'は', 'を']],
      ] },
    { id: 'compare', t: 'Comparing: より, ほうが, 一番', lv: 'A2',
      body: `<p>Adjectives don’t change to compare. <b>より</b> (yori) means “than”: <b>東京は大阪より大きいです。</b> Tokyo is bigger than Osaka.</p>
<p>Ask with <b>AとBと、どちらが…</b> and answer with <b>…のほうが</b>: <b>電車のほうが速いです。</b> The train is faster.</p>
<p><b>一番</b> (ichiban) is “the most”: <b>家族で父が一番背が高いです。</b> <b>ほど…ない</b> is “not as … as”: <b>夏は冬ほど寒くないです。</b></p>`,
      d: [
        ['東京は大阪___大きいです。', ['より', 'ほう', 'まで'], 'Tokyo is bigger than Osaka.', 'とうきょう|は|おおさか|___|おおきい|です。', ['より', 'ほう', 'まで']],
        ['電車の___が速いです。', ['ほう', 'より', '一番'], 'The train is faster.', 'でんしゃ|の|___|が|はやい|です。', ['ほう', 'より', 'いちばん']],
        ['家族で父が___背が高いです。', ['一番', 'より', 'ほう'], 'My father is the tallest in my family.', 'かぞく|で|ちち|が|___|せ|が|たかい|です。', ['いちばん', 'より', 'ほう']],
        ['肉と魚と、___が好きですか。', ['どちら', 'どこ', 'だれ'], 'Which do you like better, meat or fish?', 'にく|と|さかな|と、|___|が|すき|です|か。', ['どちら', 'どこ', 'だれ']],
        ['夏は冬___寒くないです。', ['ほど', 'ほう', '一番'], 'Summer is not as cold as winter.', 'なつ|は|ふゆ|___|さむくない|です。', ['ほど', 'ほう', 'いちばん']],
        ['スポーツの中で、何が___好きですか。', ['一番', 'より', 'ほど'], 'Which sport do you like best?', 'スポーツ|の|なか|で、|なに|が|___|すき|です|か。', ['いちばん', 'より', 'ほど']],
      ] },
    { id: 'kara', t: 'Because: から and ので', lv: 'A2',
      body: `<p>The reason comes first, then <b>から</b> or <b>ので</b>: <b>雨ですから、タクシーで行きましょう。</b> It’s raining, so let’s take a taxi.</p>
<p><b>から</b> is direct and common in speech. <b>ので</b> sounds softer and more objective, good for excuses and requests: <b>熱があるので、今日は休みます。</b></p>
<p>Before ので, a noun or な-adjective takes <b>な</b>: <b>静かなので</b>, <b>学生なので</b>. Before から it takes <b>だ</b> (or です): <b>子どもだから</b>.</p>`,
      d: [
        ['雨です___、タクシーで行きましょう。', ['から', 'まで', 'より'], 'It’s raining, so let’s take a taxi.', 'あめ|です|___、|タクシー|で|いきましょう。', ['から', 'まで', 'より']],
        ['熱がある___、今日は休みます。', ['ので', 'のに', 'のを'], 'I have a fever, so I am taking today off.', 'ねつ|が|ある|___、|きょう|は|やすみます。', ['ので', 'のに', 'のを']],
        ['静か___ので、よく寝られます。', ['な', 'だ', 'の'], 'It is quiet, so I can sleep well.', 'しずか|___|ので、|よく|ねられます。', ['な', 'だ', 'の']],
        ['時間がない___、急いでください。', ['から', 'けれど', 'まで'], 'We have no time, so please hurry.', 'じかん|が|ない|___、|いそいで|ください。', ['から', 'けれど', 'まで']],
        ['まだ子ども___から、わかりません。', ['だ', 'な', 'の'], 'He is still a child, so he does not understand.', 'まだ|こども|___|から、|わかりません。', ['だ', 'な', 'の']],
        ['おいしかった___、また来ます。', ['から', 'より', 'でも'], 'It was delicious, so I will come again.', 'おいしかった|___、|また|きます。', ['から', 'より', 'でも']],
      ] },
    { id: 'kudasai', t: 'Please: てください, ないでください', lv: 'A2',
      body: `<p>Ask someone to do something with the <b>て form + ください</b>: <b>待ってください。</b> Please wait.</p>
<p>To ask someone <i>not</i> to do something, use the plain negative + <b>でください</b>: <b>撮らないでください。</b> Please don’t take photos.</p>
<p>Softer and more polite: <b>〜てくださいませんか</b> or <b>〜てもらえますか</b>. Among friends, the て form alone is enough: <b>ちょっと待って。</b></p>`,
      d: [
        ['ゆっくり___ください。', ['話して', '話し', '話す'], 'Please speak slowly.', 'ゆっくり|___|ください。', ['はなして', 'はなし', 'はなす']],
        ['ここに名前を___ください。', ['書いて', '書き', '書かない'], 'Please write your name here.', 'ここ|に|なまえ|を|___|ください。', ['かいて', 'かき', 'かかない']],
        ['写真を___ください。', ['撮らないで', '撮らない', '撮りないで'], 'Please do not take photos.', 'しゃしん|を|___|ください。', ['とらないで', 'とらない', 'とりないで']],
        ['ちょっと___ください。', ['待って', '待ちて', '待んで'], 'Please wait a moment.', 'ちょっと|___|ください。', ['まって', 'まちて', 'まんで']],
        ['すみません、塩を___ください。', ['取って', '取いて', '取んで'], 'Excuse me, could you pass the salt?', 'すみません、|しお|を|___|ください。', ['とって', 'といて', 'とんで']],
        ['心配___ください。', ['しないで', 'しなくて', 'しって'], 'Please do not worry.', 'しんぱい|___|ください。', ['しないで', 'しなくて', 'しって']],
      ] },
    { id: 'kanou', t: 'Can: 読める, 食べられる', lv: 'B1',
      body: `<p>The <b>potential form</b> says what you can do. The thing you can do usually takes <b>が</b>: <b>漢字が読めます。</b></p>
<table><tr><td>う-verbs: え row + る</td><td>書く → 書ける, 読む → 読める, 話す → 話せる</td></tr>
<tr><td>る-verbs: + られる</td><td>食べる → 食べられる, 見る → 見られる</td></tr>
<tr><td>irregular</td><td>する → できる, 来る → 来られる (korareru)</td></tr></table>
<p>In speech you will hear <b>食べれる</b>, <b>見れる</b>; in writing keep られる. The longer <b>辞書形 + ことができる</b> is common too: <b>ピアノを弾くことができます。</b> For what you can see or hear without trying, Japanese uses <b>見える</b> and <b>聞こえる</b>.</p>`,
      d: [
        ['私は漢字が少し___。', ['読めます', '読みれます', '読まれます'], 'I can read a little kanji.', 'わたし|は|かんじ|が|すこし|___。', ['よめます', 'よみれます', 'よまれます']],
        ['ピアノを弾く___ができます。', ['こと', 'とき', 'ため'], 'I can play the piano.', 'ピアノ|を|ひく|___|が|できます。', ['こと', 'とき', 'ため']],
        ['納豆は___か。', ['食べられます', '食べります', '食べけます'], 'Can you eat natto?', 'なっとう|は|___|か。', ['たべられます', 'たべります', 'たべけます']],
        ['日本語が___ようになりました。', ['話せる', '話しれる', '話せれる'], 'I have become able to speak Japanese.', 'にほんご|が|___|ように|なりました。', ['はなせる', 'はなしれる', 'はなせれる']],
        ['この部屋では料理が___。', ['できません', 'しれません', 'しられません'], 'You cannot cook in this room.', 'この|へや|で|は|りょうり|が|___。', ['できません', 'しれません', 'しられません']],
        ['ここから富士山が___。', ['見えます', '見ます', '見せます'], 'You can see Mount Fuji from here.', 'ここ|から|ふじさん|が|___。', ['みえます', 'みます', 'みせます']],
      ] },
    { id: 'joken', t: 'If and when: と, ば, たら, なら', lv: 'B1',
      body: `<p>Japanese has four ways to say “if”.</p>
<table><tr><td>と</td><td>whenever, always: 押すと開きます</td></tr>
<tr><td>ば</td><td>general “if”: 安ければ買います</td></tr>
<tr><td>たら</td><td>if / when (then): 着いたら電話してください</td></tr>
<tr><td>なら</td><td>if that is the case: 京都に行くなら秋がいいです</td></tr></table>
<p>Making the ば form: 行く → 行けば, 食べる → 食べれば, する → すれば, 来る → 来れば, 高い → 高ければ, 静か → 静かなら(ば). たら is the plain past + ら: 行ったら, 高かったら, 雨だったら. When in doubt, たら is the safest choice in speech.</p>`,
      d: [
        ['春に___、桜が咲きます。', ['なると', 'なれと', 'なったと'], 'When spring comes, the cherry blossoms bloom.', 'はる|に|___、|さくら|が|さきます。', ['なると', 'なれと', 'なったと']],
        ['___、買います。', ['安ければ', '安いれば', '安くれば'], 'If it is cheap, I will buy it.', '___、|かいます。', ['やすければ', 'やすいれば', 'やすくれば']],
        ['駅に___、電話してください。', ['着いたら', '着くたら', '着いでら'], 'Please call me when you get to the station.', 'えき|に|___、|でんわしてください。', ['ついたら', 'つくたら', 'ついでら']],
        ['京都に行く___、秋がいいですよ。', ['なら', 'たら', 'ば'], 'If you are going to Kyoto, autumn is best.', 'きょうと|に|いく|___、|あき|が|いい|です|よ。', ['なら', 'たら', 'ば']],
        ['このボタンを___と、ドアが開きます。', ['押す', '押した', '押して'], 'If you press this button, the door opens.', 'この|ボタン|を|___|と、|ドア|が|あきます。', ['おす', 'おした', 'おして']],
        ['お金が___、旅行に行きたいです。', ['あれば', 'あったれば', 'あるれば'], 'If I had money, I would like to travel.', 'おかね|が|___、|りょこう|に|いきたい|です。', ['あれば', 'あったれば', 'あるれば']],
        ['もし雨___、試合は中止です。', ['だったら', 'だら', 'でたら'], 'If it rains, the match is off.', 'もし|あめ|___、|しあい|は|ちゅうし|です。', ['だったら', 'だら', 'でたら']],
      ] },
    { id: 'giving', t: 'Giving: あげる, くれる, もらう', lv: 'B1',
      body: `<p>Japanese picks the verb by who gives to whom.</p>
<table><tr><td>あげる</td><td>I (or anyone) give to someone else</td><td>私は妹に本をあげました。</td></tr>
<tr><td>くれる</td><td>someone gives to me or my family</td><td>母が時計をくれました。</td></tr>
<tr><td>もらう</td><td>I receive from someone (に or から)</td><td>友だちに花をもらいました。</td></tr></table>
<p>Polite versions: <b>さしあげる</b> (give up to someone), <b>くださる</b> (someone above me gives), <b>いただく</b> (receive from someone above me).</p>
<p>After a て form they are about favours: <b>送ってくれてありがとう</b> thanks for taking me, <b>手伝ってもらいました</b> I had someone help me.</p>`,
      d: [
        ['私は妹に本を___。', ['あげました', 'くれました', 'くださいました'], 'I gave my younger sister a book.', 'わたし|は|いもうと|に|ほん|を|___。', ['あげました', 'くれました', 'くださいました']],
        ['母が私に時計を___。', ['くれました', 'あげました', 'さしあげました'], 'My mother gave me a watch.', 'はは|が|わたし|に|とけい|を|___。', ['くれました', 'あげました', 'さしあげました']],
        ['私は友だち___花をもらいました。', ['に', 'を', 'が'], 'I got flowers from a friend.', 'わたし|は|ともだち|___|はな|を|もらいました。', ['に', 'を', 'が']],
        ['先生が作文を直して___。', ['くださいました', 'さしあげました', 'あげました'], 'The teacher kindly corrected my essay.', 'せんせい|が|さくぶん|を|なおして|___。', ['くださいました', 'さしあげました', 'あげました']],
        ['駅まで車で送って___ありがとう。', ['くれて', 'あげて', 'やって'], 'Thanks for driving me to the station.', 'えき|まで|くるま|で|おくって|___|ありがとう。', ['くれて', 'あげて', 'やって']],
        ['友だちに引っ越しを手伝って___。', ['もらいました', 'くれました', 'くださいました'], 'I had a friend help me move.', 'ともだち|に|ひっこし|を|てつだって|___。', ['もらいました', 'くれました', 'くださいました']],
      ] },
    { id: 'volition', t: 'Let’s and I’m going to: 行こう', lv: 'B1',
      body: `<p>The <b>volitional form</b> is the plain “let’s”: <b>行こう</b> let’s go (polite: 行きましょう).</p>
<table><tr><td>う-verbs: お row + う</td><td>行く → 行こう, 休む → 休もう, 帰る → 帰ろう</td></tr>
<tr><td>る-verbs: + よう</td><td>食べる → 食べよう, 寝る → 寝よう</td></tr>
<tr><td>irregular</td><td>する → しよう, 来る → 来よう (koyou)</td></tr></table>
<p>With <b>と思っています</b> it says what you are thinking of doing: <b>週末は映画を見ようと思っています。</b> For a firm plan, use the dictionary form + <b>つもりです</b>: <b>車を買うつもりです。</b></p>`,
      d: [
        ['疲れたね。ちょっと___。', ['休もう', '休みよう', '休むよう'], 'We’re tired, aren’t we? Let’s take a short break.', 'つかれた|ね。|ちょっと|___。', ['やすもう', 'やすみよう', 'やすむよう']],
        ['週末は映画を___と思っています。', ['見よう', '見ろう', '見おう'], 'I am thinking of seeing a film this weekend.', 'しゅうまつ|は|えいが|を|___|と|おもっています。', ['みよう', 'みろう', 'みおう']],
        ['来年、車を___つもりです。', ['買う', '買おう', '買いよう'], 'I intend to buy a car next year.', 'らいねん、|くるま|を|___|つもり|です。', ['かう', 'かおう', 'かいよう']],
        ['一緒に___よ。', ['帰ろう', '帰よう', '帰りよう'], 'Let’s go home together.', 'いっしょに|___|よ。', ['かえろう', 'かえよう', 'かえりよう']],
        ['今夜は早く___と思います。', ['寝よう', '寝ろう', '寝おう'], 'I think I will go to bed early tonight.', 'こんや|は|はやく|___|と|おもいます。', ['ねよう', 'ねろう', 'ねおう']],
        ['これから毎日運動___。', ['しよう', 'すろう', 'しろう'], 'From now on I’ll exercise every day.', 'これ|から|まいにち|うんどう|___。', ['しよう', 'すろう', 'しろう']],
      ] },
    { id: 'relative', t: 'Describing with a verb: 昨日買った本', lv: 'B1',
      body: `<p>Japanese has no “who” or “which”. A whole clause goes <i>before</i> the noun, with the verb in its plain form: <b>昨日買った本</b> the book (I) bought yesterday, <b>あそこで歌っている人</b> the person singing over there.</p>
<p>Inside the clause the subject takes <b>が</b> (or <b>の</b>), never は: <b>母が作った料理</b> the food my mother made. Nothing joins the clause to the noun: no の, no な after a verb.</p>`,
      d: [
        ['これは昨日___本です。', ['買った', '買ったの', '買ったな'], 'This is the book I bought yesterday.', 'これ|は|きのう|___|ほん|です。', ['かった', 'かったの', 'かったな']],
        ['あそこで___人はだれですか。', ['歌っている', '歌っているの', '歌っているを'], 'Who is the person singing over there?', 'あそこ|で|___|ひと|は|だれ|です|か。', ['うたっている', 'うたっているの', 'うたっているを']],
        ['母___作った料理はおいしいです。', ['が', 'を', 'で'], 'The food my mother made is delicious.', 'はは|___|つくった|りょうり|は|おいしい|です。', ['が', 'を', 'で']],
        ['日本語が___人を探しています。', ['話せる', '話せるの', '話せるな'], 'I am looking for someone who can speak Japanese.', 'にほんご|が|___|ひと|を|さがしています。', ['はなせる', 'はなせるの', 'はなせるな']],
        ['友だちが住んでいる___は海の近くです。', ['町', '町の', '町に'], 'The town where my friend lives is near the sea.', 'ともだち|が|すんでいる|___|は|うみ|の|ちかく|です。', ['まち', 'まちの', 'まちに']],
        ['___人は田中さんです。', ['眼鏡をかけている', '眼鏡をかけているの', '眼鏡はかけているな'], 'The person wearing glasses is Mr Tanaka.', '___|ひと|は|たなかさん|です。', ['めがね|を|かけている', 'めがね|を|かけているの', 'めがね|は|かけているな']],
      ] },
    { id: 'hearsay', t: 'Looks, seems, they say: そう, よう, らしい', lv: 'B1',
      body: `<p>Japanese marks how you know something.</p>
<table><tr><td>stem + そうだ</td><td>looks like (what you see)</td><td>おいしそう, 降りそう</td></tr>
<tr><td>plain + そうだ</td><td>I hear that</td><td>雪が降るそうです</td></tr>
<tr><td>plain + ようだ / みたいだ</td><td>it seems (from what I notice)</td><td>だれもいないようだ</td></tr>
<tr><td>plain + らしい</td><td>apparently (I’ve heard)</td><td>風邪をひいたらしい</td></tr></table>
<p>Watch the two そうだ: <b>おいしそうです</b> (it looks tasty) against <b>おいしいそうです</b> (they say it is tasty). <b>〜のように</b> means “like”: <b>子どものように笑う</b>.</p>`,
      d: [
        ['天気予報によると、明日は雪が降る___です。', ['そう', 'みたく', 'らしく'], 'According to the forecast, it will snow tomorrow.', 'てんきよほう|に|よると、|あした|は|ゆき|が|ふる|___|です。', ['そう', 'みたく', 'らしく']],
        ['このケーキ、___ですね。', ['おいしそう', 'おいしくそう', 'おいしよう'], 'This cake looks delicious.', 'この|ケーキ、|___|です|ね。', ['おいしそう', 'おいしくそう', 'おいしよう']],
        ['今にも雨が___です。', ['降りそう', '降るそう', '降りよう'], 'It looks as if it will rain any minute.', 'いまにも|あめ|が|___|です。', ['ふりそう', 'ふるそう', 'ふりよう']],
        ['田中さんは風邪をひいた___です。', ['らしい', 'らしく', 'そうな'], 'Apparently Mr Tanaka has caught a cold.', 'たなかさん|は|かぜ|を|ひいた|___|です。', ['らしい', 'らしく', 'そうな']],
        ['電気が消えている。だれもいない___だ。', ['よう', 'らしく', 'そうな'], 'The lights are off. It seems nobody is in.', 'でんき|が|きえている。|だれ|も|いない|___|だ。', ['よう', 'らしく', 'そうな']],
        ['彼は子どもの___に笑いました。', ['よう', 'そう', 'らしい'], 'He laughed like a child.', 'かれ|は|こども|の|___|に|わらいました。', ['よう', 'そう', 'らしい']],
      ] },
    { id: 'passive', t: 'The passive: 読まれる, 叱られる', lv: 'B2',
      body: `<p>The passive is made like this:</p>
<table><tr><td>う-verbs: あ row + れる</td><td>読む → 読まれる, 踏む → 踏まれる, 言う → 言われる</td></tr>
<tr><td>る-verbs: + られる</td><td>建てる → 建てられる</td></tr>
<tr><td>irregular</td><td>する → される, 来る → 来られる</td></tr></table>
<p>The doer takes <b>に</b>: <b>母に叱られました。</b> I was scolded by my mother. Japanese often uses the passive when something unpleasant happens to you, the “suffering passive”: <b>電車で足を踏まれました</b> someone stepped on my foot, <b>雨に降られました</b> I got caught in the rain.</p>
<p>In news and writing it also describes facts without a doer: <b>このお寺は八百年前に建てられました。</b></p>`,
      d: [
        ['子どものとき、よく母に___。', ['叱られました', '叱りれました', '叱りました'], 'As a child I was often scolded by my mother.', 'こども|の|とき、|よく|はは|に|___。', ['しかられました', 'しかりれました', 'しかりました']],
        ['このお寺は八百年前に___。', ['建てられました', '建てました', '建てさせました'], 'This temple was built 800 years ago.', 'この|おてら|は|はっぴゃくねん|まえ|に|___。', ['たてられました', 'たてました', 'たてさせました']],
        ['電車で足を___。', ['踏まれました', '踏みられました', '踏まりました'], 'Someone stepped on my foot on the train.', 'でんしゃ|で|あし|を|___。', ['ふまれました', 'ふみられました', 'ふまりました']],
        ['帰りに雨に___、びしょびしょになりました。', ['降られて', '降って', '降らせて'], 'I got caught in the rain on the way home and got soaked.', 'かえり|に|あめ|に|___、|びしょびしょ|に|なりました。', ['ふられて', 'ふって', 'ふらせて']],
        ['この小説は多くの国で___います。', ['読まれて', '読んで', '読ませて'], 'This novel is read in many countries.', 'この|しょうせつ|は|おおく|の|くに|で|___|います。', ['よまれて', 'よんで', 'よませて']],
        ['弟にケーキを___。', ['食べられました', '食べりました', '食べらせました'], 'My little brother ate my cake.', 'おとうと|に|ケーキ|を|___。', ['たべられました', 'たべりました', 'たべらせました']],
      ] },
    { id: 'causative', t: 'Making and letting: させる', lv: 'B2',
      body: `<p>The <b>causative</b> means “make” or “let” someone do something. The person made to act takes <b>に</b> (or を with verbs that have no object).</p>
<table><tr><td>う-verbs: あ row + せる</td><td>書く → 書かせる, 立つ → 立たせる</td></tr>
<tr><td>る-verbs: + させる</td><td>食べる → 食べさせる, 考える → 考えさせる</td></tr>
<tr><td>irregular</td><td>する → させる, 来る → 来させる</td></tr></table>
<p><b>〜させてください</b> politely asks to be allowed: <b>考えさせてください。</b> Let me think about it. The causative passive <b>〜させられる</b> (for う-verbs often 〜される: 書かされる) means “be made to”: <b>ピアノを練習させられました。</b></p>`,
      d: [
        ['母は弟に野菜を___。', ['食べさせました', '食べせました', '食べらせました'], 'Mother made my little brother eat vegetables.', 'はは|は|おとうと|に|やさい|を|___。', ['たべさせました', 'たべせました', 'たべらせました']],
        ['部長は私に報告書を___。', ['書かせました', '書けさせました', '書かれせました'], 'The manager had me write the report.', 'ぶちょう|は|わたし|に|ほうこくしょ|を|___。', ['かかせました', 'かけさせました', 'かかれせました']],
        ['すみません、ちょっと___ください。', ['考えさせて', '考えられて', '考えせて'], 'Excuse me, please let me think about it a little.', 'すみません、|ちょっと|___|ください。', ['かんがえさせて', 'かんがえられて', 'かんがえせて']],
        ['子どものころ、毎日ピアノを___。', ['練習させられました', '練習されさせました', '練習しさせました'], 'As a child I was made to practise the piano every day.', 'こども|の|ころ、|まいにち|ピアノ|を|___。', ['れんしゅうさせられました', 'れんしゅうされさせました', 'れんしゅうしさせました']],
        ['先生は学生を___。', ['立たせました', '立ちさせました', '立てさせました'], 'The teacher made the students stand up.', 'せんせい|は|がくせい|を|___。', ['たたせました', 'たちさせました', 'たてさせました']],
        ['息子が行きたいと言うので、留学___ことにしました。', ['させる', 'されせる', 'しせる'], 'Our son says he wants to go, so we have decided to let him study abroad.', 'むすこ|が|いきたい|と|いう|ので、|りゅうがく|___|こと|に|しました。', ['させる', 'されせる', 'しせる']],
      ] },
    { id: 'keigo', t: 'Polite language: 敬語', lv: 'B2',
      body: `<p><b>敬語</b> (keigo) has two sides. <b>尊敬語</b> raises the other person’s actions; <b>謙譲語</b> lowers your own. Never use 尊敬語 about yourself.</p>
<table><tr><td>plain</td><td>尊敬語 (they)</td><td>謙譲語 (I)</td></tr>
<tr><td>行く, 来る</td><td>いらっしゃる</td><td>参る, 伺う</td></tr>
<tr><td>いる</td><td>いらっしゃる</td><td>おる</td></tr>
<tr><td>言う</td><td>おっしゃる</td><td>申す, 申し上げる</td></tr>
<tr><td>食べる, 飲む</td><td>召し上がる</td><td>いただく</td></tr>
<tr><td>見る</td><td>ご覧になる</td><td>拝見する</td></tr>
<tr><td>する</td><td>なさる</td><td>いたす</td></tr></table>
<p>Other verbs follow patterns: <b>お + stem + になる</b> for them (お帰りになる), <b>お + stem + する</b> for you (お持ちする).</p>`,
      d: [
        ['社長はもう___。', ['お帰りになりました', 'お帰りしました', '帰らせました'], 'The president has already gone home.', 'しゃちょう|は|もう|___。', ['おかえりになりました', 'おかえりしました', 'かえらせました']],
        ['明日、私が___。', ['伺います', 'いらっしゃいます', 'お越しになります'], 'I will come and see you tomorrow.', 'あした、|わたし|が|___。', ['うかがいます', 'いらっしゃいます', 'おこしになります']],
        ['先生は何と___か。', ['おっしゃいました', '申しました', '申し上げました'], 'What did the teacher say?', 'せんせい|は|なん|と|___|か。', ['おっしゃいました', 'もうしました', 'もうしあげました']],
        ['どうぞ、___ください。', ['召し上がって', 'いただいて', '参って'], 'Please, help yourself.', 'どうぞ、|___|ください。', ['めしあがって', 'いただいて', 'まいって']],
        ['私は山田と___。', ['申します', 'おっしゃいます', 'ご覧になります'], 'My name is Yamada.', 'わたし|は|やまだ|と|___。', ['もうします', 'おっしゃいます', 'ごらんになります']],
        ['お荷物を___。', ['お持ちします', 'お持ちなさいます', '持っていらっしゃいます'], 'Let me carry your luggage.', 'おにもつ|を|___。', ['おもちします', 'おもちなさいます', 'もっていらっしゃいます']],
      ] },
    { id: 'noni', t: 'Although: のに, ても', lv: 'B2',
      body: `<p><b>のに</b> means “although”, often with surprise or complaint: <b>たくさん勉強したのに、試験に落ちました。</b> A noun or な-adjective takes <b>な</b>: <b>静かなのに</b>, <b>日曜日なのに</b>.</p>
<p><b>て form + も</b> means “even if”: <b>雨が降っても行きます。</b> Nouns and な-adjectives take <b>でも</b>: <b>日曜日でも</b>. With a question word it means “no matter”: <b>いくら食べても</b> no matter how much I eat, <b>だれでも</b> anyone.</p>
<p><b>けれど(も)</b> and <b>が</b> are a plain “but”: <b>高いけれど、買います。</b></p>`,
      d: [
        ['たくさん勉強した___、試験に落ちました。', ['のに', 'ので', 'から'], 'Although I studied a lot, I failed the exam.', 'たくさん|べんきょうした|___、|しけん|に|おちました。', ['のに', 'ので', 'から']],
        ['雨が___、試合は行われます。', ['降っても', '降りても', '降るても'], 'Even if it rains, the match will go ahead.', 'あめ|が|___、|しあい|は|おこなわれます。', ['ふっても', 'ふりても', 'ふるても']],
        ['いくら___、お腹がすきます。', ['食べても', '食べて', '食べたら'], 'No matter how much I eat, I still get hungry.', 'いくら|___、|おなか|が|すきます。', ['たべても', 'たべて', 'たべたら']],
        ['この店は___のに、おいしいです。', ['安い', '安いな', '安く'], 'This restaurant is cheap, yet the food is good.', 'この|みせ|は|___|のに、|おいしい|です。', ['やすい', 'やすいな', 'やすく']],
        ['静か___のに、眠れません。', ['な', 'だ', 'の'], 'It is quiet, yet I cannot sleep.', 'しずか|___|のに、|ねむれません。', ['な', 'だ', 'の']],
        ['日曜日___、仕事があります。', ['でも', 'だっても', 'でって'], 'I have work even on Sundays.', 'にちようび|___、|しごと|が|あります。', ['でも', 'だっても', 'でって']],
      ] },
    { id: 'beki', t: 'Should, must be, no wonder: べき, はず, わけ', lv: 'C1',
      body: `<table><tr><td>べきだ</td><td>ought to (what is right)</td><td>約束は守るべきだ。</td></tr>
<tr><td>べきではない</td><td>ought not to</td><td>人の悪口を言うべきではない。</td></tr>
<tr><td>はずだ</td><td>should be, must be (by reasoning)</td><td>もう着いているはずだ。</td></tr>
<tr><td>はずがない</td><td>there is no way</td><td>負けるはずがない。</td></tr>
<tr><td>わけだ</td><td>that explains it, no wonder</td><td>遅れたわけだ。</td></tr>
<tr><td>わけではない</td><td>it doesn’t mean that</td><td>嫌いなわけではない。</td></tr>
<tr><td>わけにはいかない</td><td>I can’t very well</td><td>休むわけにはいかない。</td></tr></table>
<p>For する, written Japanese often has <b>すべき</b> alongside するべき.</p>`,
      d: [
        ['学生はもっと本を読む___だ。', ['べき', 'べく', 'べし'], 'Students ought to read more books.', 'がくせい|は|もっと|ほん|を|よむ|___|だ。', ['べき', 'べく', 'べし']],
        ['彼は十年もフランスに住んでいたから、フランス語が上手な___だ。', ['はず', 'べき', 'ため'], 'He lived in France for ten years, so his French should be good.', 'かれ|は|じゅうねん|も|フランス|に|すんでいた|から、|フランスご|が|じょうずな|___|だ。', ['はず', 'べき', 'ため']],
        ['道が混んでいたのか。遅れた___だ。', ['わけ', 'べき', 'つもり'], 'The roads were jammed? No wonder you were late.', 'みち|が|こんでいた|の|か。|おくれた|___|だ。', ['わけ', 'べき', 'つもり']],
        ['お金持ちだからといって、幸せな___ではない。', ['わけ', 'べき', 'そう'], 'Being rich does not necessarily mean being happy.', 'おかねもち|だ|から|と|いって、|しあわせな|___|で|は|ない。', ['わけ', 'べき', 'そう']],
        ['明日は大事な会議があるので、休む___にはいかない。', ['わけ', 'はず', 'べき'], 'There is an important meeting tomorrow, so I can’t very well take the day off.', 'あした|は|だいじな|かいぎ|が|ある|ので、|やすむ|___|に|は|いかない。', ['わけ', 'はず', 'べき']],
        ['あんなに練習したのだから、負ける___がない。', ['はず', 'べき', 'よう'], 'We practised so hard, there is no way we will lose.', 'あんなに|れんしゅうした|の|だ|から、|まける|___|が|ない。', ['はず', 'べき', 'よう']],
      ] },
    { id: 'formal', t: 'Written style: である, ず, ざるを得ない', lv: 'C1',
      body: `<p>Essays, reports and newspapers use a written style that you rarely hear in conversation.</p>
<table><tr><td>spoken</td><td>written</td><td></td></tr>
<tr><td>だ / です</td><td>である</td><td>重要な問題である</td></tr>
<tr><td>〜ないで</td><td>〜ず(に)</td><td>何も言わず出て行った</td></tr>
<tr><td>〜なければならない</td><td>〜ねばならない</td><td>提出せねばならない</td></tr>
<tr><td>〜しかない</td><td>〜ざるを得ない</td><td>従わざるを得ない</td></tr>
<tr><td>〜ながらも</td><td>〜つつも</td><td>知りつつも</td></tr>
<tr><td>〜けれど</td><td>〜ものの</td><td>努力したものの</td></tr></table>
<p>する becomes <b>せず</b>, <b>せねば</b> and <b>せざるを得ない</b>.</p>`,
      d: [
        ['これは重要な問題___。', ['である', 'でいる', 'にある'], 'This is an important problem.', 'これ|は|じゅうような|もんだい|___。', ['である', 'でいる', 'にある']],
        ['何も___部屋を出て行った。', ['言わず', '言いず', '言うず'], 'He left the room without saying anything.', 'なに|も|___|へや|を|でていった。', ['いわず', 'いいず', 'いうず']],
        ['上司の命令なので、___を得ない。', ['従わざる', '従わない', '従いざる'], 'It is my superior’s order, so I have no choice but to obey.', 'じょうし|の|めいれい|な|ので、|___|を|えない。', ['したがわざる', 'したがわない', 'したがいざる']],
        ['健康に悪いと知り___、たばこをやめられない。', ['つつも', 'ずつも', 'たりも'], 'Although I know it is bad for my health, I cannot give up smoking.', 'けんこう|に|わるい|と|しり|___、|たばこ|を|やめられない。', ['つつも', 'ずつも', 'たりも']],
        ['期限までに___ならない。', ['提出せねば', '提出しねば', '提出すねば'], 'It must be submitted by the deadline.', 'きげん|まで|に|___|ならない。', ['ていしゅつせねば', 'ていしゅつしねば', 'ていしゅつすねば']],
        ['努力した___、結果は出なかった。', ['ものの', 'ものを', 'もので'], 'Although I made an effort, there were no results.', 'どりょくした|___、|けっか|は|でなかった。', ['ものの', 'ものを', 'もので']],
      ] },
    { id: 'literary', t: 'Formal patterns: ならでは, をもって, といえども', lv: 'C2',
      body: `<p>These patterns belong to speeches, notices and good writing.</p>
<table><tr><td>N + ならでは</td><td>only found in, unique to</td><td>京都ならではの味</td></tr>
<tr><td>N + をもって</td><td>as of; by means of</td><td>本日をもって終了いたします</td></tr>
<tr><td>N + といえども</td><td>even (someone like)</td><td>子どもといえども</td></tr>
<tr><td>N + をよそに</td><td>ignoring, in spite of</td><td>周囲の心配をよそに</td></tr>
<tr><td>N + を禁じ得ない</td><td>cannot help feeling</td><td>同情を禁じ得ない</td></tr>
<tr><td>〜ずにはいられない</td><td>cannot help doing</td><td>笑わずにはいられない</td></tr></table>`,
      d: [
        ['これは京都___の味だ。', ['ならでは', 'において', 'に際して'], 'This is a taste you can only find in Kyoto.', 'これ|は|きょうと|___|の|あじ|だ。', ['ならでは', 'において', 'にさいして']],
        ['本日___受付を終了いたします。', ['をもって', 'をもとに', 'をめぐって'], 'Registration closes as of today.', 'ほんじつ|___|うけつけ|を|しゅうりょういたします。', ['をもって', 'をもとに', 'をめぐって']],
        ['子ども___、ルールは守らなければならない。', ['といえども', 'ならでは', 'をよそに'], 'Even a child must follow the rules.', 'こども|___、|ルール|は|まもらなければならない。', ['といえども', 'ならでは', 'をよそに']],
        ['周囲の心配___、彼は一人で山に登った。', ['をよそに', 'をもって', 'ならでは'], 'Ignoring the worries of those around him, he climbed the mountain alone.', 'しゅうい|の|しんぱい|___、|かれ|は|ひとり|で|やま|に|のぼった。', ['をよそに', 'をもって', 'ならでは']],
        ['被害者の話には同情を___。', ['禁じ得ない', '禁じ得る', '禁じない'], 'One cannot help feeling sympathy for what the victims told us.', 'ひがいしゃ|の|はなし|に|は|どうじょう|を|___。', ['きんじえない', 'きんじえる', 'きんじない']],
        ['彼の話を聞いて、___いられなかった。', ['笑わずには', '笑わずにも', '笑いずには'], 'Hearing his story, I could not help laughing.', 'かれ|の|はなし|を|きいて、|___|いられなかった。', ['わらわずに|は', 'わらわずに|も', 'わらいずに|は']],
      ] },
    { id: 'register', t: 'Register: the right words for the moment', lv: 'C2',
      body: `<p>Many meanings have several words, from rough to very formal. Choosing well is a large part of sounding native.</p>
<table><tr><td>casual</td><td>neutral</td><td>formal</td></tr>
<tr><td>ごめん</td><td>すみません</td><td>申し訳ございません</td></tr>
<tr><td>でも, だけど</td><td>けれども</td><td>しかし (written)</td></tr>
<tr><td>死ぬ (blunt)</td><td>亡くなる</td><td>逝去する (news, notices)</td></tr>
<tr><td>見た</td><td>見ました</td><td>拝見しました</td></tr>
<tr><td>ひま？</td><td>お時間ありますか</td><td>ご都合はいかがでしょうか</td></tr></table>
<p>The point is fit, not politeness for its own sake: 敬語 between close friends sounds cold or sarcastic.</p>`,
      d: [
        ['昨夜、俳優の山本さんが___。', ['亡くなりました', '死んじゃった', 'くたばりました'], 'On the news: the actor Mr Yamamoto passed away last night.', 'さくや、|はいゆう|の|やまもとさん|が|___。', ['なくなりました', 'しんじゃった', 'くたばりました']],
        ['お客様、大変___。', ['申し訳ございません', 'ごめんね', '悪いね'], 'To a customer: we are terribly sorry.', 'おきゃくさま、|たいへん|___。', ['もうしわけございません', 'ごめんね', 'わるいね']],
        ['___、この結果は十分ではない。', ['しかし', 'でもさ', 'けどね'], 'In a paper: however, this result is not sufficient.', '___、|この|けっか|は|じゅうぶん|で|は|ない。', ['しかし', 'でもさ', 'けどね']],
        ['先生、この本を___もよろしいでしょうか。', ['お借りして', 'お借りになって', '借りさせて'], 'Professor, may I borrow this book?', 'せんせい、|この|ほん|を|___|も|よろしい|でしょう|か。', ['おかりして', 'おかりになって', 'かりさせて']],
        ['部長、資料を___。', ['拝見しました', 'ご覧になりました', '見たよ'], 'To your manager: I have looked at the documents.', 'ぶちょう、|しりょう|を|___。', ['はいけんしました', 'ごらんになりました', 'みたよ']],
        ['ねえ、明日___？', ['ひま', 'ご都合はいかがでしょうか', 'お暇でいらっしゃいますか'], 'To a friend: hey, are you free tomorrow?', 'ねえ、|あした|___？', ['ひま', 'ごつごう|は|いかが|でしょう|か', 'おひま|で|いらっしゃいます|か']],
      ] },
  ],
  verbs: [],
};
