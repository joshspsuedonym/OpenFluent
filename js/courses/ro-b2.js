// OpenFluent: Romanian, B2 (units 31–40).
(() => {
const C = window.OL_COURSES.ro;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Careers', 'Discuss applications and career moves', `
    <h3>A process and its result</h3>
    <p>Compare <b>postul oferit</b> and <b>posturile oferite</b>. A participle describing a noun agrees with it like an adjective.</p>
    <h3>Looking back</h3>
    <p>With <b>de când</b>, a present verb can describe work that continues today. <b>Lucrez aici de când am absolvit</b> means “I have worked here since I graduated”.</p>`, [
    L('Applying', [
      ['candidatură', 'application (for a position)'],
      ['post', 'position', 'post'],
      ['cerință', 'requirement'],
      ['angajator', 'employer'],
      ['competență', 'skill', 'competence'],
      ['depun', 'I submit'],
    ], [
      ['Mi-am depus candidatura pentru postul vacant.', 'I applied for the vacant position.', 'I submitted my application for the vacancy.'],
      ['Îndeplinesc toate cerințele postului.', 'I meet all the job requirements.'],
      ['Angajatorul cere două recomandări.', 'The employer requires two references.', 'The employer asks for two recommendations.'],
      ['Ce competențe ați dobândit la curs?', 'What skills did you acquire on the course?'],
      ['Posturile oferite presupun deplasări.', 'The positions on offer involve travel.'],
    ]),
    L('Advancement', [
      ['promovare', 'promotion'],
      ['funcție', 'role', 'office'],
      ['responsabilitate', 'responsibility'],
      ['mărire', 'raise', 'increase'],
      ['performanță', 'performance'],
      ['conduc', 'I lead', 'I drive'],
    ], [
      ['Promovarea vine cu responsabilități noi.', 'The promotion comes with new responsibilities.'],
      ['Ocup această funcție de trei ani.', 'I have held this position for three years.'],
      ['Am cerut o mărire de salariu.', 'I asked for a pay rise.', 'I asked for a raise.'],
      ['Cum se evaluează performanța echipei?', "How is the team's performance assessed?"],
      ['Conduc echipa de când a plecat Irina.', 'I have led the team since Irina left.'],
    ]),
    L('Changing jobs', [
      ['demisie', 'resignation'],
      ['preaviz', 'notice period'],
      ['ofertă', 'offer'],
      ['carieră', 'career'],
      ['domeniu', 'field of work'],
      ['renunț', 'I give up', 'I quit'],
    ], [
      ['Mi-am dat demisia luna trecută.', 'I resigned last month.', 'I quit last month.'],
      ['Cât durează perioada de preaviz?', 'How long is the notice period?'],
      ['Aș accepta oferta dacă aș putea lucra de acasă.', 'I would accept the offer if I could work from home.'],
      ['Vreau să lucrez în alt domeniu.', 'I want to work in a different field.'],
      ['Nu renunț la carieră, doar schimb firma.', 'I am not giving up my career, just changing companies.'],
    ]),
  ], { title: 'Un pas în lateral', lines: [
    ['Irina', 'De ce ai refuzat promovarea?', 'Why did you turn down the promotion?'],
    ['Dan', 'Aș fi condus trei echipe.', 'I would have managed three teams.'],
    ['Irina', 'Tocmai asta îți doreai acum un an.', 'That is exactly what you wanted a year ago.'],
    ['Dan', 'Între timp am descoperit că îmi place să predau.', 'Meanwhile I discovered I like teaching.'],
    ['Irina', 'Și ai de gând să pleci din firmă?', 'And are you planning to leave the company?'],
    ['Dan', 'Nu, am propus un curs pentru colegii noi.', 'No, I proposed a course for new colleagues.'],
    ['Irina', 'Cine îl ține?', 'Who is teaching it?'],
    ['Dan', 'Eu, dacă mă ajuți cu prima lecție.', 'I am, if you help me with the first lesson.'],
  ], q: [
    ['What has changed for Dan?', ['He enjoys teaching', 'He wants to resign', 'He dislikes his colleagues']],
    ['Who is the course for?', ['New colleagues', 'Team leaders', 'Customers']],
  ] }),

  U('Media', 'Assess reporting and online reactions', `
    <h3>A claim at a distance</h3>
    <p><b>Ar fi</b> plus a participle can mark unconfirmed news. <b>Ar fi plecat</b> may mean “reportedly left”. Context separates this from an imagined past.</p>
    <h3>Whose view?</h3>
    <p>Use <b>potrivit</b> with the dative. Compare <b>sursa</b> (the source) and <b>potrivit sursei</b> (according to the source).</p>`, [
    L('Headlines', [
      ['titlu', 'title', 'headline'],
      ['sursă', 'source'],
      ['reportaj', 'feature report'],
      ['jurnalist', 'journalist'],
      ['public', 'I publish', 'public'],
      ['verific', 'I check', 'I verify'],
    ], [
      ['Titlul nu reflectă conținutul articolului.', 'The headline does not reflect the content of the article.'],
      ['Potrivit sursei, primarul ar fi demisionat.', 'According to the source the mayor reportedly resigned.'],
      ['Jurnalista a verificat informația înainte de publicare.', 'The journalist checked the information before publication.'],
      ['Am urmărit un reportaj despre sate izolate.', 'I watched a report about isolated villages.'],
      ['Nu public nimic fără acordul tău.', 'I publish nothing without your consent.', 'I will not publish anything without your permission.'],
    ]),
    L('Networks', [
      ['rețea', 'network'],
      ['postare', 'post (online)'],
      ['comentariu', 'comment'],
      ['distribui', 'I share', 'I distribute'],
      ['urmăresc', 'I follow', 'I watch'],
      ['zvon', 'rumour'],
    ], [
      ['Urmăresc câțiva jurnaliști pe rețelele sociale.', 'I follow a few journalists on social media.'],
      ['Postarea a stârnit sute de comentarii.', 'The post sparked hundreds of comments.'],
      ['Verific sursa înainte să distribui o știre.', 'I check the source before sharing a news story.'],
      ['Zvonul s-a răspândit în câteva ore.', 'The rumour spread in a few hours.'],
      ['Am șters comentariul la cererea ei.', 'I deleted the comment at her request.'],
    ]),
    L('Public opinion', [
      ['sondaj', 'poll', 'survey'],
      ['opinie', 'view', 'opinion'],
      ['încredere', 'trust', 'confidence'],
      ['influență', 'influence'],
      ['majoritate', 'majority'],
      ['publicitate', 'advertising', 'publicity'],
    ], [
      ['Sondajul măsoară încrederea în presă.', 'The poll measures trust in the press.'],
      ['Majoritatea celor întrebați au refuzat să răspundă.', 'Most of those asked refused to answer.'],
      ['Publicitatea ne influențează alegerile.', 'Advertising influences our choices.'],
      ['Ce influență are presa asupra opiniei publice?', 'What influence does the press have on public opinion?'],
      ['Mi-am schimbat opinia după interviu.', 'I changed my mind after the interview.', 'I changed my opinion after the interview.'],
    ]),
  ], { title: 'O cifră în titlu', lines: [
    ['Ana', 'Scrie că orașul vrea un stadion nou.', 'It says the city wants a new stadium.'],
    ['Ion', 'Cine a făcut sondajul?', 'Who conducted the poll?'],
    ['Ana', 'Un ziar local, după meciul de ieri.', "A local paper, after yesterday's match."],
    ['Ion', 'Și unde au pus întrebarea?', 'And where did they ask the question?'],
    ['Ana', 'La ieșirea din stadion.', 'At the stadium exit.'],
    ['Ion', 'Atunci știm ce vor spectatorii.', 'Then we know what the spectators want.'],
    ['Ana', 'Ai dreptate, schimb titlul.', 'You are right, I will change the headline.'],
    ['Ion', 'Și trece și numărul celor întrebați.', 'And include the number of people surveyed too.'],
  ], q: [
    ['Why is the headline misleading?', ['Only spectators were asked', 'The match was cancelled', 'It names the wrong city']],
    ['What does Ion want added?', ['The sample size', 'The score', 'The ticket price']],
  ] }),

  U('Science and health', 'Read a study and discuss access to care', `
    <h3>Reporting results</h3>
    <p>In <b>au fost analizate datele</b>, the verb and participle match the plural <b>datele</b>. The researcher can remain unnamed.</p>
    <h3>A limit on conclusions</h3>
    <p><b>Fără să</b> introduces an action that did not take place. <b>Fără să știm</b> means “without our knowing”.</p>`, [
    L('Research', [
      ['studiu', 'study (research)'],
      ['cercetător', 'researcher'],
      ['date', 'data', 'dates'],
      ['rezultat', 'result'],
      ['legătură', 'link', 'connection'],
      ['participant', 'participant'],
    ], [
      ['Studiul a inclus o mie de participanți.', 'The study included a thousand participants.'],
      ['Cercetătorii au analizat datele separat.', 'The researchers analysed the data separately.'],
      ['Rezultatele au fost publicate în mai.', 'The results were published in May.'],
      ['Există o legătură între somn și memorie?', 'Is there a link between sleep and memory?'],
      ['Nu putem compara grupurile fără să știm vârsta participanților.', "We cannot compare the groups without knowing the participants' ages."],
    ]),
    L('Habits', [
      ['obicei', 'habit', 'custom'],
      ['somn', 'sleep'],
      ['mișcare', 'movement', 'exercise'],
      ['alimentație', 'diet', 'nutrition'],
      ['ritm', 'pace', 'rhythm'],
      ['zilnic', 'daily'],
    ], [
      ['Îmi notez zilnic orele de somn.', 'I record my hours of sleep daily.'],
      ['Am prins obiceiul de a merge pe jos.', 'I got into the habit of walking.'],
      ['Ce înțelegi prin alimentație echilibrată?', 'What do you mean by a balanced diet?'],
      ['Fac mișcare în ritmul meu.', 'I exercise at my own pace.'],
      ['Mi-am schimbat obiceiurile de când lucrez acasă.', 'I have changed my habits since I started working from home.'],
    ]),
    L('Services', [
      ['spital', 'hospital'],
      ['pacient', 'patient'],
      ['asigurare', 'insurance'],
      ['consultație', 'consultation'],
      ['trimitere', 'referral'],
      ['acces', 'access'],
    ], [
      ['Accesul la servicii diferă de la sat la sat.', 'Access to services varies from village to village.'],
      ['Pacienții au așteptat o oră pe hol.', 'The patients waited an hour in the corridor.'],
      ['Cât a durat consultația?', 'How long did the consultation last?'],
      ['Am primit o trimitere la specialist.', 'I got a referral to a specialist.'],
      ['Am întrebat dacă asigurarea acoperă consultația.', 'I asked if the insurance covers the consultation.'],
    ]),
  ], { title: 'Pașii lipsă', lines: [
    ['Mara', 'Potrivit datelor, duminica nu faci deloc mișcare.', 'According to the data you get no exercise on Sundays.'],
    ['Dan', 'Duminica merg la munte.', 'I go hiking in the mountains on Sundays.'],
    ['Mara', 'Și de ce nu apare niciun pas?', 'Then why is there not a single step?'],
    ['Dan', 'Cu ce măsori pașii?', 'What are you measuring steps with?'],
    ['Mara', 'Cu aplicația de pe telefonul tău.', 'With the app on your phone.'],
    ['Dan', 'Iar telefonul rămâne acasă.', 'And the phone stays at home.'],
    ['Mara', 'Atunci ce trec în tabel?', 'Then what do I put in the table?'],
    ['Dan', 'Lipsă de date, nu lipsă de mișcare.', 'Missing data, not missing exercise.'],
  ], q: [
    ['What does Dan do on Sundays?', ['Goes to the mountains', 'Stays home', 'Visits a hospital']],
    ['What caused the gap?', ['He leaves his phone behind', 'A broken screen', 'An empty battery']],
  ] }),

  U('Climate and energy', 'Explain climate trends and energy choices', `
    <h3>Rates of change</h3>
    <p><b>Cu</b> marks a difference and <b>la</b> marks the new value. <b>A scăzut cu două grade</b> means it dropped by two degrees.</p>
    <h3>Making conditions explicit</h3>
    <p>Use <b>cu condiția să</b> for “provided that”. Follow it with the subjunctive, as in <b>cu condiția să avem timp</b>.</p>`, [
    L('Climate', [
      ['climă', 'climate'],
      ['temperatură', 'temperature'],
      ['secetă', 'drought'],
      ['inundație', 'flood'],
      ['emisii', 'emissions'],
      ['grad', 'degree'],
    ], [
      ['Clima regiunii s-a schimbat treptat.', 'The climate of the region has changed gradually.'],
      ['Temperatura a scăzut cu trei grade.', 'The temperature dropped by three degrees.'],
      ['Seceta a afectat recolta de anul acesta.', "The drought affected this year's harvest."],
      ['După inundații, podul a rămas închis.', 'After the floods the bridge remained closed.'],
      ['Cum se măsoară emisiile de carbon?', 'How are carbon emissions measured?'],
    ]),
    L('Power', [
      ['energie', 'energy'],
      ['consum', 'consumption'],
      ['electricitate', 'electricity'],
      ['panou', 'panel'],
      ['solar', 'solar'],
      ['resursă', 'resource'],
    ], [
      ['Am redus consumul de energie.', 'We reduced energy consumption.', 'I reduced my energy use.'],
      ['Școala produce electricitate cu panouri solare.', 'The school generates electricity with solar panels.'],
      ['Resursele locale sunt limitate.', 'Local resources are limited.'],
      ['Câtă energie consumă clădirea iarna?', 'How much energy does the building use in winter?'],
      ['Panourile au fost montate pe acoperiș.', 'The panels were installed on the roof.'],
    ]),
    L('Solutions', [
      ['reciclez', 'I recycle'],
      ['reduc', 'I reduce'],
      ['deșeuri', 'waste'],
      ['transport', 'transport'],
      ['măsură', 'measure'],
      ['eficient', 'efficient', 'effective'],
    ], [
      ['Cum putem reduce cantitatea de deșeuri?', 'How can we reduce the amount of waste?'],
      ['Reciclăm hârtia la birou.', 'We recycle paper at the office.'],
      ['Măsura ar fi eficientă pe termen lung.', 'The measure would be effective in the long term.'],
      ['Aș folosi transportul public dacă ar circula mai des autobuzele.', 'I would use public transport if buses ran more often.'],
      ['Acceptăm cu condiția să păstrăm copacii.', 'We agree provided we keep the trees.'],
    ]),
  ], { title: 'Umbra', lines: [
    ['Dan', 'Am găsit un loc pentru panouri.', 'I found a place for the panels.'],
    ['Ioana', 'Pe acoperișul școlii?', 'On the school roof?'],
    ['Dan', 'Nu, în curte, în locul celor doi copaci.', 'No, in the yard, in place of the two trees.'],
    ['Ioana', 'Și vara unde se joacă elevii?', 'And where do the pupils play in summer?'],
    ['Dan', 'Ai dreptate, acolo e singurul loc cu umbră.', 'You are right, that is the only shady spot.'],
    ['Ioana', 'Dar parcarea de lângă școală?', 'What about the car park by the school?'],
    ['Dan', 'Am putea pune panourile deasupra mașinilor.', 'We could put the panels above the cars.'],
    ['Ioana', 'Așa câștigăm și umbră, și energie.', 'That way we gain both shade and energy.'],
  ], q: [
    ['What would the first plan remove?', ['Trees', 'Parking spaces', 'The roof']],
    ['Where could panels serve two purposes?', ['Over the cars', 'Inside the school', 'Under the trees']],
  ] }),

  U('Society', 'Discuss opportunity, migration and generations', `
    <h3>Equal access</h3>
    <p>After <b>același</b> use a noun without a definite ending. Compare <b>același venit</b>, <b>aceeași șansă</b> and <b>aceleași șanse</b>.</p>
    <h3>Contrasting groups</h3>
    <p>Pair <b>unii</b> with <b>alții</b> for “some” and “others”. The feminine pair is <b>unele</b> and <b>altele</b>.</p>`, [
    L('Opportunity', [
      ['inegalitate', 'inequality'],
      ['șansă', 'chance', 'opportunity'],
      ['sărăcie', 'poverty'],
      ['sprijin', 'support'],
      ['diferență', 'difference'],
      ['egal', 'equal'],
    ], [
      ['Nu toți copiii au aceleași șanse.', 'Not all children have the same opportunities.'],
      ['Inegalitatea se vede și în școli.', 'Inequality is visible in schools too.'],
      ['Familia a ieșit din sărăcie.', 'The family escaped poverty.'],
      ['Sprijinul primit a făcut diferența.', 'The support we received made the difference.', 'The support received made a difference.'],
      ['Cerem acces egal la educație.', 'We demand equal access to education.'],
    ]),
    L('Migration', [
      ['migrație', 'migration'],
      ['străinătate', 'abroad'],
      ['graniță', 'border'],
      ['refugiat', 'refugee'],
      ['integrare', 'integration'],
      ['origine', 'origin'],
    ], [
      ['Migrația a schimbat viața satului.', 'Migration has changed village life.'],
      ['Unii lucrează în străinătate, alții s-au întors.', 'Some work abroad, others have returned.'],
      ['Am trecut granița cu trenul.', 'We crossed the border by train.', 'I crossed the border by train.'],
      ['Asociația sprijină integrarea refugiaților.', 'The association supports the integration of refugees.'],
      ['Se întoarce des în țara de origine.', 'She often returns to her home country.', 'He often returns to his country of origin.'],
    ]),
    L('Age groups', [
      ['generație', 'generation'],
      ['tânăr', 'young', 'young person'],
      ['vârstnic', 'elderly', 'older person'],
      ['pensie', 'pension'],
      ['respect', 'respect'],
      ['dialog', 'dialogue'],
    ], [
      ['Trei generații locuiesc sub același acoperiș.', 'Three generations live under the same roof.'],
      ['Tinerii cer să fie ascultați.', 'Young people ask to be heard.'],
      ['Centrul oferă sprijin persoanelor vârstnice.', 'The centre offers support to older people.'],
      ['După ce a ieșit la pensie, a început să picteze.', 'After retiring she started painting.', 'After he retired he began to paint.'],
      ['Dialogul presupune respect reciproc.', 'Dialogue requires mutual respect.'],
    ]),
  ], { title: 'Schimb de lecții', lines: [
    ['Irina', 'La centru organizăm cursuri pentru vârstnici.', 'At the centre we organise classes for older people.'],
    ['Ion', 'Și ce îi învățați?', 'And what do you teach them?'],
    ['Irina', 'Cum să vorbească prin internet cu familia din străinătate.', 'How to talk online to family abroad.'],
    ['Ion', 'Bunica mea ar putea să predea cursul.', 'My grandmother could teach the course.'],
    ['Irina', 'Chiar se pricepe atât de bine?', 'Is she really that good at it?'],
    ['Ion', 'Ea m-a învățat pe mine.', 'She taught me.'],
    ['Irina', 'Atunci de ce s-a înscris la noi?', 'Then why did she sign up with us?'],
    ['Ion', 'Ca să cunoască oameni din cartier.', 'To meet people in the neighbourhood.'],
  ], q: [
    ['Who taught Ion?', ['His grandmother', 'Irina', 'A neighbour']],
    ['Why did she enrol?', ['To meet people', 'To buy a computer', 'To travel abroad']],
  ] }),

  U('Rights and justice', 'Discuss rights and follow a case', `
    <h3>A right to do something</h3>
    <p>Follow <b>dreptul de a</b> with an infinitive, as in <b>dreptul de a alege</b>. Use <b>la</b> before a noun such as <b>educație</b>.</p>
    <h3>Naming the agent</h3>
    <p>In a passive sentence, <b>de către</b> introduces the person or institution responsible. It is common in formal reports.</p>`, [
    L('Rights', [
      ['drept', 'right (entitlement)'],
      ['libertate', 'freedom'],
      ['egalitate', 'equality'],
      ['cetățean', 'citizen'],
      ['apăr', 'I defend'],
      ['încălcare', 'violation'],
    ], [
      ['Fiecare cetățean are dreptul de a întreba.', 'Every citizen has the right to ask.'],
      ['Cum îți aperi drepturile?', 'How do you defend your rights?'],
      ['Libertatea de exprimare a fost tema serii.', 'Freedom of expression was the theme of the evening.'],
      ['Cerem egalitate în fața legii.', 'We demand equality before the law.'],
      ['Au semnalat o încălcare a regulilor.', 'They reported a breach of the rules.'],
    ]),
    L('Courts', [
      ['instanță', 'court'],
      ['avocat', 'lawyer'],
      ['judecător', 'judge'],
      ['proces', 'trial', 'process'],
      ['martor', 'witness'],
      ['decizie', 'decision'],
    ], [
      ['Procesul a durat mai bine de un an.', 'The trial lasted over a year.'],
      ['Martorul a fost audiat de către judecător.', 'The witness was questioned by the judge.'],
      ['Avocata a cerut o pauză.', 'The lawyer asked for a break.'],
      ['Instanța a amânat decizia.', 'The court postponed the decision.'],
      ['Decizia poate fi contestată?', 'Can the decision be challenged?', 'Can the decision be appealed?'],
    ]),
    L('Crime', [
      ['furt', 'theft'],
      ['victimă', 'victim'],
      ['poliție', 'police'],
      ['anchetă', 'investigation'],
      ['suspect', 'suspect'],
      ['dovadă', 'evidence', 'proof'],
    ], [
      ['Am anunțat poliția imediat după furt.', 'I notified the police immediately after the theft.'],
      ['Victima a recunoscut bicicleta.', 'The victim recognised the bicycle.'],
      ['Ancheta este încă în curs.', 'The investigation is still underway.'],
      ['Suspectul neagă că a fost acolo.', 'The suspect denies being there.'],
      ['Nu există suficiente dovezi.', 'There is insufficient evidence.', 'There is not enough evidence.'],
    ]),
  ], { title: 'Martora', lines: [
    ['Mara', 'Am primit o scrisoare de la instanță.', 'I got a letter from the court.'],
    ['Dan', 'În legătură cu furtul din magazin?', 'About the theft at the shop?'],
    ['Mara', 'Da, mă cheamă ca martoră.', 'Yes, I am being called as a witness.'],
    ['Dan', 'Dar erai afară când s-a întâmplat.', 'But you were outside when it happened.'],
    ['Mara', 'Tocmai de aceea vor să mă audieze.', 'That is precisely why they want to question me.'],
    ['Dan', 'Ai văzut cine a ieșit?', 'Did you see who came out?'],
    ['Mara', 'Nu, dar am văzut la ce oră s-a stins lumina.', 'No, but I saw what time the light went out.'],
    ['Dan', 'Deci îi interesează ora, nu persoana.', 'So they are interested in the time, not the person.'],
  ], q: [
    ['Where was Mara?', ['Outside', 'At the till', 'In court']],
    ['What can she establish?', ['When the light went out', 'Who stole something', 'What was stolen']],
  ] }),

  U('The economy', 'Follow business news and describe a venture', `
    <h3>A share or a change?</h3>
    <p><b>Zece la sută din</b> introduces a share of a total. <b>Cu zece la sută</b> measures a change.</p>
    <h3>As one thing changes</h3>
    <p>Use <b>pe măsură ce</b> to show two developments happening together. Both clauses can take ordinary present forms.</p>`, [
    L('Business', [
      ['afacere', 'business', 'deal'],
      ['client', 'customer', 'client'],
      ['profit', 'profit'],
      ['pierdere', 'loss'],
      ['vânzări', 'sales'],
      ['cost', 'cost'],
    ], [
      ['Afacerea atrage clienți din tot orașul.', 'The business attracts customers from all over town.'],
      ['Vânzările au crescut cu zece la sută.', 'Sales rose by ten percent.', 'Sales increased by ten percent.'],
      ['Firma a înregistrat pierderi în primul an.', 'The company recorded losses in its first year.'],
      ['Profitul depinde și de costurile de transport.', 'Profit also depends on transport costs.'],
      ['Clienții cer produse locale.', 'Customers want local products.'],
    ]),
    L('Indicators', [
      ['economie', 'economy'],
      ['inflație', 'inflation'],
      ['șomaj', 'unemployment'],
      ['producție', 'production'],
      ['cerere', 'demand', 'request'],
      ['export', 'export'],
    ], [
      ['Economia a crescut mai lent decât se anticipa.', 'The economy grew more slowly than expected.'],
      ['Rata inflației a scăzut în iunie.', 'The inflation rate fell in June.'],
      ['Șomajul rămâne ridicat în regiune.', 'Unemployment remains high in the region.'],
      ['Producția crește pe măsură ce crește cererea.', 'Production rises as demand increases.'],
      ['Jumătate din producție merge la export.', 'Half of the output is exported.'],
    ]),
    L('Starting up', [
      ['investiție', 'investment'],
      ['capital', 'capital (funds)'],
      ['fondator', 'founder'],
      ['partener', 'partner'],
      ['lansare', 'launch'],
      ['risc', 'risk'],
    ], [
      ['Investiția inițială a fost modestă.', 'The initial investment was modest.'],
      ['Fondatorii au adus capital propriu.', 'The founders contributed their own capital.'],
      ['Căutăm un partener pe termen lung.', 'We are looking for a long-term partner.'],
      ['Lansarea a fost amânată din lipsă de fonduri.', 'The launch was postponed for lack of funds.'],
      ['Cine își asumă riscul?', 'Who takes the risk?', 'Who bears the risk?'],
    ]),
  ], { title: 'Brutăria', lines: [
    ['Ion', 'Am vândut de două ori mai multă pâine.', 'We sold twice as much bread.'],
    ['Ana', 'Atunci de ce a scăzut profitul?', 'Then why did profit fall?'],
    ['Ion', 'Am început să livrăm în satele vecine.', 'We started delivering to nearby villages.'],
    ['Ana', 'Și nu cereți nimic pentru transport?', 'And you charge nothing for delivery?'],
    ['Ion', 'Nu, iar mașina pleacă uneori cu trei pâini.', 'No, and sometimes the car goes out with three loaves.'],
    ['Ana', 'De ce nu adunați comenzile de pe aceeași rută?', 'Why not group orders on the same route?'],
    ['Ion', 'Ar însemna să livrăm mai rar.', 'That would mean delivering less often.'],
    ['Ana', 'Întrebați clienții dacă ar accepta.', 'Ask customers if they would agree.'],
  ], q: [
    ['What cut into profit?', ['Delivery costs', 'Falling sales', 'Rent']],
    ['What trade-off does Ana suggest?', ['Fewer trips with more orders', 'Smaller loaves', 'Fewer customers']],
  ] }),

  U('Arts and criticism', 'Write a review and interpret a work', `
    <h3>What impressed whom?</h3>
    <p>In <b>m-a impresionat jocul</b>, the acting is the subject. Several details give <b>m-au impresionat detaliile</b>.</p>
    <h3>Possible readings</h3>
    <p><b>S-ar putea să</b> suggests one possible reading. Use the subjunctive, as in <b>s-ar putea să fie</b> (it might be).</p>`, [
    L('Reviews', [
      ['recenzie', 'review'],
      ['regizor', 'director (film)'],
      ['rol', 'part (acting)'],
      ['critic', 'critic', 'critical'],
      ['aplauze', 'applause'],
      ['impresionează', 'impresses'],
    ], [
      ['Am scris o recenzie a spectacolului.', 'I wrote a review of the show.'],
      ['Regizorul i-a oferit rolul principal.', 'The director offered her the lead role.', 'The director offered him the main part.'],
      ['Criticii au lăudat jocul actorilor.', 'The critics praised the acting.'],
      ['Publicul a izbucnit în aplauze.', 'The audience burst into applause.'],
      ['M-au impresionat ultimele scene.', 'The final scenes impressed me.', 'I was impressed by the last scenes.'],
    ]),
    L('Taste', [
      ['stil', 'style'],
      ['original', 'original'],
      ['banal', 'trite', 'ordinary'],
      ['subtil', 'subtle'],
      ['exagerat', 'exaggerated'],
      ['atrage', 'attracts'],
    ], [
      ['Stilul ei e ușor de recunoscut.', 'Her style is easy to recognise.'],
      ['Ideea pare banală la prima vedere.', 'The idea seems ordinary at first glance.'],
      ['Mă atrage umorul subtil al autorului.', "I am drawn to the author's subtle humour."],
      ['Reacția mi s-a părut exagerată.', 'I thought the reaction was exaggerated.'],
      ['Finalul e mai original decât începutul.', 'The ending is more original than the beginning.'],
    ]),
    L('Interpretations', [
      ['simbol', 'symbol'],
      ['sens', 'meaning', 'sense'],
      ['a coincide', 'to coincide'],
      ['interpretare', 'interpretation'],
      ['sugerează', 'suggests'],
      ['intenție', 'intention'],
    ], [
      ['Ce sugerează ușa deschisă?', 'What does the open door suggest?'],
      ['Apa devine un simbol al libertății.', 'Water becomes a symbol of freedom.'],
      ['Titlul capătă un alt sens la final.', 'The title takes on a different meaning at the end.'],
      ['S-ar putea să fie o interpretare greșită.', 'It might be a mistaken interpretation.'],
      ['Mesajul nu coincide mereu cu intenția autorului.', "The message does not always match the author's intention."],
    ]),
  ], { title: 'Scaunul gol', lines: [
    ['Dan', 'Ce ți-a plăcut cel mai mult la spectacol?', 'What did you like best about the show?'],
    ['Irina', 'Scaunul gol din mijlocul scenei.', 'The empty chair in the middle of the stage.'],
    ['Dan', 'Eu tot așteptam să se așeze cineva.', 'I kept waiting for someone to sit down.'],
    ['Irina', 'Tocmai asta era ideea, cred.', 'I think that was the point.'],
    ['Dan', 'Crezi că simboliza absența tatălui?', "Do you think it symbolised the father's absence?"],
    ['Irina', 'Așa am scris în recenzie.', 'That is what I wrote in my review.'],
    ['Dan', 'Regizorul spune că actorul a lipsit aseară.', 'The director says the actor was absent last night.'],
    ['Irina', 'Cu atât mai bine că n-am citit interviul!', "All the better that I didn't read the interview!"],
  ], q: [
    ['What did Irina see in the chair?', ['A symbol of absence', 'An invitation to sit', 'A sign of wealth']],
    ['What complicates her reading?', ['An actor was absent', 'The father sat down', 'The chair was removed']],
  ] }),

  U('History and identity', 'Connect a place with its past', `
    <h3>Dates and centuries</h3>
    <p>For a masculine ordinal use <b>al</b> and the ending <b>-lea</b>. <b>În secolul al doilea</b> means “in the second century”.</p>
    <h3>Passing something on</h3>
    <p><b>Din generație în generație</b> repeats the same bare noun. The same pattern works for <b>din sat în sat</b> (from village to village).</p>`, [
    L('History', [
      ['istorie', 'history'],
      ['secol', 'century'],
      ['război', 'war'],
      ['pace', 'peace'],
      ['eveniment', 'event'],
      ['trecut', 'past'],
    ], [
      ['Istoria orașului începe acum opt secole.', 'The history of the city begins eight centuries ago.'],
      ['În secolul trecut, aici era o gară.', 'In the last century there was a station here.'],
      ['După război, familia s-a întors în sat.', 'After the war the family returned to the village.'],
      ['Pacea a durat doar câțiva ani.', 'Peace lasted only a few years.'],
      ['Cum privim azi evenimentele din trecut?', 'How do we view past events today?'],
    ]),
    L('Traditions', [
      ['tradiție', 'tradition'],
      ['sărbătoare', 'celebration', 'holiday'],
      ['port popular', 'traditional dress'],
      ['meșteșug', 'craft'],
      ['păstrez', 'I keep', 'I preserve'],
      ['transmit', 'I pass on'],
    ], [
      ['Păstrăm o tradiție veche de familie.', 'We keep an old family tradition.'],
      ['De sărbători ne întoarcem acasă.', 'We go home for the holidays.'],
      ['Portul popular diferă de la sat la sat.', 'Traditional dress varies from village to village.'],
      ['Meșteșugul se transmite din generație în generație.', 'The craft is passed down from generation to generation.'],
      ['Ce obiceiuri ai păstrat de la bunici?', 'What customs have you kept from your grandparents?'],
    ]),
    L('Identity', [
      ['identitate', 'identity'],
      ['rădăcini', 'roots'],
      ['limbă', 'language', 'tongue'],
      ['apartenență', 'belonging'],
      ['comunitate', 'community'],
      ['natal', 'native (birth)'],
    ], [
      ['Limba face parte din identitatea mea.', 'Language is part of my identity.'],
      ['M-am întors în orașul natal.', 'I returned to my hometown.'],
      ['Își caută rădăcinile în arhive.', 'She is looking for her roots in the archives.', 'He is tracing his roots in the archives.'],
      ['Comunitatea mi-a dat un sentiment de apartenență.', 'The community gave me a sense of belonging.'],
      ['Acasă vorbim două limbi.', 'We speak two languages at home.'],
    ]),
  ], { title: 'Cămașa', lines: [
    ['Mara', 'Am găsit cămașa asta în pod.', 'I found this shirt in the attic.'],
    ['Ion', 'E din satul bunicii, recunosc modelul.', "It is from Grandma's village, I recognise the pattern."],
    ['Mara', 'Atunci de ce are inițialele bunicului?', "Then why does it have Grandpa's initials?"],
    ['Ion', 'Pentru că bunica a cusut-o pentru el.', 'Because Grandma sewed it for him.'],
    ['Mara', 'Tu de unde știi?', 'How do you know?'],
    ['Ion', 'Mi-a arătat o fotografie de la nunta lor.', 'She showed me a photo from their wedding.'],
    ['Mara', 'O mai ai?', 'Do you still have it?'],
    ['Ion', 'Da, și pe spate scrie cine a făcut cămașa.', 'Yes, and it says on the back who made the shirt.'],
  ], q: [
    ['What did Ion recognise?', ['The pattern', 'The handwriting', 'The attic']],
    ['What supports his account?', ['A note on a photo', 'A village register', 'An old receipt']],
  ] }),

  U('Debate', 'Defend a position and find common ground', `
    <h3>Granting a point</h3>
    <p><b>Deși</b> introduces a fact that seems to conflict with the main claim. <b>Chiar dacă</b> can also introduce a hypothetical objection.</p>
    <h3>A clear alternative</h3>
    <p>In <b>fie azi, fie mâine</b> each alternative has its own <b>fie</b>. Use matching grammatical forms on both sides.</p>`, [
    L('Arguments', [
      ['argument', 'argument (reason)'],
      ['poziție', 'stance', 'position'],
      ['susțin', 'I maintain', 'I support'],
      ['exemplu', 'example'],
      ['convingător', 'convincing'],
      ['concluzie', 'conclusion'],
    ], [
      ['Pe ce argument îți bazezi poziția?', 'What argument is your position based on?'],
      ['Susțin că avem nevoie de timp.', 'I maintain that we need time.', 'I argue that we need time.'],
      ['Poți da un exemplu concret?', 'Can you give a specific example?'],
      ['Argumentul nu mi se pare convingător.', 'I do not find the argument convincing.'],
      ['Am ajuns la aceeași concluzie.', 'We reached the same conclusion.', 'I came to the same conclusion.'],
    ]),
    L('Objections', [
      ['obiecție', 'objection'],
      ['îndoială', 'doubt'],
      ['admit', 'I admit'],
      ['deși', 'although'],
      ['în schimb', 'by contrast', 'instead'],
      ['contest', 'I dispute'],
    ], [
      ['Am o singură obiecție.', 'I have just one objection.'],
      ['Admit că m-am înșelat.', 'I admit I was wrong.', 'I admit I was mistaken.'],
      ['Deși înțeleg motivul, contest decizia.', 'Although I understand the reason I dispute the decision.'],
      ['Am îndoieli în privința costurilor.', 'I have doubts about the costs.'],
      ['Ce propuneți în schimb?', 'What do you propose instead?', 'What do you suggest instead?'],
    ]),
    L('Agreement', [
      ['compromis', 'compromise'],
      ['acord', 'agreement'],
      ['propun', 'I propose', 'I suggest'],
      ['accept', 'I accept'],
      ['comun', 'common', 'shared'],
      ['fie', 'either (paired)'],
    ], [
      ['Propun să căutăm un punct comun.', 'I suggest we look for common ground.'],
      ['Accept un compromis cu o singură condiție.', 'I accept a compromise on one condition.'],
      ['Putem vota fie azi, fie mâine.', 'We can vote either today or tomorrow.'],
      ['În cele din urmă am ajuns la un acord.', 'We finally reached an agreement.'],
      ['Suntem de acord asupra scopului.', 'We agree on the goal.'],
    ]),
  ], { title: 'Ultimul autobuz', lines: [
    ['Ioana', 'Propun să prelungim programul autobuzelor.', 'I propose extending bus service hours.'],
    ['Dan', 'În fiecare seară? Ar costa prea mult.', 'Every evening? It would cost too much.'],
    ['Ioana', 'Dar după spectacole nu mai circulă nimic.', 'But nothing runs after the shows.'],
    ['Dan', 'Câte spectacole sunt pe săptămână?', 'How many shows are there a week?'],
    ['Ioana', 'Două, vinerea și sâmbăta.', 'Two, on Fridays and Saturdays.'],
    ['Dan', 'Atunci să încercăm doar în serile acelea.', "Then let's try just those evenings."],
    ['Ioana', 'Timp de o lună, ca să vedem câți oameni vin?', 'For a month, to see how many people come?'],
    ['Dan', 'De acord, apoi discutăm din nou.', 'Agreed, then we will discuss it again.'],
  ], q: [
    ['What concerns Dan?', ['Cost', 'Noise', 'Theatre capacity']],
    ['What will they test?', ['Later buses on show nights', 'Free tickets', 'Earlier shows']],
  ] }),
);

Object.assign(C.gloss, {
  'publicul': 'the audience', 'izbucnit': 'burst', 'mesajul': 'the message',
  'mi-am': 'I (past) for myself', 'depus': 'submitted', 'candidatura': 'the application', 'postul': 'the position',
  'vacant': 'vacant', 'îndeplinesc': 'I meet/fulfil', 'toate': 'all', 'cerințele': 'the requirements',
  'postului': 'of the job', 'angajatorul': 'the employer', 'cere': 'asks for', 'recomandări': 'recommendations/references',
  'competențe': 'skills', 'dobândit': 'acquired', 'posturile': 'the positions', 'oferite': 'offered',
  'deplasări': 'trips', 'promovarea': 'the promotion', 'responsabilități': 'responsibilities', 'noi': 'new/we',
  'ocup': 'I hold', 'cerut': 'requested', 'evaluează': 'assesses', 'performanța': 'the performance',
  'echipei': 'of the team', 'echipa': 'the team', 'plecat': 'left', 'irina': 'Irina (name)',
  'dat': 'given', 'demisia': 'the resignation', 'luna': 'the month', 'trecută': 'past/last',
  'perioada': 'the period', 'accepta': 'accept', 'oferta': 'the offer', 'lucra': 'work',
  'alt': 'other', 'doar': 'only', 'firma': 'the company', 'titlul': 'the title/headline',
  'reflectă': 'reflects', 'conținutul': 'the content', 'articolului': 'of the article', 'potrivit': 'according to/suitable',
  'sursei': 'of the source', 'primarul': 'the mayor', 'fi': 'be', 'demisionat': 'resigned',
  'jurnalista': 'the journalist', 'verificat': 'checked', 'informația': 'the information', 'publicare': 'publication',
  'urmărit': 'followed/watched', 'despre': 'about', 'sate': 'villages', 'izolate': 'isolated',
  'acordul': 'the agreement', 'jurnaliști': 'journalists', 'rețelele': 'the networks', 'sociale': 'social',
  'postarea': 'the post', 'stârnit': 'sparked', 'sute': 'hundreds', 'comentarii': 'comments',
  'sursa': 'the source', 'zvonul': 'the rumour', 'răspândit': 'spread', 'ore': 'hours',
  'șters': 'deleted', 'comentariul': 'the comment', 'ei': 'her/they', 'sondajul': 'the poll',
  'măsoară': 'measures', 'încrederea': 'the trust', 'presă': 'press', 'majoritatea': 'the majority',
  'celor': 'of those', 'întrebați': 'asked', 'refuzat': 'refused', 'răspundă': 'answer',
  'publicitatea': 'the advertising', 'influențează': 'influences', 'alegerile': 'the choices/elections', 'presa': 'the press',
  'asupra': 'on/over', 'opiniei': 'of the opinion', 'publice': 'public', 'opinia': 'the opinion',
  'studiul': 'the study', 'mie': 'thousand/to me', 'participanți': 'participants', 'cercetătorii': 'the researchers',
  'analizat': 'analysed', 'datele': 'the data', 'separat': 'separately', 'rezultatele': 'the results',
  'publicate': 'published', 'între': 'between', 'putem': 'we can', 'compara': 'compare',
  'grupurile': 'the groups', 'știm': 'we know', 'vârsta': 'the age', 'participanților': 'of the participants',
  'notez': 'I record', 'orele': 'the hours', 'prins': 'caught/acquired', 'obiceiul': 'the habit',
  'înțelegi': 'you understand', 'echilibrată': 'balanced', 'ritmul': 'the pace', 'obiceiurile': 'the habits',
  'servicii': 'services', 'diferă': 'varies', 'pacienții': 'the patients', 'așteptat': 'waited',
  'hol': 'corridor', 'durat': 'lasted', 'consultația': 'the consultation', 'specialist': 'specialist',
  'asigurarea': 'the insurance', 'acoperă': 'covers', 'clima': 'the climate', 'regiunii': 'of the region',
  'treptat': 'gradually', 'temperatura': 'the temperature', 'scăzut': 'fallen', 'grade': 'degrees',
  'seceta': 'the drought', 'afectat': 'affected', 'recolta': 'the harvest', 'inundații': 'floods',
  'podul': 'the bridge', 'rămas': 'remained', 'închis': 'closed', 'emisiile': 'the emissions',
  'carbon': 'carbon', 'redus': 'reduced', 'consumul': 'the consumption', 'școala': 'the school',
  'produce': 'produces', 'panouri': 'panels', 'solare': 'solar', 'resursele': 'the resources',
  'locale': 'local', 'limitate': 'limited', 'câtă': 'how much', 'consumă': 'uses',
  'clădirea': 'the building', 'panourile': 'the panels', 'montate': 'installed', 'acoperiș': 'roof',
  'reduce': 'reduce', 'cantitatea': 'the amount', 'reciclăm': 'we recycle', 'hârtia': 'the paper',
  'măsura': 'the measure', 'eficientă': 'effective', 'folosi': 'use', 'transportul': 'the transport',
  'circula': 'run/circulate', 'autobuzele': 'the buses', 'acceptăm': 'we accept', 'condiția': 'the condition',
  'păstrăm': 'we keep', 'copacii': 'the trees', 'toți': 'all', 'copiii': 'the children',
  'aceleași': 'the same', 'șanse': 'chances', 'inegalitatea': 'the inequality', 'vede': 'sees/is seen',
  'familia': 'the family', 'ieșit': 'exited', 'sprijinul': 'the support', 'diferența': 'the difference',
  'cerem': 'we ask for', 'educație': 'education', 'migrația': 'the migration', 'satului': 'of the village',
  'unii': 'some', 'lucrează': 'work(s)', 'alții': 'others', 's-au': 'they (reflexive past)',
  'întors': 'returned', 'granița': 'the border', 'asociația': 'the association', 'sprijină': 'supports',
  'integrarea': 'the integration', 'refugiaților': 'of refugees', 'întoarce': 'returns', 'țara': 'the country',
  'generații': 'generations', 'același': 'the same', 'tinerii': 'the young', 'ascultați': 'heard/listened to',
  'oferă': 'offers', 'persoanelor': 'to people', 'vârstnice': 'elderly', 'început': 'started',
  'picteze': 'paint', 'dialogul': 'the dialogue', 'presupune': 'involves', 'dreptul': 'the right',
  'întreba': 'ask', 'aperi': 'you defend', 'drepturile': 'the rights', 'libertatea': 'the freedom',
  'exprimare': 'expression', 'tema': 'the theme', 'serii': 'of the evening', 'fața': 'the face/front',
  'legii': 'of the law', 'semnalat': 'reported', 'regulilor': 'of the rules', 'procesul': 'the trial',
  'martorul': 'the witness', 'audiat': 'questioned', 'către': 'toward/by', 'avocata': 'the lawyer',
  'instanța': 'the court', 'amânat': 'postponed', 'decizia': 'the decision', 'contestată': 'challenged',
  'anunțat': 'notified', 'poliția': 'the police', 'imediat': 'immediately', 'victima': 'the victim',
  'recunoscut': 'recognised', 'ancheta': 'the investigation', 'suspectul': 'the suspect', 'neagă': 'denies',
  'suficiente': 'sufficient', 'dovezi': 'proofs/evidence', 'afacerea': 'the business', 'clienți': 'customers',
  'tot': 'all/still', 'vânzările': 'the sales', 'înregistrat': 'recorded', 'pierderi': 'losses',
  'primul': 'first', 'profitul': 'the profit', 'costurile': 'the costs', 'clienții': 'the customers',
  'produse': 'products', 'economia': 'the economy', 'anticipa': 'anticipated', 'rata': 'the rate',
  'inflației': 'of inflation', 'iunie': 'June', 'șomajul': 'unemployment', 'rămâne': 'remains',
  'ridicat': 'high', 'regiune': 'region', 'producția': 'the production', 'investiția': 'the investment',
  'inițială': 'initial', 'modestă': 'modest', 'fondatorii': 'the founders', 'adus': 'brought',
  'propriu': 'own', 'lansarea': 'the launch', 'amânată': 'postponed', 'lipsă': 'lack',
  'fonduri': 'funds', 'își': 'to oneself', 'asumă': 'assumes', 'riscul': 'the risk',
  'spectacolului': 'of the show', 'regizorul': 'the director', 'i-a': 'to him/her (past)', 'oferit': 'offered',
  'rolul': 'the role', 'criticii': 'the critics', 'lăudat': 'praised', 'jocul': 'the acting/game',
  'actorilor': 'of the actors', 'aplaudat': 'applauded', 'picioare': 'feet/legs', 'm-au': 'me (they did)',
  'impresionat': 'impressed', 'ultimele': 'the last', 'scene': 'scenes', 'stilul': 'the style',
  'ideea': 'the idea', 'banală': 'ordinary', 'umorul': 'the humour', 'al': 'of/the',
  'autorului': 'of the author', 'reacția': 'the reaction', 'mi': 'to me', 'părut': 'seemed',
  'exagerată': 'exaggerated', 'începutul': 'the beginning', 'ușa': 'the door', 'deschisă': 'open',
  'apa': 'the water', 'devine': 'becomes', 'libertății': 'of freedom', 'capătă': 'acquires',
  's-ar': 'would (reflexive)', 'greșită': 'wrong', 'coincide': 'matches', 'mereu': 'always',
  'intenția': 'the intention', 'istoria': 'the history', 'secole': 'centuries', 'secolul': 'the century',
  'pacea': 'the peace', 'privim': 'we view', 'evenimentele': 'the events', 'sărbători': 'holidays',
  'întoarcem': 'we return', 'portul': 'the dress/port', 'popular': 'traditional/popular', 'meșteșugul': 'the craft',
  'transmite': 'passes on', 'obiceiuri': 'customs', 'păstrat': 'kept', 'bunici': 'grandparents',
  'limba': 'the language', 'identitatea': 'the identity', 'caută': 'searches', 'rădăcinile': 'the roots',
  'arhive': 'archives', 'comunitatea': 'the community', 'sentiment': 'feeling', 'vorbim': 'we speak',
  'limbi': 'languages', 'bazezi': 'you base', 'poziția': 'the stance', 'concret': 'specific',
  'argumentul': 'the argument', 'înșelat': 'mistaken', 'îndoieli': 'doubts', 'privința': 'regard',
  'costurilor': 'of the costs', 'propuneți': 'you propose', 'punct': 'point', 'condiție': 'condition',
  'vota': 'vote', 'cele': 'the/those', 'suntem': 'we are', 'scopului': 'of the goal',
});
})();
