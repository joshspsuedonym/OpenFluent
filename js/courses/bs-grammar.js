// OpenFluent grammar for Bosnian: topics with drills (A1 to C2) and verb tables. Same formats as grammar.js.
// The right answer comes first in every drill. Topic ids never change: progress refers to them.
window.OL_GRAMMAR = window.OL_GRAMMAR || {};
window.OL_GRAMMAR.bs = {
  pron: ['ja', 'ti', 'on / ona', 'mi', 'vi', 'oni / one'],
  pastNote: 'The everyday past is the short form of biti (sam, si, je, smo, ste, su) plus a form that agrees with the speaker: -o for a man (radio), -la for a woman (radila), -li for men or mixed groups, -le for women only. Without a pronoun the little word moves to second place: Radio sam.',
  topics: [
    { id: 'gender', t: 'Gender: ovaj, ova, ovo', lv: 'A1',
      body: `<p>The last letter usually shows the gender. A consonant is masculine (<b>ovaj grad</b>), <b>-a</b> is feminine (<b>ova kahva</b>), and <b>-o</b> or <b>-e</b> is neuter (<b>ovo selo, ovo more</b>).</p>
<table><tr><td></td><td>masculine</td><td>feminine</td><td>neuter</td></tr><tr><td>this</td><td>ovaj</td><td>ova</td><td>ovo</td></tr><tr><td>my</td><td>moj</td><td>moja</td><td>moje</td></tr><tr><td>your</td><td>tvoj</td><td>tvoja</td><td>tvoje</td></tr><tr><td>one</td><td>jedan</td><td>jedna</td><td>jedno</td></tr></table>
<p>Some feminine nouns end in a consonant: <b>noć, ljubav, stvar</b>. Some men's words end in <b>-a</b>: <b>ovaj kolega, ovaj sudija</b>.</p>`,
      d: [
        ['___ kahva je hladna.', ['Ova', 'Ovaj', 'Ovo'], 'This coffee is cold.'],
        ['To je ___ kuća.', ['moja', 'moj', 'moje'], 'That is my house.'],
        ['___ dijete spava.', ['Ovo', 'Ova', 'Ovaj'], 'This child is sleeping.'],
        ['To je ___ grad.', ['moj', 'moja', 'moje'], 'That is my town.'],
        ['Gdje je ___ selo?', ['tvoje', 'tvoja', 'tvoj'], 'Where is your village?'],
        ['To je bila duga ___.', ['noć', 'dan', 'ljeto'], 'It was a long night.'],
      ] },
    { id: 'adjagree', t: 'Adjectives: dobar, dobra, dobro', lv: 'A1',
      body: `<p>Adjectives match their noun in gender and number: <b>dobar sok, dobra kahva, dobro vino</b>.</p>
<table><tr><td></td><td>masculine</td><td>feminine</td><td>neuter</td></tr><tr><td>singular</td><td>mlad</td><td>mlada</td><td>mlado</td></tr><tr><td>plural</td><td>mladi</td><td>mlade</td><td>mlada</td></tr></table>
<p>Many masculine adjectives lose an <b>a</b> in the other forms: <b>dobar → dobra</b>, <b>hladan → hladna</b>. Before a noun you will often hear the long form: <b>novi auto</b>, <b>stari most</b>.</p>`,
      d: [
        ['Moja sestra je ___.', ['visoka', 'visok', 'visoko'], 'My sister is tall.'],
        ['Ovo je ___ sok.', ['dobar', 'dobra', 'dobro'], 'This is good juice.'],
        ['Ove cipele su ___.', ['skupe', 'skup', 'skupi'], 'These shoes are expensive.'],
        ['More je ___.', ['hladno', 'hladan', 'hladna'], 'The sea is cold.'],
        ['Kupio sam ___ auto.', ['novi', 'novu', 'nova'], 'I bought a new car.'],
        ['Moji prijatelji su ___.', ['mladi', 'mlade', 'mlada'], 'My friends are young.'],
      ] },
    { id: 'present', t: 'The present tense: radim, čitam, pišem', lv: 'A1',
      body: `<p>There are three main patterns. Learn the <b>ja</b> form and the <b>oni</b> form; the rest follow.</p>
<table><tr><td></td><td>čitati</td><td>raditi</td><td>pisati</td></tr><tr><td>ja</td><td>čitam</td><td>radim</td><td>pišem</td></tr><tr><td>ti</td><td>čitaš</td><td>radiš</td><td>pišeš</td></tr><tr><td>on, ona</td><td>čita</td><td>radi</td><td>piše</td></tr><tr><td>mi</td><td>čitamo</td><td>radimo</td><td>pišemo</td></tr><tr><td>vi</td><td>čitate</td><td>radite</td><td>pišete</td></tr><tr><td>oni, one</td><td>čitaju</td><td>rade</td><td>pišu</td></tr></table>
<p>One form covers “I read” and “I am reading”. Pronouns are usually dropped: <b>Radim u banci.</b></p>`,
      d: [
        ['___ u kancelariji.', ['Radim', 'Radi', 'Rade'], 'I work in an office.'],
        ['Šta ti ___?', ['radiš', 'radi', 'radim'], 'What are you doing?'],
        ['Oni ___ novine.', ['čitaju', 'čitam', 'čitate'], 'They are reading the newspaper.'],
        ['Mi ___ bosanski.', ['govorimo', 'govore', 'govorite'], 'We speak Bosnian.'],
        ['Gdje vi ___?', ['živite', 'živi', 'živim'], 'Where do you live?'],
        ['Ona ___ pismo.', ['piše', 'pišem', 'pišu'], 'She is writing a letter.'],
      ] },
    { id: 'biti', t: 'To be: sam, si, je', lv: 'A1',
      body: `<p><b>biti</b> has short forms, used most of the time, and long forms for questions, emphasis and short answers.</p>
<table><tr><td></td><td>short</td><td>long</td><td>not</td></tr><tr><td>ja</td><td>sam</td><td>jesam</td><td>nisam</td></tr><tr><td>ti</td><td>si</td><td>jesi</td><td>nisi</td></tr><tr><td>on, ona</td><td>je</td><td>jeste</td><td>nije</td></tr><tr><td>mi</td><td>smo</td><td>jesmo</td><td>nismo</td></tr><tr><td>vi</td><td>ste</td><td>jeste</td><td>niste</td></tr><tr><td>oni, one</td><td>su</td><td>jesu</td><td>nisu</td></tr></table>
<p>A short form can never start a sentence: <b>Jesi li umoran?</b> (Are you tired?), <b>Umoran sam.</b> (I am tired.)</p>`,
      d: [
        ['Ja ___ iz Tuzle.', ['sam', 'si', 'je'], 'I am from Tuzla.'],
        ['Odakle ___ ti?', ['si', 'sam', 'su'], 'Where are you from?'],
        ['Mi ___ studenti.', ['smo', 'ste', 'su'], 'We are students.'],
        ['___ li vi umorni?', ['Jeste', 'Ste', 'Su'], 'Are you tired?'],
        ['Ja ___ ljekar, ja sam nastavnik.', ['nisam', 'nije', 'nisi'], 'I am not a doctor, I am a teacher.'],
        ['Oni ___ kod kuće.', ['su', 'je', 'smo'], 'They are at home.'],
      ] },
    { id: 'accusative', t: 'Accusative: the object', lv: 'A1',
      body: `<p>The thing you have, see, want or eat goes in the accusative.</p>
<table><tr><td>feminine -a → -u</td><td>kahva → kahvu</td></tr><tr><td>adjective -a → -u</td><td>dobra → dobru knjigu</td></tr><tr><td>masculine, a person or animal: + -a</td><td>brat → brata, pas → psa</td></tr><tr><td>masculine, a thing: no change</td><td>film → film</td></tr><tr><td>neuter: no change</td><td>selo → selo</td></tr></table>`,
      d: [
        ['Volim ___.', ['kahvu', 'kahva', 'kahvi'], 'I love coffee.'],
        ['Vidim ___.', ['brata', 'brat', 'bratu'], 'I can see my brother.'],
        ['Čitam ___ knjigu.', ['dobru', 'dobra', 'dobre'], 'I am reading a good book.'],
        ['Imam ___.', ['psa', 'pas', 'psu'], 'I have a dog.'],
        ['Gledamo ___.', ['film', 'filma', 'filmu'], 'We are watching a film.'],
        ['Zovem ___.', ['mamu', 'mama', 'mami'], 'I am calling Mum.'],
      ] },
    { id: 'genitive', t: 'Genitive: nemam vremena', lv: 'A1',
      body: `<p>The genitive answers “of what?” and “from where?”. It follows <b>nema</b> (there is no), <b>iz, od, do, kod, bez</b> and amounts.</p>
<table><tr><td>masculine, neuter</td><td>+ -a</td><td>otac → oca, Mostar → Mostara, selo → sela</td></tr><tr><td>feminine -a</td><td>→ -e</td><td>voda → vode, kahva → kahve</td></tr></table>
<p><b>Idem kod prijatelja</b> = I am going to my friend's place. <b>Šoljica kahve</b> = a cup of coffee.</p>`,
      d: [
        ['Nemam ___.', ['vremena', 'vrijeme', 'vremenu'], 'I have no time.'],
        ['Ovo je kuća moga ___.', ['oca', 'otac', 'ocu'], "This is my father's house."],
        ['Ovdje nema ___.', ['vode', 'voda', 'vodu'], 'There is no water here.'],
        ['Idem kod ___.', ['prijatelja', 'prijatelj', 'prijatelju'], "I am going to my friend's."],
        ['Šoljicu ___, molim.', ['kahve', 'kahva', 'kahvu'], 'A cup of coffee, please.'],
        ['Ja sam iz ___.', ['Mostara', 'Mostar', 'Mostaru'], 'I am from Mostar.'],
      ] },
    { id: 'locative', t: 'Locative: u gradu, na stolu', lv: 'A1',
      body: `<p>After <b>u</b> (in) and <b>na</b> (on, at) for a place where something is, and after <b>o</b> (about), use the locative.</p>
<table><tr><td>masculine, neuter</td><td>+ -u</td><td>grad → u gradu, Sarajevo → u Sarajevu</td></tr><tr><td>feminine -a</td><td>→ -i</td><td>banka → u banci, škola → u školi</td></tr></table>
<p>Watch the sound changes before <b>-i</b>: <b>k → c</b> (banka → banci), <b>g → z</b> (knjiga → knjizi), <b>h → s</b> (svrha → svrsi).</p>`,
      d: [
        ['Živim u ___.', ['Sarajevu', 'Sarajevo', 'Sarajeva'], 'I live in Sarajevo.'],
        ['Knjiga je na ___.', ['stolu', 'sto', 'stola'], 'The book is on the table.'],
        ['Radim u ___.', ['banci', 'banka', 'banku'], 'I work in a bank.'],
        ['Pričamo o ___.', ['filmu', 'film', 'filma'], 'We are talking about the film.'],
        ['Sjedimo u ___.', ['kuhinji', 'kuhinja', 'kuhinju'], 'We are sitting in the kitchen.'],
        ['Djeca su u ___.', ['školi', 'škola', 'školu'], 'The children are at school.'],
      ] },
    { id: 'past', t: 'The past tense: bio sam, bila sam', lv: 'A1',
      body: `<p>The past is the short form of <b>biti</b> plus a form that agrees with the subject.</p>
<table><tr><td></td><td>a man</td><td>a woman</td></tr><tr><td>ja</td><td>radio sam</td><td>radila sam</td></tr><tr><td>ti</td><td>radio si</td><td>radila si</td></tr><tr><td>on, ona</td><td>radio je</td><td>radila je</td></tr><tr><td>mi</td><td>radili smo</td><td>radile smo</td></tr><tr><td>vi</td><td>radili ste</td><td>radile ste</td></tr><tr><td>oni, one</td><td>radili su</td><td>radile su</td></tr></table>
<p>Use <b>-li</b> for groups with at least one man. Some verbs change: <b>ići → išao, išla</b>; <b>doći → došao, došla</b>; <b>moći → mogao, mogla</b>.</p>`,
      d: [
        ['Jučer ___ radio.', ['sam', 'si', 'su'], 'Yesterday I worked.'],
        ['Amra je ___ pismo.', ['napisala', 'napisao', 'napisali'], 'Amra wrote a letter.'],
        ['Mi smo ___ u Mostaru.', ['bili', 'bio', 'bila'], 'We were in Mostar.'],
        ['Gdje si ___, Emire?', ['bio', 'bila', 'bili'], 'Where have you been, Emir?'],
        ['Oni ___ došli kasno.', ['su', 'smo', 'je'], 'They came late.'],
        ['Nisam ___ kahvu.', ['popio', 'popiti', 'popijem'], 'I did not drink the coffee.'],
      ] },
    { id: 'future', t: 'The future: radit ću', lv: 'A2',
      body: `<p>The future is <b>ću, ćeš, će, ćemo, ćete, će</b> plus the infinitive. When the infinitive comes first, Bosnian drops its final <b>-i</b> and writes the two words apart: <b>radit ću</b>, <b>gledat ćemo</b>. Verbs in <b>-ći</b> keep it: <b>doći ću</b>.</p>
<table><tr><td>I will work</td><td>Ja ću raditi. / Radit ću.</td></tr><tr><td>I will not work</td><td>Neću raditi.</td></tr><tr><td>Will you work?</td><td>Hoćeš li raditi?</td></tr></table>`,
      d: [
        ['Sutra ___ raditi.', ['ću', 'ćeš', 'ćete'], 'Tomorrow I will work.'],
        ['Putovat ___ u Neum.', ['ćemo', 'ćete', 'ću'], 'We will travel to Neum.'],
        ['Oni će ___ sutra.', ['doći', 'dođu', 'došli'], 'They will come tomorrow.'],
        ['Ja ___ biti kod kuće.', ['neću', 'nećeš', 'neće'], 'I will not be at home.'],
        ['___ li doći?', ['Hoćeš', 'Ćeš', 'Će'], 'Will you come?'],
        ['Gledat ___ film.', ['ću', 'ćeš', 'će'], 'I will watch a film.'],
      ] },
    { id: 'instrumental', t: 'Instrumental: s kim? čime?', lv: 'A2',
      body: `<p>The instrumental says who with (<b>s, sa</b>) and what with or by (no preposition).</p>
<table><tr><td>masculine, neuter</td><td>+ -om / -em</td><td>prijatelj → s prijateljem, voz → vozom, mlijeko → s mlijekom</td></tr><tr><td>feminine -a</td><td>→ -om</td><td>mama → s mamom, olovka → olovkom</td></tr></table>
<p>Tools and transport take no preposition: <b>pišem olovkom</b>, <b>putujem vozom</b>. People do: <b>idem s bratom</b>.</p>`,
      d: [
        ['Idem s ___.', ['prijateljem', 'prijatelj', 'prijatelja'], 'I am going with a friend.'],
        ['Pišem ___.', ['olovkom', 'olovka', 'olovku'], 'I am writing with a pencil.'],
        ['Putujemo ___.', ['vozom', 'voz', 'vozu'], 'We are travelling by train.'],
        ['Čaj s ___, molim.', ['mlijekom', 'mlijeko', 'mlijeka'], 'Tea with milk, please.'],
        ['Razgovarala sam s ___.', ['mamom', 'mama', 'mamu'], 'I talked to Mum.'],
        ['Bavi se ___.', ['sportom', 'sport', 'sportu'], 'He does sport.'],
      ] },
    { id: 'dative', t: 'Dative: mi, ti, mu, joj', lv: 'A2',
      body: `<p>The dative is “to someone” or “for someone”. Its short pronouns are everywhere.</p>
<table><tr><td>ja</td><td>mi</td><td>mi</td><td>nam</td></tr><tr><td>ti</td><td>ti</td><td>vi</td><td>vam</td></tr><tr><td>on</td><td>mu</td><td>oni</td><td>im</td></tr><tr><td>ona</td><td>joj</td><td></td><td></td></tr></table>
<p>Feelings use the dative: <b>Hladno mi je</b> (I am cold), <b>Sviđa mi se</b> (I like it). Nouns: <b>mama → mami</b>, <b>ljekar → ljekaru</b>.</p>`,
      d: [
        ['Daj ___ knjigu.', ['mi', 'me', 'ja'], 'Give me the book.'],
        ['Pišem pismo ___.', ['mami', 'mama', 'mamu'], 'I am writing a letter to Mum.'],
        ['Kako ___ je?', ['ti', 'te', 'tvoj'], 'How are you doing?'],
        ['Hladno ___ je.', ['mi', 'me', 'ja'], 'I am cold.'],
        ['Sviđa ___ se ovaj grad.', ['mi', 'me', 'moj'], 'I like this town.'],
        ['Pomozi ___!', ['nam', 'nas', 'naš'], 'Help us!'],
      ] },
    { id: 'aspect', t: 'Aspect: čitati or pročitati', lv: 'A2',
      body: `<p>Most verbs come in pairs. The imperfective is for actions in progress or repeated; the perfective is for one complete action.</p>
<table><tr><td>imperfective</td><td>perfective</td></tr><tr><td>čitati</td><td>pročitati</td></tr><tr><td>pisati</td><td>napisati</td></tr><tr><td>završavati</td><td>završiti</td></tr><tr><td>otvarati</td><td>otvoriti</td></tr><tr><td>čekati</td><td>sačekati</td></tr></table>
<p>A perfective present cannot describe what is happening now: <b>Sada pišem</b>, never <i>sada napišem</i>. It is used after <b>ako, kad, da</b>: <b>Ako nađeš ključeve…</b></p>`,
      d: [
        ['Sada ___ pismo.', ['pišem', 'napišem', 'napisati'], 'I am writing a letter now.'],
        ['Jučer sam ___ cijelu knjigu.', ['pročitao', 'čitati', 'čitam'], 'Yesterday I read the whole book.'],
        ['Moram ___ ovaj zadatak do petka.', ['završiti', 'završavam', 'završio'], 'I have to finish this task by Friday.'],
        ['Ako ___ ključeve, javi mi.', ['nađeš', 'nalaziš', 'našao'], 'If you find the keys, let me know.'],
        ['Dva sata sam ___ autobus.', ['čekao', 'sačekao', 'čekam'], 'I waited for the bus for two hours.'],
      ] },
    { id: 'motion', t: 'Going: u, na, kod', lv: 'A2',
      body: `<p>After a verb of going, <b>u</b> and <b>na</b> take the accusative: <b>idem u grad, idem na pijacu</b>. To a person's place: <b>kod</b> + genitive: <b>idem kod ljekara</b>.</p>
<table><tr><td>where to?</td><td>where?</td><td>where from?</td></tr><tr><td>u školu</td><td>u školi</td><td>iz škole</td></tr><tr><td>na posao</td><td>na poslu</td><td>s posla</td></tr><tr><td>kod nane</td><td>kod nane</td><td>od nane</td></tr></table>
<p>Places that take <b>na</b>: <b>pijaca, pošta, posao, more, fakultet, koncert, stanica</b>. Most others take <b>u</b>.</p>`,
      d: [
        ['Idem ___ grad.', ['u', 'na', 'od'], 'I am going into town.'],
        ['Idem ___ pijacu.', ['na', 'u', 's'], 'I am going to the market.'],
        ['Idem ___ ljekara.', ['kod', 'u', 'na'], 'I am going to the doctor.'],
        ['Vraćam se ___ posla.', ['s', 'na', 'u'], 'I am coming back from work.'],
        ['Svake godine ___ na more.', ['idemo', 'ide', 'ići'], 'Every year we go to the sea.'],
        ['Došla je ___ Njemačke.', ['iz', 'u', 'na'], 'She came from Germany.'],
      ] },
    { id: 'numbers', t: 'Numbers: dva brata, pet braće', lv: 'A2',
      body: `<p>After <b>dva, tri, četiri</b> (and <b>oba</b>) masculine and neuter nouns end in <b>-a</b>, feminine in <b>-e</b>. From <b>pet</b> up, use the genitive plural.</p>
<table><tr><td>1</td><td>jedan brat</td><td>jedna sestra</td></tr><tr><td>2–4</td><td>dva brata</td><td>tri sestre</td></tr><tr><td>5+</td><td>pet maraka</td><td>deset jabuka</td></tr></table>
<p>Numbers ending in <b>jedan</b> take the singular: <b>dvadeset i jedan dan</b>.</p>`,
      d: [
        ['Imam dva ___.', ['brata', 'brat', 'braće'], 'I have two brothers.'],
        ['Kupila sam pet ___.', ['jabuka', 'jabuke', 'jabuku'], 'I bought five apples.'],
        ['To košta deset ___.', ['maraka', 'marke', 'marka'], 'That costs ten marks.'],
        ['Imamo tri ___.', ['sestre', 'sestara', 'sestru'], 'We have three sisters.'],
        ['U sobi su četiri ___.', ['stolice', 'stolica', 'stolicu'], 'There are four chairs in the room.'],
        ['Čekam već dvadeset ___.', ['minuta', 'minute', 'minutu'], 'I have been waiting for twenty minutes.'],
      ] },
    { id: 'comparing', t: 'Comparing: veći, najbolji', lv: 'A2',
      body: `<p>Add <b>-iji</b> or <b>-ji</b> for “more”, and put <b>naj-</b> in front for “most”. “Than” is <b>od</b> + genitive or <b>nego</b>.</p>
<table><tr><td>star</td><td>stariji</td><td>najstariji</td></tr><tr><td>jeftin</td><td>jeftiniji</td><td>najjeftiniji</td></tr><tr><td>velik</td><td>veći</td><td>najveći</td></tr><tr><td>dobar</td><td>bolji</td><td>najbolji</td></tr><tr><td>brz</td><td>brži</td><td>najbrži</td></tr></table>
<p>Adverbs end in <b>-e</b>: <b>brže</b> (faster), <b>toplije</b> (warmer), <b>bolje</b> (better).</p>`,
      d: [
        ['Sarajevo je ___ od Mostara.', ['veće', 'veći', 'velik'], 'Sarajevo is bigger than Mostar.'],
        ['Moj brat je ___ od mene.', ['stariji', 'starija', 'starije'], 'My brother is older than me.'],
        ['Ovo je ___ kahva u gradu.', ['najbolja', 'najbolji', 'bolje'], 'This is the best coffee in town.'],
        ['Danas je ___ nego jučer.', ['toplije', 'topliji', 'toplo'], 'Today it is warmer than yesterday.'],
        ['Ona trči ___ od mene.', ['brže', 'brži', 'brza'], 'She runs faster than me.'],
        ['Ovaj stan je ___ od onog.', ['jeftiniji', 'jeftinija', 'jeftinije'], 'This flat is cheaper than that one.'],
      ] },
    { id: 'commands', t: 'Commands: dođi, nemoj', lv: 'B1',
      body: `<p>Take the <b>oni</b> present and change the ending: <b>-aju → -aj</b> (čitaj), <b>-e → -i</b> (radi, piši). For <b>vi</b> add <b>-te</b>: <b>čitajte, radite, sjednite</b>.</p>
<p>To forbid, use <b>ne</b> + imperfective (<b>ne diraj</b>) or <b>nemoj / nemojte</b> + infinitive (<b>nemoj plakati</b>). “Let's” is the <b>mi</b> present: <b>idemo!</b>, <b>hajdemo!</b></p>`,
      d: [
        ['___ mi, molim te!', ['Pomozi', 'Pomoći', 'Pomažeš'], 'Help me, please!'],
        ['Nemoj ___!', ['plakati', 'plači', 'plakao'], 'Do not cry!'],
        ['___ ovdje, molim vas.', ['Sjednite', 'Sjedni', 'Sjesti'], 'Sit here, please.'],
        ['Ne ___ to!', ['diraj', 'dirati', 'dirao'], 'Do not touch that!'],
        ['___ prozor, hladno je.', ['Zatvori', 'Zatvoriti', 'Zatvorio'], 'Close the window, it is cold.'],
        ['Djeco, ___ tiše!', ['pričajte', 'pričati', 'pričaju'], 'Children, talk more quietly!'],
      ] },
    { id: 'would', t: 'Would: htio bih, da imam', lv: 'B1',
      body: `<p>The conditional is <b>bih, bi, bi, bismo, biste, bi</b> plus the past form: <b>htio bih</b> (I would like), <b>išla bih</b> (I would go).</p>
<table><tr><td>ja</td><td>bih</td><td>mi</td><td>bismo</td></tr><tr><td>ti</td><td>bi</td><td>vi</td><td>biste</td></tr><tr><td>on, ona</td><td>bi</td><td>oni</td><td>bi</td></tr></table>
<p>For “if”, use <b>da</b> + present for a dream (<b>Da imam novca…</b>) or <b>kad bih</b> + past form (<b>Kad bih znao…</b>).</p>`,
      d: [
        ['Htio ___ kahvu.', ['bih', 'bi', 'bismo'], 'I would like a coffee.'],
        ['Da imam novca, ___ bih na more.', ['išao', 'ići', 'idem'], 'If I had money, I would go to the sea.'],
        ['Da li ___ mi pomogla?', ['bi', 'bih', 'bismo'], 'Would you help me?'],
        ['Kad bih znao, ___ bih ti.', ['rekao', 'reći', 'kažem'], 'If I knew, I would tell you.'],
        ['Mi ___ voljeli doći.', ['bismo', 'bi', 'biste'], 'We would like to come.'],
        ['Na tvom mjestu, ja to ne ___ uradio.', ['bih', 'bi', 'bismo'], 'In your place, I would not do that.'],
      ] },
    { id: 'da', t: 'I want you to: da + present', lv: 'B1',
      body: `<p>When the second verb has a different subject, use <b>da</b> + present: <b>Hoću da dođeš</b> (I want you to come). Bosnian also often uses <b>da</b> + present where English has “to”: <b>Moram da idem</b> = <b>Moram ići</b>.</p>
<p><b>da</b> also means “so that”: <b>Došao sam da ti pomognem.</b> After <b>da</b>, never use the infinitive.</p>`,
      d: [
        ['Hoću da ___ sa mnom.', ['dođeš', 'doći', 'došao'], 'I want you to come with me.'],
        ['Moram da ___ ranije.', ['ustanem', 'ustao', 'ustani'], 'I have to get up earlier.'],
        ['Mama želi da ___ ljekar.', ['budem', 'sam', 'biti'], 'Mum wants me to be a doctor.'],
        ['Zamolila me da ___ prozor.', ['zatvorim', 'zatvoriti', 'zatvorio'], 'She asked me to close the window.'],
        ['Došao sam ___ ti pomognem.', ['da', 'ako', 'jer'], 'I came to help you.'],
        ['Bolje je da ___ kući.', ['ideš', 'ići', 'išao'], 'It is better for you to go home.'],
      ] },
    { id: 'koji', t: 'Who, which, that: koji', lv: 'B1',
      body: `<p><b>koji, koja, koje</b> takes the gender of the noun it refers to and the case of its own role in the clause.</p>
<table><tr><td>nominative</td><td>čovjek koji stoji</td></tr><tr><td>accusative</td><td>žena koju sam vidio</td></tr><tr><td>locative</td><td>grad u kojem živim</td></tr><tr><td>instrumental</td><td>prijatelj s kojim radim</td></tr></table>
<p><b>djeca</b> is grammatically feminine singular: <b>djeca koja se igraju</b>.</p>`,
      d: [
        ['Čovjek ___ stoji tamo je moj otac.', ['koji', 'koja', 'koje'], 'The man who is standing there is my father.'],
        ['Žena ___ sam vidio je ljekarka.', ['koju', 'koja', 'kojoj'], 'The woman I saw is a doctor.'],
        ['Grad u ___ živim je mali.', ['kojem', 'koji', 'koja'], 'The town I live in is small.'],
        ['To je knjiga o ___ sam ti pričao.', ['kojoj', 'koja', 'koju'], 'That is the book I told you about.'],
        ['Prijatelj s ___ radim je iz Bihaća.', ['kojim', 'koji', 'kojeg'], 'The friend I work with is from Bihać.'],
        ['Djeca ___ se igraju u parku su glasna.', ['koja', 'koji', 'koje'], 'The children who are playing in the park are loud.'],
      ] },
    { id: 'reported', t: 'Reported speech: da, da li', lv: 'B1',
      body: `<p>Reported statements use <b>da</b>, reported yes/no questions use <b>da li</b> or <b>je li</b>, and other questions keep their question word.</p>
<p>The tense does not shift as in English: <b>Rekla je da dolazi sutra</b> = She said she was coming tomorrow.</p>`,
      d: [
        ['Rekao je ___ je umoran.', ['da', 'li', 'ako'], 'He said that he was tired.'],
        ['Pitala me je ___ sam gladan.', ['da li', 'da', 'jer'], 'She asked me whether I was hungry.'],
        ['Ne znam ___ je otišao.', ['gdje', 'koji', 'kome'], 'I do not know where he went.'],
        ['Rekla je da ___ sutra.', ['dolazi', 'dolaziti', 'dođi'], 'She said that she was coming tomorrow.'],
        ['Pitao je ___ košta karta.', ['koliko', 'kakav', 'koji'], 'He asked how much the ticket cost.'],
        ['Mislim ___ si u pravu.', ['da', 'li', 'kad'], 'I think you are right.'],
      ] },
    { id: 'clitics', t: 'Word order: little words second', lv: 'B1',
      body: `<p>Short words (<b>sam, si, je, ću, bih, mi, ti, mu, ga, je, se</b>) come in second place in the sentence, in a fixed order:</p>
<table><tr><td>1</td><td>li</td></tr><tr><td>2</td><td>sam, si, smo, ste, su, ću, bih…</td></tr><tr><td>3</td><td>dative: mi, ti, mu, joj</td></tr><tr><td>4</td><td>accusative: me, te, ga, je</td></tr><tr><td>5</td><td>se</td></tr><tr><td>6</td><td>je (is)</td></tr></table>
<p>So: <b>Dao sam mu ga</b>, <b>Sviđa mi se</b>, but <b>Dala mu ga je</b>, with <b>je</b> last.</p>`,
      d: [
        ['Rekao ___ je istinu.', ['mi', 'me', 'meni'], 'He told me the truth.'],
        ['Amra ___ zove svaki dan.', ['me', 'mi', 'ja'], 'Amra calls me every day.'],
        ['Jučer ___ vidio.', ['sam ga', 'ga sam', 'ga je sam'], 'I saw him yesterday.'],
        ['Dala ___ je knjigu.', ['mu', 'ga', 'on'], 'She gave him the book.'],
        ['Brat mi ___ pomogao.', ['je', 'sam', 'si'], 'My brother helped me.'],
        ['Sviđa ___ ovaj film.', ['mi se', 'se mi', 'me se'], 'I like this film.'],
      ] },
    { id: 'passive', t: 'The passive: sagrađen, se govori', lv: 'B2',
      body: `<p>The passive is <b>biti</b> + a passive form that agrees like an adjective: <b>most je sagrađen</b>, <b>prodavnica je zatvorena</b>, <b>pismo je poslano</b>.</p>
<p>Very often Bosnian uses <b>se</b> instead: <b>Ovdje se govori bosanski</b> (Bosnian is spoken here), <b>Kako se to kaže?</b> (How do you say that?).</p>
<table><tr><td>sagraditi</td><td>sagrađen</td></tr><tr><td>zatvoriti</td><td>zatvoren</td></tr><tr><td>poslati</td><td>poslan</td></tr><tr><td>prevesti</td><td>preveden</td></tr></table>`,
      d: [
        ['Most je ___ prije više od četiri stotine godina.', ['sagrađen', 'sagradio', 'sagraditi'], 'The bridge was built more than four hundred years ago.'],
        ['Prodavnica je ___ nedjeljom.', ['zatvorena', 'zatvoren', 'zatvoreno'], 'The shop is closed on Sundays.'],
        ['Ovdje se ___ bosanski.', ['govori', 'govorim', 'govoriti'], 'Bosnian is spoken here.'],
        ['Pismo je ___ jučer.', ['poslano', 'poslan', 'poslana'], 'The letter was sent yesterday.'],
        ['Vrata su ___.', ['otvorena', 'otvoren', 'otvorene'], 'The door is open.'],
        ['Knjige su ___ na engleski.', ['prevedene', 'prevedena', 'preveden'], 'The books have been translated into English.'],
      ] },
    { id: 'although', t: 'Although and despite: iako, uprkos', lv: 'B2',
      body: `<p><b>iako</b> and <b>mada</b> (although) start a clause with a verb. <b>uprkos</b> (despite) takes a noun in the dative: <b>uprkos kiši</b>, <b>uprkos svemu</b>.</p>
<p>Do not confuse with <b>zbog</b> (because of) + genitive: <b>zbog kiše</b>.</p>`,
      d: [
        ['___ je bio umoran, radio je do ponoći.', ['Iako', 'Jer', 'Zato'], 'Although he was tired, he worked until midnight.'],
        ['Izašli smo ___ kiši.', ['uprkos', 'iako', 'mada'], 'We went out despite the rain.'],
        ['Došla je, ___ je bila bolesna.', ['mada', 'uprkos', 'zbog'], 'She came, although she was ill.'],
        ['Nije došao ___ kiše.', ['zbog', 'iako', 'jer'], 'He did not come because of the rain.'],
        ['Ipak, ___ svemu, sretni smo.', ['uprkos', 'iako', 'mada'], 'Still, despite everything, we are happy.'],
        ['Skup je, ___ ćemo ga kupiti.', ['ali', 'jer', 'iako'], 'It is expensive, but we will buy it.'],
      ] },
    { id: 'verbcase', t: 'Verbs and their cases', lv: 'B2',
      body: `<p>Some verbs need a particular case. Learn them as pairs.</p>
<table><tr><td>genitive</td><td>bojati se, sjećati se, plašiti se</td><td>bojim se pasa</td></tr><tr><td>dative</td><td>vjerovati, pomagati, radovati se</td><td>vjerujem tebi</td></tr><tr><td>instrumental</td><td>baviti se, ponositi se</td><td>bavim se muzikom</td></tr><tr><td>accusative</td><td>čekati, tražiti</td><td>čekam autobus</td></tr></table>`,
      d: [
        ['Bojim se ___.', ['pasa', 'psima', 'pse'], 'I am afraid of dogs.'],
        ['Vjerujem ___.', ['tebi', 'tebe', 'tvoj'], 'I believe you.'],
        ['Sjećam se ___ djetinjstva.', ['svog', 'svom', 'svoje'], 'I remember my childhood.'],
        ['Pomažem ___.', ['mami', 'mamu', 'mama'], 'I help Mum.'],
        ['Bavim se ___.', ['muzikom', 'muziku', 'muzike'], 'I play music.'],
        ['Čekam ___.', ['autobus', 'autobusa', 'autobusu'], 'I am waiting for the bus.'],
        ['Radujem se ___.', ['odmoru', 'odmor', 'odmora'], 'I am looking forward to the holiday.'],
      ] },
    { id: 'gerunds', t: 'While doing: čitajući, pročitavši', lv: 'B2',
      body: `<p>The present adverb ends in <b>-ći</b> (from the <b>oni</b> form + <b>-ći</b>): <b>idu → idući</b>, <b>piju → pijući</b>, <b>pjevaju → pjevajući</b>. It means “while doing”.</p>
<p>The past adverb ends in <b>-vši</b> and comes from perfective verbs: <b>napisavši</b> (having written), <b>vidjevši</b> (having seen). It belongs to written style.</p>`,
      d: [
        ['___ kući, srela sam komšiju.', ['Idući', 'Ići', 'Idem'], 'Going home, I met a neighbour.'],
        ['Čitao je novine ___ kahvu.', ['pijući', 'piti', 'pije'], 'He read the paper while drinking coffee.'],
        ['___ pismo, otišao je na poštu.', ['Napisavši', 'Napisati', 'Napisao'], 'Having written the letter, he went to the post office.'],
        ['Djeca su ušla ___.', ['pjevajući', 'pjevati', 'pjevaju'], 'The children came in singing.'],
        ['Govorio je ___ se.', ['smiješeći', 'smiješiti', 'smiješio'], 'He spoke with a smile.'],
        ['___ to, shvatio sam istinu.', ['Vidjevši', 'Vidjeti', 'Vidio'], 'Having seen that, I understood the truth.'],
      ] },
    { id: 'nomatter', t: 'No matter how: ma koliko, ko god', lv: 'C1',
      body: `<p><b>ma koliko</b> = no matter how much; <b>ma ko</b> = whoever. <b>god</b> after a question word makes it general: <b>ko god</b> (whoever), <b>šta god</b> (whatever), <b>gdje god</b> (wherever).</p>
<p><b>bilo</b> before a question word means “any”: <b>bilo ko</b> (anyone), <b>bilo kada</b> (any time), <b>bilo koja knjiga</b> (any book).</p>`,
      d: [
        ['___ se trudio, nije uspio.', ['Ma koliko', 'Koliko ma', 'Ma kolika'], 'No matter how hard he tried, he did not succeed.'],
        ['Nazovi me ___ kada.', ['bilo', 'ikad', 'nikad'], 'Call me any time.'],
        ['Ko ___ dođe, reci da nisam tu.', ['god', 'bilo', 'ma'], 'Whoever comes, say I am not here.'],
        ['Gdje ___ da odeš, sjeti se nas.', ['god', 'bilo', 'ma'], 'Wherever you go, remember us.'],
        ['Uzmi ___ koju knjigu.', ['bilo', 'god', 'ma'], 'Take any book.'],
        ['Šta ___ odlučiš, podržat ću te.', ['god', 'bilo', 'ma'], 'Whatever you decide, I will support you.'],
      ] },
    { id: 'vocative', t: 'Calling someone: Emire, nano', lv: 'C1',
      body: `<p>When you call or address someone, nouns take the vocative.</p>
<table><tr><td>masculine</td><td>+ -e</td><td>Emir → Emire, brat → brate, gospodin → gospodine</td></tr><tr><td>after k, g, h</td><td>-če, -že, -še</td><td>junak → junače, Bog → Bože</td></tr><tr><td>after a soft consonant</td><td>+ -u</td><td>prijatelj → prijatelju</td></tr><tr><td>feminine -a</td><td>→ -o</td><td>majka → majko, nana → nano, sestra → sestro</td></tr><tr><td>special</td><td></td><td>sin → sine, otac → oče</td></tr></table>
<p>Women's names of two syllables usually stay the same: <b>Amra!</b>, <b>Lejla!</b></p>`,
      d: [
        ['Dobar dan, ___!', ['Emire', 'Emir', 'Emira'], 'Hello, Emir!'],
        ['Hvala, ___!', ['majko', 'majka', 'majku'], 'Thank you, mother!'],
        ['Dođi ovamo, ___!', ['sine', 'sin', 'sina'], 'Come here, son!'],
        ['Izvolite, ___.', ['gospodine', 'gospodin', 'gospodina'], 'Here you are, sir.'],
        ['Gdje si, ___?', ['prijatelju', 'prijatelj', 'prijatelja'], 'Where are you, my friend?'],
        ['Laku noć, ___!', ['nano', 'nana', 'nanu'], 'Good night, Grandma!'],
      ] },
    { id: 'register', t: 'Register: umrijeti, preminuti, poginuti', lv: 'C2',
      body: `<p>The same idea has different words for different situations.</p>
<table><tr><td>umrijeti</td><td>to die (neutral)</td></tr><tr><td>preminuti</td><td>to pass away (formal, in announcements)</td></tr><tr><td>poginuti</td><td>to be killed (in war or an accident)</td></tr><tr><td>uginuti</td><td>to die (of animals)</td></tr><tr><td>crknuti</td><td>to croak (vulgar, of people)</td></tr></table>
<p>Formal letters start with <b>Poštovani</b> / <b>Poštovana</b>, and <b>Vi</b> is written with a capital letter when you address one person politely.</p>`,
      d: [
        ['Nana je ___ u devedesetoj godini.', ['umrla', 'poginula', 'uginula'], 'Grandma died at the age of ninety.'],
        ['Vojnik je ___ u ratu.', ['poginuo', 'crkao', 'uginuo'], 'The soldier was killed in the war.'],
        ['Pas je ___ od starosti.', ['uginuo', 'poginuo', 'preminuo'], 'The dog died of old age.'],
        ['S tugom javljamo da je naš otac ___.', ['preminuo', 'crkao', 'uginuo'], 'We sadly announce that our father has passed away.'],
        ['___ gospodine Hadžiću,', ['Poštovani', 'Poštovana', 'Poštovano'], 'Dear Mr Hadžić,'],
        ['Hvala ___ na pomoći.', ['Vam', 'ti', 'tebi'], 'Thank you (formal) for your help.'],
      ] },
  ],
  verbs: [
    ['biti', 'to be', ['sam', 'si', 'je', 'smo', 'ste', 'su'], ['sam bio / bila', 'si bio / bila', 'je bio / bila', 'smo bili / bile', 'ste bili / bile', 'su bili / bile']],
    ['imati', 'to have', ['imam', 'imaš', 'ima', 'imamo', 'imate', 'imaju'], ['sam imao / imala', 'si imao / imala', 'je imao / imala', 'smo imali / imale', 'ste imali / imale', 'su imali / imale']],
    ['raditi', 'to work, to do', ['radim', 'radiš', 'radi', 'radimo', 'radite', 'rade'], ['sam radio / radila', 'si radio / radila', 'je radio / radila', 'smo radili / radile', 'ste radili / radile', 'su radili / radile']],
    ['čitati', 'to read', ['čitam', 'čitaš', 'čita', 'čitamo', 'čitate', 'čitaju'], ['sam čitao / čitala', 'si čitao / čitala', 'je čitao / čitala', 'smo čitali / čitale', 'ste čitali / čitale', 'su čitali / čitale']],
    ['pisati', 'to write', ['pišem', 'pišeš', 'piše', 'pišemo', 'pišete', 'pišu'], ['sam pisao / pisala', 'si pisao / pisala', 'je pisao / pisala', 'smo pisali / pisale', 'ste pisali / pisale', 'su pisali / pisale']],
    ['govoriti', 'to speak', ['govorim', 'govoriš', 'govori', 'govorimo', 'govorite', 'govore'], ['sam govorio / govorila', 'si govorio / govorila', 'je govorio / govorila', 'smo govorili / govorile', 'ste govorili / govorile', 'su govorili / govorile']],
    ['živjeti', 'to live', ['živim', 'živiš', 'živi', 'živimo', 'živite', 'žive'], ['sam živio / živjela', 'si živio / živjela', 'je živio / živjela', 'smo živjeli / živjele', 'ste živjeli / živjele', 'su živjeli / živjele']],
    ['ići', 'to go', ['idem', 'ideš', 'ide', 'idemo', 'idete', 'idu'], ['sam išao / išla', 'si išao / išla', 'je išao / išla', 'smo išli / išle', 'ste išli / išle', 'su išli / išle']],
    ['doći', 'to come', ['dođem', 'dođeš', 'dođe', 'dođemo', 'dođete', 'dođu'], ['sam došao / došla', 'si došao / došla', 'je došao / došla', 'smo došli / došle', 'ste došli / došle', 'su došli / došle']],
    ['jesti', 'to eat', ['jedem', 'jedeš', 'jede', 'jedemo', 'jedete', 'jedu'], ['sam jeo / jela', 'si jeo / jela', 'je jeo / jela', 'smo jeli / jele', 'ste jeli / jele', 'su jeli / jele']],
    ['piti', 'to drink', ['pijem', 'piješ', 'pije', 'pijemo', 'pijete', 'piju'], ['sam pio / pila', 'si pio / pila', 'je pio / pila', 'smo pili / pile', 'ste pili / pile', 'su pili / pile']],
    ['htjeti', 'to want', ['hoću', 'hoćeš', 'hoće', 'hoćemo', 'hoćete', 'hoće'], ['sam htio / htjela', 'si htio / htjela', 'je htio / htjela', 'smo htjeli / htjele', 'ste htjeli / htjele', 'su htjeli / htjele']],
    ['moći', 'can, to be able', ['mogu', 'možeš', 'može', 'možemo', 'možete', 'mogu'], ['sam mogao / mogla', 'si mogao / mogla', 'je mogao / mogla', 'smo mogli / mogle', 'ste mogli / mogle', 'su mogli / mogle']],
    ['znati', 'to know', ['znam', 'znaš', 'zna', 'znamo', 'znate', 'znaju'], ['sam znao / znala', 'si znao / znala', 'je znao / znala', 'smo znali / znale', 'ste znali / znale', 'su znali / znale']],
    ['vidjeti', 'to see', ['vidim', 'vidiš', 'vidi', 'vidimo', 'vidite', 'vide'], ['sam vidio / vidjela', 'si vidio / vidjela', 'je vidio / vidjela', 'smo vidjeli / vidjele', 'ste vidjeli / vidjele', 'su vidjeli / vidjele']],
    ['voljeti', 'to love, to like', ['volim', 'voliš', 'voli', 'volimo', 'volite', 'vole'], ['sam volio / voljela', 'si volio / voljela', 'je volio / voljela', 'smo voljeli / voljele', 'ste voljeli / voljele', 'su voljeli / voljele']],
    ['učiti', 'to learn, to study', ['učim', 'učiš', 'uči', 'učimo', 'učite', 'uče'], ['sam učio / učila', 'si učio / učila', 'je učio / učila', 'smo učili / učile', 'ste učili / učile', 'su učili / učile']],
    ['spavati', 'to sleep', ['spavam', 'spavaš', 'spava', 'spavamo', 'spavate', 'spavaju'], ['sam spavao / spavala', 'si spavao / spavala', 'je spavao / spavala', 'smo spavali / spavale', 'ste spavali / spavale', 'su spavali / spavale']],
    ['kupiti', 'to buy', ['kupim', 'kupiš', 'kupi', 'kupimo', 'kupite', 'kupe'], ['sam kupio / kupila', 'si kupio / kupila', 'je kupio / kupila', 'smo kupili / kupile', 'ste kupili / kupile', 'su kupili / kupile']],
    ['dati', 'to give', ['dam', 'daš', 'da', 'damo', 'date', 'daju'], ['sam dao / dala', 'si dao / dala', 'je dao / dala', 'smo dali / dale', 'ste dali / dale', 'su dali / dale']],
    ['kazati', 'to say, to tell', ['kažem', 'kažeš', 'kaže', 'kažemo', 'kažete', 'kažu'], ['sam kazao / kazala', 'si kazao / kazala', 'je kazao / kazala', 'smo kazali / kazale', 'ste kazali / kazale', 'su kazali / kazale']],
    ['uzeti', 'to take', ['uzmem', 'uzmeš', 'uzme', 'uzmemo', 'uzmete', 'uzmu'], ['sam uzeo / uzela', 'si uzeo / uzela', 'je uzeo / uzela', 'smo uzeli / uzele', 'ste uzeli / uzele', 'su uzeli / uzele']],
    ['razumjeti', 'to understand', ['razumijem', 'razumiješ', 'razumije', 'razumijemo', 'razumijete', 'razumiju'], ['sam razumio / razumjela', 'si razumio / razumjela', 'je razumio / razumjela', 'smo razumjeli / razumjele', 'ste razumjeli / razumjele', 'su razumjeli / razumjele']],
    ['čekati', 'to wait', ['čekam', 'čekaš', 'čeka', 'čekamo', 'čekate', 'čekaju'], ['sam čekao / čekala', 'si čekao / čekala', 'je čekao / čekala', 'smo čekali / čekale', 'ste čekali / čekale', 'su čekali / čekale']],
    ['putovati', 'to travel', ['putujem', 'putuješ', 'putuje', 'putujemo', 'putujete', 'putuju'], ['sam putovao / putovala', 'si putovao / putovala', 'je putovao / putovala', 'smo putovali / putovale', 'ste putovali / putovale', 'su putovali / putovale']],
    ['nositi', 'to carry, to wear', ['nosim', 'nosiš', 'nosi', 'nosimo', 'nosite', 'nose'], ['sam nosio / nosila', 'si nosio / nosila', 'je nosio / nosila', 'smo nosili / nosile', 'ste nosili / nosile', 'su nosili / nosile']],
    ['pjevati', 'to sing', ['pjevam', 'pjevaš', 'pjeva', 'pjevamo', 'pjevate', 'pjevaju'], ['sam pjevao / pjevala', 'si pjevao / pjevala', 'je pjevao / pjevala', 'smo pjevali / pjevale', 'ste pjevali / pjevale', 'su pjevali / pjevale']],
  ],
};
