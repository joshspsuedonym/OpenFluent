// OpenFluent grammar for Croatian: topics with drills (A1 to C2) and verb tables. Same formats as grammar.js.
// The right answer comes first in every drill. Topic ids never change: progress refers to them.
window.OL_GRAMMAR = window.OL_GRAMMAR || {};
window.OL_GRAMMAR.hr = {
  pron: ['ja', 'ti', 'on / ona', 'mi', 'vi', 'oni / one'],
  pastNote: 'The everyday past is a short form of biti (sam, si, je, smo, ste, su) plus a form that ends in -o or -la in the singular and -li or -le in the plural. A man says radio sam, a woman says radila sam; without the pronoun the verb comes first: Radio sam.',
  topics: [
    { id: 'gender', t: 'Gender: ovaj, ova, ovo', lv: 'A1',
      body: `<p>The last letter usually shows the gender. A consonant is masculine (<b>ovaj grad</b>), <b>-a</b> is feminine (<b>ova kava</b>), and <b>-o</b> or <b>-e</b> is neuter (<b>ovo selo, ovo more</b>).</p>
<table><tr><td></td><td>masculine</td><td>feminine</td><td>neuter</td></tr><tr><td>this</td><td>ovaj</td><td>ova</td><td>ovo</td></tr><tr><td>my</td><td>moj</td><td>moja</td><td>moje</td></tr><tr><td>one</td><td>jedan</td><td>jedna</td><td>jedno</td></tr></table>
<p>Some feminine nouns end in a consonant: <b>noć, ljubav, sol, stvar</b>. Some men's words end in <b>-a</b>: <b>tata, kolega</b>, and they are masculine.</p>`,
      d: [
        ['___ kava je hladna.', ['Ova', 'Ovaj', 'Ovo'], 'This coffee is cold.'],
        ['To je ___ kuća.', ['moja', 'moj', 'moje'], 'That is my house.'],
        ['___ more je toplo.', ['Ovo', 'Ova', 'Ovaj'], 'This sea is warm.'],
        ['Imam samo ___ dijete.', ['jedno', 'jedan', 'jedna'], 'I have only one child.'],
        ['Bila je to duga ___.', ['noć', 'dan', 'ljeto'], 'It was a long night.'],
        ['Moj ___ radi u banci.', ['tata', 'mama', 'sestra'], 'My dad works in a bank.'],
      ] },
    { id: 'adjagree', t: 'Adjectives: dobar, dobra, dobro', lv: 'A1',
      body: `<p>Adjectives match their noun. The masculine form often has an extra <b>a</b>: <b>dobar sok, dobra kava, dobro vino</b>; <b>hladan, hladna, hladno</b>.</p>
<table><tr><td></td><td>masculine</td><td>feminine</td><td>neuter</td></tr><tr><td>one</td><td>dobar</td><td>dobra</td><td>dobro</td></tr><tr><td>more</td><td>dobri</td><td>dobre</td><td>dobra</td></tr></table>
<p>Before a noun the long form <b>novi, stari, dobri</b> is very common: <b>novi auto, stari grad</b>.</p>`,
      d: [
        ['Moja sestra je ___.', ['visoka', 'visok', 'visoko'], 'My sister is tall.'],
        ['Ovo je ___ sok.', ['dobar', 'dobra', 'dobro'], 'This is a good juice.'],
        ['Ove cipele su ___.', ['skupe', 'skup', 'skupa'], 'These shoes are expensive.'],
        ['More je ___.', ['hladno', 'hladan', 'hladna'], 'The sea is cold.'],
        ['Kupio sam ___ auto.', ['novi', 'nova', 'novo'], 'I bought a new car.'],
        ['Moji prijatelji su ___.', ['sretni', 'sretne', 'sretna'], 'My friends are happy.'],
      ] },
    { id: 'biti', t: 'To be: sam, si, je', lv: 'A1',
      body: `<p>The short forms <b>sam, si, je, smo, ste, su</b> never stand first in a sentence: <b>Ja sam Ana</b> or <b>Ana sam</b>. The negative is <b>nisam, nisi, nije, nismo, niste, nisu</b>.</p>
<p>For a short answer or a question at the start, use the long forms: <b>Jesi li gladan? Jesam.</b> <b>Jeste li vi Ana?</b></p>`,
      d: [
        ['Ja ___ student.', ['sam', 'si', 'je'], 'I am a student.'],
        ['Ti ___ umoran.', ['si', 'sam', 'smo'], 'You are tired.'],
        ['Mi ___ iz Hrvatske.', ['smo', 'ste', 'su'], 'We are from Croatia.'],
        ['Ona ___ kod kuće.', ['nije', 'nisam', 'nisu'], 'She is not at home.'],
        ['Jesi li gladan? Da, ___.', ['jesam', 'sam', 'je'], 'Are you hungry? Yes, I am.'],
        ['___ li vi Ana?', ['Jeste', 'Ste', 'Su'], 'Are you Ana?'],
      ] },
    { id: 'present', t: 'The present tense', lv: 'A1',
      body: `<p>Learn the <b>ja</b> form: the others follow from it.</p>
<table><tr><td></td><td>čitati</td><td>raditi</td><td>pisati</td></tr><tr><td>ja</td><td>čitam</td><td>radim</td><td>pišem</td></tr><tr><td>ti</td><td>čitaš</td><td>radiš</td><td>pišeš</td></tr><tr><td>on, ona</td><td>čita</td><td>radi</td><td>piše</td></tr><tr><td>mi</td><td>čitamo</td><td>radimo</td><td>pišemo</td></tr><tr><td>vi</td><td>čitate</td><td>radite</td><td>pišete</td></tr><tr><td>oni</td><td>čitaju</td><td>rade</td><td>pišu</td></tr></table>
<p>One form covers both “I read” and “I am reading”. <b>Vi</b> is also the polite “you”.</p>`,
      d: [
        ['Ja ___ u bolnici.', ['radim', 'radi', 'radiš'], 'I work in a hospital.'],
        ['Što ti ___?', ['čitaš', 'čitam', 'čitaju'], 'What are you reading?'],
        ['Mi ___ hrvatski.', ['učimo', 'uče', 'učim'], 'We are learning Croatian.'],
        ['Oni ___ u Splitu.', ['žive', 'živi', 'živimo'], 'They live in Split.'],
        ['Vi ___ jako dobro.', ['pjevate', 'pjevamo', 'pjevaju'], 'You sing very well.'],
        ['Ona ___ pismo.', ['piše', 'pišem', 'pišu'], 'She is writing a letter.'],
      ] },
    { id: 'accusative', t: 'Accusative: the object', lv: 'A1',
      body: `<p>The object of a verb takes the accusative. Feminine <b>-a</b> becomes <b>-u</b>: <b>kava → Pijem kavu.</b> Neuter nouns and masculine things do not change: <b>Gledam film.</b></p>
<p>Masculine people and animals add <b>-a</b>: <b>Imam brata. Vidim psa.</b></p>
<p><b>u</b> and <b>na</b> with the accusative mean “into, onto” (movement): <b>Idem u školu. Idemo na plažu.</b></p>`,
      d: [
        ['Pijem ___.', ['kavu', 'kava', 'kavi'], 'I am drinking coffee.'],
        ['Imam ___.', ['brata', 'brat', 'bratu'], 'I have a brother.'],
        ['Vidim ___.', ['psa', 'pas', 'psu'], 'I see a dog.'],
        ['Volim ___.', ['glazbu', 'glazba', 'glazbi'], 'I love music.'],
        ['Idemo na ___.', ['plažu', 'plaži', 'plaža'], 'We are going to the beach.'],
        ['Gledam ___ film.', ['dobar', 'dobrog', 'dobra'], 'I am watching a good film.'],
      ] },
    { id: 'genitive', t: 'Genitive: nemam vremena', lv: 'A1',
      body: `<p>The genitive means “of”. Feminine <b>-a</b> becomes <b>-e</b>; masculine and neuter nouns end in <b>-a</b>: <b>šalica čaja, iz Zagreba</b>.</p>
<p>Use it after <b>nema</b> and <b>nemam</b>, after amounts (<b>malo, puno, šalica</b>) and after <b>iz, od, do, bez, kod</b>: <b>Nema kave. Kava bez šećera.</b></p>`,
      d: [
        ['Nemam ___.', ['vremena', 'vrijeme', 'vremenu'], 'I have no time.'],
        ['Ovdje nema ___.', ['kave', 'kava', 'kavu'], 'There is no coffee here.'],
        ['Šalica ___, molim.', ['čaja', 'čaj', 'čaju'], 'A cup of tea, please.'],
        ['Ja sam iz ___.', ['Zagreba', 'Zagreb', 'Zagrebu'], 'I am from Zagreb.'],
        ['Kava bez ___.', ['šećera', 'šećer', 'šećeru'], 'Coffee without sugar.'],
        ['Idem do ___.', ['trgovine', 'trgovina', 'trgovinu'], 'I am going to the shop.'],
      ] },
    { id: 'locative', t: 'Locative: u kući, na stolu', lv: 'A1',
      body: `<p>For “where?” use <b>u</b> (in) or <b>na</b> (on, at) with the locative. Feminine <b>-a</b> becomes <b>-i</b>; masculine and neuter nouns end in <b>-u</b>: <b>u školi, na stolu, na moru</b>.</p>
<p><b>o</b> (about) also takes the locative: <b>Pričamo o filmu.</b> Compare <b>Idem u školu</b> (where to?) and <b>Radim u školi</b> (where?).</p>`,
      d: [
        ['Živim u ___.', ['Zagrebu', 'Zagreb', 'Zagreba'], 'I live in Zagreb.'],
        ['Knjiga je na ___.', ['stolu', 'stol', 'stola'], 'The book is on the table.'],
        ['Radim u ___.', ['školi', 'škola', 'školu'], 'I work at a school.'],
        ['Mama je u ___.', ['kuhinji', 'kuhinja', 'kuhinju'], 'Mum is in the kitchen.'],
        ['Pričamo o ___.', ['filmu', 'film', 'filma'], 'We are talking about the film.'],
        ['Ljeti smo na ___.', ['moru', 'more', 'mora'], 'In summer we are at the seaside.'],
      ] },
    { id: 'past', t: 'The past tense: radio sam, radila sam', lv: 'A1',
      body: `<p>The past is <b>sam, si, je, smo, ste, su</b> plus a form that shows gender: <b>-o</b> for a man, <b>-la</b> for a woman, <b>-li</b> for a group (<b>-le</b> for women only).</p>
<table><tr><td></td><td>a man</td><td>a woman</td></tr><tr><td>ja</td><td>radio sam</td><td>radila sam</td></tr><tr><td>ti</td><td>radio si</td><td>radila si</td></tr><tr><td>on, ona</td><td>radio je</td><td>radila je</td></tr></table>
<p>Some forms are irregular: <b>išao, išla</b> (went), <b>došao, došla</b> (came), <b>mogao, mogla</b> (could). The negative: <b>nisam radio</b>.</p>`,
      d: [
        ['Ana je ___ cijeli dan.', ['radila', 'radio', 'radili'], 'Ana worked all day.'],
        ['Marko je ___ u kino.', ['išao', 'išla', 'išli'], 'Marko went to the cinema.'],
        ['Mi ___ u Splitu.', ['smo bili', 'su bili', 'ste bili'], 'We were in Split.'],
        ['Jesi li ___ moju poruku, Ivane?', ['vidio', 'vidjela', 'vidjeli'], 'Did you see my message, Ivan?'],
        ['Gdje ste ___ jučer, djeco?', ['bili', 'bio', 'bila'], 'Where were you yesterday, children?'],
        ['Oni ___ došli na vrijeme.', ['nisu', 'nismo', 'nije'], 'They did not arrive on time.'],
      ] },

    { id: 'future', t: 'The future: radit ću', lv: 'A2',
      body: `<p>The future is <b>ću, ćeš, će, ćemo, ćete, će</b> plus the infinitive: <b>Ja ću raditi.</b> If the verb comes first, it drops its final <b>-i</b> and is written as one word with the space: <b>Radit ću. Gledat ćeš.</b></p>
<p>Verbs in <b>-ći</b> keep their ending: <b>Doći ću.</b> The negative is <b>neću</b>, and a yes answer is <b>hoću</b>. “It will be” is <b>bit će</b> or <b>će biti</b>.</p>`,
      d: [
        ['Sutra ___ raditi.', ['ću', 'sam', 'bih'], 'Tomorrow I will work.'],
        ['Mi ___ doći u osam.', ['ćemo', 'će', 'ćete'], 'We will come at eight.'],
        ['___ ću sutra.', ['Nazvat', 'Nazvati', 'Nazvala'], 'I will call tomorrow.'],
        ['Oni ___ putovati vlakom.', ['će', 'ću', 'ćemo'], 'They will travel by train.'],
        ['Hoćeš li doći? Da, ___.', ['hoću', 'ću', 'htio'], 'Will you come? Yes, I will.'],
        ['Sutra ___ sunčano.', ['će biti', 'biti će', 'ću biti'], 'It will be sunny tomorrow.'],
      ] },
    { id: 'instrument', t: 'Instrumental: s kim? čime?', lv: 'A2',
      body: `<p>The instrumental answers “with whom?” (with <b>s</b> or <b>sa</b>) and “by means of what?” (without a preposition). Feminine nouns end in <b>-om</b>, masculine and neuter nouns in <b>-om</b> or <b>-em</b>.</p>
<p><b>s mamom, s prijateljem, kava s mlijekom</b>; <b>Putujem vlakom. Pišem olovkom.</b> Some verbs always take it: <b>baviti se sportom</b>.</p>`,
      d: [
        ['Idem u kino s ___.', ['prijateljem', 'prijatelj', 'prijatelja'], 'I am going to the cinema with a friend.'],
        ['Putujem ___.', ['vlakom', 'vlak', 'vlaku'], 'I am travelling by train.'],
        ['Pišem ___.', ['olovkom', 'olovka', 'olovku'], 'I am writing with a pencil.'],
        ['Kava s ___, molim.', ['mlijekom', 'mlijeko', 'mlijeka'], 'Coffee with milk, please.'],
        ['Razgovarala sam s ___.', ['mamom', 'mama', 'mami'], 'I talked to Mum.'],
        ['Bavim se ___.', ['sportom', 'sport', 'sporta'], 'I do sport.'],
      ] },
    { id: 'dative', t: 'Dative: mi, ti, mu, joj', lv: 'A2',
      body: `<p>The dative means “to” or “for” someone. The short pronouns are <b>mi, ti, mu, joj, nam, vam, im</b>: <b>Daj mi knjigu.</b> Nouns: feminine <b>-i</b>, masculine and neuter <b>-u</b>: <b>baki, bratu</b>.</p>
<p>“I like” is <b>sviđa mi se</b> (it pleases me). Going to someone's place is also the dative: <b>Idem baki.</b></p>`,
      d: [
        ['Daj ___ knjigu.', ['mi', 'me', 'ja'], 'Give me the book.'],
        ['Sviđa ___ se ovaj grad.', ['mi', 'me', 'ja'], 'I like this city.'],
        ['Pošalji ___ poruku, ona čeka.', ['joj', 'ju', 'ona'], 'Send her a message, she is waiting.'],
        ['Idem ___.', ['baki', 'baka', 'baku'], 'I am going to Grandma\'s.'],
        ['Pomažem ___.', ['bratu', 'brat', 'brata'], 'I am helping my brother.'],
        ['Kako ___ je ime?', ['ti', 'te', 'tebe'], 'What is your name?'],
      ] },
    { id: 'aspect', t: 'Aspect: pisati or napisati', lv: 'A2',
      body: `<p>Most verbs come in pairs. The imperfective (<b>pisati, piti, učiti</b>) is for a process or a habit; the perfective (<b>napisati, popiti, naučiti</b>) is for one finished result.</p>
<p><b>Cijeli dan sam učio.</b> (process) <b>Naučio sam pjesmu.</b> (result) The present of a perfective verb cannot describe what is happening now; it is used after <b>da, kad, čim, ako</b>: <b>Čim napišem zadaću, idem van.</b></p>`,
      d: [
        ['Napokon sam ___ pismo, evo ga.', ['napisao', 'pisao', 'pisati'], 'I have finally written the letter, here it is.'],
        ['Cijeli dan sam ___ za ispit.', ['učio', 'naučio', 'učiti'], 'I studied for the exam all day.'],
        ['Moram ___ ovaj posao do petka.', ['završiti', 'završio', 'završim'], 'I have to finish this job by Friday.'],
        ['Ne mogu sada, ___ ručak.', ['kuham', 'skuham', 'skuhao'], 'I cannot now, I am cooking lunch.'],
        ['Čim ___ zadaću, idem van.', ['napišem', 'pišem', 'pisao'], 'As soon as I finish my homework, I will go out.'],
        ['___ mi sol, molim te.', ['Dodaj', 'Dodam', 'Dodati'], 'Pass me the salt, please.'],
      ] },
    { id: 'clitics', t: 'Little words: sam, ga, mi, se', lv: 'A2',
      body: `<p>Short unstressed words (<b>li, sam, ću, bih, mi, ga, se, je</b>) go in second place in the sentence, after the first word or phrase.</p>
<p>When several meet, the order is fixed: <b>li</b>, then the verb forms (<b>sam, ću, bih</b>), then the dative (<b>mi, mu</b>), then the accusative (<b>ga, je</b>), then <b>se</b>, and <b>je</b> (is) last: <b>Dao sam mu ga. Brat mi je rekao.</b></p>`,
      d: [
        ['___', ['Vidio sam ga jučer.', 'Vidio ga sam jučer.', 'Sam ga vidio jučer.'], 'I saw him yesterday.'],
        ['___', ['Dao sam mu ga.', 'Dao sam ga mu.', 'Mu sam ga dao.'], 'I gave it to him.'],
        ['___', ['Zovem se Ana.', 'Se zovem Ana.', 'Zovem Ana se.'], 'My name is Ana.'],
        ['___', ['Sviđa mi se.', 'Sviđa se mi.', 'Mi se sviđa.'], 'I like it.'],
        ['___', ['Jesi li ga vidio?', 'Li si ga vidio?', 'Jesi ga li vidio?'], 'Did you see him?'],
        ['___', ['Brat mi je rekao.', 'Brat je mi rekao.', 'Mi je brat rekao.'], 'My brother told me.'],
      ] },
    { id: 'numbers', t: 'Numbers: dva psa, pet pasa', lv: 'A2',
      body: `<p>After <b>dva / dvije, tri, četiri</b> masculine and neuter nouns end in <b>-a</b>, feminine nouns in <b>-e</b>: <b>dva brata, tri mačke, dvije godine</b>.</p>
<p>From <b>pet</b> on, and after <b>puno, malo, nekoliko</b>, use the genitive plural: <b>pet pasa, deset jaja, pet stolica</b>. Numbers ending in <b>jedan</b> take the singular: <b>dvadeset i jedan euro</b>.</p>`,
      d: [
        ['Imam dva ___.', ['brata', 'brat', 'braće'], 'I have two brothers.'],
        ['U sobi je pet ___.', ['stolica', 'stolice', 'stolici'], 'There are five chairs in the room.'],
        ['Imamo tri ___.', ['mačke', 'mačka', 'mačaka'], 'We have three cats.'],
        ['Kupila sam deset ___.', ['jaja', 'jaje', 'jajeta'], 'I bought ten eggs.'],
        ['To košta dvadeset i jedan ___.', ['euro', 'eura', 'eure'], 'That costs twenty-one euros.'],
        ['Čekam već dvije ___.', ['godine', 'godina', 'godinu'], 'I have been waiting for two years.'],
      ] },
    { id: 'comparing', t: 'Comparing: veći, najbolji', lv: 'A2',
      body: `<p>The comparative usually ends in <b>-iji</b>, <b>-ji</b> or <b>-ši</b>: <b>star → stariji, skup → skuplji, lijep → ljepši</b>. Some are irregular: <b>dobar → bolji, velik → veći, malen → manji</b>.</p>
<p>Add <b>naj-</b> for the superlative: <b>najbolji, najveći</b>. “Than” is <b>od</b> + genitive or <b>nego</b>: <b>veći od Splita, toplije nego jučer</b>.</p>`,
      d: [
        ['Zagreb je ___ od Splita.', ['veći', 'velik', 'najveći'], 'Zagreb is bigger than Split.'],
        ['Ovo je ___ kava u gradu.', ['najbolja', 'bolja', 'najbolji'], 'This is the best coffee in town.'],
        ['Moj brat je ___ od mene.', ['stariji', 'star', 'starija'], 'My brother is older than me.'],
        ['Danas je ___ nego jučer.', ['toplije', 'topliji', 'toplo'], 'It is warmer today than yesterday.'],
        ['Ana je ___ od svih.', ['najbrža', 'najbrži', 'brz'], 'Ana is the fastest of all.'],
        ['Ovaj je auto ___ od onoga.', ['skuplji', 'skupiji', 'skup'], 'This car is more expensive than that one.'],
      ] },

    { id: 'commands', t: 'Commands: napravi, nemoj raditi', lv: 'B1',
      body: `<p>For <b>ti</b> the imperative usually ends in <b>-i</b> or <b>-j</b>: <b>pomozi, dođi, čitaj</b>. For <b>vi</b> add <b>-te</b>: <b>pomozite, dođite, čitajte</b>.</p>
<p>“Don't” is <b>nemoj</b> / <b>nemojte</b> + infinitive (<b>Nemoj plakati!</b>) or <b>ne</b> + an imperfective imperative (<b>Ne vozi tako brzo!</b>).</p>`,
      d: [
        ['___ mi, molim te.', ['Pomozi', 'Pomoći', 'Pomažem'], 'Help me, please.'],
        ['___ vrata, molim vas.', ['Zatvorite', 'Zatvori', 'Zatvoriti'], 'Close the door, please.'],
        ['Nemoj ___!', ['plakati', 'plači', 'plakaj'], 'Do not cry!'],
        ['___ ovamo, djeco!', ['Dođite', 'Dođi', 'Doći'], 'Come here, children!'],
        ['Ne ___ tako brzo!', ['vozi', 'voziti', 'vozim'], 'Do not drive so fast!'],
        ['Nemojte ___ na travi.', ['sjediti', 'sjedite', 'sjedi'], 'Do not sit on the grass.'],
      ] },
    { id: 'would', t: 'Would: bih, kad bih', lv: 'B1',
      body: `<p>The conditional is <b>bih, bi, bi, bismo, biste, bi</b> plus the past form: <b>Ja bih htio kavu.</b> <b>Mi bismo rado došli.</b></p>
<p>“If I had …, I would …” is <b>Kad bih imao …, putovao bih.</b> For the past (“if I had known”) use <b>da</b> + past: <b>Da sam znao, došao bih.</b></p>`,
      d: [
        ['Ja ___ htio kavu.', ['bih', 'bi', 'bismo'], 'I would like a coffee.'],
        ['Mi ___ rado došli.', ['bismo', 'bi', 'biste'], 'We would gladly come.'],
        ['Bi ___ mi pomogao?', ['li', 'da', 'ti'], 'Would you help me?'],
        ['Kad ___ imao novca, putovao bih.', ['bih', 'bi', 'sam'], 'If I had money, I would travel.'],
        ['Da sam ___, došao bih.', ['znao', 'znam', 'znati'], 'If I had known, I would have come.'],
        ['Što ___ ti učinio na mom mjestu?', ['bi', 'bih', 'biste'], 'What would you do in my place?'],
      ] },
    { id: 'dase', t: 'I want you to: da + present', lv: 'B1',
      body: `<p>After wishes, requests and purposes Croatian uses <b>da</b> + the present tense, never an infinitive: <b>Želim da mi pomogneš.</b> (I want you to help me.)</p>
<p><b>Idem u grad da kupim kruh.</b> (in order to buy) <b>Molim vas da govorite tiše.</b> After <b>reći</b> it gives an order: <b>Rekao mi je da ga čekam.</b></p>`,
      d: [
        ['Želim ___ mi pomogneš.', ['da', 'što', 'kao'], 'I want you to help me.'],
        ['Mama želi da ___ ranije kući.', ['dođemo', 'došli', 'doći'], 'Mum wants us to come home earlier.'],
        ['Molim vas da ___ tiše.', ['govorite', 'govoriti', 'govorili'], 'Please speak more quietly.'],
        ['Idem u grad da ___ kruh.', ['kupim', 'kupiti', 'kupio'], 'I am going into town to buy bread.'],
        ['Nadam se da ___ dobro.', ['si', 'biti', 'bi biti'], 'I hope you are well.'],
        ['Rekao mi je ___ ga čekam.', ['da', 'što', 'kao'], 'He told me to wait for him.'],
      ] },
    { id: 'koji', t: 'Who, which, that: koji', lv: 'B1',
      body: `<p><b>koji, koja, koje</b> takes its gender from the noun before it and its case from its own clause: <b>knjiga koju sam ti dao</b> (I gave it: accusative), <b>žena s kojom sam razgovarao</b> (with her: instrumental).</p>
<table><tr><td></td><td>masculine</td><td>feminine</td></tr><tr><td>who</td><td>koji</td><td>koja</td></tr><tr><td>whom</td><td>kojeg</td><td>koju</td></tr><tr><td>to whom</td><td>kojem</td><td>kojoj</td></tr><tr><td>with whom</td><td>s kojim</td><td>s kojom</td></tr></table>`,
      d: [
        ['To je čovjek ___ radi sa mnom.', ['koji', 'koja', 'koje'], 'That is the man who works with me.'],
        ['Gdje je knjiga ___ sam ti dao?', ['koju', 'koja', 'koji'], 'Where is the book I gave you?'],
        ['Žena s ___ sam razgovarao je liječnica.', ['kojom', 'koju', 'kojoj'], 'The woman I talked to is a doctor.'],
        ['Grad u ___ živim je malen.', ['kojem', 'koji', 'koja'], 'The town I live in is small.'],
        ['Prijatelj ___ sam pomogao zove se Ivan.', ['kojem', 'kojeg', 'koji'], 'The friend I helped is called Ivan.'],
        ['Ovo su ljudi ___ sam ti pričao.', ['o kojima', 'koji', 'kojih'], 'These are the people I told you about.'],
      ] },
    { id: 'reported', t: 'Reported speech: da, li', lv: 'B1',
      body: `<p>Statements are reported with <b>da</b> and keep their original tense: <b>Rekla je da je umorna.</b> (She said she was tired.) <b>Rekao je da će doći.</b></p>
<p>Yes/no questions use the verb + <b>li</b>, or <b>je li</b> for “is”: <b>Pitao me imam li vremena.</b> Other questions keep their question word: <b>Pitala je gdje je sastanak.</b></p>`,
      d: [
        ['Rekla je ___ je umorna.', ['da', 'li', 'što'], 'She said she was tired.'],
        ['Pitao me ___ vremena.', ['imam li', 'li imam', 'imam da'], 'He asked me whether I had time.'],
        ['Ne znam ___ je otišao.', ['zašto', 'koji', 'li'], 'I do not know why he left.'],
        ['Rekao je da ___ doći sutra.', ['će', 'li će', 'hoće li'], 'He said he would come tomorrow.'],
        ['Pitala je ___ je sastanak.', ['gdje', 'da', 'li'], 'She asked where the meeting was.'],
        ['Kaže da ___ bolestan.', ['je', 'li je', 'jest li'], 'He says he is ill.'],
      ] },

    { id: 'gerund', t: 'While doing: čitajući, pročitavši', lv: 'B2',
      body: `<p><b>-ući / -eći</b> (from imperfective verbs) means “while doing”: <b>čitajući, pjevajući, smiješeći se</b>. It is more common in writing than in speech.</p>
<p><b>-vši</b> (from perfective verbs) means “having done”: <b>pročitavši, završivši</b>. Both refer to the subject of the sentence: <b>Pročitavši pismo, rasplakala se.</b></p>`,
      d: [
        ['___ novine, popio je kavu.', ['Čitajući', 'Čitan', 'Čitao'], 'Reading the paper, he drank his coffee.'],
        ['___ pismo, rasplakala se.', ['Pročitavši', 'Pročitajući', 'Pročitao'], 'Having read the letter, she burst into tears.'],
        ['Izašao je ___.', ['pjevajući', 'pjevan', 'pjevao'], 'He went out singing.'],
        ['Gledao me ___.', ['smiješeći se', 'smiješeći', 'smiješio se'], 'He looked at me, smiling.'],
        ['___ kući, sreo sam susjeda.', ['Vraćajući se', 'Vratio se', 'Vraćajući'], 'On my way home, I met a neighbour.'],
        ['___ sve, otišla je spavati.', ['Završivši', 'Završen', 'Završi'], 'Having finished everything, she went to bed.'],
      ] },
    { id: 'passive', t: 'The passive: napisan, gradi se', lv: 'B2',
      body: `<p>The passive participle agrees with its noun: <b>napisan, napisana, napisano</b>. With <b>biti</b> it describes a result: <b>Knjiga je napisana 1950. godine. Muzej je zatvoren.</b></p>
<p>Very often Croatian uses <b>se</b> instead: <b>Ovdje se govori hrvatski.</b> (Croatian is spoken here.) <b>Kuće se grade od kamena.</b></p>`,
      d: [
        ['Knjiga je ___ 1950. godine.', ['napisana', 'napisan', 'napisano'], 'The book was written in 1950.'],
        ['Most je ___ prošle godine.', ['izgrađen', 'izgrađena', 'izgradio'], 'The bridge was built last year.'],
        ['Ovdje se ___ hrvatski.', ['govori', 'govore', 'govorim'], 'Croatian is spoken here.'],
        ['Pismo je ___ jučer.', ['poslano', 'poslana', 'poslan'], 'The letter was sent yesterday.'],
        ['Muzej je ___ ponedjeljkom.', ['zatvoren', 'zatvorena', 'zatvorio'], 'The museum is closed on Mondays.'],
        ['Kuće se ___ od kamena.', ['grade', 'gradi', 'gradimo'], 'The houses are built of stone.'],
      ] },
    { id: 'although', t: 'Although and despite: iako, unatoč', lv: 'B2',
      body: `<p><b>iako</b> and the more formal <b>premda</b> start a clause with a verb: <b>Iako je bilo hladno, kupali smo se.</b></p>
<p><b>unatoč</b> takes a noun in the dative: <b>unatoč kiši, unatoč svemu</b>. <b>bez obzira na</b> + accusative means “regardless of”: <b>bez obzira na cijenu</b>.</p>`,
      d: [
        ['___ je bilo hladno, kupali smo se.', ['Iako', 'Unatoč', 'Zbog'], 'Although it was cold, we went swimming.'],
        ['___ kiši, igrali su nogomet.', ['Unatoč', 'Iako', 'Zato'], 'Despite the rain, they played football.'],
        ['Došao je, ___ je bio bolestan.', ['premda', 'unatoč', 'zbog'], 'He came, although he was ill.'],
        ['___ svemu, sretan sam.', ['Unatoč', 'Iako', 'Premda'], 'Despite everything, I am happy.'],
        ['Bez obzira ___ cijenu, kupit ću ga.', ['na', 'o', 'za'], 'Regardless of the price, I will buy it.'],
        ['Umoran je, ___ ne želi spavati.', ['ali', 'unatoč', 'zbog'], 'He is tired, but he does not want to sleep.'],
      ] },
    { id: 'verbcase', t: 'Verbs and their cases', lv: 'B2',
      body: `<p>Some verbs take a case you would not expect from English. With the genitive: <b>bojati se, sjećati se, sramiti se</b> (<b>Bojim se mraka.</b>).</p>
<p>With the dative: <b>vjerovati, pomoći, telefonirati, zahvaljivati, čestitati</b> (<b>Vjerujem ti. Čestitam ti rođendan.</b>). With the instrumental: <b>baviti se, ponositi se</b>.</p>`,
      d: [
        ['Bojim se ___.', ['mraka', 'mrak', 'mraku'], 'I am afraid of the dark.'],
        ['Vjerujem ___.', ['ti', 'te', 'tebe'], 'I believe you.'],
        ['Sjećaš li se ___?', ['mene', 'meni', 'mi'], 'Do you remember me?'],
        ['Telefoniram ___.', ['mami', 'mamu', 'mamom'], 'I am phoning Mum.'],
        ['Zahvaljujem ___ na pomoći.', ['vam', 'vas', 'vi'], 'Thank you for your help.'],
        ['Čestitam ___ rođendan.', ['ti', 'te', 'tebe'], 'Happy birthday to you.'],
      ] },

    { id: 'nomatter', t: 'No matter how: ma kako, tko god', lv: 'C1',
      body: `<p><b>god</b> after a question word makes it general: <b>tko god</b> (whoever), <b>što god</b> (whatever), <b>gdje god</b> (wherever), <b>kako god</b> (however).</p>
<p><b>ma koliko, ma kako</b> mean “no matter how”: <b>Ma koliko se trudio, ne uspijeva.</b> <b>bez obzira što</b> = no matter what: <b>Bez obzira što ćeš reći, ja idem.</b></p>`,
      d: [
        ['Ma ___ se trudio, ne uspijeva.', ['koliko', 'kakav', 'tko'], 'No matter how hard he tries, he does not succeed.'],
        ['Bez obzira ___ ćeš reći, ja idem.', ['što', 'koji', 'tko'], 'No matter what you say, I am going.'],
        ['Gdje ___ bio, nađi ga!', ['god', 'li', 'da'], 'Wherever he is, find him!'],
        ['Tko ___ dođe, bit će dobrodošao.', ['god', 'li', 'da'], 'Whoever comes will be welcome.'],
        ['Kako ___ bilo, moramo početi.', ['god', 'li', 'da'], 'Be that as it may, we have to start.'],
        ['___ obzira na sve, ostajem.', ['Bez', 'Unatoč', 'Iako'], 'Regardless of everything, I am staying.'],
      ] },
    { id: 'aorist', t: 'The aorist: rekoh, dođe', lv: 'C1',
      body: `<p>The aorist is a one-word past of perfective verbs, found in literature, stories and folk songs: <b>ustade i otvori prozor</b> (he stood up and opened the window).</p>
<table><tr><td></td><td>reći</td><td>doći</td><td>otvoriti</td></tr><tr><td>ja</td><td>rekoh</td><td>dođoh</td><td>otvorih</td></tr><tr><td>ti, on, ona</td><td>reče</td><td>dođe</td><td>otvori</td></tr><tr><td>mi</td><td>rekosmo</td><td>dođosmo</td><td>otvorismo</td></tr><tr><td>vi</td><td>rekoste</td><td>dođoste</td><td>otvoriste</td></tr><tr><td>oni</td><td>rekoše</td><td>dođoše</td><td>otvoriše</td></tr></table>
<p>In speech you still hear <b>reče</b> and <b>ode</b>, and the conditional <b>bih</b> is an old aorist of <b>biti</b>.</p>`,
      d: [
        ['On ustade i ___ prozor.', ['otvori', 'otvoriše', 'otvorih'], 'He stood up and opened the window.'],
        ['Ja ___ da je dosta.', ['rekoh', 'reče', 'rekoše'], 'I said that it was enough.'],
        ['Oni ___ kasno navečer.', ['dođoše', 'dođe', 'dođoh'], 'They came late in the evening.'],
        ['Mi ___ u grad.', ['odosmo', 'odoste', 'ode'], 'We went into town.'],
        ['Ona ___ i nasmija se.', ['pogleda', 'pogledah', 'pogledaše'], 'She looked and burst out laughing.'],
        ['Vi ___ sve.', ['vidjeste', 'vidjesmo', 'vidje'], 'You saw everything.'],
      ] },

    { id: 'register', t: 'Register: umrijeti, preminuti, poginuti', lv: 'C2',
      body: `<p>Many meanings have several words that differ in register. <b>umrijeti</b> is neutral, <b>preminuti</b> formal and respectful, <b>poginuti</b> means to be killed in an accident or a war, <b>uginuti</b> is used for animals and <b>krepati</b> is crude.</p>
<p>Address works the same way: <b>vi</b> and <b>gospodine / gospođo</b> to strangers and superiors, <b>ti</b> and <b>bok</b> to friends. Note <b>Dobra večer</b>, not <b>Dobar večer</b>.</p>`,
      d: [
        ['Moj djed je ___ prošle godine u snu.', ['umro', 'poginuo', 'krepao'], 'My grandfather died in his sleep last year.'],
        ['Tri osobe su ___ u prometnoj nesreći.', ['poginule', 'krepale', 'zaspale'], 'Three people were killed in a traffic accident.'],
        ['Pas nam je ___ od starosti.', ['uginuo', 'poginuo', 'preminuo'], 'Our dog died of old age.'],
        ['Profesor je ___ u 85. godini života.', ['preminuo', 'krepao', 'uginuo'], 'The professor passed away at the age of 85.'],
        ['Dobar dan, gospodine, kako ___?', ['ste', 'si', 'sam'], 'Good afternoon, sir, how are you?'],
        ['___, stari, što ima?', ['Bok', 'Poštovani', 'Dobar večer'], "Hi, mate, what's up?"],
      ] },
  ],
  verbs: [
    ['biti', 'to be', ['sam', 'si', 'je', 'smo', 'ste', 'su'], ['sam bio / bila', 'si bio / bila', 'je bio / bila', 'smo bili / bile', 'ste bili / bile', 'su bili / bile']],
    ['imati', 'to have', ['imam', 'imaš', 'ima', 'imamo', 'imate', 'imaju'], ['sam imao / imala', 'si imao / imala', 'je imao / imala', 'smo imali / imale', 'ste imali / imale', 'su imali / imale']],
    ['raditi', 'to work, to do', ['radim', 'radiš', 'radi', 'radimo', 'radite', 'rade'], ['sam radio / radila', 'si radio / radila', 'je radio / radila', 'smo radili / radile', 'ste radili / radile', 'su radili / radile']],
    ['htjeti', 'to want', ['hoću', 'hoćeš', 'hoće', 'hoćemo', 'hoćete', 'hoće'], ['sam htio / htjela', 'si htio / htjela', 'je htio / htjela', 'smo htjeli / htjele', 'ste htjeli / htjele', 'su htjeli / htjele']],
    ['moći', 'to be able to, can', ['mogu', 'možeš', 'može', 'možemo', 'možete', 'mogu'], ['sam mogao / mogla', 'si mogao / mogla', 'je mogao / mogla', 'smo mogli / mogle', 'ste mogli / mogle', 'su mogli / mogle']],
    ['morati', 'to have to, must', ['moram', 'moraš', 'mora', 'moramo', 'morate', 'moraju'], ['sam morao / morala', 'si morao / morala', 'je morao / morala', 'smo morali / morale', 'ste morali / morale', 'su morali / morale']],
    ['ići', 'to go', ['idem', 'ideš', 'ide', 'idemo', 'idete', 'idu'], ['sam išao / išla', 'si išao / išla', 'je išao / išla', 'smo išli / išle', 'ste išli / išle', 'su išli / išle']],
    ['doći', 'to come', ['dođem', 'dođeš', 'dođe', 'dođemo', 'dođete', 'dođu'], ['sam došao / došla', 'si došao / došla', 'je došao / došla', 'smo došli / došle', 'ste došli / došle', 'su došli / došle']],
    ['znati', 'to know', ['znam', 'znaš', 'zna', 'znamo', 'znate', 'znaju'], ['sam znao / znala', 'si znao / znala', 'je znao / znala', 'smo znali / znale', 'ste znali / znale', 'su znali / znale']],
    ['govoriti', 'to speak', ['govorim', 'govoriš', 'govori', 'govorimo', 'govorite', 'govore'], ['sam govorio / govorila', 'si govorio / govorila', 'je govorio / govorila', 'smo govorili / govorile', 'ste govorili / govorile', 'su govorili / govorile']],
    ['vidjeti', 'to see', ['vidim', 'vidiš', 'vidi', 'vidimo', 'vidite', 'vide'], ['sam vidio / vidjela', 'si vidio / vidjela', 'je vidio / vidjela', 'smo vidjeli / vidjele', 'ste vidjeli / vidjele', 'su vidjeli / vidjele']],
    ['jesti', 'to eat', ['jedem', 'jedeš', 'jede', 'jedemo', 'jedete', 'jedu'], ['sam jeo / jela', 'si jeo / jela', 'je jeo / jela', 'smo jeli / jele', 'ste jeli / jele', 'su jeli / jele']],
    ['piti', 'to drink', ['pijem', 'piješ', 'pije', 'pijemo', 'pijete', 'piju'], ['sam pio / pila', 'si pio / pila', 'je pio / pila', 'smo pili / pile', 'ste pili / pile', 'su pili / pile']],
    ['živjeti', 'to live', ['živim', 'živiš', 'živi', 'živimo', 'živite', 'žive'], ['sam živio / živjela', 'si živio / živjela', 'je živio / živjela', 'smo živjeli / živjele', 'ste živjeli / živjele', 'su živjeli / živjele']],
    ['voljeti', 'to love, to like', ['volim', 'voliš', 'voli', 'volimo', 'volite', 'vole'], ['sam volio / voljela', 'si volio / voljela', 'je volio / voljela', 'smo voljeli / voljele', 'ste voljeli / voljele', 'su voljeli / voljele']],
    ['čitati', 'to read', ['čitam', 'čitaš', 'čita', 'čitamo', 'čitate', 'čitaju'], ['sam čitao / čitala', 'si čitao / čitala', 'je čitao / čitala', 'smo čitali / čitale', 'ste čitali / čitale', 'su čitali / čitale']],
    ['pisati', 'to write', ['pišem', 'pišeš', 'piše', 'pišemo', 'pišete', 'pišu'], ['sam pisao / pisala', 'si pisao / pisala', 'je pisao / pisala', 'smo pisali / pisale', 'ste pisali / pisale', 'su pisali / pisale']],
    ['učiti', 'to learn, to study', ['učim', 'učiš', 'uči', 'učimo', 'učite', 'uče'], ['sam učio / učila', 'si učio / učila', 'je učio / učila', 'smo učili / učile', 'ste učili / učile', 'su učili / učile']],
    ['spavati', 'to sleep', ['spavam', 'spavaš', 'spava', 'spavamo', 'spavate', 'spavaju'], ['sam spavao / spavala', 'si spavao / spavala', 'je spavao / spavala', 'smo spavali / spavale', 'ste spavali / spavale', 'su spavali / spavale']],
    ['razumjeti', 'to understand', ['razumijem', 'razumiješ', 'razumije', 'razumijemo', 'razumijete', 'razumiju'], ['sam razumio / razumjela', 'si razumio / razumjela', 'je razumio / razumjela', 'smo razumjeli / razumjele', 'ste razumjeli / razumjele', 'su razumjeli / razumjele']],
    ['putovati', 'to travel', ['putujem', 'putuješ', 'putuje', 'putujemo', 'putujete', 'putuju'], ['sam putovao / putovala', 'si putovao / putovala', 'je putovao / putovala', 'smo putovali / putovale', 'ste putovali / putovale', 'su putovali / putovale']],
    ['gledati', 'to watch, to look', ['gledam', 'gledaš', 'gleda', 'gledamo', 'gledate', 'gledaju'], ['sam gledao / gledala', 'si gledao / gledala', 'je gledao / gledala', 'smo gledali / gledale', 'ste gledali / gledale', 'su gledali / gledale']],
    ['kupiti', 'to buy', ['kupim', 'kupiš', 'kupi', 'kupimo', 'kupite', 'kupe'], ['sam kupio / kupila', 'si kupio / kupila', 'je kupio / kupila', 'smo kupili / kupile', 'ste kupili / kupile', 'su kupili / kupile']],
    ['dati', 'to give', ['dam', 'daš', 'da', 'damo', 'date', 'daju'], ['sam dao / dala', 'si dao / dala', 'je dao / dala', 'smo dali / dale', 'ste dali / dale', 'su dali / dale']],
    ['uzeti', 'to take', ['uzmem', 'uzmeš', 'uzme', 'uzmemo', 'uzmete', 'uzmu'], ['sam uzeo / uzela', 'si uzeo / uzela', 'je uzeo / uzela', 'smo uzeli / uzele', 'ste uzeli / uzele', 'su uzeli / uzele']],
    ['kuhati', 'to cook', ['kuham', 'kuhaš', 'kuha', 'kuhamo', 'kuhate', 'kuhaju'], ['sam kuhao / kuhala', 'si kuhao / kuhala', 'je kuhao / kuhala', 'smo kuhali / kuhale', 'ste kuhali / kuhale', 'su kuhali / kuhale']],
  ],
};
