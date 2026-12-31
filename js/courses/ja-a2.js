// OpenFluent: Japanese course, units 11–20 (A2). Same formats as ja.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.ja;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Health', 'The body, the doctor and staying well', `
    <h3>It hurts: が痛い</h3>
    <p><b>痛い</b> (itai) means painful. The part that hurts takes <b>が</b>: <b>頭が痛いです</b> (atama ga itai desu) = I have a headache, <b>お腹が痛いです</b> (onaka ga itai desu) = I have a stomach ache.</p>
    <h3>The て form</h3>
    <p>The て form links verbs and makes requests. It depends on the last sound of the dictionary form:</p>
    <table><tr><td>-う, -つ, -る</td><td>買う → 買って, 待つ → 待って, 帰る → 帰って</td></tr><tr><td>-む, -ぶ, -ぬ</td><td>飲む → 飲んで, 遊ぶ → 遊んで</td></tr><tr><td>-く, -ぐ</td><td>書く → 書いて, 泳ぐ → 泳いで (but 行く → 行って)</td></tr><tr><td>-す</td><td>話す → 話して</td></tr><tr><td>-eる / -iる</td><td>食べる → 食べて, 見る → 見て</td></tr><tr><td>irregular</td><td>する → して, 来る → 来て (kite)</td></tr></table>
    <h3>Allowed and not allowed</h3>
    <p><b>てもいいです</b> (te mo ii desu) = you may: <b>行ってもいいですか</b> = may I go? <b>てはいけません</b> (te wa ikemasen) = you must not: <b>たばこを吸ってはいけません</b> (tabako o sutte wa ikemasen).</p>
    <h3>Advice: ほうがいい</h3>
    <p>The plain past (the て form with た instead of て) + <b>ほうがいいです</b> = you had better: <b>休んだほうがいいです</b> (yasunda hou ga ii desu) = you should rest. You “drink” medicine in Japanese: <b>薬を飲みます</b>. To someone who is ill, say <b>お大事に</b> (odaiji ni), get well soon.</p>`, [
    L('The body', [
      ['体', 'からだ', 'body'],
      ['頭', 'あたま', 'head'],
      ['目', 'め', 'eye / eyes', 'eye', 'eyes'],
      ['手', 'て', 'hand / hands', 'hand', 'hands', 'arm'],
      ['足', 'あし', 'foot / leg', 'foot', 'leg', 'feet', 'legs'],
      ['お腹', 'おなか', 'stomach / belly', 'stomach', 'belly', 'tummy'],
      ['痛い', 'いたい', 'painful / sore', 'painful', 'sore', 'hurts', 'it hurts'],
    ], [
      ['頭|が|痛い|です。', 'あたま|が|いたい|です。', 'I have a headache.', 'My head hurts.'],
      ['お腹|が|痛い|です。', 'おなか|が|いたい|です。', 'I have a stomach ache.', 'My stomach hurts.', 'I have a stomachache.', 'I have a tummy ache.'],
      ['目|が|痛い|です。', 'め|が|いたい|です。', 'My eyes hurt.', 'My eye hurts.', 'I have sore eyes.'],
      ['サッカー|で|足|を|けがしました。', 'サッカー|で|あし|を|けがしました。', 'I hurt my leg playing football.', 'I injured my leg playing soccer.', 'I hurt my foot playing football.', 'I injured my leg playing football.', 'I hurt my leg playing soccer.'],
      ['手|を|洗ってください。', 'て|を|あらってください。', 'Please wash your hands.', 'Wash your hands, please.'],
      ['野菜|は|体|に|いい|です|よ。', 'やさい|は|からだ|に|いい|です|よ。', 'Vegetables are good for you.', 'Vegetables are good for your health.', 'Vegetables are good for your body.'],
    ]),
    L('At the doctor', [
      ['医者', 'いしゃ', 'doctor'],
      ['薬', 'くすり', 'medicine / drug', 'medicine', 'medication', 'pills'],
      ['熱', 'ねつ', 'fever / temperature', 'fever', 'temperature', 'heat'],
      ['風邪', 'かぜ', 'a cold', 'cold', 'flu'],
      ['病気', 'びょうき', 'illness / ill', 'illness', 'ill', 'sick', 'disease'],
      ['大丈夫', 'だいじょうぶ', 'all right / OK', 'all right', 'OK', 'okay', 'fine'],
      ['休む', 'やすむ', 'to rest / to take time off', 'rest', 'take a day off', 'be absent'],
    ], [
      ['熱|が|あります。', 'ねつ|が|あります。', 'I have a fever.', 'I have a temperature.'],
      ['風邪|を|ひきました。', 'かぜ|を|ひきました。', 'I have caught a cold.', 'I caught a cold.', 'I have a cold.'],
      ['医者|に|行った|ほう|が|いい|です|よ。', 'いしゃ|に|いった|ほう|が|いい|です|よ。', 'You should go to the doctor.', 'You had better see a doctor.', 'You should see a doctor.', 'You had better go to the doctor.'],
      ['この|薬|を|一日|三回|飲んでください。', 'この|くすり|を|いちにち|さんかい|のんでください。', 'Please take this medicine three times a day.', 'Take this medicine three times a day.'],
      ['大丈夫|です|か。', 'だいじょうぶ|です|か。', 'Are you all right?', 'Are you OK?', 'Is it all right?', 'Are you alright?'],
      ['病気|で|会社|を|休みました。', 'びょうき|で|かいしゃ|を|やすみました。', 'I was off work because I was ill.', 'I stayed home from work because I was sick.', 'I took the day off work because I was ill.', 'I missed work because I was sick.'],
    ]),
    L('Staying healthy', [
      ['健康', 'けんこう', 'health / healthy', 'health', 'healthy'],
      ['運動', 'うんどう', 'exercise / physical activity', 'exercise', 'physical activity', 'workout'],
      ['甘い', 'あまい', 'sweet'],
      ['たばこ', 'たばこ', 'cigarettes / tobacco', 'cigarettes', 'cigarette', 'tobacco'],
      ['吸う', 'すう', 'to smoke / to breathe in', 'smoke', 'breathe in', 'inhale'],
      ['太る', 'ふとる', 'to put on weight', 'put on weight', 'gain weight', 'get fat'],
      ['気をつける', 'きをつける', 'to be careful / to take care', 'be careful', 'take care', 'watch out'],
    ], [
      ['毎日|運動|した|ほう|が|いい|です。', 'まいにち|うんどう|した|ほう|が|いい|です。', 'You should exercise every day.', 'It is better to exercise every day.', 'You had better exercise every day.'],
      ['ここ|で|たばこ|を|吸って|は|いけません。', 'ここ|で|たばこ|を|すって|は|いけません。', 'You must not smoke here.', 'Smoking is not allowed here.', 'You cannot smoke here.', 'You may not smoke here.'],
      ['甘い|もの|が|大好き|です。', 'あまい|もの|が|だいすき|です。', 'I love sweet things.', 'I love sweets.', 'I really like sweet things.'],
      ['最近|少し|太りました。', 'さいきん|すこし|ふとりました。', 'I have put on a little weight recently.', 'I have gained a bit of weight lately.', 'I put on a little weight recently.', 'I have put on a bit of weight lately.'],
      ['健康|の|ため|に|毎朝|歩いています。', 'けんこう|の|ため|に|まいあさ|あるいています。', 'I walk every morning for my health.', 'For my health, I walk every morning.', 'I go for a walk every morning for my health.'],
      ['体|に|気をつけてください。', 'からだ|に|きをつけてください。', 'Please take care of yourself.', 'Take care of yourself.', 'Look after yourself.', 'Look after your health.'],
    ]),
  ], { title: '病院で', lines: [
    ['医者', 'どうしました|か。', 'どうしました|か。', 'What seems to be the problem?'],
    ['トム', '昨日|から|頭|が|痛い|です。|熱|も|あります。', 'きのう|から|あたま|が|いたい|です。|ねつ|も|あります。', 'I have had a headache since yesterday. I have a fever too.'],
    ['医者', '風邪|です|ね。|この|薬|を|飲んでください。', 'かぜ|です|ね。|この|くすり|を|のんでください。', 'It is a cold. Please take this medicine.'],
    ['トム', '仕事|に|行って|も|いい|です|か。', 'しごと|に|いって|も|いい|です|か。', 'May I go to work?'],
    ['医者', 'いいえ、|二日|ぐらい|休んだ|ほう|が|いい|です|よ。', 'いいえ、|ふつか|ぐらい|やすんだ|ほう|が|いい|です|よ。', 'No, you had better rest for about two days.'],
    ['トム', '分かりました。|ありがとうございます。', 'わかりました。|ありがとうございます。', 'All right. Thank you.'],
  ], q: [['What is wrong with Tom?', ['He has a cold', 'He hurt his leg', 'He has a stomach ache']], ['What does the doctor tell him to do?', ['Rest for about two days', 'Go to work', 'Exercise every day']]] }),

  U('Travel', 'Stations, hotels and planning a trip', `
    <h3>Wanting to: たい</h3>
    <p>Take the ます form, drop ます and add <b>たいです</b>: <b>行きます → 行きたいです</b> (ikitai desu) = I want to go. たい works like an い-adjective: <b>行きたくないです</b> = I do not want to go. Use it about yourself; asking a stranger <b>何を食べたいですか</b> is fine, but saying what someone else wants needs other forms.</p>
    <h3>Please don’t: ないでください</h3>
    <p>The plain negative (ない form) + <b>でください</b>: <b>忘れないでください</b> (wasurenaide kudasai) = please do not forget. You make the ない form in unit 13.</p>
    <h3>Trains</h3>
    <p>Long-distance trains such as the <b>新幹線</b> (shinkansen) need a ticket, <b>切符</b> (kippu), with a seat number; city trains are usually paid with an IC card. You change trains with <b>乗り換える</b> (norikaeru): <b>名古屋で乗り換えます</b>. Trains are very punctual, and a delay of a few minutes is announced with an apology.</p>
    <h3>Hotels and inns</h3>
    <p>Staff call guests <b>様</b> (sama), a very polite さん. Nights are counted with <b>泊</b>: <b>一泊</b> (ippaku), <b>二泊</b> (nihaku), <b>三泊</b> (sanpaku). A traditional inn is a <i>ryokan</i>, often with a hot-spring bath, <b>温泉</b> (onsen).</p>
    <h3>で for what a place is known for</h3>
    <p><b>奈良はお寺で有名です</b> (Nara wa otera de yuumei desu) = Nara is famous for its temples.</p>`, [
    L('At the station', [
      ['切符', 'きっぷ', 'ticket (train, bus)', 'ticket'],
      ['新幹線', 'しんかんせん', 'Shinkansen / bullet train', 'Shinkansen', 'bullet train'],
      ['ホーム', 'ホーム', 'platform'],
      ['出発', 'しゅっぱつ', 'departure', 'leaving', 'depart'],
      ['着く', 'つく', 'to arrive', 'arrive', 'get to'],
      ['乗り換える', 'のりかえる', 'to change (trains)', 'change trains', 'change', 'transfer'],
      ['遅れる', 'おくれる', 'to be late / to be delayed', 'be late', 'be delayed'],
    ], [
      ['大阪|まで|の|切符|を|一枚|ください。', 'おおさか|まで|の|きっぷ|を|いちまい|ください。', 'One ticket to Osaka, please.', 'A ticket to Osaka, please.'],
      ['新幹線|は|何時|に|出発します|か。', 'しんかんせん|は|なんじ|に|しゅっぱつします|か。', 'What time does the Shinkansen leave?', 'What time does the bullet train depart?', 'When does the bullet train leave?', 'What time does the bullet train leave?'],
      ['名古屋|で|乗り換えてください。', 'なごや|で|のりかえてください。', 'Please change trains at Nagoya.', 'Please change at Nagoya.', 'Change at Nagoya, please.'],
      ['電車|が|十分|遅れています。', 'でんしゃ|が|じゅっぷん|おくれています。', 'The train is ten minutes late.', 'The train is running ten minutes late.', 'The train is delayed by ten minutes.'],
      ['三番|ホーム|は|どこ|です|か。', 'さんばん|ホーム|は|どこ|です|か。', 'Where is platform three?', 'Where is platform number three?'],
      ['東京|に|何時|に|着きます|か。', 'とうきょう|に|なんじ|に|つきます|か。', 'What time do we arrive in Tokyo?', 'What time does it arrive in Tokyo?', 'When do we get to Tokyo?', 'What time will we arrive in Tokyo?'],
    ]),
    L('At the hotel', [
      ['予約', 'よやく', 'reservation / booking', 'reservation', 'booking'],
      ['泊まる', 'とまる', 'to stay (the night)', 'stay', 'stay overnight'],
      ['一泊', 'いっぱく', 'one night (stay)', 'one night', 'a night'],
      ['鍵', 'かぎ', 'key', 'lock'],
      ['フロント', 'フロント', 'front desk / reception', 'front desk', 'reception'],
      ['朝食', 'ちょうしょく', 'breakfast (formal)', 'breakfast'],
      ['チェックイン', 'チェックイン', 'check-in', 'check in'],
    ], [
      ['予約した|スミス|です。', 'よやくした|スミス|です。', 'I have a reservation. My name is Smith.', 'I have a booking under Smith.', 'I am Smith, I have a reservation.'],
      ['一泊|いくら|です|か。', 'いっぱく|いくら|です|か。', 'How much is it per night?', 'How much is one night?', 'How much is it for one night?', 'How much is it a night?'],
      ['二泊|泊まりたい|です。', 'にはく|とまりたい|です。', 'I would like to stay two nights.', 'I want to stay for two nights.', 'I would like to stay for two nights.'],
      ['チェックイン|は|何時|から|です|か。', 'チェックイン|は|なんじ|から|です|か。', 'What time is check-in?', 'From what time is check-in?', 'When can I check in?', 'What time can I check in?'],
      ['朝食|は|七時|から|です。', 'ちょうしょく|は|しちじ|から|です。', 'Breakfast is from seven.', 'Breakfast starts at seven.', "Breakfast is from seven o'clock."],
      ['鍵|は|フロント|に|預けてください。', 'かぎ|は|フロント|に|あずけてください。', 'Please leave your key at the front desk.', 'Please leave the key at reception.', 'Leave the key at the front desk, please.'],
    ]),
    L('Planning a trip', [
      ['地図', 'ちず', 'map'],
      ['調べる', 'しらべる', 'to look up / to check', 'look up', 'check', 'find out', 'research'],
      ['有名', 'ゆうめい', 'famous', 'well-known'],
      ['観光', 'かんこう', 'sightseeing / tourism', 'sightseeing', 'tourism'],
      ['温泉', 'おんせん', 'hot spring / onsen', 'hot spring', 'onsen', 'hot springs'],
      ['パスポート', 'パスポート', 'passport'],
      ['決める', 'きめる', 'to decide', 'decide', 'choose', 'fix'],
    ], [
      ['温泉|に|行きたい|です。', 'おんせん|に|いきたい|です。', 'I want to go to a hot spring.', 'I would like to go to a hot spring.', 'I want to go to an onsen.'],
      ['インターネット|で|ホテル|を|調べました。', 'インターネット|で|ホテル|を|しらべました。', 'I looked up hotels online.', 'I looked up hotels on the internet.', 'I searched for a hotel online.', 'I checked hotels on the internet.'],
      ['奈良|は|お寺|で|有名|です。', 'なら|は|おてら|で|ゆうめい|です。', 'Nara is famous for its temples.', 'Nara is known for its temples.', 'Nara is famous for temples.'],
      ['観光|の|地図|を|もらえます|か。', 'かんこう|の|ちず|を|もらえます|か。', 'Can I get a sightseeing map?', 'Could I have a tourist map?', 'May I have a sightseeing map?', 'Can I have a tourist map?'],
      ['旅行|の|日|を|決めましょう。', 'りょこう|の|ひ|を|きめましょう。', 'Let us decide the date of the trip.', 'Let us fix the date for the trip.', 'Let us decide on the day of the trip.'],
      ['パスポート|を|忘れないでください。', 'パスポート|を|わすれないでください。', 'Please do not forget your passport.', 'Do not forget your passport.'],
    ]),
  ], { title: '旅館で', lines: [
    ['エマ', 'すみません、|予約した|ブラウン|です。', 'すみません、|よやくした|ブラウン|です。', 'Hello, I have a reservation. My name is Brown.'],
    ['フロント', 'ブラウン様|です|ね。|二泊|です|ね。', 'ブラウンさま|です|ね。|にはく|です|ね。', 'Ms Brown, yes. Two nights, is that right?'],
    ['エマ', 'はい。|朝食|は|何時|から|です|か。', 'はい。|ちょうしょく|は|なんじ|から|です|か。', 'Yes. What time is breakfast?'],
    ['フロント', '七時|から|九時|まで|です。|こちら|が|鍵|です。', 'しちじ|から|くじ|まで|です。|こちら|が|かぎ|です。', 'From seven to nine. Here is your key.'],
    ['エマ', 'この|近く|に|有名|な|温泉|が|あります|か。', 'この|ちかく|に|ゆうめい|な|おんせん|が|あります|か。', 'Is there a famous hot spring near here?'],
    ['フロント', 'はい、|バス|で|二十分|です。|地図|を|どうぞ。', 'はい、|バス|で|にじゅっぷん|です。|ちず|を|どうぞ。', 'Yes, it is twenty minutes by bus. Here is a map.'],
  ], q: [['How many nights is Emma staying?', ['Two', 'One', 'Three']], ['How far is the hot spring?', ['Twenty minutes by bus', 'Ten minutes on foot', 'An hour by train']]] }),

  U('Work', 'The office, finding a job and a working day', `
    <h3>The plain form</h3>
    <p>The dictionary form is also the plain present: <b>行く</b> = 行きます. Friends and family use plain forms, and so do clauses inside a longer sentence. The plain negative ends in <b>ない</b>: <b>行く → 行かない</b>, <b>書く → 書かない</b>, <b>買う → 買わない</b>, <b>食べる → 食べない</b>, <b>する → しない</b>, <b>来る → 来ない</b> (konai).</p>
    <h3>Must: なければなりません</h3>
    <p>Drop the final い of the ない form and add <b>ければなりません</b>: <b>書かない → 書かなければなりません</b> (kakanakereba narimasen) = I have to write. In speech people shorten it to <b>書かなきゃ</b> (kakanakya).</p>
    <h3>Introducing yourself at work</h3>
    <p>At work, people introduce themselves humbly with <b>と申します</b> (to moushimasu): <b>リーと申します</b> = my name is Li. Business cards are given and taken with both hands. Colleagues greet each other with <b>お疲れ様です</b> (otsukaresama desu), and say <b>失礼します</b> (shitsurei shimasu) when they enter or leave a room.</p>
    <h3>Counting times and years</h3>
    <p><b>回</b> (kai) counts times: <b>一日三回</b> = three times a day, <b>週に三回</b> = three times a week. <b>年</b> (nen) counts years: <b>三年</b> (sannen).</p>`, [
    L('At work', [
      ['上司', 'じょうし', 'boss / manager', 'boss', 'manager', 'superior'],
      ['同僚', 'どうりょう', 'colleague / co-worker', 'colleague', 'co-worker', 'coworker'],
      ['会議', 'かいぎ', 'meeting'],
      ['資料', 'しりょう', 'documents / materials', 'documents', 'materials', 'document', 'papers'],
      ['メール', 'メール', 'email / e-mail', 'email', 'e-mail', 'message'],
      ['送る', 'おくる', 'to send', 'send'],
      ['電話', 'でんわ', 'phone / phone call', 'phone', 'telephone', 'phone call'],
    ], [
      ['十時|から|会議|が|あります。', 'じゅうじ|から|かいぎ|が|あります。', 'There is a meeting at ten.', 'I have a meeting at ten.', 'We have a meeting at ten.'],
      ['上司|に|メール|を|送りました。', 'じょうし|に|メール|を|おくりました。', 'I sent an email to my boss.', 'I emailed my boss.', 'I sent my boss an email.'],
      ['この|資料|を|コピーしてください。', 'この|しりょう|を|コピーしてください。', 'Please copy these documents.', 'Please copy this document.', 'Please make a copy of these documents.', 'Please photocopy these materials.'],
      ['同僚|と|昼ご飯|を|食べます。', 'どうりょう|と|ひるごはん|を|たべます。', 'I have lunch with my colleagues.', 'I eat lunch with my colleagues.', 'I have lunch with a colleague.', 'I eat lunch with my co-workers.'],
      ['後|で|電話してください。', 'あと|で|でんわしてください。', 'Please call me later.', 'Please phone me later.', 'Call me later, please.', 'Please give me a call later.'],
      ['今日|は|残業しなければなりません。', 'きょう|は|ざんぎょうしなければなりません。', 'I have to work overtime today.', 'I must work overtime today.', 'Today I have to do overtime.', 'I have to work late today.'],
    ]),
    L('Finding a job', [
      ['履歴書', 'りれきしょ', 'CV / résumé', 'CV', 'resume', 'curriculum vitae'],
      ['面接', 'めんせつ', 'interview', 'job interview'],
      ['経験', 'けいけん', 'experience'],
      ['給料', 'きゅうりょう', 'salary / pay', 'salary', 'pay', 'wages'],
      ['探す', 'さがす', 'to look for / to search', 'look for', 'search', 'search for'],
      ['アルバイト', 'アルバイト', 'part-time job', 'part-time work', 'side job'],
      ['受ける', 'うける', 'to take (an exam, interview) / to receive', 'take', 'receive', 'have'],
    ], [
      ['新しい|仕事|を|探しています。', 'あたらしい|しごと|を|さがしています。', 'I am looking for a new job.', 'I am searching for a new job.'],
      ['履歴書|を|書かなければなりません。', 'りれきしょ|を|かかなければなりません。', 'I have to write my CV.', 'I have to write a CV.', 'I must write my CV.', 'I need to write my resume.', 'I have to write a resume.'],
      ['明日|面接|を|受けます。', 'あした|めんせつ|を|うけます。', 'I have an interview tomorrow.', 'I am having a job interview tomorrow.', 'Tomorrow I have an interview.', 'I have a job interview tomorrow.'],
      ['経験|は|あります|か。', 'けいけん|は|あります|か。', 'Do you have any experience?', 'Do you have experience?', 'Have you got any experience?'],
      ['週|に|三回|アルバイト|を|しています。', 'しゅう|に|さんかい|アルバイト|を|しています。', 'I work part-time three times a week.', 'I have a part-time job three days a week.', 'I do part-time work three times a week.'],
      ['この|会社|は|給料|が|いい|です。', 'この|かいしゃ|は|きゅうりょう|が|いい|です。', 'This company pays well.', 'The salary at this company is good.', 'This company has a good salary.', 'The pay at this company is good.'],
    ]),
    L('A working day', [
      ['始まる', 'はじまる', 'to begin / to start', 'begin', 'start'],
      ['終わる', 'おわる', 'to end / to finish', 'end', 'finish'],
      ['休憩', 'きゅうけい', 'break / rest', 'break', 'rest'],
      ['遅い', 'おそい', 'late / slow', 'late', 'slow'],
      ['疲れる', 'つかれる', 'to get tired', 'get tired', 'be tired', 'tired'],
      ['通勤', 'つうきん', 'commute / commuting', 'commute', 'commuting'],
      ['残業', 'ざんぎょう', 'overtime'],
    ], [
      ['仕事|は|九時|に|始まります。', 'しごと|は|くじ|に|はじまります。', 'Work starts at nine.', 'Work begins at nine.', "Work starts at nine o'clock."],
      ['会議|は|何時|に|終わります|か。', 'かいぎ|は|なんじ|に|おわります|か。', 'What time does the meeting end?', 'When does the meeting finish?', 'What time will the meeting finish?', 'What time does the meeting finish?'],
      ['十二時|から|一時間|休憩|です。', 'じゅうにじ|から|いちじかん|きゅうけい|です。', 'There is a one-hour break from twelve.', 'We have a one-hour break from twelve.', 'The break is one hour from twelve.'],
      ['通勤|に|一時間|かかります。', 'つうきん|に|いちじかん|かかります。', 'My commute takes an hour.', 'It takes an hour to commute.', 'It takes me an hour to get to work.', 'The commute takes an hour.'],
      ['今日|は|本当に|疲れました。', 'きょう|は|ほんとうに|つかれました。', 'I am really tired today.', 'I got really tired today.', 'I am so tired today.'],
      ['遅い|時間|に|すみません。', 'おそい|じかん|に|すみません。', 'Sorry to bother you so late.', 'Sorry for calling so late.', 'I am sorry it is so late.', 'Sorry to disturb you so late.'],
    ]),
  ], { title: '面接', lines: [
    ['面接官', 'どうぞ、|座ってください。', 'どうぞ、|すわってください。', 'Please have a seat.'],
    ['リー', '失礼します。|リー|と|申します。|よろしくお願いします。', 'しつれいします。|リー|と|もうします。|よろしくおねがいします。', 'Thank you. My name is Li. It is a pleasure to meet you.'],
    ['面接官', '前|の|会社|で|どんな|仕事|を|しました|か。', 'まえ|の|かいしゃ|で|どんな|しごと|を|しました|か。', 'What kind of work did you do at your last company?'],
    ['リー', '営業|を|三年|しました。|英語|と|中国語|が|話せます。', 'えいぎょう|を|さんねん|しました。|えいご|と|ちゅうごくご|が|はなせます。', 'I worked in sales for three years. I can speak English and Chinese.'],
    ['面接官', '残業|も|ありますが、|大丈夫|です|か。', 'ざんぎょう|も|ありますが、|だいじょうぶ|です|か。', 'There is some overtime as well. Is that all right?'],
    ['リー', 'はい、|大丈夫|です。|がんばります！', 'はい、|だいじょうぶ|です。|がんばります！', 'Yes, that is fine. I will do my best!'],
  ], q: [['How long did Li work in sales?', ['Three years', 'One year', 'Ten years']], ['Which languages can Li speak?', ['English and Chinese', 'Japanese and Korean', 'Only English']]] }),

  U('Services', 'The bank, the post office and getting things fixed', `
    <h3>Softening a request: んですが</h3>
    <p><b>〜たいんですが</b> (tai n desu ga) = I would like to … (could you help?). The sentence trails off politely and the clerk takes it from there: <b>口座を開きたいんですが</b> (kouza o hirakitai n desu ga) = I would like to open an account.</p>
    <h3>Having something done: てもらう</h3>
    <p>The て form + <b>もらう</b> means someone does something for you: <b>自転車を直してもらいました</b> (jitensha o naoshite moraimashita) = I had my bike fixed. To ask politely: <b>直していただけませんか</b> (naoshite itadakemasen ka) = could you fix it?</p>
    <h3>Pairs of verbs</h3>
    <p>Many verbs come in pairs: one says what happens by itself (with <b>が</b>), the other what someone does (with <b>を</b>):</p>
    <table><tr><td>壊れる (kowareru) to break</td><td>壊す (kowasu) to break something</td></tr><tr><td>閉まる (shimaru) to close</td><td>閉める (shimeru) to close something</td></tr><tr><td>つく (tsuku) to come on</td><td>つける (tsukeru) to switch on</td></tr><tr><td>直る (naoru) to get fixed</td><td>直す (naosu) to fix</td></tr></table>
    <h3>Money and post in Japan</h3>
    <p>Cash is still common. Convenience stores have cash machines, and the post office, marked 〒, is also a bank. You can pay by card in most shops: ask <b>カードで払えますか</b> (kaado de haraemasu ka).</p>`, [
    L('At the bank', [
      ['銀行', 'ぎんこう', 'bank'],
      ['口座', 'こうざ', 'account (bank)', 'account', 'bank account'],
      ['お金', 'おかね', 'money', 'cash'],
      ['下ろす', 'おろす', 'to withdraw (money)', 'withdraw', 'take out'],
      ['払う', 'はらう', 'to pay', 'pay'],
      ['両替', 'りょうがえ', 'currency exchange / changing money', 'exchange', 'currency exchange', 'change money'],
      ['カード', 'カード', 'card', 'credit card'],
    ], [
      ['口座|を|開きたいんですが。', 'こうざ|を|ひらきたいんですが。', 'I would like to open an account.', 'I would like to open a bank account.', 'I want to open a bank account.'],
      ['コンビニ|で|お金|を|下ろしました。', 'コンビニ|で|おかね|を|おろしました。', 'I withdrew money at a convenience store.', 'I took out money at the convenience store.', 'I got some cash out at the convenience store.'],
      ['ドル|を|円|に|両替したいんですが。', 'ドル|を|えん|に|りょうがえしたいんですが。', 'I would like to change dollars into yen.', 'I would like to exchange dollars for yen.', 'I want to change dollars into yen.'],
      ['カード|で|払えます|か。', 'カード|で|はらえます|か。', 'Can I pay by card?', 'Can I pay with a card?', 'Do you take cards?'],
      ['暗証番号|を|入れてください。', 'あんしょうばんごう|を|いれてください。', 'Please enter your PIN.', 'Enter your PIN, please.', 'Please enter your PIN number.'],
      ['銀行|は|三時|に|閉まります。', 'ぎんこう|は|さんじ|に|しまります。', 'The bank closes at three.', "The bank closes at three o'clock.", 'Banks close at three.'],
    ]),
    L('At the post office', [
      ['郵便局', 'ゆうびんきょく', 'post office'],
      ['手紙', 'てがみ', 'letter'],
      ['荷物', 'にもつ', 'parcel / luggage', 'parcel', 'package', 'luggage', 'baggage'],
      ['切手', 'きって', 'stamp', 'stamps', 'postage stamp'],
      ['住所', 'じゅうしょ', 'address'],
      ['届く', 'とどく', 'to arrive / to be delivered', 'be delivered', 'reach'],
      ['出す', 'だす', 'to send / to post / to take out', 'post', 'mail', 'take out', 'hand in'],
    ], [
      ['郵便局|で|切手|を|買いました。', 'ゆうびんきょく|で|きって|を|かいました。', 'I bought stamps at the post office.', 'I bought a stamp at the post office.'],
      ['この|荷物|を|イギリス|に|送りたいんですが。', 'この|にもつ|を|イギリス|に|おくりたいんですが。', 'I would like to send this parcel to Britain.', 'I would like to send this package to the UK.', 'I want to send this parcel to England.', 'I would like to send this parcel to England.'],
      ['ここ|に|住所|と|名前|を|書いてください。', 'ここ|に|じゅうしょ|と|なまえ|を|かいてください。', 'Please write your address and name here.', 'Please write your name and address here.', 'Write your name and address here, please.'],
      ['いつ|届きます|か。', 'いつ|とどきます|か。', 'When will it arrive?', 'When will it be delivered?', 'When does it arrive?'],
      ['祖母|に|手紙|を|出しました。', 'そぼ|に|てがみ|を|だしました。', 'I sent a letter to my grandmother.', 'I posted a letter to my grandmother.', 'I mailed a letter to my grandma.', 'I sent my grandmother a letter.'],
      ['航空便|で|お願いします。', 'こうくうびん|で|おねがいします。', 'By airmail, please.', 'Airmail, please.', 'I would like to send it by airmail.'],
    ]),
    L('Repairs', [
      ['壊れる', 'こわれる', 'to break / to break down', 'break', 'break down', 'be broken'],
      ['直す', 'なおす', 'to fix / to repair', 'fix', 'repair', 'correct'],
      ['修理', 'しゅうり', 'repair / repairs', 'repair', 'repairs'],
      ['動く', 'うごく', 'to move / to work (machines)', 'move', 'work', 'run'],
      ['電気', 'でんき', 'electricity / light', 'electricity', 'light', 'lights', 'power'],
      ['洗濯機', 'せんたくき', 'washing machine'],
      ['頼む', 'たのむ', 'to ask (a favour) / to order', 'ask', 'request', 'order'],
    ], [
      ['洗濯機|が|壊れました。', 'せんたくき|が|こわれました。', 'The washing machine is broken.', 'The washing machine has broken down.', 'The washing machine broke.'],
      ['エアコン|が|動きません。', 'エアコン|が|うごきません。', 'The air conditioner does not work.', 'The air conditioning is not working.', 'The air conditioner is not working.'],
      ['自転車|を|直してもらいました。', 'じてんしゃ|を|なおしてもらいました。', 'I had my bicycle fixed.', 'I got my bike repaired.', 'I had my bike fixed.', 'Someone fixed my bike for me.'],
      ['修理|に|いくら|かかります|か。', 'しゅうり|に|いくら|かかります|か。', 'How much will the repair cost?', 'How much does the repair cost?', 'How much is it to repair?'],
      ['電気|が|つきません。', 'でんき|が|つきません。', 'The light will not come on.', 'The light does not come on.', 'The lights do not work.', 'The light does not turn on.'],
      ['大家さん|に|修理|を|頼みました。', 'おおやさん|に|しゅうり|を|たのみました。', 'I asked the landlord to repair it.', 'I asked my landlord for a repair.', 'I asked the landlady to fix it.', 'I asked the landlord to fix it.'],
    ]),
  ], { title: '郵便局で', lines: [
    ['局員', '次|の|方、|どうぞ。', 'つぎ|の|かた、|どうぞ。', 'Next, please.'],
    ['マリア', 'この|荷物|を|スペイン|に|送りたいんですが。', 'この|にもつ|を|スペイン|に|おくりたいんですが。', 'I would like to send this parcel to Spain.'],
    ['局員', '航空便|と|船便|が|あります。|航空便|は|一週間|ぐらい|です。', 'こうくうびん|と|ふなびん|が|あります。|こうくうびん|は|いっしゅうかん|ぐらい|です。', 'There is airmail and sea mail. Airmail takes about a week.'],
    ['マリア', '船便|は？', 'ふなびん|は？', 'And sea mail?'],
    ['局員', '二か月|ぐらい|かかります。|でも、|安い|です|よ。', 'にかげつ|ぐらい|かかります。|でも、|やすい|です|よ。', 'It takes about two months. But it is cheaper.'],
    ['マリア', '母|の|誕生日|の|プレゼント|です|から、|航空便|で|お願いします。', 'はは|の|たんじょうび|の|プレゼント|です|から、|こうくうびん|で|おねがいします。', 'It is a birthday present for my mother, so airmail, please.'],
  ], q: [['Where is Maria sending the parcel?', ['Spain', 'Britain', 'America']], ['Why does Maria choose airmail?', ['It is a birthday present', 'It is cheaper', 'Sea mail is not possible']]] }),

  U('Cooking', 'The market, recipes and the kitchen', `
    <h3>Doing things in order: て and てから</h3>
    <p>The て form joins actions in the order they happen: <b>油を入れて、肉を焼きます</b> (abura o irete, niku o yakimasu) = put in the oil and fry the meat. <b>てから</b> (te kara) stresses “after”: <b>洗ってから切ります</b> = wash it, and only then cut it.</p>
    <h3>Adjectives as adverbs</h3>
    <p>An い-adjective swaps い for <b>く</b>: <b>小さい → 小さく切ります</b> (chiisaku kirimasu) = cut it small, <b>安い → 安く</b> = cheaply. A な-adjective takes <b>に</b>: <b>きれいに</b> = neatly.</p>
    <h3>Counting small things: 個</h3>
    <p><b>個</b> (ko) counts eggs, apples and other small round things: <b>一個</b> (ikko), <b>三個</b> (sanko), <b>十個</b> (jukko). The native counters <b>一つ, 二つ</b> also work up to ten.</p>
    <h3>Offering help: ましょうか</h3>
    <p><b>洗いましょうか</b> (araimashou ka) = shall I wash them? A short <b>お願いします</b> accepts the offer.</p>
    <h3>Hot and cold</h3>
    <p>Weather is <b>暑い / 寒い</b>; things you touch, eat or drink are <b>熱い</b> (atsui) and <b>冷たい</b> (tsumetai).</p>`, [
    L('At the market', [
      ['果物', 'くだもの', 'fruit'],
      ['りんご', 'りんご', 'apple'],
      ['卵', 'たまご', 'egg / eggs', 'egg', 'eggs'],
      ['新鮮', 'しんせん', 'fresh'],
      ['売る', 'うる', 'to sell', 'sell'],
      ['米', 'こめ', 'rice (uncooked)', 'uncooked rice'],
      ['値段', 'ねだん', 'price', 'cost'],
    ], [
      ['この|りんご|は|一個|いくら|です|か。', 'この|りんご|は|いっこ|いくら|です|か。', 'How much is one of these apples?', 'How much are these apples each?', 'How much is one apple?'],
      ['卵|を|十個|ください。', 'たまご|を|じゅっこ|ください。', 'Ten eggs, please.', 'I would like ten eggs, please.', 'Can I have ten eggs, please?'],
      ['ここ|の|魚|は|とても|新鮮|です。', 'ここ|の|さかな|は|とても|しんせん|です。', 'The fish here is very fresh.', 'The fish here is really fresh.'],
      ['あの|店|で|は|果物|を|安く|売っています。', 'あの|みせ|で|は|くだもの|を|やすく|うっています。', 'That shop sells fruit cheaply.', 'Fruit is cheap at that shop.', 'That store sells fruit cheaply.'],
      ['米|を|五キロ|買いました。', 'こめ|を|ごキロ|かいました。', 'I bought five kilos of rice.', 'I bought five kilograms of rice.'],
      ['野菜|の|値段|が|上がりました。', 'やさい|の|ねだん|が|あがりました。', 'Vegetable prices have gone up.', 'The price of vegetables has gone up.', 'Vegetable prices went up.'],
    ]),
    L('A recipe', [
      ['切る', 'きる', 'to cut', 'cut', 'chop'],
      ['入れる', 'いれる', 'to put in', 'put in', 'add', 'enter'],
      ['混ぜる', 'まぜる', 'to mix', 'mix', 'stir'],
      ['焼く', 'やく', 'to grill / to bake / to fry', 'grill', 'bake', 'fry', 'roast'],
      ['塩', 'しお', 'salt'],
      ['砂糖', 'さとう', 'sugar'],
      ['油', 'あぶら', 'oil', 'cooking oil'],
    ], [
      ['玉ねぎ|を|小さく|切ってください。', 'たまねぎ|を|ちいさく|きってください。', 'Please cut the onion into small pieces.', 'Cut the onion into small pieces.', 'Please chop the onion finely.', 'Chop the onion finely.'],
      ['卵|と|砂糖|を|よく|混ぜます。', 'たまご|と|さとう|を|よく|まぜます。', 'Mix the eggs and sugar well.', 'Mix the egg and the sugar well.', 'You mix the eggs and sugar well.'],
      ['塩|を|少し|入れてください。', 'しお|を|すこし|いれてください。', 'Please add a little salt.', 'Put in a little salt.', 'Add a little salt, please.'],
      ['フライパン|に|油|を|入れて、|肉|を|焼きます。', 'フライパン|に|あぶら|を|いれて、|にく|を|やきます。', 'Put oil in the frying pan and fry the meat.', 'Put some oil in the pan and cook the meat.', 'You put oil in the frying pan and fry the meat.'],
      ['野菜|を|洗ってから|切ります。', 'やさい|を|あらってから|きります。', 'Wash the vegetables before you cut them.', 'Wash the vegetables and then cut them.', 'I wash the vegetables and then cut them.', 'Cut the vegetables after washing them.'],
      ['オーブン|で|二十分|焼きます。', 'オーブン|で|にじゅっぷん|やきます。', 'Bake it in the oven for twenty minutes.', 'Bake in the oven for twenty minutes.', 'You bake it in the oven for twenty minutes.'],
    ]),
    L('In the kitchen', [
      ['冷蔵庫', 'れいぞうこ', 'fridge / refrigerator', 'fridge', 'refrigerator'],
      ['鍋', 'なべ', 'pot / saucepan / hotpot', 'pot', 'saucepan', 'pan', 'hotpot'],
      ['皿', 'さら', 'plate / dish', 'plate', 'plates', 'dishes'],
      ['箸', 'はし', 'chopsticks'],
      ['洗う', 'あらう', 'to wash', 'wash'],
      ['冷たい', 'つめたい', 'cold (to the touch)', 'cold', 'chilled'],
      ['熱い', 'あつい', 'hot (to the touch)', 'hot'],
    ], [
      ['牛乳|は|冷蔵庫|に|入っています。', 'ぎゅうにゅう|は|れいぞうこ|に|はいっています。', 'The milk is in the fridge.', 'The milk is in the refrigerator.'],
      ['鍋|に|水|を|入れてください。', 'なべ|に|みず|を|いれてください。', 'Please put water in the pot.', 'Please put some water in the pan.', 'Put water in the saucepan, please.'],
      ['お皿|を|洗いましょうか。', 'おさら|を|あらいましょうか。', 'Shall I wash the dishes?', 'Shall I do the dishes?', 'Shall I wash the plates?'],
      ['冷たい|飲み物|が|欲しい|です。', 'つめたい|のみもの|が|ほしい|です。', 'I want a cold drink.', 'I would like a cold drink.'],
      ['熱い|から|気をつけてください。', 'あつい|から|きをつけてください。', 'It is hot, so be careful.', 'Be careful, it is hot.', 'Careful, it is hot.'],
      ['箸|が|上手|です|ね。', 'はし|が|じょうず|です|ね。', 'You are good with chopsticks.', "You are good with chopsticks, aren't you?", 'You use chopsticks well.'],
    ]),
  ], { title: 'お好み焼きを作ろう', lines: [
    ['ゆき', '今日|は|お好み焼き|を|作りましょう。', 'きょう|は|おこのみやき|を|つくりましょう。', 'Let us make okonomiyaki today.'],
    ['ケン', 'いい|です|ね。|まず|何|を|します|か。', 'いい|です|ね。|まず|なに|を|します|か。', 'Great. What do we do first?'],
    ['ゆき', 'キャベツ|を|小さく|切ってください。', 'キャベツ|を|ちいさく|きってください。', 'Please cut the cabbage into small pieces.'],
    ['ケン', '切りました。|次|は？', 'きりました。|つぎ|は？', 'Done. What next?'],
    ['ゆき', '卵|と|小麦粉|と|水|を|よく|混ぜて、|キャベツ|を|入れます。', 'たまご|と|こむぎこ|と|みず|を|よく|まぜて、|キャベツ|を|いれます。', 'Mix the eggs, flour and water well, then add the cabbage.'],
    ['ケン', 'それから|フライパン|で|焼きます|ね。|おいしそう！', 'それから|フライパン|で|やきます|ね。|おいしそう！', 'And then we fry it in the pan, right? It looks delicious!'],
  ], q: [['What are they making?', ['Okonomiyaki', 'Curry', 'Ramen']], ['What does Ken cut?', ['Cabbage', 'Onions', 'Meat']]] }),

  U('Feelings', 'Emotions, opinions and giving reasons', `
    <h3>I think: と思います</h3>
    <p>Put a plain form before <b>と思います</b> (to omoimasu): <b>面白いと思います</b> = I think it is interesting, <b>雨が降ると思います</b> = I think it will rain. After a noun or a な-adjective add <b>だ</b>: <b>本当だと思います</b> = I think it is true.</p>
    <h3>Because: から and ので</h3>
    <p>Both follow the reason. <b>から</b> (kara) is direct; <b>ので</b> (node) sounds softer and is better for excuses and requests: <b>雨が降ったので、遅刻しました</b> = it rained, so I was late. A short answer to <b>どうして</b> (doushite, why) ends in <b>からです</b>: <b>アニメが好きだからです</b>.</p>
    <h3>Talking about feelings</h3>
    <p>Words like <b>嬉しい</b> (ureshii, happy) and <b>悲しい</b> (kanashii, sad) describe your own feelings. Nobody can know another person’s feelings for certain, so for others Japanese adds <b>そう</b> (looks …) or uses a verb: <b>母は心配しています</b> = my mother is worried.</p>
    <h3>Plain past among friends</h3>
    <p>Friends drop です and ます: <b>面白かった</b> (it was fun), <b>どうだった？</b> (how was it?), <b>思った</b> (I thought). Men often say <b>僕</b> (boku) for “I” in casual speech.</p>`, [
    L('Emotions', [
      ['嬉しい', 'うれしい', 'happy / glad', 'happy', 'glad', 'pleased'],
      ['悲しい', 'かなしい', 'sad'],
      ['怒る', 'おこる', 'to get angry', 'get angry', 'be angry'],
      ['寂しい', 'さびしい', 'lonely', 'sad (missing someone)'],
      ['心配', 'しんぱい', 'worry / worried', 'worry', 'worried', 'anxiety'],
      ['怖い', 'こわい', 'scary / afraid', 'scary', 'afraid', 'frightening', 'scared'],
      ['気持ち', 'きもち', 'feeling / feelings', 'feeling', 'feelings', 'mood'],
    ], [
      ['合格して、|とても|嬉しい|です。', 'ごうかくして、|とても|うれしい|です。', 'I passed, so I am very happy.', 'I am very happy that I passed.', 'I am really glad I passed.'],
      ['犬|が|死んで、|悲しかった|です。', 'いぬ|が|しんで、|かなしかった|です。', 'I was sad when my dog died.', 'My dog died and I was sad.', 'I was sad because my dog died.'],
      ['母|は|私|の|こと|を|心配しています。', 'はは|は|わたし|の|こと|を|しんぱいしています。', 'My mother is worried about me.', 'My mother worries about me.', 'My mum worries about me.', 'My mom is worried about me.'],
      ['父|は|すぐ|怒ります。', 'ちち|は|すぐ|おこります。', 'My father gets angry easily.', 'My dad gets angry quickly.', 'My father loses his temper easily.'],
      ['家族|に|会えなくて、|寂しい|です。', 'かぞく|に|あえなくて、|さびしい|です。', 'I miss my family.', 'I am lonely because I cannot see my family.', 'I feel lonely without my family.'],
      ['その|気持ち、|よく|分かります。', 'その|きもち、|よく|わかります。', 'I know exactly how you feel.', 'I understand how you feel.', 'I know that feeling well.'],
    ]),
    L('Opinions', [
      ['思う', 'おもう', 'to think', 'think', 'believe'],
      ['意見', 'いけん', 'opinion / view', 'opinion', 'view'],
      ['賛成', 'さんせい', 'agreement / in favour', 'agree', 'in favour', 'agreement'],
      ['反対', 'はんたい', 'opposition / against', 'against', 'opposed', 'disagree', 'opposite'],
      ['面白い', 'おもしろい', 'interesting / funny', 'interesting', 'funny', 'fun'],
      ['つまらない', 'つまらない', 'boring / dull', 'boring', 'dull'],
      ['本当', 'ほんとう', 'true / real', 'true', 'real', 'truth'],
    ], [
      ['この|映画|は|面白い|と|思います。', 'この|えいが|は|おもしろい|と|おもいます。', 'I think this film is interesting.', 'I think this movie is good.', 'I think this film is fun.', 'I find this movie interesting.'],
      ['田中さん|の|意見|は|どう|です|か。', 'たなかさん|の|いけん|は|どう|です|か。', 'What do you think, Mr Tanaka?', 'What do you think, Ms Tanaka?', 'What is your opinion, Mr Tanaka?', 'What is your opinion, Ms Tanaka?', "What is Mr Tanaka's opinion?"],
      ['その|考え|に|賛成|です。', 'その|かんがえ|に|さんせい|です。', 'I agree with that idea.', 'I am in favour of that idea.', 'I agree with that.'],
      ['私|は|その|計画|に|反対|です。', 'わたし|は|その|けいかく|に|はんたい|です。', 'I am against that plan.', 'I disagree with that plan.', 'I oppose that plan.', '~その計画には反対です。'],
      ['その|本|は|つまらなかった|です。', 'その|ほん|は|つまらなかった|です。', 'That book was boring.', 'The book was boring.'],
      ['本当|です|か。', 'ほんとう|です|か。', 'Really?', 'Is that true?', 'Is it true?', '~本当？'],
    ]),
    L('Reasons', [
      ['どうして', 'どうして', 'why / how come', 'why', 'how come'],
      ['理由', 'りゆう', 'reason'],
      ['ので', 'ので', 'because / so (soft)', 'because', 'so', 'since'],
      ['遅刻', 'ちこく', 'being late (for school, work)', 'lateness', 'being late'],
      ['説明', 'せつめい', 'explanation', 'explain'],
      ['例えば', 'たとえば', 'for example', 'for instance', 'e.g.'],
      ['必要', 'ひつよう', 'necessary / needed', 'necessary', 'needed', 'need', 'required'],
    ], [
      ['どうして|日本語|を|勉強しています|か。', 'どうして|にほんご|を|べんきょうしています|か。', 'Why are you studying Japanese?', 'Why do you study Japanese?', 'Why are you learning Japanese?'],
      ['アニメ|が|好き|だから|です。', 'アニメ|が|すき|だから|です。', 'Because I like anime.', 'It is because I like anime.', 'Because I love anime.'],
      ['雨|が|降った|ので、|遅刻しました。', 'あめ|が|ふった|ので、|ちこくしました。', 'I was late because it rained.', 'It rained, so I was late.', 'Because it rained, I was late.'],
      ['理由|を|説明してください。', 'りゆう|を|せつめいしてください。', 'Please explain the reason.', 'Please explain why.', 'Please tell me the reason.'],
      ['例えば、|すし|や|天ぷら|が|好き|です。', 'たとえば、|すし|や|てんぷら|が|すき|です。', 'For example, I like sushi and tempura.', 'I like sushi and tempura, for example.'],
      ['パスポート|が|必要|です。', 'パスポート|が|ひつよう|です。', 'You need a passport.', 'A passport is necessary.', 'A passport is required.', 'I need a passport.'],
    ]),
  ], { title: '映画の感想', lines: [
    ['ケン', '昨日|の|映画、|どう|だった？', 'きのう|の|えいが、|どう|だった？', 'How was the film yesterday?'],
    ['さくら', 'すごく|面白かった|よ。|最後|は|ちょっと|悲しかった|けど。', 'すごく|おもしろかった|よ。|さいご|は|ちょっと|かなしかった|けど。', 'It was really good. The ending was a bit sad, though.'],
    ['ケン', '本当？|僕|は|つまらない|と|思った。', 'ほんとう？|ぼく|は|つまらない|と|おもった。', 'Really? I thought it was boring.'],
    ['さくら', 'どうして？', 'どうして？', 'Why?'],
    ['ケン', '長すぎる|から。|三時間|も|あった|よ。', 'ながすぎる|から。|さんじかん|も|あった|よ。', 'Because it is far too long. It was three hours!'],
    ['さくら', 'そう|か。|でも、|私|は|また|見たい|な。', 'そう|か。|でも、|わたし|は|また|みたい|な。', 'I see. But I would like to see it again.'],
  ], q: [['What did Sakura think of the film?', ['It was really good', 'It was boring', 'It was scary']], ["Why didn't Ken like the film?", ['It was too long', 'It was too sad', 'It was too scary']]] }),

  U('Comparisons', 'Comparing people, places and things', `
    <h3>Comparing two things: より and のほう</h3>
    <p><b>AはBより…</b> = A is more … than B: <b>新幹線は飛行機より安いです</b> (shinkansen wa hikouki yori yasui desu). To ask which of two, say <b>AとBと、どちらが…ですか</b>; answer <b>Aのほうが…です</b> (A no hou ga … desu). Japanese adjectives do not change for “more”: 安い is both cheap and cheaper.</p>
    <h3>The most: 一番</h3>
    <p><b>一番</b> (ichiban, number one) makes a superlative: <b>日本で一番高い山</b> = the highest mountain in Japan. Within a group, use <b>…の中で</b>: <b>果物の中で何が一番好きですか</b>.</p>
    <h3>な-adjectives</h3>
    <p><b>静か</b> (shizuka), <b>便利</b> (benri), <b>有名</b> (yuumei), <b>にぎやか</b> (nigiyaka) need <b>な</b> before a noun: <b>静かな町</b>. Careful: <b>きれい</b> looks like an い-adjective but takes な too: <b>きれいな町</b>.</p>
    <h3>Linking adjectives</h3>
    <p>To say “… and …”, an い-adjective ends in <b>くて</b>: <b>小さくて静かです</b> = small and quiet. A な-adjective or noun takes <b>で</b>: <b>静かできれいです</b>.</p>`, [
    L('More and less', [
      ['より', 'より', 'than'],
      ['もっと', 'もっと', 'more'],
      ['同じ', 'おなじ', 'same', 'the same'],
      ['違う', 'ちがう', 'to be different / to be wrong', 'be different', 'different', 'wrong'],
      ['重い', 'おもい', 'heavy'],
      ['軽い', 'かるい', 'light (not heavy)', 'light'],
      ['速い', 'はやい', 'fast / quick', 'fast', 'quick'],
    ], [
      ['新幹線|は|飛行機|より|安い|です。', 'しんかんせん|は|ひこうき|より|やすい|です。', 'The Shinkansen is cheaper than the plane.', 'The bullet train is cheaper than the plane.', 'The bullet train is cheaper than flying.'],
      ['犬|と|猫|と、|どちら|が|好き|です|か。', 'いぬ|と|ねこ|と、|どちら|が|すき|です|か。', 'Which do you like better, dogs or cats?', 'Do you prefer dogs or cats?', 'Which do you prefer, dogs or cats?'],
      ['猫|の|ほう|が|好き|です。', 'ねこ|の|ほう|が|すき|です。', 'I like cats better.', 'I prefer cats.', 'I like cats more.'],
      ['もっと|ゆっくり|話してください。', 'もっと|ゆっくり|はなしてください。', 'Please speak more slowly.', 'Could you speak more slowly, please?', 'Speak more slowly, please.'],
      ['私|と|姉|は|同じ|大学|です。', 'わたし|と|あね|は|おなじ|だいがく|です。', 'My sister and I go to the same university.', 'My older sister and I are at the same university.', 'My sister and I are at the same university.'],
      ['この|かばん|は|見た目|より|軽い|です。', 'この|かばん|は|みため|より|かるい|です。', 'This bag is lighter than it looks.', 'This bag is lighter than it appears.'],
    ]),
    L('The best', [
      ['一番', 'いちばん', 'the most / number one / best', 'the most', 'number one', 'best', 'most'],
      ['世界', 'せかい', 'world', 'the world'],
      ['中', 'なか', 'inside / among / in', 'inside', 'among', 'in', 'middle'],
      ['人気', 'にんき', 'popularity / popular', 'popularity', 'popular'],
      ['最高', 'さいこう', 'the best / great / amazing', 'the best', 'great', 'amazing', 'awesome'],
      ['簡単', 'かんたん', 'easy / simple', 'easy', 'simple'],
      ['難しい', 'むずかしい', 'difficult / hard', 'difficult', 'hard'],
    ], [
      ['富士山|は|日本|で|一番|高い|山|です。', 'ふじさん|は|にほん|で|いちばん|たかい|やま|です。', 'Mount Fuji is the highest mountain in Japan.', 'Mt Fuji is the highest mountain in Japan.', 'Mount Fuji is the tallest mountain in Japan.'],
      ['果物|の|中|で|何|が|一番|好き|です|か。', 'くだもの|の|なか|で|なに|が|いちばん|すき|です|か。', 'What fruit do you like best?', 'Which fruit do you like the most?', 'What is your favourite fruit?'],
      ['この|店|は|ラーメン|が|一番|人気|です。', 'この|みせ|は|ラーメン|が|いちばん|にんき|です。', 'The ramen is the most popular dish at this restaurant.', "The ramen is this shop's most popular dish.", 'Ramen is the most popular thing at this shop.'],
      ['日本語|は|難しい|です|が、|面白い|です。', 'にほんご|は|むずかしい|です|が、|おもしろい|です。', 'Japanese is difficult, but it is interesting.', 'Japanese is hard but interesting.', 'Japanese is difficult but fun.'],
      ['世界|で|一番|好き|な|町|は|京都|です。', 'せかい|で|いちばん|すき|な|まち|は|きょうと|です。', 'My favourite city in the world is Kyoto.', 'Kyoto is my favourite city in the world.', 'My favourite town in the world is Kyoto.'],
      ['この|旅行|は|最高|でした！', 'この|りょこう|は|さいこう|でした！', 'This trip was the best!', 'This trip was amazing!', 'This trip was great!', 'This was the best trip!'],
    ]),
    L('Describing places', [
      ['町', 'まち', 'town / city', 'town', 'city', 'neighbourhood'],
      ['静か', 'しずか', 'quiet', 'calm', 'peaceful'],
      ['にぎやか', 'にぎやか', 'lively / busy (with people)', 'lively', 'busy', 'bustling'],
      ['便利', 'べんり', 'convenient / handy', 'convenient', 'handy'],
      ['不便', 'ふべん', 'inconvenient'],
      ['広い', 'ひろい', 'spacious / wide', 'spacious', 'wide', 'big', 'roomy'],
      ['狭い', 'せまい', 'cramped / narrow / small (space)', 'cramped', 'narrow', 'small'],
    ], [
      ['私|の|町|は|小さくて|静か|です。', 'わたし|の|まち|は|ちいさくて|しずか|です。', 'My town is small and quiet.', 'My town is quiet and small.'],
      ['大阪|は|にぎやか|な|町|です。', 'おおさか|は|にぎやか|な|まち|です。', 'Osaka is a lively city.', 'Osaka is a lively town.', 'Osaka is a bustling city.'],
      ['駅|に|近くて|便利|です。', 'えき|に|ちかくて|べんり|です。', 'It is near the station, so it is convenient.', 'It is close to the station and convenient.', 'It is convenient because it is near the station.'],
      ['田舎|は|車|が|ない|と|不便|です。', 'いなか|は|くるま|が|ない|と|ふべん|です。', 'In the countryside it is inconvenient without a car.', 'The countryside is inconvenient if you do not have a car.', 'Without a car, the countryside is inconvenient.'],
      ['東京|の|アパート|は|狭い|です。', 'とうきょう|の|アパート|は|せまい|です。', 'Flats in Tokyo are small.', 'Apartments in Tokyo are small.', 'Tokyo apartments are cramped.', 'Flats in Tokyo are cramped.'],
      ['この|公園|は|広くて|きれい|です|ね。', 'この|こうえん|は|ひろくて|きれい|です|ね。', "This park is big and beautiful, isn't it?", 'This park is spacious and beautiful.', 'This park is big and nice.'],
    ]),
  ], { title: '東京と大阪', lines: [
    ['エマ', '東京|と|大阪|と、|どちら|が|好き|です|か。', 'とうきょう|と|おおさか|と、|どちら|が|すき|です|か。', 'Which do you like better, Tokyo or Osaka?'],
    ['ケン', '大阪|の|ほう|が|好き|です。|人|が|親切|です|から。', 'おおさか|の|ほう|が|すき|です。|ひと|が|しんせつ|です|から。', 'I like Osaka better, because the people are friendly.'],
    ['エマ', 'でも、|東京|の|ほう|が|便利|でしょう？', 'でも、|とうきょう|の|ほう|が|べんり|でしょう？', 'But Tokyo is more convenient, right?'],
    ['ケン', 'そう|です|ね。|でも、|東京|は|大阪|より|家賃|が|高い|です。', 'そう|です|ね。|でも、|とうきょう|は|おおさか|より|やちん|が|たかい|です。', 'That is true. But rent in Tokyo is higher than in Osaka.'],
    ['エマ', '食べ物|は|どう|です|か。', 'たべもの|は|どう|です|か。', 'What about the food?'],
    ['ケン', 'もちろん|大阪|が|一番|です！|たこ焼き|は|最高|です|よ。', 'もちろん|おおさか|が|いちばん|です！|たこやき|は|さいこう|です|よ。', 'Osaka is the best, of course! The takoyaki is amazing.'],
  ], q: [['Which city does Ken prefer?', ['Osaka', 'Tokyo', 'Kyoto']], ['What is more expensive in Tokyo?', ['Rent', 'Food', 'Trains']]] }),

  U('Nature', 'Animals, landscapes and the environment', `
    <h3>The plain past: the た form</h3>
    <p>Make the て form and change て to た (で to だ): <b>見て → 見た</b> (mita), <b>登って → 登った</b> (nobotta), <b>泳いで → 泳いだ</b> (oyoida), <b>して → した</b>. It is the plain version of ました.</p>
    <h3>Have you ever …? たことがあります</h3>
    <p>The た form + <b>ことがあります</b> talks about experience: <b>富士山に登ったことがあります</b> (Fujisan ni nobotta koto ga arimasu) = I have climbed Mount Fuji. Ask with <b>…ことがありますか</b>; answer “never” with <b>ありません</b>.</p>
    <h3>Verbs as nouns: こと</h3>
    <p><b>こと</b> (koto, thing) turns a verb into a noun phrase: <b>環境を守ることは大切です</b> (kankyou o mamoru koto wa taisetsu desu) = protecting the environment is important.</p>
    <h3>Rubbish rules</h3>
    <p>Japanese towns sort rubbish strictly: <b>燃えるごみ</b> (moeru gomi, burnable), <b>燃えないごみ</b> (non-burnable), bottles and cans, each on its own day. There are few public bins, so people take their rubbish home.</p>`, [
    L('Animals', [
      ['動物', 'どうぶつ', 'animal', 'animals'],
      ['鳥', 'とり', 'bird', 'birds'],
      ['馬', 'うま', 'horse'],
      ['牛', 'うし', 'cow / cattle', 'cow', 'cattle', 'cows'],
      ['虫', 'むし', 'insect / bug', 'insect', 'bug', 'insects', 'bugs'],
      ['動物園', 'どうぶつえん', 'zoo'],
      ['飼う', 'かう', 'to keep (an animal)', 'keep', 'have (a pet)', 'raise'],
    ], [
      ['どんな|動物|が|好き|です|か。', 'どんな|どうぶつ|が|すき|です|か。', 'What animals do you like?', 'What kind of animals do you like?', 'Which animals do you like?'],
      ['ペット|を|飼っています|か。', 'ペット|を|かっています|か。', 'Do you have a pet?', 'Do you have any pets?', 'Do you keep a pet?'],
      ['週末|に|動物園|へ|行きました。', 'しゅうまつ|に|どうぶつえん|へ|いきました。', 'I went to the zoo at the weekend.', 'We went to the zoo at the weekend.', 'I went to the zoo on the weekend.'],
      ['馬|に|乗った|こと|が|あります|か。', 'うま|に|のった|こと|が|あります|か。', 'Have you ever ridden a horse?', 'Have you ever been on a horse?'],
      ['朝|から|鳥|が|鳴いています。', 'あさ|から|とり|が|ないています。', 'The birds have been singing since the morning.', 'Birds have been singing since this morning.', 'The birds are singing this morning.'],
      ['夏|は|虫|が|多い|です。', 'なつ|は|むし|が|おおい|です。', 'There are lots of insects in summer.', 'There are a lot of bugs in summer.', 'There are many insects in summer.'],
    ]),
    L('Landscapes', [
      ['山', 'やま', 'mountain', 'mountains', 'hill'],
      ['川', 'かわ', 'river'],
      ['湖', 'みずうみ', 'lake'],
      ['森', 'もり', 'forest / woods', 'forest', 'woods'],
      ['島', 'しま', 'island'],
      ['景色', 'けしき', 'scenery / view', 'scenery', 'view', 'landscape'],
      ['自然', 'しぜん', 'nature', 'natural'],
    ], [
      ['富士山|に|登った|こと|が|あります。', 'ふじさん|に|のぼった|こと|が|あります。', 'I have climbed Mount Fuji.', 'I have climbed Mt Fuji.', 'I have been up Mount Fuji.'],
      ['この|川|で|泳いで|は|いけません。', 'この|かわ|で|およいで|は|いけません。', 'You must not swim in this river.', 'Swimming is not allowed in this river.', 'You cannot swim in this river.'],
      ['湖|の|周り|を|散歩しました。', 'みずうみ|の|まわり|を|さんぽしました。', 'I took a walk around the lake.', 'I walked around the lake.', 'We went for a walk around the lake.'],
      ['山|の|上|から|の|景色|は|すばらしい|です。', 'やま|の|うえ|から|の|けしき|は|すばらしい|です。', 'The view from the top of the mountain is wonderful.', 'The view from the mountaintop is amazing.', 'The scenery from the top of the mountain is wonderful.'],
      ['日本|に|は|島|が|たくさん|あります。', 'にほん|に|は|しま|が|たくさん|あります。', 'There are many islands in Japan.', 'Japan has a lot of islands.', 'Japan has many islands.'],
      ['森|の|中|は|静か|で|気持ち|が|いい|です。', 'もり|の|なか|は|しずか|で|きもち|が|いい|です。', 'It is quiet and pleasant in the forest.', 'The forest is quiet and lovely.', 'It is quiet and nice in the forest.'],
    ]),
    L('The environment', [
      ['環境', 'かんきょう', 'environment', 'the environment'],
      ['ごみ', 'ごみ', 'rubbish / garbage', 'rubbish', 'garbage', 'trash', 'litter'],
      ['捨てる', 'すてる', 'to throw away', 'throw away', 'throw out', 'dump'],
      ['分ける', 'わける', 'to separate / to divide / to sort', 'separate', 'divide', 'sort', 'share'],
      ['空気', 'くうき', 'air', 'atmosphere'],
      ['汚い', 'きたない', 'dirty', 'polluted', 'messy'],
      ['守る', 'まもる', 'to protect / to keep (a rule)', 'protect', 'keep', 'defend', 'obey'],
    ], [
      ['ごみ|を|分けて|捨ててください。', 'ごみ|を|わけて|すててください。', 'Please sort your rubbish before you throw it away.', 'Please separate the garbage when you throw it out.', 'Please sort the rubbish and throw it away.'],
      ['燃える|ごみ|は|月曜日|と|木曜日|です。', 'もえる|ごみ|は|げつようび|と|もくようび|です。', 'Burnable rubbish goes out on Mondays and Thursdays.', 'Burnable garbage is collected on Mondays and Thursdays.', 'Burnable rubbish is on Monday and Thursday.'],
      ['町|の|空気|は|少し|汚い|です。', 'まち|の|くうき|は|すこし|きたない|です。', 'The air in the city is a bit dirty.', 'The city air is a little polluted.', 'The air in town is a bit dirty.'],
      ['環境|を|守る|こと|は|大切|です。', 'かんきょう|を|まもる|こと|は|たいせつ|です。', 'Protecting the environment is important.', 'It is important to protect the environment.'],
      ['ペットボトル|は|ここ|に|捨ててください。', 'ペットボトル|は|ここ|に|すててください。', 'Please throw plastic bottles away here.', 'Please put plastic bottles here.', 'Plastic bottles go here, please.'],
      ['道|に|ごみ|を|捨てて|は|いけません。', 'みち|に|ごみ|を|すてて|は|いけません。', 'You must not throw rubbish in the street.', 'You must not drop litter in the street.', 'Do not throw garbage on the street.'],
    ]),
  ], { title: '山の上で', lines: [
    ['トム', 'この|山|に|登った|こと|が|あります|か。', 'この|やま|に|のぼった|こと|が|あります|か。', 'Have you ever climbed this mountain?'],
    ['ゆき', 'はい、|子供|の|時|に|一度。|上|から|の|景色|が|最高|です|よ。', 'はい、|こども|の|とき|に|いちど。|うえ|から|の|けしき|が|さいこう|です|よ。', 'Yes, once, when I was a child. The view from the top is amazing.'],
    ['トム', 'あ、|鳥|が|います！|きれい|です|ね。', 'あ、|とり|が|います！|きれい|です|ね。', 'Oh, there is a bird! It is beautiful.'],
    ['ゆき', 'ここ|は|自然|が|たくさん|残っています。', 'ここ|は|しぜん|が|たくさん|のこっています。', 'There is still a lot of nature here.'],
    ['トム', 'あれ、|道|に|ごみ|が|あります。', 'あれ、|みち|に|ごみ|が|あります。', 'Huh, there is rubbish on the path.'],
    ['ゆき', '持って帰りましょう。|山|を|きれい|に|しましょう。', 'もってかえりましょう。|やま|を|きれい|に|しましょう。', 'Let us take it home with us. Let us keep the mountain clean.'],
  ], q: [['When did Yuki climb the mountain before?', ['When she was a child', 'Last week', 'Never']], ['What do they do with the rubbish?', ['Take it home', 'Leave it there', 'Burn it']]] }),

  U('Technology', 'Phones, the internet and the news', `
    <h3>Can: the potential form</h3>
    <p>For u-verbs, change the last sound to the e-row and add る: <b>読む → 読める</b> (yomeru), <b>話す → 話せる</b> (hanaseru), <b>使う → 使える</b> (tsukaeru). For -eる / -iる verbs, add られる: <b>見る → 見られる</b> (mirareru; in speech often 見れる). <b>する → できる</b>, <b>来る → 来られる</b>. The thing you can do usually takes <b>が</b>: <b>日本語が話せます</b>.</p>
    <h3>How to: 方</h3>
    <p>The ます stem + <b>方</b> (kata) = the way of doing it: <b>使い方</b> (tsukaikata) = how to use, <b>読み方</b> = how to read.</p>
    <h3>Stopping and starting: なくなる and ようになる</h3>
    <p><b>動かなくなりました</b> (ugokanaku narimashita) = it stopped working. <b>話せるようになりました</b> (hanaseru you ni narimashita) = I have become able to speak.</p>
    <h3>Whenever: と</h3>
    <p>A plain verb + <b>と</b> (to) gives an automatic result: <b>ここを押すと、写真が見られる</b> = if you press here, you can see the photos.</p>
    <h3>Phone manners</h3>
    <p>On trains people do not talk on the phone; phones are put on silent, <b>マナーモード</b> (manaa moodo), “manners mode”.</p>`, [
    L('The phone', [
      ['スマホ', 'スマホ', 'smartphone', 'mobile phone', 'phone', 'cell phone'],
      ['番号', 'ばんごう', 'number (phone, room)', 'number'],
      ['かける', 'かける', 'to make (a phone call)', 'call', 'phone', 'make a call'],
      ['電池', 'でんち', 'battery', 'batteries'],
      ['充電', 'じゅうでん', 'charging (a battery)', 'charging', 'charge'],
      ['使う', 'つかう', 'to use', 'use'],
      ['アプリ', 'アプリ', 'app', 'application'],
    ], [
      ['電話|番号|を|教えてください。', 'でんわ|ばんごう|を|おしえてください。', 'Please tell me your phone number.', 'Could you give me your phone number?', 'Can I have your phone number?'],
      ['後|で|電話|を|かけます。', 'あと|で|でんわ|を|かけます。', 'I will call you later.', 'I will phone you later.', 'I will give you a call later.'],
      ['スマホ|の|電池|が|切れそう|です。', 'スマホ|の|でんち|が|きれそう|です。', 'My phone battery is about to die.', 'My phone is about to run out of battery.', 'My phone battery is nearly dead.'],
      ['ここ|で|充電|できます|か。', 'ここ|で|じゅうでん|できます|か。', 'Can I charge my phone here?', 'Can I charge it here?'],
      ['この|アプリ|の|使い方|が|分かりません。', 'この|アプリ|の|つかいかた|が|わかりません。', 'I do not know how to use this app.', 'I do not understand how to use this app.', 'I cannot work out how to use this app.'],
      ['電車|の|中|で|は|電話|で|話さないでください。', 'でんしゃ|の|なか|で|は|でんわ|で|はなさないでください。', 'Please do not talk on the phone on the train.', 'Please do not make phone calls on the train.', 'Do not talk on your phone on the train, please.'],
    ]),
    L('The internet', [
      ['インターネット', 'インターネット', 'internet', 'the internet', 'web'],
      ['パソコン', 'パソコン', 'computer / PC', 'computer', 'PC', 'laptop'],
      ['検索', 'けんさく', 'search (online)', 'search', 'searching'],
      ['ダウンロード', 'ダウンロード', 'download'],
      ['パスワード', 'パスワード', 'password'],
      ['サイト', 'サイト', 'website / site', 'website', 'site', 'web page'],
      ['安全', 'あんぜん', 'safe / safety', 'safe', 'safety', 'secure'],
    ], [
      ['インターネット|で|何でも|調べられます。', 'インターネット|で|なんでも|しらべられます。', 'You can look up anything on the internet.', 'You can find out anything online.', 'You can search for anything on the internet.'],
      ['パソコン|が|急に|動かなくなりました。', 'パソコン|が|きゅうに|うごかなくなりました。', 'My computer suddenly stopped working.', 'My PC suddenly stopped working.', 'The computer suddenly stopped working.'],
      ['パスワード|を|忘れました。', 'パスワード|を|わすれました。', 'I have forgotten my password.', 'I forgot my password.', 'I forgot the password.'],
      ['この|サイト|は|安全|です|か。', 'この|サイト|は|あんぜん|です|か。', 'Is this website safe?', 'Is this site safe?'],
      ['アプリ|を|ダウンロードしました。', 'アプリ|を|ダウンロードしました。', 'I downloaded the app.', 'I have downloaded the app.', 'I downloaded an app.'],
      ['ネット|で|レストラン|を|検索しました。', 'ネット|で|レストラン|を|けんさくしました。', 'I searched for restaurants online.', 'I looked up restaurants on the internet.', 'I searched for a restaurant online.'],
    ]),
    L('The news', [
      ['ニュース', 'ニュース', 'news', 'the news'],
      ['新聞', 'しんぶん', 'newspaper', 'paper'],
      ['記事', 'きじ', 'article', 'news story'],
      ['政治', 'せいじ', 'politics', 'government'],
      ['選挙', 'せんきょ', 'election'],
      ['知る', 'しる', 'to know / to find out', 'know', 'find out', 'learn'],
      ['情報', 'じょうほう', 'information', 'info', 'news'],
    ], [
      ['毎朝|ネット|で|ニュース|を|見ます。', 'まいあさ|ネット|で|ニュース|を|みます。', 'I check the news online every morning.', 'I read the news on the internet every morning.', 'Every morning I look at the news online.'],
      ['最近|は|新聞|を|読む|人|が|少ない|です。', 'さいきん|は|しんぶん|を|よむ|ひと|が|すくない|です。', 'These days few people read newspapers.', 'Not many people read newspapers these days.', 'These days not many people read the paper.'],
      ['この|記事|は|面白い|です|よ。', 'この|きじ|は|おもしろい|です|よ。', 'This article is interesting.', 'This is an interesting article.'],
      ['来月|選挙|が|あります。', 'らいげつ|せんきょ|が|あります。', 'There is an election next month.', 'There will be an election next month.'],
      ['政治|に|は|あまり|興味|が|ありません。', 'せいじ|に|は|あまり|きょうみ|が|ありません。', 'I am not very interested in politics.', 'I do not have much interest in politics.', 'I am not really interested in politics.'],
      ['その|ニュース|を|知っています|か。', 'その|ニュース|を|しっています|か。', 'Have you heard that news?', 'Do you know about that news?', 'Did you hear that news?'],
    ]),
  ], { title: 'おばあちゃんのスマホ', lines: [
    ['おばあちゃん', 'ケン、|この|スマホ|の|使い方|が|分からない|の。', 'ケン、|この|スマホ|の|つかいかた|が|わからない|の。', 'Ken, I do not know how to use this smartphone.'],
    ['ケン', '大丈夫|だ|よ、|おばあちゃん。|何|が|したい|の？', 'だいじょうぶ|だ|よ、|おばあちゃん。|なに|が|したい|の？', 'It is all right, Grandma. What do you want to do?'],
    ['おばあちゃん', '孫|の|写真|を|見たい|の。', 'まご|の|しゃしん|を|みたい|の。', 'I want to look at photos of my grandchildren.'],
    ['ケン', 'ここ|を|押す|と、|写真|が|見られる|よ。', 'ここ|を|おす|と、|しゃしん|が|みられる|よ。', 'If you press here, you can see the photos.'],
    ['おばあちゃん', 'わあ、|便利|ね。|ニュース|も|読める？', 'わあ、|べんり|ね。|ニュース|も|よめる？', 'Oh, how handy. Can I read the news too?'],
    ['ケン', 'うん、|この|アプリ|で|最新|の|情報|が|読める|よ。', 'うん、|この|アプリ|で|さいしん|の|じょうほう|が|よめる|よ。', 'Yes, with this app you can read the latest news.'],
  ], q: [['What does Grandma want to see?', ['Photos of her grandchildren', 'Films', 'The weather forecast']], ['What can she read with the app?', ['The latest news', 'Books', 'Emails']]] }),

  U('Life stories', 'Childhood, big events and then and now', `
    <h3>When: 時</h3>
    <p><b>時</b> (toki) = when, at the time. After a noun add <b>の</b>: <b>子供の時</b> (kodomo no toki) = when I was a child. After a verb use the plain form: <b>初めて日本に来た時</b> = when I first came to Japan.</p>
    <h3>Used to: ていました</h3>
    <p>The past of ています describes what went on for a while: <b>以前はたばこを吸っていました</b> (izen wa tabako o sutte imashita) = I used to smoke.</p>
    <h3>Changes</h3>
    <p><b>ようになりました</b> (you ni narimashita) = came to, became able to: <b>日本語が話せるようになりました</b>. A change still going on uses ています: <b>子供の数が減っています</b> = the number of children is falling.</p>
    <h3>After and ago</h3>
    <p><b>てから</b> = after: <b>卒業してから</b> (sotsugyou shite kara) = after graduating. <b>前</b> (mae) after a time = ago: <b>三年前</b> (sannen mae) = three years ago. Years are mostly written in figures: <b>2020年</b> (nisen nijuu nen). Japan also counts years by era: 2019 was the first year of <i>Reiwa</i>.</p>
    <h3>Polite words for death</h3>
    <p><b>亡くなる</b> (nakunaru) = to pass away is the polite word; the plain verb 死ぬ (shinu) sounds blunt when you talk about people.</p>`, [
    L('Childhood', [
      ['小学校', 'しょうがっこう', 'primary school / elementary school', 'primary school', 'elementary school'],
      ['時', 'とき', 'when / time', 'when', 'time'],
      ['生まれる', 'うまれる', 'to be born', 'be born', 'born'],
      ['育つ', 'そだつ', 'to grow up', 'grow up', 'be raised'],
      ['昔', 'むかし', 'long ago / the old days', 'long ago', 'the old days', 'in the past', 'once upon a time'],
      ['祖父', 'そふ', 'grandfather (my own)', 'grandfather', 'grandpa'],
      ['祖母', 'そぼ', 'grandmother (my own)', 'grandmother', 'grandma'],
    ], [
      ['私|は|札幌|で|生まれました。', 'わたし|は|さっぽろ|で|うまれました。', 'I was born in Sapporo.', '~札幌で生まれました。'],
      ['大阪|で|育ちました。', 'おおさか|で|そだちました。', 'I grew up in Osaka.', 'I was brought up in Osaka.'],
      ['子供|の|時、|よく|川|で|遊びました。', 'こども|の|とき、|よく|かわ|で|あそびました。', 'When I was a child, I often played in the river.', 'As a child I often played in the river.', 'I often played in the river when I was a child.'],
      ['小学校|の|時、|サッカー|を|していました。', 'しょうがっこう|の|とき、|サッカー|を|していました。', 'I played football at primary school.', 'I played soccer in elementary school.', 'When I was at primary school, I played football.'],
      ['祖父|は|昔|の|話|を|よく|してくれました。', 'そふ|は|むかし|の|はなし|を|よく|してくれました。', 'My grandfather often told me stories about the old days.', 'My grandfather often told me about the old days.', 'My grandpa often told me stories from long ago.'],
      ['祖母|の|家|は|田舎|に|ありました。', 'そぼ|の|いえ|は|いなか|に|ありました。', "My grandmother's house was in the countryside.", "My grandma's house was in the countryside.", "My grandmother's home was in the country."],
    ]),
    L('Big events', [
      ['結婚', 'けっこん', 'marriage / wedding', 'marriage', 'wedding', 'getting married'],
      ['卒業', 'そつぎょう', 'graduation', 'graduating'],
      ['入学', 'にゅうがく', 'starting school / entering university', 'starting school', 'admission', 'enrolment'],
      ['就職', 'しゅうしょく', 'getting a job / finding employment', 'getting a job', 'employment', 'finding a job'],
      ['亡くなる', 'なくなる', 'to pass away / to die', 'pass away', 'die'],
      ['初めて', 'はじめて', 'for the first time', 'first time', 'first'],
      ['人生', 'じんせい', 'life (a person’s life)', 'life', 'lifetime'],
    ], [
      ['2020年|に|大学|を|卒業しました。', 'にせんにじゅうねん|に|だいがく|を|そつぎょうしました。', 'I graduated from university in 2020.', 'I finished university in 2020.', 'I graduated from college in 2020.'],
      ['姉|は|去年|結婚しました。', 'あね|は|きょねん|けっこんしました。', 'My older sister got married last year.', 'My sister got married last year.', 'My big sister got married last year.'],
      ['卒業してから、|銀行|に|就職しました。', 'そつぎょうしてから、|ぎんこう|に|しゅうしょくしました。', 'After graduating, I got a job at a bank.', 'After I graduated, I started working at a bank.', 'After graduation I got a job at a bank.'],
      ['弟|は|今年|小学校|に|入学しました。', 'おとうと|は|ことし|しょうがっこう|に|にゅうがくしました。', 'My younger brother started primary school this year.', 'My little brother started elementary school this year.', 'My brother started primary school this year.'],
      ['祖父|は|三年前|に|亡くなりました。', 'そふ|は|さんねんまえ|に|なくなりました。', 'My grandfather passed away three years ago.', 'My grandfather died three years ago.', 'My grandpa passed away three years ago.'],
      ['初めて|日本|に|来た|時|は|二十歳|でした。', 'はじめて|にほん|に|きた|とき|は|はたち|でした。', 'I was twenty when I first came to Japan.', 'When I came to Japan for the first time, I was twenty.', 'When I first came to Japan, I was twenty.'],
    ]),
    L('Then and now', [
      ['変わる', 'かわる', 'to change', 'change'],
      ['以前', 'いぜん', 'before / formerly', 'before', 'formerly', 'previously', 'in the past'],
      ['最近', 'さいきん', 'recently / these days', 'recently', 'lately', 'these days'],
      ['増える', 'ふえる', 'to increase', 'increase', 'grow', 'rise'],
      ['減る', 'へる', 'to decrease', 'decrease', 'fall', 'go down', 'drop'],
      ['思い出', 'おもいで', 'memory / memories', 'memory', 'memories'],
      ['懐かしい', 'なつかしい', 'nostalgic / brings back memories', 'nostalgic', 'dear', 'missed'],
    ], [
      ['この|町|は|ずいぶん|変わりました。', 'この|まち|は|ずいぶん|かわりました。', 'This town has changed a lot.', 'This town has really changed.', 'The town has changed a great deal.'],
      ['以前|は|たばこ|を|吸っていましたが、|今|は|吸いません。', 'いぜん|は|たばこ|を|すっていましたが、|いま|は|すいません。', 'I used to smoke, but I do not now.', 'I used to smoke but I do not any more.', 'I smoked before, but now I do not.'],
      ['最近、|外国人|の|観光客|が|増えました。', 'さいきん、|がいこくじん|の|かんこうきゃく|が|ふえました。', 'Recently the number of foreign tourists has increased.', 'There have been more foreign tourists recently.', 'Foreign tourists have increased lately.'],
      ['子供|の|数|が|減っています。', 'こども|の|かず|が|へっています。', 'The number of children is falling.', 'The number of children is decreasing.', 'There are fewer and fewer children.'],
      ['この|写真|を|見る|と、|懐かしい|です。', 'この|しゃしん|を|みる|と、|なつかしい|です。', 'This photo brings back memories.', 'Looking at this photo makes me nostalgic.', 'When I look at this photo, I feel nostalgic.'],
      ['大学|時代|は|いい|思い出|です。', 'だいがく|じだい|は|いい|おもいで|です。', 'My university days are a happy memory.', 'I have good memories of my university days.', 'My time at university is a good memory.'],
    ]),
  ], { title: 'おじいさんの話', lines: [
    ['エマ', 'おじいさん|は|どこ|で|生まれました|か。', 'おじいさん|は|どこ|で|うまれました|か。', 'Where were you born?'],
    ['おじいさん', '広島|で|生まれて、|神戸|で|育ちました。', 'ひろしま|で|うまれて、|こうべ|で|そだちました。', 'I was born in Hiroshima and grew up in Kobe.'],
    ['エマ', '子供|の|時|は|どんな|生活|でした|か。', 'こども|の|とき|は|どんな|せいかつ|でした|か。', 'What was life like when you were a child?'],
    ['おじいさん', '貧しかった|けど、|楽しかった|よ。|テレビ|も|なかった。', 'まずしかった|けど、|たのしかった|よ。|テレビ|も|なかった。', 'We were poor, but it was fun. We did not even have a TV.'],
    ['エマ', '今|と|ずいぶん|違います|ね。', 'いま|と|ずいぶん|ちがいます|ね。', 'That is very different from today.'],
    ['おじいさん', 'そう|だ|ね。|長い|人生、|いい|思い出|が|たくさん|ある|よ。', 'そう|だ|ね。|ながい|じんせい、|いい|おもいで|が|たくさん|ある|よ。', 'That is true. In a long life you collect a lot of good memories.'],
  ], q: [['Where did the grandfather grow up?', ['Kobe', 'Hiroshima', 'Tokyo']], ['What did his family not have when he was a child?', ['A TV', 'Food', 'Friends']]] }),
);

Object.assign(C.gloss, {
  // unit 11
  'サッカー': 'football / soccer', 'けがしました': 'got hurt / injured', '洗ってください': 'please wash', 'ひきました': 'caught (a cold)',
  '行った': 'went (plain)', 'ほう': 'side (…ほうがいい: had better)', '一日': 'a day / one day', '三回': 'three times',
  '飲んでください': 'please drink / please take (medicine)', '休みました': 'took time off / rested', 'した': 'did (plain)',
  '吸って': 'smoking (て form of 吸う)', 'いけません': 'must not / not allowed', 'もの': 'thing / things', '大好き': 'love / really like',
  '最近': 'recently / lately', '太りました': 'put on weight', 'ため': 'for the sake of', '歩いています': 'walk / am walking',
  '気をつけてください': 'please be careful / please take care', 'どうしました': 'what happened? / what is the matter?', '行って': 'go (て form)',
  '二日': 'two days', '休んだ': 'rested (plain)', '分かりました': 'understood / all right',
  // unit 12
  '一枚': 'one (flat thing, ticket)', '出発します': 'depart / leave', '名古屋': 'Nagoya', '乗り換えてください': 'please change (trains)',
  '十分': 'ten minutes', '遅れています': 'is late / is delayed', '三番': 'number three', '着きます': 'arrive / will arrive',
  '予約した': 'reserved / booked (plain)', 'スミス': 'Smith', '二泊': 'two nights', '泊まりたい': 'want to stay',
  '預けてください': 'please leave (with someone)', '行きたい': 'want to go', 'インターネット': 'the internet', '調べました': 'looked up / checked',
  '奈良': 'Nara', 'お寺': 'temple (Buddhist)', 'もらえます': 'can get / can receive', '日': 'day / date', '決めましょう': 'let us decide',
  '忘れないでください': 'please do not forget', 'ブラウン': 'Brown', 'ブラウン様': 'Mr / Ms Brown (very polite)', '二十分': 'twenty minutes',
  // unit 13
  '送りました': 'sent', 'コピーしてください': 'please copy', '昼ご飯': 'lunch', '電話してください': 'please call',
  '残業しなければなりません': 'have to work overtime', '探しています': 'am looking for', '書かなければなりません': 'have to write',
  '受けます': 'take / will take (an exam, interview)', '週': 'week', 'しています': 'do / am doing', '始まります': 'starts / begins',
  '終わります': 'ends / finishes', '十二時': 'twelve o’clock', 'かかります': 'takes (time, money)', '本当に': 'really / truly',
  '疲れました': 'got tired / am tired', '座ってください': 'please sit down', '失礼します': 'excuse me (entering or leaving)', 'リー': 'Li (a name)',
  '申します': 'am called (humble)', 'どんな': 'what kind of', '営業': 'sales', '三年': 'three years', '中国語': 'Chinese (language)',
  '話せます': 'can speak', 'ありますが': 'there is … but', 'がんばります': 'I will do my best',
  // unit 14
  '開きたいんですが': 'I would like to open', '下ろしました': 'withdrew (money)', 'ドル': 'dollar / dollars',
  '両替したいんですが': 'I would like to change (money)', '払えます': 'can pay', '暗証番号': 'PIN (number)', '入れてください': 'please put in / please enter',
  '閉まります': 'closes', '送りたいんですが': 'I would like to send', '書いてください': 'please write', 'いつ': 'when',
  '届きます': 'arrives / will arrive', '祖母': 'grandmother (my own)', '出しました': 'sent / posted', '航空便': 'airmail',
  '壊れました': 'broke / is broken', 'エアコン': 'air conditioner', '動きません': 'does not work / does not move',
  '直してもらいました': 'had (it) fixed', 'つきません': 'does not come on (light)', '大家さん': 'landlord / landlady',
  '頼みました': 'asked (for) / requested', '方': 'person (polite)', 'スペイン': 'Spain', '船便': 'sea mail',
  '一週間': 'one week', '二か月': 'two months', '誕生日': 'birthday', 'プレゼント': 'present / gift',
  // unit 15
  '一個': 'one (small thing)', '十個': 'ten (small things)', '売っています': 'sells / is selling', '安く': 'cheaply',
  '五キロ': 'five kilos', '上がりました': 'went up / rose', '玉ねぎ': 'onion', '小さく': 'small / into small pieces',
  '切ってください': 'please cut', 'よく': 'well / often', '混ぜます': 'mix / will mix', 'フライパン': 'frying pan',
  '入れて': 'put in and …', '焼きます': 'grill / bake / fry', '洗ってから': 'after washing', '切ります': 'cut / will cut',
  'オーブン': 'oven', '入っています': 'is in / is inside', 'お皿': 'plate / dish (polite)', '洗いましょうか': 'shall I wash?',
  '飲み物': 'drink / drinks', '欲しい': 'want (a thing)', 'お好み焼き': 'okonomiyaki (savoury pancake)', '作りましょう': 'let us make',
  'まず': 'first', 'キャベツ': 'cabbage', '切りました': 'cut (past)', '小麦粉': 'flour', '混ぜて': 'mix and …',
  'それから': 'and then / after that', 'おいしそう': 'looks delicious',
  // unit 16
  '合格して': 'passed (an exam) and …', '死んで': 'died and …', '悲しかった': 'was sad', 'こと': 'thing / matter',
  '心配しています': 'is worried', '地震': 'earthquake', 'すぐ': 'soon / easily / right away', '怒ります': 'gets angry',
  '会えなくて': 'cannot see (someone), so …', '思います': 'think', 'どう': 'how', 'その': 'that (+ noun)', '考え': 'idea / thought',
  '計画': 'plan / project', 'つまらなかった': 'was boring', 'アニメ': 'anime', 'だから': 'because / so', '降った': 'fell / rained (plain)',
  '遅刻しました': 'was late', '説明してください': 'please explain', 'すし': 'sushi', 'や': 'and (among others)', '天ぷら': 'tempura',
  'だった': 'was (plain)', 'すごく': 'really / very', '面白かった': 'was interesting / was fun', '最後': 'the end / last',
  'けど': 'but / though', '僕': 'I (male, casual)', '思った': 'thought (plain)', '長すぎる': 'too long', '三時間': 'three hours',
  'あった': 'there was (plain)', 'そう': 'so / like that', 'また': 'again',
  // unit 17
  'どちら': 'which (of two)', 'ゆっくり': 'slowly', '話してください': 'please speak', '見た目': 'looks / appearance',
  '富士山': 'Mount Fuji', '山': 'mountain', 'でした': 'was / were (polite)', '小さくて': 'small and …', '近くて': 'near and …',
  '田舎': 'the countryside', 'ない': 'there is not / do not have (plain)', 'アパート': 'flat / apartment', '広くて': 'spacious and …',
  '親切': 'kind / friendly', 'でしょう': 'right? / probably', '家賃': 'rent', '食べ物': 'food', 'もちろん': 'of course',
  'たこ焼き': 'takoyaki (octopus balls)',
  // unit 18
  'ペット': 'pet', '飼っています': 'keep / have (a pet)', '乗った': 'rode (plain)', 
  '鳴いています': 'are singing / are crying (animals)', '多い': 'many / a lot', '登った': 'climbed (plain)', '泳いで': 'swimming (て form)',
  '周り': 'around / surroundings', '散歩しました': 'took a walk', '上': 'top / above / on', 'すばらしい': 'wonderful',
  '静か': 'quiet', '分けて': 'separate and … / sort and …', '捨ててください': 'please throw away', '燃える': 'burnable / to burn',
  '木曜日': 'Thursday', '大切': 'important / precious', 'ペットボトル': 'plastic bottle', '捨てて': 'throwing away (て form)',
  '一度': 'once', 'あ': 'oh / ah', '残っています': 'remains / is left', 'あれ': 'huh? / that (over there)',
  '持って帰りましょう': 'let us take it home', 'しましょう': 'let us do / let us make',
  // unit 19
  '教えてください': 'please tell me / please teach me', 'かけます': 'make (a call) / will call', '切れそう': 'about to run out',
  'できます': 'can do / is possible', '使い方': 'how to use', '話さないでください': 'please do not talk', '何でも': 'anything / everything',
  '調べられます': 'can look up', '急に': 'suddenly', '動かなくなりました': 'stopped working', '忘れました': 'forgot',
  'ダウンロードしました': 'downloaded', 'ネット': 'the internet (short)', '検索しました': 'searched', '読む': 'to read',
  '少ない': 'few / little', '興味': 'interest', '知っています': 'know', 'おばあちゃん': 'grandma', '分からない': 'do not understand (plain)',
  'だ': 'is (plain)', 'したい': 'want to do', '孫': 'grandchild', '押す': 'to press / to push', '見られる': 'can see',
  '読める': 'can read', 'うん': 'yeah / yes (casual)', '最新': 'latest / newest',
  // unit 20
  '札幌': 'Sapporo', '生まれました': 'was born', '育ちました': 'grew up', 'していました': 'was doing / used to do', '話': 'story / talk',
  'してくれました': 'did (it) for me', 'ありました': 'there was / was (located)', '2020年': 'the year 2020', '卒業しました': 'graduated',
  '結婚しました': 'got married', '卒業してから': 'after graduating', '就職しました': 'got a job', '今年': 'this year',
  '入学しました': 'started school / entered (a school)', '三年前': 'three years ago', '亡くなりました': 'passed away', '来た': 'came (plain)',
  '二十歳': 'twenty years old', 'ずいぶん': 'a lot / quite', '変わりました': 'changed', '吸っていましたが': 'used to smoke, but',
  '吸いません': 'do not smoke', '外国人': 'foreigner / foreign', '観光客': 'tourist / tourists', '増えました': 'increased',
  '数': 'number', '減っています': 'is decreasing', '見る': 'to see / to watch', '時代': 'era / days / period',
  'おじいさん': 'grandfather / old man', '広島': 'Hiroshima', '生まれて': 'was born and …', '神戸': 'Kobe', '生活': 'life / daily life',
  '貧しかった': 'was poor', 'なかった': 'there was not (plain)', '違います': 'is different', 'ある': 'there is (plain)',
});
})();
