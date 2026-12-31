// OpenFluent: Bosnian course, part 5 (CEFR C1). Adds units 41–50, each with three lessons, tips and a story.
// Same formats as bs.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.bs;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Leadership', 'Managing people, meetings and decisions', `
    <h3>While doing: -ći</h3>
    <p>The present adverb ends in <b>-ći</b> and means “while doing”: <b>radeći</b> (while working), <b>slušajući</b> (while listening). It does not change: <b>Slušajući tim, naučila je mnogo.</b></p>
    <h3>Having done: -vši</h3>
    <p>The past adverb ends in <b>-vši</b> and belongs to written style: <b>završivši sastanak</b> (having finished the meeting). In speech, say <b>kad je završila sastanak</b>.</p>
    <h3>Meeting language</h3>
    <p><b>dnevni red</b> (agenda), <b>voditi zapisnik</b> (to take the minutes), <b>predsjedavati sastanku</b> (to chair a meeting, + dative), <b>donijeti odluku</b> (to make a decision).</p>`, [
    L('Managing people', [
      ['rukovodilac', 'manager / executive / head', 'manager', 'executive', 'head'],
      ['tim', 'team'],
      ['delegirati', 'to delegate'],
      ['motivisati', 'to motivate'],
      ['povjerenje', 'trust / confidence', 'trust', 'confidence'],
      ['autoritet', 'authority'],
    ], [
      ['Dobar rukovodilac sluša svoj tim.', 'A good manager listens to their team.', 'A good manager listens to his team.', 'A good manager listens to her team.', 'A good leader listens to the team.', 'A good manager listens to the team.'],
      ['Moraš naučiti delegirati zadatke.', 'You have to learn to delegate tasks.', 'You must learn to delegate tasks.', 'You need to learn to delegate tasks.'],
      ['Kako motivisati ljude bez novca?', 'How do you motivate people without money?', 'How can you motivate people without money?', 'How to motivate people without money?'],
      ['Povjerenje se gradi godinama, a gubi u sekundi.', 'Trust is built over years and lost in a second.', 'Trust takes years to build and a second to lose.', 'Trust is built over years and lost in seconds.'],
      ['Autoritet se ne nameće, nego zaslužuje.', 'Authority is not imposed, it is earned.', 'Authority is earned, not imposed.'],
    ]),
    L('Meetings', [
      ['dnevni red', 'agenda'],
      ['zapisnik', 'minutes (of a meeting) / record', 'minutes', 'record'],
      ['predsjedavati', 'to chair / to preside', 'to chair', 'to preside'],
      ['prijedlog', 'proposal / suggestion', 'proposal', 'suggestion', 'motion'],
      ['glasati', 'to vote'],
      ['odgoditi', 'to postpone / to put off', 'to postpone', 'to put off', 'to delay', 'to adjourn'],
    ], [
      ['Šta je danas na dnevnom redu?', 'What is on the agenda today?', "What is on today's agenda?"],
      ['Ko vodi zapisnik?', 'Who is taking the minutes?', 'Who is keeping the minutes?', 'Who takes the minutes?'],
      ['Sastanku će predsjedavati direktorica.', 'The director will chair the meeting.', 'The meeting will be chaired by the director.', 'The director will preside over the meeting.'],
      ['Vaš prijedlog je prihvaćen jednoglasno.', 'Your proposal was accepted unanimously.', 'Your proposal has been accepted unanimously.', 'Your proposal was adopted unanimously.'],
      ['Predlažem da glasanje odgodimo do ponedjeljka.', 'I propose that we postpone the vote until Monday.', 'I suggest we postpone the vote until Monday.', 'I suggest that we postpone the vote until Monday.', '=Predlažem da odgodimo glasanje do ponedjeljka.'],
      ['Ko je glasao protiv?', 'Who voted against?', 'Who voted against it?'],
    ]),
    L('Making decisions', [
      ['odluka', 'decision'],
      ['procijeniti', 'to assess / to estimate / to evaluate', 'to assess', 'to estimate', 'to evaluate'],
      ['prioritet', 'priority'],
      ['dilema', 'dilemma'],
      ['oklijevati', 'to hesitate'],
      ['snositi', 'to bear (costs, responsibility)', 'to bear', 'to carry', 'to take'],
    ], [
      ['Donijeli smo tešku odluku.', 'We made a difficult decision.', 'We have made a difficult decision.', 'We made a hard decision.', 'We have made a hard decision.'],
      ['Prvo moramo procijeniti rizike.', 'First we must assess the risks.', 'First we have to assess the risks.', 'We must assess the risks first.', 'First we need to assess the risks.'],
      ['Sigurnost radnika je naš prioritet.', 'Worker safety is our priority.', 'The safety of the workers is our priority.', "Workers' safety is our priority."],
      ['Pred nama je ozbiljna dilema.', 'We face a serious dilemma.', 'We are facing a serious dilemma.', 'A serious dilemma lies before us.'],
      ['Ne oklijevaj, vrijeme ističe.', 'Do not hesitate, time is running out.'],
      ['Odgovornost za neuspjeh snosit ću ja.', 'I will bear the responsibility for the failure.', 'I will take responsibility for the failure.', 'I will bear responsibility for failure.', '~Ja ću snositi odgovornost za neuspjeh.'],
    ]),
  ], { title: 'Kriza u firmi', lines: [
    ['Direktorica', 'Hvala što ste došli. Na dnevnom redu je samo jedna tačka: veliki kupac nas napušta.', 'Thank you for coming. There is only one item on the agenda: a big customer is leaving us.'],
    ['Jasmin', 'Koliko to znači za nas?', 'How much does that mean for us?'],
    ['Direktorica', 'Trideset posto prihoda. Moramo procijeniti šta možemo uraditi.', 'Thirty per cent of our revenue. We must assess what we can do.'],
    ['Amila', 'Predlažem da ne otpuštamo ljude. Bolje je smanjiti troškove na drugim mjestima.', 'I propose that we do not lay people off. It is better to cut costs elsewhere.'],
    ['Jasmin', 'Slažem se. Ako izgubimo dobre radnike, izgubit ćemo i povjerenje tima.', 'I agree. If we lose good workers, we will also lose the trust of the team.'],
    ['Direktorica', 'U redu. Amila, možete li do petka pripremiti plan štednje?', 'All right. Amila, can you prepare a savings plan by Friday?'],
    ['Amila', 'Mogu. A Jasmin bi mogao tražiti nove kupce u regiji.', 'I can. And Jasmin could look for new customers in the region.'],
    ['Direktorica', 'Dogovoreno. Odgovornost za odluku snosim ja. Glasajmo.', 'Agreed. I take responsibility for the decision. Let us vote.'],
  ], q: [['What is the problem?', ['A big customer is leaving', 'The office is closing', 'The director is retiring']], ['What does Amila propose?', ['Not laying people off and cutting costs elsewhere', 'Firing half the team', 'Raising prices']], ['What will Jasmin do?', ['Look for new customers in the region', 'Prepare the savings plan', 'Chair the next meeting']]] }),

  U('Persuasion', 'Arguing a case, rhetoric and conceding a point', `
    <h3>Although: iako, mada</h3>
    <p><b>iako</b> and <b>mada</b> = although: <b>Iako je bio umoran, ipak je došao.</b> <b>ipak</b> in the main clause means “still, nevertheless”.</p>
    <h3>Admittedly</h3>
    <p><b>doduše</b> concedes a point in the middle of a sentence: <b>Plan je, doduše, skup, ali je dobar.</b> Similar: <b>istina je da…</b> (it is true that…), <b>priznajem da…</b> (I admit that…).</p>
    <h3>Appealing</h3>
    <p><b>apelovati na</b> + accusative: <b>Apelujemo na građane da…</b> (we appeal to the citizens to…). Formal speeches love <b>poštovani</b> (dear, respected): <b>Poštovani građani!</b></p>`, [
    L('Making a case', [
      ['uvjerljiv', 'convincing / persuasive', 'convincing', 'persuasive'],
      ['obrazložiti', 'to justify / to give reasons for', 'to justify', 'to give reasons for', 'to explain'],
      ['teza', 'thesis / argument', 'thesis', 'argument'],
      ['potkrijepiti', 'to back up / to support (with evidence)', 'to back up', 'to support', 'to substantiate'],
      ['nepobitan', 'irrefutable / undeniable', 'irrefutable', 'undeniable', 'indisputable'],
      ['apelovati', 'to appeal / to call on', 'to appeal', 'to call on'],
    ], [
      ['Njen govor bio je izuzetno uvjerljiv.', 'Her speech was extremely convincing.', 'Her speech was exceptionally convincing.', 'Her speech was extremely persuasive.'],
      ['Molim vas da obrazložite svoj prijedlog.', 'Please explain the reasons for your proposal.', 'Please justify your proposal.', 'I ask you to justify your proposal.'],
      ['Vaša teza nije potkrijepljena podacima.', 'Your thesis is not backed up by data.', 'Your argument is not supported by data.', 'Your thesis is not supported by data.'],
      ['Dokazi su nepobitni.', 'The evidence is irrefutable.', 'The evidence is undeniable.', 'The proof is irrefutable.'],
      ['Apelujemo na sve građane da glasaju.', 'We appeal to all citizens to vote.', 'We are appealing to all citizens to vote.', 'We call on all citizens to vote.'],
    ]),
    L('Rhetoric', [
      ['govor', 'speech'],
      ['retorika', 'rhetoric'],
      ['govornik', 'speaker / orator', 'speaker', 'orator'],
      ['naglasiti', 'to emphasise / to stress', 'to emphasise', 'to emphasize', 'to stress'],
      ['slušalac', 'listener'],
      ['manipulacija', 'manipulation'],
    ], [
      ['Održao je govor bez papira.', 'He gave a speech without notes.', 'He gave the speech without any notes.', 'He delivered a speech without notes.'],
      ['Iza lijepe retorike nema sadržaja.', 'There is no substance behind the fine rhetoric.', 'Behind the nice rhetoric there is no content.', 'There is nothing behind the beautiful rhetoric.'],
      ['Dobar govornik zna kada treba šutjeti.', 'A good speaker knows when to be silent.', 'A good speaker knows when to keep quiet.', 'A good orator knows when to be silent.'],
      ['Želim naglasiti samo jednu stvar.', 'I want to stress just one thing.', 'I would like to emphasise only one thing.', 'I want to emphasize just one thing.', 'I want to stress only one thing.'],
      ['Pažnja slušalaca traje dvadesetak minuta.', "The listeners' attention lasts about twenty minutes.", 'The attention of the listeners lasts around twenty minutes.', 'Listeners can pay attention for about twenty minutes.'],
      ['To nije uvjeravanje, to je manipulacija.', 'That is not persuasion, that is manipulation.', 'It is not persuasion, it is manipulation.'],
    ]),
    L('Conceding', [
      ['priznati', 'to admit / to recognise', 'to admit', 'to recognise', 'to recognize', 'to acknowledge'],
      ['ustupak', 'concession'],
      ['doduše', 'admittedly / it is true', 'admittedly', 'it is true', 'true'],
      ['ipak', 'still / nevertheless / after all', 'still', 'nevertheless', 'after all', 'yet'],
      ['iako', 'although / even though', 'although', 'even though', 'though'],
      ['opravdan', 'justified'],
    ], [
      ['Moram priznati da ste u pravu.', 'I must admit that you are right.', 'I have to admit you are right.', 'I must admit you are right.'],
      ['Spremni smo na ustupke.', 'We are ready to make concessions.', 'We are prepared to make concessions.', 'We are willing to make concessions.'],
      ['Plan je, doduše, skup, ali je dobar.', 'The plan is admittedly expensive, but it is good.', 'Admittedly, the plan is expensive, but it is good.', 'True, the plan is expensive, but it is good.'],
      ['Iako je bio umoran, ipak je došao.', 'Although he was tired, he still came.', 'Even though he was tired, he came anyway.', 'Although he was tired, he came nevertheless.', '~Iako je bila umorna, ipak je došla.'],
      ['Vaša kritika je djelimično opravdana.', 'Your criticism is partly justified.', 'Your criticism is partially justified.'],
    ]),
  ], { title: 'Sjednica općinskog vijeća', lines: [
    ['Vijećnik', 'Poštovani, park u našoj mahali je jedino zeleno mjesto za djecu. Ne smijemo ga prodati.', 'Ladies and gentlemen, the park in our neighbourhood is the only green space for children. We must not sell it.'],
    ['Načelnik', 'Razumijem emocije, ali investitor nudi tri miliona maraka. Taj novac nam treba za školu.', 'I understand the emotions, but the investor is offering three million marks. We need that money for the school.'],
    ['Vijećnica', 'Vaša teza nije potkrijepljena podacima. Škola je već u budžetu za sljedeću godinu.', 'Your argument is not backed up by data. The school is already in next year\'s budget.'],
    ['Načelnik', 'Moram priznati da je to tačno. Ali budžet nije dovoljan za novu salu.', 'I must admit that is true. But the budget is not enough for a new sports hall.'],
    ['Vijećnik', 'Onda tražimo donatore, a ne prodajemo ono što je zajedničko.', 'Then we look for donors, rather than selling what belongs to everyone.'],
    ['Vijećnica', 'Želim naglasiti još jednu stvar: dvije hiljade građana potpisalo je peticiju.', 'I want to stress one more thing: two thousand citizens have signed a petition.'],
    ['Načelnik', 'Dobro. Spreman sam na ustupak. Odgodimo prodaju i napravimo javnu raspravu.', 'All right. I am ready to make a concession. Let us postpone the sale and hold a public debate.'],
    ['Vijećnik', 'To je, doduše, samo prvi korak, ali je dobar korak.', 'That is admittedly only a first step, but it is a good step.'],
  ], q: [['What does the investor want to buy?', ['The park', 'The school', 'The town hall']], ['How many citizens signed the petition?', ['Two thousand', 'Three thousand', 'Two hundred']], ['What does the mayor agree to?', ['Postpone the sale and hold a public debate', 'Sell the park immediately', 'Build a new park']]] }),

  U('Law and the state', 'Bureaucracy, regulations and official language', `
    <h3>Official style</h3>
    <p>Official texts prefer nouns and the passive: <b>Zahtjev se odbija</b> (the request is rejected), <b>Potrebno je dostaviti…</b> (it is necessary to submit…). Everyday speech says <b>Morate donijeti…</b>.</p>
    <h3>Pursuant to</h3>
    <p><b>shodno</b> + dative and <b>u skladu sa</b> + instrumental = in accordance with: <b>shodno članu pet</b>, <b>u skladu sa zakonom</b>.</p>
    <h3>Three languages, two alphabets</h3>
    <p>In Bosnia and Herzegovina, Bosnian, Croatian and Serbian are all official, in both Latin and Cyrillic script. Forms and signs are often printed in all of them.</p>`, [
    L('Bureaucracy', [
      ['šalter', 'counter / window (in an office)', 'counter', 'window', 'desk'],
      ['obrazac', 'form / pattern', 'form', 'pattern'],
      ['pečat', 'stamp / seal', 'stamp', 'seal'],
      ['ovjeriti', 'to certify / to authenticate', 'to certify', 'to authenticate', 'to notarise'],
      ['rok', 'deadline / time limit / term', 'deadline', 'time limit', 'term'],
      ['nadležan', 'responsible / competent (authority)', 'responsible', 'competent', 'relevant'],
    ], [
      ['Čekala sam na šalteru dva sata.', 'I waited at the counter for two hours.', 'I waited at the window for two hours.', '~Čekao sam na šalteru dva sata.'],
      ['Popunite ovaj obrazac štampanim slovima.', 'Fill in this form in block capitals.', 'Fill in this form in capital letters.', 'Fill out this form in block letters.', 'Fill in this form in block letters.'],
      ['Bez pečata dokument ne vrijedi.', 'Without a stamp the document is not valid.', 'The document is not valid without a stamp.'],
      ['Kopiju diplome morate ovjeriti kod notara.', 'You must have a copy of your diploma certified by a notary.', 'You have to get the copy of the diploma certified by a notary.', 'You must certify a copy of the diploma with a notary.'],
      ['Rok za predaju je petnaesti mart.', 'The deadline for submission is the fifteenth of March.', 'The deadline for submission is March fifteenth.', 'The submission deadline is the fifteenth of March.'],
      ['Obratite se nadležnom organu.', 'Contact the competent authority.', 'Contact the relevant authority.', 'Apply to the relevant authority.', 'Turn to the responsible authority.'],
    ]),
    L('Rules and regulations', [
      ['propis', 'regulation / rule', 'regulation', 'rule'],
      ['pravilnik', 'rulebook / regulations', 'rulebook', 'regulations', 'rules'],
      ['stupiti na snagu', 'to come into force / to take effect', 'to come into force', 'to take effect', 'to come into effect'],
      ['primjenjivati', 'to apply / to implement', 'to apply', 'to implement', 'to enforce'],
      ['izuzetak', 'exception'],
      ['kršiti', 'to break / to violate', 'to break', 'to violate', 'to breach'],
    ], [
      ['Novi propisi stupaju na snagu od januara.', 'The new regulations come into force in January.', 'The new regulations take effect from January.', 'The new regulations come into effect in January.', 'The new regulations come into force from January.'],
      ['Prema pravilniku, to nije dozvoljeno.', 'According to the rules, that is not allowed.', 'According to the regulations, that is not permitted.', 'Under the rulebook, that is not allowed.'],
      ['Zakon se ne primjenjuje jednako na sve.', 'The law is not applied equally to everyone.', 'The law does not apply equally to all.', 'The law is not applied equally to all.'],
      ['Nema izuzetka od ovog pravila.', 'There is no exception to this rule.'],
      ['Firma je godinama kršila propise.', 'The company violated the regulations for years.', 'The company broke the rules for years.', 'The company had been breaking the regulations for years.', '=Firma je kršila propise godinama.'],
    ]),
    L('Official language', [
      ['službeni', 'official'],
      ['nadležnost', 'jurisdiction / competence / remit', 'jurisdiction', 'competence', 'remit', 'responsibility'],
      ['shodno', 'pursuant to / in accordance with', 'pursuant to', 'in accordance with', 'under'],
      ['dostaviti', 'to submit / to deliver / to provide', 'to submit', 'to deliver', 'to provide'],
      ['podnosilac', 'applicant / submitter', 'applicant', 'submitter'],
      ['naveden', 'stated / mentioned / listed', 'stated', 'mentioned', 'listed', 'given'],
    ], [
      ['Službeni jezici u Bosni i Hercegovini su bosanski, hrvatski i srpski.', 'The official languages in Bosnia and Herzegovina are Bosnian, Croatian and Serbian.', 'The official languages of Bosnia and Herzegovina are Bosnian, Croatian and Serbian.'],
      ['To nije u našoj nadležnosti.', 'That is not within our jurisdiction.', 'That is outside our competence.', 'That is not our responsibility.', 'That does not fall under our jurisdiction.'],
      ['Shodno članu pet, zahtjev se odbija.', 'Pursuant to Article five, the request is rejected.', 'In accordance with Article five, the application is rejected.', 'Under Article five, the request is denied.'],
      ['Dokumente je potrebno dostaviti lično.', 'The documents must be submitted in person.', 'Documents must be delivered in person.', 'The documents need to be submitted in person.'],
      ['Podnosilac zahtjeva mora biti punoljetan.', 'The applicant must be of age.', 'The applicant must be an adult.', 'The applicant must be over eighteen.'],
      ['Navedeni podaci su tačni.', 'The data stated are correct.', 'The information given is correct.', 'The stated information is accurate.', 'The data listed are accurate.'],
    ]),
  ], { title: 'Nova lična karta', lines: [
    ['Službenica', 'Sljedeći! Izvolite.', 'Next! Go ahead.'],
    ['Edina', 'Dobar dan. Trebam novu ličnu kartu, stara mi ističe za sedmicu.', 'Good afternoon. I need a new identity card, my old one expires in a week.'],
    ['Službenica', 'Imate li uvjerenje o prebivalištu i uplatnicu?', 'Do you have a certificate of residence and a payment slip?'],
    ['Edina', 'Uvjerenje imam. Uplatnicu nisam znala da trebam.', 'I have the certificate. I did not know I needed a payment slip.'],
    ['Službenica', 'Shodno pravilniku, bez dokaza o uplati ne možemo primiti zahtjev.', 'Under the regulations, we cannot accept the application without proof of payment.'],
    ['Edina', 'A gdje mogu uplatiti?', 'And where can I pay?'],
    ['Službenica', 'U pošti preko puta. Ali požurite, šalter radi do petnaest sati.', 'At the post office across the street. But hurry, the counter is open until three o\'clock.'],
    ['Edina', 'Hvala. Vraćam se za deset minuta, sačuvajte mi mjesto!', 'Thank you. I will be back in ten minutes, keep my place!'],
  ], q: [['What does Edina need?', ['A new identity card', 'A passport', 'A driving licence']], ['What is missing?', ['Proof of payment', 'A photo', 'The certificate of residence']], ['Until when is the counter open?', ['Three o\'clock', 'Five o\'clock', 'Noon']]] }),

  U('The mind', 'Psychology, emotions and behaviour', `
    <h3>Feelings in the genitive</h3>
    <p>Some feelings take the person in the accusative and the cause in the genitive: <b>Sram me je</b> (I am ashamed), <b>Strah me je mraka</b> (I am afraid of the dark), <b>Sram me je onoga što sam rekao.</b></p>
    <h3>Lacking</h3>
    <p><b>nedostajati</b> + dative + genitive: <b>Nedostaje joj samopouzdanja</b> (she lacks self-confidence). It also means “to miss”: <b>Nedostaješ mi</b> (I miss you).</p>
    <h3>Seeming</h3>
    <p><b>djelovati</b> (to seem, to come across) + adverb: <b>Djeluje suzdržano.</b> <b>Izgledati</b> is about looks: <b>Izgleda umorno.</b></p>`, [
    L('Emotions', [
      ['osjećaj', 'feeling / sense', 'feeling', 'sense'],
      ['tjeskoba', 'anxiety / unease', 'anxiety', 'unease'],
      ['zavist', 'envy'],
      ['sram', 'shame'],
      ['olakšanje', 'relief'],
      ['samopouzdanje', 'self-confidence', 'self-esteem', 'confidence'],
    ], [
      ['Imam osjećaj da me niko ne sluša.', 'I have the feeling that nobody is listening to me.', 'I feel that nobody listens to me.', 'I have a feeling that no one listens to me.', 'I have the feeling that no one is listening to me.'],
      ['Tjeskoba ga prati od djetinjstva.', 'Anxiety has followed him since childhood.', 'He has suffered from anxiety since childhood.', 'Anxiety has been with him since childhood.'],
      ['Zavist je loš savjetnik.', 'Envy is a bad counsellor.', 'Envy is a poor adviser.', 'Envy is a bad advisor.'],
      ['Sram me je onoga što sam rekao.', 'I am ashamed of what I said.', '~Sram me je onoga što sam rekla.'],
      ['Osjetila sam ogromno olakšanje.', 'I felt enormous relief.', 'I felt huge relief.', 'I felt a huge relief.', '~Osjetio sam ogromno olakšanje.'],
      ['Nedostaje joj samopouzdanja.', 'She lacks self-confidence.', 'She is lacking in self-confidence.', 'She lacks confidence.'],
    ]),
    L('Thinking', [
      ['svijest', 'consciousness / awareness', 'consciousness', 'awareness'],
      ['pamćenje', 'memory (ability)', 'memory'],
      ['razmišljati', 'to think / to reflect / to consider', 'to think', 'to reflect', 'to consider'],
      ['predrasuda', 'prejudice'],
      ['podsvijest', 'the subconscious / subconscious', 'the subconscious', 'subconscious'],
      ['pažnja', 'attention / care', 'attention', 'care'],
    ], [
      ['Svijest o problemu je prvi korak.', 'Awareness of the problem is the first step.', 'Being aware of the problem is the first step.'],
      ['Pamćenje mi više nije kao nekad.', 'My memory is not what it used to be.', 'My memory is not like it used to be.', 'My memory is not as good as it used to be.'],
      ['Razmišljam o onome što si mi rekao.', 'I am thinking about what you told me.', 'I am thinking about what you said to me.', '~Razmišljam o onome što si mi rekla.'],
      ['Svi imamo predrasude, samo ih neki priznaju.', 'We all have prejudices, only some admit them.', 'Everyone has prejudices, only some admit them.', 'We all have prejudices, but only some of us admit them.'],
      ['Snovi otkrivaju šta je u podsvijesti.', 'Dreams reveal what is in the subconscious.', 'Dreams show what is in the subconscious.'],
      ['Mobiteli nam kradu pažnju.', 'Mobile phones steal our attention.', 'Phones steal our attention.'],
    ]),
    L('Behaviour', [
      ['ponašanje', 'behaviour / behavior / conduct', 'behaviour', 'behavior', 'conduct'],
      ['reagovati', 'to react / to respond', 'to react', 'to respond'],
      ['impulzivan', 'impulsive'],
      ['suzdržan', 'reserved / restrained', 'reserved', 'restrained'],
      ['ličnost', 'personality / person / figure', 'personality', 'person', 'figure'],
      ['introvertan', 'introverted / introvert', 'introverted', 'introvert'],
    ], [
      ['Njegovo ponašanje je neprihvatljivo.', 'His behaviour is unacceptable.'],
      ['Kako si reagovala kad si čula vijest?', 'How did you react when you heard the news?', '~Kako si reagovao kad si čuo vijest?'],
      ['Ne donosi impulzivne odluke.', 'Do not make impulsive decisions.'],
      ['Na prvi pogled djeluje suzdržano.', 'At first glance he seems reserved.', 'At first sight she seems reserved.', 'At first glance she seems reserved.', 'At first sight he seems reserved.'],
      ['Ima jaku ličnost.', 'She has a strong personality.', 'He has a strong personality.'],
      ['Introvertni ljudi trebaju vrijeme za sebe.', 'Introverted people need time for themselves.', 'Introverts need time to themselves.', 'Introverted people need time alone.'],
    ]),
  ], { title: 'Kod psihologinje', lines: [
    ['Psihologinja', 'Kako ste se osjećali ove sedmice?', 'How have you felt this week?'],
    ['Adis', 'Bolje. Ali i dalje imam tjeskobu prije sastanaka.', 'Better. But I still feel anxious before meetings.'],
    ['Psihologinja', 'Šta tačno mislite u tim trenucima?', 'What exactly do you think in those moments?'],
    ['Adis', 'Da će svi primijetiti da ne znam dovoljno. Da sam prevarant.', 'That everyone will notice that I do not know enough. That I am a fraud.'],
    ['Psihologinja', 'A da li vam je iko ikada to rekao?', 'And has anyone ever told you that?'],
    ['Adis', 'Nije. Naprotiv, šef me stalno hvali.', 'No. On the contrary, my boss praises me all the time.'],
    ['Psihologinja', 'Vidite? Osjećaj nije činjenica. Zapišite svaki put kad vas neko pohvali.', 'You see? A feeling is not a fact. Write down every time someone praises you.'],
    ['Adis', 'Pokušat ću. Već sada osjećam malo olakšanje.', 'I will try. I already feel a little relief.'],
  ], q: [['When does Adis feel anxious?', ['Before meetings', 'At night', 'On the bus']], ['What does his boss do?', ['Praises him all the time', 'Criticises him', 'Ignores him']], ['What does the psychologist ask him to do?', ['Write down every time someone praises him', 'Change jobs', 'Avoid meetings']]] }),

  U('The wider world', 'Globalisation, geopolitics and international relations', `
    <h3>Affecting: uticati na</h3>
    <p><b>uticati na</b> + accusative = to affect, to influence: <b>Odluke utiču na naše živote.</b> The noun is <b>uticaj</b>. You will also see <b>utjecati</b> and <b>utjecaj</b>.</p>
    <h3>International words</h3>
    <p>Many words are international but take Bosnian endings: <b>diplomatija, globalizacija, sankcije, infrastruktura</b>. Adjectives in <b>-alan</b>: <b>regionalan, nacionalan, multinacionalan</b>.</p>
    <h3>Still: i dalje</h3>
    <p><b>i dalje</b> = still, as before: <b>Ruralna područja su i dalje nerazvijena.</b> <b>još uvijek</b> means the same.</p>`, [
    L('Globalisation', [
      ['globalizacija', 'globalisation / globalization', 'globalisation', 'globalization'],
      ['multinacionalan', 'multinational'],
      ['zavisnost', 'dependence / dependency / addiction', 'dependence', 'dependency', 'addiction'],
      ['lanac snabdijevanja', 'supply chain'],
      ['trgovina', 'trade / commerce / shop', 'trade', 'commerce', 'shop'],
      ['uticati', 'to influence / to affect', 'to influence', 'to affect', 'to impact'],
    ], [
      ['Globalizacija ima svoje dobitnike i gubitnike.', 'Globalisation has its winners and losers.', 'Globalization has its winners and losers.'],
      ['Multinacionalne kompanije plaćaju malo poreza.', 'Multinational companies pay little tax.', 'Multinationals pay little tax.', 'Multinational companies pay few taxes.'],
      ['Zavisnost od uvoza je opasna.', 'Dependence on imports is dangerous.', 'Dependency on imports is dangerous.'],
      ['Pandemija je prekinula lance snabdijevanja.', 'The pandemic broke supply chains.', 'The pandemic disrupted supply chains.', 'The pandemic interrupted the supply chains.', 'The pandemic disrupted the supply chains.'],
      ['Trgovina sa susjednim zemljama raste.', 'Trade with neighbouring countries is growing.', 'Trade with neighbouring countries is increasing.'],
      ['Odluke u Briselu utiču na naše živote.', 'Decisions in Brussels affect our lives.', 'Decisions made in Brussels influence our lives.', 'Decisions in Brussels have an impact on our lives.'],
    ]),
    L('International relations', [
      ['diplomatija', 'diplomacy'],
      ['ambasada', 'embassy'],
      ['saradnja', 'cooperation / collaboration', 'cooperation', 'collaboration', 'co-operation'],
      ['sankcije', 'sanctions'],
      ['savez', 'alliance / union / federation', 'alliance', 'union', 'federation'],
      ['članstvo', 'membership'],
    ], [
      ['Diplomatija je umjetnost mogućeg.', 'Diplomacy is the art of the possible.'],
      ['Vizu morate tražiti u ambasadi.', 'You have to apply for a visa at the embassy.', 'You must apply for the visa at the embassy.', 'You need to request a visa at the embassy.'],
      ['Regionalna saradnja je ključ stabilnosti.', 'Regional cooperation is the key to stability.', 'Regional cooperation is key to stability.'],
      ['Sankcije su pogodile običan narod.', 'The sanctions hit ordinary people.', 'Sanctions hurt ordinary people.', 'The sanctions affected ordinary people.'],
      ['Zemlje su sklopile vojni savez.', 'The countries formed a military alliance.', 'The countries made a military alliance.', 'The countries concluded a military alliance.'],
      ['Članstvo u Evropskoj uniji je strateški cilj.', 'Membership of the European Union is a strategic goal.', 'Membership in the European Union is a strategic goal.', 'EU membership is a strategic goal.'],
    ]),
    L('Development', [
      ['razvoj', 'development'],
      ['infrastruktura', 'infrastructure'],
      ['nerazvijen', 'underdeveloped / undeveloped', 'underdeveloped', 'undeveloped'],
      ['donator', 'donor'],
      ['održiv', 'sustainable'],
      ['reforma', 'reform'],
    ], [
      ['Turizam je važan za razvoj Hercegovine.', 'Tourism is important for the development of Herzegovina.', "Tourism is important for Herzegovina's development."],
      ['Loša infrastruktura koči investicije.', 'Poor infrastructure holds back investment.', 'Bad infrastructure slows down investment.', 'Poor infrastructure is holding back investment.'],
      ['Ruralna područja su i dalje nerazvijena.', 'Rural areas are still underdeveloped.', 'Rural areas remain underdeveloped.'],
      ['Donatori su obnovili most nakon rata.', 'Donors rebuilt the bridge after the war.', 'The donors rebuilt the bridge after the war.'],
      ['Trebamo održiv model rasta.', 'We need a sustainable model of growth.', 'We need a sustainable growth model.'],
      ['Bez reformi nema napretka.', 'Without reforms there is no progress.', 'There is no progress without reforms.'],
    ]),
  ], { title: 'Most', lines: [
    ['Strani novinar', 'Vi ste radili na obnovi Starog mosta?', 'You worked on the rebuilding of the Old Bridge?'],
    ['Inženjer', 'Jesam. Od dvije hiljade prve do dvije hiljade četvrte godine.', 'I did. From two thousand and one to two thousand and four.'],
    ['Strani novinar', 'Ko je finansirao obnovu?', 'Who financed the reconstruction?'],
    ['Inženjer', 'Međunarodni donatori, Svjetska banka, UNESCO… Bila je to prava međunarodna saradnja.', 'International donors, the World Bank, UNESCO… It was real international cooperation.'],
    ['Strani novinar', 'Je li most napravljen od istog kamena?', 'Is the bridge made of the same stone?'],
    ['Inženjer', 'Od istog kamenoloma, i starim tehnikama. Dio kamena smo izvadili iz Neretve.', 'From the same quarry, and with the old techniques. We took some of the stone out of the Neretva.'],
    ['Strani novinar', 'Šta vam taj most danas znači?', 'What does that bridge mean to you today?'],
    ['Inženjer', 'Most nije samo kamen. On spaja ljude. Zato su ga i srušili, i zato smo ga obnovili.', 'A bridge is not just stone. It connects people. That is why they destroyed it, and that is why we rebuilt it.'],
  ], q: [['When was the bridge rebuilt?', ['From 2001 to 2004', 'From 1995 to 1998', 'In 2010']], ['Where did some of the stone come from?', ['From the Neretva', 'From Italy', 'From a new quarry in Sarajevo']], ['What does the bridge mean to the engineer?', ['It connects people', 'It is a tourist attraction', 'It is just stone']]] }),

  U('Technology and ethics', 'Artificial intelligence, privacy and responsibility', `
    <h3>Who is to blame?</h3>
    <p><b>Ko je kriv?</b> = Who is to blame? <b>kriv za</b> + accusative = guilty of, to blame for: <b>Ko je kriv za nesreću?</b></p>
    <h3>Self-driving</h3>
    <p>Compounds are often adjective + noun: <b>umjetna inteligencija</b> (artificial intelligence), <b>lični podaci</b> (personal data). Some new words join two parts: <b>samovozeći</b> (self-driving).</p>
    <h3>May not: ne smjeti</h3>
    <p><b>smjeti</b> = to be allowed to: <b>smijem, smiješ, smije…</b> <b>Ne smijemo objaviti</b> = we are not allowed to publish. Compare <b>ne moramo</b> = we do not have to.</p>`, [
    L('Artificial intelligence', [
      ['umjetna inteligencija', 'artificial intelligence', 'AI'],
      ['algoritam', 'algorithm'],
      ['podaci', 'data / information', 'data', 'information'],
      ['automatizacija', 'automation'],
      ['pristrasan', 'biased / partial', 'biased', 'partial'],
      ['nadzor', 'supervision / oversight / surveillance', 'supervision', 'oversight', 'surveillance', 'monitoring'],
    ], [
      ['Umjetna inteligencija mijenja svijet rada.', 'Artificial intelligence is changing the world of work.', 'Artificial intelligence changes the world of work.', 'AI is changing the world of work.'],
      ['Niko ne zna kako algoritam donosi odluke.', 'Nobody knows how the algorithm makes decisions.', 'No one knows how the algorithm makes decisions.'],
      ['Podaci su nova nafta.', 'Data is the new oil.', 'Data are the new oil.'],
      ['Automatizacija će ukinuti mnoga radna mjesta.', 'Automation will eliminate many jobs.', 'Automation will abolish many jobs.', 'Automation will do away with many jobs.'],
      ['Algoritmi mogu biti pristrasni kao i ljudi.', 'Algorithms can be as biased as people.', 'Algorithms can be just as biased as humans.', 'Algorithms can be biased just like people.'],
      ['Ljudski nadzor nad mašinama je neophodan.', 'Human supervision of machines is essential.', 'Human oversight of machines is necessary.', 'Human control over machines is essential.'],
    ]),
    L('Privacy', [
      ['privatnost', 'privacy'],
      ['lični podaci', 'personal data / personal information', 'personal data', 'personal information'],
      ['pristanak', 'consent / agreement', 'consent', 'agreement'],
      ['zaštita', 'protection'],
      ['pratiti', 'to follow / to track / to monitor', 'to follow', 'to track', 'to monitor'],
      ['kamera', 'camera'],
    ], [
      ['Privatnost je postala luksuz.', 'Privacy has become a luxury.'],
      ['Ne dijelite lične podatke s nepoznatima.', 'Do not share personal data with strangers.', 'Do not share personal information with strangers.'],
      ['Bez vašeg pristanka ne smijemo objaviti fotografiju.', 'Without your consent we may not publish the photo.', 'We cannot publish the photograph without your consent.', 'Without your consent we are not allowed to publish the photo.'],
      ['Zakon o zaštiti podataka je strog.', 'The data protection law is strict.', 'The law on data protection is strict.'],
      ['Aplikacije prate svaki naš korak.', 'Apps track our every step.', 'Apps follow our every move.', 'Apps track every step we take.'],
      ['Na svakom uglu je kamera.', 'There is a camera on every corner.'],
    ]),
    L('Responsibility', [
      ['etika', 'ethics'],
      ['zloupotreba', 'abuse / misuse', 'abuse', 'misuse'],
      ['regulisati', 'to regulate'],
      ['kriv', 'guilty / to blame', 'guilty', 'to blame', 'at fault'],
      ['savjest', 'conscience'],
      ['transparentnost', 'transparency'],
    ], [
      ['Tehnologija bez etike je opasna.', 'Technology without ethics is dangerous.'],
      ['Zloupotreba podataka je krivično djelo.', 'Misuse of data is a criminal offence.', 'The abuse of data is a criminal offence.', 'Data misuse is a crime.'],
      ['Ko treba regulisati internet?', 'Who should regulate the internet?', 'Who needs to regulate the internet?'],
      ['Ko je kriv ako samovozeći auto izazove nesreću?', 'Who is to blame if a self-driving car causes an accident?', 'Who is responsible if a self-driving car causes an accident?', 'Who is at fault if a self-driving car causes an accident?'],
      ['Inženjeri moraju slušati svoju savjest.', 'Engineers must listen to their conscience.', 'Engineers have to listen to their conscience.'],
      ['Tražimo potpunu transparentnost.', 'We demand complete transparency.', 'We are asking for full transparency.', 'We demand full transparency.'],
    ]),
  ], { title: 'Kamere na trgu', lines: [
    ['Novinarka', 'Grad planira postaviti pedeset kamera s prepoznavanjem lica. Šta mislite o tome?', 'The city plans to install fifty cameras with facial recognition. What do you think about it?'],
    ['Prolaznik', 'Ako to smanjuje kriminal, ja sam za. Nemam šta kriti.', 'If it reduces crime, I am for it. I have nothing to hide.'],
    ['Studentica', 'To je najopasnija rečenica. Privatnost nije za one koji kriju nešto, nego za sve.', 'That is the most dangerous sentence. Privacy is not for those who hide something, but for everyone.'],
    ['Novinarka', 'Gradska uprava kaže da će podaci biti zaštićeni.', 'The city administration says the data will be protected.'],
    ['Studentica', 'Ko će nadzirati one koji nas nadziru? Gdje je transparentnost?', 'Who will watch those who watch us? Where is the transparency?'],
    ['Prolaznik', 'Dobro, ali kad mi ukradu auto, hoću da policija ima snimak.', 'All right, but when my car gets stolen, I want the police to have the footage.'],
    ['Studentica', 'Onda neka sud odobri pristup snimku, a ne neko u kancelariji.', 'Then let a court approve access to the footage, not someone in an office.'],
    ['Novinarka', 'Čini se da je kompromis moguć: kamere da, ali uz jasna pravila.', 'It seems a compromise is possible: cameras yes, but with clear rules.'],
  ], q: [['What does the city plan?', ['Fifty cameras with facial recognition', 'A new police station', 'Free internet on the square']], ['Why is the passer-by in favour?', ['He thinks it reduces crime', 'He works for the city', 'He likes technology']], ['What does the student want?', ['A court to approve access to the footage', 'No cameras at all', 'More police on the streets']]] }),

  U('Language and literature', 'Style, idioms and the classics', `
    <h3>Lahko and lako</h3>
    <p>Bosnian keeps an <b>h</b> in some words where Croatian and Serbian have lost it: <b>lahko, mehko, kahva, sahat</b>. The Bosnian orthography allows the forms without <b>h</b> too in most cases.</p>
    <h3>Bosnian literature</h3>
    <p>Classics you will hear of: <b>Meša Selimović</b> (<i>Derviš i smrt</i>), <b>Ivo Andrić</b> (<i>Na Drini ćuprija</i>, <i>Travnička hronika</i>), <b>Mak Dizdar</b> (<i>Kameni spavač</i>), <b>Hamza Humo, Skender Kulenović, Abdulah Sidran</b>.</p>
    <h3>Figurative meaning</h3>
    <p><b>doslovno</b> = literally, <b>u prenesenom značenju</b> = figuratively. <b>Pala mu je sjekira u med</b> (“his axe fell into the honey”) means he had a stroke of luck.</p>`, [
    L('Style', [
      ['rečenica', 'sentence'],
      ['izraz', 'expression / phrase / term', 'expression', 'phrase', 'term'],
      ['književni', 'literary / standard (language)', 'literary', 'standard'],
      ['razgovorni', 'colloquial / conversational', 'colloquial', 'conversational', 'spoken'],
      ['pravopis', 'orthography / spelling', 'orthography', 'spelling', 'spelling rules'],
      ['dijalekt', 'dialect'],
    ], [
      ['Ova rečenica je predugačka.', 'This sentence is too long.'],
      ['Taj izraz se koristi samo u Sarajevu.', 'That expression is used only in Sarajevo.', 'That phrase is only used in Sarajevo.', 'That expression is only used in Sarajevo.'],
      ['Književni jezik se razlikuje od razgovornog.', 'The literary language differs from the colloquial one.', 'Literary language differs from colloquial language.', 'The standard language differs from the spoken one.'],
      ['U Bosni se kaže i „lahko” i „lako”.', 'In Bosnia people say both “lahko” and “lako”.', 'In Bosnia one says both “lahko” and “lako”.'],
      ['Pravopis bosanskog jezika dozvoljava oba oblika.', 'The orthography of the Bosnian language allows both forms.', 'Bosnian spelling rules allow both forms.', 'The Bosnian orthography allows both forms.'],
      ['Moja nana govori krajiškim dijalektom.', 'My grandmother speaks the Krajina dialect.', 'My grandmother speaks in the Krajina dialect.', 'My grandma speaks the Krajina dialect.'],
    ]),
    L('Idioms', [
      ['idiom', 'idiom'],
      ['doslovno', 'literally'],
      ['u prenesenom značenju', 'figuratively / in a figurative sense', 'figuratively', 'in a figurative sense'],
      ['fraza', 'phrase / cliché', 'phrase', 'cliché', 'cliche'],
      ['prevesti', 'to translate'],
      ['prijevod', 'translation'],
    ], [
      ['Ovaj idiom se ne može doslovno prevesti.', 'This idiom cannot be translated literally.'],
      ['„Pala mu je sjekira u med” znači da je imao sreće.', 'The saying “his axe fell into the honey” means that he was lucky.', 'The idiom “his axe fell into the honey” means he was lucky.', 'The phrase “his axe fell into honey” means that he was lucky.'],
      ['Ta riječ se ovdje koristi u prenesenom značenju.', 'That word is used figuratively here.', 'Here that word is used in a figurative sense.', 'That word is used in a figurative sense here.'],
      ['To je samo prazna fraza.', 'That is just an empty phrase.', 'That is only an empty phrase.', 'It is just a cliché.'],
      ['Kako bi se to prevelo na engleski?', 'How would that be translated into English?', 'How would you translate that into English?'],
      ['Nema smisla prevoditi riječ po riječ.', 'There is no sense in translating word for word.', 'It makes no sense to translate word for word.', 'There is no point translating word for word.'],
      ['Prijevod je bolji od originala.', 'The translation is better than the original.'],
    ]),
    L('The classics', [
      ['klasik', 'classic (work or author)', 'classic'],
      ['pjesnik', 'poet'],
      ['pripovijetka', 'short story / tale', 'short story', 'tale'],
      ['lik', 'character (in a story) / face / figure', 'character', 'face', 'figure'],
      ['radnja', 'plot / action / shop', 'plot', 'action', 'shop'],
      ['hronika', 'chronicle'],
    ], [
      ['„Derviš i smrt” je klasik bosanske književnosti.', 'Death and the Dervish is a classic of Bosnian literature.', 'The Dervish and Death is a classic of Bosnian literature.'],
      ['Mak Dizdar je pjesnik „Kamenog spavača”.', 'Mak Dizdar is the poet of Stone Sleeper.', 'Mak Dizdar is the poet of The Stone Sleeper.', 'Mak Dizdar is the author of Stone Sleeper.'],
      ['Čitali smo pripovijetke Zije Dizdarevića.', 'We read the short stories of Zija Dizdarević.', 'We read short stories by Zija Dizdarević.', "We read Zija Dizdarević's short stories.", 'We read short stories by Zija Dizdarevic.'],
      ['Glavni lik je derviš kome su ubili brata.', 'The main character is a dervish whose brother was killed.', 'The main character is a dervish whose brother has been killed.'],
      ['Radnja romana se dešava u Travniku.', 'The plot of the novel takes place in Travnik.', 'The novel is set in Travnik.', 'The action of the novel takes place in Travnik.'],
      ['„Travnička hronika” je roman Ive Andrića.', 'Bosnian Chronicle is a novel by Ivo Andrić.', 'The Travnik Chronicle is a novel by Ivo Andrić.', 'Bosnian Chronicle is a novel by Ivo Andric.'],
    ]),
  ], { title: 'Čas književnosti', lines: [
    ['Profesor', 'Ko mi može reći šta znači prva rečenica „Derviša i smrti”?', 'Who can tell me what the first sentence of “Death and the Dervish” means?'],
    ['Lamija', 'Da pisac ne zna zašto piše, ali da mora. Kao da se ispovijeda.', 'That the writer does not know why he is writing, but that he must. As if he were confessing.'],
    ['Profesor', 'Tako je. A ko je glavni lik?', 'That is right. And who is the main character?'],
    ['Kenan', 'Ahmed Nurudin, šejh tekije. Vlast mu je ubila brata.', 'Ahmed Nurudin, the sheikh of a dervish lodge. The authorities killed his brother.'],
    ['Profesor', 'I kako se on mijenja kroz roman?', 'And how does he change through the novel?'],
    ['Lamija', 'Na početku je miran i pokoran, a na kraju postaje dio iste vlasti koju je mrzio.', 'At the beginning he is calm and obedient, and at the end he becomes part of the same power he hated.'],
    ['Kenan', 'Zato je roman i danas aktuelan. Vlast mijenja ljude.', 'That is why the novel is still relevant today. Power changes people.'],
    ['Profesor', 'Odlično. Za sljedeći čas pročitajte poglavlja od petog do desetog.', 'Excellent. For the next class, read chapters five to ten.'],
  ], q: [['Which novel are they discussing?', ['Death and the Dervish', 'The Bridge on the Drina', 'Bosnian Chronicle']], ['Who is Ahmed Nurudin?', ['The sheikh of a dervish lodge', 'A young soldier', 'A merchant from Travnik']], ['Why does Kenan think the novel is still relevant?', ['Power changes people', 'It is set in modern Sarajevo', 'It is short']]] }),

  U('Medicine and bioethics', 'Treatment, the health system and hard choices', `
    <h3>Only after: tek</h3>
    <p><b>tek</b> means “only, not until”: <b>Dijagnoza je potvrđena tek nakon snimanja</b> (only after the scan). <b>Tek je došao</b> = he has only just arrived.</p>
    <h3>Whoever: ko</h3>
    <p><b>Ko ima novca, ide u privatnu kliniku.</b> A clause with <b>ko</b> can act as the subject: “whoever has money…”.</p>
    <h3>Threatening: prijetiti</h3>
    <p><b>prijetiti</b> + dative = to threaten: <b>Odliv mozgova prijeti zdravstvenom sistemu.</b></p>`, [
    L('Treatment', [
      ['terapija', 'therapy / treatment', 'therapy', 'treatment'],
      ['dijagnoza', 'diagnosis'],
      ['hirurg', 'surgeon'],
      ['oporavak', 'recovery'],
      ['nuspojava', 'side effect'],
      ['liječiti', 'to treat / to cure', 'to treat', 'to cure', 'to heal'],
    ], [
      ['Terapija traje šest sedmica.', 'The therapy lasts six weeks.', 'The treatment lasts six weeks.'],
      ['Dijagnoza je potvrđena tek nakon snimanja.', 'The diagnosis was confirmed only after the scan.', 'The diagnosis was only confirmed after the scan.'],
      ['Hirurg je operisao osam sati.', 'The surgeon operated for eight hours.', 'The surgeon was operating for eight hours.'],
      ['Želim vam brz oporavak.', 'I wish you a speedy recovery.', 'I wish you a quick recovery.'],
      ['Lijek ima ozbiljne nuspojave.', 'The medicine has serious side effects.', 'The drug has serious side effects.'],
      ['Ovu bolest danas uspješno liječimo.', 'Today we treat this disease successfully.', 'Nowadays we successfully treat this disease.', 'We successfully treat this disease today.'],
    ]),
    L('The health system', [
      ['javno zdravstvo', 'public health care / public health system', 'public health care', 'public health system', 'public healthcare'],
      ['privatna klinika', 'private clinic'],
      ['mito', 'bribe / bribery', 'bribe', 'bribery'],
      ['čekaonica', 'waiting room'],
      ['medicinska sestra', 'nurse'],
      ['odliv mozgova', 'brain drain'],
    ], [
      ['Javno zdravstvo je preopterećeno.', 'Public health care is overloaded.', 'The public health system is overburdened.', 'Public health care is overstretched.'],
      ['Ko ima novca, ide u privatnu kliniku.', 'Whoever has money goes to a private clinic.', 'Those who have money go to a private clinic.', 'People with money go to a private clinic.'],
      ['Davanje mita ljekarima je i dalje problem.', 'Giving bribes to doctors is still a problem.', 'Bribing doctors is still a problem.'],
      ['Čekaonica je bila puna od jutra.', 'The waiting room had been full since morning.', 'The waiting room was full from the morning.', 'The waiting room was full from early morning.'],
      ['Medicinske sestre odlaze u Njemačku.', 'Nurses are leaving for Germany.', 'Nurses are going to Germany.'],
      ['Odliv mozgova prijeti zdravstvenom sistemu.', 'Brain drain threatens the health system.', 'The brain drain is threatening the health system.'],
    ]),
    L('Hard choices', [
      ['eutanazija', 'euthanasia'],
      ['darivanje organa', 'organ donation'],
      ['dostojanstvo', 'dignity'],
      ['etički', 'ethical'],
      ['kloniranje', 'cloning'],
      ['nasljedan', 'hereditary / inherited', 'hereditary', 'inherited'],
    ], [
      ['Eutanazija je zabranjena u većini zemalja.', 'Euthanasia is forbidden in most countries.', 'Euthanasia is prohibited in most countries.', 'Euthanasia is banned in most countries.'],
      ['Darivanje organa spašava živote.', 'Organ donation saves lives.'],
      ['Svaki pacijent ima pravo na dostojanstvo.', 'Every patient has the right to dignity.'],
      ['To pitanje je prije svega etičko.', 'That question is above all an ethical one.', 'That is above all an ethical question.', 'This question is first and foremost ethical.'],
      ['Kloniranje ljudi je zabranjeno.', 'Human cloning is forbidden.', 'Cloning humans is banned.', 'The cloning of humans is prohibited.'],
      ['Bolest je nasljedna, pa su testirali cijelu porodicu.', 'The disease is hereditary, so they tested the whole family.', 'The illness is hereditary, so they tested the entire family.'],
    ]),
  ], { title: 'Teška odluka', lines: [
    ['Ljekar', 'Rezultati su stigli. Gen je pozitivan, bolest je nasljedna.', 'The results have arrived. The gene is positive, the disease is hereditary.'],
    ['Mirela', 'Znači li to da ću se i ja razboljeti?', 'Does that mean I will get ill too?'],
    ['Ljekar', 'Ne nužno. Rizik je veći, ali redovnim pregledima možemo bolest otkriti rano.', 'Not necessarily. The risk is higher, but with regular check-ups we can detect the disease early.'],
    ['Mirela', 'A moja kćerka? Treba li i ona na test?', 'And my daughter? Should she be tested too?'],
    ['Ljekar', 'To je vaša odluka. Neki ljudi žele znati, a neki ne.', 'That is your decision. Some people want to know, and some do not.'],
    ['Mirela', 'Ona ima tek šesnaest godina. Ne želim joj oduzeti bezbrižnost.', 'She is only sixteen. I do not want to take away her carefree youth.'],
    ['Ljekar', 'Razumijem. Možete sačekati da postane punoljetna i odluči sama.', 'I understand. You can wait until she comes of age and decides for herself.'],
    ['Mirela', 'Mislim da je to najpoštenije. Hvala vam na iskrenosti.', 'I think that is the fairest. Thank you for your honesty.'],
  ], q: [['What did the test show?', ['The gene is positive', 'The disease is cured', 'There is no risk']], ['How old is Mirela\'s daughter?', ['Sixteen', 'Eighteen', 'Twelve']], ['What does Mirela decide?', ['To let her daughter decide when she is an adult', 'To test her daughter today', 'To move abroad']]] }),

  U('Cities and architecture', 'Urban planning, housing and public space', `
    <h3>Was declared</h3>
    <p><b>proglasiti</b> + instrumental = to declare something to be: <b>Zgrada je proglašena nacionalnim spomenikom.</b> The same pattern: <b>izabrati za</b> or <b>proglasiti najboljim</b>.</p>
    <h3>Mahala and čaršija</h3>
    <p>The Ottoman town had a <b>čaršija</b> (the market and crafts centre) and residential <b>mahale</b>, each around a mosque, church or synagogue. Houses faced inward onto an <b>avlija</b> with a <b>česma</b> (fountain).</p>
    <h3>Unplanned: ne- and bez-</h3>
    <p><b>ne-</b> and <b>bez-</b> make negative adjectives and adverbs: <b>planski → neplanski</b> (unplanned), <b>podnošljiv → nepodnošljiv</b> (unbearable), <b>bezbjedan</b> (safe, “without danger”).</p>`, [
    L('Urban planning', [
      ['urbanizam', 'urban planning / town planning', 'urban planning', 'town planning', 'urbanism'],
      ['zona', 'zone / area', 'zone', 'area'],
      ['gradnja', 'construction / building', 'construction', 'building'],
      ['neplanski', 'unplanned / without planning', 'unplanned', 'without planning'],
      ['zelena površina', 'green space / green area', 'green space', 'green area'],
      ['investitor', 'investor / developer', 'investor', 'developer'],
    ], [
      ['Urbanizam u Sarajevu je godinama zanemaren.', 'Urban planning in Sarajevo has been neglected for years.', 'Town planning in Sarajevo has been neglected for years.'],
      ['Ovo je pješačka zona.', 'This is a pedestrian zone.', 'This is a pedestrian area.'],
      ['Gradnja novog tržnog centra izazvala je proteste.', 'The construction of the new shopping centre sparked protests.', 'The building of the new shopping mall caused protests.', 'The construction of the new shopping centre caused protests.'],
      ['Naselja na brdima nastala su neplanski.', 'The settlements on the hills developed without planning.', 'The neighbourhoods on the hills grew up unplanned.', 'The settlements on the hills arose without a plan.'],
      ['Svaka zelena površina je dragocjena.', 'Every green space is precious.', 'Every green area is precious.'],
      ['Investitor želi srušiti staru kuću.', 'The developer wants to demolish the old house.', 'The investor wants to knock down the old house.', 'The investor wants to demolish the old house.'],
    ]),
    L('Buildings', [
      ['zgrada', 'building'],
      ['neboder', 'skyscraper / high-rise', 'skyscraper', 'high-rise', 'tower block'],
      ['fasada', 'facade / façade', 'facade', 'façade', 'front'],
      ['spomenik', 'monument / memorial', 'monument', 'memorial'],
      ['obnova', 'reconstruction / renovation / restoration', 'reconstruction', 'renovation', 'restoration', 'rebuilding'],
      ['avlija', 'courtyard / yard', 'courtyard', 'yard'],
    ], [
      ['Zgrada je proglašena nacionalnim spomenikom.', 'The building was declared a national monument.', 'The building has been declared a national monument.'],
      ['Neboderi su promijenili izgled grada.', 'High-rise buildings have changed the look of the city.', 'Skyscrapers have changed the appearance of the city.', 'Skyscrapers changed the look of the city.'],
      ['Fasada je još puna rupa od gelera.', 'The facade is still full of shrapnel holes.', 'The facade is still full of holes from shrapnel.'],
      ['Obnova Vijećnice trajala je godinama.', 'The reconstruction of the City Hall took years.', 'The renovation of the City Hall lasted for years.', 'The restoration of Vijećnica took years.'],
      ['Stare kuće imaju avliju s česmom.', 'Old houses have a courtyard with a fountain.', 'The old houses have a courtyard with a drinking fountain.', 'Old houses have a yard with a fountain.'],
    ]),
    L('City life', [
      ['gužva', 'crowd / traffic jam / rush', 'crowd', 'traffic jam', 'rush', 'congestion'],
      ['prigradski', 'suburban'],
      ['naselje', 'neighbourhood / settlement / estate', 'neighbourhood', 'neighborhood', 'settlement', 'estate'],
      ['anoniman', 'anonymous'],
      ['tempo', 'pace / tempo', 'pace', 'tempo'],
      ['mahala', 'mahala (traditional neighbourhood)', 'mahala', 'quarter'],
    ], [
      ['U špici je gužva nepodnošljiva.', 'At rush hour the traffic is unbearable.', 'In rush hour the crowds are unbearable.', 'The traffic jams at rush hour are unbearable.'],
      ['Živimo u prigradskom naselju.', 'We live in a suburban neighbourhood.', 'We live in a suburban settlement.', 'We live in the suburbs.'],
      ['U velikom gradu čovjek je anoniman.', 'In a big city a person is anonymous.', 'In a big city you are anonymous.', 'In a big city one is anonymous.'],
      ['Tempo života je ovdje sporiji.', 'The pace of life is slower here.', 'Here the pace of life is slower.'],
      ['U mahali se svi poznaju.', 'In the mahala everyone knows each other.', 'In the old neighbourhood everybody knows each other.', 'In the mahala everybody knows everybody.'],
    ]),
  ], { title: 'Avlija ili neboder', lines: [
    ['Nedim', 'Investitor nudi dobre pare za našu kuću. Hoće graditi zgradu od deset spratova.', 'The developer is offering good money for our house. He wants to build a ten-storey building.'],
    ['Majka', 'U ovoj avliji sam odrasla. Ovu česmu je pravio moj djed.', 'I grew up in this courtyard. My grandfather built this fountain.'],
    ['Nedim', 'Znam, mama. Ali kuća se raspada, a mi nemamo novca za obnovu.', 'I know, Mum. But the house is falling apart, and we have no money to restore it.'],
    ['Majka', 'A šta će biti s mahalom? Ko će se poznavati u neboderu?', 'And what will happen to the neighbourhood? Who will know each other in a tower block?'],
    ['Nedim', 'Možda možemo tražiti da kuća bude proglašena spomenikom kulture.', 'Maybe we can ask for the house to be declared a cultural monument.'],
    ['Majka', 'Onda bi država pomogla obnovu?', 'Then the state would help with the restoration?'],
    ['Nedim', 'Djelimično. Ali ne bismo smjeli ništa mijenjati bez dozvole.', 'Partly. But we would not be allowed to change anything without permission.'],
    ['Majka', 'To mi i odgovara. Neka sve ostane kako jeste.', 'That suits me. Let everything stay as it is.'],
  ], q: [['What does the developer want to build?', ['A ten-storey building', 'A shopping centre', 'A park']], ['Who built the fountain?', ["The mother's grandfather", 'Nedim', 'The developer']], ['What idea does Nedim suggest?', ['Having the house declared a cultural monument', 'Selling the house', 'Moving to the suburbs']]] }),

  U('Values and ideas', 'Philosophy, meaning and what matters', `
    <h3>Abstract nouns</h3>
    <p><b>-ost</b> and <b>-stvo</b> make abstract nouns: <b>skroman → skromnost</b>, <b>zahvalan → zahvalnost</b>, <b>dostojan → dostojanstvo</b>. Nouns in <b>-ost</b> are feminine: <b>velika zahvalnost</b>.</p>
    <h3>Good and evil</h3>
    <p>Neuter adjectives can be nouns: <b>dobro</b> (the good), <b>zlo</b> (evil). <b>Između dobra i zla</b> = between good and evil.</p>
    <h3>Can't stand</h3>
    <p><b>ne podnositi</b> = cannot stand: <b>Ne podnosim licemjerje.</b> Softer: <b>Ne volim kad…</b></p>`, [
    L('Big questions', [
      ['smisao', 'meaning / sense / point', 'meaning', 'sense', 'point'],
      ['postojanje', 'existence'],
      ['sudbina', 'fate / destiny', 'fate', 'destiny'],
      ['vjera', 'faith / religion / belief', 'faith', 'religion', 'belief'],
      ['sumnja', 'doubt / suspicion', 'doubt', 'suspicion'],
      ['slobodna volja', 'free will'],
    ], [
      ['Šta je smisao života?', 'What is the meaning of life?'],
      ['Filozofi stoljećima raspravljaju o postojanju Boga.', 'Philosophers have debated the existence of God for centuries.', 'For centuries philosophers have argued about the existence of God.', 'Philosophers have argued about the existence of God for centuries.'],
      ['Vjeruješ li u sudbinu?', 'Do you believe in fate?', 'Do you believe in destiny?', '~Da li vjeruješ u sudbinu?'],
      ['Vjera mu je pomogla u teškim vremenima.', 'Faith helped him in hard times.', 'His faith helped him in difficult times.', 'Faith helped him through hard times.'],
      ['Sumnja je početak mudrosti.', 'Doubt is the beginning of wisdom.'],
      ['Imamo li zaista slobodnu volju?', 'Do we really have free will?', 'Do we truly have free will?'],
    ]),
    L('Right and wrong', [
      ['moral', 'morality / morals', 'morality', 'morals'],
      ['zlo', 'evil / harm', 'evil', 'harm'],
      ['poštenje', 'honesty / integrity', 'honesty', 'integrity'],
      ['licemjerje', 'hypocrisy'],
      ['pravda', 'justice'],
      ['nepravda', 'injustice'],
    ], [
      ['Gdje je granica između dobra i zla?', 'Where is the line between good and evil?', 'Where is the boundary between good and evil?'],
      ['Moral se uči kod kuće.', 'Morals are learned at home.', 'Morality is learned at home.'],
      ['Poštenje se danas rijetko nagrađuje.', 'Honesty is rarely rewarded today.', 'Honesty is rarely rewarded nowadays.'],
      ['Ne podnosim licemjerje.', 'I cannot stand hypocrisy.', 'I can not stand hypocrisy.'],
      ['Žrtve još čekaju pravdu.', 'The victims are still waiting for justice.', 'Victims are still waiting for justice.'],
      ['Šutnja pred nepravdom je saučesništvo.', 'Silence in the face of injustice is complicity.'],
    ]),
    L('What matters', [
      ['vrijednost', 'value / worth', 'value', 'worth'],
      ['sreća', 'happiness / luck', 'happiness', 'luck'],
      ['zahvalnost', 'gratitude'],
      ['skromnost', 'modesty / humility', 'modesty', 'humility'],
      ['materijalan', 'material'],
      ['prolazan', 'fleeting / transient / passing', 'fleeting', 'transient', 'passing'],
    ], [
      ['Porodica je za mene najveća vrijednost.', 'For me, family is the greatest value.', 'Family is the most important thing to me.', 'To me, family is the highest value.'],
      ['Sreća se ne može kupiti.', 'Happiness cannot be bought.', 'You cannot buy happiness.', 'Money cannot buy happiness.'],
      ['Osjećam veliku zahvalnost prema roditeljima.', 'I feel great gratitude towards my parents.', 'I feel deeply grateful to my parents.', 'I feel great gratitude to my parents.'],
      ['Skromnost je vrlina koju sam naučio od djeda.', 'Modesty is a virtue I learned from my grandfather.', 'Modesty is a virtue that I learned from my grandfather.', '~Skromnost je vrlina koju sam naučila od djeda.'],
      ['Materijalne stvari nisu najvažnije.', 'Material things are not the most important.', 'Material things are not what matters most.'],
      ['Sve je prolazno, samo dobra djela ostaju.', 'Everything is fleeting, only good deeds remain.', 'Everything passes, only good deeds remain.', 'Everything is transient, only good deeds remain.'],
    ]),
  ], { title: 'Razgovor u avliji', lines: [
    ['Unuk', 'Djede, jesi li ti sretan čovjek?', 'Grandpa, are you a happy man?'],
    ['Djed', 'Zanimljivo pitanje za jedan ponedjeljak. Zašto pitaš?', 'An interesting question for a Monday. Why do you ask?'],
    ['Unuk', 'Imao si težak život. Rat, izbjeglištvo, ništa nisi imao.', 'You had a hard life. War, exile, you had nothing.'],
    ['Djed', 'Imao sam ono što je važno: tvoju nanu, djecu, poštenje.', 'I had what matters: your grandma, the children, my honesty.'],
    ['Unuk', 'Ali zar ti nije žao svega što ste izgubili?', 'But are you not sorry for everything you lost?'],
    ['Djed', 'Kuće se izgube i sagrade. Materijalno je prolazno, sine.', 'Houses are lost and built again. Material things are fleeting, son.'],
    ['Unuk', 'A šta nije prolazno?', 'And what is not fleeting?'],
    ['Djed', 'Ono što ostaviš u ljudima. Zato budi dobar, pa makar te niko ne vidio.', 'What you leave in people. So be good, even if nobody sees you.'],
  ], q: [['What does Grandpa say he had?', ['His wife, the children and his honesty', 'A big house', 'A lot of money']], ['What is fleeting, according to Grandpa?', ['Material things', 'Honesty', 'Family']], ['What does Grandpa advise?', ['To be good even if nobody sees you', 'To work hard for money', 'To leave Bosnia']]] }),
);

Object.assign(C.gloss, {
  'sluša': 'listens', 'naučiti': 'to learn', 'zadatke': 'tasks', 'ljude': 'people', 'gradi': 'is built (se gradi)', 'gubi': 'is lost (se gubi)', 'sekundi': 'a second',
  'nameće': 'is imposed (se nameće)', 'dnevnom': 'daily (dnevni red = agenda)', 'sastanku': 'meeting', 'direktorica': 'director (woman)', 'prihvaćen': 'accepted',
  'jednoglasno': 'unanimously', 'glasanje': 'vote / voting', 'odgodimo': '(we) postpone', 'glasao': 'voted', 'donijeli': 'made (a decision) / brought', 'tešku': 'difficult / heavy',
  'odluku': 'decision', 'rizike': 'risks', 'sigurnost': 'safety / security', 'pred': 'before / in front of', 'ozbiljna': 'serious', 'oklijevaj': 'hesitate!',
  'ističe': 'is running out / expires', 'neuspjeh': 'failure', 'snosit': 'bear (snosit ću = I will bear)', 'izuzetno': 'exceptionally / extremely',
  'obrazložite': '(you) justify / explain', 'potkrijepljena': 'backed up / supported', 'podacima': 'data', 'dokazi': 'evidence / proofs', 'nepobitni': 'irrefutable',
  'apelujemo': '(we) appeal', 'građane': 'citizens', 'glasaju': '(they) vote', 'održao': 'gave / held (a speech)', 'papira': 'paper / notes', 'retorike': 'rhetoric',
  'sadržaja': 'content / substance', 'šutjeti': 'to be silent', 'stvar': 'thing / matter', 'slušalaca': 'listeners', 'dvadesetak': 'about twenty', 'uvjeravanje': 'persuasion',
  'ste': '(you) are', 'spremni': 'ready / prepared', 'ustupke': 'concessions', 'došao': 'came (man)', 'djelimično': 'partly / partially', 'opravdana': 'justified',
  'čekala': 'waited (woman)', 'šalteru': 'counter', 'popunite': 'fill in! (polite)', 'štampanim': 'printed (štampana slova = block capitals)', 'slovima': 'letters',
  'pečata': 'stamp', 'dokument': 'document', 'kopiju': 'copy', 'diplome': 'diploma', 'notara': 'notary', 'predaju': 'submission / handing in', 'petnaesti': 'fifteenth',
  'mart': 'March', 'obratite': 'turn to / contact (obratite se)', 'nadležnom': 'competent / relevant', 'organu': 'body / authority', 'propisi': 'regulations',
  'stupaju': 'come (stupaju na snagu = come into force)', 'snagu': 'force / strength', 'januara': 'January', 'pravilniku': 'rulebook / regulations', 'primjenjuje': 'is applied (se primjenjuje)',
  'jednako': 'equally', 'izuzetka': 'exception', 'ovog': 'this', 'kršila': 'broke / violated', 'propise': 'regulations', 'jezici': 'languages', 'hercegovini': 'Herzegovina',
  'hrvatski': 'Croatian', 'srpski': 'Serbian', 'nadležnosti': 'jurisdiction', 'članu': 'article (of a law)', 'zahtjev': 'request / application', 'odbija': 'is rejected (se odbija)',
  'zahtjeva': 'request / application', 'punoljetan': 'of age / adult', 'navedeni': 'stated / listed', 'tačni': 'correct / accurate', 'ga': 'him / it', 'prati': 'follows / accompanies',
  'djetinjstva': 'childhood', 'loš': 'bad', 'savjetnik': 'adviser / counsellor', 'onoga': 'that (onoga što = what)', 'osjetila': 'felt (woman)', 'ogromno': 'enormous / huge',
  'nedostaje': 'is lacking / is missing', 'samopouzdanja': 'self-confidence', 'problemu': 'problem', 'korak': 'step', 'razmišljam': '(I) think / reflect', 'onome': 'that (o onome što = about what)',
  'predrasude': 'prejudices', 'neki': 'some', 'priznaju': '(they) admit', 'snovi': 'dreams', 'otkrivaju': 'reveal', 'podsvijesti': 'subconscious', 'mobiteli': 'mobile phones',
  'kradu': 'steal', 'pažnju': 'attention', 'njegovo': 'his', 'neprihvatljivo': 'unacceptable', 'reagovala': 'reacted (woman)', 'čula': 'heard (woman)', 'impulzivne': 'impulsive',
  'odluke': 'decisions', 'djeluje': 'seems / comes across', 'suzdržano': 'reserved', 'jaku': 'strong', 'introvertni': 'introverted', 'dobitnike': 'winners', 'gubitnike': 'losers',
  'multinacionalne': 'multinational', 'kompanije': 'companies', 'plaćaju': '(they) pay', 'poreza': 'tax', 'uvoza': 'imports', 'opasna': 'dangerous', 'pandemija': 'pandemic',
  'prekinula': 'broke / interrupted', 'lance': 'chains', 'snabdijevanja': 'supply', 'susjednim': 'neighbouring', 'zemljama': 'countries', 'briselu': 'Brussels',
  'utiču': 'influence / affect', 'živote': 'lives', 'mogućeg': 'the possible', 'vizu': 'visa', 'ambasadi': 'embassy', 'regionalna': 'regional', 'stabilnosti': 'stability',
  'pogodile': 'hit / affected', 'običan': 'ordinary / common', 'narod': 'people / nation', 'zemlje': 'countries', 'sklopile': 'concluded / formed', 'vojni': 'military',
  'evropskoj': 'European', 'uniji': 'union', 'strateški': 'strategic', 'turizam': 'tourism', 'loša': 'bad / poor', 'koči': 'holds back / brakes', 'investicije': 'investments',
  'ruralna': 'rural', 'područja': 'areas', 'dalje': 'further (i dalje = still)', 'nerazvijena': 'underdeveloped', 'donatori': 'donors', 'obnovili': 'rebuilt / restored',
  'model': 'model', 'rasta': 'growth', 'reformi': 'reforms', 'napretka': 'progress', 'umjetna': 'artificial', 'inteligencija': 'intelligence', 'mijenja': 'changes',
  'svijet': 'world', 'rada': 'work', 'nafta': 'oil', 'ukinuti': 'to abolish / to eliminate', 'mnoga': 'many', 'radna': 'work (radna mjesta = jobs)', 'mjesta': 'places / jobs',
  'algoritmi': 'algorithms', 'pristrasni': 'biased', 'ljudski': 'human', 'nad': 'over / above', 'mašinama': 'machines', 'neophodan': 'essential / necessary',
  'postala': 'became', 'luksuz': 'luxury', 'dijelite': 'share! (polite)', 'lične': 'personal', 'podatke': 'data', 'nepoznatima': 'strangers', 'vašeg': 'your (polite)',
  'pristanka': 'consent', 'smijemo': '(we) may / are allowed', 'fotografiju': 'photograph', 'zaštiti': 'protection', 'podataka': 'data', 'aplikacije': 'apps',
  'prate': 'follow / track', 'svakom': 'every', 'uglu': 'corner', 'tehnologija': 'technology', 'etike': 'ethics', 'krivično': 'criminal (krivično djelo = criminal offence)',
  'ako': 'if', 'samovozeći': 'self-driving', 'izazove': 'causes', 'nesreću': 'accident', 'inženjeri': 'engineers', 'svoju': 'their / own', 'tražimo': '(we) demand / ask for',
  'potpunu': 'complete / full', 'predugačka': 'too long', 'taj': 'that', 'koristi': 'is used (se koristi)', 'razlikuje': 'differs (se razlikuje)', 'razgovornog': 'colloquial (language)',
  'kaže': 'says (se kaže = one says)', 'lahko': 'easily / easy (Bosnian form)', 'lako': 'easily / easy', 'bosanskog': 'Bosnian', 'dozvoljava': 'allows', 'oba': 'both',
  'oblika': 'forms', 'govori': 'speaks', 'krajiškim': 'Krajina (adjective)', 'dijalektom': 'dialect', 'može': 'can', 'pala': 'fell', 'mu': 'to him / his', 'sjekira': 'axe',
  'med': 'honey', 'sreće': 'luck', 'prenesenom': 'figurative (u prenesenom značenju = figuratively)', 'značenju': 'meaning', 'prevelo': 'be translated (bi se prevelo)',
  'smisla': 'sense / point', 'prevoditi': 'to translate', 'originala': 'the original', 'derviš': 'dervish', 'smrt': 'death', 'bosanske': 'Bosnian', 'književnosti': 'literature',
  'mak': 'Mak (poet)', 'dizdar': 'Dizdar (poet)', 'kamenog': 'stone (adjective)', 'spavača': 'sleeper', 'čitali': 'read', 'pripovijetke': 'short stories', 'zije': 'Zija (writer)',
  'dizdarevića': 'Dizdarević (writer)', 'glavni': 'main', 'kome': 'whose / to whom', 'ubili': 'killed', 'romana': 'novel', 'dešava': 'happens / takes place (se dešava)',
  'travniku': 'Travnik (town)', 'travnička': 'Travnik (adjective)', 'ive': 'Ivo (writer)', 'andrića': 'Andrić (writer)', 'potvrđena': 'confirmed', 'tek': 'only / not until',
  'snimanja': 'scan / recording', 'operisao': 'operated', 'brz': 'quick / fast', 'ozbiljne': 'serious', 'nuspojave': 'side effects', 'bolest': 'disease / illness',
  'uspješno': 'successfully', 'liječimo': '(we) treat', 'javno': 'public', 'zdravstvo': 'health care', 'preopterećeno': 'overloaded', 'ide': 'goes', 'privatnu': 'private',
  'kliniku': 'clinic', 'davanje': 'giving', 'mita': 'bribes / bribery', 'ljekarima': 'doctors', 'puna': 'full', 'jutra': 'morning', 'medicinske': 'medical (medicinska sestra = nurse)',
  'odlaze': '(they) leave', 'odliv': 'outflow (odliv mozgova = brain drain)', 'mozgova': 'brains', 'prijeti': 'threatens', 'zdravstvenom': 'health (adjective)', 'sistemu': 'system',
  'većini': 'most / majority', 'zemalja': 'countries', 'darivanje': 'donation', 'organa': 'organs', 'spašava': 'saves', 'pacijent': 'patient', 'pitanje': 'question / issue',
  'etičko': 'ethical', 'nasljedna': 'hereditary', 'testirali': 'tested', 'cijelu': 'whole', 'porodicu': 'family', 'zanemaren': 'neglected', 'pješačka': 'pedestrian',
  'novog': 'new', 'tržnog': 'shopping (tržni centar = shopping centre)', 'centra': 'centre', 'izazvala': 'caused / sparked', 'proteste': 'protests', 'naselja': 'settlements / neighbourhoods',
  'nastala': 'arose / developed', 'površina': 'surface / area (zelena površina = green space)', 'dragocjena': 'precious', 'srušiti': 'to demolish / to knock down', 'staru': 'old',
  'proglašena': 'declared', 'nacionalnim': 'national', 'spomenikom': 'monument', 'neboderi': 'skyscrapers', 'promijenili': 'changed', 'izgled': 'appearance / look',
  'rupa': 'holes', 'gelera': 'shrapnel', 'vijećnice': 'City Hall (in Sarajevo)', 'trajala': 'lasted', 'stare': 'old', 'avliju': 'courtyard', 'česmom': 'fountain',
  'nepodnošljiva': 'unbearable', 'prigradskom': 'suburban', 'naselju': 'neighbourhood', 'velikom': 'big', 'čovjek': 'person / man', 'života': 'life', 'sporiji': 'slower',
  'mahali': 'mahala (neighbourhood)', 'poznaju': 'know (each other)', 'filozofi': 'philosophers', 'stoljećima': 'for centuries', 'raspravljaju': 'debate / discuss',
  'postojanju': 'existence', 'boga': 'God', 'vjeruješ': '(you) believe', 'sudbinu': 'fate', 'pomogla': 'helped', 'teškim': 'hard / difficult', 'vremenima': 'times',
  'početak': 'beginning', 'mudrosti': 'wisdom', 'zaista': 'really / truly', 'volju': 'will', 'zla': 'evil', 'uči': 'is learned (se uči)', 'rijetko': 'rarely',
  'nagrađuje': 'is rewarded (se nagrađuje)', 'podnosim': '(I) stand / tolerate', 'žrtve': 'victims', 'čekaju': '(they) wait', 'pravdu': 'justice', 'šutnja': 'silence',
  'nepravdom': 'injustice', 'saučesništvo': 'complicity', 'kupiti': 'to buy', 'veliku': 'great / big', 'roditeljima': 'parents', 'vrlina': 'virtue', 'koju': 'which / that',
  'naučio': 'learned (man)', 'djeda': 'grandfather', 'materijalne': 'material', 'stvari': 'things', 'prolazno': 'fleeting', 'djela': 'deeds / works', 'ostaju': 'remain',
});
})();
