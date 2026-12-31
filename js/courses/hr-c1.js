// OpenFluent: Croatian course, part 5 (CEFR C1). Adds units 41–50, each with three lessons, tips and a story.
// Same formats as hr.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.hr;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Leadership', 'Managing people, meetings and decisions', `
    <h3>While doing: -ći</h3>
    <p>The present adverbial participle ends in <b>-ći</b> and shows something happening at the same time: <b>slušajući</b> (listening), <b>gledajući</b> (watching), <b>radeći</b> (working). It belongs to formal and written style: <b>Slušajući zaposlenike, puno je naučila.</b></p>
    <h3>Given that</h3>
    <p><b>s obzirom na</b> + accusative = given, considering: <b>s obzirom na okolnosti</b>. <b>s obzirom na to da</b> + clause = given that.</p>
    <h3>Making a decision</h3>
    <p><b>donijeti odluku</b> = to make a decision (literally “bring”); passive <b>odluka je donesena</b>. A meeting is <b>sazvan</b> (called), <b>odgođen</b> (postponed) or <b>otkazan</b> (cancelled).</p>`, [
    L('Managing people', [
      ['voditi', 'to lead / to manage / to run', 'to lead', 'to manage', 'to run', 'to take (someone)'],
      ['zaposlenik', 'employee'],
      ['tim', 'team'],
      ['delegirati', 'to delegate'],
      ['motivirati', 'to motivate'],
      ['nadređeni', 'superior / boss', 'superior', 'boss', 'manager'],
    ], [
      ['Vodi tim od dvadeset ljudi.', 'She leads a team of twenty people.', 'He manages a team of twenty people.', 'He leads a team of twenty people.', 'She manages a team of twenty people.'],
      ['Dobar voditelj zna delegirati.', 'A good manager knows how to delegate.', 'A good leader knows how to delegate.'],
      ['Zaposlenici su nezadovoljni novim pravilima.', 'The employees are unhappy with the new rules.', 'Employees are dissatisfied with the new rules.'],
      ['Kako motivirati ljude koji ne vole svoj posao?', 'How do you motivate people who do not like their job?', 'How can you motivate people who do not like their jobs?'],
      ['Moj nadređeni rijetko daje povratnu informaciju.', 'My superior rarely gives feedback.', 'My manager rarely gives feedback.', 'My boss rarely gives feedback.'],
      ['Slušajući zaposlenike, puno je naučila.', 'By listening to the employees, she learned a lot.', 'Listening to her employees, she learnt a lot.', 'By listening to employees she learned a lot.'],
    ]),
    L('Meetings', [
      ['dnevni red', 'agenda'],
      ['zapisnik', 'minutes / record', 'minutes', 'record', 'report'],
      ['sazvati', 'to call / to convene', 'to call', 'to convene'],
      ['točka', 'point / item / full stop', 'point', 'item', 'full stop', 'dot'],
      ['odgoditi', 'to postpone / to put off', 'to postpone', 'to put off', 'to delay'],
      ['sudionik', 'participant'],
    ], [
      ['Prva točka dnevnog reda je proračun.', 'The first item on the agenda is the budget.', 'The first point on the agenda is the budget.'],
      ['Tko vodi zapisnik?', 'Who is taking the minutes?', 'Who takes the minutes?'],
      ['Direktor je sazvao hitan sastanak.', 'The director called an urgent meeting.', 'The director has called an emergency meeting.', 'The director called an emergency meeting.'],
      ['Sastanak je odgođen za sljedeći tjedan.', 'The meeting has been postponed until next week.', 'The meeting was postponed to next week.', 'The meeting has been put off until next week.'],
      ['Svi sudionici su dobili materijale unaprijed.', 'All participants received the materials in advance.', 'All the participants got the materials beforehand.'],
      ['Prijeđimo na sljedeću točku.', 'Let us move on to the next point.', "Let's move on to the next item.", "Let's move on to the next point."],
    ]),
    L('Making decisions', [
      ['odluka', 'decision'],
      ['donijeti', 'to bring / to make (a decision)', 'to bring', 'to make', 'to take'],
      ['prednost', 'advantage / priority / right of way', 'advantage', 'priority', 'right of way'],
      ['nedostatak', 'drawback / lack / shortage', 'drawback', 'disadvantage', 'lack', 'shortage'],
      ['procijeniti', 'to assess / to estimate', 'to assess', 'to estimate', 'to judge', 'to evaluate'],
      ['oklijevati', 'to hesitate'],
    ], [
      ['Odluka je donesena jednoglasno.', 'The decision was made unanimously.', 'The decision was taken unanimously.'],
      ['Moramo donijeti odluku do petka.', 'We must make a decision by Friday.', 'We have to make a decision by Friday.', 'We need to make a decision by Friday.'],
      ['Svaka opcija ima prednosti i nedostatke.', 'Every option has advantages and disadvantages.', 'Each option has its pros and cons.', 'Every option has advantages and drawbacks.'],
      ['Teško je procijeniti rizik.', 'It is hard to assess the risk.', 'The risk is hard to assess.', 'It is difficult to assess the risk.'],
      ['Nemoj oklijevati, prilika se neće ponoviti.', 'Do not hesitate, the opportunity will not come again.', 'Do not hesitate, the chance will not come again.'],
      ['S obzirom na okolnosti, to je bila najbolja odluka.', 'Given the circumstances, it was the best decision.', 'Considering the circumstances, that was the best decision.'],
    ]),
  ], { title: 'Teška odluka', lines: [
    ['Direktorica', 'Moramo smanjiti troškove za deset posto. Prijedlozi?', 'We have to cut costs by ten percent. Suggestions?'],
    ['Voditelj prodaje', 'Mogli bismo odgoditi novi projekt.', 'We could postpone the new project.'],
    ['Direktorica', 'To je naš jedini projekt koji donosi rast.', 'That is our only project that brings growth.'],
    ['Voditeljica financija', 'Onda manje službenih putovanja i više videosastanaka.', 'Then fewer business trips and more video meetings.'],
    ['Voditelj prodaje', 'Klijenti vole kad dođemo osobno.', 'Clients like it when we come in person.'],
    ['Direktorica', 'Klijenti vole i niže cijene. Prihvaćam prijedlog o putovanjima.', 'Clients also like lower prices. I accept the proposal on travel.'],
    ['Voditeljica financija', 'Time štedimo šest posto.', 'That saves us six percent.'],
    ['Direktorica', 'Ostala četiri posto naći ćemo zajedno. Nitko neće dobiti otkaz.', 'We will find the other four percent together. Nobody will be fired.'],
  ], q: [['By how much must they cut costs?', ['Ten percent', 'Six percent', 'Four percent']], ['Which proposal is accepted?', ['Fewer business trips', 'Postponing the project', 'Firing staff']], ['What does the director promise?', ['Nobody will be fired', 'Higher salaries', 'A new office']]] }),

  U('Persuasion', 'Arguing a case, rhetoric and conceding a point', `
    <h3>Admittedly</h3>
    <p><b>doduše</b> concedes a point before the “but”: <b>Plan je, doduše, skup, ali isplati se.</b> Similar: <b>istina je da …, ali</b>; <b>iako</b> (although).</p>
    <h3>Nevertheless</h3>
    <p><b>ipak</b> = still, after all: <b>Ipak mislim da trebamo pokušati.</b> <b>ipak</b> can also mean “after all” in surprise: <b>Ipak si došao!</b></p>
    <h3>Backing up a claim</h3>
    <p><b>potkrijepiti</b> + accusative + instrumental: <b>potkrijepiti tvrdnju dokazima</b> = to back up a claim with evidence. <b>obrazložiti</b> = to give reasons for.</p>`, [
    L('Arguing a case', [
      ['obrazložiti', 'to justify / to give reasons for', 'to justify', 'to give reasons for', 'to explain'],
      ['utemeljen', 'well-founded / justified', 'well-founded', 'justified', 'grounded'],
      ['uvjerljiv', 'convincing / persuasive', 'convincing', 'persuasive'],
      ['pobiti', 'to refute / to disprove', 'to refute', 'to disprove'],
      ['potkrijepiti', 'to back up / to support (with evidence)', 'to back up', 'to support', 'to substantiate'],
      ['teza', 'thesis / claim', 'thesis', 'claim', 'argument'],
    ], [
      ['Morate obrazložiti svoj prijedlog.', 'You must justify your proposal.', 'You have to explain the reasons for your proposal.', 'You need to justify your proposal.'],
      ['Njezin je argument bio uvjerljiv.', 'Her argument was convincing.', 'Her argument was persuasive.'],
      ['Kritika je potpuno utemeljena.', 'The criticism is completely justified.', 'The criticism is entirely well-founded.'],
      ['Lako je pobiti tu tezu.', 'It is easy to refute that thesis.', 'That claim is easy to refute.', 'It is easy to refute that claim.'],
      ['Svoje tvrdnje potkrijepio je brojkama.', 'He backed up his claims with figures.', 'He supported his claims with numbers.', 'He backed his claims up with figures.'],
      ['Glavna teza knjige je jednostavna.', 'The main thesis of the book is simple.', "The book's main argument is simple."],
    ]),
    L('Rhetoric', [
      ['govornik', 'speaker / orator', 'speaker', 'orator'],
      ['retorika', 'rhetoric'],
      ['publika', 'audience / the public', 'audience', 'crowd'],
      ['naglasiti', 'to emphasise / to stress', 'to emphasise', 'to emphasize', 'to stress', 'to highlight'],
      ['pretjerivati', 'to exaggerate / to overdo it', 'to exaggerate', 'to overdo it'],
      ['uvjeravati', 'to assure / to try to convince', 'to assure', 'to try to convince', 'to reassure'],
    ], [
      ['Bio je izvrstan govornik.', 'He was an excellent speaker.', 'He was an excellent orator.'],
      ['Njegova retorika je populistička.', 'His rhetoric is populist.'],
      ['Publika je burno reagirala.', 'The audience reacted strongly.', 'The audience reacted loudly.', 'The audience reacted vehemently.'],
      ['Želim naglasiti jednu stvar.', 'I want to emphasise one thing.', 'I would like to stress one thing.', 'I want to stress one thing.'],
      ['Malo pretjeruješ, zar ne?', 'You are exaggerating a bit, are you not?', 'You are exaggerating a little, are you not?', 'You are exaggerating a bit, right?'],
      ['Uvjeravao nas je da je sve pod kontrolom.', 'He assured us that everything was under control.', 'He kept assuring us that everything was under control.'],
    ]),
    L('Conceding', [
      ['priznati', 'to admit / to acknowledge / to recognise', 'to admit', 'to acknowledge', 'to recognise', 'to recognize', 'to confess'],
      ['doduše', 'admittedly / it is true', 'admittedly', 'it is true', 'granted'],
      ['ustupak', 'concession'],
      ['pogriješiti', 'to make a mistake / to be wrong', 'to make a mistake', 'to be wrong', 'to err'],
      ['opravdan', 'justified / legitimate', 'justified', 'legitimate', 'warranted'],
      ['ipak', 'still / nevertheless / after all', 'still', 'nevertheless', 'after all', 'yet'],
    ], [
      ['Moram priznati da si bio u pravu.', 'I must admit you were right.', 'I have to admit that you were right.', '~Moram priznati da si bila u pravu.'],
      ['Plan je, doduše, skup, ali isplati se.', 'The plan is admittedly expensive, but it is worth it.', 'Admittedly the plan is expensive, but it pays off.', 'The plan is expensive, admittedly, but it is worth it.'],
      ['Obje strane morale su učiniti ustupke.', 'Both sides had to make concessions.'],
      ['Pogriješio sam i ispričavam se.', 'I was wrong and I apologise.', 'I made a mistake and I apologise.', 'I made a mistake and I apologize.', '~Pogriješila sam i ispričavam se.'],
      ['Vaš je strah opravdan.', 'Your fear is justified.', 'Your fear is well-founded.'],
      ['Ipak mislim da trebamo pokušati.', 'Still, I think we should try.', 'Nevertheless, I think we should try.', 'I still think we should try.'],
    ]),
  ], { title: 'Pas', lines: [
    ['Kći', 'Tata, razmisli: pas bi te natjerao da svaki dan šetaš.', 'Dad, think about it: a dog would make you walk every day.'],
    ['Otac', 'Lijep pokušaj. Ali tko će ga hraniti?', 'Nice try. But who will feed it?'],
    ['Kći', 'Ja. Obećavam. Čak sam napravila raspored.', 'Me. I promise. I have even made a timetable.'],
    ['Otac', 'Raspored? Moram priznati, dobro si se pripremila.', 'A timetable? I must admit, you are well prepared.'],
    ['Kći', 'I pročitala sam da djeca sa psima rjeđe obolijevaju.', 'And I read that children with dogs get ill less often.'],
    ['Otac', 'Doduše, i ja sam kao dijete imao psa…', 'Admittedly, I had a dog as a child too…'],
    ['Kći', 'Vidiš! Znači, slažeš se.', 'You see! So you agree.'],
    ['Otac', 'Rekao sam da ću razmisliti. To je ustupak, a ne pristanak.', 'I said I would think about it. That is a concession, not a yes.'],
  ], q: [['What does the daughter want?', ['A dog', 'A cat', 'A bike']], ['What has she made?', ['A timetable', 'A cake', 'A poster']], ['What does the father finally say?', ['He will think about it', 'Yes', 'Absolutely not']]] }),

  U('Law and the state', 'Bureaucracy, regulations and official language', `
    <h3>Official style</h3>
    <p>Letters open with <b>Poštovani,</b> or <b>Poštovana gospođo …</b> and close with <b>S poštovanjem,</b>. They use <b>vi</b> with a capital in personal letters: <b>Vama, Vaš</b>.</p>
    <h3>Formal linking words</h3>
    <p><b>sukladno</b> + dative = in accordance with, <b>u vezi s</b> + instrumental = regarding, <b>temeljem</b> / <b>na temelju</b> + genitive = on the basis of.</p>
    <h3>Nouns instead of verbs</h3>
    <p>Official language prefers nouns: <b>podnošenje zahtjeva</b> (submitting the application) instead of <b>kad podnesete zahtjev</b>.</p>`, [
    L('Bureaucracy', [
      ['šalter', 'counter / window (at an office)', 'counter', 'window', 'desk'],
      ['obrazac', 'form'],
      ['potvrda', 'certificate / confirmation / receipt', 'certificate', 'confirmation', 'receipt'],
      ['pečat', 'stamp / seal', 'stamp', 'seal'],
      ['birokracija', 'bureaucracy', 'red tape'],
      ['predati', 'to hand in / to submit', 'to hand in', 'to submit', 'to hand over'],
    ], [
      ['Ispunite obrazac i predajte ga na šalteru tri.', 'Fill in the form and hand it in at counter three.', 'Fill out the form and submit it at counter three.', 'Fill in the form and hand it in at window three.'],
      ['Trebam potvrdu o prebivalištu.', 'I need a certificate of residence.', 'I need proof of residence.', 'I need a residence certificate.'],
      ['Bez pečata dokument ne vrijedi.', 'Without a stamp the document is not valid.', 'The document is not valid without a stamp.'],
      ['Birokracija u ovoj zemlji je nevjerojatna.', 'The bureaucracy in this country is unbelievable.', 'Bureaucracy in this country is incredible.'],
      ['Zahtjev morate predati osobno.', 'You must submit the application in person.', 'You have to hand in the application in person.', 'The application must be submitted in person.'],
      ['Šalter radi samo do podneva.', 'The counter is open only until noon.', 'The counter only works until midday.', 'The counter is open only till noon.'],
    ]),
    L('Rules and regulations', [
      ['propis', 'regulation / rule', 'regulation', 'rule'],
      ['odredba', 'provision / clause', 'provision', 'clause'],
      ['zahtjev', 'request / application / demand', 'request', 'application', 'demand', 'claim'],
      ['rok', 'deadline / term / period', 'deadline', 'term', 'period', 'time limit'],
      ['nadležan', 'competent / responsible (authority)', 'competent', 'responsible', 'relevant', 'in charge'],
      ['važeći', 'valid / current / in force', 'valid', 'current', 'in force'],
    ], [
      ['Novi propisi stupaju na snagu idućeg mjeseca.', 'The new regulations come into force next month.', 'The new regulations take effect next month.'],
      ['Ta odredba zakona je nejasna.', 'That provision of the law is unclear.', 'That clause of the law is unclear.'],
      ['Vaš zahtjev je odbijen.', 'Your application has been rejected.', 'Your request has been refused.', 'Your application was rejected.'],
      ['Rok za prijavu je petnaesti ožujka.', 'The deadline for applications is the fifteenth of March.', 'The deadline for applying is 15 March.', 'The application deadline is the fifteenth of March.'],
      ['Obratite se nadležnom ministarstvu.', 'Contact the competent ministry.', 'Apply to the relevant ministry.', 'Contact the ministry in charge.'],
      ['Trebate važeću putovnicu.', 'You need a valid passport.'],
    ]),
    L('Official language', [
      ['službeni', 'official'],
      ['dopis', 'official letter / memo', 'official letter', 'letter', 'memo'],
      ['poštovani', 'dear (in a formal letter) / respected', 'dear', 'respected'],
      ['sukladno', 'in accordance with / according to', 'in accordance with', 'according to', 'under'],
      ['navedeni', 'stated / above-mentioned', 'stated', 'above-mentioned', 'specified'],
      ['obavijestiti', 'to inform / to notify', 'to inform', 'to notify'],
    ], [
      ['Poštovani, obraćam vam se u vezi s vašim dopisom.', 'Dear Sir or Madam, I am writing to you regarding your letter.', 'Dear Sir or Madam, I am contacting you regarding your letter.', 'Dear Sir or Madam, I am writing regarding your letter.'],
      ['Sukladno članku pet, imate pravo na žalbu.', 'In accordance with article five, you have the right to appeal.', 'Under article five, you have the right of appeal.'],
      ['Navedeni podaci nisu točni.', 'The data stated are not correct.', 'The stated data are incorrect.', 'The above data are not correct.'],
      ['Obavještavamo vas da je ured zatvoren.', 'We inform you that the office is closed.', 'Please be informed that the office is closed.', 'We wish to inform you that the office is closed.'],
      ['S poštovanjem, Ivana Kovač.', 'Yours sincerely, Ivana Kovač.', 'Yours faithfully, Ivana Kovač.', 'Respectfully, Ivana Kovač.', 'Yours sincerely, Ivana Kovac.'],
      ['Službeni jezik je hrvatski.', 'The official language is Croatian.'],
    ]),
  ], { title: 'Na šalteru', lines: [
    ['Službenica', 'Sljedeći! Izvolite.', 'Next! How can I help?'],
    ['Stranac', 'Došao sam po potvrdu o boravku.', 'I have come for my residence certificate.'],
    ['Službenica', 'Imate li obrazac A3?', 'Do you have form A3?'],
    ['Stranac', 'Imam obrazac A2. Rekli su mi da je to dovoljno.', 'I have form A2. They told me that was enough.'],
    ['Službenica', 'Tko vam je to rekao? Treba A3, s pečatom općine.', 'Who told you that? You need A3, with the council stamp.'],
    ['Stranac', 'A gdje se dobiva pečat?', 'And where do you get the stamp?'],
    ['Službenica', 'U općini, na šalteru pet. Ali oni rade samo utorkom.', 'At the council, at counter five. But they only work on Tuesdays.'],
    ['Stranac', 'Danas je srijeda. Vidimo se za tjedan dana.', 'Today is Wednesday. See you in a week.'],
  ], q: [['Which form does the man have?', ['A2', 'A3', 'A5']], ['When does counter five work?', ['Only on Tuesdays', 'Every day', 'Only on Wednesdays']], ['What day is it today?', ['Wednesday', 'Tuesday', 'Monday']]] }),

  U('The mind', 'Psychology, emotions and behaviour', `
    <h3>Lacking something</h3>
    <p><b>nedostajati</b> takes the dative for the person and the genitive for what is missing: <b>Nedostaje mu samopouzdanja.</b> = He lacks self-confidence. Also “to miss”: <b>Nedostaješ mi.</b> = I miss you.</p>
    <h3>Not letting</h3>
    <p><b>ne da</b> + dative + infinitive = does not let: <b>Tjeskoba mu ne da spavati.</b></p>
    <h3>Abstract nouns</h3>
    <p>Many feelings end in <b>-ost</b> or <b>-ba</b>: <b>radost, žalost, tjeskoba, ljubomora</b>. Words in <b>-ost</b> are feminine: <b>velika radost</b>.</p>`, [
    L('Emotions', [
      ['osjećaj', 'feeling / sense', 'feeling', 'sense'],
      ['tjeskoba', 'anxiety'],
      ['ljubomora', 'jealousy'],
      ['sram', 'shame'],
      ['ponos', 'pride'],
      ['olakšanje', 'relief'],
    ], [
      ['Imam osjećaj da nešto nije u redu.', 'I have a feeling that something is wrong.', 'I have the feeling something is wrong.'],
      ['Tjeskoba mu ne da spavati.', 'Anxiety will not let him sleep.', 'His anxiety will not let him sleep.', 'Anxiety keeps him awake.'],
      ['Ljubomora uništava odnose.', 'Jealousy destroys relationships.', 'Jealousy ruins relationships.'],
      ['Nema razloga za sram.', 'There is no reason to be ashamed.', 'There is no reason for shame.'],
      ['S ponosom gledam svoju djecu.', 'I look at my children with pride.', 'I look at my children proudly.'],
      ['Kakvo olakšanje!', 'What a relief!'],
    ]),
    L('Thinking', [
      ['razmišljati', 'to think about / to reflect', 'to think about', 'to reflect', 'to think', 'to consider'],
      ['svijest', 'consciousness / awareness', 'consciousness', 'awareness'],
      ['podsvijest', 'the subconscious', 'subconscious'],
      ['pamtiti', 'to remember / to memorise', 'to remember', 'to memorise', 'to memorize'],
      ['zaboravljati', 'to forget (often)', 'to forget', 'to keep forgetting'],
      ['predrasuda', 'prejudice'],
    ], [
      ['Puno razmišljam o tome.', 'I think about it a lot.', 'I think about that a lot.'],
      ['Svijest o problemu raste.', 'Awareness of the problem is growing.'],
      ['Podsvijest nas često vodi.', 'Our subconscious often guides us.', 'The subconscious often leads us.'],
      ['Lako pamtim lica, ali ne i imena.', 'I easily remember faces, but not names.', 'I remember faces easily, but not names.'],
      ['Sve češće zaboravljam stvari.', 'I forget things more and more often.', 'I am forgetting things more and more often.'],
      ['Svi imamo predrasude.', 'We all have prejudices.', 'All of us have prejudices.'],
    ]),
    L('Behaviour', [
      ['ponašanje', 'behaviour', 'behavior', 'conduct'],
      ['ponašati se', 'to behave'],
      ['samopouzdanje', 'self-confidence', 'confidence'],
      ['sramežljiv', 'shy'],
      ['znatiželjan', 'curious', 'inquisitive'],
      ['strpljiv', 'patient (adjective)', 'patient'],
    ], [
      ['Njegovo ponašanje je neprihvatljivo.', 'His behaviour is unacceptable.', 'His behavior is unacceptable.'],
      ['Ponašaj se pristojno!', 'Behave yourself!', 'Behave politely!', 'Be polite!'],
      ['Nedostaje mu samopouzdanja.', 'He lacks self-confidence.', 'He lacks confidence.'],
      ['Kao dijete bila sam jako sramežljiva.', 'As a child I was very shy.', '~Kao dijete bio sam jako sramežljiv.'],
      ['Djeca su po prirodi znatiželjna.', 'Children are naturally curious.', 'Children are curious by nature.'],
      ['Budi strpljiv, rezultati će doći.', 'Be patient, the results will come.', '~Budi strpljiva, rezultati će doći.'],
    ]),
  ], { title: 'Kod psihologinje', lines: [
    ['Psihologinja', 'Kako ste se osjećali ovaj tjedan?', 'How have you felt this week?'],
    ['Klijent', 'Bolje. Ali tjeskoba se vraća svake nedjelje navečer.', 'Better. But the anxiety comes back every Sunday evening.'],
    ['Psihologinja', 'Što mislite, zašto baš nedjeljom?', 'Why do you think it is Sundays in particular?'],
    ['Klijent', 'Zato što u ponedjeljak počinje posao.', 'Because work starts on Monday.'],
    ['Psihologinja', 'Dakle, problem nije nedjelja, nego posao.', 'So the problem is not Sunday, it is work.'],
    ['Klijent', 'Nikad nisam o tome tako razmišljao.', 'I have never thought about it like that.'],
    ['Psihologinja', 'Do sljedećeg puta zapišite što vas točno brine.', 'Until next time, write down what exactly worries you.'],
    ['Klijent', 'Bojim se da mi neće biti dovoljna jedna bilježnica.', 'I am afraid one notebook will not be enough.'],
  ], q: [['When does the anxiety come back?', ['On Sunday evenings', 'On Monday mornings', 'Every night']], ['What is the real problem, according to the psychologist?', ['Work', 'Sunday', 'His family']], ['What should he do before the next session?', ['Write down his worries', 'Take a holiday', 'Change jobs']]] }),

  U('The wider world', 'Globalisation, geopolitics and international relations', `
    <h3>Dependent on</h3>
    <p><b>ovisan o</b> + locative: <b>ovisan o uvozu, ovisan o nafti</b>. The same <b>o</b> follows <b>ovisiti</b> (to depend): <b>Sve ovisi o tebi.</b></p>
    <h3>For weeks</h3>
    <p>The instrumental plural shows a long time: <b>tjednima</b> (for weeks), <b>mjesecima</b> (for months), <b>godinama</b> (for years), <b>stoljećima</b> (for centuries).</p>
    <h3>Passive with uveden</h3>
    <p><b>uvesti</b> (to introduce) → <b>uvedene su sankcije</b> (sanctions have been imposed). <b>ukinuti</b> (to abolish) → <b>ukinute su</b>.</p>`, [
    L('Globalisation', [
      ['globalizacija', 'globalisation', 'globalization'],
      ['međunarodni', 'international'],
      ['razmjena', 'exchange'],
      ['utjecaj', 'influence / impact', 'influence', 'impact', 'effect'],
      ['ovisan', 'dependent / addicted', 'dependent', 'addicted'],
      ['lanac opskrbe', 'supply chain'],
    ], [
      ['Globalizacija ima i dobre i loše strane.', 'Globalisation has both good and bad sides.', 'Globalization has both good and bad sides.'],
      ['Zračna luka ima međunarodne letove.', 'The airport has international flights.'],
      ['Studentska razmjena promijenila mi je život.', 'The student exchange changed my life.', 'A student exchange changed my life.'],
      ['Utjecaj Kine raste.', "China's influence is growing.", 'The influence of China is growing.'],
      ['Europa je ovisna o uvozu energije.', 'Europe is dependent on energy imports.', 'Europe depends on imported energy.'],
      ['Pandemija je prekinula lance opskrbe.', 'The pandemic broke supply chains.', 'The pandemic disrupted supply chains.'],
    ]),
    L('International relations', [
      ['veleposlanstvo', 'embassy'],
      ['saveznik', 'ally'],
      ['sankcije', 'sanctions'],
      ['pregovori', 'negotiations / talks', 'negotiations', 'talks'],
      ['sukob', 'conflict / clash', 'conflict', 'clash'],
      ['mir', 'peace / quiet', 'peace', 'quiet'],
    ], [
      ['Veleposlanstvo je zatvoreno zbog praznika.', 'The embassy is closed for the holiday.', 'The embassy is closed because of the holiday.'],
      ['Dvije zemlje su stari saveznici.', 'The two countries are old allies.'],
      ['Uvedene su nove sankcije.', 'New sanctions have been imposed.', 'New sanctions were introduced.'],
      ['Pregovori traju već tjednima.', 'The negotiations have been going on for weeks.', 'Talks have been going on for weeks.'],
      ['Sukob prijeti cijeloj regiji.', 'The conflict threatens the whole region.', 'The conflict is a threat to the entire region.'],
      ['Svi žele mir, ali nitko ne želi popustiti.', 'Everyone wants peace, but nobody wants to give in.', 'Everybody wants peace, but no one wants to give way.'],
    ]),
    L('Development', [
      ['razvoj', 'development'],
      ['nerazvijen', 'underdeveloped / undeveloped', 'underdeveloped', 'undeveloped'],
      ['infrastruktura', 'infrastructure'],
      ['glad', 'hunger / famine', 'hunger', 'famine'],
      ['pitka voda', 'drinking water'],
      ['obrazovanje', 'education'],
    ], [
      ['Gospodarski razvoj nije sve.', 'Economic development is not everything.'],
      ['U mnogim nerazvijenim područjima nema struje.', 'In many underdeveloped areas there is no electricity.', 'Many underdeveloped areas have no electricity.'],
      ['Zemlja ulaže u infrastrukturu.', 'The country is investing in infrastructure.'],
      ['Milijuni ljudi još uvijek pate od gladi.', 'Millions of people still suffer from hunger.', 'Millions of people are still going hungry.'],
      ['Pitka voda nije dostupna svima.', 'Drinking water is not available to everyone.', 'Not everyone has access to drinking water.'],
      ['Obrazovanje je najbolje ulaganje.', 'Education is the best investment.'],
    ]),
  ], { title: 'Pismo iz Malavija', lines: [
    ['Ana', 'Javljam ti se iz Malavija! Ovdje sam već dva mjeseca.', 'I am writing to you from Malawi! I have been here for two months.'],
    ['Josip', 'Kako je? Je li teško?', 'How is it? Is it hard?'],
    ['Ana', 'U selu nema struje, a vodu nosimo s izvora.', 'There is no electricity in the village, and we carry water from the spring.'],
    ['Josip', 'A što točno radiš?', 'And what exactly do you do?'],
    ['Ana', 'Učim djecu engleski i pomažem graditi školu.', 'I teach the children English and help build a school.'],
    ['Josip', 'Zvuči naporno.', 'It sounds exhausting.'],
    ['Ana', 'Naporno je, ali djeca su nevjerojatno znatiželjna i vesela.', 'It is exhausting, but the children are incredibly curious and cheerful.'],
    ['Josip', 'Vrati se cijela. I donesi mi fotografije!', 'Come back in one piece. And bring me photos!'],
  ], q: [['Where is Ana?', ['Malawi', 'Kenya', 'Croatia']], ['What is missing in the village?', ['Electricity', 'Children', 'Teachers']], ['What does she do there?', ['Teaches English and helps build a school', 'Works in a hospital', 'Builds roads']]] }),

  U('Technology and ethics', 'Artificial intelligence, privacy and responsibility', `
    <h3>Nouns in -cija</h3>
    <p>International words in <b>-tion</b> become <b>-cija</b> and are feminine: <b>automatizacija, regulacija, informacija, diskriminacija</b>.</p>
    <h3>Must not</h3>
    <p><b>ne smijemo</b> = we must not, we are not allowed; <b>ne moramo</b> = we do not have to. Do not mix them up: <b>Ne smijete koristiti podatke.</b></p>
    <h3>Data</h3>
    <p><b>podaci</b> (data) is plural: <b>Podaci su točni.</b> One piece of data: <b>podatak</b>.</p>`, [
    L('Artificial intelligence', [
      ['umjetna inteligencija', 'artificial intelligence', 'AI'],
      ['algoritam', 'algorithm'],
      ['podaci', 'data'],
      ['automatizacija', 'automation'],
      ['stroj', 'machine'],
      ['pristranost', 'bias / partiality', 'bias', 'partiality'],
    ], [
      ['Umjetna inteligencija mijenja svijet rada.', 'Artificial intelligence is changing the world of work.', 'AI is changing the world of work.'],
      ['Algoritam odlučuje što ćemo vidjeti.', 'The algorithm decides what we will see.', 'An algorithm decides what we see.'],
      ['Podaci su nova nafta.', 'Data is the new oil.', 'Data are the new oil.'],
      ['Automatizacija će ukinuti mnoga radna mjesta.', 'Automation will eliminate many jobs.', 'Automation will abolish many jobs.', 'Automation will do away with many jobs.'],
      ['Može li stroj razmišljati?', 'Can a machine think?'],
      ['Sustavi često preuzimaju pristranost iz podataka.', 'Systems often take on bias from the data.', 'Systems often inherit bias from their data.'],
    ]),
    L('Privacy', [
      ['privatnost', 'privacy'],
      ['nadzor', 'surveillance / supervision', 'surveillance', 'supervision', 'monitoring'],
      ['pristanak', 'consent / agreement', 'consent', 'agreement'],
      ['osobni', 'personal'],
      ['zloupotreba', 'abuse / misuse', 'abuse', 'misuse'],
      ['šifrirati', 'to encrypt'],
    ], [
      ['Pravo na privatnost je temeljno ljudsko pravo.', 'The right to privacy is a fundamental human right.'],
      ['Kamere za nadzor su posvuda.', 'Surveillance cameras are everywhere.', 'CCTV cameras are everywhere.'],
      ['Bez vašeg pristanka ne smijemo koristiti podatke.', 'We may not use the data without your consent.', 'We cannot use the data without your consent.', 'Without your consent we must not use the data.'],
      ['Ne dijelite osobne podatke na internetu.', 'Do not share personal data online.', 'Do not share personal information on the internet.', 'Do not share personal data on the internet.'],
      ['Zloupotreba podataka je kazneno djelo.', 'Misuse of data is a criminal offence.', 'Data abuse is a criminal offence.'],
      ['Poruke su šifrirane.', 'The messages are encrypted.', 'Messages are encrypted.'],
    ]),
    L('Responsibility', [
      ['krivac', 'culprit / the one to blame', 'culprit', 'the one to blame'],
      ['posljedica', 'consequence'],
      ['snositi', 'to bear (costs, blame)', 'to bear', 'to carry'],
      ['regulacija', 'regulation'],
      ['etika', 'ethics'],
      ['predvidjeti', 'to foresee / to predict', 'to foresee', 'to predict', 'to anticipate'],
    ], [
      ['Tko je krivac ako samovozeći automobil izazove nesreću?', 'Who is to blame if a self-driving car causes an accident?', 'Who is at fault if a self-driving car causes an accident?'],
      ['Nitko nije predvidio posljedice.', 'Nobody foresaw the consequences.', 'No one predicted the consequences.'],
      ['Tvrtke moraju snositi odgovornost.', 'Companies must bear responsibility.', 'Companies have to take responsibility.'],
      ['Bez regulacije tržište ne funkcionira.', 'Without regulation the market does not work.', 'The market does not function without regulation.'],
      ['Etika mora pratiti tehnologiju.', 'Ethics must keep up with technology.', 'Ethics must follow technology.'],
      ['Teško je predvidjeti budućnost.', 'It is hard to predict the future.', 'The future is hard to predict.'],
    ]),
  ], { title: 'Pametni zvučnik', lines: [
    ['Baka', 'Tko je to upravo rekao „dobro jutro”?', 'Who just said good morning?'],
    ['Unuk', 'Zvučnik, bako. Pametni zvučnik. Sluša i odgovara.', 'The speaker, Grandma. The smart speaker. It listens and answers.'],
    ['Baka', 'Sluša? Stalno? I kad pričam s tetom Ankom?', 'It listens? All the time? Even when I talk to Aunt Anka?'],
    ['Unuk', 'Tehnički, da. Ali kažu da ne snima.', 'Technically, yes. But they say it does not record.'],
    ['Baka', 'Kažu. A tko to kaže?', 'They say. And who says so?'],
    ['Unuk', 'Tvrtka koja ga proizvodi.', 'The company that makes it.'],
    ['Baka', 'Onda neka tvrtka sluša Anku. Ja ga isključujem.', 'Then let the company listen to Anka. I am switching it off.'],
    ['Unuk', 'Ali onda ti neće reći kakvo je vrijeme!', 'But then it will not tell you what the weather is like!'],
    ['Baka', 'Imam prozor, sine.', 'I have a window, son.'],
  ], q: [['What does the speaker do?', ['Listens and answers', 'Only plays music', 'Takes photos']], ['Who says it does not record?', ['The company that makes it', 'Aunt Anka', 'The grandson']], ['How will Grandma know the weather?', ['She will look out of the window', 'She will ask Anka', 'She will watch TV']]] }),

  U('Language and literature', 'Style, idioms and the classics', `
    <h3>Three dialects</h3>
    <p>Croatian has three dialect groups, named after the word for “what”: <b>štokavski</b> (<b>što</b>, the basis of the standard), <b>kajkavski</b> (<b>kaj</b>, around Zagreb and the north) and <b>čakavski</b> (<b>ča</b>, Istria, the islands and parts of the coast).</p>
    <h3>Literal and figurative</h3>
    <p><b>doslovno</b> = literally, <b>u prenesenom značenju</b> = figuratively. <b>frazem</b> is the Croatian term for an idiom: <b>mačji kašalj</b> (“a cat's cough”) = a piece of cake.</p>
    <h3>Register</h3>
    <p><b>knjiški</b> (bookish), <b>razgovorni</b> or <b>kolokvijalan</b> (colloquial), <b>žargon</b> (slang). <b>ajde</b> (come on) is everyday speech; <b>hajde</b> is the standard form.</p>`, [
    L('Style', [
      ['izraz', 'expression / phrase / term', 'expression', 'phrase', 'term'],
      ['rečenica', 'sentence'],
      ['naglasak', 'accent / stress / emphasis', 'accent', 'stress', 'emphasis'],
      ['narječje', 'dialect'],
      ['knjiški', 'bookish / literary', 'bookish', 'literary'],
      ['kolokvijalan', 'colloquial', 'informal'],
    ], [
      ['To je zastarjeli izraz.', 'That is an outdated expression.', 'That is an old-fashioned expression.', 'It is an outdated expression.'],
      ['Njegove rečenice su preduge.', 'His sentences are too long.'],
      ['Ima jak dalmatinski naglasak.', 'He has a strong Dalmatian accent.', 'She has a strong Dalmatian accent.'],
      ['Kajkavsko narječje govori se na sjeveru.', 'The Kajkavian dialect is spoken in the north.', 'Kajkavian is spoken in the north.'],
      ['Taj je izraz previše knjiški za razgovor.', 'That expression is too bookish for conversation.', 'That phrase is too literary for conversation.'],
      ['U kolokvijalnom govoru kažemo „ajde”.', 'In colloquial speech we say ajde.', 'In everyday speech we say ajde.'],
    ]),
    L('Idioms', [
      ['frazem', 'idiom / set phrase', 'idiom', 'set phrase'],
      ['doslovno', 'literally', 'word for word'],
      ['preneseno', 'figuratively', 'metaphorically'],
      ['mačji kašalj', 'a piece of cake (very easy)', 'a piece of cake', 'child\'s play'],
      ['pasti na pamet', 'to occur to someone / to cross your mind', 'to occur to someone', 'to cross your mind'],
      ['prodavati maglu', 'to talk hot air / to make empty promises', 'to talk hot air', 'to make empty promises'],
    ], [
      ['Taj frazem ne treba prevoditi doslovno.', 'That idiom should not be translated literally.', 'You should not translate that idiom literally.'],
      ['To ne mislim doslovno, nego preneseno.', 'I do not mean that literally, but figuratively.', 'I do not mean it literally but figuratively.'],
      ['Ispit je bio mačji kašalj.', 'The exam was a piece of cake.', 'The exam was a walk in the park.', "The exam was child's play."],
      ['Nije mi ni palo na pamet.', 'It did not even occur to me.', 'It never even crossed my mind.'],
      ['Taj političar samo prodaje maglu.', 'That politician just talks hot air.', 'That politician only makes empty promises.', 'That politician is all talk.'],
      ['Neke frazeme nemoguće je prevesti.', 'Some idioms are impossible to translate.'],
    ]),
    L('The classics', [
      ['djelo', 'work (of art or literature) / deed', 'work', 'deed'],
      ['pjesnik', 'poet'],
      ['stih', 'verse / line (of poetry)', 'verse', 'line'],
      ['književnost', 'literature'],
      ['lik', 'character (in a story) / figure', 'character', 'figure'],
      ['radnja', 'plot / action / shop', 'plot', 'action', 'shop'],
    ], [
      ['Marulićeva „Judita” jedno je od prvih velikih djela hrvatske književnosti.', "Marulić's Judita is one of the first great works of Croatian literature.", "Marulic's Judita is one of the first great works of Croatian literature."],
      ['Tin Ujević je jedan od najvećih hrvatskih pjesnika.', 'Tin Ujević is one of the greatest Croatian poets.', 'Tin Ujevic is one of the greatest Croatian poets.'],
      ['Znam napamet samo prvih nekoliko stihova.', 'I only know the first few lines by heart.', 'I know only the first few verses by heart.'],
      ['Glavni lik romana je siromašni student.', 'The main character of the novel is a poor student.'],
      ['Radnja se odvija u Zagrebu između dva rata.', 'The plot takes place in Zagreb between the two wars.', 'The story is set in Zagreb between the two world wars.', 'The action takes place in Zagreb between the wars.'],
      ['Književnost nas uči empatiji.', 'Literature teaches us empathy.'],
    ]),
  ], { title: 'Sat književnosti', lines: [
    ['Profesor', 'Tko je pročitao zadanu lektiru?', 'Who has read the set book?'],
    ['Luka', 'Ja sam pročitao… sažetak na internetu.', 'I read… a summary on the internet.'],
    ['Profesor', 'Sažetak? A što možeš reći o glavnom liku?', 'A summary? And what can you say about the main character?'],
    ['Luka', 'Da je… tragičan. I da na kraju umre.', 'That he is… tragic. And that he dies at the end.'],
    ['Profesor', 'Na kraju ne umire. Odlazi na more.', 'He does not die at the end. He goes to the seaside.'],
    ['Luka', 'Onda je sažetak bio loš.', 'Then the summary was bad.'],
    ['Profesor', 'Sažetak nije kriv. Do petka pročitaj cijeli roman.', 'The summary is not to blame. Read the whole novel by Friday.'],
    ['Luka', 'Cijeli? Ima četiristo stranica!', 'The whole thing? It has four hundred pages!'],
  ], q: [['What did Luka read?', ['A summary online', 'The whole novel', 'Nothing']], ['What happens to the main character at the end?', ['He goes to the seaside', 'He dies', 'He gets married']], ['How long is the novel?', ['Four hundred pages', 'Forty pages', 'A thousand pages']]] }),

  U('Medicine and bioethics', 'Treatment, the health system and hard choices', `
    <h3>Wishing someone well</h3>
    <p><b>Želim vam brz oporavak!</b> = I wish you a speedy recovery. Shorter: <b>Brzo ozdravi!</b> (to a friend), <b>Laku noć i ozdravi!</b></p>
    <h3>Someone else's</h3>
    <p><b>tuđi</b> = someone else's: <b>tuđi život, tuđa kuća</b>. <b>svoj</b> refers back to the subject: <b>Pacijent ima pravo znati svoju dijagnozu.</b></p>
    <h3>Formal verbs of saying</h3>
    <p><b>pozvati se na</b> + accusative = to invoke, to cite: <b>pozvati se na zakon, na priziv savjesti</b> (conscientious objection).</p>`, [
    L('Treatment', [
      ['liječenje', 'treatment / therapy', 'treatment', 'medical treatment'],
      ['terapija', 'therapy'],
      ['dijagnoza', 'diagnosis'],
      ['nuspojava', 'side effect'],
      ['oporavak', 'recovery'],
      ['cjepivo', 'vaccine'],
    ], [
      ['Liječenje traje šest mjeseci.', 'The treatment lasts six months.', 'Treatment takes six months.'],
      ['Fizikalna terapija mi je jako pomogla.', 'Physiotherapy helped me a lot.', 'Physical therapy really helped me.'],
      ['Dijagnoza je potvrđena.', 'The diagnosis has been confirmed.', 'The diagnosis was confirmed.'],
      ['Lijek ima ozbiljne nuspojave.', 'The medicine has serious side effects.', 'The drug has serious side effects.'],
      ['Želim vam brz oporavak!', 'I wish you a speedy recovery!', 'I wish you a quick recovery!', 'Get well soon!'],
      ['Cjepivo je spasilo milijune života.', 'The vaccine has saved millions of lives.', 'The vaccine saved millions of lives.'],
    ]),
    L('Patients and doctors', [
      ['pacijent', 'patient (man)', 'patient'],
      ['medicinska sestra', 'nurse'],
      ['kirurg', 'surgeon'],
      ['čekaonica', 'waiting room'],
      ['uputnica', 'referral (to a specialist)', 'referral'],
      ['dežurstvo', 'on-call duty / shift', 'on-call duty', 'duty', 'shift'],
    ], [
      ['Pacijent ima pravo znati svoju dijagnozu.', 'The patient has the right to know his diagnosis.', 'A patient has the right to know their diagnosis.', 'The patient has the right to know her diagnosis.'],
      ['Medicinske sestre rade u tri smjene.', 'Nurses work in three shifts.', 'The nurses work three shifts.'],
      ['Kirurg je operirao pet sati.', 'The surgeon operated for five hours.'],
      ['Čekaonica je bila puna.', 'The waiting room was full.'],
      ['Za specijalista vam treba uputnica.', 'You need a referral to see a specialist.', 'You need a referral for the specialist.'],
      ['Liječnica je bila na dežurstvu cijelu noć.', 'The doctor was on call all night.', 'The doctor was on duty all night.'],
    ]),
    L('Hard choices', [
      ['eutanazija', 'euthanasia'],
      ['darivanje organa', 'organ donation'],
      ['dvojba', 'dilemma / doubt', 'dilemma', 'doubt'],
      ['dostojanstven', 'dignified'],
      ['savjest', 'conscience'],
      ['odlučivati', 'to make decisions / to be deciding', 'to make decisions', 'to decide'],
    ], [
      ['O eutanaziji se u Hrvatskoj rijetko javno raspravlja.', 'Euthanasia is rarely debated publicly in Croatia.', 'Euthanasia is rarely discussed in public in Croatia.'],
      ['Darivanje organa spašava živote.', 'Organ donation saves lives.'],
      ['Bila je to teška moralna dvojba.', 'It was a difficult moral dilemma.', 'That was a hard moral dilemma.'],
      ['Svatko zaslužuje dostojanstven kraj života.', 'Everyone deserves a dignified end of life.', 'Everyone deserves a dignified end to their life.'],
      ['Liječnik se pozvao na priziv savjesti.', 'The doctor invoked conscientious objection.', 'The doctor cited conscientious objection.'],
      ['Tko ima pravo odlučivati o tuđem životu?', "Who has the right to decide about someone else's life?", "Who has the right to make decisions about another person's life?"],
    ]),
  ], { title: 'Donorska kartica', lines: [
    ['Maja', 'Potpisala sam donorsku karticu.', 'I have signed an organ donor card.'],
    ['Tomo', 'Zašto? Pa ti si mlada i zdrava.', 'Why? You are young and healthy.'],
    ['Maja', 'Upravo zato. Moji organi mogu spasiti nekoliko života.', 'That is exactly why. My organs could save several lives.'],
    ['Tomo', 'Ne volim razmišljati o tome.', 'I do not like thinking about it.'],
    ['Maja', 'Ni ja. Ali moj ujak je dobio novi bubreg i sada normalno živi.', 'Neither do I. But my uncle got a new kidney and now lives a normal life.'],
    ['Tomo', 'Nisam to znao.', 'I did not know that.'],
    ['Maja', 'Netko je za njega donio tešku odluku. Ja sam svoju donijela unaprijed.', 'Someone made a hard decision for him. I have made mine in advance.'],
    ['Tomo', 'Možda i ja trebam o tome razmisliti.', 'Maybe I should think about it too.'],
  ], q: [['What has Maja signed?', ['An organ donor card', 'A work contract', 'A loan agreement']], ['What did her uncle receive?', ['A new kidney', 'A new heart', 'A new job']], ['How does Tomo react at the end?', ['He will think about it', 'He refuses', 'He signs at once']]] }),

  U('Cities and architecture', 'Urban planning, housing and public space', `
    <h3>Upper Town, Lower Town</h3>
    <p>Many Croatian towns have a <b>Gornji grad</b> (upper town) and <b>Donji grad</b> (lower town). Places with an adjective inflect both words: <b>na Gornjem gradu, šetnja Gornjim gradom</b>.</p>
    <h3>Living somewhere</h3>
    <p><b>živjeti</b> is general; <b>stanovati</b> means to have your home somewhere: <b>Stanujemo na petom katu.</b></p>
    <h3>Monuments to</h3>
    <p><b>spomenik</b> + dative: <b>spomenik banu Jelačiću</b> = a monument to Ban Jelačić. Declared: <b>proglašen kulturnim dobrom</b> = declared a protected cultural site.</p>`, [
    L('Urban planning', [
      ['urbanizam', 'urban planning', 'town planning'],
      ['pješačka zona', 'pedestrian zone', 'pedestrian area'],
      ['predgrađe', 'suburb / outskirts', 'suburb', 'outskirts'],
      ['gradnja', 'construction / building', 'construction', 'building'],
      ['zelena površina', 'green space / green area', 'green space', 'green area'],
      ['promet', 'traffic / turnover', 'traffic', 'turnover'],
    ], [
      ['Loš urbanizam stvara gužve.', 'Bad urban planning creates traffic jams.', 'Poor urban planning causes congestion.'],
      ['Centar je postao pješačka zona.', 'The centre has become a pedestrian zone.', 'The center has become a pedestrian zone.'],
      ['Mlade obitelji sele se u predgrađa.', 'Young families are moving to the suburbs.', 'Young families move to the suburbs.'],
      ['Gradnja nove bolnice kasni.', 'Construction of the new hospital is behind schedule.', 'The building of the new hospital is late.'],
      ['Grad treba više zelenih površina.', 'The city needs more green spaces.', 'The town needs more green spaces.'],
      ['Promet je u špici nemoguć.', 'Traffic is impossible at rush hour.', 'At rush hour the traffic is impossible.'],
    ]),
    L('Buildings', [
      ['zgrada', 'building'],
      ['neboder', 'skyscraper / high-rise', 'skyscraper', 'high-rise'],
      ['pročelje', 'facade / front', 'facade', 'front'],
      ['obnova', 'renovation / restoration / reconstruction', 'renovation', 'restoration', 'reconstruction'],
      ['spomenik', 'monument / statue', 'monument', 'statue', 'memorial'],
      ['arhitekt', 'architect'],
    ], [
      ['Zgrada je proglašena kulturnim dobrom.', 'The building has been declared a protected cultural site.', 'The building was declared a cultural monument.'],
      ['U Zagrebu nema mnogo nebodera.', 'There are not many skyscrapers in Zagreb.', 'Zagreb does not have many skyscrapers.'],
      ['Pročelje crkve je iz šesnaestog stoljeća.', "The church's facade is from the sixteenth century.", 'The facade of the church dates from the sixteenth century.'],
      ['Obnova nakon potresa trajat će godinama.', 'Rebuilding after the earthquake will take years.', 'The renovation after the earthquake will take years.', 'Reconstruction after the earthquake will take years.'],
      ['Na trgu stoji spomenik banu Jelačiću.', 'In the square stands a monument to Ban Jelačić.', 'There is a statue of Ban Jelačić in the square.', 'A monument to Ban Jelačić stands in the square.'],
      ['Arhitekt je pobijedio na natječaju.', 'The architect won the competition.'],
    ]),
    L('City life', [
      ['gradski', 'urban / city (adjective)', 'urban', 'city', 'town'],
      ['užurban', 'hectic / busy', 'hectic', 'busy', 'bustling'],
      ['anoniman', 'anonymous'],
      ['susjedstvo', 'neighbourhood / vicinity / neighbours', 'vicinity', 'neighbours', 'neighbors'],
      ['stanovati', 'to live (have your home) / to reside', 'to reside', 'to live'],
      ['tempo', 'pace / tempo', 'pace', 'tempo'],
    ], [
      ['Gradski život je užurban.', 'City life is hectic.', 'Urban life is hectic.', 'City life is busy.'],
      ['U velikom gradu čovjek je anoniman.', 'In a big city a person is anonymous.', 'In a big city you are anonymous.'],
      ['U našem susjedstvu otvorio se novi kafić.', 'A new café has opened in our neighbourhood.', 'A new cafe has opened in our neighborhood.', 'A new café opened in our neighbourhood.'],
      ['Stanujemo na petom katu bez lifta.', 'We live on the fifth floor without a lift.', 'We live on the fifth floor with no elevator.', 'We live on the fifth floor and there is no lift.'],
      ['Tempo života ovdje je sporiji.', 'The pace of life here is slower.'],
      ['Volim grad noću, kad se sve smiri.', 'I love the city at night, when everything calms down.', 'I love the town at night, when everything quietens down.'],
    ]),
  ], { title: 'Šetnja Gornjim gradom', lines: [
    ['Vodička', 'Ovo su Kamenita vrata, jedina sačuvana stara gradska vrata.', 'This is the Stone Gate, the only old town gate that has survived.'],
    ['Turist', 'Zašto ljudi ovdje pale svijeće?', 'Why do people light candles here?'],
    ['Vodička', 'Prema legendi, u velikom požaru slika Majke Božje ostala je neoštećena.', 'According to legend, a painting of the Virgin Mary survived a great fire undamaged.'],
    ['Turist', 'I od tada je ovo svetište?', 'And since then this has been a shrine?'],
    ['Vodička', 'Tako je. A sad idemo do crkve svetog Marka.', "That is right. And now we are going to St Mark's Church."],
    ['Turist', 'One s krovom od šarenih crijepova?', 'The one with the roof of coloured tiles?'],
    ['Vodička', 'Upravo te. Na krovu su stari hrvatski grb i grb Zagreba.', 'Exactly. On the roof are the old Croatian coat of arms and the coat of arms of Zagreb.'],
    ['Turist', 'Najljepši krov koji sam ikad vidio!', 'The most beautiful roof I have ever seen!'],
  ], q: [['What is the Stone Gate?', ['The only surviving old town gate', 'A new monument', 'A church']], ['What survived the fire, according to legend?', ['A painting of the Virgin Mary', 'A bell', 'A book']], ["What is on the roof of St Mark's?", ['Coats of arms', 'Solar panels', 'Statues']]] }),

  U('Values and ideas', 'Philosophy, meaning and what matters', `
    <h3>Abstract nouns</h3>
    <p>Many abstract nouns end in <b>-ost</b> (feminine): <b>vrijednost, pravednost, budućnost</b>; or <b>-stvo</b> (neuter): <b>postojanje</b> aside, <b>siromaštvo, prijateljstvo</b>.</p>
    <h3>Telling apart</h3>
    <p><b>razlikovati</b> + accusative + <b>od</b> + genitive: <b>razlikovati dobro od zla</b> = to tell good from evil.</p>
    <h3>In order to</h3>
    <p><b>da bih</b>, <b>da bi</b>, <b>da bismo</b> + past form = in order to: <b>Radim da bih zaradio.</b> = I work (in order) to earn.</p>`, [
    L('Big questions', [
      ['smisao', 'meaning / sense', 'meaning', 'sense', 'point'],
      ['postojanje', 'existence'],
      ['istina', 'truth'],
      ['sudbina', 'fate / destiny', 'fate', 'destiny'],
      ['duša', 'soul'],
      ['vjera', 'faith / religion / belief', 'faith', 'religion', 'belief'],
    ], [
      ['Koji je smisao života?', 'What is the meaning of life?'],
      ['Filozofi stoljećima raspravljaju o postojanju Boga.', 'Philosophers have debated the existence of God for centuries.', 'For centuries philosophers have argued about the existence of God.'],
      ['Istina je uvijek negdje u sredini.', 'The truth is always somewhere in the middle.'],
      ['Ne vjerujem u sudbinu.', 'I do not believe in fate.', 'I do not believe in destiny.'],
      ['Ima dobru dušu.', 'He has a good soul.', 'She has a kind soul.', 'She has a good soul.', 'He has a kind heart.'],
      ['Vjera mu je pomogla u teškim trenucima.', 'Faith helped him in difficult moments.', 'His faith helped him through hard times.'],
    ]),
    L('Right and wrong', [
      ['moral', 'morality / morals', 'morality', 'morals'],
      ['pošten', 'honest / fair', 'honest', 'fair', 'decent'],
      ['pravda', 'justice'],
      ['zlo', 'evil / harm', 'evil', 'harm'],
      ['laž', 'lie'],
      ['vrlina', 'virtue'],
    ], [
      ['Moral se ne može propisati zakonom.', 'Morality cannot be prescribed by law.', 'Morality cannot be laid down by law.'],
      ['Pošten je čovjek, ali naivan.', 'He is an honest man, but naive.', 'He is honest, but naive.'],
      ['Tražimo pravdu, a ne osvetu.', 'We are seeking justice, not revenge.', 'We want justice, not revenge.'],
      ['Ponekad je teško razlikovati dobro od zla.', 'Sometimes it is hard to tell good from evil.', 'It is sometimes difficult to distinguish good from evil.'],
      ['To je obična laž!', 'That is a plain lie!', 'That is an outright lie!', 'That is a downright lie!'],
      ['Strpljenje je vrlina.', 'Patience is a virtue.'],
    ]),
    L('What matters', [
      ['vrijednost', 'value / worth', 'value', 'worth'],
      ['prioritet', 'priority'],
      ['zahvalan', 'grateful / thankful', 'grateful', 'thankful'],
      ['ispunjen', 'fulfilled / filled', 'fulfilled', 'filled'],
      ['bitan', 'important / essential', 'important', 'essential', 'relevant'],
      ['sitnica', 'little thing / trifle', 'little thing', 'trifle', 'small thing'],
    ], [
      ['Obitelj je za mene najveća vrijednost.', 'For me, family is the greatest value.', 'Family is what I value most.', 'For me family is the most important thing.'],
      ['Zdravlje mi je prioritet.', 'Health is my priority.', 'My health is my priority.'],
      ['Zahvalna sam za sve što imam.', 'I am grateful for everything I have.', '~Zahvalan sam za sve što imam.'],
      ['Osjeća se ispunjeno tek kad pomaže drugima.', 'He only feels fulfilled when he helps others.', 'She feels fulfilled only when she is helping others.', 'She only feels fulfilled when she helps others.', 'He feels fulfilled only when he is helping others.'],
      ['Novac nije toliko bitan koliko misliš.', 'Money is not as important as you think.'],
      ['Sreća je u sitnicama.', 'Happiness is in the little things.', 'Happiness lies in small things.'],
    ]),
  ], { title: 'Razgovor na terasi', lines: [
    ['Ante', 'Kad bi mogao promijeniti jednu stvar u svom životu, što bi to bilo?', 'If you could change one thing in your life, what would it be?'],
    ['Zoran', 'Više bih vremena provodio s djecom. Prebrzo rastu.', 'I would spend more time with my children. They grow up too fast.'],
    ['Ante', 'Zanimljivo. Ja bih rekao novac, ali sad mi je neugodno.', 'Interesting. I would have said money, but now I feel embarrassed.'],
    ['Zoran', 'Nema razloga. Novac kupuje vrijeme.', 'No need. Money buys time.'],
    ['Ante', 'Ili ga krade. Radim dvanaest sati dnevno da bih zaradio više.', 'Or steals it. I work twelve hours a day to earn more.'],
    ['Zoran', 'A za što ti treba više?', 'And what do you need more for?'],
    ['Ante', 'Iskreno? Ne znam više. Valjda iz navike.', 'Honestly? I do not know any more. Out of habit, I suppose.'],
    ['Zoran', 'Onda si upravo odgovorio na svoje pitanje.', 'Then you have just answered your own question.'],
  ], q: [['What would Zoran change?', ['Spend more time with his children', 'Earn more money', 'Move abroad']], ['How long does Ante work each day?', ['Twelve hours', 'Eight hours', 'Ten hours']], ['Why does Ante want more money?', ['Out of habit', 'For a house', 'For his children']]] }),
);

// Hover hints for C1 sentences.
Object.assign(C.gloss, {
  'ajde': 'come on (colloquial)', 'ako': 'if', 'automobil': 'car / automobile', 'banu': 'ban (Croatian viceroy) (to Ban …)', 'boga': 'God (of God)', 'bolnice': 'hospital (of the hospital)', 'brojkama': 'figures / numbers (with figures)',
  'brz': 'quick / fast / speedy', 'budi': 'be! (ti)', 'burno': 'stormily / vehemently', 'češće': 'more often', 'članku': 'article (in article …)', 'crkve': 'church (of the church)', 'daje': 'gives',
  'dalmatinski': 'Dalmatian', 'darivanje': 'donation (darivanje organa = organ donation)', 'dežurstvu': 'duty (on call)', 'dijagnozu': 'diagnosis (object)', 'dijelite': 'share! (polite)', 'direktor': 'director / manager',
  'djecu': 'children (object)', 'dnevnog': 'daily (dnevni red = agenda)', 'dobre': 'good (f. pl.)', 'dobrom': 'good (as … good)', 'dobru': 'good (f., object)', 'dokument': 'document', 'donesena': 'made / taken (a decision)',
  'dopisom': 'letter (regarding your letter)', 'dostupna': 'available / accessible (f.)', 'drugima': 'others (to others)', 'dušu': 'soul (object)', 'empatiji': 'empathy (teaches empathy)', 'europa': 'Europe',
  'eutanaziji': 'euthanasia (about euthanasia)', 'filozofi': 'philosophers', 'fizikalna': 'physical (fizikalna terapija = physiotherapy)', 'frazeme': 'idioms (object)', 'funkcionira': 'works / functions', 'gladi': 'hunger (from hunger)',
  'glavna': 'main (f.)', 'glavni': 'main (m.)', 'gledam': '(I) look at / watch', 'godinama': 'for years', 'gospodarski': 'economic', 'govori': 'speaks (se govori = is spoken)', 'govoru': 'speech (in speech)', 'hitan': 'urgent',
  'hrvatskih': 'Croatian (of Croatian …)', 'idućeg': 'next (idućeg mjeseca = next month)', 'imena': 'names', 'informaciju': 'information (povratna informacija = feedback)', 'infrastrukturu': 'infrastructure (object)',
  'inteligencija': 'intelligence', 'ispričavam': '(I) apologise (se ispričavam)', 'ispunite': 'fill in! (polite)', 'ispunjeno': 'fulfilled (n., adverb)', 'ivana': 'Ivana (name)', 'izazove': 'causes (subjunctive: if it causes)',
  'izvrstan': 'excellent', 'jedno': 'one (n.)', 'jednoglasno': 'unanimously', 'jelačiću': 'Jelačić (to Jelačić)', 'judita': 'Judita (epic poem by Marko Marulić)', 'kafić': 'café / coffee bar', 'kajkavsko': 'Kajkavian',
  'kamere': 'cameras', 'kažemo': '(we) say', 'kazneno': 'criminal (kazneno djelo = criminal offence)', 'kine': 'China (of China)', 'književnosti': 'literature (of literature)', 'kolokvijalnom': 'colloquial (in colloquial …)',
  'kontrolom': 'control (under control)', 'koristiti': 'to use', 'kulturnim': 'cultural (kulturno dobro = protected heritage)', 'lako': 'easily / easy', 'lance': 'chains (object)', 'letove': 'flights (object)', 'lica': 'faces',
  'lifta': 'lift (without a lift)', 'ljudsko': 'human (n.)', 'loš': 'bad', 'mačji': "cat's (mačji kašalj = a piece of cake)", 'maglu': 'fog (prodavati maglu = to talk hot air)', 'marulićeva': "Marulić's",
  'materijale': 'materials (object)', 'medicinske': 'medical (medicinska sestra = nurse)', 'međunarodne': 'international (pl.)', 'mijenja': 'changes', 'milijune': 'millions (object)', 'milijuni': 'millions',
  'ministarstvu': 'ministry (to the ministry)', 'mjeseci': 'months', 'mjesta': 'places / jobs (radna mjesta = jobs)', 'mlade': 'young (f. pl.)', 'mnoga': 'many (n. pl.)', 'mnogim': 'many (in many …)', 'mnogo': 'many / a lot',
  'morale': 'had to (f. pl.)', 'moralna': 'moral (f.)', 'morate': '(you, polite) must', 'mu': 'him / to him', 'nadležnom': 'competent (to the … authority)', 'naivan': 'naive', 'najbolje': 'best', 'najvećih': 'greatest (of the greatest)',
  'napamet': 'by heart', 'našem': 'our (in our)', 'natječaju': 'competition (in the competition)', 'naučila': 'learnt (woman)', 'nebodera': 'skyscrapers (not many skyscrapers)', 'neće': 'will not',
  'nedostaje': 'lacks / is missing (nedostaje mu = he lacks)', 'nedostatke': 'drawbacks (object)', 'negdje': 'somewhere', 'nejasna': 'unclear (f.)', 'neke': 'some (f. pl.)', 'nemoguć': 'impossible', 'nemoguće': 'impossible',
  'neprihvatljivo': 'unacceptable', 'nerazvijenim': 'underdeveloped (in … areas)', 'nesreću': 'accident (object)', 'nevjerojatna': 'unbelievable / incredible (f.)', 'nezadovoljni': 'dissatisfied / unhappy (pl.)', 'nisu': '(they) are not',
  'njegove': 'his (f. pl.)', 'njegovo': 'his (n.)', 'njezin': 'her (m.)', 'noću': 'at night', 'novim': 'new (with the new …)', 'nuspojave': 'side effects', 'obavještavamo': '(we) inform', 'obična': 'ordinary / plain (f.)',
  'obitelji': 'families', 'obje': 'both (f.)', 'obraćam': '(I) address (se obraćam = I am writing to)', 'obratite': 'turn to! (se obratite = contact)', 'obzirom': 'regard (s obzirom na = given)', 'odbijen': 'rejected / refused',
  'odgođen': 'postponed', 'odlučuje': 'decides', 'odluku': 'decision (object)', 'odnose': 'relationships (object)', 'odvija': 'takes place (se odvija)', 'okolnosti': 'circumstances', 'opcija': 'option',
  'operirao': 'operated (man)', 'opskrbe': 'supply (lanac opskrbe = supply chain)', 'organa': 'organs (darivanje organa = organ donation)', 'osjeća': 'feels (se osjeća)', 'osobne': 'personal (pl.)', 'osobno': 'in person / personally',
  'osvetu': 'revenge (object)', 'otvorio': 'opened (m.) (se otvorio = has opened)', 'ovisna': 'dependent (f.)', 'ozbiljne': 'serious (pl.)', 'ožujka': 'March (of March)', 'palo': 'fell (n.) (palo na pamet = occurred to)',
  'pamet': 'mind / wits', 'pamtim': '(I) remember', 'pandemija': 'pandemic', 'pate': '(they) suffer', 'pečata': 'stamp (without a stamp)', 'petnaesti': 'fifteenth', 'petom': 'fifth (on the fifth)', 'pitka': 'drinking (water)',
  'pješačka': 'pedestrian (adj.)', 'pjesnika': 'poets (of the poets)', 'pobijedio': 'won (man)', 'podataka': 'data (of the data)', 'podatke': 'data (object)', 'podneva': 'noon (until noon)', 'područjima': 'areas (in … areas)',
  'pogriješio': 'made a mistake (man)', 'političar': 'politician', 'pomaže': 'helps', 'pomogla': 'helped (f.)', 'ponašaj': 'behave! (se ponašaj)', 'ponekad': 'sometimes', 'ponosom': 'pride (with pride)',
  'populistička': 'populist (f.)', 'poruke': 'messages', 'posljedice': 'consequences', 'postao': 'became (m.)', 'postojanju': 'existence (about the existence)', 'poštovanjem': 'respect (s poštovanjem = yours sincerely)',
  'posvuda': 'everywhere', 'potkrijepio': 'backed up (man)', 'potresa': 'earthquake (after the earthquake)', 'potvrđena': 'confirmed (f.)', 'potvrdu': 'certificate (object)', 'površina': 'areas / surfaces (green spaces)',
  'pozvao': 'invoked (man) (se pozvao na)', 'pravdu': 'justice (object)', 'pravilima': 'rules (with the rules)', 'pravu': 'right (u pravu = right, correct)', 'praznika': 'holiday (because of the holiday)',
  'prebivalištu': 'residence (certificate of residence)', 'predajte': 'hand in! (polite)', 'predgrađa': 'suburbs', 'prednosti': 'advantages', 'predrasude': 'prejudices', 'preduge': 'too long (f. pl.)',
  'predvidio': 'foresaw (m.)', 'prekinula': 'interrupted / broke (f.)', 'pretjeruješ': '(you) exaggerate', 'preuzimaju': '(they) take on', 'prevesti': 'to translate', 'prevoditi': 'to translate', 'prijavu': 'application (for applications)',
  'prijeđimo': 'let us move on', 'prijedlog': 'proposal / suggestion', 'prijeti': 'threatens', 'prilika': 'opportunity / chance', 'prirodi': 'nature (by nature)', 'pristanka': 'consent (without consent)',
  'pristojno': 'politely / decently', 'priziv': 'objection (priziv savjesti = conscientious objection)', 'problemu': 'problem (about the problem)', 'prodaje': 'sells', 'proglašena': 'declared (f.)', 'promijenila': 'changed (f.)',
  'propisati': 'to prescribe / to lay down', 'propisi': 'regulations', 'prva': 'first (f.)', 'rada': 'work (of work)', 'radna': 'work (radna mjesta = jobs)', 'raspravljaju': '(they) debate', 'razlikovati': 'to distinguish / to tell apart',
  'razloga': 'reason (no reason)', 'razmišljam': '(I) think about', 'reagirala': 'reacted (f.)', 'rečenice': 'sentences', 'reda': 'order (dnevni red = agenda)', 'regiji': 'region (to the region)', 'regulacije': 'regulation (without regulation)',
  'rijetko': 'rarely / seldom', 'romana': 'novel (of the novel)', 'šalteru': 'counter (at the counter)', 'samopouzdanja': 'self-confidence (lacks)', 'samovozeći': 'self-driving', 'saveznici': 'allies', 'savjesti': 'conscience (of conscience)',
  'sazvao': 'called / convened (m.)', 'sele': '(they) move (se sele)', 'šesnaestog': 'sixteenth (of the sixteenth)', 'šest': 'six', 'šifrirane': 'encrypted (f. pl.)', 'siromašni': 'poor', 'sitnicama': 'little things (in the little things)',
  'sjeveru': 'north (in the north)', 'sljedeću': 'next (f., object)', 'slušajući': 'listening (to)', 'smijemo': '(we) may', 'smiri': 'calms down (se smiri)', 'smjene': 'shifts', 'spašava': 'saves', 'spasilo': 'saved (n.)',
  'špici': 'rush hour (u špici)', 'sramežljiva': 'shy (f.)', 'stanujemo': '(we) live (reside)', 'stihova': 'lines / verses (of verse)', 'strah': 'fear', 'strane': 'sides', 'strpljenje': 'patience', 'studentska': 'student (adj.)',
  'stupaju': '(they) come (stupaju na snagu = come into force)', 'stvar': 'thing / matter', 'stvara': 'creates', 'stvari': 'things', 'sudbinu': 'fate (object)', 'sudionici': 'participants', 'susjedstvu': 'neighbourhood (in our neighbourhood)',
  'sustavi': 'systems', 'svaka': 'every / each (f.)', 'svijet': 'world', 'svoje': 'one\'s own (pl.)', 'svoju': 'one\'s own (f., object)', 'tehnologiju': 'technology (object)', 'tek': 'only / only just / not until',
  'temeljno': 'fundamental', 'teška': 'difficult / heavy (f.)', 'teškim': 'difficult (in difficult …)', 'tezu': 'thesis (object)', 'tin': 'Tin (name)', 'tjednima': 'for weeks', 'točku': 'point (object)', 'točni': 'correct / accurate (pl.)',
  'toliko': 'so much / as much', 'trajat': 'last (trajat će = will last)', 'traju': '(they) last / go on', 'tražimo': '(we) seek / look for', 'trebate': '(you, polite) need', 'trenucima': 'moments (in … moments)', 'tu': 'that (f., object) / here',
  'tuđem': "someone else's (about someone else's)", 'tvrdnje': 'claims (object)', 'uči': 'teaches / learns', 'učiniti': 'to do / to make', 'ujević': 'Ujević (poet)', 'ukinuti': 'to abolish / to eliminate', 'umjetna': 'artificial',
  'unaprijed': 'in advance / beforehand', 'uništava': 'destroys', 'ustupke': 'concessions (object)', 'utemeljena': 'well-founded (f.)', 'uvedene': 'introduced / imposed (f. pl.)', 'uvjeravao': 'assured (man)', 'uvozu': 'imports (on imports)',
  'vašim': 'your (with your)', 'važeću': 'valid (f., object)', 'velikom': 'big (in a big …)', 'vezi': 'connection (u vezi s = regarding)', 'vjerujem': '(I) believe', 'vodi': 'leads / takes / keeps (vodi zapisnik = takes the minutes)',
  'voditelj': 'manager / leader', 'vole': '(they) like / love', 'zaboravljam': '(I) forget', 'zahvalna': 'grateful (f.)', 'zakona': 'law (of the law)', 'zaposlenici': 'employees', 'zaposlenike': 'employees (object)',
  'zar': 'really? (zar ne = right? isn\'t it?)', 'zastarjeli': 'outdated / obsolete', 'zatvoren': 'closed (m.)', 'zatvoreno': 'closed (n.)', 'žele': '(they) want', 'zelenih': 'green (of green …)', 'zemlje': 'countries',
  'zemlji': 'country (in this country)', 'života': 'life / lives (of life)', 'živote': 'lives (object)', 'zla': 'evil (from evil)', 'znatiželjna': 'curious (n. pl.)', 'zona': 'zone / area', 'zračna': 'air (zračna luka = airport)',
});
})();
