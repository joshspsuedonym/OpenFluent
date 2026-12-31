// OpenFluent: Romanian, C2 (units 51–60).
(() => {
const C = window.OL_COURSES.ro;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Nuance and irony', 'Recognise reservations, irony and understatement', `
    <h3>Fine shades of doubt</h3>
    <p><b>O fi</b> can concede a possibility without endorsing it. <b>O fi el bun, dar...</b> means “He may well be good, but...”</p>
    <h3>What goes unsaid</h3>
    <p>In <b>nu tocmai ieftin</b>, a mild denial can imply a strong judgement. The stress on <b>tocmai</b> helps carry the irony.</p>`, [
    L('Hedging', [
      ['oare', 'I wonder (question marker)'],
      ['parcă', 'it seems', 'as if'],
      ['cumva', 'by any chance'],
      ['mai degrabă', 'rather', 'more likely'],
      ['întrucâtva', 'somewhat'],
      ['probabil', 'probably'],
    ], [
      ['Oare chiar asta a vrut să spună?', 'I wonder if that is really what he meant?', 'Is that really what she meant?'],
      ['Parcă aș mai aștepta o zi.', 'I think I would wait another day.'],
      ['Nu cumva am pornit de la o premisă falsă?', 'Could we have started from a false premise?'],
      ['Aș spune mai degrabă că ezită.', 'I would be more inclined to say he is hesitating.'],
      ['Ultima precizare schimbă întrucâtva situația.', 'The last clarification changes the situation somewhat.'],
    ]),
    L('Irony', [
      ['ironie', 'irony'],
      ['culmea', 'the height of it', 'to top it all'],
      ['chipurile', 'supposedly (sceptical)'],
      ['pasămite', 'apparently (wryly)'],
      ['firește', 'of course'],
      ['grozav', 'great', 'terrific'],
    ], [
      ['Culmea ironiei, tocmai el a întârziat.', 'Ironically he was the very one who was late.'],
      ['Ne-a chemat, chipurile, să ne ceară părerea.', 'He called us in supposedly to ask our opinion.'],
      ['Pasămite, noi eram de vină.', 'Apparently we were to blame.'],
      ['Firește, de vină e tot ceasul.', 'Of course the clock is to blame again.'],
      ['Grozav, acum avem două probleme în loc de una!', 'Great, now we have two problems instead of one!'],
    ]),
    L('Understatement', [
      ['deloc', 'at all'],
      ['tocmai bine', 'just right'],
      ['puțin spus', 'to put it mildly'],
      ['oarecum', 'in a way', 'somewhat'],
      ['neglijabil', 'negligible'],
      ['modest', 'modest'],
    ], [
      ['Nu e deloc de neglijat.', 'It is by no means negligible.', 'It is not to be overlooked.'],
      ['Am ajuns tocmai bine pentru ultimul minut.', 'We arrived just in time for the last minute.'],
      ['A spune că era supărat e puțin spus.', 'To say he was upset is an understatement.'],
      ['Rezultatul e oarecum surprinzător.', 'The result is somewhat surprising.'],
      ['O fi suma modestă, dar efectul nu e neglijabil.', 'The sum may be modest but the effect is not negligible.'],
    ]),
  ], { title: 'Punctualitate', lines: [
    ['Dan', 'Ai ajuns devreme, ca de obicei.', 'You are early as usual.'],
    ['Irina', 'Îmi pare rău, am pierdut începutul?', 'Sorry, did I miss the beginning?'],
    ['Dan', 'Și mijlocul, dar ai prins aplauzele.', 'And the middle, but you caught the applause.'],
    ['Irina', 'Măcar am venit la timp să te felicit.', 'At least I came in time to congratulate you.'],
    ['Dan', 'Pentru ce anume?', 'For what exactly?'],
    ['Irina', 'Pentru discurs, firește.', 'For the speech, of course.'],
    ['Dan', 'Discursul meu e abia după pauză.', 'My speech is only after the break.'],
    ['Irina', 'Vezi că tot devreme am ajuns?', 'See, I was early after all!'],
  ], q: [
    ['What makes the greeting ironic?', ['Irina missed most of a talk', 'Dan arrived late', 'Nobody applauded']],
    ['Why can Irina claim to be early?', ['Dan has yet to speak', 'The clock stopped', 'The event was cancelled']],
  ] }),

  U('Academic writing', 'Structure an argument and credit sources', `
    <h3>What follows from what?</h3>
    <p><b>Întrucât</b> introduces grounds. <b>Prin urmare</b> introduces the inference. A writer can reverse the order of clauses by changing the link.</p>
    <h3>Nested possession</h3>
    <p>In <b>o analiză a datelor</b>, <b>a</b> agrees with <b>analiză</b>. Compare <b>un rezumat al datelor</b>.</p>`, [
    L('Structure', [
      ['rezumat', 'summary', 'abstract'],
      ['introducere', 'introduction'],
      ['ipoteză', 'hypothesis'],
      ['metodologie', 'methodology'],
      ['secțiune', 'section'],
      ['anexă', 'appendix', 'annex'],
    ], [
      ['Rezumatul anticipează concluziile fără a le detalia.', 'The abstract previews the conclusions without going into detail.'],
      ['În introducere formulez ipoteza de lucru.', 'In the introduction I formulate the working hypothesis.'],
      ['Metodologia face obiectul unei secțiuni distincte.', 'The methodology is the subject of a separate section.'],
      ['O analiză a datelor brute figurează în anexă.', 'An analysis of the raw data appears in the appendix.'],
      ['Secțiunea următoare reia distincția din introducere.', 'The next section revisits the distinction from the introduction.'],
    ]),
    L('Reasoning', [
      ['întrucât', 'since', 'because'],
      ['prin urmare', 'therefore'],
      ['rezultă', 'it follows'],
      ['pertinent', 'relevant', 'pertinent'],
      ['obiectiv', 'objective'],
      ['delimitez', 'I delimit', 'I define'],
    ], [
      ['Întrucât eșantionul e mic, evităm generalizările.', 'Since the sample is small we avoid generalisations.'],
      ['Prin urmare, ipoteza rămâne deschisă.', 'Therefore the hypothesis remains open.'],
      ['De aici nu rezultă că relația e cauzală.', 'It does not follow that the relationship is causal.'],
      ['Obiecția e pertinentă în raport cu obiectivul declarat.', 'The objection is relevant to the stated objective.'],
      ['Delimitez mai întâi perioada analizată.', 'I first define the period under study.'],
    ]),
    L('Sources', [
      ['citat', 'quotation', 'quote'],
      ['referință', 'reference'],
      ['bibliografie', 'bibliography'],
      ['parafrazez', 'I paraphrase'],
      ['atribui', 'I attribute'],
      ['note de subsol', 'footnotes'],
    ], [
      ['Citatul e scos din context.', 'The quotation is taken out of context.'],
      ['Referința trimite la o ediție ulterioară.', 'The reference points to a later edition.'],
      ['Lucrarea nu apare în bibliografie.', 'The work does not appear in the bibliography.'],
      ['Chiar și când parafrazez, indic sursa.', 'Even when I paraphrase I cite the source.'],
      ['Două note de subsol atribuie pasajul unor autori diferiți.', 'Two footnotes attribute the passage to different authors.'],
    ]),
  ], { title: 'Citatul perfect', lines: [
    ['Mara', 'Am găsit în sfârșit un citat care îmi susține ipoteza.', 'I finally found a quotation that supports my hypothesis.'],
    ['Ion', 'Ai verificat și pagina următoare?', 'Did you check the next page too?'],
    ['Mara', 'Fraza se termină aici, la punct.', 'The sentence ends here at the full stop.'],
    ['Ion', 'Dar ale cui sunt cuvintele?', 'But whose words are they?'],
    ['Mara', 'Ale autorului, aș fi zis.', "The author's, I would have said."],
    ['Ion', 'Pe pagina următoare scrie că rezumă o obiecție.', 'The next page says he is summarising an objection.'],
    ['Mara', 'Pe care apoi o respinge, bănuiesc.', 'Which he then rejects, I suppose.'],
    ['Ion', 'Chiar în paragraful pe care l-ai sărit.', 'In the very paragraph you skipped.'],
  ], q: [
    ['What does the quote represent?', ['An objection', "The author's final position", 'A page heading']],
    ['What should Mara reconsider?', ['The context', 'The font', 'The bibliography order']],
  ] }),

  U('Negotiation', 'Set terms and find room for agreement', `
    <h3>A condition with a limit</h3>
    <p><b>Numai dacă</b> makes a condition necessary. <b>Doar în măsura în care</b> limits the extent of a commitment.</p>
    <h3>A tactful objection</h3>
    <p><b>Am avea de formulat</b> uses a conditional and a supine. It softens the direct <b>avem de formulat</b> without withdrawing the objection.</p>`, [
    L('Terms', [
      ['negociere', 'negotiation'],
      ['clauză', 'clause'],
      ['mandat', 'mandate'],
      ['marjă', 'margin'],
      ['contrapropunere', 'counterproposal'],
      ['parte', 'party (to an agreement)', 'part'],
    ], [
      ['Mandatul nostru lasă o marjă redusă de negociere.', 'Our mandate leaves little room for negotiation.'],
      ['Clauza obligă ambele părți în egală măsură.', 'The clause binds both parties equally.'],
      ['Așteptăm o contrapropunere până la prânz.', 'We expect a counterproposal by noon.'],
      ['Negocierile au fost reluate la inițiativa celeilalte părți.', "Negotiations resumed at the other party's initiative."],
      ['Acceptăm numai dacă se modifică ultima clauză.', 'We agree only if the last clause is amended.'],
    ]),
    L('Diplomacy in speech', [
      ['nuanțez', 'I qualify', 'I add nuance'],
      ['precizare', 'clarification'],
      ['reticență', 'reluctance'],
      ['formulare', 'wording'],
      ['reconsider', 'I reconsider'],
      ['tact', 'tact'],
    ], [
      ['Aș nuanța această formulare.', 'I would qualify this wording.'],
      ['Am avea de făcut o singură precizare.', 'We would like to make just one clarification.'],
      ['Înțeleg reticența de a relua discuția.', 'I understand the reluctance to reopen the discussion.'],
      ['Vă rugăm să reconsiderați termenul propus.', 'Please reconsider the proposed deadline.'],
      ['A evitat cu tact un răspuns categoric.', 'She tactfully avoided a categorical answer.', 'He tactfully avoided a definite answer.'],
    ]),
    L('Common ground', [
      ['impas', 'deadlock'],
      ['cedez', 'I yield', 'I give in'],
      ['reciproc', 'mutual', 'reciprocal'],
      ['în schimbul', 'in exchange for'],
      ['înțelegere', 'understanding', 'arrangement'],
      ['provizoriu', 'provisional', 'temporary'],
    ], [
      ['Cum am putea ieși din impas?', 'How could we break the deadlock?'],
      ['Suntem dispuși să cedăm în privința datei.', 'We are willing to give ground on the date.'],
      ['Înțelegerea presupune concesii reciproce.', 'The agreement involves mutual concessions.'],
      ['Ce garanții oferiți în schimbul sprijinului nostru?', 'What guarantees do you offer in exchange for our support?'],
      ['Acordul provizoriu rămâne valabil până la semnare.', 'The provisional agreement remains valid until signing.'],
    ]),
  ], { title: 'Data livrării', lines: [
    ['Ana', 'Nu putem ceda nici măcar o zi.', 'We cannot give up even a day.'],
    ['Radu', 'Aveți nevoie de toate exemplarele până vineri?', 'Do you need all the copies by Friday?'],
    ['Ana', 'Avem nevoie de câte unul pentru fiecare invitat.', 'We need one for each guest.'],
    ['Radu', 'Câți invitați așteptați?', 'How many guests are you expecting?'],
    ['Ana', 'Două sute, restul se distribuie ulterior.', 'Two hundred, the rest will be distributed later.'],
    ['Radu', 'Atunci livrăm două sute joi și restul luni.', 'Then we deliver two hundred on Thursday and the rest on Monday.'],
    ['Ana', 'Cu condiția să nu plătim transportul de două ori.', 'Provided we do not pay for delivery twice.'],
    ['Radu', 'Trecem asta în contract.', 'We will put that in the contract.'],
  ], q: [
    ['What breaks the deadlock?', ['Splitting the delivery', 'Cancelling the event', 'Changing the guest list']],
    ['What must the contract prevent?', ['A second delivery charge', 'An early delivery', 'Extra invitations']],
  ] }),

  U('The courtroom', 'Distinguish claims, testimony and findings', `
    <h3>Who is being referred to?</h3>
    <p>In <b>martorul a cărui declarație</b>, <b>a</b> matches the statement. <b>Cărui</b> refers back to the male witness. For a female witness use <b>cărei</b>.</p>
    <h3>An earlier event</h3>
    <p>The pluperfect marks what had already happened. <b>Plecase</b> puts the departure before another past reference point.</p>`, [
    L('Proceedings', [
      ['ședință publică', 'public hearing'],
      ['inculpat', 'defendant (criminal case)'],
      ['procuror', 'prosecutor'],
      ['apărare', 'defence'],
      ['acuzație', 'accusation', 'charge'],
      ['audiere', 'hearing', 'questioning'],
    ], [
      ['Procurorul a prezentat acuzațiile în ședință publică.', 'The prosecutor presented the charges in open court.'],
      ['Inculpatul a cerut audierea unui al doilea martor.', 'The defendant requested that a second witness be heard.'],
      ['Apărarea contestă ordinea audierilor.', 'The defence disputes the order of the hearings.'],
      ['Acuzația se întemeiază pe o singură declarație.', 'The accusation rests on a single statement.'],
      ['Ședința a fost suspendată la cererea apărării.', 'The hearing was suspended at the request of the defence.'],
    ]),
    L('Evidence', [
      ['probă', 'piece of evidence', 'test'],
      ['mărturie', 'testimony'],
      ['declarație', 'statement'],
      ['contradicție', 'contradiction'],
      ['expertiză', 'expert assessment'],
      ['împrejurare', 'circumstance'],
    ], [
      ['Martorul a cărui declarație lipsea plecase deja.', 'The witness whose statement was missing had already left.'],
      ['Mărturia intră în contradicție cu datele din dosar.', 'The testimony conflicts with the data in the file.'],
      ['Expertiza nu a lămurit toate împrejurările.', 'The expert assessment did not clarify all the circumstances.'],
      ['Proba fusese obținută înainte de audiere.', 'The evidence had been obtained before the hearing.'],
      ['În ce împrejurări ați făcut declarația?', 'Under what circumstances did you make the statement?'],
    ]),
    L('Outcome', [
      ['sentință', 'sentence (court)', 'judgment'],
      ['achitare', 'acquittal'],
      ['condamnare', 'conviction'],
      ['apel', 'appeal'],
      ['motivare', 'statement of reasons'],
      ['definitiv', 'final', 'permanent'],
    ], [
      ['Instanța a pronunțat sentința în lipsa inculpatului.', "The court delivered its judgment in the defendant's absence."],
      ['Apărarea a cerut achitarea din lipsă de probe.', 'The defence requested acquittal for lack of evidence.'],
      ['Hotărârea de condamnare nu era definitivă.', 'The conviction was not final.'],
      ['Procurorul a declarat apel.', 'The prosecutor filed an appeal.'],
      ['Motivarea explică de ce a fost înlăturată mărturia.', 'The reasoning explains why the testimony was rejected.'],
    ]),
  ], { title: 'Ceasul din gară', lines: [
    ['Judecătorul', 'Ați declarat că trenul plecase la opt.', 'You stated that the train had left at eight.'],
    ['Martora', 'Am spus că ceasul din gară arăta ora opt.', 'I said the station clock showed eight.'],
    ['Judecătorul', 'Faceți o distincție între cele două afirmații?', 'Do you distinguish between the two statements?'],
    ['Martora', 'Da, fiindcă ceasul acela se oprise.', 'Yes, because that clock had stopped.'],
    ['Judecătorul', 'Când ați constatat acest lucru?', 'When did you notice this?'],
    ['Martora', 'La întoarcere, când arăta tot ora opt.', 'On my return, when it still showed eight.'],
    ['Judecătorul', 'Așadar, nu puteți preciza ora plecării?', 'So you cannot specify the departure time?'],
    ['Martora', 'Pot spune doar că plecase înainte să ajung eu.', 'I can only say it had left before I arrived.'],
  ], q: [
    ['What did the witness actually observe?', ['A clock reading', 'The departure itself', 'A timetable change']],
    ['What can she establish?', ['The order of events', 'The exact hour', 'The length of the delay']],
  ] }),

  U('Science and knowledge', 'Test an inference and delimit what is known', `
    <h3>A hypothesis about the past</h3>
    <p><b>S-ar putea să fi</b> plus a participle expresses present uncertainty about a past event. The form after <b>să</b> stays the same for every person.</p>
    <h3>What remains to be seen</h3>
    <p><b>Rămâne de văzut dacă</b> suspends judgement. The clause after <b>dacă</b> describes the open question.</p>`, [
    L('Method', [
      ['eșantion', 'sample'],
      ['variabilă', 'variable'],
      ['măsurătoare', 'measurement'],
      ['abatere', 'deviation'],
      ['procedură', 'procedure'],
      ['reproduc', 'I reproduce'],
    ], [
      ['Eșantionul nu reflectă diversitatea populației.', 'The sample does not reflect the diversity of the population.'],
      ['Am modificat o singură variabilă pe rând.', 'We changed one variable at a time.'],
      ['Măsurătorile repetate indică o abatere constantă.', 'Repeated measurements indicate a constant deviation.'],
      ['Procedura e descrisă suficient de clar pentru a fi reprodusă.', 'The procedure is described clearly enough to be reproduced.'],
      ['Nu am reușit să reproduc rezultatul inițial.', 'I was unable to reproduce the original result.'],
    ]),
    L('Evidence and doubt', [
      ['corelație', 'correlation'],
      ['cauzalitate', 'causation'],
      ['certitudine', 'certainty'],
      ['infirm', 'I disprove', 'I refute'],
      ['plauzibil', 'plausible'],
      ['întâmplare', 'chance (accident)', 'incident'],
    ], [
      ['O corelație nu dovedește cauzalitatea.', 'A correlation does not prove causation.'],
      ['Nu putem afirma cu certitudine că efectul persistă.', 'We cannot say with certainty that the effect persists.'],
      ['Ce observație ar infirma ipoteza?', 'What observation would refute the hypothesis?'],
      ['Explicația pare plauzibilă, deși rămâne incompletă.', 'The explanation seems plausible although it remains incomplete.'],
      ['S-ar putea să fi fost o simplă întâmplare.', 'It may have been a mere coincidence.'],
    ]),
    L('Knowledge', [
      ['cunoaștere', 'knowledge (process)'],
      ['limită', 'limit'],
      ['presupunere', 'assumption'],
      ['inferență', 'inference'],
      ['revizuire', 'revision'],
      ['provizorat', 'provisional state'],
    ], [
      ['Unde se află limita dintre cunoaștere și presupunere?', 'Where is the boundary between knowledge and assumption?'],
      ['Inferența depășește ceea ce permit datele.', 'The inference goes beyond what the data allow.'],
      ['Teoria rămâne deschisă revizuirii.', 'The theory remains open to revision.'],
      ['Provizoratul s-a prelungit din lipsă de dovezi.', 'The provisional state continued for lack of evidence.'],
      ['Rămâne de văzut dacă rezultatul se confirmă.', 'It remains to be seen whether the result is confirmed.'],
    ]),
  ], { title: 'Două termometre', lines: [
    ['Mara', 'Cele două termometre arată exact aceeași valoare.', 'The two thermometers show exactly the same value.'],
    ['Ion', 'Asta ne spune că ambele sunt precise?', 'Does that tell us both are accurate?'],
    ['Mara', 'Aș fi zis că da, până ieri.', 'I would have said yes until yesterday.'],
    ['Ion', 'Ce s-a întâmplat ieri?', 'What happened yesterday?'],
    ['Mara', 'Am aflat că au fost reglate după același aparat.', 'I found out they were calibrated against the same instrument.'],
    ['Ion', 'Iar aparatul acela indica un grad în plus?', 'And that instrument read one degree too high?'],
    ['Mara', 'Încă nu știm, tocmai îl verificăm.', 'We do not know yet, we are checking it now.'],
    ['Ion', 'Atunci putem vorbi de acord, nu încă de exactitate.', 'Then we can speak of agreement, though not yet of accuracy.'],
  ], q: [
    ['Why might both readings share an error?', ['A common reference instrument', 'Different rooms', 'One dead battery']],
    ['What is established?', ['The readings agree', 'Both are accurate', 'Both read too high']],
  ] }),

  U('Proverbs and idioms', 'Interpret sayings and idiomatic reactions', `
    <h3>Fixed wording</h3>
    <p>A proverb can leave out a predictable verb. In <b>vorba lungă, sărăcia omului</b>, the listener supplies the link between long talk and wasted effort.</p>
    <h3>A change of person</h3>
    <p>Keep the verb in <b>mi-a căzut fața</b> singular. Change <b>mi</b> to <b>ți</b> or <b>i</b> to show whose face fell.</p>`, [
    L('Sayings', [
      ['proverb', 'proverb'],
      ['zicală', 'saying'],
      ['răbdare', 'patience'],
      ['departe ajunge', 'gets far'],
      ['socoteală', 'reckoning', 'calculation'],
      ['târg', 'fair (market)', 'market town'],
    ], [
      ['Cine se scoală de dimineață departe ajunge.', 'The early bird catches the worm.', 'Those who rise early go far.'],
      ['Graba strică treaba.', 'Haste makes waste.', 'Rushing spoils the job.'],
      ['Socoteala de acasă nu se potrivește cu cea din târg.', 'Things do not always go according to plan.', 'Plans do not always match reality.'],
      ['Vorba dulce mult aduce.', 'Kind words go a long way.', 'Sweet talk gets you far.'],
      ['Zicala asta îmi amintește de răbdarea bunicii.', "This saying reminds me of my grandmother's patience."],
    ]),
    L('Reactions', [
      ['mi-a căzut fața', 'my face fell'],
      ['mi-a sărit inima', 'my heart skipped a beat'],
      ['a răsufla ușurat', 'to breathe a sigh of relief'],
      ['a prinde curaj', 'to pluck up courage'],
      ['a duce dorul', 'to miss someone'],
      ['a sta ca pe ace', 'to be on pins and needles'],
    ], [
      ['Mi-a căzut fața când am văzut nota de plată.', 'My face fell when I saw the bill.'],
      ['Mi-a sărit inima din piept când a sunat telefonul.', 'My heart leapt out of my chest when the phone rang.'],
      ['Am răsuflat ușurați abia după ce a plecat.', 'We only breathed a sigh of relief after he left.', 'We only breathed a sigh of relief after she left.'],
      ['Am prins curaj și i-am spus că îi duc dorul.', 'I plucked up the courage and told him I missed him.', 'I plucked up the courage and told her I missed her.'],
      ['Am stat ca pe ace toată seara.', 'I was on pins and needles all evening.', 'I was on edge all evening.'],
    ]),
    L('Deception', [
      ['a duce de nas', 'to lead someone on'],
      ['a da de gol', 'to give away a secret', 'to expose'],
      ['a bate câmpii', 'to talk nonsense'],
      ['a trage pe sfoară', 'to trick someone'],
      ['a închide ochii', 'to turn a blind eye'],
      ['a ieși la iveală', 'to come to light'],
    ], [
      ['M-a dus de nas luni întregi.', 'He led me on for months.', 'She fooled me for months.'],
      ['Un singur detaliu l-a dat de gol.', 'A single detail gave him away.'],
      ['Băteam câmpii ca să câștig timp.', 'I was talking nonsense to buy time.'],
      ['Ne-am dat seama târziu că ne trăsese pe sfoară.', 'We realised too late that he had tricked us.'],
      ['Au închis ochii până când adevărul a ieșit la iveală.', 'They turned a blind eye until the truth came to light.'],
    ]),
  ], { title: 'O vorbă din bătrâni', lines: [
    ['Ana', 'Ai zis că graba strică treaba.', 'You said haste makes waste.'],
    ['Radu', 'Și îmi mențin părerea.', 'And I stand by it.'],
    ['Ana', 'Ieri spuneai că cine se scoală de dimineață departe ajunge.', 'Yesterday you said early risers go far.'],
    ['Radu', 'Nu văd nicio contradicție.', 'I see no contradiction.'],
    ['Ana', 'Atunci de ce ai pus ceasul să sune la cinci?', 'Then why did you set the alarm for five?'],
    ['Radu', 'Ca să am timp să nu mă grăbesc.', 'So I have time to take things slowly.'],
    ['Ana', 'Și acum de ce alergăm după tren?', 'And why are we running for the train now?'],
    ['Radu', 'Pentru că am uitat să pornesc alarma.', 'Because I forgot to turn the alarm on.'],
  ], q: [
    ['How does Radu reconcile the sayings?', ['Start early to avoid rushing', 'Ignore both', 'Sleep on the train']],
    ['What went wrong?', ['The alarm was not activated', 'The train was early', 'The clock broke']],
  ] }),

  U('Everyday speech', 'Follow the shifts of tone in casual speech', `
    <h3>Holding the floor</h3>
    <p><b>Păi</b> can buy a moment before an answer. <b>Adică</b> can restart a phrase or ask for clarification. Intonation matters.</p>
    <h3>Written speech</h3>
    <p>In a message to friends, <b>n-am</b> and <b>mi-a</b> are standard contractions. Forms like <b>tre'</b> for <b>trebuie</b> deliberately suggest informal pronunciation.</p>`, [
    L('Fillers', [
      ['păi', 'well (opening)'],
      ['adică', 'that is', 'I mean'],
      ['mă rog', 'anyway (aside)'],
      ['deci', 'so (connector)'],
      ['știi', 'you know'],
      ['vorba vine', 'so to speak'],
    ], [
      ['Păi, dacă știam, îți spuneam.', 'Well if I had known I would have told you.'],
      ['Adică vrei să plecăm chiar acum?', 'You mean you want us to leave right now?'],
      ['Am terminat, mă rog, aproape.', 'I have finished, well, almost.'],
      ['Deci, cum rămâne cu ziua de mâine?', 'So what about tomorrow?', 'So what is the plan for tomorrow?'],
      ['E vecinul meu, vorba vine, stă la doi kilometri.', 'He is my neighbour so to speak, he lives two kilometres away.'],
    ]),
    L('Casual words', [
      ['mișto', 'cool (slang)'],
      ['fain', 'nice (colloquial)'],
      ['nasol', 'bad (colloquial)'],
      ['habar n-am', 'I have no idea'],
      ['pe bune', 'seriously', 'for real'],
      ['a o da în bară', 'to mess up'],
    ], [
      ['A fost mișto la concert, pe bune.', 'The concert was really cool, seriously.'],
      ['Ce fain că ai reușit să vii!', 'How nice that you managed to come!', 'So glad you could make it!'],
      ['E cam nasol să pierzi ultimul tren.', 'It is pretty rough to miss the last train.'],
      ['Habar n-am cu ce să încep.', 'I have no idea what to start with.', 'I have no idea where to start.'],
      ['Am dat-o în bară tocmai la final.', 'I messed up right at the end.'],
    ]),
    L('Reactions', [
      ['hai că', 'come on (encouragement)'],
      ['lasă', 'never mind', 'leave it'],
      ['serios', 'serious', 'seriously'],
      ['nu zău', "you don't say"],
      ['da de unde', 'not a chance', 'far from it'],
      ['mă mir', 'I am surprised'],
    ], [
      ['Hai că nu mai avem mult!', 'Come on, we are nearly there!', 'Come on, we have not got far to go!'],
      ['Lasă, găsim noi o soluție.', 'Never mind, we will find a solution.'],
      ['Serios, tu ai făcut asta?', 'Seriously, did you do this?'],
      ['Nu zău, acum îți aduci aminte?', 'Oh really, now you remember?'],
      ['Da de unde, nici nu m-a auzit!', 'Not at all, he did not even hear me!', 'No way, she did not even hear me!'],
    ]),
  ], { title: 'Pe bune?', lines: [
    ['Dan', 'Cică ai cântat aseară pe scenă.', 'I hear you sang on stage last night.'],
    ['Mara', 'Pe scenă, vorba vine.', 'On stage, so to speak.'],
    ['Dan', 'Păi ori ai cântat, ori n-ai cântat.', "Well either you sang or you didn't."],
    ['Mara', 'Am cântat, dar la mine în bucătărie.', 'I sang, but in my kitchen.'],
    ['Dan', 'Atunci de unde povestea cu publicul în picioare?', 'Then where did the story about the standing audience come from?'],
    ['Mara', 'Erau toți în picioare, pe bune.', 'They really were all standing.'],
    ['Dan', 'Așa de fain ai cântat?', 'Was your singing that good?'],
    ['Mara', 'Nu, am doar două scaune.', 'No, I only have two chairs.'],
  ], q: [
    ['Where was the performance?', ['In a kitchen', 'In a hall', 'On a balcony']],
    ['What explains the standing audience?', ['Not enough chairs', 'An ovation', 'A dance lesson']],
  ] }),

  U('Poetry and style', 'Hear rhythm and analyse an image', `
    <h3>Unusual word order</h3>
    <p>Placing an adjective first can foreground an impression. In <b>adânca liniște</b>, the adjective carries the definite ending normally found on <b>liniștea</b>.</p>
    <h3>Deliberate omission</h3>
    <p>A poet can omit a repeated verb. In <b>eu la geam, tu la poartă</b>, the balanced phrases invite us to imagine where each person stands.</p>`, [
    L('Verse', [
      ['vers', 'line of verse'],
      ['strofă', 'stanza'],
      ['rimă', 'rhyme'],
      ['silabă', 'syllable'],
      ['pauză de vers', 'pause at a line break'],
      ['poem', 'poem'],
    ], [
      ['Ultimul vers răstoarnă sensul primei strofe.', 'The last line overturns the meaning of the first stanza.'],
      ['Rima leagă două cuvinte aparent străine.', 'The rhyme links two seemingly unrelated words.'],
      ['O silabă în plus tulbură ritmul regulat.', 'An extra syllable disrupts the regular rhythm.'],
      ['Pauza de vers desparte verbul de subiect.', 'The pause at the line break separates the verb from the subject.'],
      ['Poemul se încheie acolo unde ar începe o întrebare.', 'The poem ends where a question would begin.'],
    ]),
    L('Images', [
      ['metaforă', 'metaphor'],
      ['imagine', 'image'],
      ['umbră', 'shadow', 'shade'],
      ['ecou', 'echo'],
      ['tăcere', 'silence'],
      ['oglindă', 'mirror'],
    ], [
      ['Metafora ferestrei revine sub forma unei oglinzi.', 'The window metaphor returns in the form of a mirror.'],
      ['Umbra casei se întinde peste râu.', 'The shadow of the house stretches across the river.'],
      ['În adânca liniște mai stăruie un ecou.', 'An echo still lingers in the deep quiet.'],
      ['Tăcerea capătă greutatea unui răspuns.', 'Silence takes on the weight of an answer.'],
      ['Imaginea se destramă de îndată ce o numim.', 'The image falls apart as soon as we name it.'],
    ]),
    L('Style', [
      ['repetiție', 'repetition'],
      ['inversiune', 'inversion'],
      ['elipsă', 'ellipsis'],
      ['sonoritate', 'sound quality'],
      ['sobru', 'restrained', 'sombre'],
      ['ambiguitate', 'ambiguity'],
    ], [
      ['Repetiția sugerează o mișcare fără sfârșit.', 'The repetition suggests an endless movement.'],
      ['Inversiunea aduce în prim-plan adjectivul.', 'The inversion brings the adjective to the fore.'],
      ['Elipsa verbului lasă loc ambiguității.', 'The omission of the verb leaves room for ambiguity.'],
      ['Sonoritatea frazei contrastează cu tonul sobru.', 'The sound of the sentence contrasts with the restrained tone.'],
      ['Aș păstra ambiguitatea chiar cu prețul rimei.', 'I would keep the ambiguity even at the cost of the rhyme.'],
    ]),
  ], { title: 'Un vers în minus', lines: [
    ['Mara', 'Ai scos ultimul vers din poem?', 'Did you remove the last line of the poem?'],
    ['Dan', 'Da, explica de ce pleacă femeia.', 'Yes, it explained why the woman leaves.'],
    ['Mara', 'Acum nu știm nici măcar dacă pleacă.', 'Now we do not even know whether she leaves.'],
    ['Dan', 'Ce anume te face să eziți?', 'What makes you hesitate?'],
    ['Mara', 'Pe prag a rămas doar umbra ei.', 'Only her shadow remains on the threshold.'],
    ['Dan', 'Poate că stă de cealaltă parte a ușii.', 'Perhaps she is standing on the other side of the door.'],
    ['Mara', 'Sau poate că a plecat de ani de zile.', 'Or perhaps she left years ago.'],
    ['Dan', 'Tocmai de aceea am scos versul.', 'That is exactly why I removed the line.'],
  ], q: [
    ['What did the deleted line explain?', ['Her reason for leaving', 'The colour of the door', 'The time of day']],
    ['What does Dan value?', ['Multiple readings', 'An exact date', 'A predictable rhyme']],
  ] }),

  U('Memory and legacy', 'Reflect on remembrance and inheritance', `
    <h3>What used to be</h3>
    <p><b>Pe vremuri</b> often introduces a habitual imperfect. A pluperfect such as <b>dispăruse</b> moves further back from that time.</p>
    <h3>What is left to us</h3>
    <p>In <b>ne-au rămas scrisorile</b>, <b>ne</b> marks the people left with something. The letters determine the plural verb.</p>`, [
    L('Remembering', [
      ['memorie', 'memory (faculty)'],
      ['uitare', 'oblivion', 'forgetting'],
      ['evoc', 'I evoke', 'I recall'],
      ['mărturisesc', 'I confess', 'I testify'],
      ['pe vremuri', 'in the old days'],
      ['urmă', 'trace', 'mark'],
    ], [
      ['Memoria păstrează uneori ceea ce am vrea să uităm.', 'Memory sometimes preserves what we would like to forget.'],
      ['Numele ei a căzut pe nedrept în uitare.', 'Her name has been unjustly forgotten.'],
      ['Îmi evocă serile în care citeam pe rând.', 'It reminds me of the evenings when we took turns reading.'],
      ['Mărturisesc că nu mai disting amintirea de fotografie.', 'I confess I can no longer distinguish the memory from the photograph.'],
      ['Pe vremuri, pe aici trecea un drum fără urmă de asfalt.', 'In the old days a road without a trace of asphalt ran through here.'],
    ]),
    L('Heritage', [
      ['patrimoniu', 'heritage'],
      ['arhivă', 'archive'],
      ['restaurare', 'restoration'],
      ['monument', 'monument'],
      ['conservare', 'preservation'],
      ['mărturie orală', 'oral testimony'],
    ], [
      ['Ce includem în patrimoniul unei comunități?', "What do we include in a community's heritage?"],
      ['Arhiva cuprinde și mărturii orale.', 'The archive also contains oral testimonies.'],
      ['Restaurarea monumentului a stârnit controverse.', 'The restoration of the monument stirred controversy.'],
      ['Conservarea presupune uneori să nu intervii.', 'Preservation sometimes means refraining from intervention.'],
      ['Din vechea arhivă ne-au rămas doar scrisorile.', 'Only the letters remain of the old archive.'],
    ]),
    L('Inheritance', [
      ['moștenire', 'inheritance', 'legacy'],
      ['urmaș', 'descendant', 'successor'],
      ['testament', 'will (document)'],
      ['a lăsa în urmă', 'to leave behind'],
      ['a dăinui', 'to endure'],
      ['neprețuit', 'priceless'],
    ], [
      ['Am primit în moștenire o casă și o poveste.', 'I inherited a house and a story.'],
      ['Ce le lăsăm în urmă urmașilor noștri?', 'What do we leave behind for our descendants?'],
      ['În testament nu se pomenește nimic despre caiete.', 'The will makes no mention of the notebooks.'],
      ['Obiceiul a dăinuit mult după dispariția satului.', 'The custom endured long after the village disappeared.'],
      ['Pentru noi, înregistrarea are o valoare neprețuită.', 'For us the recording is priceless.'],
    ]),
  ], { title: 'O voce pe bandă', lines: [
    ['Ana', 'Am găsit o înregistrare cu bunica.', 'I found a recording of Grandma.'],
    ['Ion', 'Cea în care povestește cum a plecat din sat?', 'The one where she describes leaving the village?'],
    ['Ana', 'Nu, aici citește o listă de cumpărături.', 'No, here she reads a shopping list.'],
    ['Ion', 'Și pe asta vrei s-o trimiți la arhivă?', 'And you want to send this one to the archive?'],
    ['Ana', 'Da, fiindcă la jumătate uită că o înregistrăm.', 'Yes, because halfway through she forgets we are recording her.'],
    ['Ion', 'Și începe să vorbească așa cum vorbea acasă?', 'And she starts speaking the way she spoke at home?'],
    ['Ana', 'Exact, până și pe mine mă strigă ca pe vremuri.', 'Exactly, she even calls out to me like she used to.'],
    ['Ion', 'Atunci trimite-le pe amândouă.', 'Then send them both.'],
  ], q: [
    ['What is Grandma reading?', ['A shopping list', 'A will', 'A village history']],
    ['Why preserve this recording?', ['Her natural speech returns', 'It is longer', 'It explains the move']],
  ] }),

  U('Mastery', 'Choose between near synonyms and shift register', `
    <h3>Acknowledging a point</h3>
    <p><b>A admite</b> can grant a point in debate. <b>A recunoaște</b> can also mean recognising a person. <b>A mărturisi</b> suggests a more personal disclosure.</p>
    <h3>A small word with weight</h3>
    <p>In <b>găsim noi o cale</b>, the pronoun after the verb adds reassurance. In <b>știu eu</b>, it can suggest private knowledge. Listen to the tone.</p>`, [
    L('Close meanings', [
      ['a zări', 'to glimpse'],
      ['a privi', 'to look at'],
      ['a contempla', 'to contemplate'],
      ['a sesiza', 'to notice', 'to report'],
      ['a constata', 'to establish', 'to observe'],
      ['a remarca', 'to remark', 'to notice'],
    ], [
      ['Am zărit-o o clipă înainte să dispară în mulțime.', 'I glimpsed her for a moment before she disappeared into the crowd.'],
      ['Privea râul fără să vadă barca.', 'He was looking at the river without seeing the boat.', 'She was watching the river without seeing the boat.'],
      ['Am rămas pe mal să contemplăm apusul.', 'We stayed on the bank to contemplate the sunset.'],
      ['Ai sesizat schimbarea de ton?', 'Did you notice the change in tone?', 'Did you pick up on the change of tone?'],
      ['Am constatat că nimeni nu remarcase lipsa semnăturii.', 'I found that nobody had noticed the missing signature.'],
    ]),
    L('Register', [
      ['a solicita', 'to request'],
      ['a ruga', 'to ask politely'],
      ['a pofti', 'to invite courteously'],
      ['a comunica', 'to communicate'],
      ['a înștiința', 'to notify'],
      ['a se adresa', 'to address someone'],
    ], [
      ['Vă solicităm să ne comunicați decizia în scris.', 'We request that you inform us of your decision in writing.'],
      ['Te rog să-mi dai de veste când ajungi.', 'Please let me know when you arrive.'],
      ['Poftiți înăuntru, vă așteptam.', 'Please come in, we were expecting you.', 'Do come in, I was expecting you.'],
      ['Veți fi înștiințat de îndată ce primim confirmarea.', 'You will be notified as soon as we receive confirmation.', '~Veți fi înștiințată de îndată ce primim confirmarea.'],
      ['Cui ar fi mai potrivit să mă adresez?', 'Who would it be best for me to contact?'],
    ]),
    L('Natural phrasing', [
      ['până la urmă', 'in the end', 'after all'],
      ['cât despre', 'as for'],
      ['de altfel', 'besides', 'in fact'],
      ['cu alte cuvinte', 'in other words'],
      ['măcar', 'at least'],
      ['lasă că', "don't worry (reassurance)"],
    ], [
      ['Până la urmă, găsim noi o cale.', 'We will find a way in the end.'],
      ['Cât despre mine, aș lăsa lucrurile așa.', 'As for me I would leave things as they are.'],
      ['De altfel, nici nu mi-a cerut să intervin.', 'Besides he did not even ask me to intervene.', 'In fact she did not even ask me to intervene.'],
      ['Cu alte cuvinte, n-ai de gând să vii?', 'In other words you are not planning to come?'],
      ['Lasă că ne descurcăm noi, măcar de data asta.', "Don't worry, we will manage at least this time."],
    ]),
  ], { title: 'Ultima scrisoare', lines: [
    ['Dan', 'Cum ți se pare începutul scrisorii mele?', 'What do you think of the beginning of my letter?'],
    ['Irina', '„Vă aduc la cunoștință că am sosit cu bine.”', 'I hereby inform you that I have arrived safely.'],
    ['Dan', 'E ceva greșit în formulare?', 'Is there something wrong with the wording?'],
    ['Irina', 'Depinde. Cui îi scrii?', 'It depends. Who are you writing to?'],
    ['Dan', 'Bunicii. A fost profesoară de română.', 'To Grandma. She taught Romanian.'],
    ['Irina', 'Și ea cum îți scrie ție?', 'And how does she write to you?'],
    ['Dan', '„Ai ajuns, măi băiete?”', 'Did you get there, lad?'],
    ['Irina', 'Atunci cred că ajunge un „Da, bunico, am ajuns”.', 'Then I think a simple yes, Grandma, I made it will do.'],
  ], q: [
    ['What is odd about the opening?', ['It sounds official', 'It is ungrammatical', 'It is too familiar']],
    ["What guides Irina's suggestion?", ["Grandma's own tone", 'The price of postage', 'A spelling rule']],
  ] }),
);

