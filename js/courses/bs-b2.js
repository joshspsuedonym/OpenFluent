// OpenFluent: Bosnian course, part 4 (CEFR B2). Adds units 31–40, each with three lessons, tips and a longer story.
// Same formats as bs.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.bs;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Careers', 'Applications, promotions and changing jobs', `
    <h3>Applying</h3>
    <p>A job opening is advertised as a <b>konkurs</b>. You <b>prijavljuješ se na konkurs</b> (apply for the vacancy) with a <b>biografija</b> (CV) and a <b>motivaciono pismo</b> (cover letter).</p>
    <h3>Notice: otkaz</h3>
    <p><b>Dati otkaz</b> = to quit (or, said of the boss, to fire someone). <b>Dobiti otkaz</b> = to be fired. Context tells you who left.</p>
    <h3>On condition that</h3>
    <p><b>pod uslovom da</b> + present = on condition that: <b>Pristat ću, pod uslovom da dobijem više vremena.</b></p>
    <h3>Despite</h3>
    <p><b>uprkos</b> + dative = despite: <b>uprkos riziku, uprkos kiši</b>. You will also hear <b>usprkos</b>.</p>`, [
    L('Applying', [
      ['radno mjesto', 'job / position / post', 'job', 'position', 'post'],
      ['kandidat', 'candidate / applicant', 'candidate', 'applicant'],
      ['vještina', 'skill'],
      ['biografija', 'CV / résumé / biography', 'CV', 'résumé', 'resume', 'biography'],
      ['uslov', 'condition / requirement', 'condition', 'requirement'],
      ['konkurs', 'vacancy / call for applications / competition', 'vacancy', 'call for applications', 'competition'],
    ], [
      ['Prijavila sam se na konkurs za mjesto urednice.', 'I applied for the post of editor.', 'I applied for the editor position.', 'I have applied for the position of editor.', 'I applied for the job of editor.', '~Prijavio sam se na konkurs za mjesto urednika.'],
      ['Kandidati moraju znati dva strana jezika.', 'Candidates must know two foreign languages.', 'Applicants must speak two foreign languages.', 'Candidates have to know two foreign languages.', 'Applicants must know two foreign languages.'],
      ['Komunikacijske vještine su moja jača strana.', 'Communication skills are my strong point.', 'Communication skills are my strength.', 'Communication skills are my strong side.'],
      ['Pošaljite biografiju do petka.', 'Send your CV by Friday.', 'Please send your CV by Friday.', 'Send your résumé by Friday.', 'Send your resume by Friday.'],
      ['Ispunjavam sve uslove.', 'I meet all the requirements.', 'I fulfil all the conditions.', 'I meet all the conditions.', 'I meet all requirements.'],
      ['Radno mjesto je još uvijek slobodno.', 'The position is still vacant.', 'The job is still available.', 'The post is still open.', 'The position is still open.'],
    ]),
    L('Getting ahead', [
      ['unapređenje', 'promotion'],
      ['povišica', 'pay rise / raise', 'pay rise', 'raise', 'pay raise'],
      ['odgovoran', 'responsible'],
      ['cijeniti', 'to appreciate / to value', 'to appreciate', 'to value', 'to respect'],
      ['produktivnost', 'productivity'],
      ['napredak', 'progress / advancement', 'progress', 'advancement'],
    ], [
      ['Dobila je unapređenje nakon samo godinu dana.', 'She got a promotion after only a year.', 'She was promoted after only a year.', 'She got a promotion after just one year.', 'She was promoted after just a year.'],
      ['Tražit ću od šefa povišicu.', 'I will ask the boss for a raise.', 'I will ask my boss for a pay rise.', 'I am going to ask my boss for a raise.', 'I will ask the boss for a pay rise.', 'I will ask my boss for a raise.'],
      ['Niko ne cijeni moj rad.', 'Nobody appreciates my work.', 'No one appreciates my work.', 'Nobody values my work.'],
      ['Ko je odgovoran za ovaj projekat?', 'Who is responsible for this project?'],
      ['Produktivnost je porasla za deset posto.', 'Productivity has risen by ten per cent.', 'Productivity rose by ten percent.', 'Productivity has increased by ten percent.', 'Productivity went up by ten per cent.'],
      ['Šef je zadovoljan našim napretkom.', 'The boss is pleased with our progress.', 'The boss is satisfied with our progress.', 'My boss is happy with our progress.'],
      ['Pristat ću, pod uslovom da dobijem više vremena.', 'I will agree, on condition that I get more time.', 'I will agree, provided that I get more time.', 'I will agree if I get more time.'],
    ]),
    L('Changing jobs', [
      ['otkaz', 'notice / dismissal / resignation', 'notice', 'dismissal', 'resignation'],
      ['nezaposlenost', 'unemployment'],
      ['rizik', 'risk'],
      ['zanimanje', 'occupation / profession / interest', 'occupation', 'profession', 'interest'],
      ['penzionisati se', 'to retire'],
      ['vlastiti', 'own / one\'s own', 'own'],
    ], [
      ['Dao je otkaz bez upozorenja.', 'He quit without warning.', 'He resigned without warning.', 'He handed in his notice without warning.', 'He quit without notice.'],
      ['Dobila je otkaz nakon deset godina.', 'She was fired after ten years.', 'She was dismissed after ten years.', 'She got fired after ten years.', 'She was let go after ten years.'],
      ['Nezaposlenost među mladima je velika.', 'Unemployment among young people is high.', 'Youth unemployment is high.', 'Unemployment among the young is high.'],
      ['Uprkos riziku, otvorio je vlastitu firmu.', 'Despite the risk, he opened his own company.', 'In spite of the risk, he started his own company.', 'Despite the risk, he started his own company.', 'Despite the risk, he opened his own firm.'],
      ['Koje je vaše zanimanje?', 'What is your occupation?', 'What is your profession?', 'What do you do for a living?'],
      ['Penzionisat ću se za dvije godine.', 'I will retire in two years.', 'I am retiring in two years.', 'In two years I will retire.'],
    ]),
  ], { title: 'Nova prilika', lines: [
    ['Adna', 'Jesi li čuo? Selma je dala otkaz.', 'Have you heard? Selma has quit.'],
    ['Nermin', 'Ozbiljno? Nakon petnaest godina u banci?', 'Seriously? After fifteen years at the bank?'],
    ['Adna', 'Da. Kaže da godinama nije dobila povišicu, a radila je za troje.', 'Yes. She says she had not had a pay rise for years, and she was doing the work of three.'],
    ['Nermin', 'A šta će sada? Nezaposlenost je velika.', 'And what will she do now? Unemployment is high.'],
    ['Adna', 'Otvara vlastitu agenciju za prevođenje. Zna četiri jezika.', 'She is opening her own translation agency. She knows four languages.'],
    ['Nermin', 'To je veliki rizik.', 'That is a big risk.'],
    ['Adna', 'Jeste, ali kaže da je veći rizik ostati negdje gdje te niko ne cijeni.', 'It is, but she says the bigger risk is staying somewhere where nobody appreciates you.'],
    ['Nermin', 'Možda je u pravu. Poželi joj sreću od mene.', 'Maybe she is right. Wish her luck from me.'],
  ], q: [['How long had Selma worked at the bank?', ['Fifteen years', 'Five years', 'Ten years']], ['What is Selma going to open?', ['A translation agency', 'A café', 'A bank']], ['What does Selma think is the bigger risk?', ['Staying where nobody appreciates you', 'Losing money', 'Learning new languages']]] }),

  U('Media', 'The news, social networks and public opinion', `
    <h3>The passive</h3>
    <p><b>biti</b> + passive participle: <b>Tekst je objavljen</b> (the text was published), <b>Objava je podijeljena hiljadu puta</b> (the post was shared a thousand times). The participle agrees like an adjective.</p>
    <h3>According to</h3>
    <p><b>prema</b> + dative: <b>prema anketi, prema izvještaju policije</b>. In news language you will also read <b>po</b> + locative: <b>po njegovim riječima</b> (in his words).</p>
    <h3>Reported claims</h3>
    <p><b>tvrditi da</b> (to claim that), <b>navodno</b> (allegedly), <b>kako javlja…</b> (as … reports) keep a distance from what is said.</p>`, [
    L('The news', [
      ['novinar', 'journalist (man) / reporter', 'journalist', 'reporter'],
      ['izvor', 'source / spring', 'source', 'spring'],
      ['naslov', 'headline / title', 'headline', 'title'],
      ['urednik', 'editor'],
      ['izvještaj', 'report'],
      ['tvrditi', 'to claim / to assert', 'to claim', 'to assert', 'to maintain'],
    ], [
      ['Novinarka je razgovarala s ministrom.', 'The journalist spoke with the minister.', 'The journalist talked to the minister.', 'The reporter spoke with the minister.', 'The journalist spoke to the minister.'],
      ['Ne otkrivamo svoje izvore.', 'We do not reveal our sources.', 'We do not disclose our sources.'],
      ['Naslov je bio senzacionalan, ali članak dosadan.', 'The headline was sensational, but the article was boring.', 'The headline was sensational but the article was dull.', 'The headline was sensational, but the article boring.'],
      ['Urednik je odbio objaviti tekst.', 'The editor refused to publish the text.', 'The editor refused to publish the piece.', 'The editor refused to publish the article.'],
      ['Prema izvještaju policije, niko nije povrijeđen.', 'According to the police report, nobody was hurt.', 'According to the police report, no one was injured.', 'According to the police report, nobody was injured.'],
      ['Vlada tvrdi da je sve pod kontrolom.', 'The government claims that everything is under control.', 'The government claims everything is under control.'],
    ]),
    L('Social networks', [
      ['društvene mreže', 'social media / social networks', 'social media', 'social networks'],
      ['objava', 'post / announcement', 'post', 'announcement'],
      ['pratilac', 'follower'],
      ['dijeliti', 'to share / to divide', 'to share', 'to divide'],
      ['komentar', 'comment'],
      ['lažan', 'fake / false', 'fake', 'false'],
    ], [
      ['Provodim previše vremena na društvenim mrežama.', 'I spend too much time on social media.', 'I spend too much time on social networks.'],
      ['Njena objava je podijeljena hiljadu puta.', 'Her post was shared a thousand times.', 'Her post has been shared a thousand times.'],
      ['Ima više od deset hiljada pratilaca.', 'She has more than ten thousand followers.', 'He has more than ten thousand followers.', 'He has over ten thousand followers.', 'She has over ten thousand followers.'],
      ['Ne čitam komentare ispod članaka.', 'I do not read the comments under articles.', 'I do not read comments below articles.', 'I do not read the comments below the articles.'],
      ['Ne dijeli nešto što nisi provjerio.', 'Do not share something you have not checked.', 'Do not share anything you have not checked.', 'Do not share things you have not checked.', '~Ne dijeli nešto što nisi provjerila.'],
      ['To je lažna vijest.', 'That is fake news.', 'That is a false report.', 'It is fake news.'],
    ]),
    L('Public opinion', [
      ['javnost', 'the public / public', 'the public', 'public'],
      ['anketa', 'survey / poll', 'survey', 'poll'],
      ['većina', 'majority / most', 'majority', 'most'],
      ['manjina', 'minority'],
      ['stav', 'position / stance / attitude', 'position', 'stance', 'attitude', 'view'],
      ['uticaj', 'influence / impact', 'influence', 'impact'],
    ], [
      ['Javnost ima pravo znati istinu.', 'The public has the right to know the truth.', 'The public have the right to know the truth.'],
      ['Prema anketi, većina građana je nezadovoljna.', 'According to the survey, the majority of citizens are dissatisfied.', 'According to the poll, most citizens are dissatisfied.', 'According to the survey, most citizens are unhappy.', 'According to the poll, the majority of citizens are dissatisfied.'],
      ['Prava manjina moraju biti zaštićena.', 'The rights of minorities must be protected.', 'Minority rights must be protected.'],
      ['Kakav je tvoj stav o tome?', 'What is your position on that?', 'What is your stance on that?', 'What is your view on that?', 'What is your attitude to that?'],
      ['Mediji imaju ogroman uticaj na mlade.', 'The media have an enormous influence on young people.', 'The media has a huge influence on young people.', 'Media have a huge impact on young people.', 'The media have a huge influence on young people.'],
    ]),
  ], { title: 'Lažna vijest', lines: [
    ['Haris', 'Jesi li vidjela? Kažu da će od ponedjeljka zatvoriti sve škole!', 'Have you seen? They say that from Monday they will close all the schools!'],
    ['Amra', 'Ko kaže? Gdje si to pročitao?', 'Who says? Where did you read that?'],
    ['Haris', 'Na društvenim mrežama. Objava je podijeljena deset hiljada puta.', 'On social media. The post has been shared ten thousand times.'],
    ['Amra', 'A ko je objavio? Koji je izvor?', 'And who posted it? What is the source?'],
    ['Haris', 'Neki portal… Ne znam tačno.', 'Some news site… I do not know exactly.'],
    ['Amra', 'Ministarstvo je jutros objavilo da to nije istina. To je lažna vijest.', 'The ministry announced this morning that it is not true. It is fake news.'],
    ['Haris', 'Ups. A ja sam je već poslao cijeloj porodici.', 'Oops. And I have already sent it to the whole family.'],
    ['Amra', 'Onda im pošalji i demanti. I sljedeći put provjeri prije nego što podijeliš.', 'Then send them the denial too. And next time check before you share.'],
  ], q: [['What did the post claim?', ['That all schools would close', 'That a new school would open', 'That exams were cancelled']], ['Who said the news was false?', ['The ministry', 'A journalist', "Haris's family"]], ['What does Amra tell Haris to do?', ['Send the denial and check next time', 'Delete his account', 'Call the ministry']]] }),

  U('Science and health', 'Research, healthy habits and the health system', `
    <h3>More and more</h3>
    <p><b>sve</b> + comparative = more and more: <b>sve veći problem</b> (an ever bigger problem), <b>sve češće</b> (more and more often).</p>
    <h3>Nouns from verbs</h3>
    <p><b>-nje</b> and <b>-će</b> make nouns from verbs: <b>istraživati → istraživanje</b> (research), <b>kretati se → kretanje</b> (movement), <b>otkriti → otkriće</b> (discovery).</p>
    <h3>The health system</h3>
    <p>You first see your family doctor at the <b>dom zdravlja</b> (local health centre). For a specialist you need an <b>uputnica</b> (referral), and many tests have a <b>lista čekanja</b> (waiting list).</p>`, [
    L('Research', [
      ['istraživanje', 'research / study / investigation', 'research', 'study', 'investigation'],
      ['naučnik', 'scientist (man)', 'scientist'],
      ['dokazati', 'to prove / to show', 'to prove', 'to show', 'to demonstrate'],
      ['rezultat', 'result / score', 'result', 'score'],
      ['eksperiment', 'experiment'],
      ['otkriće', 'discovery'],
    ], [
      ['Istraživanje je trajalo pet godina.', 'The research lasted five years.', 'The study lasted five years.', 'The research took five years.'],
      ['Naučnici su dokazali da je san važan za pamćenje.', 'Scientists have proven that sleep is important for memory.', 'Scientists proved that sleep is important for memory.', 'Scientists have shown that sleep is important for memory.'],
      ['Rezultati su bili iznenađujući.', 'The results were surprising.'],
      ['Eksperiment nije uspio.', 'The experiment did not succeed.', 'The experiment failed.', 'The experiment was not successful.'],
      ['To otkriće je promijenilo medicinu.', 'That discovery changed medicine.', 'This discovery has changed medicine.', 'That discovery has changed medicine.'],
    ]),
    L('Healthy habits', [
      ['navika', 'habit'],
      ['ishrana', 'diet / nutrition', 'diet', 'nutrition', 'eating'],
      ['kretanje', 'movement / physical activity', 'movement', 'physical activity', 'exercise'],
      ['težina', 'weight / difficulty', 'weight', 'difficulty'],
      ['umjereno', 'in moderation / moderately', 'in moderation', 'moderately'],
      ['gojaznost', 'obesity'],
    ], [
      ['Loše navike je teško promijeniti.', 'Bad habits are hard to change.', 'It is hard to change bad habits.', 'Bad habits are difficult to change.'],
      ['Zdrava ishrana je osnova svega.', 'A healthy diet is the basis of everything.', 'Healthy eating is the basis of everything.', 'A healthy diet is the foundation of everything.'],
      ['Kretanje je važnije od dijete.', 'Exercise is more important than dieting.', 'Movement is more important than a diet.', 'Physical activity is more important than dieting.'],
      ['Pazi na težinu.', 'Watch your weight.', 'Mind your weight.'],
      ['Kahvu pijem umjereno, dvije dnevno.', 'I drink coffee in moderation, two a day.', 'I drink coffee moderately, two cups a day.', 'I drink coffee in moderation, two cups a day.'],
      ['Gojaznost kod djece je sve veći problem.', 'Obesity in children is a growing problem.', 'Childhood obesity is an increasing problem.', 'Obesity among children is a growing problem.', 'Childhood obesity is a growing problem.'],
    ]),
    L('The health system', [
      ['zdravstveno osiguranje', 'health insurance'],
      ['dom zdravlja', 'health centre / clinic', 'health centre', 'health center', 'clinic'],
      ['lista čekanja', 'waiting list'],
      ['uputnica', 'referral (note)', 'referral'],
      ['hitno', 'urgently / urgent', 'urgently', 'urgent'],
      ['specijalista', 'specialist (doctor)', 'specialist'],
    ], [
      ['Imate li zdravstveno osiguranje?', 'Do you have health insurance?', 'Have you got health insurance?'],
      ['Idem u dom zdravlja po uputnicu.', 'I am going to the health centre for a referral.', 'I am going to the clinic to get a referral.', 'I am going to the health centre to get a referral.'],
      ['Lista čekanja za operaciju je šest mjeseci.', 'The waiting list for the operation is six months.', 'The waiting list for surgery is six months.'],
      ['Bez uputnice vas specijalista neće primiti.', 'Without a referral the specialist will not see you.', 'The specialist will not see you without a referral.'],
      ['Morate hitno u bolnicu.', 'You must go to the hospital urgently.', 'You need to go to hospital urgently.', 'You have to go to the hospital immediately.', 'You must go to hospital urgently.'],
      ['Specijalista prima samo utorkom.', 'The specialist only sees patients on Tuesdays.', 'The specialist sees patients only on Tuesdays.'],
    ]),
  ], { title: 'U domu zdravlja', lines: [
    ['Medicinska sestra', 'Sljedeći! Imate li zdravstvenu knjižicu?', 'Next! Do you have your health insurance card?'],
    ['Kemal', 'Imam, izvolite. Trebam uputnicu za kardiologa.', 'I do, here you are. I need a referral to a cardiologist.'],
    ['Medicinska sestra', 'Doktorica će vas prvo pregledati. Šta se desilo?', 'The doctor will examine you first. What happened?'],
    ['Kemal', 'Ponekad osjećam pritisak u grudima, naročito kad se penjem uz stepenice.', 'Sometimes I feel pressure in my chest, especially when I climb the stairs.'],
    ['Doktorica', 'Pušite li?', 'Do you smoke?'],
    ['Kemal', 'Nažalost, pušim. I malo se krećem, cijeli dan sjedim za računarom.', 'Unfortunately, I do. And I move very little, I sit at the computer all day.'],
    ['Doktorica', 'Dat ću vam hitnu uputnicu. Lista čekanja za hitne slučajeve je samo sedmica dana.', 'I will give you an urgent referral. The waiting list for urgent cases is only a week.'],
    ['Kemal', 'Hvala. A cigarete ću ostaviti od danas, obećavam.', 'Thank you. And I will give up cigarettes from today, I promise.'],
  ], q: [['Why does Kemal need a referral?', ['To see a cardiologist', 'To get new glasses', 'For a blood test']], ['When does he feel pressure in his chest?', ['When he climbs the stairs', 'When he sleeps', 'After eating']], ['How long is the urgent waiting list?', ['A week', 'Six months', 'One day']]] }),

  U('Climate and energy', 'Climate change, energy and solutions', `
    <h3>Collective nouns</h3>
    <p>Some nouns look plural but mean one idea: <b>klimatske promjene</b> (climate change) is plural in Bosnian and takes a plural verb: <b>Klimatske promjene su stvarnost.</b></p>
    <h3>Cut by half</h3>
    <p><b>za</b> + accusative gives the amount of change: <b>smanjiti za pola</b> (cut by half), <b>porasti za deset posto</b> (rise by ten per cent).</p>
    <h3>Would reduce</h3>
    <p>The conditional suggests a result: <b>Bolji javni prevoz bi smanjio gužve.</b> (Better public transport would reduce traffic jams.)</p>`, [
    L('The climate', [
      ['klimatske promjene', 'climate change'],
      ['suša', 'drought'],
      ['poplava', 'flood'],
      ['ekstreman', 'extreme'],
      ['zagrijavanje', 'warming / heating up', 'warming', 'heating up'],
      ['posljedica', 'consequence / result', 'consequence', 'effect'],
    ], [
      ['Klimatske promjene su stvarnost, a ne teorija.', 'Climate change is a reality, not a theory.', 'Climate change is reality, not theory.'],
      ['Ljetos je bila velika suša.', 'This summer there was a big drought.', 'There was a severe drought this summer.', 'This summer there was a great drought.', 'There was a big drought this summer.'],
      ['Poplave su uništile mnoge kuće.', 'The floods destroyed many houses.', 'Floods destroyed many homes.', 'The floods have destroyed many houses.', 'The floods destroyed many homes.'],
      ['Sve češće imamo ekstremne vrućine.', 'We have extreme heat more and more often.', 'Extreme heat is becoming more and more frequent.', 'We get extreme heat more and more often.'],
      ['Globalno zagrijavanje se ubrzava.', 'Global warming is speeding up.', 'Global warming is accelerating.'],
      ['Posljedice osjećamo već danas.', 'We are already feeling the consequences today.', 'We can feel the consequences already today.', 'We already feel the consequences today.'],
    ]),
    L('Energy', [
      ['energija', 'energy'],
      ['ugalj', 'coal'],
      ['obnovljiv', 'renewable'],
      ['hidroelektrana', 'hydroelectric power plant', 'hydroelectric plant', 'hydropower plant', 'hydroelectric power station'],
      ['vjetroelektrana', 'wind farm', 'wind power plant'],
      ['štednja', 'saving / savings / economy', 'saving', 'savings', 'economy'],
    ], [
      ['Bosna i Hercegovina dobija mnogo struje iz uglja.', 'Bosnia and Herzegovina gets a lot of electricity from coal.', 'Bosnia and Herzegovina gets much of its electricity from coal.'],
      ['Moramo preći na obnovljive izvore energije.', 'We must switch to renewable energy sources.', 'We have to switch to renewable sources of energy.', 'We need to move to renewable energy sources.', 'We must switch to renewable sources of energy.'],
      ['Na Neretvi ima nekoliko hidroelektrana.', 'There are several hydroelectric power plants on the Neretva.', 'There are several hydroelectric plants on the Neretva.', 'There are several hydropower plants on the Neretva.'],
      ['Na brdima iznad Mostara grade vjetroelektranu.', 'They are building a wind farm on the hills above Mostar.', 'A wind farm is being built on the hills above Mostar.'],
      ['Štednja energije počinje kod kuće.', 'Saving energy starts at home.', 'Energy saving begins at home.', 'Saving energy begins at home.', 'Energy saving starts at home.'],
      ['Gasi svjetlo kad izlaziš iz sobe.', 'Turn off the light when you leave the room.', 'Switch off the light when you leave the room.', 'Turn the light off when you leave the room.'],
    ]),
    L('Solutions', [
      ['rješenje', 'solution'],
      ['smanjiti', 'to reduce / to cut', 'to reduce', 'to cut', 'to lower', 'to decrease'],
      ['emisija', 'emission / broadcast', 'emission', 'broadcast'],
      ['javni prevoz', 'public transport', 'public transportation'],
      ['ulagati', 'to invest'],
      ['odgovornost', 'responsibility'],
    ], [
      ['Ne postoji jednostavno rješenje.', 'There is no simple solution.', 'There is no easy solution.'],
      ['Moramo smanjiti emisije za pola.', 'We must cut emissions by half.', 'We have to reduce emissions by half.', 'We must halve emissions.', 'We need to cut emissions by half.'],
      ['Bolji javni prevoz bi smanjio gužve.', 'Better public transport would reduce traffic jams.', 'Better public transport would reduce congestion.', 'Better public transportation would reduce traffic jams.'],
      ['Država mora više ulagati u zelenu energiju.', 'The state must invest more in green energy.', 'The government must invest more in green energy.', 'The state has to invest more in green energy.'],
      ['Odgovornost je na svima nama.', 'The responsibility lies with all of us.', 'We are all responsible.', 'Responsibility lies with all of us.', 'The responsibility is on all of us.'],
    ]),
  ], { title: 'Zrak u kotlini', lines: [
    ['Dino', 'Pogledaj kroz prozor. Ne vidi se ni Trebević.', 'Look out of the window. You cannot even see Trebević.'],
    ['Lana', 'Opet smog. Rekli su na vijestima da je Sarajevo danas najzagađeniji grad na svijetu.', 'Smog again. They said on the news that Sarajevo is the most polluted city in the world today.'],
    ['Dino', 'Grad je u kotlini, zrak se ne kreće, a pola grada grije se na ugalj.', 'The city is in a valley, the air does not move, and half the city heats with coal.'],
    ['Lana', 'I svi idu autom na posao. Javni prevoz je spor i star.', 'And everyone drives to work. Public transport is slow and old.'],
    ['Dino', 'Kažu da se uvode novi tramvaji i trolejbusi.', 'They say new trams and trolleybuses are being introduced.'],
    ['Lana', 'To je dobro, ali nije dovoljno. Treba prijeći na gas i obnovljive izvore.', 'That is good, but it is not enough. We need to switch to gas and renewable sources.'],
    ['Dino', 'Do tada, ja ću nositi masku i manje izlaziti.', 'Until then, I will wear a mask and go out less.'],
    ['Lana', 'A ja idem na Bjelašnicu za vikend. Gore je zrak čist.', 'And I am going to Bjelašnica for the weekend. The air is clean up there.'],
  ], q: [['Why can they not see Trebević?', ['Because of the smog', 'Because of the rain', 'Because it is night']], ['What is one cause of the pollution they mention?', ['Heating with coal', 'Factories by the river', 'Forest fires']], ['What will Dino do until things change?', ['Wear a mask and go out less', 'Move to the mountains', 'Buy an electric car']]] }),

  U('Society', 'Inequality, migration and generations', `
    <h3>Adjectives as nouns</h3>
    <p>Adjectives can stand alone for groups of people: <b>bogati</b> (the rich), <b>siromašni</b> (the poor), <b>mladi</b> (young people), <b>stariji</b> (older people).</p>
    <h3>Everyone, each</h3>
    <p><b>svako</b> (everyone, each person) and <b>svaki</b> (every) are different: <b>Svako ima pravo…</b> (everyone has the right…), <b>Svaki građanin…</b> (every citizen…).</p>
    <h3>Diaspora</h3>
    <p>Hundreds of thousands of people from Bosnia and Herzegovina live abroad. In summer the <b>dijaspora</b> comes home, and you hear Bosnian mixed with German and Swedish words.</p>`, [
    L('Inequality', [
      ['nejednakost', 'inequality'],
      ['siromaštvo', 'poverty'],
      ['bogat', 'rich / wealthy', 'rich', 'wealthy'],
      ['siromašan', 'poor'],
      ['jaz', 'gap'],
      ['prilika', 'opportunity / chance / occasion', 'opportunity', 'chance', 'occasion'],
    ], [
      ['Nejednakost između sela i grada raste.', 'Inequality between the countryside and the city is growing.', 'The inequality between villages and cities is growing.', 'Inequality between rural and urban areas is rising.', 'Inequality between the village and the city is growing.'],
      ['Mnoge porodice žive u siromaštvu.', 'Many families live in poverty.'],
      ['Bogati postaju bogatiji, a siromašni siromašniji.', 'The rich get richer and the poor get poorer.', 'The rich are getting richer and the poor are getting poorer.', 'The rich become richer and the poor become poorer.'],
      ['Jaz između plata je ogroman.', 'The pay gap is huge.', 'The gap between salaries is enormous.', 'The wage gap is huge.', 'The gap between wages is huge.'],
      ['Svako dijete zaslužuje jednake prilike.', 'Every child deserves equal opportunities.', 'Every child deserves equal chances.'],
    ]),
    L('Migration', [
      ['iseljavanje', 'emigration'],
      ['dijaspora', 'diaspora'],
      ['odlazak', 'leaving / going away', 'leaving', 'going away', 'departure'],
      ['povratak', 'return / coming back', 'return', 'coming back'],
      ['izbjeglica', 'refugee'],
      ['integracija', 'integration'],
    ], [
      ['Iseljavanje mladih je veliki problem.', 'The emigration of young people is a big problem.', 'Young people emigrating is a big problem.', 'The emigration of the young is a big problem.'],
      ['Naša dijaspora živi u cijelom svijetu.', 'Our diaspora lives all over the world.', 'Our diaspora lives throughout the world.', 'Our diaspora lives around the world.'],
      ['Njegov odlazak nas je sve rastužio.', 'His leaving made us all sad.', 'His departure saddened us all.', 'His leaving saddened us all.'],
      ['Svakog ljeta čekamo povratak rodbine.', 'Every summer we wait for our relatives to come back.', 'Every summer we wait for the return of our relatives.', 'Every summer we wait for our relatives to return.'],
      ['Za vrijeme rata bili smo izbjeglice u Švedskoj.', 'During the war we were refugees in Sweden.'],
      ['Integracija nije laka, ali je moguća.', 'Integration is not easy, but it is possible.', 'Integration is not easy but it is possible.'],
    ]),
    L('Generations', [
      ['generacija', 'generation'],
      ['mladi', 'young people / the young', 'young people', 'the young', 'youth'],
      ['stariji', 'older people / elders / older', 'older people', 'elders', 'older', 'the elderly'],
      ['poštovanje', 'respect'],
      ['razumijevanje', 'understanding'],
      ['razlika', 'difference'],
    ], [
      ['Svaka generacija ima svoje probleme.', 'Every generation has its own problems.', 'Each generation has its own problems.'],
      ['Mladi danas manje čitaju.', 'Young people read less today.', 'Young people today read less.', 'The young read less nowadays.', 'Young people read less nowadays.'],
      ['Stariji kažu da je nekad bilo bolje.', 'Older people say that it used to be better.', 'Older people say things used to be better.', 'The elderly say it was better in the old days.', 'Older people say it used to be better.'],
      ['Poštovanje prema starijima je važno u našoj kulturi.', 'Respect for elders is important in our culture.', 'Respect for older people is important in our culture.'],
      ['Potrebno je više razumijevanja.', 'More understanding is needed.', 'There needs to be more understanding.'],
      ['Razlika u godinama nije važna.', 'The age difference is not important.', 'The age difference does not matter.', 'Age difference does not matter.'],
    ]),
  ], { title: 'Otići ili ostati', lines: [
    ['Ajdin', 'Dobio sam vizu za Njemačku. Odlazim u septembru.', 'I have got a visa for Germany. I am leaving in September.'],
    ['Djed', 'I ti, sine? Pola tvog razreda je već otišlo.', 'You too, son? Half your class has already gone.'],
    ['Ajdin', 'Ovdje nema prilika, djede. Radim za šesto maraka, a stan ne mogu ni sanjati.', 'There are no opportunities here, Grandpa. I work for six hundred marks, and I cannot even dream of a flat.'],
    ['Djed', 'Razumijem te. I ja sam sedamdesetih radio u Njemačkoj.', 'I understand you. I also worked in Germany in the seventies.'],
    ['Ajdin', 'Stvarno? Nikad mi nisi pričao.', 'Really? You never told me.'],
    ['Djed', 'Tri godine na gradilištu u Minhenu. Ali sam se vratio. Ovdje su mi bili korijeni.', 'Three years on a building site in Munich. But I came back. My roots were here.'],
    ['Ajdin', 'Možda se i ja jednog dana vratim.', 'Maybe I will come back one day too.'],
    ['Djed', 'Samo nemoj zaboraviti ko si i odakle si. I zovi nanu svake nedjelje.', 'Just do not forget who you are and where you are from. And call your grandma every Sunday.'],
  ], q: [['Where is Ajdin going?', ['To Germany', 'To Sweden', 'To Austria']], ['Why is he leaving?', ['There are no opportunities at home', 'He wants to study', 'His family lives there']], ['What did Grandpa do in the seventies?', ['He worked on a building site in Munich', 'He was a refugee', 'He studied in Germany']]] }),

  U('Rights and justice', 'Rights, the courts and crime', `
    <h3>The passive with se</h3>
    <p>A second passive uses <b>se</b>: <b>Ljudska prava moraju se poštovati</b> (human rights must be respected). It is common in rules and laws.</p>
    <h3>Masculine nouns in -a</h3>
    <p>Some men's words end in <b>-a</b> but take masculine adjectives: <b>dobar sudija</b>, <b>stari komšija</b>, <b>mladi kolega</b>.</p>
    <h3>Two of them: dvojica</h3>
    <p>For groups of men use <b>dvojica, trojica</b> (+ genitive plural): <b>dvojica osumnjičenih</b> (two suspects). For mixed groups: <b>dvoje, troje</b>.</p>`, [
    L('Rights', [
      ['ljudska prava', 'human rights'],
      ['sloboda', 'freedom / liberty', 'freedom', 'liberty'],
      ['jednakost', 'equality'],
      ['diskriminacija', 'discrimination'],
      ['ustav', 'constitution'],
      ['građanin', 'citizen (man)', 'citizen'],
    ], [
      ['Ljudska prava moraju se poštovati.', 'Human rights must be respected.', '=Ljudska prava se moraju poštovati.'],
      ['Sloboda govora je osnovno pravo.', 'Freedom of speech is a basic right.', 'Freedom of speech is a fundamental right.'],
      ['Borimo se za jednakost žena i muškaraca.', 'We are fighting for equality between women and men.', 'We fight for equality of women and men.', 'We are fighting for gender equality.', 'We are fighting for the equality of women and men.'],
      ['Diskriminacija je zabranjena zakonom.', 'Discrimination is prohibited by law.', 'Discrimination is forbidden by law.', 'Discrimination is banned by law.'],
      ['Ustav Bosne i Hercegovine je dio Dejtonskog sporazuma.', 'The Constitution of Bosnia and Herzegovina is part of the Dayton Agreement.', 'The constitution of Bosnia and Herzegovina is part of the Dayton Peace Agreement.'],
      ['Svaki građanin ima pravo glasa.', 'Every citizen has the right to vote.'],
    ]),
    L('The courts', [
      ['sud', 'court'],
      ['sudija', 'judge'],
      ['advokat', 'lawyer / attorney', 'lawyer', 'attorney'],
      ['presuda', 'verdict / judgement / sentence', 'verdict', 'judgement', 'judgment', 'sentence'],
      ['suđenje', 'trial'],
      ['svjedok', 'witness'],
    ], [
      ['Slučaj je završio na sudu.', 'The case ended up in court.', 'The case ended in court.'],
      ['Sudija je odgodio suđenje.', 'The judge postponed the trial.', 'The judge has postponed the trial.', 'The judge adjourned the trial.'],
      ['Trebat će vam dobar advokat.', 'You will need a good lawyer.'],
      ['Presuda je izrečena jučer.', 'The verdict was announced yesterday.', 'The verdict was delivered yesterday.', 'The judgement was passed yesterday.', 'The sentence was pronounced yesterday.'],
      ['Svjedok je promijenio iskaz.', 'The witness changed his statement.', 'The witness changed her statement.', 'The witness has changed his testimony.', 'The witness changed their statement.', 'The witness changed the statement.'],
    ]),
    L('Crime', [
      ['kriminal', 'crime (in general)', 'crime'],
      ['krađa', 'theft'],
      ['lopov', 'thief'],
      ['uhapsiti', 'to arrest'],
      ['zatvor', 'prison / jail', 'prison', 'jail'],
      ['korupcija', 'corruption'],
    ], [
      ['Kriminal u gradu je u padu.', 'Crime in the city is falling.', 'Crime in the city is decreasing.', 'Crime in the city is on the decline.', 'Crime in the city is going down.'],
      ['Prijavio sam krađu bicikla.', 'I reported the theft of my bike.', 'I reported a bicycle theft.', 'I reported my bike stolen.', 'I reported the theft of my bicycle.', '~Prijavila sam krađu bicikla.'],
      ['Lopov je pobjegao kroz prozor.', 'The thief escaped through the window.', 'The thief ran away through the window.', 'The thief got away through the window.'],
      ['Policija je uhapsila dvojicu osumnjičenih.', 'The police arrested two suspects.', 'The police have arrested two suspects.'],
      ['Osuđen je na pet godina zatvora.', 'He was sentenced to five years in prison.', 'He was sentenced to five years of prison.', 'He got five years in prison.', 'He was sentenced to five years in jail.'],
      ['Korupcija je najveći problem društva.', 'Corruption is the biggest problem of society.', "Corruption is society's biggest problem.", 'Corruption is the greatest problem in society.', 'Corruption is the biggest problem in society.'],
    ]),
  ], { title: 'Svjedok', lines: [
    ['Advokatica', 'Gospodine Mujiću, gdje ste bili u noći dvanaestog marta?', 'Mr Mujić, where were you on the night of the twelfth of March?'],
    ['Svjedok', 'Kod kuće. Gledao sam utakmicu.', 'At home. I was watching a match.'],
    ['Advokatica', 'A kako ste onda vidjeli optuženog ispred prodavnice?', 'Then how did you see the accused in front of the shop?'],
    ['Svjedok', 'Izašao sam na balkon zapaliti cigaretu na poluvremenu.', 'I went out onto the balcony to light a cigarette at half-time.'],
    ['Advokatica', 'Bilo je mračno i padala je kiša. Jeste li sigurni da je to bio on?', 'It was dark and raining. Are you sure it was him?'],
    ['Svjedok', 'Ne mogu se zakleti. Ali imao je istu crvenu jaknu.', 'I cannot swear to it. But he had the same red jacket.'],
    ['Advokatica', 'Časni sude, u ovom gradu hiljade ljudi imaju crvenu jaknu.', 'Your Honour, in this city thousands of people have a red jacket.'],
    ['Sudija', 'Suđenje se nastavlja u ponedjeljak. Trebaju nam bolji dokazi.', 'The trial will continue on Monday. We need better evidence.'],
  ], q: [['What was the witness doing that night?', ['Watching a match', 'Working late', 'Walking his dog']], ['Why is his statement weak?', ['It was dark and raining', 'He was at the shop', 'He knows the accused']], ['What did the man he saw wear?', ['A red jacket', 'A black coat', 'A blue cap']]] }),

  U('The economy', 'Business, economic news and starting a company', `
    <h3>Firma, preduzeće, kompanija</h3>
    <p><b>firma</b> is everyday, <b>preduzeće</b> is a company or enterprise (often a large or state one), and <b>kompanija</b> is used for big international firms.</p>
    <h3>Than what: nego što</h3>
    <p>Before a whole clause, “than” is <b>nego što</b>: <b>Uvozimo više nego što izvozimo.</b> Before a noun, just <b>nego</b> or <b>od</b>.</p>
    <h3>Percentages</h3>
    <p><b>posto</b> (or <b>procenat</b>): <b>pet posto</b>, <b>deset posto</b>. The verb is neuter singular: <b>Porasla je za pet posto</b> (it rose by five per cent).</p>`, [
    L('Business', [
      ['preduzeće', 'company / enterprise', 'company', 'enterprise', 'firm'],
      ['dobit', 'profit'],
      ['gubitak', 'loss'],
      ['ulaganje', 'investment'],
      ['tržište', 'market (economic)', 'market'],
      ['konkurencija', 'competition / competitors', 'competition', 'competitors'],
    ], [
      ['Preduzeće zapošljava dvjesto radnika.', 'The company employs two hundred workers.', 'The enterprise employs two hundred workers.', 'The company employs two hundred people.'],
      ['Ove godine ostvarili smo dobit.', 'This year we made a profit.', 'We made a profit this year.', 'This year we have made a profit.'],
      ['Firma je imala veliki gubitak.', 'The company had a big loss.', 'The company made a big loss.', 'The firm suffered a big loss.', 'The company had a large loss.'],
      ['Strana ulaganja su ključna za razvoj.', 'Foreign investment is key to development.', 'Foreign investments are crucial for development.', 'Foreign investment is crucial for development.'],
      ['Domaće tržište je malo.', 'The domestic market is small.', 'The home market is small.'],
      ['Konkurencija je jaka.', 'The competition is strong.', 'Competition is fierce.', 'The competition is tough.'],
    ]),
    L('Economic news', [
      ['inflacija', 'inflation'],
      ['rast', 'growth / rise', 'growth', 'rise'],
      ['kriza', 'crisis'],
      ['izvoz', 'export / exports', 'export', 'exports'],
      ['uvoz', 'import / imports', 'import', 'imports'],
      ['prosječan', 'average'],
    ], [
      ['Inflacija je ove godine pet posto.', 'Inflation is five per cent this year.', 'This year inflation is five percent.', 'Inflation this year is five per cent.'],
      ['Ekonomski rast je spor.', 'Economic growth is slow.'],
      ['Mnogi su izgubili posao u krizi.', 'Many people lost their jobs in the crisis.', 'Many lost their jobs during the crisis.', 'Many people lost their jobs during the crisis.'],
      ['Izvoz drveta je porastao.', 'Timber exports have risen.', 'Wood exports have grown.', 'The export of wood has increased.', 'Timber exports have increased.'],
      ['Uvoz je veći od izvoza.', 'Imports are higher than exports.', 'Imports are bigger than exports.', 'We import more than we export.'],
      ['Prosječna plata je porasla.', 'The average salary has gone up.', 'The average wage has risen.', 'The average salary has increased.'],
    ]),
    L('Starting a business', [
      ['osnovati', 'to found / to set up / to establish', 'to found', 'to set up', 'to establish'],
      ['poduzetnik', 'entrepreneur'],
      ['registrovati', 'to register'],
      ['dozvola', 'permit / licence / permission', 'permit', 'licence', 'license', 'permission'],
      ['birokratija', 'bureaucracy / red tape', 'bureaucracy', 'red tape'],
      ['poslovni plan', 'business plan'],
    ], [
      ['Osnovala je firmu sa dvadeset pet godina.', 'She founded a company at twenty-five.', 'She set up a company at the age of twenty-five.', 'She started a company when she was twenty-five.'],
      ['Mladi poduzetnici trebaju više podrške.', 'Young entrepreneurs need more support.'],
      ['Registrovati firmu traje predugo.', 'Registering a company takes too long.', 'It takes too long to register a company.'],
      ['Čekamo dozvolu već tri mjeseca.', 'We have been waiting for the permit for three months.', 'We have been waiting for a permit for three months already.', 'We have been waiting for the licence for three months.'],
      ['Birokratija ubija svaku inicijativu.', 'Bureaucracy kills every initiative.', 'Bureaucracy kills all initiative.', 'Red tape kills every initiative.'],
      ['Banka je tražila poslovni plan.', 'The bank asked for a business plan.', 'The bank requested a business plan.'],
    ]),
  ], { title: 'Med iz Konjica', lines: [
    ['Novinar', 'Kako je počela vaša priča s medom?', 'How did your story with honey begin?'],
    ['Hana', 'Moj djed je imao dvadeset košnica iznad Konjica. Kad je umro, nisam ih htjela prodati.', 'My grandfather had twenty beehives above Konjic. When he died, I did not want to sell them.'],
    ['Novinar', 'I onda ste osnovali firmu?', 'And then you founded a company?'],
    ['Hana', 'Da, prije četiri godine. Registracija je trajala pola godine. Birokratija je užasna.', 'Yes, four years ago. Registration took half a year. The bureaucracy is terrible.'],
    ['Novinar', 'A tržište? Je li konkurencija jaka?', 'And the market? Is the competition strong?'],
    ['Hana', 'Domaće tržište je malo, zato izvozimo u Austriju i Njemačku.', 'The domestic market is small, so we export to Austria and Germany.'],
    ['Novinar', 'Ostvarujete li dobit?', 'Are you making a profit?'],
    ['Hana', 'Prve dvije godine imali smo gubitak. Sada imamo dvjesto košnica i šest radnika.', 'For the first two years we had a loss. Now we have two hundred beehives and six workers.'],
  ], q: [['How did Hana start?', ["With her grandfather's beehives", 'With a bank loan', 'With a shop in Sarajevo']], ['Where does the company export?', ['To Austria and Germany', 'To Croatia', 'To Turkey']], ['How many workers does the company have now?', ['Six', 'Twenty', 'Two hundred']]] }),

  U('Arts and criticism', 'Reviews, taste and interpretation', `
    <h3>Would you…? Polite questions</h3>
    <p>The conditional softens a question: <b>Kako biste ocijenili predstavu?</b> (How would you rate the play?) <b>Biste li mogli…?</b> (Could you…?)</p>
    <h3>Liking: sviđati se</h3>
    <p><b>Sviđa mi se</b> (I like it) has the thing as the subject: <b>Sviđa mi se ova slika. Ne sviđaju mi se ti kostimi.</b></p>
    <h3>Possessive adjectives</h3>
    <p><b>-ov / -ev</b> and <b>-in</b> make “someone's”: <b>Andrićevi romani</b> (Andrić's novels), <b>Selmina slika</b> (Selma's painting).</p>`, [
    L('Reviews', [
      ['kritika', 'review / criticism', 'review', 'criticism'],
      ['kritičar', 'critic'],
      ['ocijeniti', 'to rate / to assess / to grade', 'to rate', 'to assess', 'to grade', 'to judge'],
      ['publika', 'audience / the public', 'audience', 'crowd'],
      ['uspješan', 'successful'],
      ['razočaranje', 'disappointment / letdown', 'disappointment', 'letdown'],
    ], [
      ['Film je dobio odlične kritike.', 'The film got excellent reviews.', 'The film received excellent reviews.', 'The movie got great reviews.', 'The film got great reviews.'],
      ['Kritičari nisu bili oduševljeni.', 'The critics were not thrilled.', 'The critics were not enthusiastic.', 'Critics were not impressed.', 'The critics were not delighted.'],
      ['Kako biste ocijenili predstavu?', 'How would you rate the play?', 'How would you rate the performance?', 'How would you assess the play?'],
      ['Publika je aplaudirala deset minuta.', 'The audience applauded for ten minutes.', 'The audience clapped for ten minutes.'],
      ['Njegov prvi roman bio je vrlo uspješan.', 'His first novel was very successful.', '=Njegov prvi roman je bio vrlo uspješan.'],
      ['Nastavak je bio pravo razočaranje.', 'The sequel was a real disappointment.', 'The sequel was a big disappointment.', 'The sequel was a real letdown.'],
    ]),
    L('Taste and style', [
      ['ukus', 'taste'],
      ['stil', 'style'],
      ['moderan', 'modern'],
      ['klasičan', 'classical / classic', 'classical', 'classic'],
      ['pretjeran', 'exaggerated / excessive / over the top', 'exaggerated', 'excessive', 'over the top'],
      ['jednostavan', 'simple / plain', 'simple', 'plain', 'easy'],
    ], [
      ['O ukusima se ne raspravlja.', 'There is no accounting for taste.', 'There is no arguing about taste.', 'Tastes are not to be argued about.'],
      ['Ima poseban stil oblačenja.', 'She has a special style of dressing.', 'He has a special way of dressing.', 'She has a distinctive dress style.', 'He has a distinctive style of dressing.', 'She has a distinctive style of dressing.'],
      ['Više volim klasičnu muziku od moderne.', 'I prefer classical music to modern.', 'I prefer classical music to modern music.', 'I like classical music more than modern.'],
      ['Moderna arhitektura mi se ne sviđa.', 'I do not like modern architecture.', '=Ne sviđa mi se moderna arhitektura.'],
      ['Kostimi su bili malo pretjerani.', 'The costumes were a bit over the top.', 'The costumes were a little exaggerated.', 'The costumes were slightly excessive.', 'The costumes were a little over the top.'],
      ['Najljepše je ono što je jednostavno.', 'What is simple is most beautiful.', 'The simplest things are the most beautiful.', 'Simple is most beautiful.'],
    ]),
    L('Interpretation', [
      ['značenje', 'meaning'],
      ['simbol', 'symbol'],
      ['tumačiti', 'to interpret / to explain', 'to interpret', 'to explain'],
      ['autor', 'author'],
      ['utisak', 'impression'],
      ['djelo', 'work (of art) / deed', 'work', 'deed', 'work of art'],
    ], [
      ['Koje je značenje ove pjesme?', 'What is the meaning of this poem?', 'What is the meaning of this song?', 'What does this poem mean?', 'What does this song mean?'],
      ['U Andrićevim djelima most je simbol veze.', "In Andrić's works the bridge is a symbol of connection.", "In Andric's works the bridge is a symbol of connection.", "In Andrić's works, the bridge is a symbol of connection."],
      ['Svako tumači sliku na svoj način.', 'Everyone interprets the painting in their own way.', 'Everybody interprets the picture in their own way.', 'Each person interprets the painting in their own way.'],
      ['Autor nije želio objasniti kraj.', 'The author did not want to explain the ending.', 'The author did not wish to explain the ending.'],
      ['Predstava je ostavila snažan utisak na mene.', 'The play made a strong impression on me.', 'The play left a strong impression on me.', 'The performance made a strong impression on me.'],
    ]),
  ], { title: 'Nakon premijere', lines: [
    ['Selma', 'Pa, šta misliš? Meni se predstava jako svidjela.', 'So, what do you think? I liked the play a lot.'],
    ['Branko', 'Glumci su bili odlični, ali režija mi je bila malo pretjerana.', 'The actors were excellent, but I found the directing a bit over the top.'],
    ['Selma', 'Pretjerana? Misliš na one crvene konce na sceni?', 'Over the top? You mean those red threads on the stage?'],
    ['Branko', 'Da. Šta su uopće trebali značiti?', 'Yes. What were they even supposed to mean?'],
    ['Selma', 'Ja sam ih tumačila kao simbol krvi i veza među ljudima.', 'I interpreted them as a symbol of blood and the ties between people.'],
    ['Branko', 'Možda. Ali kad je sve simbol, ništa nije simbol.', 'Maybe. But when everything is a symbol, nothing is.'],
    ['Selma', 'Publika je ipak aplaudirala deset minuta.', 'The audience still applauded for ten minutes.'],
    ['Branko', 'Jeste. Sutra ću pročitati kritike, pa ćemo vidjeti ko je u pravu.', 'True. Tomorrow I will read the reviews, and then we will see who is right.'],
  ], q: [['What did Branko like?', ['The actors', 'The directing', 'The costumes']], ['How did Selma interpret the red threads?', ['As blood and ties between people', 'As love', 'As a mistake']], ['What will Branko do tomorrow?', ['Read the reviews', 'See the play again', 'Meet the director']]] }),

  U('History and identity', 'The past, traditions and who we are', `
    <h3>Centuries</h3>
    <p><b>vijek</b> (or <b>stoljeće</b>) with an ordinal in the locative: <b>u šesnaestom vijeku</b> (in the sixteenth century), <b>krajem devetnaestog vijeka</b> (at the end of the nineteenth century).</p>
    <h3>Was built</h3>
    <p>The passive participle with biti: <b>Most je sagrađen 1566. godine</b> (the bridge was built in 1566). Years are said as ordinals: <b>hiljadu petsto šezdeset šeste godine</b>.</p>
    <h3>Words from Turkish</h3>
    <p>Bosnian has many words from the Ottoman centuries, called <b>turcizmi</b>: <b>čaršija, sokak</b> (lane), <b>avlija</b> (courtyard), <b>komšija, džezva, sevdah</b>. They are part of the standard language.</p>`, [
    L('History', [
      ['historija', 'history'],
      ['vijek', 'century / age / lifetime', 'century', 'age', 'lifetime'],
      ['carstvo', 'empire'],
      ['osmanski', 'Ottoman'],
      ['austrougarski', 'Austro-Hungarian'],
      ['stećak', 'stećak (medieval tombstone)', 'stećak', 'medieval tombstone', 'tombstone'],
    ], [
      ['Historija Bosne je duga i složena.', 'The history of Bosnia is long and complex.', "Bosnia's history is long and complex.", 'The history of Bosnia is long and complicated.'],
      ['Stari most je sagrađen u šesnaestom vijeku.', 'The Old Bridge was built in the sixteenth century.'],
      ['Bosna je bila dio Osmanskog carstva više od četiri stotine godina.', 'Bosnia was part of the Ottoman Empire for more than four hundred years.', 'Bosnia was part of the Ottoman Empire for over four hundred years.'],
      ['Vijećnica je sagrađena u austrougarskom periodu.', 'The City Hall was built in the Austro-Hungarian period.', 'The City Hall was built during the Austro-Hungarian period.', 'Vijećnica was built in the Austro-Hungarian period.'],
      ['Stećci su srednjovjekovni nadgrobni spomenici.', 'Stećci are medieval tombstones.', 'Stećci are medieval gravestones.', 'Stecci are medieval tombstones.'],
    ]),
    L('Traditions', [
      ['tradicija', 'tradition'],
      ['običaj', 'custom'],
      ['praznik', 'holiday / feast day', 'holiday', 'feast day', 'festival'],
      ['bajram', 'Bajram / Eid', 'Bajram', 'Eid'],
      ['slaviti', 'to celebrate'],
      ['nasljeđe', 'heritage / legacy / inheritance', 'heritage', 'legacy', 'inheritance'],
    ], [
      ['Ta tradicija traje stotinama godina.', 'That tradition has lasted for hundreds of years.', 'This tradition has lasted for hundreds of years.', 'That tradition goes back hundreds of years.'],
      ['Kod nas je običaj da se gostu ponudi kahva.', 'With us it is the custom to offer a guest coffee.', 'It is our custom to offer a guest coffee.', 'It is customary here to offer a guest coffee.'],
      ['Koji je tvoj omiljeni praznik?', 'What is your favourite holiday?', 'Which is your favourite holiday?'],
      ['Za Bajram cijela porodica dolazi kod nane.', "For Bajram the whole family comes to Grandma's.", "At Eid the whole family comes to Grandma's.", "For Eid the whole family comes to Grandma's.", "At Bajram the whole family comes to Grandma's house."],
      ['U Bosni ljudi slave različite praznike.', 'In Bosnia people celebrate different holidays.', 'People in Bosnia celebrate different holidays.'],
      ['Sevdalinka je dio našeg kulturnog nasljeđa.', 'The sevdalinka is part of our cultural heritage.', 'Sevdalinka is part of our cultural heritage.'],
    ]),
    L('Identity', [
      ['identitet', 'identity'],
      ['pripadati', 'to belong'],
      ['korijen', 'root'],
      ['domovina', 'homeland / home country', 'homeland', 'home country', 'motherland'],
      ['ponos', 'pride'],
      ['raznolikost', 'diversity / variety', 'diversity', 'variety'],
    ], [
      ['Jezik je važan dio identiteta.', 'Language is an important part of identity.'],
      ['Osjećam da pripadam i ovdje i tamo.', 'I feel that I belong both here and there.', 'I feel I belong both here and there.'],
      ['Moji korijeni su u Podrinju.', 'My roots are in Podrinje.', 'My roots are in the Drina valley.'],
      ['Bosna i Hercegovina je moja domovina.', 'Bosnia and Herzegovina is my homeland.', 'Bosnia and Herzegovina is my home country.'],
      ['S ponosom govorim o svom gradu.', 'I speak about my town with pride.', 'I speak proudly about my city.', 'I talk about my town with pride.', 'I speak with pride about my city.'],
      ['Raznolikost je naše bogatstvo.', 'Diversity is our wealth.', 'Diversity is our treasure.', 'Diversity is our richness.'],
    ]),
  ], { title: 'Djedov sahat', lines: [
    ['Emina', 'Nana, čiji je ovaj stari sahat?', 'Grandma, whose is this old pocket watch?'],
    ['Nana', 'To je bio sahat mog djeda. Kupio ga je u Beču, za vrijeme Austro-Ugarske.', 'It was my grandfather\'s watch. He bought it in Vienna, at the time of Austria-Hungary.'],
    ['Emina', 'U Beču? Šta je on radio tamo?', 'In Vienna? What was he doing there?'],
    ['Nana', 'Služio je vojsku. Mnogi Bosanci su tada služili u carskoj vojsci.', 'He was doing military service. Many Bosnians served in the imperial army then.'],
    ['Emina', 'A radi li sahat još?', 'And does the watch still work?'],
    ['Nana', 'Radi, samo ga treba naviti svako jutro. Kao što je to radio moj djed.', 'It does, you just need to wind it every morning. As my grandfather did.'],
    ['Emina', 'Mogu li ga ja čuvati?', 'Can I look after it?'],
    ['Nana', 'Možeš. To je naše nasljeđe. Samo ga nemoj nositi u školu!', 'You can. It is our heritage. Just do not take it to school!'],
  ], q: [['Where did the grandfather buy the watch?', ['In Vienna', 'In Istanbul', 'In Sarajevo']], ['Why was he there?', ['He was doing military service', 'He was studying', 'He was working in a shop']], ['What must you do every morning?', ['Wind the watch', 'Clean the watch', 'Take it to school']]] }),

  U('Debate', 'Making an argument, disagreeing and finding a compromise', `
    <h3>Softening disagreement</h3>
    <p><b>Razumijem, ali…</b> (I understand, but…), <b>Donekle se slažem</b> (I partly agree), <b>Uvažavam vaš stav, ali…</b> (I respect your view, but…). <b>Naprotiv</b> means “on the contrary”.</p>
    <h3>Let's: hajde da</h3>
    <p><b>Hajde da</b> + present makes a suggestion: <b>Hajde da se nađemo na sredini</b> (let's meet halfway). With several people: <b>hajdemo</b>.</p>
    <h3>To convince</h3>
    <p><b>uvjeriti nekoga</b> (to convince someone) + <b>da</b> + present: <b>Uvjerio me da promijenim mišljenje.</b> The adjective is <b>uvjerljiv</b> (convincing).</p>`, [
    L('Making a case', [
      ['argument', 'argument (reason)', 'argument'],
      ['tvrdnja', 'claim / statement / assertion', 'claim', 'statement', 'assertion'],
      ['dokaz', 'proof / evidence', 'proof', 'evidence'],
      ['činjenica', 'fact'],
      ['uvjeriti', 'to convince / to persuade', 'to convince', 'to persuade'],
      ['zaključak', 'conclusion'],
    ], [
      ['Tvoj argument nije uvjerljiv.', 'Your argument is not convincing.', 'Your argument is unconvincing.'],
      ['Ta tvrdnja nije tačna.', 'That claim is not correct.', 'That claim is not true.', 'That statement is incorrect.', 'That statement is not accurate.'],
      ['Imate li dokaz za to?', 'Do you have proof of that?', 'Do you have evidence for that?', 'Have you got proof of that?'],
      ['Činjenice govore same za sebe.', 'The facts speak for themselves.', 'Facts speak for themselves.'],
      ['Uvjerio me da promijenim mišljenje.', 'He convinced me to change my mind.', 'He persuaded me to change my mind.', 'He convinced me to change my opinion.'],
      ['Koji je tvoj zaključak?', 'What is your conclusion?'],
    ]),
    L('Disagreeing politely', [
      ['neslaganje', 'disagreement'],
      ['prigovor', 'objection / reproach', 'objection', 'reproach'],
      ['naprotiv', 'on the contrary'],
      ['donekle', 'to some extent / somewhat / partly', 'to some extent', 'somewhat', 'partly'],
      ['uvažavati', 'to respect / to take into account', 'to respect', 'to take into account', 'to acknowledge'],
      ['pretjerivati', 'to exaggerate / to overdo it', 'to exaggerate', 'to overdo it'],
    ], [
      ['Razumijem tvoje mišljenje, ali se ne slažem.', 'I understand your opinion, but I do not agree.', 'I understand your view, but I disagree.', 'I understand your opinion but I disagree.'],
      ['Naše neslaganje nije lično.', 'Our disagreement is not personal.'],
      ['Imam jedan prigovor.', 'I have one objection.', 'I have an objection.'],
      ['Naprotiv, mislim da je to dobra ideja.', 'On the contrary, I think it is a good idea.', 'On the contrary, I think that is a good idea.'],
      ['Donekle se slažem s vama.', 'I agree with you to some extent.', 'To some extent I agree with you.', 'I partly agree with you.'],
      ['Uvažavam vaš stav, ali vidim to drugačije.', 'I respect your position, but I see it differently.', 'I respect your view, but I see it differently.', 'I respect your stance, but I see it differently.'],
      ['Mislim da malo pretjeruješ.', 'I think you are exaggerating a little.', 'I think you are exaggerating a bit.', 'I think you are overdoing it a little.'],
    ]),
    L('Finding agreement', [
      ['kompromis', 'compromise'],
      ['dogovor', 'agreement / arrangement / deal', 'agreement', 'arrangement', 'deal'],
      ['zajednički', 'common / joint / shared', 'common', 'joint', 'shared', 'mutual'],
      ['popustiti', 'to give in / to yield / to back down', 'to give in', 'to yield', 'to back down', 'to give way'],
      ['sredina', 'middle / centre / environment', 'middle', 'centre', 'environment'],
      ['složiti se', 'to agree / to come to agreement', 'to agree', 'to come to an agreement'],
    ], [
      ['Moramo naći kompromis.', 'We have to find a compromise.', 'We must find a compromise.', 'We need to find a compromise.'],
      ['Postigli smo dogovor.', 'We reached an agreement.', 'We have reached an agreement.', 'We came to an agreement.', 'We have reached a deal.'],
      ['Imamo zajednički cilj.', 'We have a common goal.', 'We have a shared goal.', 'We have a common aim.'],
      ['Niko nije želio popustiti.', 'Nobody wanted to give in.', 'No one wanted to give in.', 'Nobody wanted to back down.', 'No one wanted to back down.'],
      ['Hajde da se nađemo na sredini.', "Let's meet halfway.", "Let's meet in the middle.", "Let's meet each other halfway."],
      ['Na kraju smo se svi složili.', 'In the end we all agreed.', 'Eventually we all agreed.'],
    ]),
  ], { title: 'Debata u školi', lines: [
    ['Profesorica', 'Tema današnje debate: treba li zabraniti mobitele u školi? Tarik, ti si za.', 'The topic of today\'s debate: should mobile phones be banned in school? Tarik, you are for.'],
    ['Tarik', 'Činjenice su jasne. Učenici koji nemaju mobitel na času bolje se koncentrišu.', 'The facts are clear. Pupils who do not have a phone in class concentrate better.'],
    ['Lejla', 'Imam prigovor. Mobitel je i alat za učenje. Rječnici, karte, kalkulator…', 'I have an objection. A phone is also a tool for learning. Dictionaries, maps, a calculator…'],
    ['Tarik', 'Donekle se slažem, ali koliko učenika na času zaista gleda rječnik?', 'I partly agree, but how many pupils in class really look at a dictionary?'],
    ['Lejla', 'Mislim da pretjeruješ. Problem nije mobitel, nego pravila.', 'I think you are exaggerating. The problem is not the phone, but the rules.'],
    ['Profesorica', 'Dobar argument. Ima li neko prijedlog za kompromis?', 'Good argument. Does anyone have a proposal for a compromise?'],
    ['Tarik', 'Mobiteli u torbi, osim kad nastavnik kaže drugačije.', 'Phones in bags, except when the teacher says otherwise.'],
    ['Lejla', 'S tim se mogu složiti. Našli smo se na sredini.', 'I can agree with that. We have met halfway.'],
  ], q: [['What is the topic of the debate?', ['Banning phones in school', 'School uniforms', 'Homework']], ['What is Lejla\'s argument?', ['A phone is also a learning tool', 'Phones are too expensive', 'Teachers use phones too']], ['What is the compromise?', ['Phones in bags unless the teacher allows them', 'A total ban', 'Phones only at lunch']]] }),
);

