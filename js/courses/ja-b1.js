// OpenFluent: Japanese course, units 21–30 (B1). Same formats as ja.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.ja;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Housing', 'Renting a flat, fixing problems and moving', `
    <h3>If: the ば form</h3>
    <p>Verbs change the last sound to the e-row and add ば: <b>行く → 行けば</b> (ikeba), <b>する → すれば</b>, <b>来る → 来れば</b> (kureba). い-adjectives swap い for <b>ければ</b>: <b>近い → 近ければ</b> (chikakereba). After a noun or な-adjective use <b>なら</b>: <b>不良品なら</b>. ば often states a condition: <b>駅に近ければ、少し高くてもかまいません</b> = if it is near the station, I do not mind if it is a little expensive.</p>
    <h3>Doing something in advance: ておく</h3>
    <p><b>入れておきます</b> (irete okimasu) = I will put them in (ready for later). In speech it shrinks to <b>入れとく</b>.</p>
    <h3>It went wrong: てしまう</h3>
    <p><b>てしまう</b> marks something finished, often with regret: <b>トイレが詰まってしまいました</b> = the toilet has got blocked (unfortunately). Friends say <b>ちゃう / じゃう</b>: <b>忘れちゃった</b>.</p>
    <h3>Renting in Japan</h3>
    <p>Besides the deposit, <b>敷金</b> (shikikin), many flats ask for <b>礼金</b> (reikin), “key money”, a gift to the landlord that you never get back. You find a flat through a <b>不動産屋</b> (fudousan’ya), and repairs often go through a <b>管理会社</b> (kanri-gaisha), the management company. When you move in, it is polite to greet the neighbours with a small gift.</p>`, [
    L('Renting', [
      ['大家', 'おおや', 'landlord / landlady', 'landlord', 'landlady', 'owner'],
      ['家賃', 'やちん', 'rent'],
      ['敷金', 'しききん', 'deposit (for a flat)', 'deposit', 'security deposit'],
      ['礼金', 'れいきん', 'key money (gift to the landlord)', 'key money'],
      ['契約', 'けいやく', 'contract / lease', 'contract', 'lease', 'agreement'],
      ['不動産屋', 'ふどうさんや', 'estate agent / real estate agency', 'estate agent', 'real estate agent', 'real estate agency'],
      ['借りる', 'かりる', 'to borrow / to rent', 'borrow', 'rent'],
    ], [
      ['駅|に|近ければ、|家賃|が|少し|高くても|かまいません。', 'えき|に|ちかければ、|やちん|が|すこし|たかくても|かまいません。', 'If it is close to the station, I do not mind if the rent is a bit high.', 'As long as it is near the station, I do not mind paying a bit more rent.', 'I do not mind slightly higher rent if it is near the station.'],
      ['不動産屋|で|アパート|を|探しています。', 'ふどうさんや|で|アパート|を|さがしています。', 'I am looking for a flat through an estate agent.', 'I am looking for an apartment through a real estate agency.', 'I am looking for a flat at an estate agent.'],
      ['敷金|と|礼金|は|いくら|です|か。', 'しききん|と|れいきん|は|いくら|です|か。', 'How much are the deposit and the key money?', 'How much is the deposit and key money?'],
      ['二年|の|契約|です。', 'にねん|の|けいやく|です。', 'It is a two-year contract.', 'The contract is for two years.', 'It is a two-year lease.'],
      ['ペット|を|飼っても|いい|か|大家|に|聞きました。', 'ペット|を|かっても|いい|か|おおや|に|ききました。', 'I asked the landlord whether I could keep a pet.', 'I asked the landlord if pets are allowed.', 'I asked the landlady if I could have a pet.'],
      ['学生|の|時|は|友達|と|一軒家|を|借りていました。', 'がくせい|の|とき|は|ともだち|と|いっけんや|を|かりていました。', 'When I was a student, I rented a house with friends.', 'As a student I rented a house with some friends.', 'When I was a student I shared a rented house with friends.'],
    ]),
    L('Problems at home', [
      ['漏れる', 'もれる', 'to leak', 'leak'],
      ['詰まる', 'つまる', 'to get blocked / to be clogged', 'get blocked', 'be clogged', 'be blocked'],
      ['騒音', 'そうおん', 'noise', 'noise pollution'],
      ['隣', 'となり', 'next door / next to', 'next door', 'next to', 'neighbour'],
      ['カビ', 'カビ', 'mould / mold', 'mould', 'mold'],
      ['故障', 'こしょう', 'breakdown / out of order', 'breakdown', 'out of order', 'fault'],
      ['管理会社', 'かんりがいしゃ', 'management company (of a building)', 'management company', 'property management'],
    ], [
      ['台所|の|水道|から|水|が|漏れています。', 'だいどころ|の|すいどう|から|みず|が|もれています。', 'Water is leaking from the kitchen tap.', 'The kitchen tap is leaking.', 'The kitchen faucet is leaking.'],
      ['トイレ|が|詰まってしまいました。', 'トイレ|が|つまってしまいました。', 'The toilet has got blocked.', 'The toilet is clogged.', 'The toilet is blocked.'],
      ['隣|の|部屋|の|騒音|で|眠れません。', 'となり|の|へや|の|そうおん|で|ねむれません。', 'I cannot sleep because of the noise from next door.', 'The noise from the next room keeps me awake.', 'I cannot sleep because of the noise from the room next door.'],
      ['お風呂|に|カビ|が|生えています。', 'おふろ|に|カビ|が|はえています。', 'There is mould in the bathroom.', 'There is mold in the bath.', 'Mould is growing in the bathroom.'],
      ['エアコン|が|故障|している|ので、|管理会社|に|連絡しました。', 'エアコン|が|こしょう|している|ので、|かんりがいしゃ|に|れんらくしました。', 'The air conditioner is broken, so I contacted the management company.', 'Because the air conditioning is out of order, I got in touch with the management company.', 'The air conditioner is not working, so I called the management company.'],
      ['隣|の|人|に|うるさい|と|言われました。', 'となり|の|ひと|に|うるさい|と|いわれました。', 'The neighbour told me I was too noisy.', 'My neighbour complained that I was noisy.', 'I was told by the neighbour that I was noisy.'],
    ]),
    L('Moving', [
      ['引っ越す', 'ひっこす', 'to move (house)', 'move', 'move house'],
      ['段ボール', 'だんボール', 'cardboard box / cardboard', 'cardboard box', 'cardboard', 'box'],
      ['準備', 'じゅんび', 'preparation / getting ready', 'preparation', 'preparations', 'getting ready'],
      ['片付ける', 'かたづける', 'to tidy up / to put away', 'tidy up', 'put away', 'clear up'],
      ['運ぶ', 'はこぶ', 'to carry / to transport', 'carry', 'transport'],
      ['手伝う', 'てつだう', 'to help (with a task)', 'help', 'assist'],
      ['挨拶', 'あいさつ', 'greeting / saying hello', 'greeting', 'saying hello'],
    ], [
      ['来月|大阪|に|引っ越します。', 'らいげつ|おおさか|に|ひっこします。', 'I am moving to Osaka next month.', 'I will move to Osaka next month.', 'We are moving to Osaka next month.'],
      ['引っ越し|の|前|に|荷物|を|段ボール|に|入れておきます。', 'ひっこし|の|まえ|に|にもつ|を|だんボール|に|いれておきます。', 'Before the move, I will pack my things into boxes.', 'I will put my things in cardboard boxes before the move.', 'Before moving I will pack everything into boxes.'],
      ['重い|物|を|運ぶ|の|を|手伝ってくれません|か。', 'おもい|もの|を|はこぶ|の|を|てつだってくれません|か。', 'Could you help me carry the heavy things?', 'Would you help me carry the heavy things?', 'Can you help me carry the heavy stuff?'],
      ['部屋|を|片付けなければなりません。', 'へや|を|かたづけなければなりません。', 'I have to tidy my room.', 'I must tidy up the room.', 'I have to clear out the room.'],
      ['準備|は|もう|できました|か。', 'じゅんび|は|もう|できました|か。', 'Are you ready yet?', 'Have you finished getting ready?', 'Is everything ready?'],
      ['新しい|近所|の|人|に|挨拶|に|行きました。', 'あたらしい|きんじょ|の|ひと|に|あいさつ|に|いきました。', 'I went to say hello to my new neighbours.', 'I went to greet my new neighbours.', 'I went round to introduce myself to the new neighbours.'],
    ]),
  ], { title: '新しいアパート', lines: [
    ['ゆき', '新しい|アパート|は|どう？', 'あたらしい|アパート|は|どう？', 'How is the new flat?'],
    ['トム', '駅|に|近くて|便利|だ|けど、|ちょっと|問題|が|ある|んだ。', 'えき|に|ちかくて|べんり|だ|けど、|ちょっと|もんだい|が|ある|んだ。', 'It is close to the station and convenient, but there is a bit of a problem.'],
    ['ゆき', 'どんな|問題？', 'どんな|もんだい？', 'What kind of problem?'],
    ['トム', '隣|の|人|が|毎晩|ギター|を|弾く|から、|眠れない|んだ。', 'となり|の|ひと|が|まいばん|ギター|を|ひく|から、|ねむれない|んだ。', 'The person next door plays the guitar every night, so I cannot sleep.'],
    ['ゆき', 'それ|は|大変|だ|ね。|大家さん|に|言った？', 'それ|は|たいへん|だ|ね。|おおやさん|に|いった？', 'That sounds awful. Did you tell the landlord?'],
    ['トム', 'まだ。|明日|管理会社|に|電話してみる|よ。', 'まだ。|あした|かんりがいしゃ|に|でんわしてみる|よ。', 'Not yet. I will try calling the management company tomorrow.'],
  ], q: [["What is the problem with Tom's flat?", ['The neighbour plays the guitar at night', 'It is far from the station', 'The rent is too high']], ['What will Tom do tomorrow?', ['Call the management company', 'Move out', 'Talk to the neighbour']]] }),

  U('Education', 'Exams, courses and learning a language', `
    <h3>In order to: ために and ように</h3>
    <p><b>ために</b> (tame ni) follows something you do on purpose: <b>合格するために勉強しています</b> = I am studying in order to pass. <b>ように</b> (you ni) follows things you cannot simply decide, such as potential or negative forms: <b>遅れないように早く出ました</b> = I left early so as not to be late.</p>
    <h3>Making a habit: ようにしています</h3>
    <p><b>毎日漢字を覚えるようにしています</b> = I make a point of learning kanji every day.</p>
    <h3>Even if: ても</h3>
    <p>The て form + <b>も</b> = even if: <b>間違えても</b> (machigaete mo) = even if you make mistakes; <b>高くても</b> = even if it is expensive.</p>
    <h3>Regret: ばよかった</h3>
    <p>The ば form + <b>よかった</b> = it would have been good if …: <b>もっと勉強すればよかった</b> (motto benkyou sureba yokatta) = I should have studied more.</p>
    <h3>Exams in Japan</h3>
    <p>School life is shaped by entrance exams, <i>juken</i>. Learners of Japanese take the JLPT, <b>日本語能力試験</b> (nihongo nouryoku shiken), from N5 (easiest) to N1. <b>苦手</b> (nigate) means “weak at, not my thing”, the opposite of <b>得意</b> (tokui).</p>`, [
    L('Studying', [
      ['試験', 'しけん', 'exam / test', 'exam', 'test', 'examination'],
      ['合格', 'ごうかく', 'passing (an exam)', 'pass', 'passing'],
      ['宿題', 'しゅくだい', 'homework'],
      ['成績', 'せいせき', 'grades / results', 'grades', 'results', 'marks'],
      ['図書館', 'としょかん', 'library'],
      ['覚える', 'おぼえる', 'to memorise / to remember', 'memorise', 'memorize', 'remember', 'learn'],
      ['復習', 'ふくしゅう', 'review / revision', 'review', 'revision'],
    ], [
      ['試験|に|合格する|ために、|毎晩|勉強しています。', 'しけん|に|ごうかくする|ために、|まいばん|べんきょうしています。', 'I study every night so that I can pass the exam.', 'I am studying every evening to pass the exam.', 'I study every night in order to pass the exam.'],
      ['宿題|を|忘れてしまいました。', 'しゅくだい|を|わすれてしまいました。', 'I forgot my homework.', 'I have forgotten my homework.', 'I forgot to do my homework.'],
      ['図書館|で|勉強した|ほう|が|集中できます。', 'としょかん|で|べんきょうした|ほう|が|しゅうちゅうできます。', 'I can concentrate better if I study in the library.', 'I can focus better when I study at the library.', 'Studying in the library helps me concentrate.'],
      ['単語|を|覚える|の|が|苦手|です。', 'たんご|を|おぼえる|の|が|にがて|です。', 'I am bad at memorising vocabulary.', 'I am not good at remembering words.', 'I am bad at memorizing words.'],
      ['授業|の|後|で|必ず|復習します。', 'じゅぎょう|の|あと|で|かならず|ふくしゅうします。', 'I always review after class.', 'I always revise after the lesson.', 'I make sure to go over the lesson afterwards.'],
      ['成績|が|上がりました。', 'せいせき|が|あがりました。', 'My grades have improved.', 'My grades went up.', 'My marks have gone up.'],
    ]),
    L('Courses', [
      ['授業', 'じゅぎょう', 'class / lesson', 'class', 'lesson', 'lecture'],
      ['教室', 'きょうしつ', 'classroom / class (for a hobby)', 'classroom', 'course', 'school'],
      ['申し込む', 'もうしこむ', 'to apply / to sign up', 'apply', 'sign up', 'register'],
      ['締め切り', 'しめきり', 'deadline', 'closing date'],
      ['無料', 'むりょう', 'free (of charge)', 'free', 'free of charge'],
      ['資格', 'しかく', 'qualification / certificate', 'qualification', 'certificate', 'licence'],
      ['授業料', 'じゅぎょうりょう', 'tuition fee / course fee', 'tuition', 'tuition fee', 'course fee', 'fees'],
    ], [
      ['料理|教室|に|申し込みました。', 'りょうり|きょうしつ|に|もうしこみました。', 'I signed up for a cooking class.', 'I applied for a cookery course.', 'I have signed up for a cooking class.'],
      ['申し込み|の|締め切り|は|いつ|です|か。', 'もうしこみ|の|しめきり|は|いつ|です|か。', 'When is the deadline for applications?', 'When is the application deadline?'],
      ['最初|の|授業|は|無料|です。', 'さいしょ|の|じゅぎょう|は|むりょう|です。', 'The first class is free.', 'The first lesson is free.', 'The first lesson is free of charge.'],
      ['授業料|は|月|に|一万円|です。', 'じゅぎょうりょう|は|つき|に|いちまんえん|です。', 'The fee is ten thousand yen a month.', 'Tuition is ten thousand yen per month.', 'The lessons cost ten thousand yen a month.'],
      ['仕事|に|役立つ|資格|を|取りたい|です。', 'しごと|に|やくだつ|しかく|を|とりたい|です。', 'I want to get a qualification that will help me at work.', 'I would like to get a qualification that is useful for work.'],
      ['授業|に|遅れない|ように|早く|家|を|出ました。', 'じゅぎょう|に|おくれない|ように|はやく|いえ|を|でました。', 'I left home early so as not to be late for class.', 'I left home early so that I would not be late for class.', 'I left the house early so I would not be late for the lesson.'],
    ]),
    L('Learning a language', [
      ['発音', 'はつおん', 'pronunciation'],
      ['文法', 'ぶんぽう', 'grammar'],
      ['単語', 'たんご', 'vocabulary / single word', 'vocabulary', 'vocabulary word'],
      ['漢字', 'かんじ', 'kanji / Chinese characters', 'kanji', 'Chinese characters', 'Chinese character'],
      ['練習', 'れんしゅう', 'practice / practise', 'practice', 'practise', 'training'],
      ['上手', 'じょうず', 'good at / skilful', 'good at', 'skilful', 'skillful', 'good'],
      ['間違える', 'まちがえる', 'to make a mistake / to get wrong', 'make a mistake', 'get wrong', 'mistake'],
    ], [
      ['日本語|の|発音|は|それほど|難しくない|です。', 'にほんご|の|はつおん|は|それほど|むずかしくない|です。', 'Japanese pronunciation is not that difficult.', 'Japanese pronunciation is not so hard.'],
      ['漢字|を|毎日|十個|覚える|ように|しています。', 'かんじ|を|まいにち|じゅっこ|おぼえる|ように|しています。', 'I try to learn ten kanji every day.', 'I make a point of memorising ten kanji a day.', 'I try to memorize ten kanji every day.'],
      ['文法|は|分かります|が、|話す|の|は|まだ|苦手|です。', 'ぶんぽう|は|わかります|が、|はなす|の|は|まだ|にがて|です。', 'I understand the grammar, but I am still not good at speaking.', 'I understand grammar, but speaking is still hard for me.'],
      ['間違えても|いい|から、|たくさん|話してください。', 'まちがえても|いい|から、|たくさん|はなしてください。', 'It is fine to make mistakes, so talk as much as you can.', 'Do not worry about mistakes, just speak a lot.', 'It is okay to make mistakes, so please speak a lot.'],
      ['毎日|練習すれば、|上手|に|なります|よ。', 'まいにち|れんしゅうすれば、|じょうず|に|なります|よ。', 'If you practise every day, you will get better.', 'If you practice every day, you will improve.', 'Practise every day and you will get good at it.'],
      ['新しい|単語|は|ノート|に|書いて|覚えます。', 'あたらしい|たんご|は|ノート|に|かいて|おぼえます。', 'I learn new words by writing them in a notebook.', 'I write new words in my notebook to memorise them.', 'I memorise new vocabulary by writing it down in a notebook.'],
    ]),
  ], { title: '漢字が覚えられない', lines: [
    ['マリア', '漢字|が|なかなか|覚えられない|んです。', 'かんじ|が|なかなか|おぼえられない|んです。', 'I just cannot seem to remember kanji.'],
    ['先生', '毎日|少し|ずつ|練習すれば、|大丈夫|です|よ。', 'まいにち|すこし|ずつ|れんしゅうすれば、|だいじょうぶ|です|よ。', 'If you practise a little every day, you will be fine.'],
    ['マリア', 'でも、|試験|まで|あと|一か月|しか|ありません。', 'でも、|しけん|まで|あと|いっかげつ|しか|ありません。', 'But there is only a month left until the exam.'],
    ['先生', 'じゃあ、|よく|出る|漢字|から|覚える|と|いい|です|よ。', 'じゃあ、|よく|でる|かんじ|から|おぼえる|と|いい|です|よ。', 'Then it is a good idea to start with the kanji that come up most often.'],
    ['マリア', 'なるほど。|もっと|早く|始めれば|よかった。', 'なるほど。|もっと|はやく|はじめれば|よかった。', 'I see. I wish I had started earlier.'],
    ['先生', '今|から|でも|遅くない|です|よ。|がんばりましょう！', 'いま|から|でも|おそくない|です|よ。|がんばりましょう！', 'It is not too late, even now. Let us do our best!'],
  ], q: [['How long is it until the exam?', ['A month', 'A week', 'A year']], ['What does the teacher suggest?', ['Learning the most common kanji first', 'Giving up', 'Taking the exam next year']]] }),

  U('Complaints', 'Returns, complaints and shopping online', `
    <h3>Polite requests</h3>
    <p><b>ていただけませんか</b> (te itadakemasen ka) is the politest everyday request: <b>交換していただけませんか</b> = could you possibly exchange it? A little less formal: <b>てもらえませんか</b> (te moraemasen ka).</p>
    <h3>Should be: はず</h3>
    <p>A plain form + <b>はずです</b> (hazu desu) says what you expect to be true: <b>この傷はなかったはずです</b> = this scratch should not have been there.</p>
    <h3>Even though: のに</h3>
    <p><b>のに</b> (noni) joins two facts that clash, often with annoyance: <b>注文したはずなのに、届きません</b> = I am sure I ordered it, and yet it has not come. After a noun or な-adjective, use <b>なのに</b>.</p>
    <h3>Shop language</h3>
    <p>Staff use 敬語 (keigo), respectful language: <b>お持ちですか</b> (omochi desu ka) = do you have, <b>どうなさいましたか</b> = what is the matter, <b>申し訳ございません</b> (moushiwake gozaimasen) = we are very sorry. For their own actions they use the humble <b>お + stem + します</b>: <b>お届けします</b> (otodoke shimasu) = we will deliver it.</p>`, [
    L('Returning things', [
      ['返品', 'へんぴん', 'return (of goods)', 'return', 'returned goods'],
      ['交換', 'こうかん', 'exchange / swap', 'exchange', 'swap', 'replacement'],
      ['レシート', 'レシート', 'receipt'],
      ['返金', 'へんきん', 'refund'],
      ['不良品', 'ふりょうひん', 'defective item / faulty goods', 'defective item', 'faulty goods', 'defective product'],
      ['サイズ', 'サイズ', 'size'],
      ['傷', 'きず', 'scratch / damage / wound', 'scratch', 'damage', 'wound', 'flaw'],
    ], [
      ['この|シャツ|を|返品したいんですが。', 'この|シャツ|を|へんぴんしたいんですが。', 'I would like to return this shirt.', 'I want to return this shirt.'],
      ['レシート|は|お持ち|です|か。', 'レシート|は|おもち|です|か。', 'Do you have the receipt?', 'Have you got your receipt?', 'Do you have your receipt?'],
      ['サイズ|が|合わなかった|ので、|交換していただけませんか。', 'サイズ|が|あわなかった|ので、|こうかんしていただけませんか。', 'It did not fit, so could I exchange it?', 'The size was wrong, so could you exchange it for me?', 'It was the wrong size, so could you swap it?'],
      ['買った|時|は|この|傷|は|なかった|はず|です。', 'かった|とき|は|この|きず|は|なかった|はず|です。', 'This scratch should not have been there when I bought it.', 'I am sure this scratch was not there when I bought it.', 'This damage was not there when I bought it.'],
      ['不良品|なら、|すぐ|返金いたします。', 'ふりょうひん|なら、|すぐ|へんきんいたします。', 'If it is defective, we will refund you right away.', 'If it is faulty, we will give you a refund immediately.'],
      ['セール|の|商品|は|返品|できません。', 'セール|の|しょうひん|は|へんぴん|できません。', 'Sale items cannot be returned.', 'Items bought in the sale cannot be returned.', 'You cannot return sale items.'],
    ]),
    L('Making a complaint', [
      ['苦情', 'くじょう', 'complaint (formal)', 'complaint', 'complaints'],
      ['責任者', 'せきにんしゃ', 'person in charge / manager', 'person in charge', 'manager', 'supervisor'],
      ['謝る', 'あやまる', 'to apologise', 'apologise', 'apologize', 'say sorry'],
      ['失礼', 'しつれい', 'rude / impolite', 'rude', 'impolite'],
      ['態度', 'たいど', 'attitude / manner', 'attitude', 'manner', 'behaviour'],
      ['対応', 'たいおう', 'response / handling / service', 'response', 'handling', 'service'],
      ['困る', 'こまる', 'to be in trouble / to have a problem', 'be in trouble', 'have a problem', 'be troubled', 'be stuck'],
    ], [
      ['店員|の|態度|が|とても|失礼|でした。', 'てんいん|の|たいど|が|とても|しつれい|でした。', 'The shop assistant was very rude.', "The staff member's attitude was very rude.", 'The clerk was very rude.'],
      ['責任者|と|話したいんですが。', 'せきにんしゃ|と|はなしたいんですが。', 'I would like to speak to the person in charge.', 'I would like to speak to the manager.', 'Can I speak to the manager?'],
      ['注文した|料理|が|まだ|来ないんですが。', 'ちゅうもんした|りょうり|が|まだ|こないんですが。', 'The food I ordered still has not come.', 'My order has not arrived yet.', 'The dish I ordered still has not arrived.'],
      ['会社|に|苦情|の|メール|を|送りました。', 'かいしゃ|に|くじょう|の|メール|を|おくりました。', 'I sent a complaint email to the company.', 'I emailed the company to complain.', 'I sent the company a complaint by email.'],
      ['店長|が|すぐ|謝ってくれました。', 'てんちょう|が|すぐ|あやまってくれました。', 'The manager apologised to me straight away.', 'The store manager apologized right away.', 'The manager apologised immediately.'],
      ['対応|が|遅くて|困っています。', 'たいおう|が|おそくて|こまっています。', 'Their slow response is causing me problems.', 'I am having trouble because they are slow to respond.', 'The slow response is a real problem for me.'],
    ]),
    L('Shopping online', [
      ['通販', 'つうはん', 'mail order / online shopping', 'mail order', 'online shopping'],
      ['届ける', 'とどける', 'to deliver', 'deliver', 'bring'],
      ['配達', 'はいたつ', 'delivery', 'deliveries'],
      ['送料', 'そうりょう', 'shipping cost / postage', 'shipping', 'postage', 'delivery charge', 'shipping cost'],
      ['注文', 'ちゅうもん', 'order (purchase)', 'order'],
      ['在庫', 'ざいこ', 'stock / inventory', 'stock', 'inventory', 'in stock'],
      ['口コミ', 'くちこみ', 'reviews / word of mouth', 'reviews', 'word of mouth', 'review'],
    ], [
      ['最近|は|服|も|通販|で|買います。', 'さいきん|は|ふく|も|つうはん|で|かいます。', 'These days I buy clothes online too.', 'Recently I even buy clothes by mail order.', 'Nowadays I buy clothes online as well.'],
      ['三千円|以上|買えば、|送料|が|無料|に|なります。', 'さんぜんえん|いじょう|かえば、|そうりょう|が|むりょう|に|なります。', 'If you spend over three thousand yen, delivery is free.', 'Shipping is free on orders over three thousand yen.', 'If you buy three thousand yen or more, shipping is free.'],
      ['注文した|商品|が|まだ|届きません。', 'ちゅうもんした|しょうひん|が|まだ|とどきません。', 'The item I ordered still has not arrived.', 'My order still has not been delivered.', 'The goods I ordered have not arrived yet.'],
      ['配達|の|時間|を|指定できます。', 'はいたつ|の|じかん|を|していできます。', 'You can choose the delivery time.', 'You can specify a delivery time.'],
      ['その|色|は|今|在庫|が|ありません。', 'その|いろ|は|いま|ざいこ|が|ありません。', 'That colour is out of stock at the moment.', 'We do not have that colour in stock right now.', 'That colour is currently out of stock.'],
      ['買う|前|に|口コミ|を|よく|読みます。', 'かう|まえ|に|くちこみ|を|よく|よみます。', 'I always read the reviews carefully before I buy.', 'I read reviews carefully before buying.', 'Before I buy something, I read the reviews carefully.'],
    ]),
  ], { title: '届いた靴', lines: [
    ['エマ', 'もしもし、|先週|注文した|靴|の|こと|なんですが。', 'もしもし、|せんしゅう|ちゅうもんした|くつ|の|こと|なんですが。', 'Hello, I am calling about some shoes I ordered last week.'],
    ['店員', 'はい、|どう|なさいました|か。', 'はい、|どう|なさいました|か。', 'Yes, what seems to be the problem?'],
    ['エマ', '黒|を|注文した|はず|なのに、|茶色|が|届きました。', 'くろ|を|ちゅうもんした|はず|なのに、|ちゃいろ|が|とどきました。', 'I am sure I ordered black, but brown ones arrived.'],
    ['店員', '大変|申し訳ございません。|すぐ|に|黒|を|お届けします。', 'たいへん|もうしわけございません。|すぐ|に|くろ|を|おとどけします。', 'We are terribly sorry. We will deliver the black ones right away.'],
    ['エマ', '茶色|の|靴|は|どう|すれば|いい|です|か。', 'ちゃいろ|の|くつ|は|どう|すれば|いい|です|か。', 'What should I do with the brown shoes?'],
    ['店員', '配達|の|者|に|お渡しください。|送料|は|かかりません。', 'はいたつ|の|もの|に|おわたしください。|そうりょう|は|かかりません。', 'Please hand them to the delivery driver. There is no charge for shipping.'],
  ], q: [['What colour did Emma order?', ['Black', 'Brown', 'White']], ['What should she do with the brown shoes?', ['Give them to the delivery driver', 'Keep them', 'Take them to a shop']]] }),

  U('Relationships', 'Invitations, arguments, apologies and love', `
    <h3>Let’s: the volitional form</h3>
    <p>The plain “let’s” form: u-verbs end in the o-row + う: <b>行く → 行こう</b> (ikou), <b>飲む → 飲もう</b>; -eる / -iる verbs add よう: <b>食べよう</b>; <b>する → しよう</b>, <b>来る → 来よう</b> (koyou). With <b>と思っています</b> it means “I am thinking of”: <b>告白しようと思っています</b> = I am thinking of confessing my feelings.</p>
    <h3>Giving and receiving</h3>
    <table><tr><td>あげる</td><td>I (or someone) give to someone else</td></tr><tr><td>くれる</td><td>someone gives to me or my family</td></tr><tr><td>もらう</td><td>I receive (from = に)</td></tr></table>
    <p>The same verbs follow the て form for favours: <b>誘ってくれた</b> = (you) kindly invited me, <b>許してあげる</b> = I will forgive you (as a favour).</p>
    <h3>I hear that: そうです</h3>
    <p>A plain form + <b>そうです</b> passes on what you heard: <b>二人は別れたそうです</b> = I heard they broke up. Do not confuse it with stem + そう, “looks like”: <b>おいしそう</b>.</p>
    <h3>Saying sorry and saying no</h3>
    <p><b>ごめん</b> (friends), <b>ごめんなさい</b>, <b>すみません</b>, <b>申し訳ありません</b> (most formal). People rarely refuse outright: <b>その日はちょっと都合が悪くて…</b> (that day is a bit difficult…) is a clear no.</p>`, [
    L('Invitations', [
      ['誘う', 'さそう', 'to invite / to ask out', 'invite', 'ask out'],
      ['招待', 'しょうたい', 'invitation (formal)', 'invitation'],
      ['都合', 'つごう', 'convenience / availability', 'convenience', 'availability', 'circumstances'],
      ['暇', 'ひま', 'free (time) / not busy', 'free', 'free time', 'not busy'],
      ['断る', 'ことわる', 'to refuse / to turn down', 'refuse', 'turn down', 'decline', 'say no'],
      ['残念', 'ざんねん', 'a pity / disappointing', 'a pity', 'a shame', 'disappointing', 'too bad'],
      ['パーティー', 'パーティー', 'party'],
    ], [
      ['今度|の|土曜日、|暇？', 'こんど|の|どようび、|ひま？', 'Are you free this Saturday?', 'Are you free next Saturday?', '~今度の土曜日、暇ですか。'],
      ['一緒に|飲み|に|行こう|よ。', 'いっしょに|のみ|に|いこう|よ。', 'Let us go for a drink together.', 'Let us go out for a drink.', 'Come on, let us go for a drink together.'],
      ['誕生日|パーティー|に|招待されました。', 'たんじょうび|パーティー|に|しょうたいされました。', 'I was invited to a birthday party.', 'I have been invited to a birthday party.', 'I got invited to a birthday party.'],
      ['その|日|は|ちょっと|都合|が|悪い|んです。', 'その|ひ|は|ちょっと|つごう|が|わるい|んです。', 'That day is a bit difficult for me.', 'That day does not really suit me.', 'I am not really free that day.'],
      ['せっかく|誘ってくれた|のに、|断って|ごめん。', 'せっかく|さそってくれた|のに、|ことわって|ごめん。', 'Sorry to say no when you were kind enough to invite me.', 'I am sorry I had to turn you down after you invited me.', 'Sorry for saying no after you went to the trouble of inviting me.'],
      ['行けなくて|残念|です。', 'いけなくて|ざんねん|です。', 'It is a pity I cannot go.', 'It is a shame I cannot go.', 'I am sorry I cannot come.'],
    ]),
    L('Arguments and apologies', [
      ['喧嘩', 'けんか', 'fight / quarrel / argument', 'fight', 'quarrel', 'argument'],
      ['許す', 'ゆるす', 'to forgive / to allow', 'forgive', 'allow', 'permit'],
      ['仲直り', 'なかなおり', 'making up (after a quarrel)', 'making up', 'make up', 'reconciliation'],
      ['誤解', 'ごかい', 'misunderstanding'],
      ['約束', 'やくそく', 'promise / appointment / plans', 'promise', 'appointment', 'plans'],
      ['嘘', 'うそ', 'lie / untruth', 'lie', 'lies', 'untruth'],
      ['わざと', 'わざと', 'on purpose / deliberately', 'on purpose', 'deliberately', 'intentionally'],
    ], [
      ['昨日、|彼氏|と|喧嘩しました。', 'きのう、|かれし|と|けんかしました。', 'I had a fight with my boyfriend yesterday.', 'I argued with my boyfriend yesterday.', 'Yesterday I had an argument with my boyfriend.'],
      ['約束|を|忘れて、|本当に|ごめんなさい。', 'やくそく|を|わすれて、|ほんとうに|ごめんなさい。', 'I am really sorry I forgot our plans.', 'I am so sorry I forgot my promise.', 'I am really sorry for forgetting our appointment.'],
      ['わざと|じゃない|んだ。|誤解|だ|よ。', 'わざと|じゃない|んだ。|ごかい|だ|よ。', 'I did not do it on purpose. It is a misunderstanding.', 'It was not on purpose. You have misunderstood.', 'It was not deliberate. It is a misunderstanding.'],
      ['もう|嘘|を|つかないで。', 'もう|うそ|を|つかないで。', 'Do not lie to me again.', 'Stop lying to me.', 'Do not tell me any more lies.'],
      ['今回|だけ|は|許してあげる。', 'こんかい|だけ|は|ゆるしてあげる。', 'I will forgive you, just this once.', 'I will forgive you this time only.', 'Just this once, I will forgive you.'],
      ['次|の|日|に|は|仲直りしました。', 'つぎ|の|ひ|に|は|なかなおりしました。', 'We made up the next day.', 'By the next day we had made up.', 'The next day we made up.'],
    ]),
    L('Love', [
      ['恋人', 'こいびと', 'partner / boyfriend or girlfriend', 'partner', 'lover', 'sweetheart'],
      ['彼氏', 'かれし', 'boyfriend'],
      ['彼女', 'かのじょ', 'she / girlfriend', 'she', 'her', 'girlfriend'],
      ['付き合う', 'つきあう', 'to go out with / to date', 'go out with', 'date', 'see someone'],
      ['デート', 'デート', 'date (romantic)', 'date'],
      ['告白', 'こくはく', 'confession (of love) / asking someone out', 'confession', 'confess', 'asking out'],
      ['別れる', 'わかれる', 'to break up / to part', 'break up', 'split up', 'part'],
    ], [
      ['彼女|と|付き合って|一年|に|なります。', 'かのじょ|と|つきあって|いちねん|に|なります。', 'I have been going out with my girlfriend for a year.', 'My girlfriend and I have been together for a year.', 'I have been dating her for a year.'],
      ['初めて|の|デート|で|水族館|に|行きました。', 'はじめて|の|デート|で|すいぞくかん|に|いきました。', 'On our first date we went to the aquarium.', 'We went to an aquarium on our first date.'],
      ['先輩|に|告白しよう|と|思っています。', 'せんぱい|に|こくはくしよう|と|おもっています。', 'I am thinking of telling my senpai how I feel.', 'I am planning to confess my feelings to someone in the year above.', 'I am thinking of asking out my senior.'],
      ['彼氏|に|花|を|もらいました。', 'かれし|に|はな|を|もらいました。', 'I got flowers from my boyfriend.', 'My boyfriend gave me flowers.'],
      ['二人|は|去年|別れた|そう|です。', 'ふたり|は|きょねん|わかれた|そう|です。', 'I heard the two of them broke up last year.', 'Apparently they split up last year.', 'They broke up last year, I hear.'],
      ['恋人|が|いる|か|どうか|聞かれました。', 'こいびと|が|いる|か|どうか|きかれました。', 'I was asked whether I have a partner.', 'Someone asked me if I was seeing anyone.', 'I was asked if I have a boyfriend or girlfriend.'],
    ]),
  ], { title: '約束を忘れた', lines: [
    ['ゆき', 'ケン、|元気|ない|ね。|どうした|の？', 'ケン、|げんき|ない|ね。|どうした|の？', 'Ken, you look down. What is wrong?'],
    ['ケン', '昨日、|彼女|と|喧嘩した|んだ。', 'きのう、|かのじょ|と|けんかした|んだ。', 'I had a fight with my girlfriend yesterday.'],
    ['ゆき', 'え、|どうして？', 'え、|どうして？', 'Oh no, why?'],
    ['ケン', 'デート|の|約束|を|忘れちゃった|んだ。|二時間|も|待たせてしまって…', 'デート|の|やくそく|を|わすれちゃった|んだ。|にじかん|も|またせてしまって…', 'I forgot our date. I kept her waiting for two whole hours…'],
    ['ゆき', 'それ|は|怒る|よ。|ちゃんと|謝った？', 'それ|は|おこる|よ。|ちゃんと|あやまった？', 'No wonder she is angry. Did you apologise properly?'],
    ['ケン', 'うん。|今夜|花|を|持って、|もう一度|謝り|に|行く|つもり。', 'うん。|こんや|はな|を|もって、|もういちど|あやまり|に|いく|つもり。', 'Yes. Tonight I am going to take her flowers and apologise again.'],
  ], q: [['Why did Ken and his girlfriend fight?', ['He forgot their date', 'He lied to her', 'He was late for work']], ['What will Ken do tonight?', ['Take her flowers and apologise', 'Break up with her', 'Go out with Yuki']]] }),

  U('Culture', 'Theatre, books, music and exhibitions', `
    <h3>The passive</h3>
    <p>u-verbs take the a-row + れる: <b>書く → 書かれる</b> (kakareru), <b>読む → 読まれる</b>, <b>作る → 作られる</b>. -eる / -iる verbs add られる: <b>見る → 見られる</b>. <b>する → される</b>, <b>来る → 来られる</b>. The doer takes <b>に</b>, or <b>によって</b> (ni yotte) for the creator of a work: <b>有名な監督によって作られました</b> = it was made by a famous director.</p>
    <h3>Trying something: てみる</h3>
    <p><b>てみる</b> = to try doing and see: <b>行ってみる</b> = I will go and see, <b>舞台に立ってみたい</b> = I would like to try standing on a stage.</p>
    <h3>頃 and から</h3>
    <p><b>子供の頃から</b> (kodomo no koro kara) = since I was a child; <b>頃</b> (koro) is a looser “time, days” than 時.</p>
    <h3>Japanese arts</h3>
    <p><b>歌舞伎</b> (kabuki) is colourful theatre in which men play every role; <b>浮世絵</b> (ukiyo-e) are woodblock prints such as Hokusai’s Great Wave. <b>漫画</b> (manga) and anime are read and watched by all ages.</p>`, [
    L('Film and theatre', [
      ['劇場', 'げきじょう', 'theatre / theater', 'theatre', 'theater'],
      ['舞台', 'ぶたい', 'stage', 'the stage'],
      ['俳優', 'はいゆう', 'actor / actress', 'actor', 'actress'],
      ['歌舞伎', 'かぶき', 'kabuki (classical theatre)', 'kabuki'],
      ['字幕', 'じまく', 'subtitles', 'subtitle', 'captions'],
      ['監督', 'かんとく', 'director (film) / manager (team)', 'director', 'film director', 'coach'],
      ['主人公', 'しゅじんこう', 'main character / protagonist / hero', 'main character', 'protagonist', 'hero', 'heroine'],
    ], [
      ['初めて|歌舞伎|を|見に|行きました。', 'はじめて|かぶき|を|みに|いきました。', 'I went to see kabuki for the first time.', 'I went to a kabuki performance for the first time.'],
      ['字幕|が|ない|と、|まだ|よく|分かりません。', 'じまく|が|ない|と、|まだ|よく|わかりません。', 'Without subtitles I still do not understand much.', 'I still cannot follow it well without subtitles.'],
      ['この|映画|は|有名|な|監督|に|よって|作られました。', 'この|えいが|は|ゆうめい|な|かんとく|に|よって|つくられました。', 'This film was made by a famous director.', 'This movie was directed by a famous director.'],
      ['主人公|を|演じた|俳優|が|すばらしかった。', 'しゅじんこう|を|えんじた|はいゆう|が|すばらしかった。', 'The actor who played the main character was wonderful.', 'The actor playing the lead was superb.', 'The actor in the main role was wonderful.'],
      ['劇場|の|中|で|は|写真|を|撮らないでください。', 'げきじょう|の|なか|で|は|しゃしん|を|とらないでください。', 'Please do not take photos inside the theatre.', 'Please do not take pictures in the theater.'],
      ['いつか|舞台|に|立ってみたい|です。', 'いつか|ぶたい|に|たってみたい|です。', 'One day I would like to perform on stage.', 'Someday I want to stand on a stage.', 'I would like to try acting on stage one day.'],
    ]),
    L('Books', [
      ['小説', 'しょうせつ', 'novel', 'fiction'],
      ['作家', 'さっか', 'writer / author', 'writer', 'author', 'novelist'],
      ['漫画', 'まんが', 'manga / comics', 'manga', 'comics', 'comic book', 'cartoon'],
      ['物語', 'ものがたり', 'story / tale', 'story', 'tale'],
      ['翻訳', 'ほんやく', 'translation', 'translate', 'translating'],
      ['出版', 'しゅっぱん', 'publication / publishing', 'publication', 'publishing', 'publish'],
      ['感動', 'かんどう', 'being moved / deep impression', 'being moved', 'moved', 'touched', 'impressed'],
    ], [
      ['この|小説|は|英語|に|翻訳されています。', 'この|しょうせつ|は|えいご|に|ほんやくされています。', 'This novel has been translated into English.', 'This novel is translated into English.'],
      ['村上春樹|は|世界中|で|読まれている|作家|です。', 'むらかみはるき|は|せかいじゅう|で|よまれている|さっか|です。', 'Haruki Murakami is a writer who is read all over the world.', 'Murakami Haruki is an author read around the world.', 'Haruki Murakami is read all over the world.'],
      ['電車|の|中|で|漫画|を|読む|人|が|多い|です。', 'でんしゃ|の|なか|で|まんが|を|よむ|ひと|が|おおい|です。', 'Many people read manga on the train.', 'A lot of people read comics on the train.'],
      ['この|物語|は|千年|前|に|書かれました。', 'この|ものがたり|は|せんねん|まえ|に|かかれました。', 'This story was written a thousand years ago.', 'This tale was written a thousand years ago.'],
      ['最後|の|場面|に|感動しました。', 'さいご|の|ばめん|に|かんどうしました。', 'I was moved by the last scene.', 'The final scene really moved me.', 'The last scene touched me.'],
      ['彼女|の|新しい|本|は|来月|出版されます。', 'かのじょ|の|あたらしい|ほん|は|らいげつ|しゅっぱんされます。', 'Her new book will be published next month.', 'Her new book comes out next month.'],
    ]),
    L('Music and art', [
      ['歌手', 'かしゅ', 'singer'],
      ['曲', 'きょく', 'piece of music / song / tune', 'song', 'tune', 'piece of music', 'track'],
      ['楽器', 'がっき', 'musical instrument', 'instrument'],
      ['弾く', 'ひく', 'to play (a string or keyboard instrument)', 'play'],
      ['絵', 'え', 'painting / picture / drawing', 'painting', 'picture', 'drawing'],
      ['美術館', 'びじゅつかん', 'art museum / art gallery', 'art museum', 'art gallery', 'gallery'],
      ['展覧会', 'てんらんかい', 'exhibition / show', 'exhibition', 'show'],
    ], [
      ['何|か|楽器|が|弾けます|か。', 'なに|か|がっき|が|ひけます|か。', 'Can you play any instruments?', 'Can you play an instrument?', 'Do you play a musical instrument?'],
      ['子供|の|頃|から|ピアノ|を|習っています。', 'こども|の|ころ|から|ピアノ|を|ならっています。', 'I have been learning the piano since I was a child.', 'I have had piano lessons since childhood.', 'I have learned the piano since I was little.'],
      ['この|曲|を|聞く|と、|元気|に|なります。', 'この|きょく|を|きく|と、|げんき|に|なります。', 'This song always cheers me up.', 'Listening to this song makes me feel better.', 'When I hear this song, I feel better.'],
      ['好き|な|歌手|の|コンサート|に|行きました。', 'すき|な|かしゅ|の|コンサート|に|いきました。', 'I went to a concert by my favourite singer.', "I went to my favourite singer's concert."],
      ['美術館|で|浮世絵|の|展覧会|を|やっています。', 'びじゅつかん|で|うきよえ|の|てんらんかい|を|やっています。', 'There is an ukiyo-e exhibition on at the art museum.', 'The art museum is holding an exhibition of ukiyo-e prints.', 'There is an exhibition of Japanese woodblock prints at the art museum.'],
      ['姉|は|絵|を|描く|の|が|上手|です。', 'あね|は|え|を|かく|の|が|じょうず|です。', 'My older sister is good at painting.', 'My sister is good at drawing.', 'My big sister paints well.'],
    ]),
  ], { title: '北斎の展覧会', lines: [
    ['さくら', '週末、|美術館|に|行った|よ。|北斎|の|展覧会。', 'しゅうまつ、|びじゅつかん|に|いった|よ。|ほくさい|の|てんらんかい。', 'I went to the art museum at the weekend. A Hokusai exhibition.'],
    ['トム', 'あの|波|の|絵|で|有名|な|人？', 'あの|なみ|の|え|で|ゆうめい|な|ひと？', 'The artist famous for that picture of the wave?'],
    ['さくら', 'そう。|江戸時代|に|描かれた|のに、|今|見ても|新しい|感じ|が|する|の。', 'そう。|えどじだい|に|えがかれた|のに、|いま|みても|あたらしい|かんじ|が|する|の。', 'Yes. They were painted in the Edo period, but they still feel fresh today.'],
    ['トム', 'いい|な。|僕|も|行きたい。|まだ|やってる？', 'いい|な。|ぼく|も|いきたい。|まだ|やってる？', 'Lucky you. I want to go too. Is it still on?'],
    ['さくら', '来週|まで|だ|よ。|すごく|混んでる|から、|朝|早く|行った|ほう|が|いい|よ。', 'らいしゅう|まで|だ|よ。|すごく|こんでる|から、|あさ|はやく|いった|ほう|が|いい|よ。', 'Until next week. It is really crowded, so you had better go early in the morning.'],
    ['トム', '分かった。|土曜日|に|行ってみる。', 'わかった。|どようび|に|いってみる。', 'Got it. I will try going on Saturday.'],
  ], q: [["Whose exhibition did Sakura see?", ['Hokusai', 'Murakami', 'Kurosawa']], ['When should Tom go?', ['Early in the morning', 'In the evening', 'At lunchtime']]] }),

  U('Community', 'Volunteering, your town and rules', `
    <h3>Deciding: ことにする and ことになる</h3>
    <p>A plain verb + <b>ことにしました</b> = I decided to (my own choice): <b>ボランティアに行くことにしました</b>. <b>ことになりました</b> = it has been decided (by others or by circumstances): <b>ヘルメットをかぶることになりました</b>.</p>
    <h3>Making or letting: the causative</h3>
    <p>u-verbs take the a-row + せる: <b>行く → 行かせる</b> (ikaseru); -eる / -iる verbs add させる: <b>食べさせる</b>; <b>する → させる</b>, <b>来る → 来させる</b>. The person made to act takes <b>に</b>: <b>息子に行かせます</b> = I will send my son (make him go).</p>
    <h3>Rules and signs</h3>
    <p>Signs use short kanji words: <b>駐車禁止</b> (chuusha kinshi, no parking), <b>撮影禁止</b> (no photography). In full sentences rules use <b>てはいけません</b> and <b>なければなりません</b>. In Japan the age of adulthood is 18, but you still have to be 20 to drink or smoke.</p>
    <h3>Local life</h3>
    <p>Many neighbourhoods have a residents’ association, <i>chounaikai</i>, which organises clean-ups, disaster drills and the local <b>祭り</b> (matsuri), the shrine festival.</p>`, [
    L('Volunteering', [
      ['ボランティア', 'ボランティア', 'volunteer / volunteering', 'volunteer', 'volunteering', 'voluntary work'],
      ['参加', 'さんか', 'participation / taking part', 'participation', 'taking part', 'take part', 'join'],
      ['地域', 'ちいき', 'local area / community / region', 'local area', 'community', 'region', 'area'],
      ['活動', 'かつどう', 'activity / activities', 'activity', 'activities'],
      ['募集', 'ぼしゅう', 'recruitment / call for applicants', 'recruitment', 'recruiting', 'call for applicants'],
      ['助ける', 'たすける', 'to help / to save / to rescue', 'help', 'save', 'rescue'],
      ['お年寄り', 'おとしより', 'elderly people / the elderly', 'elderly people', 'the elderly', 'old people'],
    ], [
      ['週末|に|ボランティア|活動|に|参加しています。', 'しゅうまつ|に|ボランティア|かつどう|に|さんかしています。', 'I take part in volunteer work at weekends.', 'I do volunteer activities on weekends.', 'I volunteer at the weekends.'],
      ['地域|の|お年寄り|に|お弁当|を|届けています。', 'ちいき|の|おとしより|に|おべんとう|を|とどけています。', 'We deliver lunch boxes to elderly people in the area.', 'I deliver packed meals to elderly people in the community.', 'We take bento lunches to old people in the neighbourhood.'],
      ['困っている|人|を|助けたい|と|思います。', 'こまっている|ひと|を|たすけたい|と|おもいます。', 'I want to help people in need.', 'I would like to help people who are struggling.', 'I want to help people in trouble.'],
      ['市|が|ボランティア|を|募集しています。', 'し|が|ボランティア|を|ぼしゅうしています。', 'The city is looking for volunteers.', 'The city council is recruiting volunteers.'],
      ['地震|の|後、|ボランティア|に|行く|こと|に|しました。', 'じしん|の|あと、|ボランティア|に|いく|こと|に|しました。', 'After the earthquake, I decided to go and volunteer.', 'After the earthquake I decided to go and help as a volunteer.'],
      ['外国|の|子供|たち|に|日本語|を|教えています。', 'がいこく|の|こども|たち|に|にほんご|を|おしえています。', 'I teach Japanese to children from abroad.', 'I am teaching Japanese to foreign children.', 'I teach Japanese to children from other countries.'],
    ]),
    L('Your town', [
      ['市役所', 'しやくしょ', 'city hall / town hall', 'city hall', 'town hall', 'city office'],
      ['住民', 'じゅうみん', 'residents / inhabitants', 'residents', 'resident', 'inhabitants', 'locals'],
      ['近所', 'きんじょ', 'neighbourhood / neighbours', 'neighbourhood', 'neighborhood', 'neighbours', 'neighbors'],
      ['祭り', 'まつり', 'festival', 'festivals'],
      ['商店街', 'しょうてんがい', 'shopping street / shopping arcade', 'shopping street', 'shopping arcade', 'high street'],
      ['人口', 'じんこう', 'population'],
      ['自慢', 'じまん', 'pride / boasting', 'pride', 'boast', 'boasting'],
    ], [
      ['引っ越したら、|市役所|で|住所|を|登録しなければなりません。', 'ひっこしたら、|しやくしょ|で|じゅうしょ|を|とうろくしなければなりません。', 'When you move, you have to register your address at the city hall.', 'After moving, you must register your address at the city office.'],
      ['この|町|の|人口|は|年々|減っています。', 'この|まち|の|じんこう|は|ねんねん|へっています。', 'The population of this town is falling every year.', "This town's population is shrinking year by year.", 'This town is losing people every year.'],
      ['夏|に|は|近所|の|神社|で|祭り|が|あります。', 'なつ|に|は|きんじょ|の|じんじゃ|で|まつり|が|あります。', 'In summer there is a festival at the local shrine.', 'There is a festival at the shrine in our neighbourhood in summer.'],
      ['駅前|の|商店街|は|いつも|にぎやか|です。', 'えきまえ|の|しょうてんがい|は|いつも|にぎやか|です。', 'The shopping street in front of the station is always lively.', 'The shopping arcade by the station is always busy.'],
      ['住民|の|意見|を|聞く|会|が|開かれました。', 'じゅうみん|の|いけん|を|きく|かい|が|ひらかれました。', "A meeting was held to hear residents' views.", "A meeting was held to listen to the residents' opinions."],
      ['この|町|の|自慢|は|おいしい|水|です。', 'この|まち|の|じまん|は|おいしい|みず|です。', 'What this town is proudest of is its delicious water.', 'This town is proud of its good water.', 'The pride of this town is its delicious water.'],
    ]),
    L('Rules and laws', [
      ['規則', 'きそく', 'rule / regulation', 'rule', 'rules', 'regulation'],
      ['法律', 'ほうりつ', 'law', 'the law'],
      ['禁止', 'きんし', 'prohibition / ban / not allowed', 'prohibition', 'ban', 'prohibited', 'not allowed'],
      ['違反', 'いはん', 'violation / breach / offence', 'violation', 'breach', 'offence', 'offense'],
      ['罰金', 'ばっきん', 'fine (penalty)', 'fine', 'penalty'],
      ['警察', 'けいさつ', 'police', 'the police'],
      ['許可', 'きょか', 'permission / permit', 'permission', 'permit', 'licence'],
    ], [
      ['ここ|は|駐車|禁止|です。', 'ここ|は|ちゅうしゃ|きんし|です。', 'Parking is prohibited here.', 'No parking here.', 'You cannot park here.'],
      ['日本|で|は|二十歳|に|ならない|と|お酒|を|飲んで|は|いけません。', 'にほん|で|は|はたち|に|ならない|と|おさけ|を|のんで|は|いけません。', 'In Japan you cannot drink alcohol until you are twenty.', 'In Japan you must be twenty to drink alcohol.'],
      ['規則|を|守らない|と、|罰金|を|払わなければなりません。', 'きそく|を|まもらない|と、|ばっきん|を|はらわなければなりません。', 'If you do not follow the rules, you have to pay a fine.', 'If you break the rules, you must pay a fine.'],
      ['スピード|違反|で|警察|に|止められました。', 'スピード|いはん|で|けいさつ|に|とめられました。', 'I was stopped by the police for speeding.', 'The police pulled me over for speeding.', 'I got stopped by the police for speeding.'],
      ['ここ|で|写真|を|撮る|に|は|許可|が|必要|です。', 'ここ|で|しゃしん|を|とる|に|は|きょか|が|ひつよう|です。', 'You need permission to take photos here.', 'Permission is needed to take photographs here.'],
      ['法律|が|変わって、|自転車|に|乗る|時|も|ヘルメット|を|かぶる|こと|に|なりました。', 'ほうりつ|が|かわって、|じてんしゃ|に|のる|とき|も|ヘルメット|を|かぶる|こと|に|なりました。', 'The law has changed, so cyclists are now expected to wear helmets too.', 'Since the law changed, people are supposed to wear a helmet on a bicycle as well.'],
    ]),
  ], { title: '町内の掃除', lines: [
    ['田中', '佐藤さん、|来月|の|町内|の|掃除、|参加できます|か。', 'さとうさん、|らいげつ|の|ちょうない|の|そうじ、|さんかできます|か。', 'Mr Sato, can you take part in the neighbourhood clean-up next month?'],
    ['佐藤', 'すみません、|その|日|は|仕事|が|ある|んです。', 'すみません、|その|ひ|は|しごと|が|ある|んです。', 'I am sorry, I have work that day.'],
    ['田中', 'そうです|か。|今年|は|参加者|が|少なくて|困っている|んです。', 'そうです|か。|ことし|は|さんかしゃ|が|すくなくて|こまっている|んです。', 'I see. We are struggling because so few people are taking part this year.'],
    ['佐藤', 'じゃあ、|息子|に|行かせます|よ。|高校生|です|から。', 'じゃあ、|むすこ|に|いかせます|よ。|こうこうせい|です|から。', 'Then I will send my son. He is in high school.'],
    ['田中', '助かります！|朝|八時|に|公園|に|集合|です。', 'たすかります！|あさ|はちじ|に|こうえん|に|しゅうごう|です。', 'That is a great help! We meet at the park at eight in the morning.'],
    ['佐藤', '分かりました。|ごみ袋|は|持って行った|ほう|が|いい|です|か。', 'わかりました。|ごみぶくろ|は|もっていった|ほう|が|いい|です|か。', 'All right. Should he bring rubbish bags?'],
  ], q: [["Why can't Mr Sato take part?", ['He has work', 'He is ill', 'He is moving']], ['Who will go instead?', ['His son', 'His wife', 'Nobody']]] }),

  U('Money', 'Saving, prices and lending', `
    <h3>The more …, the more: ば…ほど</h3>
    <p>Say the verb twice, first in the ば form: <b>収入が増えれば増えるほど、税金も高くなります</b> (fuereba fueru hodo) = the more your income goes up, the more tax you pay.</p>
    <h3>Trying to: ようにする</h3>
    <p><b>無駄な買い物をしないようにしています</b> = I try not to buy things I do not need.</p>
    <h3>Only: しか…ない</h3>
    <p><b>しか</b> (shika) always comes with a negative verb: <b>現金しか使えません</b> = you can only use cash (literally: you cannot use anything but cash).</p>
    <h3>Money customs</h3>
    <p>Many companies pay a bonus, <b>ボーナス</b>, in summer and winter. Friends often split the bill, <b>割り勘</b> (warikan), but an older colleague, a <b>先輩</b> (senpai), may treat a younger one: <b>おごってくれました</b>. Prices are shown with the 10% consumption tax, <b>消費税</b> (shouhizei), included or marked 税込 (zeikomi).</p>`, [
    L('Saving', [
      ['貯金', 'ちょきん', 'savings / saving money', 'savings', 'saving money', 'save'],
      ['節約', 'せつやく', 'economising / cutting costs', 'economising', 'economizing', 'saving', 'cutting back'],
      ['無駄', 'むだ', 'waste / wasteful / pointless', 'waste', 'wasteful', 'pointless', 'useless'],
      ['貯める', 'ためる', 'to save up / to store', 'save up', 'save', 'store', 'accumulate'],
      ['生活費', 'せいかつひ', 'living costs / cost of living', 'living costs', 'cost of living', 'living expenses'],
      ['予算', 'よさん', 'budget'],
      ['家計簿', 'かけいぼ', 'household account book', 'household accounts', 'household budget book', 'account book'],
    ], [
      ['毎月|三万円|ずつ|貯金しています。', 'まいつき|さんまんえん|ずつ|ちょきんしています。', 'I save thirty thousand yen every month.', 'I put away thirty thousand yen a month.'],
      ['車|を|買う|ために|お金|を|貯めています。', 'くるま|を|かう|ために|おかね|を|ためています。', 'I am saving up to buy a car.', 'I am saving money to buy a car.'],
      ['電気代|を|節約する|ために、|エアコン|を|あまり|使いません。', 'でんきだい|を|せつやくする|ために、|エアコン|を|あまり|つかいません。', 'To save on electricity, I do not use the air conditioner much.', 'I rarely use the air conditioning, to cut my electricity bill.'],
      ['無駄|な|買い物|を|しない|ように|しています。', 'むだ|な|かいもの|を|しない|ように|しています。', 'I try not to buy things I do not need.', 'I try not to waste money on shopping.', 'I try to avoid unnecessary shopping.'],
      ['東京|は|生活費|が|高い|です。', 'とうきょう|は|せいかつひ|が|たかい|です。', 'The cost of living in Tokyo is high.', 'Living costs are high in Tokyo.', 'Tokyo is expensive to live in.'],
      ['家計簿|を|つければ、|お金|の|流れ|が|分かります。', 'かけいぼ|を|つければ、|おかね|の|ながれ|が|わかります。', 'If you keep household accounts, you can see where your money goes.', 'Keeping an account book shows you where your money goes.'],
    ]),
    L('Prices and income', [
      ['収入', 'しゅうにゅう', 'income', 'earnings'],
      ['税金', 'ぜいきん', 'tax / taxes', 'tax', 'taxes'],
      ['物価', 'ぶっか', 'prices (cost of living)', 'prices', 'consumer prices'],
      ['上がる', 'あがる', 'to go up / to rise', 'go up', 'rise', 'increase'],
      ['下がる', 'さがる', 'to go down / to fall', 'go down', 'fall', 'drop'],
      ['ボーナス', 'ボーナス', 'bonus'],
      ['消費税', 'しょうひぜい', 'consumption tax / sales tax', 'consumption tax', 'sales tax', 'VAT'],
    ], [
      ['物価|は|上がっている|のに、|給料|は|上がりません。', 'ぶっか|は|あがっている|のに、|きゅうりょう|は|あがりません。', 'Prices are rising, but wages are not.', 'Even though prices are going up, my salary is not.'],
      ['収入|が|増えれば|増える|ほど、|税金|も|高く|なります。', 'しゅうにゅう|が|ふえれば|ふえる|ほど、|ぜいきん|も|たかく|なります。', 'The more your income goes up, the more tax you pay.', 'The higher your income, the higher your taxes.'],
      ['この|値段|は|消費税|込み|です|か。', 'この|ねだん|は|しょうひぜい|こみ|です|か。', 'Does this price include consumption tax?', 'Is tax included in this price?', 'Does this price include sales tax?'],
      ['夏|の|ボーナス|で|新しい|パソコン|を|買う|つもり|です。', 'なつ|の|ボーナス|で|あたらしい|パソコン|を|かう|つもり|です。', 'I am going to buy a new computer with my summer bonus.', 'I plan to buy a new PC with my summer bonus.'],
      ['ガソリン|の|値段|が|少し|下がりました。', 'ガソリン|の|ねだん|が|すこし|さがりました。', 'The price of petrol has gone down a little.', 'Gas prices have fallen slightly.', 'Petrol prices went down a bit.'],
      ['日本|で|は|ボーナス|が|年|に|二回|出る|会社|が|多い|です。', 'にほん|で|は|ボーナス|が|ねん|に|にかい|でる|かいしゃ|が|おおい|です。', 'In Japan many companies pay a bonus twice a year.', 'Many Japanese companies pay bonuses twice a year.'],
    ]),
    L('Lending and paying', [
      ['貸す', 'かす', 'to lend', 'lend', 'rent out', 'loan'],
      ['返す', 'かえす', 'to give back / to pay back', 'give back', 'pay back', 'return'],
      ['借金', 'しゃっきん', 'debt / borrowed money', 'debt', 'debts', 'borrowed money'],
      ['ローン', 'ローン', 'loan / mortgage', 'loan', 'mortgage'],
      ['現金', 'げんきん', 'cash'],
      ['割り勘', 'わりかん', 'splitting the bill', 'splitting the bill', 'split the bill', 'going Dutch'],
      ['おごる', 'おごる', 'to treat (someone to a meal)', 'treat', 'pay for someone', 'buy someone a meal'],
    ], [
      ['千円|貸してくれない？', 'せんえん|かしてくれない？', 'Can you lend me a thousand yen?', 'Could you lend me a thousand yen?', 'Will you lend me one thousand yen?'],
      ['借りた|お金|は|来週|返す|ね。', 'かりた|おかね|は|らいしゅう|かえす|ね。', 'I will pay you back next week.', 'I will give you the money back next week.', 'I will return the money next week.'],
      ['今日|は|割り勘|に|しよう。', 'きょう|は|わりかん|に|しよう。', 'Let us split the bill today.', 'Let us go Dutch today.', 'Let us split it today.'],
      ['先輩|が|晩ご飯|を|おごってくれました。', 'せんぱい|が|ばんごはん|を|おごってくれました。', 'My senior treated me to dinner.', 'An older colleague bought me dinner.', 'My senpai treated me to dinner.'],
      ['家|を|買う|ため|に|三十五年|の|ローン|を|組みました。', 'いえ|を|かう|ため|に|さんじゅうごねん|の|ローン|を|くみました。', 'I took out a thirty-five-year loan to buy a house.', 'I took out a thirty-five-year mortgage to buy a house.'],
      ['この|店|は|現金|しか|使えません。', 'この|みせ|は|げんきん|しか|つかえません。', 'This shop only takes cash.', 'You can only pay cash in this shop.', 'This shop is cash only.'],
    ]),
  ], { title: 'また貸して？', lines: [
    ['ケン', 'ゆき、|悪い|けど、|一万円|貸してくれない？', 'ゆき、|わるい|けど、|いちまんえん|かしてくれない？', 'Yuki, sorry, but could you lend me ten thousand yen?'],
    ['ゆき', 'また？|先月|の|五千円|も|まだ|返してもらってない|よ。', 'また？|せんげつ|の|ごせんえん|も|まだ|かえしてもらってない|よ。', 'Again? You still have not paid back the five thousand yen from last month.'],
    ['ケン', 'ごめん。|給料日|まで|お金|が|ない|んだ。', 'ごめん。|きゅうりょうび|まで|おかね|が|ない|んだ。', 'Sorry. I have no money until payday.'],
    ['ゆき', '毎月|そう|言ってる|じゃない。|予算|を|決めて、|節約した|ほう|が|いい|よ。', 'まいつき|そう|いってる|じゃない。|よさん|を|きめて、|せつやくした|ほう|が|いい|よ。', 'You say that every month. You should set a budget and cut back.'],
    ['ケン', '分かってる|けど…|借金|が|増える|ばかり|だ。', 'わかってる|けど…|しゃっきん|が|ふえる|ばかり|だ。', 'I know, but… my debts just keep growing.'],
    ['ゆき', 'じゃあ、|今回|は|貸す|けど、|給料日|に|全部|返して|ね。', 'じゃあ、|こんかい|は|かす|けど、|きゅうりょうび|に|ぜんぶ|かえして|ね。', 'OK, I will lend it to you this time, but pay it all back on payday.'],
  ], q: [['How much did Ken borrow last month?', ['5,000 yen', '10,000 yen', '1,000 yen']], ['What does Yuki advise?', ['Set a budget and cut back', 'Get a second job', 'Borrow from a bank']]] }),

  U('Dreams', 'Wishes, hopes and what you would do', `
    <h3>If: たら</h3>
    <p>The plain past + <b>ら</b> is the most common “if” or “when”: <b>当たったら</b> (atattara) = if I won, <b>あったら</b> = if there were. <b>もし</b> (moshi) at the start makes it clearly hypothetical: <b>もし宝くじが当たったら、何をしますか</b> = what would you do if you won the lottery? Japanese has no separate “would”: the main verb stays in the present.</p>
    <h3>Wishes: たらいいな and といいですね</h3>
    <p><b>できたらいいな</b> (dekitara ii na) = it would be nice if I could. To wish someone else well: <b>夢が叶うといいですね</b> = I hope your dream comes true.</p>
    <h3>Maybe and probably</h3>
    <p><b>かもしれません</b> (kamo shiremasen) = maybe, might; <b>でしょう</b> (deshou) and plain <b>だろう</b> (darou) = probably, I suppose. <b>きっと</b> (kitto) = surely. All follow a plain form.</p>
    <h3>If I were you</h3>
    <p><b>私があなたなら</b> = if I were you. Japanese avoids <b>あなた</b> (you) when speaking to someone; it is fine in a fixed phrase like this, but normally you use the person’s name.</p>`, [
    L('Wishes', [
      ['夢', 'ゆめ', 'dream'],
      ['願い', 'ねがい', 'wish / request', 'wish', 'request', 'hope'],
      ['叶う', 'かなう', 'to come true', 'come true', 'be realised'],
      ['いつか', 'いつか', 'someday / one day', 'someday', 'one day', 'sometime'],
      ['世界一周', 'せかいいっしゅう', 'trip around the world', 'trip around the world', 'round-the-world trip', 'around the world'],
      ['憧れる', 'あこがれる', 'to long for / to look up to', 'long for', 'look up to', 'admire', 'dream of'],
      ['実現', 'じつげん', 'realisation / making real', 'realisation', 'realization', 'come true', 'achieve'],
    ], [
      ['私|の|夢|は|自分|の|店|を|持つ|こと|です。', 'わたし|の|ゆめ|は|じぶん|の|みせ|を|もつ|こと|です。', 'My dream is to have my own shop.', 'My dream is to own my own shop.', 'My dream is to open my own shop.'],
      ['いつか|世界一周|が|できたら|いい|な。', 'いつか|せかいいっしゅう|が|できたら|いい|な。', 'It would be nice to travel around the world one day.', 'I hope I can go around the world someday.', 'I wish I could travel round the world one day.'],
      ['夢|が|叶う|と|いい|です|ね。', 'ゆめ|が|かなう|と|いい|です|ね。', 'I hope your dream comes true.', 'I hope your dreams come true.'],
      ['子供|の|頃、|宇宙飛行士|に|憧れていました。', 'こども|の|ころ、|うちゅうひこうし|に|あこがれていました。', 'When I was a child, I dreamed of being an astronaut.', 'As a child I looked up to astronauts.', 'As a child I wanted to be an astronaut.'],
      ['願い|が|一つ|だけ|叶う|なら、|何|を|願います|か。', 'ねがい|が|ひとつ|だけ|かなう|なら、|なに|を|ねがいます|か。', 'If just one wish could come true, what would you wish for?', 'If you could have only one wish, what would it be?'],
      ['計画|を|実現する|ため|に|お金|を|貯めています。', 'けいかく|を|じつげんする|ため|に|おかね|を|ためています。', 'I am saving money to make my plan a reality.', 'I am saving up to make my plan come true.'],
    ]),
    L('What would you do?', [
      ['宝くじ', 'たからくじ', 'lottery / lottery ticket', 'lottery', 'lottery ticket'],
      ['当たる', 'あたる', 'to win (a prize) / to hit', 'win', 'hit', 'be right'],
      ['もし', 'もし', 'if (supposing)', 'if', 'supposing'],
      ['自由', 'じゆう', 'freedom / free', 'freedom', 'free', 'liberty'],
      ['辞める', 'やめる', 'to quit / to resign', 'quit', 'resign', 'leave'],
      ['寄付', 'きふ', 'donation', 'donate', 'contribution'],
      ['迷う', 'まよう', 'to hesitate / to be unsure / to get lost', 'hesitate', 'be unsure', 'get lost'],
    ], [
      ['もし|宝くじ|が|当たったら、|何|を|します|か。', 'もし|たからくじ|が|あたったら、|なに|を|します|か。', 'What would you do if you won the lottery?', 'If you won the lottery, what would you do?'],
      ['すぐ|に|仕事|を|辞める|と|思います。', 'すぐ|に|しごと|を|やめる|と|おもいます。', 'I think I would quit my job right away.', 'I would probably quit my job straight away.'],
      ['半分|は|寄付する|かもしれません。', 'はんぶん|は|きふする|かもしれません。', 'I might give half to charity.', 'I might donate half of it.', 'Maybe I would donate half.'],
      ['時間|が|あれば、|もっと|旅行したい|です。', 'じかん|が|あれば、|もっと|りょこうしたい|です。', 'If I had time, I would like to travel more.', 'If I had more time, I would travel more.'],
      ['自由|な|時間|が|あったら、|小説|を|書いてみたい。', 'じゆう|な|じかん|が|あったら、|しょうせつ|を|かいてみたい。', 'If I had free time, I would like to try writing a novel.', 'With some free time, I would like to try writing a novel.'],
      ['私|が|あなた|なら、|迷わず|行きます|よ。', 'わたし|が|あなた|なら、|まよわず|いきます|よ。', 'If I were you, I would go without hesitating.', 'If I were you, I would not hesitate to go.', 'In your place, I would go without a second thought.'],
    ]),
    L('The future', [
      ['将来', 'しょうらい', 'the future (your own) / in future', 'future', 'in the future', 'one day'],
      ['未来', 'みらい', 'the future (in general)', 'the future', 'future'],
      ['目標', 'もくひょう', 'goal / target / aim', 'goal', 'target', 'aim', 'objective'],
      ['きっと', 'きっと', 'surely / certainly / I am sure', 'surely', 'certainly', 'definitely'],
      ['予想', 'よそう', 'expectation / prediction / forecast', 'expectation', 'prediction', 'forecast', 'expect'],
      ['技術', 'ぎじゅつ', 'technology / technique / skill', 'technology', 'technique', 'skill'],
      ['進む', 'すすむ', 'to advance / to progress / to go forward', 'advance', 'progress', 'go forward', 'move forward'],
    ], [
      ['将来|は|医者|に|なりたい|です。', 'しょうらい|は|いしゃ|に|なりたい|です。', 'I want to be a doctor in the future.', 'In the future, I would like to become a doctor.', 'I want to become a doctor when I grow up.'],
      ['今年|の|目標|は|日本語|能力|試験|に|合格する|こと|です。', 'ことし|の|もくひょう|は|にほんご|のうりょく|しけん|に|ごうかくする|こと|です。', 'My goal this year is to pass the Japanese Language Proficiency Test.', 'This year my goal is to pass the JLPT.'],
      ['十年後|の|自分|は|何|を|している|だろう。', 'じゅうねんご|の|じぶん|は|なに|を|している|だろう。', 'I wonder what I will be doing in ten years.', 'What will I be doing ten years from now?'],
      ['技術|が|進んで、|未来|の|生活|は|もっと|便利|に|なる|でしょう。', 'ぎじゅつ|が|すすんで、|みらい|の|せいかつ|は|もっと|べんり|に|なる|でしょう。', 'As technology advances, life in the future will probably be even more convenient.', 'Technology will progress, and life in the future will probably be more convenient.'],
      ['きっと|うまく|いく|よ。', 'きっと|うまく|いく|よ。', 'I am sure it will go well.', 'I am sure it will work out.', 'It will be fine, I am sure.'],
      ['予想|より|ずっと|早く|夢|が|叶いました。', 'よそう|より|ずっと|はやく|ゆめ|が|かないました。', 'My dream came true much sooner than I expected.', 'My dream came true far earlier than expected.'],
    ]),
  ], { title: '海の近くのカフェ', lines: [
    ['トム', 'ゆき|は|将来|何|を|したい|の？', 'ゆき|は|しょうらい|なに|を|したい|の？', 'Yuki, what do you want to do in the future?'],
    ['ゆき', 'いつか|海|の|近く|で|小さな|カフェ|を|開きたい|な。', 'いつか|うみ|の|ちかく|で|ちいさな|カフェ|を|ひらきたい|な。', 'One day I would like to open a little café by the sea.'],
    ['トム', 'いい|ね！|ゆき|の|ケーキ|は|最高|だ|から、|きっと|人気|が|出る|よ。', 'いい|ね！|ゆき|の|ケーキ|は|さいこう|だ|から、|きっと|にんき|が|でる|よ。', 'Nice! Your cakes are amazing, so I am sure it will be popular.'],
    ['ゆき', 'ありがとう。|トム|は？|もし|お金|と|時間|が|あったら？', 'ありがとう。|トム|は？|もし|おかね|と|じかん|が|あったら？', 'Thanks. What about you, Tom? If you had the money and the time?'],
    ['トム', '世界一周|して、|旅行|の|本|を|書く|かな。', 'せかいいっしゅう|して、|りょこう|の|ほん|を|かく|かな。', 'I would go round the world and write a travel book, I suppose.'],
    ['ゆき', 'じゃあ、|その|本|を|私|の|カフェ|に|置こう！', 'じゃあ、|その|ほん|を|わたし|の|カフェ|に|おこう！', 'Then let us put that book in my café!'],
  ], q: [["What is Yuki's dream?", ['To open a café by the sea', 'To travel round the world', 'To write a book']], ['What would Tom do with money and time?', ['Travel round the world and write a book', 'Open a café', 'Buy a house']]] }),

  U('Telling stories', 'Accidents, surprises and what people said', `
    <h3>The suffering passive</h3>
    <p>Japanese uses the passive when something happens <i>to</i> you, often unpleasantly: <b>車にひかれる</b> (kuruma ni hikareru) = to be run over by a car, <b>名前を呼ばれて</b> = my name was called. The one who acts takes <b>に</b>.</p>
    <h3>Nearly: ところでした</h3>
    <p>A dictionary form + <b>ところでした</b> = I nearly …: <b>もう少しで車にひかれるところでした</b> = I was nearly hit by a car.</p>
    <h3>Reporting what people said</h3>
    <p>A plain form + <b>と言っていました</b> (to itte imashita) = he/she said that …. Requests are reported with <b>ように言われました</b>: <b>早く返事をするように言われました</b> = I was told to reply quickly. Hearsay: <b>らしい</b> (rashii) = apparently, and in casual speech <b>…んだって</b> (n datte) = they say that.</p>
    <h3>Surprise</h3>
    <p><b>まさか！</b> (masaka) = no way! <b>…なんて</b> (nante) after a plain form expresses disbelief: <b>彼が結婚するなんて！</b> = him, getting married!</p>`, [
    L('Accidents', [
      ['事故', 'じこ', 'accident / crash', 'accident', 'crash'],
      ['転ぶ', 'ころぶ', 'to fall over / to trip', 'fall over', 'trip', 'fall down'],
      ['ぶつかる', 'ぶつかる', 'to bump into / to crash into', 'bump into', 'crash into', 'collide', 'hit'],
      ['救急車', 'きゅうきゅうしゃ', 'ambulance'],
      ['骨', 'ほね', 'bone', 'bones'],
      ['折る', 'おる', 'to break (a bone) / to fold', 'break', 'fold', 'snap'],
      ['怪我', 'けが', 'injury / wound', 'injury', 'wound', 'get hurt'],
    ], [
      ['駅|の|階段|で|転んでしまいました。', 'えき|の|かいだん|で|ころんでしまいました。', 'I fell over on the stairs at the station.', 'I tripped on the station stairs.', 'I fell on the stairs at the station.'],
      ['自転車|と|車|が|ぶつかる|事故|が|ありました。', 'じてんしゃ|と|くるま|が|ぶつかる|じこ|が|ありました。', 'There was an accident where a bicycle and a car collided.', 'There was a crash between a bike and a car.', 'A bicycle and a car crashed into each other.'],
      ['すぐ|に|救急車|を|呼んでください！', 'すぐ|に|きゅうきゅうしゃ|を|よんでください！', 'Call an ambulance right now!', 'Please call an ambulance immediately!', 'Call an ambulance straight away, please!'],
      ['スキー|で|足|の|骨|を|折りました。', 'スキー|で|あし|の|ほね|を|おりました。', 'I broke my leg skiing.', 'I broke a bone in my leg skiing.', 'I broke my leg while skiing.'],
      ['大きな|怪我|が|なくて|よかった|です。', 'おおきな|けが|が|なくて|よかった|です。', 'I am glad nobody was badly hurt.', 'Thank goodness there were no serious injuries.', 'It is good that the injury was not serious.'],
      ['もう少し|で|車|に|ひかれる|ところ|でした。', 'もうすこし|で|くるま|に|ひかれる|ところ|でした。', 'I was nearly hit by a car.', 'I almost got run over by a car.', 'I was almost run over by a car.'],
    ]),
    L('Surprises', [
      ['驚く', 'おどろく', 'to be surprised', 'be surprised', 'be amazed', 'be startled'],
      ['びっくり', 'びっくり', 'shock / startled (casual)', 'shock', 'startled', 'surprised'],
      ['偶然', 'ぐうぜん', 'by chance / coincidence', 'by chance', 'coincidence', 'by accident'],
      ['突然', 'とつぜん', 'suddenly / all of a sudden', 'suddenly', 'all of a sudden'],
      ['信じる', 'しんじる', 'to believe / to trust', 'believe', 'trust'],
      ['まさか', 'まさか', 'no way / surely not', 'no way', 'surely not', 'never'],
      ['秘密', 'ひみつ', 'secret', 'secrets'],
    ], [
      ['駅|で|偶然|昔|の|友達|に|会いました。', 'えき|で|ぐうぜん|むかし|の|ともだち|に|あいました。', 'I ran into an old friend at the station by chance.', 'I happened to meet an old friend at the station.', 'I bumped into an old friend at the station.'],
      ['突然|名前|を|呼ばれて、|びっくりしました。', 'とつぜん|なまえ|を|よばれて、|びっくりしました。', 'I was startled when someone suddenly called my name.', 'Somebody suddenly called my name and it gave me a shock.'],
      ['その|ニュース|を|聞いて、|とても|驚きました。', 'その|ニュース|を|きいて、|とても|おどろきました。', 'I was very surprised to hear the news.', 'I was really surprised when I heard that news.'],
      ['まさか|彼|が|結婚する|なんて！', 'まさか|かれ|が|けっこんする|なんて！', 'No way, he is getting married!', 'I cannot believe he is getting married!'],
      ['信じられない|かもしれない|けど、|本当|の|話|です。', 'しんじられない|かもしれない|けど、|ほんとう|の|はなし|です。', 'You might not believe it, but it is a true story.', 'It may be hard to believe, but it really happened.'],
      ['これ|は|二人|だけ|の|秘密|だ|よ。', 'これ|は|ふたり|だけ|の|ひみつ|だ|よ。', 'This is a secret between the two of us.', 'This is just between us.', 'This is our secret.'],
    ]),
    L('What people said', [
      ['言う', 'いう', 'to say / to tell', 'say', 'tell'],
      ['伝える', 'つたえる', 'to pass on / to tell / to convey', 'pass on', 'tell', 'convey', 'let someone know'],
      ['噂', 'うわさ', 'rumour / gossip', 'rumour', 'rumor', 'gossip'],
      ['返事', 'へんじ', 'reply / answer', 'reply', 'answer', 'response'],
      ['文句', 'もんく', 'complaint / grumbling', 'grumbling', 'grumble', 'moan'],
      ['確か', 'たしか', 'if I remember rightly / certain', 'if I remember rightly', 'I think', 'certain', 'sure'],
      ['冗談', 'じょうだん', 'joke', 'jokes', 'kidding'],
    ], [
      ['田中さん|は|明日|来られない|と|言っていました。', 'たなかさん|は|あした|こられない|と|いっていました。', 'Mr Tanaka said he cannot come tomorrow.', 'Ms Tanaka said she cannot come tomorrow.', 'Mr Tanaka said that he would not be able to come tomorrow.', 'Ms Tanaka said that she would not be able to come tomorrow.'],
      ['山田さん|に|よろしく|伝えてください。', 'やまださん|に|よろしく|つたえてください。', 'Please give my regards to Mr Yamada.', 'Please give my regards to Ms Yamada.', 'Say hello to Mr Yamada for me.', 'Say hello to Ms Yamada for me.'],
      ['二人|が|付き合っている|と|いう|噂|が|あります。', 'ふたり|が|つきあっている|と|いう|うわさ|が|あります。', 'There is a rumour that the two of them are going out.', 'Rumour has it that they are dating.', 'People say they are seeing each other.'],
      ['部長|に|早く|返事|を|する|ように|言われました。', 'ぶちょう|に|はやく|へんじ|を|する|ように|いわれました。', 'My manager told me to reply quickly.', 'My boss told me to give an answer soon.', 'I was told by the department head to answer quickly.'],
      ['彼女|は|いつも|仕事|の|文句|ばかり|言っています。', 'かのじょ|は|いつも|しごと|の|もんく|ばかり|いっています。', 'She is always complaining about work.', 'All she does is grumble about her job.'],
      ['確か、|会議|は|三時|から|だった|と|思います。', 'たしか、|かいぎ|は|さんじ|から|だった|と|おもいます。', 'If I remember rightly, the meeting starts at three.', 'I think the meeting was from three, if I remember correctly.'],
    ]),
  ], { title: '課長の噂', lines: [
    ['さくら', 'ねえ、|聞いた？|課長|が|会社|を|辞める|らしい|よ。', 'ねえ、|きいた？|かちょう|が|かいしゃ|を|やめる|らしい|よ。', 'Hey, did you hear? Apparently our section manager is leaving the company.'],
    ['ケン', 'まさか！|冗談|でしょう？', 'まさか！|じょうだん|でしょう？', 'No way! You are joking, right?'],
    ['さくら', '本当|だ|よ。|鈴木さん|が|そう|言ってた。|北海道|で|農業|を|始める|んだって。', 'ほんとう|だ|よ。|すずきさん|が|そう|いってた。|ほっかいどう|で|のうぎょう|を|はじめる|んだって。', 'It is true. Ms Suzuki told me. Apparently he is going to start farming in Hokkaido.'],
    ['ケン', 'びっくりした。|でも、|ただ|の|噂|かもしれない|よ。', 'びっくりした。|でも、|ただ|の|うわさ|かもしれない|よ。', 'What a surprise. But it might just be a rumour.'],
    ['さくら', '私|も|最初|は|信じられなかった|けど、|課長|本人|に|確かめた|の。', 'わたし|も|さいしょ|は|しんじられなかった|けど、|かちょう|ほんにん|に|たしかめた|の。', 'I could not believe it at first either, but I checked with him in person.'],
    ['ケン', 'そう|なんだ。|じゃあ、|みんな|に|も|伝えない|と|ね。', 'そう|なんだ。|じゃあ、|みんな|に|も|つたえない|と|ね。', 'Really? Then we had better tell everyone.'],
  ], q: [['What is the section manager going to do?', ['Start farming in Hokkaido', 'Get married', 'Move to Tokyo']], ['How did Sakura confirm the news?', ['She asked him in person', 'She read it online', 'Ms Suzuki showed her an email']]] }),

  U('Advice', 'Giving advice, dealing with stress and recommendations', `
    <h3>Giving advice</h3>
    <p>From soft to strong: <b>…たらどう？</b> (tara dou, why not …?), <b>…たほうがいい</b> (you had better), <b>…べきだ</b> (beki da, you ought to). <b>べき</b> follows the dictionary form and sounds firm, so it is used carefully: <b>正直に話すべきだと思う</b> = I think you should be honest.</p>
    <h3>You don’t have to: なくてもいい</h3>
    <p>The ない form becomes <b>なくてもいい</b>: <b>我慢しなくてもいい</b> (gaman shinakute mo ii) = you do not have to put up with it.</p>
    <h3>Thanks to: おかげで</h3>
    <p><b>…のおかげで</b> (no okage de) = thanks to: <b>先輩のアドバイスのおかげで</b>. For a bad cause use <b>…のせいで</b> (no sei de) = because of.</p>
    <h3>Stress and 我慢</h3>
    <p><b>我慢</b> (gaman), patient endurance, is valued in Japan, but people also say <b>無理しないで</b> (muri shinaide) = do not overdo it. A break at a hot spring is a classic way to relax.</p>`, [
    L('Giving advice', [
      ['アドバイス', 'アドバイス', 'advice', 'tip'],
      ['相談', 'そうだん', 'consultation / asking for advice', 'consultation', 'asking for advice', 'talk over', 'consult'],
      ['べき', 'べき', 'should / ought to', 'should', 'ought to'],
      ['無理', 'むり', 'impossible / too much / overdoing it', 'impossible', 'too much', 'overdoing it', 'unreasonable'],
      ['我慢', 'がまん', 'putting up with / patience', 'putting up with', 'patience', 'endurance', 'put up with'],
      ['正直', 'しょうじき', 'honest / honestly', 'honest', 'honestly', 'frank'],
      ['方法', 'ほうほう', 'method / way', 'method', 'way', 'means'],
    ], [
      ['ちょっと|相談したい|こと|が|ある|んです|が。', 'ちょっと|そうだんしたい|こと|が|ある|んです|が。', 'There is something I would like to ask your advice about.', 'I would like your advice on something.', 'Could I ask your advice about something?'],
      ['無理|を|しない|ほう|が|いい|よ。', 'むり|を|しない|ほう|が|いい|よ。', 'You should not push yourself too hard.', 'Do not overdo it.', 'You had better not overdo it.'],
      ['嫌|なら、|我慢しなくても|いい|んじゃない？', 'いや|なら、|がまんしなくても|いい|んじゃない？', 'If you do not like it, you do not have to put up with it, do you?', 'If you hate it, you do not need to put up with it.'],
      ['上司|に|正直|に|話す|べき|だ|と|思う。', 'じょうし|に|しょうじき|に|はなす|べき|だ|と|おもう。', 'I think you should talk honestly with your boss.', 'I think you ought to be honest with your boss.'],
      ['他|に|いい|方法|が|ある|か|どうか|考えてみよう。', 'ほか|に|いい|ほうほう|が|ある|か|どうか|かんがえてみよう。', 'Let us think about whether there is a better way.', 'Let us see if there is another good way to do it.'],
      ['先輩|の|アドバイス|の|おかげ|で|うまく|いきました。', 'せんぱい|の|アドバイス|の|おかげ|で|うまく|いきました。', "Thanks to my senior's advice, it went well.", 'Thanks to the advice from a senior colleague, it went well.'],
    ]),
    L('Stress and problems', [
      ['ストレス', 'ストレス', 'stress'],
      ['悩み', 'なやみ', 'worry / trouble / problem', 'worry', 'worries', 'trouble'],
      ['解決', 'かいけつ', 'solution / solving', 'solution', 'solving', 'solve', 'resolve'],
      ['落ち込む', 'おちこむ', 'to feel down / to be depressed', 'feel down', 'be depressed', 'be down'],
      ['気分', 'きぶん', 'mood / how you feel', 'mood', 'feeling'],
      ['眠る', 'ねむる', 'to fall asleep / to sleep (deeply)', 'fall asleep', 'sleep'],
      ['リラックス', 'リラックス', 'relaxation / relax', 'relax', 'relaxation'],
    ], [
      ['仕事|の|ストレス|で|よく|眠れません。', 'しごと|の|ストレス|で|よく|ねむれません。', 'I cannot sleep well because of stress at work.', 'Work stress is keeping me from sleeping well.'],
      ['何|か|悩み|が|ある|なら、|話して|ね。', 'なに|か|なやみ|が|ある|なら、|はなして|ね。', 'If something is bothering you, tell me.', 'If you have any worries, talk to me.'],
      ['試験|に|落ちて、|落ち込んでいます。', 'しけん|に|おちて、|おちこんでいます。', 'I failed the exam and I feel down.', 'I am feeling low because I failed the exam.', 'I failed my exam, so I am depressed.'],
      ['気分|転換|に|散歩|でも|しませんか。', 'きぶん|てんかん|に|さんぽ|でも|しませんか。', 'Why not go for a walk for a change of scene?', 'How about a walk to clear your head?', 'Shall we go for a walk to refresh ourselves?'],
      ['お風呂|に|入る|と|リラックスできます。', 'おふろ|に|はいる|と|リラックスできます。', 'Taking a bath helps me relax.', 'I can relax when I take a bath.', 'A bath helps me unwind.'],
      ['この|問題|は|一人|で|は|解決できません。', 'この|もんだい|は|ひとり|で|は|かいけつできません。', 'I cannot solve this problem on my own.', 'This problem cannot be solved alone.'],
    ]),
    L('Recommendations', [
      ['おすすめ', 'おすすめ', 'recommendation / recommended', 'recommendation', 'recommended'],
      ['勧める', 'すすめる', 'to recommend / to advise', 'recommend', 'advise', 'suggest'],
      ['評判', 'ひょうばん', 'reputation', 'reviews', 'popularity'],
      ['試す', 'ためす', 'to try (out) / to test', 'try', 'try out', 'test'],
      ['損', 'そん', 'loss / missing out', 'loss', 'missing out', 'disadvantage'],
      ['価値', 'かち', 'value / worth', 'value', 'worth'],
      ['絶対', 'ぜったい', 'absolutely / definitely', 'absolutely', 'definitely', 'for sure'],
    ], [
      ['この|近く|で|おすすめ|の|店|は|あります|か。', 'この|ちかく|で|おすすめ|の|みせ|は|あります|か。', 'Can you recommend a place near here?', 'Is there a shop nearby you would recommend?', 'Do you know a good restaurant around here?'],
      ['医者|に|もっと|運動する|ように|勧められました。', 'いしゃ|に|もっと|うんどうする|ように|すすめられました。', 'My doctor advised me to exercise more.', 'The doctor recommended that I get more exercise.'],
      ['あの|店|は|評判|が|いい|です|よ。', 'あの|みせ|は|ひょうばん|が|いい|です|よ。', 'That place has a good reputation.', 'That shop has a good reputation.', 'People speak well of that restaurant.'],
      ['一度|試してみる|価値|は|ある|と|思います。', 'いちど|ためしてみる|かち|は|ある|と|おもいます。', 'I think it is worth trying once.', 'I think it is worth giving it a try.'],
      ['京都|に|行ったら、|絶対|この|お寺|を|見てください。', 'きょうと|に|いったら、|ぜったい|この|おてら|を|みてください。', 'If you go to Kyoto, you absolutely must see this temple.', 'When you go to Kyoto, be sure to see this temple.'],
      ['行かない|と|損|です|よ。', 'いかない|と|そん|です|よ。', 'You would be missing out if you did not go.', 'It would be a waste not to go.', 'You will miss out if you do not go.'],
    ]),
  ], { title: 'ストレスがたまって', lines: [
    ['トム', '最近、|仕事|が|忙しくて、|ストレス|が|たまってる|んだ。', 'さいきん、|しごと|が|いそがしくて、|ストレス|が|たまってる|んだ。', 'Work has been busy lately and the stress is building up.'],
    ['ゆき', '大丈夫？|ちゃんと|寝てる？', 'だいじょうぶ？|ちゃんと|ねてる？', 'Are you OK? Are you sleeping properly?'],
    ['トム', 'あまり。|夜|も|仕事|の|こと|を|考えちゃって。', 'あまり。|よる|も|しごと|の|こと|を|かんがえちゃって。', 'Not really. I keep thinking about work at night too.'],
    ['ゆき', '週末|は|仕事|を|忘れて、|温泉|に|でも|行ったら？|箱根|が|おすすめ|だ|よ。', 'しゅうまつ|は|しごと|を|わすれて、|おんせん|に|でも|いったら？|はこね|が|おすすめ|だ|よ。', 'Why not forget about work this weekend and go to a hot spring or something? I recommend Hakone.'],
    ['トム', 'いい|ね。|東京|から|近い|し、|評判|も|いい|よ|ね。', 'いい|ね。|とうきょう|から|ちかい|し、|ひょうばん|も|いい|よ|ね。', 'Good idea. It is close to Tokyo, and it has a good reputation too.'],
    ['ゆき', 'うん。|一人|で|悩まないで、|いつでも|相談して|ね。', 'うん。|ひとり|で|なやまないで、|いつでも|そうだんして|ね。', 'Yes. Do not worry on your own. Talk to me any time.'],
  ], q: [["What is Tom's problem?", ['Stress from work', 'He has no money', 'He cannot find a flat']], ['Where does Yuki recommend going?', ['Hakone', 'Kyoto', 'Okinawa']]] }),
);

Object.assign(C.gloss, {
  // unit 21
  '近ければ': 'if (it is) near', '高くても': 'even if (it is) expensive', 'かまいません': 'I do not mind / it is fine',
  '探しています': 'am looking for', 'アパート': 'flat / apartment', '二年': 'two years', '飼っても': 'even if (I) keep (a pet)', 'いい': 'good / fine / OK',
  '聞きました': 'asked / heard', '時': 'when / time', '一軒家': 'house (detached)', '借りていました': 'was renting',
  '水道': 'tap / water supply', '漏れています': 'is leaking', '詰まってしまいました': 'has got blocked', '眠れません': 'cannot sleep',
  '生えています': 'is growing (mould, hair, plants)', 'している': 'doing / is (in a state)', 'ので': 'because / so',
  '連絡しました': 'contacted / got in touch', 'うるさい': 'noisy / annoying', '言われました': 'was told', '引っ越します': 'move / will move (house)',
  '引っ越し': 'move / moving house', '入れておきます': 'will put in (in advance)', '物': 'thing / things', '運ぶ': 'to carry',
  '手伝ってくれません': 'won’t you help me', '片付けなければなりません': 'have to tidy up', 'もう': 'already / yet / any more',
  'できました': 'is ready / was done / could do', '近所': 'neighbourhood / neighbours', 'どう': 'how', 'だ': 'is (plain)', 'けど': 'but / though',
  '問題': 'problem / question', 'ある': 'there is (plain)', 'んだ': '(explains: it is that …)', 'ギター': 'guitar', '弾く': 'to play (an instrument)',
  '眠れない': 'cannot sleep (plain)', '大変': 'hard / terrible / very', '大家さん': 'landlord / landlady', '言った': 'said / told (plain)',
  'まだ': 'not yet / still', '電話してみる': 'try calling',
  // unit 22
  '合格する': 'to pass (an exam)', 'ために': 'in order to / for', '毎晩': 'every evening / every night', '勉強しています': 'am studying',
  '忘れてしまいました': 'forgot / have forgotten', '勉強した': 'studied (plain)', '集中できます': 'can concentrate', '苦手': 'bad at / not good with',
  '必ず': 'always / without fail', '復習します': 'review / revise', '上がりました': 'went up / rose', '申し込みました': 'applied / signed up',
  '申し込み': 'application', '最初': 'first / the beginning', '月': 'month', '役立つ': 'to be useful', '取りたい': 'want to get / want to take',
  '遅れない': 'not be late (plain)', 'ように': 'so that / in order to', '早く': 'early / quickly', '出ました': 'left / went out',
  'それほど': 'not that / not so', '難しくない': 'not difficult', '十個': 'ten (things)', 'しています': 'do / am doing', '話す': 'to speak',
  '間違えても': 'even if (you) make mistakes', '練習すれば': 'if (you) practise', 'なります': 'become / will become', 'ノート': 'notebook',
  '書いて': 'write and … / by writing', '覚えます': 'memorise / learn', 'なかなか': '(not) easily / quite', '覚えられない': 'cannot remember',
  'んです': '(explains: it is that …)', 'ずつ': 'each / at a time', '一か月': 'one month', 'しか': 'only (with a negative)', '出る': 'to come up / to go out',
  'なるほど': 'I see', '始めれば': 'if (I) start', 'よかった': 'was good / I am glad', '遅くない': 'not late', 'がんばりましょう': 'let us do our best',
  // unit 23
  '返品したいんですが': 'I would like to return (it)', 'お持ち': 'have (respectful)', '合わなかった': 'did not fit',
  '交換していただけませんか': 'could you please exchange (it)?', '買った': 'bought (plain)', 'なかった': 'there was not (plain)', 'はず': 'should / must be (expected)',
  'なら': 'if (it is)', 'すぐ': 'right away / soon', '返金いたします': 'we will refund (humble)', 'セール': 'sale', '商品': 'goods / product / item',
  'できません': 'cannot', '店員': 'shop assistant / clerk', '話したいんですが': 'I would like to speak', '注文した': 'ordered (plain)',
  '来ないんですが': 'has not come (and …)', '店長': 'store manager', '謝ってくれました': 'apologised (to me)', '遅くて': 'slow, so …',
  '困っています': 'am having trouble', '買います': 'buy / will buy', '以上': 'or more / over', '買えば': 'if (you) buy',
  '届きません': 'has not arrived / does not arrive', '指定できます': 'can specify', '買う': 'to buy', 'もしもし': 'hello (on the phone)',
  'なんですが': 'it is about … (and)', 'なさいました': 'did (respectful)', '黒': 'black (noun)', 'なのに': 'even though / and yet',
  '茶色': 'brown', '届きました': 'arrived / was delivered', '申し訳ございません': 'we are very sorry (very polite)', 'お届けします': 'we will deliver (humble)',
  'すれば': 'if (I) do', '者': 'person (humble)', 'お渡しください': 'please hand over', 'かかりません': 'does not cost / does not take',
  // unit 24
  '今度': 'this coming / next time', '土曜日': 'Saturday', '暇？': 'free?', '飲み': 'drinking (going for a drink)', '行こう': 'let us go (plain)',
  '招待されました': 'was invited', 'その': 'that (+ noun)', '日': 'day', '悪い': 'bad', 'せっかく': 'kindly / after all the trouble',
  '誘ってくれた': 'kindly invited me', 'のに': 'even though / and yet', '断って': 'refusing (て form)', 'ごめん': 'sorry (casual)',
  '行けなくて': 'not being able to go', '喧嘩しました': 'had a fight / argued', '忘れて': 'forgetting (て form)', '本当に': 'really / truly',
  'ごめんなさい': 'I am sorry', 'じゃない': 'is not (plain)', 'つかないで': 'do not tell (a lie)', '今回': 'this time', 'だけ': 'only / just',
  '許してあげる': 'I will forgive you', '次': 'next', '仲直りしました': 'made up', '付き合って': 'going out (て form)', '一年': 'one year',
  '初めて': 'first / for the first time', '水族館': 'aquarium', '先輩': 'senior (at school or work) / senpai', '告白しよう': 'let me confess (volitional)',
  '思っています': 'am thinking', '花': 'flower / flowers', 'もらいました': 'received / got', '二人': 'two people / the two of them',
  '別れた': 'broke up (plain)', 'そう': 'I hear / apparently', 'いる': 'there is / have (plain, people)', 'どうか': 'whether or not',
  '聞かれました': 'was asked', '元気': 'well / energetic / cheerful', 'ない': 'not (plain)', 'どうした': 'what happened? (plain)',
  '喧嘩した': 'had a fight (plain)', 'え': 'eh? / what?', '忘れちゃった': 'forgot (casual)', '二時間': 'two hours',
  '待たせてしまって': 'kept (her) waiting', '怒る': 'to get angry', 'ちゃんと': 'properly', '謝った': 'apologised (plain)', '今夜': 'tonight',
  '持って': 'taking / holding', '謝り': 'to apologise (purpose)', 'つもり': 'intention',
  // unit 25
  '見に': 'to see (purpose)', 'よって': 'by (…によって)', '作られました': 'was made', '演じた': 'played (a role)', 'すばらしかった': 'was wonderful',
  '撮らないでください': 'please do not take (photos)', 'いつか': 'someday / one day', '立ってみたい': 'would like to try standing',
  '翻訳されています': 'has been translated', '村上春樹': 'Haruki Murakami (writer)', '世界中': 'all over the world', '読まれている': 'is read',
  '千年': 'a thousand years', '書かれました': 'was written', '場面': 'scene', '感動しました': 'was moved', '出版されます': 'will be published',
  '弾けます': 'can play (an instrument)', '頃': 'time / days (when)', 'ピアノ': 'piano', '習っています': 'am learning / take lessons',
  '聞く': 'to listen / to hear', 'コンサート': 'concert', '浮世絵': 'ukiyo-e (woodblock prints)', 'やっています': 'is on / is being held',
  '描く': 'to draw / to paint', '北斎': 'Hokusai (artist)', '波': 'wave', '江戸時代': 'the Edo period (1603–1868)', '描かれた': 'was painted',
  '見ても': 'even looking at', '感じ': 'feeling / impression', 'する': 'to do / (a feeling) to be there', '行きたい': 'want to go',
  'やってる': 'is on (casual)', '混んでる': 'is crowded (casual)', '行った': 'went (plain)', '分かった': 'got it / understood',
  '行ってみる': 'will try going',
  // unit 26
  '参加しています': 'take part / am participating', 'お弁当': 'packed lunch / bento', '届けています': 'deliver / am delivering',
  '困っている': 'in trouble / in need', '助けたい': 'want to help', '市': 'city / municipality', '募集しています': 'is recruiting',
  '地震': 'earthquake', '外国': 'foreign country / abroad', 'たち': '(plural for people)', '教えています': 'teach / am teaching',
  '引っ越したら': 'when (you) move', '登録しなければなりません': 'have to register', '年々': 'year by year', '減っています': 'is decreasing',
  '神社': 'shrine (Shinto)', '駅前': 'in front of the station', '会': 'meeting / gathering', '開かれました': 'was held',
  '駐車': 'parking', '二十歳': 'twenty years old', 'ならない': 'not become (plain)', 'お酒': 'alcohol / sake', '飲んで': 'drinking (て form)',
  '守らない': 'not follow / not keep (plain)', '払わなければなりません': 'have to pay', 'スピード': 'speed', '止められました': 'was stopped',
  '撮る': 'to take (a photo)', '変わって': 'changed and …', '乗る': 'to ride', 'ヘルメット': 'helmet', 'かぶる': 'to wear (on the head)',
  '佐藤さん': 'Mr / Ms Sato', '町内': 'neighbourhood (local)', '掃除': 'cleaning', '参加できます': 'can take part', '参加者': 'participants',
  '少なくて': 'few, so …', '息子': 'son (my own)', '行かせます': 'will make (him) go / will send', '高校生': 'high school student',
  '助かります': 'that helps / thank you', '八時': 'eight o’clock', '集合': 'meeting up / gathering', 'ごみ袋': 'rubbish bag',
  '持って行った': 'took along (plain)',
  // unit 27
  '毎月': 'every month', '三万円': 'thirty thousand yen', '貯金しています': 'am saving (money)', '貯めています': 'am saving up',
  '電気代': 'electricity bill', '節約する': 'to save / to cut back', '使いません': 'do not use', '買い物': 'shopping', 'しない': 'not do (plain)',
  'つければ': 'if (you) keep (accounts)', '流れ': 'flow', '上がっている': 'is going up', '上がりません': 'does not go up', '増えれば': 'if (it) increases',
  '増える': 'to increase', 'ほど': 'the more … / extent', '高く': 'high / expensive (adverb)', '込み': 'included', 'ガソリン': 'petrol / gasoline',
  '下がりました': 'went down', '年': 'year', '二回': 'twice', '千円': 'a thousand yen',
  '貸してくれない': 'won’t you lend me', '借りた': 'borrowed (plain)', '返す': 'to give back', 'しよう': 'let us do (plain)',
  'おごってくれました': 'treated me', 'ため': 'for (the purpose of)', '三十五年': 'thirty-five years', '組みました': 'took out (a loan)',
  '使えません': 'cannot use', '一万円': 'ten thousand yen', '先月': 'last month', '五千円': 'five thousand yen',
  '返してもらってない': 'have not been paid back', '給料日': 'payday', '言ってる': 'are saying (casual)', '決めて': 'decide and …',
  '節約した': 'cut back (plain)', '分かってる': 'I know (casual)', 'ばかり': 'only / keep (doing)', '貸す': 'to lend', '返して': 'give back (please)',
  // unit 28
  '自分': 'oneself / one’s own', '持つ': 'to have / to own / to hold', 'できたら': 'if (I) could', '叶う': 'to come true', '宇宙飛行士': 'astronaut',
  '憧れていました': 'longed to be / looked up to', '一つ': 'one (thing)', '願います': 'wish (for)', '実現する': 'to make real / to realise',
  '当たったら': 'if (I) won', '辞める': 'to quit', '半分': 'half', '寄付する': 'to donate', 'かもしれません': 'might / maybe', 'あれば': 'if there is / if (I) had',
  '旅行したい': 'want to travel', 'あったら': 'if there were / if (I) had', '書いてみたい': 'would like to try writing', 'あなた': 'you',
  '迷わず': 'without hesitating', 'なりたい': 'want to become', '能力': 'ability / proficiency', '試験': 'exam / test', '十年後': 'ten years from now',
  'だろう': 'I wonder / probably (plain)', '進んで': 'advance and …', 'なる': 'to become', 'うまく': 'well / smoothly',
  'いく': 'to go (well)', 'ずっと': 'much / all the time', '叶いました': 'came true', '小さな': 'little / small', 'カフェ': 'café',
  '開きたい': 'want to open', 'して': 'do and …', '書く': 'to write', 'かな': 'I wonder / maybe', '置こう': 'let us put',
  // unit 29
  '階段': 'stairs', '転んでしまいました': 'fell over', 'ありました': 'there was', '呼んでください': 'please call', '折りました': 'broke (a bone)',
  '大きな': 'big / serious', 'なくて': 'there was not, so …', 'もう少し': 'a little more (もう少しで: nearly)', 'ひかれる': 'to be run over',
  'ところ': 'point / just about to', '会いました': 'met / ran into', '呼ばれて': 'being called', 'びっくりしました': 'was startled / got a shock',
  '聞いて': 'hearing (て form)', '驚きました': 'was surprised', '彼': 'he / him / boyfriend', '結婚する': 'to get married', 'なんて': '(expresses disbelief)',
  '信じられない': 'cannot believe', 'かもしれない': 'might (plain)', '来られない': 'cannot come', '言っていました': 'said / was saying',
  'よろしく': 'regards / please treat kindly', '伝えてください': 'please tell / please pass on', '付き合っている': 'are going out (together)',
  'いう': 'called / say (という: that)', '部長': 'department head / manager', '言っています': 'is saying',
  'だった': 'was (plain)', 'ねえ': 'hey', '聞いた': 'heard (plain)', '課長': 'section manager', 'らしい': 'apparently / I hear',
  '鈴木さん': 'Mr / Ms Suzuki', '言ってた': 'said (casual)', '農業': 'farming / agriculture', '始める': 'to start', 'んだって': 'they say that / apparently',
  'びっくりした': 'what a surprise / I was startled', 'ただ': 'just / only / mere', '信じられなかった': 'could not believe', '本人': 'the person himself / herself',
  '確かめた': 'checked / confirmed (plain)', 'なんだ': 'is it? / I see (casual)', 'みんな': 'everyone', '伝えない': 'not tell (plain)',
  // unit 30
  '相談したい': 'want to ask advice about', '嫌': 'dislike / unpleasant', '我慢しなくても': 'even without putting up with it',
  'んじゃない': 'isn’t it? (casual)', '思う': 'to think', '他': 'other / else', '考えてみよう': 'let us think about it',
  'おかげ': 'thanks to', 'いきました': 'went', '話して': 'tell (me) / talk', '落ちて': 'failing (an exam) and …',
  '落ち込んでいます': 'am feeling down', '転換': 'change / switch', '散歩': 'walk / stroll', 'しませんか': 'why don’t we / shall we',
  '入る': 'to enter / to get into (a bath)', 'リラックスできます': 'can relax', '解決できません': 'cannot solve', '運動する': 'to exercise',
  '勧められました': 'was advised / was recommended', '試してみる': 'try it out', '行ったら': 'if / when you go', '見てください': 'please see',
  '行かない': 'not go (plain)', '忙しくて': 'busy, so …', 'たまってる': 'is building up (casual)', '寝てる': 'are sleeping (casual)',
  '考えちゃって': 'end up thinking (casual)', '箱根': 'Hakone (hot-spring town)', '近い': 'near / close', 'し': 'and also (listing reasons)',
  '悩まないで': 'do not worry (alone)', 'いつでも': 'any time', '相談して': 'talk to (me) / ask advice',
});
})();