Object.assign(C.gloss, {
  'garanții': 'guarantees', 'schimbul': 'the exchange', 'sprijinului': 'of the support',
  'vrut': 'wanted', 'spună': 'say', 'pornit': 'started', 'falsă': 'false',
  'degrabă': 'soon (mai degrabă = rather)', 'ezită': 'hesitates', 'situația': 'the situation', 'ironiei': 'of irony',
  'el': 'he', 'ne-a': 'us (past)', 'ceară': 'ask for', 'părerea': 'the opinion',
  'probleme': 'problems', 'neglijat': 'neglected', 'rezultatul': 'the result', 'surprinzător': 'surprising',
  'efectul': 'the effect', 'rezumatul': 'the summary', 'anticipează': 'anticipates', 'concluziile': 'the conclusions',
  'le': 'them/to them', 'detalia': 'detail', 'formulez': 'I formulate', 'ipoteza': 'the hypothesis',
  'lucru': 'work', 'metodologia': 'the methodology', 'obiectul': 'the object', 'unei': 'of a',
  'secțiuni': 'sections', 'distincte': 'distinct', 'analiză': 'analysis', 'brute': 'raw',
  'secțiunea': 'the section', 'următoare': 'following', 'reia': 'revisits', 'distincția': 'the distinction',
  'eșantionul': 'the sample', 'evităm': 'we avoid', 'generalizările': 'generalisations', 'urmare': 'consequence',
  'relația': 'the relationship', 'cauzală': 'causal', 'pertinentă': 'relevant', 'raport': 'report/relation',
  'obiectivul': 'the objective', 'declarat': 'declared', 'întâi': 'first', 'analizată': 'analysed',
  'citatul': 'the quote', 'context': 'context', 'referința': 'the reference', 'trimite': 'sends/refers',
  'ulterioară': 'later', 'lucrarea': 'the work', 'indic': 'I indicate', 'note': 'notes',
  'subsol': 'foot of page/basement', 'atribuie': 'attribute', 'pasajul': 'the passage', 'autori': 'authors',
  'diferiți': 'different', 'mandatul': 'the mandate', 'redusă': 'reduced', 'clauza': 'the clause',
  'obligă': 'binds', 'ambele': 'both', 'egală': 'equal', 'negocierile': 'the negotiations',
  'reluate': 'resumed', 'inițiativa': 'the initiative', 'celeilalte': 'of the other', 'numai': 'only',
  'modifică': 'changes', 'nuanța': 'qualify', 'reticența': 'the reluctance', 'relua': 'resume',
  'discuția': 'the discussion', 'rugăm': 'we ask', 'reconsiderați': 'you reconsider', 'evitat': 'avoided',
  'categoric': 'categorical', 'ieși': 'leave/break out', 'dispuși': 'willing', 'cedăm': 'we yield',
  'datei': 'of the date', 'înțelegerea': 'the understanding', 'concesii': 'concessions', 'reciproce': 'reciprocal',
  'oferiți': 'you offer', 'valabil': 'valid', 'semnare': 'signing', 'procurorul': 'the prosecutor',
  'prezentat': 'presented', 'acuzațiile': 'the charges', 'publică': 'public', 'inculpatul': 'the defendant',
  'audierea': 'the hearing', 'unui': 'of a', 'doilea': 'second', 'apărarea': 'the defence',
  'contestă': 'disputes', 'audierilor': 'of hearings', 'acuzația': 'the accusation', 'întemeiază': 'bases',
  'suspendată': 'suspended', 'apărării': 'of the defence', 'cărui': 'whose', 'lipsea': 'was missing',
  'plecase': 'had left', 'mărturia': 'the testimony', 'expertiza': 'the assessment', 'lămurit': 'clarified',
  'împrejurările': 'the circumstances', 'proba': 'the evidence', 'fusese': 'had been', 'obținută': 'obtained',
  'împrejurări': 'circumstances', 'declarația': 'the statement', 'pronunțat': 'pronounced', 'sentința': 'the judgment',
  'inculpatului': 'of the defendant', 'achitarea': 'the acquittal', 'probe': 'evidence', 'definitivă': 'final',
  'motivarea': 'the reasoning', 'înlăturată': 'removed', 'diversitatea': 'the diversity', 'populației': 'of the population',
  'modificat': 'changed', 'rând': 'turn/row', 'măsurătorile': 'the measurements', 'repetate': 'repeated',
  'indică': 'indicate', 'constantă': 'constant', 'procedura': 'the procedure', 'descrisă': 'described',
  'suficient': 'sufficiently', 'clar': 'clearly', 'reprodusă': 'reproduced', 'reușit': 'managed',
  'inițial': 'initial', 'cauzalitatea': 'causation', 'afirma': 'state', 'persistă': 'persists',
  'observație': 'observation', 'infirma': 'disprove', 'explicația': 'the explanation', 'plauzibilă': 'plausible',
  'incompletă': 'incomplete', 'simplă': 'mere', 'află': 'is located/finds out', 'limita': 'the limit',
  'inferența': 'the inference', 'depășește': 'exceeds', 'permit': 'allow', 'teoria': 'the theory',
  'revizuirii': 'to revision', 'provizoratul': 'the provisional state', 'confirmă': 'confirms', 'scoală': 'gets up',
  'dimineață': 'morning', 'graba': 'haste', 'strică': 'spoils', 'treaba': 'the job',
  'socoteala': 'the calculation', 'potrivește': 'matches', 'vorba': 'the word', 'dulce': 'sweet',
  'zicala': 'the saying', 'amintește': 'reminds', 'răbdarea': 'the patience', 'bunicii': 'of grandmother',
  'plată': 'payment', 'sărit': 'jumped', 'inima': 'the heart', 'piept': 'chest',
  'ușurați': 'relieved', 'i-am': 'I/we (past) to him/her', 'duc': 'I carry', 'dorul': 'the longing',
  'ace': 'needles', 'toată': 'whole', 'dus': 'taken/led', 'nas': 'nose',
  'întregi': 'whole', 'detaliu': 'detail', 'l-a': 'him (past)', 'gol': 'empty/bare',
  'băteam': 'was beating', 'câmpii': 'the fields (bat câmpii = talk nonsense)', 'ne-am': 'we (reflexive past)', 'seama': 'account (a-și da seama = realise)',
  'trăsese': 'had pulled', 'sfoară': 'string', 'știam': 'I/we knew', 'spuneam': 'I/we said',
  'vrei': 'you want', 'terminat': 'finished', 'stă': 'lives/stays', 'kilometri': 'kilometres',
  'bune': 'good (pe bune = seriously)', 'vii': 'you come', 'habar': 'idea', 'n-am': 'I do not have',
  'dat-o': 'gave it', 'bară': 'bar', 'găsim': 'we find', 'zău': 'really',
  'aduci': 'you bring', 'aminte': 'recollection', 'nici': 'not even', 'răstoarnă': 'overturns',
  'primei': 'of the first', 'strofe': 'stanzas', 'rima': 'the rhyme', 'leagă': 'links',
  'cuvinte': 'words', 'aparent': 'seemingly', 'străine': 'foreign/unrelated', 'plus': 'extra',
  'tulbură': 'disturbs', 'regulat': 'regular', 'pauza': 'the pause', 'desparte': 'separates',
  'verbul': 'the verb', 'subiect': 'subject', 'poemul': 'the poem', 'încheie': 'ends',
  'metafora': 'the metaphor', 'ferestrei': 'of the window', 'forma': 'the form', 'oglinzi': 'mirrors',
  'umbra': 'the shadow', 'casei': 'of the house', 'întinde': 'stretches', 'adânca': 'the deep',
  'liniște': 'silence', 'stăruie': 'lingers', 'greutatea': 'the weight', 'imaginea': 'the image',
  'destramă': 'unravels', 'îndată': 'immediately', 'numim': 'we name', 'repetiția': 'the repetition',
  'sfârșit': 'end', 'inversiunea': 'the inversion', 'prim-plan': 'foreground', 'adjectivul': 'the adjective',
  'elipsa': 'the ellipsis', 'verbului': 'of the verb', 'ambiguității': 'to ambiguity', 'sonoritatea': 'the sound',
  'contrastează': 'contrasts', 'ambiguitatea': 'the ambiguity', 'rimei': 'of the rhyme', 'memoria': 'memory',
  'uneori': 'sometimes', 'uităm': 'we forget', 'numele': 'the name', 'evocă': 'evokes',
  'serile': 'the evenings', 'citeam': 'I/we read (past)', 'disting': 'I distinguish', 'amintirea': 'the memory',
  'fotografie': 'photograph', 'vremuri': 'times', 'trecea': 'used to pass', 'asfalt': 'asphalt',
  'includem': 'we include', 'patrimoniul': 'the heritage', 'comunități': 'communities/of a community', 'arhiva': 'the archive',
  'cuprinde': 'contains', 'mărturii': 'testimonies', 'orale': 'oral', 'restaurarea': 'the restoration',
  'monumentului': 'of the monument', 'controverse': 'controversies', 'conservarea': 'preservation', 'intervii': 'you intervene',
  'vechea': 'the old', 'ne-au': 'us (they did)', 'scrisorile': 'the letters', 'lăsăm': 'we leave',
  'urmașilor': 'to descendants', 'noștri': 'our', 'pomenește': 'mentions', 'caiete': 'notebooks',
  'dăinuit': 'endured', 'dispariția': 'the disappearance', 'înregistrarea': 'the recording', 'neprețuită': 'priceless',
  'zărit-o': 'glimpsed her', 'clipă': 'moment', 'dispară': 'disappear', 'mulțime': 'crowd',
  'privea': 'was watching', 'râul': 'the river', 'vadă': 'see', 'barca': 'the boat',
  'mal': 'bank/shore', 'contemplăm': 'we contemplate', 'apusul': 'the sunset', 'sesizat': 'noticed',
  'constatat': 'established', 'remarcase': 'had noticed', 'semnăturii': 'of the signature', 'solicităm': 'we request',
  'comunicați': 'you communicate', 'dai': 'you give', 'veste': 'news', 'ajungi': 'you arrive',
  'poftiți': 'please come/here you are', 'înăuntru': 'inside', 'așteptam': 'I/we were waiting', 'veți': 'you will',
  'înștiințat': 'notified', 'confirmarea': 'the confirmation', 'adresez': 'I address', 'cale': 'way',
  'lucrurile': 'the things', 'așa': 'so/like that', 'altfel': 'otherwise', 'intervin': 'I intervene',
  'alte': 'other', 'n-ai': 'you do not have', 'descurcăm': 'we manage', 'data': 'the date/time',
});
})();