Object.assign(C.gloss, {
  'prijavila': 'applied (prijavila sam se, woman)', 'urednice': 'editor (woman)', 'kandidati': 'candidates', 'znati': 'to know', 'strana': 'foreign / side', 'jezika': 'languages',
  'komunikacijske': 'communication (adjective)', 'vještine': 'skills', 'jača': 'stronger', 'pošaljite': 'send! (polite)', 'biografiju': 'CV', 'petka': 'Friday',
  'ispunjavam': '(I) meet / fulfil', 'uslove': 'requirements / conditions', 'radno': 'work (radno mjesto = job)', 'dobila': 'got (woman)', 'tražit': 'ask for (tražit ću = I will ask for)',
  'šefa': 'boss', 'povišicu': 'pay rise', 'cijeni': 'appreciates', 'rad': 'work', 'projekat': 'project', 'porasla': 'rose / increased', 'posto': 'per cent',
  'zadovoljan': 'pleased / satisfied', 'našim': 'our', 'napretkom': 'progress', 'pristat': 'agree (pristat ću = I will agree)', 'uslovom': 'condition (pod uslovom da = on condition that)',
  'dobijem': '(I) get', 'upozorenja': 'warning', 'među': 'among', 'mladima': 'young people', 'uprkos': 'despite', 'riziku': 'risk', 'vlastitu': 'own', 'firmu': 'company',
  'koje': 'which / what', 'vaše': 'your (polite)', 'penzionisat': 'retire (penzionisat ću se = I will retire)', 'novinarka': 'journalist (woman)', 'razgovarala': 'talked (woman)',
  'ministrom': 'minister', 'otkrivamo': '(we) reveal', 'svoje': 'our / own', 'izvore': 'sources', 'senzacionalan': 'sensational', 'odbio': 'refused', 'tekst': 'text / piece',
  'prema': 'according to / towards', 'izvještaju': 'report', 'policije': 'police', 'vlada': 'government', 'tvrdi': 'claims', 'kontrolom': 'control', 'provodim': '(I) spend (time)',
  'društvenim': 'social', 'mrežama': 'networks', 'njena': 'her', 'podijeljena': 'shared', 'hiljadu': 'a thousand', 'pratilaca': 'followers', 'komentare': 'comments',
  'ispod': 'under / below', 'članaka': 'articles', 'dijeli': 'share!', 'što': 'what / that', 'nisi': '(you) have not / are not', 'provjerio': 'checked (man)', 'lažna': 'fake / false',
  'vijest': 'news (item)', 'istinu': 'truth', 'anketi': 'survey', 'građana': 'citizens', 'nezadovoljna': 'dissatisfied', 'prava': 'rights', 'zaštićena': 'protected',
  'kakav': 'what kind of / what', 'tome': 'that (o tome = about that)', 'mediji': 'the media', 'imaju': '(they) have', 'ogroman': 'enormous / huge', 'mlade': 'young people',
  'trajalo': 'lasted', 'naučnici': 'scientists', 'dokazali': 'proved', 'važan': 'important', 'pamćenje': 'memory', 'iznenađujući': 'surprising', 'uspio': 'succeeded',
  'promijenilo': 'changed', 'loše': 'bad', 'navike': 'habits', 'promijeniti': 'to change', 'osnova': 'basis / foundation', 'svega': 'everything', 'važnije': 'more important',
  'težinu': 'weight', 'zdravstveno': 'health (adjective)', 'osiguranje': 'insurance', 'dom': 'home / house', 'zdravlja': 'health', 'uputnicu': 'referral', 'lista': 'list',
  'čekanja': 'waiting', 'operaciju': 'operation / surgery', 'uputnice': 'referral', 'neće': 'will not', 'primiti': 'to receive / to see (a patient)', 'morate': '(you) must',
  'bolnicu': 'hospital', 'prima': 'receives / sees (patients)', 'klimatske': 'climate (adjective)', 'promjene': 'changes', 'stvarnost': 'reality', 'teorija': 'theory',
  'ljetos': 'this summer', 'poplave': 'floods', 'uništile': 'destroyed', 'mnoge': 'many', 'češće': 'more often', 'ekstremne': 'extreme', 'vrućine': 'heat / heatwaves',
  'globalno': 'global', 'ubrzava': 'speeds up (se ubrzava)', 'posljedice': 'consequences', 'osjećamo': '(we) feel', 'bosna': 'Bosnia', 'hercegovina': 'Herzegovina',
  'dobija': 'gets', 'uglja': 'coal', 'preći': 'to switch / to cross', 'obnovljive': 'renewable', 'energije': 'energy', 'neretvi': 'the Neretva (river)', 'nekoliko': 'several / a few',
  'brdima': 'hills', 'iznad': 'above', 'grade': '(they) build', 'vjetroelektranu': 'wind farm', 'gasi': 'turn off!', 'svjetlo': 'light', 'izlaziš': '(you) go out / leave',
  'postoji': 'exists / there is', 'jednostavno': 'simple / simply', 'emisije': 'emissions', 'javni': 'public', 'prevoz': 'transport', 'smanjio': 'would reduce / reduced',
  'gužve': 'traffic jams / crowds', 'država': 'state / country', 'zelenu': 'green', 'energiju': 'energy', 'svima': 'all (of us)', 'nama': 'us', 'između': 'between',
  'sela': 'village / countryside', 'raste': 'grows', 'porodice': 'families', 'žive': '(they) live', 'siromaštvu': 'poverty', 'bogati': 'the rich', 'postaju': 'become',
  'bogatiji': 'richer', 'siromašni': 'the poor', 'siromašniji': 'poorer', 'zaslužuje': 'deserves', 'jednake': 'equal', 'prilike': 'opportunities', 'mladih': 'young people',
  'cijelom': 'whole / entire', 'rastužio': 'saddened', 'ljeta': 'summer', 'čekamo': '(we) wait', 'rodbine': 'relatives', 'izbjeglice': 'refugees', 'švedskoj': 'Sweden',
  'laka': 'easy', 'moguća': 'possible', 'svaka': 'every / each', 'probleme': 'problems', 'čitaju': '(they) read', 'kažu': '(they) say', 'starijima': 'older people / elders',
  'važno': 'important', 'našoj': 'our', 'kulturi': 'culture', 'potrebno': 'necessary / needed', 'razumijevanja': 'understanding', 'godinama': 'age / years',
  'ljudska': 'human', 'govora': 'speech', 'osnovno': 'basic / fundamental', 'borimo': '(we) fight (borimo se)', 'muškaraca': 'men', 'zabranjena': 'forbidden', 'zakonom': 'by law',
  'dio': 'part', 'dejtonskog': 'Dayton (adjective)', 'sporazuma': 'agreement', 'glasa': 'vote / voice', 'slučaj': 'case', 'završio': 'ended (up)', 'sudu': 'court',
  'odgodio': 'postponed', 'trebat': 'need (trebat će = will need)', 'vam': 'to you / you (polite)', 'izrečena': 'pronounced / delivered', 'iskaz': 'statement / testimony',
  'padu': 'fall / decline', 'prijavio': 'reported (man)', 'krađu': 'theft', 'pobjegao': 'escaped / ran away', 'kroz': 'through', 'prozor': 'window', 'uhapsila': 'arrested',
  'dvojicu': 'two (men)', 'osumnjičenih': 'suspects', 'osuđen': 'sentenced / convicted', 'zatvora': 'prison', 'društva': 'society', 'zapošljava': 'employs', 'dvjesto': 'two hundred',
  'ostvarili': 'achieved / made', 'ulaganja': 'investments', 'ključna': 'key / crucial', 'razvoj': 'development', 'ekonomski': 'economic', 'mnogi': 'many (people)',
  'izgubili': 'lost', 'krizi': 'crisis', 'drveta': 'wood / timber', 'porastao': 'grew / rose', 'izvoza': 'exports', 'prosječna': 'average', 'osnovala': 'founded (woman)',
  'sa': 'with / at (age)', 'poduzetnici': 'entrepreneurs', 'trebaju': 'need', 'podrške': 'support', 'traje': 'lasts / takes', 'predugo': 'too long', 'dozvolu': 'permit',
  'ubija': 'kills', 'inicijativu': 'initiative', 'tražila': 'asked for (woman)', 'poslovni': 'business (adjective)', 'odlične': 'excellent', 'kritike': 'reviews',
  'kritičari': 'critics', 'nisu': '(they) are not / were not', 'oduševljeni': 'thrilled / delighted', 'biste': 'would (you)', 'ocijenili': 'rate', 'predstavu': 'play / performance',
  'aplaudirala': 'applauded', 'vrlo': 'very', 'nastavak': 'sequel / continuation', 'ukusima': 'tastes', 'raspravlja': 'is argued (se raspravlja)', 'poseban': 'special / distinctive',
  'oblačenja': 'dressing', 'klasičnu': 'classical', 'moderne': 'modern', 'moderna': 'modern', 'arhitektura': 'architecture', 'sviđa': 'pleases (sviđa mi se = I like)',
  'kostimi': 'costumes', 'pretjerani': 'over the top / exaggerated', 'ono': 'that / it', 'pjesme': 'song / poem', 'andrićevim': "Andrić's", 'djelima': 'works', 'veze': 'connection / ties',
  'tumači': 'interprets', 'sliku': 'picture / painting', 'način': 'way / manner', 'želio': 'wanted (man)', 'kraj': 'end / ending', 'ostavila': 'left', 'snažan': 'strong / powerful',
  'složena': 'complex', 'sagrađen': 'built', 'šesnaestom': 'sixteenth', 'vijeku': 'century', 'osmanskog': 'Ottoman', 'carstva': 'empire', 'stotine': 'hundred(s)',
  'vijećnica': 'City Hall (in Sarajevo)', 'sagrađena': 'built', 'austrougarskom': 'Austro-Hungarian', 'periodu': 'period', 'stećci': 'stećci (medieval tombstones)',
  'srednjovjekovni': 'medieval', 'nadgrobni': 'grave (adjective)', 'spomenici': 'monuments', 'ta': 'that', 'stotinama': 'hundreds', 'gostu': 'guest', 'ponudi': 'offers (se ponudi = is offered)',
  'cijela': 'whole', 'dolazi': 'comes', 'nane': 'grandmother', 'ljudi': 'people', 'slave': '(they) celebrate', 'različite': 'different', 'praznike': 'holidays',
  'kulturnog': 'cultural', 'nasljeđa': 'heritage', 'identiteta': 'identity', 'osjećam': '(I) feel', 'pripadam': '(I) belong', 'tamo': 'there', 'moji': 'my',
  'korijeni': 'roots', 'podrinju': 'Podrinje (Drina valley)', 'ponosom': 'pride', 'svom': 'my / own', 'bogatstvo': 'wealth / richness', 'uvjerljiv': 'convincing',
  'tačna': 'correct / accurate', 'činjenice': 'facts', 'govore': 'speak / say', 'same': 'themselves / alone', 'sebe': 'themselves / oneself', 'uvjerio': 'convinced',
  'promijenim': '(I) change', 'tvoje': 'your', 'lično': 'personal / personally', 'dobra': 'good', 'ideja': 'idea', 'vama': 'you (polite)', 'uvažavam': '(I) respect',
  'vaš': 'your (polite)', 'vidim': '(I) see', 'drugačije': 'differently', 'pretjeruješ': '(you) exaggerate', 'naći': 'to find', 'postigli': 'reached / achieved', 'cilj': 'goal / aim',
  'hajde': "come on / let's", 'nađemo': '(we) meet / find (nađemo se)', 'sredini': 'middle', 'složili': 'agreed (složili smo se)',
});
})();
