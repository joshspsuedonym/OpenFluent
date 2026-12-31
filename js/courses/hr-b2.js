// OpenFluent: Croatian course, part 4 (CEFR B2). Adds units 31–40, each with three lessons, tips and a story.
// Same formats as hr.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.hr;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Careers', 'Applications, promotions and changing jobs', `
    <h3>Applying</h3>
    <p><b>prijaviti se na natječaj</b> = to apply for an advertised job. <b>natječaj za mjesto</b> + genitive: <b>za mjesto voditelja</b> (for the post of manager).</p>
    <h3>On condition that</h3>
    <p><b>pod uvjetom da</b> + present: <b>Pristat ću, pod uvjetom da dobijem povišicu.</b> <b>ako</b> = if, <b>osim ako</b> = unless.</p>
    <h3>Quitting and firing</h3>
    <p><b>dati otkaz</b> = to resign (give notice), <b>dobiti otkaz</b> = to be fired, <b>otpustiti</b> = to dismiss or lay off.</p>`, [
    L('Applying', [
      ['natječaj', 'job vacancy / competition', 'job vacancy', 'vacancy', 'competition', 'tender'],
      ['životopis', 'CV / résumé', 'CV', 'résumé', 'resume'],
      ['kandidat', 'candidate / applicant', 'candidate', 'applicant'],
      ['vještina', 'skill'],
      ['uvjet', 'condition / requirement', 'condition', 'requirement'],
      ['prijaviti se', 'to apply / to register', 'to apply', 'to register', 'to sign up'],
    ], [
      ['Prijavila sam se na natječaj za mjesto voditeljice.', "I applied for the manager's position.", 'I have applied for the position of manager.', 'I applied for the post of manager.', '~Prijavio sam se na natječaj za mjesto voditelja.'],
      ['Kandidati moraju znati dva strana jezika.', 'Candidates must know two foreign languages.', 'Applicants must know two foreign languages.', 'Candidates have to speak two foreign languages.'],
      ['Pošaljite životopis do petka.', 'Send your CV by Friday.', 'Please send your CV by Friday.', 'Send your résumé by Friday.', 'Send your resume by Friday.'],
      ['Ispunjavam sve uvjete.', 'I meet all the requirements.', 'I fulfil all the conditions.', 'I meet all the conditions.'],
      ['Koje vještine tražite?', 'What skills are you looking for?', 'Which skills are you looking for?'],
      ['Tvrtka je zaposlila deset novih ljudi.', 'The company has hired ten new people.', 'The company hired ten new people.', 'The company has taken on ten new people.'],
    ]),
    L('Getting ahead', [
      ['promaknuće', 'promotion'],
      ['povišica', 'pay rise / raise', 'pay rise', 'raise', 'pay raise'],
      ['odgovornost', 'responsibility'],
      ['cijeniti', 'to appreciate / to value', 'to appreciate', 'to value', 'to respect'],
      ['učinkovit', 'efficient / effective', 'efficient', 'effective'],
      ['napredovanje', 'advancement / progress', 'advancement', 'progress', 'promotion prospects'],
    ], [
      ['Dobila je promaknuće nakon samo godinu dana.', 'She got a promotion after only a year.', 'She was promoted after just a year.', 'She got a promotion after just a year.', 'She was promoted after only a year.'],
      ['Tražit ću od šefa povišicu.', 'I will ask the boss for a pay rise.', 'I will ask my boss for a raise.', 'I am going to ask my boss for a pay rise.', 'I will ask my boss for a pay rise.'],
      ['Nitko ne cijeni moj rad.', 'Nobody appreciates my work.', 'No one appreciates my work.', 'Nobody values my work.'],
      ['Tko preuzima odgovornost za ovaj projekt?', 'Who is taking responsibility for this project?', 'Who takes responsibility for this project?'],
      ['Uz glazbu radim učinkovitije.', 'I work more efficiently with music.', 'I work more efficiently with music on.'],
      ['U ovoj tvrtki nema napredovanja.', 'There is no advancement in this company.', 'There are no promotion prospects in this company.', 'There is no chance of promotion in this company.'],
      ['Pristat ću, pod uvjetom da dobijem više vremena.', 'I will agree, on condition that I get more time.', 'I will agree on condition that I get more time.', 'I will agree, provided I get more time.'],
    ]),
    L('Changing jobs', [
      ['otkaz', 'notice / dismissal', 'notice', 'dismissal', 'resignation'],
      ['otpustiti', 'to dismiss / to fire / to lay off', 'to dismiss', 'to fire', 'to lay off'],
      ['nezaposlenost', 'unemployment'],
      ['rizik', 'risk'],
      ['zanimanje', 'occupation / profession / interest', 'occupation', 'profession', 'interest'],
      ['umirovljenje', 'retirement'],
    ], [
      ['Otpustili su ga bez upozorenja.', 'They fired him without warning.', 'He was fired without warning.', 'They dismissed him without warning.', '=Bez upozorenja su ga otpustili.'],
      ['Dala sam otkaz u ponedjeljak.', 'I handed in my notice on Monday.', 'I resigned on Monday.', 'I quit on Monday.', 'On Monday I handed in my notice.', '=U ponedjeljak sam dala otkaz.', '~Dao sam otkaz u ponedjeljak.'],
      ['Unatoč riziku, odlučio je otvoriti vlastitu tvrtku.', 'Despite the risk, he decided to open his own company.', 'Despite the risk, he decided to start his own company.', 'In spite of the risk, he decided to open his own company.'],
      ['Nezaposlenost među mladima je visoka.', 'Unemployment among young people is high.', 'Youth unemployment is high.', 'Unemployment among the young is high.'],
      ['Kojim se zanimanjem bavite?', 'What is your occupation?', 'What do you do for a living?', 'What line of work are you in?'],
      ['Nikad nisam požalio što sam otišao.', 'I have never regretted leaving.', 'I never regretted leaving.', 'I have never regretted that I left.', '~Nikad nisam požalila što sam otišla.'],
      ['Umirovljenje me ne plaši.', 'Retirement does not frighten me.', 'Retirement does not scare me.'],
    ]),
  ], { title: 'Prvi dan', lines: [
    ['Goran', 'Kako je bilo prvi dan u novoj tvrtki?', 'How was the first day at the new company?'],
    ['Nikolina', 'Naporno, ali zanimljivo. Upoznala sam pola ureda.', 'Tiring, but interesting. I met half the office.'],
    ['Goran', 'A šefica?', 'And the boss?'],
    ['Nikolina', 'Stroga je, ali pravedna. Odmah mi je dala tri projekta.', 'She is strict, but fair. She gave me three projects straight away.'],
    ['Goran', 'Tri projekta prvi dan? To je puno.', 'Three projects on the first day? That is a lot.'],
    ['Nikolina', 'Rekla je da cijeni ljude koji se ne boje odgovornosti.', 'She said she values people who are not afraid of responsibility.'],
    ['Goran', 'A plaća?', 'And the salary?'],
    ['Nikolina', 'Za trećinu veća nego prije. Zato se ne žalim!', 'A third higher than before. That is why I am not complaining!'],
  ], q: [['What did the boss give Nikolina?', ['Three projects', 'A day off', 'A new computer']], ['How much higher is the salary?', ['A third', 'Twice as high', 'The same']], ['What is the boss like?', ['Strict but fair', 'Kind but lazy', 'Always late']]] }),

  U('Media', 'The news, social networks and public opinion', `
    <h3>Allegedly</h3>
    <p><b>navodno</b> = allegedly, <b>tobože</b> = supposedly (with doubt), <b>kako se čini</b> = it seems. All show you have it from others.</p>
    <h3>According to</h3>
    <p><b>prema</b> + dative: <b>prema anketi, prema riječima ministra</b>. <b>po</b> + locative is more personal: <b>po meni, po mom mišljenju</b>.</p>
    <h3>I doubt that</h3>
    <p><b>sumnjam da</b> + present: <b>Sumnjam da je to istina.</b> <b>Ne vjerujem da</b> works the same way.</p>`, [
    L('The news', [
      ['naslov', 'headline / title', 'headline', 'title'],
      ['novinar', 'journalist (man)', 'journalist', 'reporter'],
      ['izvor', 'source / spring (of water)', 'source', 'spring'],
      ['izvijestiti', 'to report / to inform', 'to report', 'to inform'],
      ['uživo', 'live (broadcast)', 'live'],
      ['urednik', 'editor'],
    ], [
      ['Naslov je bio senzacionalan, a članak dosadan.', 'The headline was sensational, and the article boring.', 'The headline was sensational, but the article was boring.', 'The headline was sensational and the article was boring.'],
      ['Novinar nije htio otkriti svoj izvor.', 'The journalist did not want to reveal his source.', 'The journalist would not reveal his source.', 'The journalist refused to reveal his source.'],
      ['Utakmica se prenosi uživo.', 'The match is being broadcast live.', 'The match is shown live.', 'The game is broadcast live.'],
      ['Prema izvorima iz vlade, ministar će podnijeti ostavku.', 'According to government sources, the minister will resign.', 'According to sources in the government, the minister will resign.', 'According to government sources, the minister is going to resign.'],
      ['Mediji su izvijestili o prosvjedu.', 'The media reported on the protest.', 'The media have reported on the protest.'],
      ['Urednik je skratio moj tekst.', 'The editor shortened my text.', 'The editor cut my article.', 'The editor has shortened my text.'],
    ]),
    L('Social networks', [
      ['objava', 'post / announcement', 'post', 'announcement'],
      ['pratitelj', 'follower'],
      ['dijeliti', 'to share / to divide', 'to share', 'to divide'],
      ['komentar', 'comment'],
      ['lažan', 'false / fake', 'false', 'fake'],
      ['profil', 'profile / account', 'profile', 'account'],
    ], [
      ['Njegova objava je postala viralna.', 'His post went viral.', 'His post has gone viral.'],
      ['Ima više od sto tisuća pratitelja.', 'He has more than a hundred thousand followers.', 'She has over a hundred thousand followers.', 'He has over a hundred thousand followers.', 'She has more than a hundred thousand followers.'],
      ['Ne dijeli ništa prije nego što provjeriš.', 'Do not share anything before you check it.', 'Do not share anything before checking.', 'Do not share anything until you have checked it.'],
      ['Ne čitaj komentare, samo ćeš se iznervirati.', 'Do not read the comments, you will only get annoyed.', 'Do not read the comments, you will just get annoyed.'],
      ['To je lažna vijest.', 'That is fake news.', 'That is a fake news story.', 'That is false news.'],
      ['Obrisao sam profil.', 'I deleted my profile.', 'I have deleted my profile.', 'I deleted my account.', '~Obrisala sam profil.'],
    ]),
    L('Public opinion', [
      ['javnost', 'the public / publicity', 'the public', 'public', 'publicity'],
      ['anketa', 'survey / poll', 'survey', 'poll', 'questionnaire'],
      ['većina', 'majority / most', 'majority', 'most'],
      ['manjina', 'minority'],
      ['stav', 'attitude / stance / position', 'attitude', 'stance', 'position', 'view'],
      ['navodno', 'allegedly / supposedly', 'allegedly', 'supposedly', 'reportedly'],
    ], [
      ['Javnost ima pravo znati istinu.', 'The public has the right to know the truth.', 'The public have a right to know the truth.', 'The public has a right to know the truth.'],
      ['Prema anketi, većina građana podržava zakon.', 'According to the survey, most citizens support the law.', 'According to the poll, the majority of citizens support the law.', 'According to the survey, the majority of citizens support the law.'],
      ['Manjina je bila protiv.', 'A minority was against it.', 'A minority were against.', 'The minority was against it.'],
      ['Koji je vaš stav o tome?', 'What is your position on that?', 'What is your view on that?', 'What is your stance on this?', 'What is your attitude to that?'],
      ['Navodno je ministar znao sve.', 'Allegedly the minister knew everything.', 'Supposedly the minister knew everything.', 'The minister allegedly knew everything.'],
      ['Sumnjam da je to istina.', 'I doubt that it is true.', 'I doubt it is true.', 'I doubt that is true.'],
    ]),
  ], { title: 'Viralna objava', lines: [
    ['Ivo', 'Jesi li vidjela? Tvoja objava ima pedeset tisuća dijeljenja!', 'Have you seen? Your post has fifty thousand shares!'],
    ['Ena', 'Koja objava? Samo sam napisala da je naš tramvaj opet kasnio.', 'Which post? I only wrote that our tram was late again.'],
    ['Ivo', 'Upravo ta. Ljudi pišu da im se to događa svaki dan.', 'That one. People are writing that it happens to them every day.'],
    ['Ena', 'Nisam to očekivala.', 'I did not expect that.'],
    ['Ivo', 'Zvala te novinarka s televizije. Žele razgovor uživo.', 'A journalist from the television called you. They want a live interview.'],
    ['Ena', 'Uživo? Zbog jednog tramvaja?', 'Live? Because of one tram?'],
    ['Ivo', 'Zbog tisuću tramvaja koji kasne. Ti si sad glas javnosti.', 'Because of a thousand trams that are late. You are the voice of the public now.'],
    ['Ena', 'Onda ću im reći da trebamo bolji javni prijevoz.', 'Then I will tell them that we need better public transport.'],
  ], q: [["What was Ena's post about?", ['A late tram', 'A new law', 'A concert']], ['Who called her?', ['A TV journalist', 'The mayor', 'Her boss']], ['What will she say?', ['We need better public transport', 'Trams are always on time', 'Nothing at all']]] }),

  U('Science and health', 'Research, healthy habits and the health system', `
    <h3>The passive</h3>
    <p><b>biti</b> + passive participle: <b>Istraživanje je provedeno.</b> = The research was carried out. <b>Rezultati će biti objavljeni.</b> = The results will be published.</p>
    <h3>The se passive</h3>
    <p>In everyday speech <b>se</b> + verb is more common: <b>Ovdje se govori engleski.</b> <b>Pokazalo se da …</b> = It turned out that …</p>
    <h3>Nouns from verbs</h3>
    <p><b>-nje</b> and <b>-će</b> make nouns from verbs: <b>istraživati → istraživanje, liječiti → liječenje, otkriti → otkriće</b>.</p>`, [
    L('Research', [
      ['istraživanje', 'research / study', 'research', 'study', 'survey'],
      ['znanstvenik', 'scientist'],
      ['pokus', 'experiment'],
      ['rezultat', 'result / score', 'result', 'score'],
      ['dokazati', 'to prove'],
      ['otkriće', 'discovery'],
    ], [
      ['Istraživanje je provedeno na tisuću ispitanika.', 'The study was carried out on a thousand subjects.', 'The research was conducted on a thousand participants.', 'The study was conducted on a thousand people.'],
      ['Znanstvenici su dokazali da san utječe na pamćenje.', 'Scientists have proved that sleep affects memory.', 'Scientists have proven that sleep affects memory.', 'Scientists proved that sleep affects memory.'],
      ['Pokus nije uspio.', 'The experiment did not work.', 'The experiment failed.', 'The experiment was not successful.'],
      ['Rezultati će biti objavljeni sljedeći mjesec.', 'The results will be published next month.'],
      ['To je najvažnije otkriće ovog stoljeća.', 'It is the most important discovery of this century.', 'That is the most important discovery of this century.'],
      ['Pokazalo se da je hipoteza bila pogrešna.', 'It turned out that the hypothesis was wrong.', 'The hypothesis turned out to be wrong.'],
    ]),
    L('Healthy habits', [
      ['navika', 'habit'],
      ['prehrana', 'diet / nutrition', 'diet', 'nutrition', 'food'],
      ['tjelovježba', 'exercise (physical)', 'exercise', 'physical exercise', 'workout'],
      ['težina', 'weight'],
      ['smanjiti', 'to reduce / to cut down', 'to reduce', 'to cut down', 'to lower', 'to decrease'],
      ['ovisnost', 'addiction / dependence', 'addiction', 'dependence'],
    ], [
      ['Loše navike je teško promijeniti.', 'Bad habits are hard to change.', 'It is hard to change bad habits.'],
      ['Zdrava prehrana je temelj zdravlja.', 'A healthy diet is the foundation of health.', 'Healthy eating is the basis of good health.', 'A healthy diet is the basis of health.'],
      ['Pola sata tjelovježbe dnevno je dovoljno.', 'Half an hour of exercise a day is enough.', 'Half an hour of exercise daily is enough.'],
      ['Liječnik mi je rekao da smanjim sol.', 'The doctor told me to cut down on salt.', 'The doctor told me to reduce my salt.', 'The doctor told me to eat less salt.'],
      ['Pazim na težinu.', 'I watch my weight.', 'I am watching my weight.'],
      ['Ovisnost o mobitelu je ozbiljan problem.', 'Phone addiction is a serious problem.', 'Addiction to mobile phones is a serious problem.', 'Mobile phone addiction is a serious problem.'],
    ]),
    L('The health system', [
      ['zdravstvo', 'health care / health service', 'health care', 'healthcare', 'health service'],
      ['osiguranje', 'insurance'],
      ['lista čekanja', 'waiting list'],
      ['pregled', 'check-up / examination / overview', 'check-up', 'examination', 'overview'],
      ['specijalist', 'specialist'],
      ['operacija', 'operation / surgery', 'operation', 'surgery'],
    ], [
      ['Javno zdravstvo je preopterećeno.', 'Public health care is overburdened.', 'The public health service is overloaded.', 'Public healthcare is overstretched.'],
      ['Imate li zdravstveno osiguranje?', 'Do you have health insurance?', 'Have you got health insurance?'],
      ['Na pregled kod specijalista čekam tri mjeseca.', 'I have to wait three months to see a specialist.', 'I am waiting three months for a specialist appointment.', 'I have been waiting three months for an appointment with a specialist.'],
      ['Liste čekanja su predugačke.', 'The waiting lists are too long.', 'Waiting lists are too long.'],
      ['Operacija je prošla dobro.', 'The operation went well.', 'The surgery went well.'],
      ['Svake godine idem na sistematski pregled.', 'Every year I go for a full check-up.', 'I have a general check-up every year.', 'I go for a check-up every year.'],
    ]),
  ], { title: 'Čekaonica', lines: [
    ['Gospođa', 'Čekate li i vi doktora Matića?', 'Are you also waiting for Dr Matić?'],
    ['Mladić', 'Da. Imam termin u deset, a sad je jedanaest.', 'Yes. I have an appointment at ten, and now it is eleven.'],
    ['Gospođa', 'Ja sam imala termin u devet. Doktor je na hitnoj, kažu.', 'I had an appointment at nine. The doctor is in the emergency department, they say.'],
    ['Mladić', 'Tri mjeseca sam čekao ovaj pregled.', 'I waited three months for this check-up.'],
    ['Gospođa', 'Ja četiri. Uzmite bombon, bit će to dug dan.', 'I waited four. Have a sweet, it is going to be a long day.'],
    ['Mladić', 'Hvala. Kako vi ostajete tako mirni?', 'Thank you. How do you stay so calm?'],
    ['Gospođa', 'Iskustvo, sine. Uvijek nosim knjigu i sendvič.', 'Experience, son. I always bring a book and a sandwich.'],
    ['Mladić', 'Sljedeći put ću i ja.', 'Next time I will too.'],
  ], q: [["When was the young man's appointment?", ['At ten', 'At nine', 'At eleven']], ['Where is the doctor?', ['In the emergency department', 'At home', 'On holiday']], ['What does the lady always bring?', ['A book and a sandwich', 'A flask of coffee', 'Her grandson']]] }),

  U('Climate and energy', 'Climate change, energy and solutions', `
    <h3>More and more</h3>
    <p><b>sve više</b> = more and more, <b>sve manje</b> = less and less, <b>sve češći</b> = more and more frequent: <b>Suše su sve češće.</b></p>
    <h3>The sooner, the better</h3>
    <p><b>što</b> + comparative, <b>to</b> + comparative: <b>Što prije, to bolje.</b> <b>Što više štedimo, to manje plaćamo.</b></p>
    <h3>Unless something changes</h3>
    <p><b>Ako se ništa ne promijeni, …</b> = If nothing changes … Croatian uses a double negative: <b>ništa ne</b>, <b>nitko ne</b>, <b>nikad ne</b>.</p>`, [
    L('The climate', [
      ['klimatske promjene', 'climate change'],
      ['zatopljenje', 'warming'],
      ['suša', 'drought'],
      ['poplava', 'flood'],
      ['toplinski val', 'heatwave', 'heat wave'],
      ['razina mora', 'sea level'],
    ], [
      ['Klimatske promjene su najveći izazov našeg doba.', 'Climate change is the greatest challenge of our time.', 'Climate change is the biggest challenge of our age.'],
      ['Globalno zatopljenje topi ledenjake.', 'Global warming is melting the glaciers.', 'Global warming melts glaciers.'],
      ['Ove godine je suša uništila usjeve.', 'This year the drought destroyed the crops.', 'This year drought has destroyed the crops.'],
      ['Poplava je odnijela most.', 'The flood swept away the bridge.', 'The flood carried away the bridge.', 'The flood washed away the bridge.'],
      ['Ljeti su toplinski valovi sve češći.', 'In summer heatwaves are more and more frequent.', 'Heatwaves are becoming more and more common in summer.', 'Heatwaves are increasingly frequent in summer.'],
      ['Razina mora polako raste.', 'The sea level is slowly rising.', 'Sea levels are slowly rising.'],
    ]),
    L('Energy', [
      ['energija', 'energy'],
      ['obnovljiv', 'renewable'],
      ['elektrana', 'power station / power plant', 'power station', 'power plant'],
      ['potrošnja', 'consumption'],
      ['ugljen', 'coal'],
      ['nafta', 'crude oil / petroleum', 'crude oil', 'petroleum', 'oil'],
    ], [
      ['Hrvatska sve više ulaže u obnovljive izvore energije.', 'Croatia is investing more and more in renewable energy sources.', 'Croatia is increasingly investing in renewable sources of energy.', 'Croatia is investing more and more in renewable energy.'],
      ['Elektrana na ugljen bit će zatvorena.', 'The coal power station will be closed.', 'The coal-fired power plant will be shut down.', 'The coal power plant will be closed.'],
      ['Moramo smanjiti potrošnju energije.', 'We have to reduce energy consumption.', 'We must cut energy consumption.', 'We need to reduce our energy consumption.'],
      ['Cijena nafte je ponovno porasla.', 'The price of oil has risen again.', 'The oil price has gone up again.'],
      ['Na krovu imamo solarne panele.', 'We have solar panels on the roof.'],
      ['Vjetroelektrane mijenjaju krajolik.', 'Wind farms change the landscape.', 'Wind farms are changing the landscape.'],
    ]),
    L('Solutions', [
      ['rješenje', 'solution'],
      ['smanjenje', 'reduction / cut', 'reduction', 'cut', 'decrease'],
      ['ulagati', 'to invest'],
      ['održiv', 'sustainable'],
      ['javni prijevoz', 'public transport', 'public transportation'],
      ['potaknuti', 'to encourage / to prompt', 'to encourage', 'to prompt', 'to stimulate'],
    ], [
      ['Ne postoji jednostavno rješenje.', 'There is no simple solution.', 'There is no easy solution.'],
      ['Država mora potaknuti ljude da koriste javni prijevoz.', 'The state must encourage people to use public transport.', 'The government must encourage people to use public transport.', 'The state has to encourage people to use public transport.'],
      ['Isplati se ulagati u održivi turizam.', 'It pays to invest in sustainable tourism.', 'Investing in sustainable tourism pays off.', 'It is worth investing in sustainable tourism.'],
      ['Cilj je smanjenje emisija za pola.', 'The goal is to cut emissions by half.', 'The aim is to reduce emissions by half.', 'The goal is to halve emissions.'],
      ['Što prije počnemo, to bolje.', 'The sooner we start, the better.'],
      ['Bicikl je najodrživiji način prijevoza u gradu.', 'The bike is the most sustainable way to get around the city.', 'Cycling is the most sustainable way of getting around town.', 'The bicycle is the most sustainable means of transport in the city.'],
    ]),
  ], { title: 'Solarni paneli', lines: [
    ['Tata', 'Mislim da bismo trebali staviti solarne panele na krov.', 'I think we should put solar panels on the roof.'],
    ['Mama', 'Znaš li koliko to košta?', 'Do you know how much that costs?'],
    ['Tata', 'Znam, ali država vraća pola iznosa.', 'I do, but the state pays back half the amount.'],
    ['Kći', 'I struja bi nam bila skoro besplatna!', 'And our electricity would be almost free!'],
    ['Mama', 'Skoro. Ali tek za deset godina, kad se investicija isplati.', 'Almost. But only in ten years, when the investment pays for itself.'],
    ['Tata', 'Deset godina brzo prođe. A pomažemo i okolišu.', 'Ten years pass quickly. And we are helping the environment too.'],
    ['Kći', 'U školi smo učili da je sunce najčišći izvor energije.', 'At school we learnt that the sun is the cleanest source of energy.'],
    ['Mama', 'Dobro, uvjerili ste me. Ali vi zovete majstore!', 'All right, you have convinced me. But you are calling the workmen!'],
  ], q: [['How much does the state pay back?', ['Half the amount', 'All of it', 'Nothing']], ['When would the investment pay for itself?', ['In ten years', 'In one year', 'Never']], ['Who will call the workmen?', ['Dad and the daughter', 'Mum', 'The neighbour']]] }),

  U('Society', 'Inequality, migration and generations', `
    <h3>Collective nouns for people</h3>
    <p>Adjectives can stand for groups: <b>bogati</b> (the rich), <b>siromašni</b> (the poor), <b>mladi</b> (young people), <b>stariji</b> (older people). <b>Jaz između bogatih i siromašnih.</b></p>
    <h3>Men and mixed groups</h3>
    <p>Counting men uses special forms: <b>dvojica, trojica</b> (two men, three men); mixed groups: <b>dvoje, troje</b>. <b>Troje djece</b> = three children.</p>
    <h3>Every fifth</h3>
    <p><b>svaki peti</b> = one in five: <b>Svako peto dijete živi u siromaštvu.</b></p>`, [
    L('Inequality', [
      ['nejednakost', 'inequality'],
      ['siromaštvo', 'poverty'],
      ['jaz', 'gap / gulf', 'gap', 'gulf'],
      ['bogataš', 'rich man / wealthy person', 'rich man', 'wealthy person', 'rich person'],
      ['socijalni', 'social / welfare', 'social', 'welfare'],
      ['pravednost', 'fairness / justice', 'fairness', 'justice'],
    ], [
      ['Nejednakost među regijama raste.', 'Inequality between regions is growing.', 'Inequality among regions is increasing.', 'Inequality between the regions is growing.'],
      ['Svako peto dijete živi u siromaštvu.', 'Every fifth child lives in poverty.', 'One in five children lives in poverty.', 'One child in five lives in poverty.'],
      ['Jaz između bogatih i siromašnih je sve veći.', 'The gap between the rich and the poor is getting bigger.', 'The gap between rich and poor is widening.', 'The gap between the rich and the poor keeps growing.'],
      ['Bogataši plaćaju premalo poreza.', 'The rich pay too little tax.', 'Rich people pay too little tax.', 'Wealthy people pay too little tax.'],
      ['Socijalna pomoć nije dovoljna za život.', 'Social welfare is not enough to live on.', 'Welfare benefits are not enough to live on.', 'Social assistance is not enough to live on.'],
      ['Pravednost bi trebala biti temelj svakog društva.', 'Fairness should be the foundation of every society.', 'Justice should be the basis of every society.', 'Fairness should be the basis of every society.'],
    ]),
    L('Migration', [
      ['iseljavanje', 'emigration'],
      ['useljenik', 'immigrant'],
      ['izbjeglica', 'refugee'],
      ['radna dozvola', 'work permit'],
      ['integracija', 'integration'],
      ['domovina', 'homeland / home country', 'homeland', 'home country', 'motherland'],
    ], [
      ['Iseljavanje mladih je veliki problem za Hrvatsku.', 'The emigration of young people is a big problem for Croatia.', 'Young people emigrating is a big problem for Croatia.'],
      ['Sve više useljenika dolazi iz Azije.', 'More and more immigrants come from Asia.', 'More and more immigrants are coming from Asia.'],
      ['Izbjeglice su pobjegle od rata.', 'The refugees fled from the war.', 'The refugees fled the war.', 'The refugees escaped from the war.'],
      ['Čeka radnu dozvolu već pola godine.', 'He has been waiting for a work permit for half a year.', 'She has been waiting for a work permit for six months.', 'He has been waiting for a work permit for six months.', 'She has been waiting for a work permit for half a year.'],
      ['Jezik je ključ integracije.', 'Language is the key to integration.'],
      ['Nikad nije zaboravio domovinu.', 'He never forgot his homeland.', 'He has never forgotten his homeland.'],
    ]),
    L('Generations', [
      ['generacija', 'generation'],
      ['umirovljenik', 'pensioner / retiree', 'pensioner', 'retiree'],
      ['mladi', 'young people / the young', 'young people', 'the young', 'youth'],
      ['tinejdžer', 'teenager'],
      ['odgoj', 'upbringing / manners', 'upbringing', 'manners'],
      ['poštovanje', 'respect'],
    ], [
      ['Moja generacija je odrasla bez interneta.', 'My generation grew up without the internet.'],
      ['Umirovljenici često ne mogu živjeti od mirovine.', 'Pensioners often cannot live on their pension.', 'Retirees often cannot live on their pensions.', 'Pensioners often cannot live on their pensions.'],
      ['Mladi danas kasnije osnivaju obitelj.', 'Young people today start a family later.', 'Today young people start families later.', 'Young people nowadays start families later.'],
      ['Kao tinejdžer stalno sam se svađao s roditeljima.', 'As a teenager I argued with my parents all the time.', 'When I was a teenager I constantly argued with my parents.', '~Kao tinejdžerica stalno sam se svađala s roditeljima.'],
      ['Dobar odgoj počinje kod kuće.', 'Good upbringing starts at home.', 'A good upbringing begins at home.', 'Good manners start at home.'],
      ['Stariji zaslužuju poštovanje.', 'Older people deserve respect.', 'The elderly deserve respect.', 'Elderly people deserve respect.'],
    ]),
  ], { title: 'Tri generacije za stolom', lines: [
    ['Djed', 'U moje vrijeme nitko nije gledao u mobitel za ručkom.', 'In my day nobody looked at their phone at lunch.'],
    ['Unuk', 'U tvoje vrijeme nije bilo mobitela, djede.', 'There were no mobile phones in your day, Grandpa.'],
    ['Mama', 'Dosta, obojica. Ivane, spremi mobitel.', 'Enough, both of you. Ivan, put your phone away.'],
    ['Unuk', 'Samo odgovaram prijatelju. Odlazi u Irsku raditi.', 'I am just answering a friend. He is going to Ireland to work.'],
    ['Djed', 'I moj je brat otišao, šezdesetih, u Njemačku.', 'My brother left too, in the sixties, for Germany.'],
    ['Mama', 'Neke se stvari ne mijenjaju.', 'Some things do not change.'],
    ['Unuk', 'Je li se vratio?', 'Did he come back?'],
    ['Djed', 'Nikad. Ali svake godine je slao razglednicu za Božić.', 'Never. But every year he sent a postcard at Christmas.'],
  ], q: [["Where is the grandson's friend going?", ['To Ireland', 'To Germany', 'To Zagreb']], ["When did Grandpa's brother leave?", ['In the sixties', 'Last year', 'In the nineties']], ['What did the brother send every year?', ['A Christmas postcard', 'Money', 'A parcel']]] }),

  U('Rights and justice', 'Rights, the courts and crime', `
    <h3>The right to</h3>
    <p><b>pravo na</b> + accusative: <b>pravo na obrazovanje, pravo na rad</b>. <b>imati pravo</b> also means “to be right”: <b>Imaš pravo.</b></p>
    <h3>Sentenced to</h3>
    <p><b>osuđen na</b> + accusative: <b>osuđen na pet godina zatvora</b>. <b>oslobođen</b> = acquitted. <b>optužen za</b> + accusative = accused of.</p>
    <h3>Crime words</h3>
    <p><b>zločin</b> is a serious crime (<b>ratni zločin</b>), <b>kriminal</b> is crime in general, <b>kazneno djelo</b> is the legal term for an offence.</p>`, [
    L('Rights', [
      ['pravo', 'right / law (subject)', 'right', 'law'],
      ['sloboda', 'freedom / liberty', 'freedom', 'liberty'],
      ['jednakost', 'equality'],
      ['diskriminacija', 'discrimination'],
      ['dostojanstvo', 'dignity'],
      ['zaštititi', 'to protect'],
    ], [
      ['Svatko ima pravo na obrazovanje.', 'Everyone has the right to education.', 'Everybody has the right to education.', 'Everyone has a right to education.'],
      ['Sloboda govora nije apsolutna.', 'Freedom of speech is not absolute.'],
      ['Borimo se za jednakost žena i muškaraca.', 'We are fighting for equality between women and men.', 'We fight for equality of women and men.', 'We are fighting for the equality of women and men.'],
      ['Diskriminacija na poslu zabranjena je zakonom.', 'Discrimination at work is forbidden by law.', 'Discrimination at work is prohibited by law.', 'Workplace discrimination is banned by law.'],
      ['Svaki čovjek zaslužuje dostojanstvo.', 'Every person deserves dignity.', 'Every human being deserves dignity.'],
      ['Zakon mora zaštititi slabije.', 'The law must protect the weaker.', 'The law has to protect the vulnerable.', 'The law must protect the weak.'],
    ]),
    L('The courts', [
      ['sud', 'court'],
      ['sudac', 'judge'],
      ['odvjetnik', 'lawyer / attorney', 'lawyer', 'attorney', 'solicitor'],
      ['presuda', 'verdict / judgment / sentence', 'verdict', 'judgment', 'judgement', 'ruling'],
      ['svjedok', 'witness'],
      ['tužiti', 'to sue / to tell on', 'to sue', 'to tell on', 'to accuse'],
    ], [
      ['Slučaj je završio na sudu.', 'The case ended up in court.', 'The case ended in court.'],
      ['Sudac je odgodio raspravu.', 'The judge postponed the hearing.', 'The judge has postponed the hearing.', 'The judge adjourned the hearing.'],
      ['Trebat će vam dobar odvjetnik.', 'You will need a good lawyer.', 'You are going to need a good lawyer.'],
      ['Presuda će biti izrečena u petak.', 'The verdict will be delivered on Friday.', 'The verdict will be announced on Friday.', 'The judgment will be delivered on Friday.'],
      ['Svjedok je promijenio iskaz.', 'The witness changed his statement.', 'The witness has changed her statement.', 'The witness changed their statement.', 'The witness changed her statement.'],
      ['Susjed nas je tužio zbog buke.', 'Our neighbour sued us because of the noise.', 'The neighbour sued us over the noise.', 'The neighbour has sued us over the noise.'],
    ]),
    L('Crime', [
      ['zločin', 'crime (serious) / atrocity', 'crime', 'atrocity'],
      ['kriminal', 'crime (in general)', 'crime', 'criminality'],
      ['lopov', 'thief'],
      ['ukrasti', 'to steal'],
      ['uhititi', 'to arrest'],
      ['zatvor', 'prison / jail', 'prison', 'jail', 'gaol'],
    ], [
      ['Lopov je ukrao torbu staroj gospođi.', "The thief stole an old lady's bag.", "The thief stole the old lady's bag.", 'The thief stole a bag from an old lady.'],
      ['Policija je uhitila trojicu osumnjičenih.', 'The police arrested three suspects.', 'The police have arrested three suspects.'],
      ['Osuđen je na pet godina zatvora.', 'He was sentenced to five years in prison.', 'He got five years in prison.', 'He was sentenced to five years in jail.'],
      ['Kriminal u gradu je pao.', 'Crime in the city has fallen.', 'Crime in the city has dropped.', 'Crime in town has gone down.'],
      ['Ratni zločini ne zastarijevaju.', 'War crimes do not expire.', 'There is no statute of limitations on war crimes.', 'War crimes never become time-barred.'],
      ['Ukrali su mi bicikl ispred zgrade.', 'My bike was stolen in front of the building.', 'They stole my bike in front of the building.', 'Someone stole my bike outside the building.', 'My bicycle was stolen outside the building.'],
    ]),
  ], { title: 'Svjedokinja', lines: [
    ['Odvjetnik', 'Gospođo Novak, gdje ste bili te večeri?', 'Mrs Novak, where were you that evening?'],
    ['Svjedokinja', 'Kod kuće, na balkonu. Zalijevala sam cvijeće.', 'At home, on the balcony. I was watering the flowers.'],
    ['Odvjetnik', 'I što ste vidjeli?', 'And what did you see?'],
    ['Svjedokinja', 'Muškarca u crnoj jakni kako razbija prozor auta.', 'A man in a black jacket breaking a car window.'],
    ['Odvjetnik', 'Je li to bio optuženi?', 'Was it the defendant?'],
    ['Svjedokinja', 'Ne mogu biti sigurna. Bilo je mračno.', 'I cannot be sure. It was dark.'],
    ['Odvjetnik', 'Ali u policiji ste rekli da ste ga prepoznali.', 'But at the police station you said you recognised him.'],
    ['Svjedokinja', 'Rekla sam da je bio visok. Pola grada je visoko!', 'I said he was tall. Half the town is tall!'],
  ], q: [['What was the witness doing?', ['Watering flowers', 'Reading', 'Sleeping']], ['What was the man wearing?', ['A black jacket', 'A red coat', 'A hat']], ['Why is she unsure?', ['It was dark', 'She was not there', 'She cannot hear well']]] }),

  U('The economy', 'Business, economic news and starting a company', `
    <h3>The economy</h3>
    <p><b>gospodarstvo</b> is the standard Croatian word for “the economy”; <b>ekonomija</b> is also heard and means economics too. <b>gospodarski rast</b> = economic growth.</p>
    <h3>Doing business</h3>
    <p><b>poslovati</b> = to do business, to operate: <b>Tvrtka posluje s gubitkom.</b> <b>ostvariti dobit</b> = to make a profit.</p>
    <h3>Percent</h3>
    <p><b>posto</b> never changes: <b>jedan posto, tri posto, dvadeset posto</b>. “By” is <b>za</b>: <b>Cijene su porasle za pet posto.</b></p>`, [
    L('Business', [
      ['poduzeće', 'enterprise / company', 'enterprise', 'company', 'business'],
      ['dobit', 'profit'],
      ['gubitak', 'loss'],
      ['ulaganje', 'investment'],
      ['tržište', 'market (economy)', 'market'],
      ['konkurencija', 'competition / competitors', 'competition', 'competitors'],
    ], [
      ['Poduzeće je prošle godine ostvarilo rekordnu dobit.', 'Last year the company made a record profit.', 'The company made a record profit last year.'],
      ['Tvrtka posluje s gubitkom.', 'The company is operating at a loss.', 'The firm is running at a loss.'],
      ['Strana ulaganja su ključna za razvoj.', 'Foreign investment is crucial for development.', 'Foreign investments are key to development.'],
      ['Na tržištu je sve veća konkurencija.', 'There is more and more competition on the market.', 'Competition on the market is growing.'],
      ['Izašli smo na njemačko tržište.', 'We have entered the German market.', 'We entered the German market.'],
      ['Konkurencija je spustila cijene.', 'The competitors have lowered their prices.', 'The competition lowered prices.', 'The competition has lowered its prices.'],
    ]),
    L('Economic news', [
      ['inflacija', 'inflation'],
      ['kriza', 'crisis'],
      ['rast', 'growth / rise', 'growth', 'rise'],
      ['recesija', 'recession'],
      ['dionica', 'share / stock', 'share', 'stock'],
      ['burza', 'stock exchange / stock market', 'stock exchange', 'stock market'],
    ], [
      ['Inflacija je pojela naše plaće.', 'Inflation has eaten up our wages.', 'Inflation has eaten into our salaries.', 'Inflation ate up our wages.'],
      ['Gospodarstvo se oporavlja od krize.', 'The economy is recovering from the crisis.'],
      ['Predviđa se rast od tri posto.', 'Growth of three percent is forecast.', 'Three percent growth is predicted.', 'A growth of three percent is expected.'],
      ['Stručnjaci upozoravaju na recesiju.', 'Experts are warning of a recession.', 'Experts warn of a recession.'],
      ['Cijene dionica naglo su pale.', 'Share prices fell sharply.', 'Stock prices dropped suddenly.', 'Share prices have fallen sharply.'],
      ['Zagrebačka burza danas je zatvorena.', 'The Zagreb Stock Exchange is closed today.'],
    ]),
    L('Starting a business', [
      ['poduzetnik', 'entrepreneur'],
      ['pokrenuti', 'to start / to launch', 'to start', 'to launch', 'to set in motion'],
      ['poslovni plan', 'business plan'],
      ['ulagač', 'investor'],
      ['uspjeh', 'success'],
      ['propasti', 'to fail / to go bust', 'to fail', 'to go bust', 'to collapse'],
    ], [
      ['Pokrenula je vlastitu tvrtku s dvadeset pet godina.', 'She started her own company at twenty-five.', 'She launched her own company at the age of twenty-five.', 'She started her own business at twenty-five.'],
      ['Bez dobrog poslovnog plana nema ni ulagača.', 'Without a good business plan there are no investors either.', 'Without a good business plan, you will not get investors.'],
      ['Mladi poduzetnici dobivaju poticaje od države.', 'Young entrepreneurs get incentives from the state.', 'Young entrepreneurs receive subsidies from the state.'],
      ['Uspjeh ne dolazi preko noći.', 'Success does not come overnight.'],
      ['Polovica novih tvrtki propadne u prvih pet godina.', 'Half of new companies fail in the first five years.', 'Half of all new businesses fail within five years.', 'Half of new companies go bust in the first five years.'],
      ['Ulagač je povukao novac.', 'The investor pulled out the money.', 'The investor withdrew the money.', 'The investor has withdrawn his money.'],
    ]),
  ], { title: 'Mala pekarnica', lines: [
    ['Novinar', 'Kako je počela vaša priča?', 'How did your story begin?'],
    ['Vlasnica', 'Ostala sam bez posla u krizi i počela peći kruh kod kuće.', 'I lost my job in the crisis and started baking bread at home.'],
    ['Novinar', 'A danas imate tri pekarnice.', 'And today you have three bakeries.'],
    ['Vlasnica', 'I dvadeset zaposlenih. Ali prve dvije godine nisam imala dobit.', 'And twenty employees. But for the first two years I made no profit.'],
    ['Novinar', 'Kako ste preživjeli?', 'How did you survive?'],
    ['Vlasnica', 'Uz pomoć obitelji i jednog hrabrog ulagača.', 'With help from my family and one brave investor.'],
    ['Novinar', 'Što biste savjetovali mladim poduzetnicima?', 'What would you advise young entrepreneurs?'],
    ['Vlasnica', 'Da ne odustanu nakon prvog neuspjeha. Ni nakon drugog.', 'Not to give up after the first failure. Or after the second.'],
  ], q: [['Why did she start baking?', ['She lost her job', 'She inherited a bakery', 'She studied baking']], ['How many bakeries does she have?', ['Three', 'One', 'Twenty']], ['What is her advice?', ['Do not give up after a failure', 'Never borrow money', 'Start big']]] }),

  U('Arts and criticism', 'Reviews, taste and interpretation', `
    <h3>Giving a view</h3>
    <p><b>po meni</b> = in my view, <b>meni se čini</b> = it seems to me, <b>smatram da</b> = I consider that. A softer “I find”: <b>Meni je to kičasto.</b></p>
    <h3>Over- and under-</h3>
    <p><b>pre-</b> (too much) and <b>pod-</b> (too little) make adjectives: <b>precijenjen</b> (overrated), <b>podcijenjen</b> (underrated).</p>
    <h3>Saying what it means</h3>
    <p><b>predstavljati</b> = to represent, <b>simbolizirati</b> = to symbolise, <b>tumačiti</b> = to interpret: <b>More predstavlja slobodu.</b></p>`, [
    L('Reviews', [
      ['kritika', 'criticism / review', 'criticism', 'review', 'critique'],
      ['kritičar', 'critic'],
      ['recenzija', 'review (written)', 'review'],
      ['ocijeniti', 'to rate / to assess / to mark', 'to rate', 'to assess', 'to mark', 'to grade'],
      ['precijenjen', 'overrated'],
      ['remek-djelo', 'masterpiece'],
    ], [
      ['Kritika je bila nemilosrdna.', 'The review was merciless.', 'The criticism was merciless.', 'The review was ruthless.'],
      ['Kritičari su hvalili glumu, ali ne i scenarij.', 'The critics praised the acting, but not the script.', 'Critics praised the acting but not the screenplay.'],
      ['Pročitao sam nekoliko recenzija prije nego što sam kupio knjigu.', 'I read several reviews before I bought the book.', 'I read a few reviews before buying the book.', '~Pročitala sam nekoliko recenzija prije nego što sam kupila knjigu.'],
      ['Ocijenio bih film s četiri zvjezdice.', 'I would give the film four stars.', 'I would rate the film four stars.', 'I would give the movie four stars.'],
      ['Po meni, taj roman je precijenjen.', 'In my view, that novel is overrated.', 'In my opinion, that novel is overrated.', 'For me, that novel is overrated.'],
      ['Ovo je pravo remek-djelo.', 'This is a real masterpiece.', 'This is a true masterpiece.'],
    ]),
    L('Taste and style', [
      ['ukus', 'taste'],
      ['stil', 'style'],
      ['moda', 'fashion'],
      ['privlačan', 'attractive / appealing', 'attractive', 'appealing'],
      ['kičast', 'kitschy / tacky', 'kitschy', 'tacky', 'kitsch'],
      ['elegantan', 'elegant', 'stylish'],
    ], [
      ['O ukusima se ne raspravlja.', 'There is no accounting for taste.', 'Tastes differ.', 'There is no arguing about taste.'],
      ['Ima poseban stil odijevanja.', 'He has a special style of dressing.', 'She has a particular way of dressing.', 'She has a special style of dressing.', 'He has a particular way of dressing.'],
      ['Moda se stalno vraća.', 'Fashion keeps coming back.', 'Fashion always comes back.', 'Fashion is always coming back.'],
      ['Ta kuća mi je kičasta.', 'I find that house kitschy.', 'That house is tacky to me.', 'I think that house is tacky.'],
      ['Izgledala je elegantno u toj haljini.', 'She looked elegant in that dress.'],
      ['Ideja je privlačna, ali skupa.', 'The idea is attractive, but expensive.', 'The idea is appealing but costly.', 'The idea is appealing but expensive.'],
    ]),
    L('Interpretation', [
      ['značenje', 'meaning'],
      ['simbol', 'symbol'],
      ['tumačiti', 'to interpret'],
      ['dojam', 'impression'],
      ['dvosmislen', 'ambiguous'],
      ['autor', 'author'],
    ], [
      ['Koje je značenje ove slike?', 'What is the meaning of this painting?', 'What does this painting mean?'],
      ['More je u romanu simbol slobode.', 'In the novel, the sea is a symbol of freedom.', 'The sea in the novel is a symbol of freedom.'],
      ['Svatko pjesmu tumači na svoj način.', 'Everyone interprets the poem in their own way.', 'Everybody interprets the poem in their own way.', 'Everyone interprets the song in their own way.'],
      ['Kraj filma je namjerno dvosmislen.', 'The ending of the film is deliberately ambiguous.', 'The end of the film is intentionally ambiguous.', 'The ending of the movie is deliberately ambiguous.'],
      ['Ostavio je snažan dojam na mene.', 'It made a strong impression on me.', 'He made a strong impression on me.', 'It left a strong impression on me.'],
      ['Autor ne želi objašnjavati svoja djela.', 'The author does not want to explain his works.', 'The author does not want to explain her works.', 'The author refuses to explain his works.'],
    ]),
  ], { title: 'Suvremena umjetnost', lines: [
    ['Petar', 'Što misliš, što ova slika predstavlja?', 'What do you think this painting represents?'],
    ['Lara', 'Meni izgleda kao more u oluji.', 'To me it looks like the sea in a storm.'],
    ['Petar', 'Meni kao tanjur špageta.', 'To me it looks like a plate of spaghetti.'],
    ['Lara', 'Ti nemaš osjećaja za umjetnost.', 'You have no feeling for art.'],
    ['Petar', 'Možda. Ali piše da košta deset tisuća eura.', 'Maybe. But it says it costs ten thousand euros.'],
    ['Lara', 'Prava umjetnost nema cijenu.', 'Real art is priceless.'],
    ['Petar', 'Ova ima. Deset tisuća. Piše ovdje.', 'This one has a price. Ten thousand. It says so here.'],
    ['Lara', 'Idemo dalje prije nego što kažeš nešto još gore.', 'Let us move on before you say something even worse.'],
  ], q: [['What does Lara see in the painting?', ['The sea in a storm', 'A plate of spaghetti', 'A forest']], ['How much does the painting cost?', ['Ten thousand euros', 'A thousand euros', 'It is not for sale']], ['What does Petar see?', ['Spaghetti', 'A storm', 'A face']]] }),

  U('History and identity', 'The past, traditions and who we are', `
    <h3>Centuries and years</h3>
    <p>Ordinals in the locative: <b>u devetnaestom stoljeću</b> (in the 19th century). Years are read as ordinals: <b>tisuću devetsto devedeset prve</b> = in 1991, written <b>1991.</b> with a full stop.</p>
    <h3>Feast days</h3>
    <p><b>za</b> + accusative: <b>za Božić, za Uskrs, za blagdane</b>. Greetings: <b>Sretan Božić!</b> <b>Sretan Uskrs!</b></p>
    <h3>Belonging</h3>
    <p><b>pripadati</b> + dative: <b>Pripadam ovom gradu.</b> <b>Koje ste nacionalnosti?</b> = What nationality are you?</p>`, [
    L('History', [
      ['povijest', 'history'],
      ['rat', 'war'],
      ['stoljeće', 'century'],
      ['carstvo', 'empire'],
      ['neovisnost', 'independence'],
      ['razdoblje', 'period / era', 'period', 'era'],
    ], [
      ['Volim čitati o povijesti Dubrovnika.', 'I love reading about the history of Dubrovnik.', 'I like reading about the history of Dubrovnik.'],
      ['Rat je trajao četiri godine.', 'The war lasted four years.'],
      ['Grad je osnovan u četvrtom stoljeću.', 'The town was founded in the fourth century.', 'The city was founded in the fourth century.'],
      ['Hrvatska je stoljećima bila dio velikih carstava.', 'For centuries Croatia was part of large empires.', 'Croatia was part of great empires for centuries.'],
      ['Borba za neovisnost bila je duga.', 'The struggle for independence was long.', 'The fight for independence was long.'],
      ['To je bilo teško razdoblje za cijelu zemlju.', 'That was a difficult period for the whole country.', 'It was a hard period for the whole country.'],
    ]),
    L('Traditions', [
      ['običaj', 'custom'],
      ['tradicija', 'tradition'],
      ['blagdan', 'holiday (religious) / feast day', 'holiday', 'feast day', 'feast'],
      ['Božić', 'Christmas'],
      ['Uskrs', 'Easter'],
      ['narodna nošnja', 'folk costume', 'national costume'],
    ], [
      ['Kod nas je običaj da se na Badnjak jede bakalar.', 'Here it is the custom to eat salt cod on Christmas Eve.', 'Our custom is to eat salt cod on Christmas Eve.', 'In our family it is the custom to eat cod on Christmas Eve.'],
      ['Ta tradicija je stara nekoliko stoljeća.', 'That tradition is several centuries old.'],
      ['Za blagdane cijela obitelj dolazi kući.', 'For the holidays the whole family comes home.', 'The whole family comes home for the holidays.'],
      ['Za Uskrs bojamo jaja.', 'At Easter we paint eggs.', 'We dye eggs for Easter.', 'We paint eggs at Easter.'],
      ['Na festivalu su svi bili u narodnim nošnjama.', 'At the festival everyone was in folk costume.', 'Everyone at the festival wore folk costumes.', 'At the festival everyone wore folk costumes.'],
      ['Sretan Božić i nova godina!', 'Merry Christmas and a Happy New Year!', 'Merry Christmas and Happy New Year!'],
    ]),
    L('Identity', [
      ['identitet', 'identity'],
      ['pripadati', 'to belong'],
      ['korijeni', 'roots'],
      ['nacionalnost', 'nationality'],
      ['dvojezičan', 'bilingual'],
      ['materinski jezik', 'mother tongue / native language', 'mother tongue', 'native language', 'first language'],
    ], [
      ['Jezik je važan dio identiteta.', 'Language is an important part of identity.'],
      ['Osjećam da pripadam i ovdje i tamo.', 'I feel that I belong both here and there.', 'I feel I belong both here and there.'],
      ['Moji korijeni su iz Like.', 'My roots are in Lika.', 'My roots are from Lika.', 'My family comes from Lika.'],
      ['Koje ste nacionalnosti?', 'What nationality are you?', 'What is your nationality?'],
      ['Moja djeca su dvojezična.', 'My children are bilingual.', 'My kids are bilingual.'],
      ['Materinski jezik mi je engleski, ali sanjam na hrvatskom.', 'My mother tongue is English, but I dream in Croatian.', 'My native language is English, but I dream in Croatian.'],
    ]),
  ], { title: 'Pismo iz Argentine', lines: [
    ['Unuka', 'Bako, stiglo je pismo iz Argentine!', 'Grandma, a letter has come from Argentina!'],
    ['Baka', 'To je sigurno od tete Mare. Pročitaj mi ga.', 'That must be from Aunt Mara. Read it to me.'],
    ['Unuka', '„Draga sestro, ovdje je ljeto, a ja mislim na naš Božić na otoku.”', 'Dear sister, it is summer here, and I am thinking of our Christmas on the island.'],
    ['Baka', 'Otišla je prije šezdeset godina, a još piše kao da je jučer otišla.', 'She left sixty years ago, and she still writes as if she had left yesterday.'],
    ['Unuka', '„Moji unuci ne govore hrvatski, ali znaju pjevati naše pjesme.”', 'My grandchildren do not speak Croatian, but they can sing our songs.'],
    ['Baka', 'Vidiš? Jezik se može izgubiti, ali pjesme ostaju.', 'You see? A language can be lost, but the songs remain.'],
    ['Unuka', 'Hoćemo li joj odgovoriti?', 'Shall we write back to her?'],
    ['Baka', 'Hoćemo. Ti piši, a ja ću diktirati.', 'We shall. You write, and I will dictate.'],
  ], q: [['Where does Aunt Mara live?', ['In Argentina', 'On the island', 'In Zagreb']], ['How long ago did she leave?', ['Sixty years ago', 'Six years ago', 'Last year']], ['What can her grandchildren do?', ['Sing Croatian songs', 'Speak Croatian', 'Write in Croatian']]] }),

  U('Debate', 'Making an argument, disagreeing and finding a compromise', `
    <h3>Softening disagreement</h3>
    <p><b>Donekle se slažem, ali …</b> (I partly agree, but …), <b>Poštujem vaše mišljenje, ali …</b>, <b>S vašeg stajališta …</b> Strong: <b>Naprotiv!</b> = On the contrary!</p>
    <h3>Let us</h3>
    <p>The <b>mi</b> form of the imperative ends in <b>-mo</b>: <b>nađimo se, pogledajmo, razmislimo</b> = let us meet, let us look, let us think.</p>
    <h3>Linking an argument</h3>
    <p><b>prvo … drugo … na kraju</b>; <b>osim toga</b> (besides), <b>s druge strane</b> (on the other hand), <b>dakle</b> (so).</p>`, [
    L('Making a case', [
      ['argument', 'argument (reason)', 'argument'],
      ['tvrdnja', 'claim / statement / assertion', 'claim', 'statement', 'assertion'],
      ['dokaz', 'proof / evidence', 'proof', 'evidence'],
      ['uvjeriti', 'to convince / to persuade', 'to convince', 'to persuade'],
      ['činjenica', 'fact'],
      ['zaključak', 'conclusion'],
    ], [
      ['To je jak argument.', 'That is a strong argument.', 'It is a strong argument.'],
      ['Vaša tvrdnja nema temelja.', 'Your claim has no basis.', 'Your claim is unfounded.', 'Your claim has no foundation.'],
      ['Imate li dokaz za to?', 'Do you have proof of that?', 'Do you have evidence for that?', 'Have you got any proof of that?'],
      ['Uspio sam ih uvjeriti.', 'I managed to convince them.', 'I managed to persuade them.', '~Uspjela sam ih uvjeriti.'],
      ['Činjenice govore same za sebe.', 'The facts speak for themselves.', 'Facts speak for themselves.'],
      ['Do kojeg ste zaključka došli?', 'What conclusion did you come to?', 'What conclusion have you reached?', 'What conclusion did you reach?'],
    ]),
    L('Disagreeing politely', [
      ['suprotno', 'the opposite / contrary', 'the opposite', 'opposite', 'contrary'],
      ['prigovor', 'objection'],
      ['donekle', 'to some extent / somewhat', 'to some extent', 'somewhat', 'partly'],
      ['naprotiv', 'on the contrary'],
      ['poštovati', 'to respect'],
      ['stajalište', 'standpoint / point of view', 'standpoint', 'point of view', 'viewpoint'],
    ], [
      ['Donekle se slažem, ali ne potpuno.', 'I agree to some extent, but not completely.', 'I partly agree, but not completely.', 'To some extent I agree, but not entirely.'],
      ['Naprotiv, mislim da je to odlična ideja.', 'On the contrary, I think it is an excellent idea.', 'On the contrary, I think that is an excellent idea.'],
      ['Poštujem vaše mišljenje, ali vidim to drukčije.', 'I respect your opinion, but I see it differently.'],
      ['Imam jedan prigovor.', 'I have one objection.'],
      ['S vašeg stajališta to je logično.', 'From your point of view that is logical.', 'From your standpoint it is logical.', 'From your point of view it makes sense.'],
      ['Rezultati pokazuju suprotno.', 'The results show the opposite.', 'The results show the contrary.'],
    ]),
    L('Finding agreement', [
      ['kompromis', 'compromise'],
      ['dogovor', 'agreement / arrangement / deal', 'agreement', 'arrangement', 'deal'],
      ['popustiti', 'to give in / to give way', 'to give in', 'to give way', 'to back down', 'to yield'],
      ['zajednički', 'common / joint / shared', 'common', 'joint', 'shared'],
      ['sredina', 'middle / centre', 'middle', 'centre', 'center'],
      ['složiti se', 'to come to an agreement', 'to agree'],
    ], [
      ['Morat ćemo pronaći kompromis.', 'We will have to find a compromise.'],
      ['Postigli smo dogovor.', 'We have reached an agreement.', 'We reached an agreement.', 'We have reached a deal.'],
      ['Nitko ne želi popustiti.', 'Nobody wants to give in.', 'No one wants to back down.', 'Nobody wants to give way.'],
      ['Imamo zajednički cilj.', 'We have a common goal.', 'We have a shared goal.', 'We share a goal.'],
      ['Nađimo se na sredini.', 'Let us meet halfway.', "Let's meet in the middle.", "Let's meet halfway."],
      ['Na kraju smo se svi složili.', 'In the end we all agreed.', 'In the end we all came to an agreement.'],
    ]),
  ], { title: 'Park ili parkiralište', lines: [
    ['Vijećnik', 'Predlažem da se na mjestu parka izgradi parkiralište.', 'I propose building a car park in place of the park.'],
    ['Stanarka', 'Naprotiv! Park je jedino zeleno mjesto u kvartu.', 'On the contrary! The park is the only green space in the neighbourhood.'],
    ['Vijećnik', 'Ali ljudi nemaju gdje parkirati. To je činjenica.', 'But people have nowhere to park. That is a fact.'],
    ['Stanarka', 'Imam drukčiji prijedlog: podzemnu garažu ispod parka.', 'I have a different proposal: an underground garage under the park.'],
    ['Vijećnik', 'To je puno skuplje.', 'That is much more expensive.'],
    ['Stanarka', 'Ali tako čuvamo i park i parkirna mjesta.', 'But that way we keep both the park and the parking spaces.'],
    ['Vijećnik', 'Donekle se slažem. Možda bi grad i država mogli podijeliti trošak.', 'I agree to some extent. Perhaps the city and the state could share the cost.'],
    ['Stanarka', 'Eto, našli smo kompromis!', 'There, we have found a compromise!'],
  ], q: [['What does the councillor want to build?', ['A car park', 'A school', 'A shopping centre']], ['What does the resident propose?', ['An underground garage', 'A new park', 'Nothing']], ['Who might share the cost?', ['The city and the state', 'The residents', 'A private company']]] }),
);

// Hover hints for B2 sentences.
Object.assign(C.gloss, {
  'anketi': 'survey (according to the survey)', 'apsolutna': 'absolute (f.)', 'azije': 'Asia (from Asia)', 'badnjak': 'Christmas Eve', 'bakalar': 'salt cod', 'bavite': '(you) do (se bavite = are engaged in)',
  'bez': 'without', 'bit': 'be (bit će = will be)', 'blagdane': 'holidays (for the holidays)', 'bogataši': 'the rich / wealthy people', 'bogatih': 'the rich (of the rich)', 'bojamo': '(we) paint / dye',
  'bolje': 'better', 'borba': 'struggle / fight', 'borimo': '(we) fight (se borimo)', 'carstava': 'empires (of empires)', 'čeka': 'waits / is waiting', 'čekam': '(I) wait', 'čekanja': 'waiting (lista čekanja = waiting list)',
  'češći': 'more frequent', 'četvrtom': 'fourth (in the fourth)', 'cijela': 'whole (f.)', 'cijene': 'prices', 'cijeni': 'values / appreciates', 'činjenice': 'facts', 'čitaj': 'read! (ti)', 'čovjek': 'person / man / human being',
  'dijeli': 'share! (ti)', 'dio': 'part', 'djela': 'works', 'doba': 'age / era / time', 'dobijem': '(I) get', 'dobila': 'got (woman)', 'dobivaju': '(they) get / receive', 'dobrog': 'good (of a good …)',
  'dokazali': 'proved (pl.)', 'dolazi': 'comes', 'domovinu': 'homeland (object)', 'dosadan': 'boring', 'došli': 'came / arrived (pl.)', 'dovoljna': 'enough / sufficient (f.)', 'dozvolu': 'permit (object)',
  'društva': 'society (of a society)', 'država': 'the state / country', 'države': 'the state (from the state)', 'dubrovnika': 'Dubrovnik (of Dubrovnik)', 'dvojezična': 'bilingual (pl.)', 'elegantno': 'elegant / elegantly',
  'emisija': 'emissions (of emissions)', 'energije': 'energy (of energy)', 'festivalu': 'festival (at the festival)', 'filma': 'film (of the film)', 'globalno': 'global', 'glumu': 'acting (object)',
  'gospodarstvo': 'the economy', 'gospođi': 'lady (from the lady)', 'govora': 'speech (of speech)', 'govore': '(they) speak / say', 'građana': 'citizens (of citizens)', 'gubitkom': 'loss (at a loss)',
  'haljini': 'dress (in the dress)', 'hipoteza': 'hypothesis', 'hrvatsku': 'Croatia (for Croatia)', 'hvalili': 'praised (pl.)', 'identiteta': 'identity (of identity)', 'integracije': 'integration (of integration)',
  'iskaz': 'statement (to the police / in court)', 'ispitanika': 'subjects / respondents', 'ispred': 'in front of / outside', 'ispunjavam': '(I) meet / fulfil', 'istina': 'truth / true', 'istinu': 'truth (object)',
  'izašli': 'went out / entered (a market) (pl.)', 'izazov': 'challenge', 'izbjeglice': 'refugees', 'izgledala': 'looked (woman)', 'između': 'between', 'iznervirati': 'to get annoyed (se iznervirati)',
  'izrečena': 'pronounced / delivered (a verdict)', 'izvijestili': 'reported (pl.)', 'izvore': 'sources (object)', 'izvorima': 'sources (according to sources)', 'javni': 'public', 'javno': 'public',
  'jede': 'eats (se jede = is eaten)', 'jednostavno': 'simple / simply', 'jezika': 'languages', 'kandidati': 'candidates', 'kasnije': 'later', 'kičasta': 'kitschy (f.)', 'klimatske': 'climate (adj.)',
  'ključna': 'key / crucial (pl.)', 'koje': 'which / what (n., f. pl.)', 'kojim': 'which (with which)', 'komentare': 'comments (object)', 'koriste': '(they) use', 'kraj': 'end / ending',
  'krajolik': 'landscape', 'kraju': 'end (na kraju = in the end)', 'kritičari': 'critics', 'krize': 'crisis (from the crisis)', 'krovu': 'roof (on the roof)', 'lažna': 'fake / false (f.)', 'ledenjake': 'glaciers (object)',
  'like': 'Lika (a region)', 'liste': 'lists', 'ljude': 'people (object)', 'logično': 'logical', 'loše': 'bad (f., pl.)', 'materinski': 'mother (materinski jezik = mother tongue)', 'mediji': 'the media',
  'među': 'among / between', 'meni': 'me / to me (po meni = in my view)', 'mijenjaju': '(they) change', 'ministar': 'minister', 'mladih': 'young people (of young people)', 'mladima': 'young people (among the young)',
  'mobitelu': 'mobile phone (on the phone)', 'moji': 'my (m. pl.)', 'moraju': '(they) must', 'morat': 'have to (morat ćemo = we will have to)', 'most': 'bridge', 'muškaraca': 'men (of men)',
  'način': 'way / manner', 'nacionalnosti': 'nationality (of what nationality)', 'nađimo': 'let us find (nađimo se = let us meet)', 'nafte': 'oil (of oil)', 'naglo': 'sharply / suddenly',
  'najodrživiji': 'most sustainable', 'najveći': 'biggest / greatest', 'namjerno': 'deliberately / on purpose', 'napredovanja': 'advancement (no advancement)', 'narodnim': 'folk / national', 'navike': 'habits',
  'nekoliko': 'several / a few', 'nemilosrdna': 'merciless (f.)', 'ni': 'not even / nor', 'nikad': 'never', 'njemačko': 'German (n.)', 'noći': 'night (preko noći = overnight)', 'nošnjama': 'costumes',
  'nova': 'new (f.)', 'novih': 'new (of new …)', 'obitelj': 'family', 'objašnjavati': 'to explain', 'objavljeni': 'published (pl.)', 'obnovljive': 'renewable (pl.)', 'obrazovanje': 'education',
  'obrisao': 'deleted (man)', 'ocijenio': 'rated (man) (bih ocijenio = would rate)', 'odgodio': 'postponed (m.)', 'odijevanja': 'dressing (of dressing)', 'odnijela': 'carried away (f.)', 'održivi': 'sustainable',
  'oporavlja': 'recovers (se oporavlja)', 'osnivaju': '(they) found / start', 'osnovan': 'founded', 'ostavio': 'left / made (m.)', 'ostavku': 'resignation (podnijeti ostavku = to resign)', 'ostvarilo': 'achieved / made (n.)',
  'osuđen': 'sentenced / convicted', 'osumnjičenih': 'suspects', 'otišao': 'left / went (man)', 'otkriti': 'to reveal / to discover', 'otpustili': 'dismissed / fired (pl.)', 'ovog': 'this (of this)',
  'pale': 'fell (f. pl.)', 'pamćenje': 'memory (ability)', 'panele': 'panels (object)', 'pazim': '(I) watch / take care', 'petka': 'Friday (by Friday)', 'peto': 'fifth (n.)', 'pjesmu': 'poem / song (object)',
  'plaćaju': '(they) pay', 'plaće': 'wages / salaries', 'plana': 'plan (of a plan)', 'plaši': 'frightens / scares', 'pobjegle': 'fled (f. pl.)', 'počnemo': '(we) start', 'pod': 'under (pod uvjetom = on condition)',
  'podnijeti': 'to submit / to bear (podnijeti ostavku = to resign)', 'podržava': 'supports', 'poduzetnici': 'entrepreneurs', 'pogrešna': 'wrong (f.)', 'pojela': 'ate up (f.)', 'pokazalo': 'showed (pokazalo se = it turned out)',
  'pokazuju': '(they) show', 'pokrenula': 'started / launched (woman)', 'polako': 'slowly', 'polovica': 'half', 'porasla': 'rose / went up (f.)', 'poreza': 'tax (too little tax)', 'pošaljite': 'send! (polite)',
  'poseban': 'special / particular', 'poslovnog': 'business (of a business …)', 'posluje': 'does business / operates', 'postala': 'became (f.)', 'postigli': 'reached / achieved (pl.)', 'postoji': 'exists / there is',
  'poštujem': '(I) respect', 'poticaje': 'incentives / subsidies', 'potpuno': 'completely / fully', 'potrošnju': 'consumption (object)', 'povijesti': 'history (about the history)', 'povišicu': 'pay rise (object)',
  'povukao': 'pulled out / withdrew (man)', 'požalio': 'regretted (man)', 'pratitelja': 'followers', 'predugačke': 'too long (pl.)', 'predviđa': 'forecasts / predicts (se predviđa = is forecast)', 'prema': 'according to / towards',
  'premalo': 'too little', 'prenosi': 'broadcasts (se prenosi = is broadcast)', 'preopterećeno': 'overburdened', 'preuzima': 'takes on / takes over', 'prijavila': 'applied (woman) (se prijavila)', 'prijevoz': 'transport',
  'prijevoza': 'transport (of transport)', 'pripadam': '(I) belong', 'pristat': 'agree (pristat ću = I will agree)', 'privlačna': 'attractive / appealing (f.)', 'pročitao': 'read (man, finished)', 'projekt': 'project',
  'promijeniti': 'to change', 'promjene': 'changes', 'pronaći': 'to find', 'propadne': 'fails / goes bust', 'prošla': 'went / passed (f.)', 'prosvjedu': 'protest (about the protest)', 'protiv': 'against',
  'provedeno': 'carried out / conducted', 'provjeriš': '(you) check', 'prvih': 'first (in the first …)', 'rad': 'work', 'radnu': 'work (radna dozvola = work permit)', 'raspravlja': 'argues (se ne raspravlja = one does not argue)',
  'raspravu': 'hearing / debate (object)', 'raste': 'grows / rises', 'ratni': 'war (adj.)', 'razina': 'level', 'razvoj': 'development', 'recesiju': 'recession (of a recession)', 'regijama': 'regions (between regions)',
  'rekao': 'said / told (man)', 'rekordnu': 'record (adj.)', 'rezultati': 'results', 'riziku': 'risk (despite the risk)', 'roditeljima': 'parents (with my parents)', 'romanu': 'novel (in the novel)', 'same': 'themselves / alone (f. pl.)',
  'scenarij': 'script / screenplay', 'sebe': 'oneself / themselves', 'šefa': 'boss (from the boss)', 'senzacionalan': 'sensational', 'siromašnih': 'the poor (of the poor)', 'siromaštvu': 'poverty (in poverty)',
  'sistematski': 'systematic (sistematski pregled = general check-up)', 'skratio': 'shortened (man)', 'skupa': 'expensive (f.)', 'slabije': 'the weaker (object)', 'slike': 'painting / picture (of the painting)', 'slobode': 'freedom (of freedom)',
  'složili': 'agreed (pl.) (smo se složili)', 'slučaj': 'case', 'smanjim': '(I) reduce', 'snažan': 'strong / powerful', 'socijalna': 'social (f.)', 'solarne': 'solar', 'specijalista': 'specialist (with a specialist)',
  'spustila': 'lowered (f.)', 'sredini': 'middle (in the middle)', 'stajališta': 'point of view (from your point of view)', 'stalno': 'constantly / all the time', 'staroj': 'old (to the old …)', 'stoljeća': 'century / centuries',
  'stoljećima': 'for centuries', 'stoljeću': 'century (in the … century)', 'strana': 'foreign (pl.) / side', 'stručnjaci': 'experts', 'sudu': 'court (in court)', 'sumnjam': '(I) doubt', 'svađao': 'argued (man) (sam se svađao)',
  'svake': 'every (f.) (svake godine = every year)', 'svakog': 'every (of every …)', 'svoja': 'his / her own (n. pl.)', 'tamo': 'there', 'tekst': 'text / article', 'temelj': 'foundation / basis', 'temelja': 'basis (no basis)',
  'težinu': 'weight (object)', 'tjelovježbe': 'exercise (of exercise)', 'toj': 'that (in that …)', 'tome': 'that (about that)', 'topi': 'melts', 'toplinski': 'heat (adj.)', 'torbu': 'bag (object)', 'trajao': 'lasted (m.)',
  'tražit': 'ask (tražit ću = I will ask)', 'tražite': '(you, polite) look for', 'trebala': 'should (f.) (bi trebala)', 'trebat': 'need (trebat će = will need)', 'trojicu': 'three (men)', 'tržištu': 'market (on the market)',
  'tumači': 'interprets', 'turizam': 'tourism', 'tužio': 'sued (man)', 'tvrtku': 'company (object)', 'učinkovitije': 'more efficiently', 'uhitila': 'arrested (f.)', 'ukrali': 'stole (pl.)', 'ukrao': 'stole (man)',
  'ukusima': 'tastes (about tastes)', 'ulagača': 'investor / investors', 'ulaganja': 'investments', 'ulaže': 'invests', 'umirovljenici': 'pensioners', 'unatoč': 'despite / in spite of', 'uništila': 'destroyed (f.)',
  'upozoravaju': '(they) warn', 'upozorenja': 'warning (without warning)', 'useljenika': 'immigrants', 'usjeve': 'crops (object)', 'uspio': 'succeeded / managed (man)', 'utakmica': 'match / game',
  'utječe': 'affects / influences', 'uvjete': 'conditions / requirements (object)', 'uvjetom': 'condition (pod uvjetom = on condition)', 'valovi': 'waves', 'vaš': 'your (polite, m.)', 'vaša': 'your (polite, f.)', 'vaše': 'your (polite, n.)',
  'vašeg': 'your (polite, of)', 'veća': 'bigger / higher (f.)', 'vidim': '(I) see', 'vijest': 'piece of news / news story', 'viralna': 'viral (f.)', 'visoka': 'high (f.)', 'vještine': 'skills',
  'vjetroelektrane': 'wind farms', 'vlade': 'government (from the government)', 'vlastitu': 'own (f., object)', 'voditeljice': 'manager (woman, of)', 'vraća': 'gives back / pays back', 'zabranjena': 'forbidden (f.)',
  'zagrebačka': 'Zagreb (adj.)', 'zaključka': 'conclusion (to which conclusion)', 'zakonom': 'law (by law)', 'zanimanjem': 'occupation (with which occupation)', 'zaposlila': 'hired / employed (f.)',
  'zaslužuje': 'deserves', 'zaslužuju': '(they) deserve', 'zastarijevaju': '(they) become time-barred', 'zatvora': 'prison (of prison)', 'zdrava': 'healthy (f.)', 'zdravlja': 'health (of health)',
  'zdravstveno': 'health (adj.)', 'želi': 'wants', 'zemlju': 'country (for the whole country)', 'zgrade': 'building (in front of the building)', 'život': 'life', 'zločini': 'crimes', 'znanstvenici': 'scientists',
  'znao': 'knew (man)', 'znati': 'to know', 'zvjezdice': 'stars (rating)',
});
})();
