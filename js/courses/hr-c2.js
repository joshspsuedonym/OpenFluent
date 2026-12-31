// OpenFluent: Croatian course, part 6 (CEFR C2). Adds units 51–60, each with three lessons, tips and a story.
// Same formats as hr.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.hr;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Nuance and irony', 'Hedging, understatement and saying less than you mean', `
    <h3>Softening</h3>
    <p><b>valjda</b> (I suppose), <b>uglavnom</b> (mostly), <b>koliko znam</b> (as far as I know), <b>čini se da</b> (it seems that) and <b>takoreći</b> (so to speak) make a claim less absolute.</p>
    <h3>Irony</h3>
    <p><b>Baš krasno!</b> and <b>Super, nema što!</b> usually mean the opposite. <b>tobože</b> marks a pretence: <b>Tobože je bolestan.</b> = He is “ill” (he is not).</p>
    <h3>Understatement</h3>
    <p><b>nije loše</b> often means “good”, <b>nisam baš oduševljen</b> means “I do not like it”. <b>nimalo</b> = not at all, <b>blago rečeno</b> = to put it mildly.</p>`, [
    L('Hedging', [
      ['valjda', 'I suppose / probably / I guess', 'I suppose', 'probably', 'I guess'],
      ['takoreći', 'so to speak', 'as it were'],
      ['poprilično', 'fairly / quite / pretty', 'fairly', 'quite', 'pretty', 'rather'],
      ['uglavnom', 'mostly / mainly / anyway', 'mostly', 'mainly', 'for the most part'],
      ['koliko znam', 'as far as I know'],
      ['čini se', 'it seems', 'it appears', 'apparently'],
    ], [
      ['Valjda će doći.', 'I suppose he will come.', 'He will probably come, I guess.', 'I suppose she will come.', 'I guess he will come.', 'I guess she will come.'],
      ['Bio je, takoreći, desna ruka direktora.', "He was, so to speak, the director's right hand.", "He was, so to speak, the director's right-hand man."],
      ['Film je bio poprilično dobar.', 'The film was fairly good.', 'The film was quite good.', 'The movie was pretty good.', 'The film was pretty good.'],
      ['Uglavnom se slažem s vama.', 'I mostly agree with you.', 'I mainly agree with you.', 'For the most part I agree with you.'],
      ['Koliko znam, sastanak je otkazan.', 'As far as I know, the meeting has been cancelled.', 'As far as I know, the meeting is cancelled.', 'As far as I know, the meeting has been canceled.'],
      ['Čini se da nitko nije zadovoljan.', 'It seems that nobody is satisfied.', 'It seems nobody is happy.', 'It seems that no one is satisfied.'],
    ]),
    L('Irony', [
      ['ironija', 'irony'],
      ['sarkazam', 'sarcasm'],
      ['baš', 'just / really / exactly', 'just', 'really', 'exactly', 'quite'],
      ['krasno', 'lovely / wonderful (often ironic)', 'lovely', 'wonderful', 'great'],
      ['tobože', 'supposedly / pretending / as if', 'supposedly', 'pretending', 'as if', 'allegedly'],
      ['šala', 'joke'],
    ], [
      ['Baš krasno, opet pada kiša.', 'Just lovely, it is raining again.', 'Lovely, it is raining again.', 'How wonderful, it is raining again.', 'Great, it is raining again.'],
      ['Nisam shvatio ironiju.', 'I did not get the irony.', 'I missed the irony.', '~Nisam shvatila ironiju.'],
      ['Njegov sarkazam ponekad boli.', 'His sarcasm sometimes hurts.'],
      ['Tobože je bio bolestan, a vidjeli smo ga na plaži.', 'He was supposedly ill, but we saw him on the beach.', 'He was supposedly sick, and we saw him on the beach.', 'He was supposedly ill, and we saw him on the beach.'],
      ['Bila je to samo šala.', 'It was only a joke.', 'It was just a joke.'],
      ['Ma nemoj! Tko bi rekao!', "You don't say! Who would have thought!", 'Really! Who would have thought!', 'No way! Who would have thought!'],
    ]),
    L('Understatement', [
      ['nije loše', 'not bad'],
      ['ne baš', 'not exactly / not really', 'not exactly', 'not really', 'not quite'],
      ['pomalo', 'a little / somewhat / a bit', 'somewhat', 'slightly'],
      ['nimalo', 'not at all / not a bit', 'not at all', 'not a bit', 'not in the least'],
      ['blago rečeno', 'to put it mildly'],
      ['nekako', 'somehow / kind of', 'somehow', 'kind of', 'sort of'],
    ], [
      ['Nije loše za prvi put.', 'Not bad for a first time.', 'That is not bad for a first try.', 'Not bad for the first time.'],
      ['Nisam baš oduševljen.', 'I am not exactly thrilled.', 'I am not really thrilled.', 'I am not exactly delighted.', '~Nisam baš oduševljena.'],
      ['Pomalo sam umoran od svega.', 'I am a little tired of everything.', 'I am somewhat tired of it all.', 'I am a bit tired of everything.', '~Pomalo sam umorna od svega.'],
      ['Nimalo mi se ne sviđa.', 'I do not like it at all.', 'I do not like it one bit.'],
      ['Večera je bila, blago rečeno, neobična.', 'The dinner was, to put it mildly, unusual.', 'Dinner was unusual, to put it mildly.'],
      ['Nekako ćemo se snaći.', 'We will manage somehow.', 'Somehow we will cope.', 'We will get by somehow.'],
    ]),
  ], { title: 'Ocjena', lines: [
    ['Mama', 'Kako je prošao ispit?', 'How did the exam go?'],
    ['Sin', 'Nije loše. Mogao je biti i gori.', 'Not bad. It could have been worse.'],
    ['Mama', 'To mi ne zvuči baš dobro.', 'That does not sound very good to me.'],
    ['Sin', 'Profesor je rekao da imam, takoreći, originalan pristup.', 'The professor said I had, so to speak, an original approach.'],
    ['Mama', 'Originalan? Što to točno znači?', 'Original? What exactly does that mean?'],
    ['Sin', 'Da sam odgovorio na pitanja koja nisu bila postavljena.', 'That I answered questions that had not been asked.'],
    ['Mama', 'Krasno. A ocjena?', 'Lovely. And the mark?'],
    ['Sin', 'Dovoljan. Blago rečeno, nisam oduševljen.', 'A pass. To put it mildly, I am not thrilled.'],
  ], q: [['How did the son describe the exam?', ['Not bad', 'Excellent', 'Terrible']], ['What did the professor say?', ['He had an original approach', 'He had studied hard', 'He had copied']], ['What mark did he get?', ['A bare pass', 'The top mark', 'A fail']]] }),

  U('Academic writing', 'Arguing in writing, citing and structuring a paper', `
    <h3>Impersonal style</h3>
    <p>Academic Croatian avoids “I”: <b>valja istaknuti</b> (it should be pointed out), <b>može se zaključiti</b> (it can be concluded), <b>polazimo od pretpostavke</b> (we start from the assumption). The author's “we” is common.</p>
    <h3>Linking words</h3>
    <p><b>nadalje</b> (furthermore), <b>međutim</b> (however), <b>prema tome</b> (therefore), <b>zaključno</b> (in conclusion), <b>s jedne strane … s druge strane</b> (on the one hand … on the other).</p>
    <h3>Two of</h3>
    <p>In formal writing <b>dva, dvije</b> have a genitive form: <b>usporedba dviju skupina</b> (a comparison of two groups), <b>između dvaju sustava</b>.</p>`, [
    L('Structure', [
      ['uvod', 'introduction'],
      ['sažetak', 'summary / abstract', 'summary', 'abstract'],
      ['odlomak', 'paragraph / passage', 'paragraph', 'passage'],
      ['zaključno', 'in conclusion / to conclude', 'in conclusion', 'to conclude', 'finally'],
      ['nadalje', 'furthermore / moreover', 'furthermore', 'moreover'],
      ['struktura', 'structure'],
    ], [
      ['U uvodu treba jasno navesti cilj rada.', 'The introduction should state the aim of the paper clearly.', 'In the introduction you should clearly state the aim of the paper.'],
      ['Sažetak ne smije imati više od dvjesto riječi.', 'The abstract must not have more than two hundred words.', 'The abstract must not exceed two hundred words.'],
      ['Svaki odlomak treba imati jednu glavnu misao.', 'Each paragraph should have one main idea.', 'Every paragraph should have one main idea.'],
      ['Zaključno, rezultati potvrđuju našu hipotezu.', 'In conclusion, the results confirm our hypothesis.', 'To conclude, the results confirm our hypothesis.'],
      ['Nadalje, valja istaknuti da uzorak nije bio velik.', 'Furthermore, it should be pointed out that the sample was not large.', 'Furthermore, it must be noted that the sample was not large.'],
      ['Struktura rada je logična.', 'The structure of the paper is logical.', 'The paper has a logical structure.'],
    ]),
    L('Argument', [
      ['pretpostavka', 'assumption / supposition', 'assumption', 'supposition', 'premise'],
      ['analiza', 'analysis'],
      ['usporedba', 'comparison / simile', 'comparison', 'simile'],
      ['proturječan', 'contradictory'],
      ['ukazati', 'to point out / to indicate', 'to point out', 'to indicate', 'to draw attention to'],
      ['prema tome', 'therefore / accordingly', 'therefore', 'accordingly', 'consequently'],
    ], [
      ['Polazimo od pretpostavke da su svi ispitanici govorili istinu.', 'We start from the assumption that all the respondents told the truth.', 'We assume that all respondents told the truth.'],
      ['Analiza je pokazala neočekivane rezultate.', 'The analysis showed unexpected results.', 'The analysis revealed unexpected results.'],
      ['Usporedba dviju skupina je zanimljiva.', 'The comparison of the two groups is interesting.', 'Comparing the two groups is interesting.'],
      ['Podaci su proturječni.', 'The data are contradictory.', 'The data is contradictory.'],
      ['Autor ukazuje na nekoliko problema.', 'The author points out several problems.', 'The author draws attention to several problems.'],
      ['Prema tome, hipotezu treba odbaciti.', 'Therefore, the hypothesis should be rejected.', 'Accordingly, the hypothesis must be rejected.'],
    ]),
    L('Sources', [
      ['citat', 'quotation / quote', 'quotation', 'quote'],
      ['literatura', 'reading list / references', 'references', 'bibliography', 'reading list'],
      ['navoditi', 'to cite / to state / to list', 'to cite', 'to state', 'to list', 'to quote'],
      ['fusnota', 'footnote'],
      ['plagijat', 'plagiarism'],
      ['recenziran', 'peer-reviewed / reviewed', 'peer-reviewed', 'reviewed'],
    ], [
      ['Citat mora biti u navodnicima.', 'A quotation must be in quotation marks.', 'The quote has to be in quotation marks.'],
      ['Popis literature nalazi se na kraju rada.', 'The bibliography is at the end of the paper.', 'The list of references is at the end of the paper.'],
      ['Uvijek navodite izvore.', 'Always cite your sources.', 'Always state your sources.'],
      ['Objašnjenje je u fusnoti.', 'The explanation is in the footnote.', 'The explanation is in a footnote.'],
      ['Plagijat je ozbiljan prekršaj.', 'Plagiarism is a serious offence.', 'Plagiarism is a serious violation.'],
      ['Članak je objavljen u recenziranom časopisu.', 'The article was published in a peer-reviewed journal.', 'The article has been published in a peer-reviewed journal.'],
    ]),
  ], { title: 'Mentorica', lines: [
    ['Mentorica', 'Pročitala sam vaš rad. Ideja je dobra, ali struktura nije.', 'I have read your paper. The idea is good, but the structure is not.'],
    ['Student', 'Što točno ne valja?', 'What exactly is wrong?'],
    ['Mentorica', 'Zaključak se pojavljuje već u uvodu, a uvod tek na sedmoj stranici.', 'The conclusion appears already in the introduction, and the introduction only on page seven.'],
    ['Student', 'Htio sam da bude napeto.', 'I wanted it to be suspenseful.'],
    ['Mentorica', 'Ovo je diplomski rad, a ne kriminalistički roman.', "This is a master's thesis, not a crime novel."],
    ['Student', 'A izvori?', 'And the sources?'],
    ['Mentorica', 'Polovica su blogovi. Trebate recenzirane članke.', 'Half of them are blogs. You need peer-reviewed articles.'],
    ['Student', 'Dobro. Do petka ću sve promijeniti… osim naslova.', 'All right. By Friday I will change everything… except the title.'],
  ], q: [['What is wrong with the paper?', ['The structure', 'The idea', 'The title']], ['Where does the introduction appear?', ['On page seven', 'On page one', 'At the very end']], ['What are half of the sources?', ['Blogs', 'Books', 'Newspaper articles']]] }),

  U('Negotiation', 'Bargaining, diplomacy and compromise', `
    <h3>Agreeing to</h3>
    <p><b>pristati na</b> + accusative = to agree to: <b>Pristali smo na njihove uvjete.</b> <b>složiti se s</b> + instrumental = to agree with someone.</p>
    <h3>Reciprocal and mutual</h3>
    <p><b>uzajamno</b> or <b>obostrano</b> = mutually: <b>obostrano prihvatljivo rješenje</b>. <b>jedni druge</b> = one another: <b>Poštujemo jedni druge.</b></p>
    <h3>Haggling</h3>
    <p><b>cjenkati se</b> = to haggle. Useful phrases: <b>Koja je vaša zadnja cijena?</b> <b>Može li malo jeftinije?</b> <b>Nađimo se na sredini.</b></p>`, [
    L('At the table', [
      ['ponuda', 'offer / supply', 'offer', 'supply', 'bid'],
      ['protuponuda', 'counter-offer', 'counteroffer'],
      ['cjenkati se', 'to haggle / to bargain', 'to haggle', 'to bargain'],
      ['pregovarati', 'to negotiate'],
      ['ugovor', 'contract / agreement', 'contract', 'agreement'],
      ['potpisati', 'to sign'],
    ], [
      ['Vaša ponuda je zanimljiva, ali preniska.', 'Your offer is interesting, but too low.', 'Your offer is interesting but too low.'],
      ['Imamo protuponudu.', 'We have a counter-offer.', 'We have a counteroffer.'],
      ['Na tržnici se uvijek cjenkam.', 'I always haggle at the market.', 'I always bargain at the market.'],
      ['Pregovarali smo do ponoći.', 'We negotiated until midnight.', 'We were negotiating until midnight.'],
      ['Ugovor još nije potpisan.', 'The contract has not been signed yet.', 'The contract is not signed yet.'],
      ['Potpisat ćemo kad odvjetnici sve pregledaju.', 'We will sign when the lawyers have checked everything.', 'We will sign once the lawyers have reviewed everything.'],
    ]),
    L('Diplomacy', [
      ['diplomat', 'diplomat'],
      ['takt', 'tact / beat', 'tact', 'beat'],
      ['izjava', 'statement / declaration', 'statement', 'declaration'],
      ['zaoštriti', 'to escalate / to sharpen / to worsen', 'to escalate', 'to sharpen', 'to worsen'],
      ['smiriti', 'to calm / to defuse', 'to calm', 'to calm down', 'to defuse'],
      ['napetost', 'tension'],
    ], [
      ['Bio je pravi diplomat.', 'He was a true diplomat.', 'He was a real diplomat.'],
      ['Za ovaj posao treba puno takta.', 'This job requires a lot of tact.', 'You need a lot of tact for this job.'],
      ['Ministarstvo je izdalo službenu izjavu.', 'The ministry issued an official statement.', 'The ministry has issued an official statement.'],
      ['Ta je izjava samo zaoštrila odnose.', 'That statement only made relations worse.', 'That statement only escalated tensions.', 'That statement only worsened relations.'],
      ['Pokušali su smiriti situaciju.', 'They tried to calm the situation.', 'They tried to defuse the situation.'],
      ['Napetost između dviju zemalja raste.', 'Tension between the two countries is growing.', 'Tension between the two countries is rising.'],
    ]),
    L('Compromise', [
      ['pristati', 'to agree (to) / to consent', 'to agree', 'to consent', 'to accept'],
      ['sporazum', 'agreement / accord / treaty', 'accord', 'treaty', 'settlement'],
      ['uzajamno', 'mutually'],
      ['zadovoljiti', 'to satisfy / to please', 'to satisfy', 'to please'],
      ['odustati', 'to give up / to drop', 'to give up', 'to drop', 'to quit'],
      ['prihvatljiv', 'acceptable'],
    ], [
      ['Pristali smo na njihove uvjete.', 'We agreed to their terms.', 'We accepted their conditions.', 'We agreed to their conditions.'],
      ['Sporazum je potpisan nakon dugih pregovora.', 'The agreement was signed after long negotiations.', 'The treaty was signed after long talks.'],
      ['Rješenje mora biti uzajamno prihvatljivo.', 'The solution must be mutually acceptable.'],
      ['Nemoguće je zadovoljiti sve.', 'It is impossible to satisfy everyone.', 'You cannot please everyone.'],
      ['Nikad ne odustaj.', 'Never give up.'],
      ['To je prihvatljiva cijena.', 'That is an acceptable price.', 'It is an acceptable price.'],
    ]),
  ], { title: 'Rabljeni auto', lines: [
    ['Kupac', 'Koliko tražite za auto?', 'How much are you asking for the car?'],
    ['Prodavač', 'Pet tisuća eura. Ali možemo se dogovoriti.', 'Five thousand euros. But we can come to an arrangement.'],
    ['Kupac', 'Auto ima dvjesto tisuća kilometara. Nudim tri tisuće.', 'The car has two hundred thousand kilometres on it. I offer three thousand.'],
    ['Prodavač', 'Tri? Pa gume su nove! Četiri i pol.', 'Three? But the tyres are new! Four and a half.'],
    ['Kupac', 'Gume jesu nove, ali klima ne radi. Tri i pol.', 'The tyres are new, but the air conditioning does not work. Three and a half.'],
    ['Prodavač', 'Klima je radila prošlog ljeta. Četiri tisuće, zadnja ponuda.', 'The air conditioning worked last summer. Four thousand, final offer.'],
    ['Kupac', 'Nađimo se na sredini: tri tisuće sedamsto.', 'Let us meet in the middle: three thousand seven hundred.'],
    ['Prodavač', 'Dogovoreno. Ali da znate, gubim na ovome!', 'Deal. But just so you know, I am losing money on this!'],
  ], q: [['What was the first asking price?', ['Five thousand euros', 'Four thousand euros', 'Three thousand euros']], ['What does not work?', ['The air conditioning', 'The brakes', 'The radio']], ['What is the final price?', ['Three thousand seven hundred euros', 'Four thousand euros', 'Three and a half thousand euros']]] }),

  U('The courtroom', 'Trials, evidence and legal argument', `
    <h3>Court forms of address</h3>
    <p>A judge is addressed as <b>časni sude</b> (Your Honour). The parties are <b>tužiteljstvo</b> (the prosecution) and <b>obrana</b> (the defence); the accused is <b>optuženik</b> or <b>okrivljenik</b>.</p>
    <h3>Found guilty</h3>
    <p><b>proglasiti</b> + accusative + instrumental: <b>Sud ga je proglasio krivim.</b> = The court found him guilty. <b>oslobođen optužbe</b> = acquitted of the charge.</p>
    <h3>Not one</h3>
    <p><b>nijedan</b> and <b>nikakav</b> = not a single, no … at all, with a negative verb: <b>Nema nijedan dokaz.</b> <b>Nije pronašla nikakav trag.</b></p>`, [
    L('The trial', [
      ['suđenje', 'trial'],
      ['optuženik', 'defendant / the accused', 'defendant', 'the accused', 'accused'],
      ['tužitelj', 'prosecutor / plaintiff', 'prosecutor', 'plaintiff'],
      ['optužnica', 'indictment'],
      ['obrana', 'defence / defense', 'defence', 'defense'],
      ['branitelj', 'defence counsel / defender', 'defence counsel', 'defense attorney', 'defender'],
    ], [
      ['Suđenje počinje u ponedjeljak.', 'The trial starts on Monday.', 'The trial begins on Monday.'],
      ['Optuženik je odbio svjedočiti.', 'The defendant refused to testify.', 'The accused refused to testify.'],
      ['Tužitelj traži najstrožu kaznu.', 'The prosecutor is seeking the harshest sentence.', 'The prosecutor is asking for the maximum penalty.', 'The prosecutor is asking for the harshest sentence.'],
      ['Optužnica ima tristo stranica.', 'The indictment has three hundred pages.', 'The indictment runs to three hundred pages.'],
      ['Obrana tvrdi da je optuženik nevin.', 'The defence claims the defendant is innocent.', 'The defense claims that the defendant is innocent.', 'The defence claims that the defendant is innocent.'],
      ['Njegov branitelj je poznati odvjetnik.', 'His defence counsel is a well-known lawyer.', 'His defense attorney is a famous lawyer.', 'His defence counsel is a famous lawyer.'],
    ]),
    L('Evidence', [
      ['svjedočiti', 'to testify / to bear witness', 'to testify', 'to bear witness', 'to give evidence'],
      ['alibi', 'alibi'],
      ['trag', 'trace / track / clue', 'trace', 'track', 'clue', 'mark'],
      ['otisak prsta', 'fingerprint'],
      ['vještak', 'expert witness / expert', 'expert witness', 'expert'],
      ['snimka', 'recording / footage', 'recording', 'footage', 'video'],
    ], [
      ['Pristao je svjedočiti protiv šefa.', 'He agreed to testify against his boss.', 'He agreed to testify against the boss.'],
      ['Optuženik nema alibi za tu noć.', 'The defendant has no alibi for that night.', 'The accused has no alibi for that night.'],
      ['Policija nije pronašla nikakav trag.', 'The police found no trace.', 'The police did not find any clue.', 'The police found no clues.', 'The police did not find any trace.'],
      ['Na nožu su pronađeni njegovi otisci prstiju.', 'His fingerprints were found on the knife.'],
      ['Vještak je potvrdio da je potpis lažan.', 'The expert witness confirmed that the signature was forged.', 'The expert confirmed that the signature was fake.'],
      ['Snimka nadzorne kamere sve je pokazala.', 'The CCTV footage showed everything.', 'The surveillance camera footage showed everything.'],
    ]),
    L('The verdict', [
      ['kriv', 'guilty / to blame', 'guilty', 'to blame', 'at fault'],
      ['nevin', 'innocent'],
      ['oslobađajući', 'of acquittal / liberating', 'of acquittal', 'acquitting', 'liberating'],
      ['uvjetna kazna', 'suspended sentence'],
      ['pravomoćan', 'final (legally binding)', 'final', 'legally binding'],
      ['osuditi', 'to sentence / to condemn', 'to sentence', 'to condemn', 'to convict'],
    ], [
      ['Sud ga je proglasio krivim.', 'The court found him guilty.', 'The court declared him guilty.'],
      ['Ona je nevina!', 'She is innocent!'],
      ['Presuda je oslobađajuća.', 'The verdict is not guilty.', 'It is an acquittal.', 'The verdict is an acquittal.'],
      ['Dobio je uvjetnu kaznu.', 'He got a suspended sentence.', 'He was given a suspended sentence.'],
      ['Presuda još nije pravomoćna.', 'The verdict is not final yet.', 'The judgment is not yet final.'],
      ['Javnost je osudila njegove riječi.', 'The public condemned his words.'],
    ]),
  ], { title: 'Završna riječ', lines: [
    ['Sutkinja', 'Obrana ima riječ.', 'The defence has the floor.'],
    ['Branitelj', 'Časni sude, tužiteljstvo nema nijedan izravan dokaz.', 'Your Honour, the prosecution has no direct evidence at all.'],
    ['Tužitelj', 'Imamo snimku i otiske prstiju.', 'We have footage and fingerprints.'],
    ['Branitelj', 'Snimka je mutna, a otisci su na šalici iz koje je moj klijent svaki dan pio kavu u tom kafiću.', 'The footage is blurry, and the prints are on a cup my client drank coffee from every day in that café.'],
    ['Sutkinja', 'Ima li optuženik nešto za reći?', 'Does the defendant have anything to say?'],
    ['Optuženik', 'Samo to da je kava tamo stvarno dobra.', 'Only that the coffee there really is good.'],
    ['Sutkinja', 'Sud će presudu objaviti u petak.', 'The court will announce the verdict on Friday.'],
    ['Branitelj', 'Hvala, časni sude.', 'Thank you, Your Honour.'],
  ], q: [['Where were the fingerprints?', ['On a cup', 'On a knife', 'On a door']], ['What does the defendant say?', ['The coffee there is good', 'He is guilty', 'He was never in the café']], ['When will the verdict be announced?', ['On Friday', 'Today', 'Next month']]] }),

  U('Science and knowledge', 'How we know things: method, proof and doubt', `
    <h3>Doubt</h3>
    <p><b>sumnjati u</b> + accusative = to doubt something: <b>Ne sumnjam u tvoju stručnost.</b> <b>Nema sumnje da …</b> = there is no doubt that …</p>
    <h3>Convinced</h3>
    <p><b>uvjeren sam da</b> = I am convinced that (a woman: <b>uvjerena sam</b>). <b>skeptičan prema</b> + dative = sceptical about.</p>
    <h3>Coming to a conclusion</h3>
    <p><b>doći do</b> + genitive = to arrive at: <b>doći do spoznaje, doći do zaključka, doći do rezultata</b>.</p>`, [
    L('Method', [
      ['metoda', 'method'],
      ['uzorak', 'sample / pattern', 'sample', 'pattern'],
      ['varijabla', 'variable'],
      ['mjerenje', 'measurement / measuring', 'measurement', 'measuring'],
      ['ponovljiv', 'reproducible / repeatable', 'reproducible', 'repeatable', 'replicable'],
      ['kontrolna skupina', 'control group'],
    ], [
      ['Koristili smo kvalitativnu metodu.', 'We used a qualitative method.'],
      ['Uzorak je premalen za ozbiljne zaključke.', 'The sample is too small for serious conclusions.', 'The sample is too small to draw serious conclusions.'],
      ['Morate kontrolirati sve varijable.', 'You must control all the variables.', 'You have to control all variables.'],
      ['Mjerenja su ponovljena tri puta.', 'The measurements were repeated three times.'],
      ['Rezultati moraju biti ponovljivi.', 'The results must be reproducible.', 'Results have to be reproducible.'],
      ['Kontrolna skupina dobila je placebo.', 'The control group received a placebo.', 'The control group was given a placebo.'],
    ]),
    L('Proof and doubt', [
      ['sumnja', 'doubt / suspicion', 'doubt', 'suspicion'],
      ['dvojben', 'questionable / doubtful', 'questionable', 'doubtful', 'dubious'],
      ['uvjerenje', 'conviction / belief / certificate', 'conviction', 'belief', 'certificate'],
      ['skeptičan', 'sceptical / skeptical', 'sceptical', 'skeptical'],
      ['dokazan', 'proven / proved', 'proven', 'proved'],
      ['opovrgnuti', 'to disprove / to deny (a claim)', 'to disprove', 'to deny', 'to rebut'],
    ], [
      ['Nema sumnje da je to točno.', 'There is no doubt that it is true.', 'There is no doubt that it is correct.'],
      ['Rezultati su dvojbeni.', 'The results are questionable.', 'The results are doubtful.'],
      ['Duboko sam uvjeren da griješite.', 'I am deeply convinced that you are wrong.', 'I am firmly convinced that you are mistaken.', '~Duboko sam uvjerena da griješite.'],
      ['Skeptičan sam prema takvim tvrdnjama.', 'I am sceptical of such claims.', 'I am skeptical about such claims.', '~Skeptična sam prema takvim tvrdnjama.'],
      ['To nikad nije znanstveno dokazano.', 'That has never been scientifically proven.', 'That has never been proven scientifically.'],
      ['Novi podaci opovrgnuli su staru teoriju.', 'New data have disproved the old theory.', 'New data disproved the old theory.'],
    ]),
    L('Knowledge', [
      ['znanje', 'knowledge'],
      ['spoznaja', 'realisation / insight / cognition', 'realisation', 'realization', 'insight', 'cognition'],
      ['stručnost', 'expertise'],
      ['neznanje', 'ignorance'],
      ['zaključiti', 'to conclude / to lock', 'to conclude', 'to lock'],
      ['shvatiti', 'to understand / to realise / to grasp', 'to understand', 'to realise', 'to realize', 'to grasp'],
    ], [
      ['Znanje je moć.', 'Knowledge is power.'],
      ['Došao sam do važne spoznaje.', 'I came to an important realisation.', 'I arrived at an important insight.', 'I came to an important realization.', '~Došla sam do važne spoznaje.'],
      ['Nitko ne sumnja u njezinu stručnost.', 'Nobody doubts her expertise.', 'No one doubts her expertise.'],
      ['Neznanje nije opravdanje.', 'Ignorance is no excuse.', 'Ignorance is not an excuse.'],
      ['Iz toga možemo zaključiti sljedeće.', 'From this we can conclude the following.'],
      ['Tek sam sada shvatio što je htjela reći.', 'Only now have I understood what she meant.', 'Only now did I realise what she meant.', 'Only now have I realised what she wanted to say.', '~Tek sam sada shvatila što je htjela reći.'],
    ]),
  ], { title: 'Kava i znanost', lines: [
    ['Iva', 'Pročitala sam da kava produžuje život.', 'I read that coffee makes you live longer.'],
    ['Bruno', 'A ja sam prošli tjedan pročitao da ga skraćuje.', 'And last week I read that it shortens it.'],
    ['Iva', 'Moje istraživanje je novije. I uzorak je bio veći.', 'My study is newer. And the sample was bigger.'],
    ['Bruno', 'Tko je financirao istraživanje?', 'Who funded the study?'],
    ['Iva', 'Hm… udruga proizvođača kave.', 'Hm… an association of coffee producers.'],
    ['Bruno', 'Eto. Zato sam skeptičan.', 'There you go. That is why I am sceptical.'],
    ['Iva', 'Ti si skeptičan prema svemu osim prema svojoj trećoj kavi danas.', 'You are sceptical about everything except your third coffee today.'],
    ['Bruno', 'To nije znanost, to je vjera.', 'That is not science, that is faith.'],
  ], q: [['What did Iva read?', ['Coffee makes you live longer', 'Coffee is dangerous', 'Coffee helps you sleep']], ['Who funded her study?', ['Coffee producers', 'The government', 'A university']], ['How many coffees has Bruno had today?', ['Three', 'One', 'None']]] }),

  U('Proverbs and idioms', 'Fixed expressions every native speaker knows', `
    <h3>Proverbs</h3>
    <p>Croatian proverbs often rhyme: <b>Bez muke nema nauke.</b> (no pain, no gain), <b>Tko rano rani, dvije sreće grabi.</b> (the early bird catches the worm). They use old words like <b>nauka</b> (learning) and <b>grabiti</b> (to grab).</p>
    <h3>Body idioms</h3>
    <p><b>srce mi je u petama</b> (I am terrified), <b>ići nekome na živce</b> (to get on someone's nerves), <b>pao mi je kamen sa srca</b> (what a relief).</p>
    <h3>Deceit</h3>
    <p><b>vući za nos</b> (to string along), <b>kupiti mačka u vreći</b> (to buy a pig in a poke), <b>zamazati oči</b> (to pull the wool over someone's eyes).</p>`, [
    L('Proverbs', [
      ['poslovica', 'proverb / saying', 'proverb', 'saying'],
      ['mudrost', 'wisdom'],
      ['grabiti', 'to grab / to snatch', 'to grab', 'to snatch'],
      ['iver', 'chip / splinter (of wood)', 'chip', 'splinter'],
      ['klada', 'log / block of wood', 'log', 'block'],
      ['muka', 'trouble / torment / hard work', 'trouble', 'torment', 'hard work', 'nausea'],
    ], [
      ['Tko rano rani, dvije sreće grabi.', 'The early bird catches the worm.'],
      ['Iver ne pada daleko od klade.', 'The apple does not fall far from the tree.', 'Like father, like son.'],
      ['Bez muke nema nauke.', 'No pain, no gain.'],
      ['Tko drugome jamu kopa, sam u nju pada.', 'He who digs a pit for others falls into it himself.', 'What goes around comes around.'],
      ['Svaka poslovica ima zrno mudrosti.', 'Every proverb has a grain of wisdom.', 'Every proverb holds a grain of wisdom.'],
      ['Ne hvali dan prije večeri.', 'Do not count your chickens before they hatch.', 'Do not praise the day before the evening.'],
    ]),
    L('Idioms of feeling', [
      ['srce', 'heart'],
      ['živci', 'nerves'],
      ['knedla', 'dumpling / lump (in the throat)', 'dumpling', 'lump'],
      ['kamen', 'stone / rock', 'stone', 'rock'],
      ['sedmo nebo', 'seventh heaven', 'cloud nine'],
      ['suza', 'tear (crying)', 'tear', 'teardrop'],
    ], [
      ['Bio sam na sedmom nebu.', 'I was in seventh heaven.', 'I was on cloud nine.', '~Bila sam na sedmom nebu.'],
      ['Srce mi je bilo u petama.', 'My heart was in my mouth.', 'I was scared to death.'],
      ['Ideš mi na živce!', 'You are getting on my nerves!'],
      ['Imala sam knedlu u grlu.', 'I had a lump in my throat.', '~Imao sam knedlu u grlu.'],
      ['Pao mi je kamen sa srca.', 'That was a weight off my mind.', 'It was a great relief.', 'A weight fell off my shoulders.'],
      ['Plakala je suze radosnice.', 'She cried tears of joy.', 'She wept tears of joy.'],
    ]),
    L('Idioms of deceit', [
      ['vući za nos', 'to string along / to lead by the nose', 'to string along', 'to lead by the nose', 'to fool'],
      ['prevariti', 'to cheat / to deceive / to trick', 'to cheat', 'to deceive', 'to trick'],
      ['mačak u vreći', 'a pig in a poke'],
      ['lisica', 'fox'],
      ['zamazati oči', "to pull the wool over someone's eyes"],
      ['laskati', 'to flatter'],
    ], [
      ['Vuče nas za nos već mjesecima.', 'He has been leading us by the nose for months.', 'She has been stringing us along for months.', 'He has been stringing us along for months.'],
      ['Prevario me prodavač.', 'The seller cheated me.', 'The salesman deceived me.', 'I was cheated by the seller.'],
      ['Nemoj kupovati mačka u vreći.', 'Do not buy a pig in a poke.'],
      ['On je stara lisica.', 'He is a sly old fox.', 'He is an old fox.'],
      ['Pokušali su nam zamazati oči obećanjima.', 'They tried to pull the wool over our eyes with promises.'],
      ['Ne laskaj mi, reci što želiš.', 'Do not flatter me, say what you want.', 'Stop flattering me and tell me what you want.'],
    ]),
  ], { title: 'Baka i poslovice', lines: [
    ['Unuk', 'Bako, zakasnio sam na posao i šef je bio ljut.', 'Grandma, I was late for work and the boss was angry.'],
    ['Baka', 'Tko rano rani, dvije sreće grabi.', 'The early bird catches the worm.'],
    ['Unuk', 'Znam, znam. A onda sam kupio rabljeni bicikl i pokvario se nakon dva dana.', 'I know, I know. And then I bought a second-hand bike and it broke down after two days.'],
    ['Baka', 'Kupio si mačka u vreći.', 'You bought a pig in a poke.'],
    ['Unuk', 'A prodavač je bio tako drag…', 'And the seller was so nice…'],
    ['Baka', 'Stara lisica. Laskao ti je, a ti si mu povjerovao.', 'A sly old fox. He flattered you, and you believed him.'],
    ['Unuk', 'Imaš li ti ijednu rečenicu bez poslovice?', 'Do you have a single sentence without a proverb?'],
    ['Baka', 'Imam. Ali bez muke nema nauke.', 'I do. But no pain, no gain.'],
  ], q: [['Why was the boss angry?', ['The grandson was late', 'The grandson broke a bike', 'The grandson lied']], ['What happened to the bike?', ['It broke after two days', 'It was stolen', 'It was too small']], ['How does Grandma answer most things?', ['With proverbs', 'With silence', 'With questions']]] }),

  U('Everyday speech', 'Slang, fillers and how people really talk', `
    <h3>Fillers</h3>
    <p><b>ono</b> (like), <b>znači</b> (so, I mean), <b>kao</b> (like), <b>ma</b> (oh, come on) and <b>eto</b> (there you go) fill pauses in speech. Do not use them in writing.</p>
    <h3>Slang</h3>
    <p>Zagreb slang has many loans: <b>frend</b> (mate), <b>kužiti</b> (to get it), <b>lova</b> (cash), <b>klopa</b> (grub), <b>cuga</b> (booze). Split and Rijeka have their own words.</p>
    <h3>Reactions</h3>
    <p><b>Stvarno?</b> (Really?), <b>Nema šanse!</b> (No way!), <b>Svaka čast!</b> (Hats off!), <b>Šteta!</b> (Pity!), <b>Ajme!</b> (Oh no!).</p>`, [
    L('Fillers', [
      ['ono', 'like / you know (filler)', 'like', 'you know', 'that'],
      ['znači', 'so / I mean (filler)', 'so', 'I mean'],
      ['ma', 'oh / come on (dismissive)', 'oh', 'come on'],
      ['ajme', 'oh no / oh my', 'oh no', 'oh my', 'wow'],
      ['eto', 'there you go / so / there', 'there you go', 'there'],
      ['kužiš', 'get it? / you know? (slang)', 'get it', 'you know', 'understand'],
    ], [
      ['Bio je, ono, jako čudan.', 'He was, like, really weird.', 'He was, you know, really strange.', 'He was, like, really strange.'],
      ['Znači, sutra se vidimo u osam?', 'So, we are meeting tomorrow at eight?', 'So we will see each other tomorrow at eight?', 'So, see you tomorrow at eight?'],
      ['Ma pusti to, nije važno.', 'Oh, forget it, it does not matter.', 'Never mind that, it is not important.', 'Oh, forget it, it is not important.'],
      ['Ajme, zaboravio sam ključeve!', 'Oh no, I forgot my keys!', 'Oh no, I have forgotten the keys!', '~Ajme, zaboravila sam ključeve!'],
      ['Eto, sad znaš sve.', 'There you go, now you know everything.', 'So now you know everything.'],
      ['Moraš ići desno, kužiš?', 'You have to go right, get it?', 'You have to go right, you know?', 'You have to go right, understand?'],
    ]),
    L('Slang', [
      ['frend', 'mate / friend (slang)', 'mate', 'friend', 'buddy'],
      ['lova', 'cash / dough (slang)', 'cash', 'dough', 'money'],
      ['super', 'great / super', 'great', 'super', 'awesome', 'cool'],
      ['faca', 'big shot / face (slang)', 'big shot', 'face'],
      ['cuga', 'booze / drinks (slang)', 'booze', 'drinks'],
      ['klopa', 'grub / food (slang)', 'grub', 'food'],
    ], [
      ['Idem van s frendovima.', 'I am going out with my mates.', 'I am going out with my friends.', 'I am going out with friends.'],
      ['Nemam love za to.', 'I have no cash for that.', 'I do not have the money for that.', 'I have no dough for that.'],
      ['Koncert je bio super!', 'The concert was great!', 'The concert was super!', 'The concert was awesome!'],
      ['On misli da je velika faca.', 'He thinks he is a big shot.', 'He thinks he is a big deal.'],
      ['Tko donosi cugu?', 'Who is bringing the booze?', 'Who is bringing the drinks?'],
      ['Klopa u menzi je katastrofa.', 'The grub in the canteen is a disaster.', 'The food in the canteen is terrible.', 'The canteen food is a disaster.'],
    ]),
    L('Reactions', [
      ['stvarno', 'really / truly', 'really', 'truly', 'actually'],
      ['nema šanse', 'no way', 'no chance'],
      ['svaka čast', 'hats off / well done / respect', 'hats off', 'well done', 'respect'],
      ['šteta', 'pity / shame / damage', 'pity', 'shame', 'damage'],
      ['bez veze', 'pointless / rubbish / for no reason', 'pointless', 'rubbish', 'for no reason'],
      ['naravno', 'of course / naturally', 'of course', 'naturally'],
    ], [
      ['Stvarno? Nisam znao.', 'Really? I did not know.', '~Stvarno? Nisam znala.'],
      ['Nema šanse da to stignem do petka.', 'There is no way I can get that done by Friday.', 'No way will I finish that by Friday.'],
      ['Svaka čast, odlično si to napravio!', 'Hats off, you did that brilliantly!', 'Well done, you did that really well!', '~Svaka čast, odlično si to napravila!'],
      ['Šteta što ne možeš doći.', 'It is a pity you cannot come.', 'It is a shame you cannot come.', 'Too bad you cannot come.'],
      ['Taj film je totalno bez veze.', 'That film is total rubbish.', 'That film is totally pointless.', 'That movie is total garbage.'],
      ['Naravno da ću ti pomoći.', 'Of course I will help you.'],
    ]),
  ], { title: 'Poruke', lines: [
    ['Lea', 'Bok! Jesi za kavu? Znači, kao, za pola sata?', 'Hi! Up for coffee? So, like, in half an hour?'],
    ['Dino', 'Ajme, ne mogu. Šef me zatrpao poslom.', 'Oh no, I cannot. The boss has buried me in work.'],
    ['Lea', 'Ma pusti šefa. Petak je!', 'Oh, forget the boss. It is Friday!'],
    ['Dino', 'Lako tebi. Ti nemaš šefa.', 'Easy for you to say. You do not have a boss.'],
    ['Lea', 'Nemam ni love. Ti častiš?', 'I do not have any cash either. Are you treating me?'],
    ['Dino', 'Nema šanse! Prošli put sam ja platio.', 'No way! Last time I paid.'],
    ['Lea', 'Dobro, dobro. Onda ja častim, ali ti dođi.', 'All right, all right. Then it is my treat, but you come.'],
    ['Dino', 'Svaka čast. Vidimo se za pola sata!', 'Respect. See you in half an hour!'],
  ], q: [['When does Lea suggest meeting?', ['In half an hour', 'Tomorrow', 'In an hour']], ['Why can Dino not come at first?', ['He has too much work', 'He has no money', 'He is ill']], ['Who pays in the end?', ['Lea', 'Dino', 'They split it']]] }),

  U('Poetry and style', 'Reading poems, metaphor and the sound of language', `
    <h3>Poetry words</h3>
    <p><b>pjesma</b> is both a song and a poem; <b>stih</b> is a line, <b>strofa</b> a stanza, <b>rima</b> a rhyme. <b>slobodni stih</b> = free verse.</p>
    <h3>Evoking</h3>
    <p><b>dočarati</b> = to evoke, to bring to life; <b>podsjećati na</b> + accusative = to be reminiscent of: <b>Ritam podsjeća na valove.</b></p>
    <h3>Style</h3>
    <p><b>jezgrovit</b> (concise) is praise; <b>kićen</b> (ornate, flowery) is often criticism. Croatian prose likes shorter sentences than older Croatian writing did.</p>`, [
    L('Verse', [
      ['rima', 'rhyme'],
      ['strofa', 'stanza / verse', 'stanza', 'verse'],
      ['ritam', 'rhythm'],
      ['sonet', 'sonnet'],
      ['zbirka', 'collection'],
      ['recitirati', 'to recite'],
    ], [
      ['Ova pjesma nema rime.', 'This poem has no rhyme.', 'This poem does not rhyme.'],
      ['Prva strofa je najljepša.', 'The first stanza is the most beautiful.', 'The first verse is the most beautiful.'],
      ['Ritam podsjeća na valove.', 'The rhythm is reminiscent of waves.', 'The rhythm recalls the waves.', 'The rhythm brings waves to mind.'],
      ['Napisao je stotinu soneta.', 'He wrote a hundred sonnets.'],
      ['Njezina prva zbirka pjesama izašla je prošle godine.', 'Her first collection of poems came out last year.', 'Her first poetry collection was published last year.'],
      ['Na priredbi je recitirala pjesmu.', 'She recited a poem at the school show.', 'She recited a poem at the performance.'],
    ]),
    L('Images', [
      ['metafora', 'metaphor'],
      ['motiv', 'motif / motive', 'motif', 'motive'],
      ['opis', 'description'],
      ['dočarati', 'to evoke / to conjure up', 'to evoke', 'to conjure up', 'to capture'],
      ['tišina', 'silence / quiet', 'silence', 'quiet'],
      ['sjena', 'shadow / shade', 'shadow', 'shade'],
    ], [
      ['More je česta metafora u hrvatskoj poeziji.', 'The sea is a common metaphor in Croatian poetry.', 'The sea is a frequent metaphor in Croatian poetry.'],
      ['Glavni motiv pjesme je odlazak.', 'The main motif of the poem is departure.', 'The main motif of the poem is leaving.'],
      ['Opis krajolika je nevjerojatno živ.', 'The description of the landscape is incredibly vivid.'],
      ['Pjesnik je savršeno dočarao jesen.', 'The poet perfectly evoked autumn.', 'The poet has perfectly captured autumn.'],
      ['U pjesmi se čuje tišina.', 'In the poem you can hear the silence.', 'The silence can be heard in the poem.'],
      ['Sjene su postale duže.', 'The shadows grew longer.', 'The shadows have grown longer.'],
    ]),
    L('Sound and style', [
      ['jezgrovit', 'concise / succinct', 'concise', 'succinct', 'pithy'],
      ['kićen', 'ornate / flowery', 'ornate', 'flowery'],
      ['ton', 'tone / sound', 'tone', 'sound'],
      ['ponavljanje', 'repetition'],
      ['nijansa', 'nuance / shade', 'nuance', 'shade', 'hue'],
      ['razumljiv', 'understandable / clear', 'understandable', 'clear', 'comprehensible'],
    ], [
      ['Njegov stil je jezgrovit i jasan.', 'His style is concise and clear.', 'His style is succinct and clear.'],
      ['Rečenice su mi previše kićene.', 'The sentences are too flowery for me.', 'I find the sentences too ornate.'],
      ['Ton pisma bio je hladan.', 'The tone of the letter was cold.'],
      ['Ponavljanje pojačava dojam.', 'Repetition strengthens the impression.', 'Repetition intensifies the effect.'],
      ['Prijevod gubi mnoge nijanse.', 'The translation loses many nuances.', 'Translation loses many nuances.'],
      ['Piši tako da bude razumljivo.', 'Write so that it is understandable.', 'Write in a way that is easy to understand.'],
    ]),
  ], { title: 'Radionica pisanja', lines: [
    ['Voditeljica', 'Pročitajte nam svoju pjesmu, Marija.', 'Read us your poem, Marija.'],
    ['Marija', '„Jesen je došla tiho, kao mačka na prozor.”', 'Autumn came quietly, like a cat to the window.'],
    ['Voditeljica', 'Lijepa slika. Nastavite.', 'A lovely image. Go on.'],
    ['Marija', '„Lišće pada, pada, pada…”', 'The leaves fall, fall, fall…'],
    ['Polaznik', 'Malo previše ponavljanja, ne?', 'A bit too much repetition, no?'],
    ['Voditeljica', 'Ponavljanje je namjerno. Dočarava ritam kiše.', 'The repetition is deliberate. It evokes the rhythm of the rain.'],
    ['Marija', 'Zapravo, samo nisam znala kako dalje.', 'Actually, I just did not know how to go on.'],
    ['Voditeljica', 'I to je poezija. Ponekad je tišina najljepša.', 'That is poetry too. Sometimes silence is the most beautiful thing.'],
  ], q: [['What does autumn arrive like in the poem?', ['Like a cat', 'Like a storm', 'Like a train']], ['What does the teacher say the repetition evokes?', ['The rhythm of the rain', 'The sound of the sea', 'A heartbeat']], ['Why did Marija really repeat the word?', ['She did not know how to go on', 'She wanted a rhythm', 'She was nervous']]] }),

  U('Memory and legacy', 'History, remembrance and what we leave behind', `
    <h3>In memory of</h3>
    <p><b>u spomen na</b> + accusative = in memory of: <b>u spomen na oca</b>. <b>obilježiti obljetnicu</b> = to mark an anniversary.</p>
    <h3>Inheriting</h3>
    <p><b>naslijediti od</b> + genitive = to inherit from: <b>naslijedila je kuću od tete</b>. <b>nasljeđe</b> is both a legacy and an inheritance; <b>baština</b> is heritage.</p>
    <h3>Glagolitic</h3>
    <p><b>glagoljica</b>, the oldest Slavic script, was used in Croatia for centuries, especially in Istria, Kvarner and Dalmatia. The <b>Bašćanska ploča</b> (about 1100) is one of its best-known stones.</p>`, [
    L('Remembrance', [
      ['spomen', 'memory / remembrance', 'remembrance', 'commemoration'],
      ['obljetnica', 'anniversary'],
      ['žrtva', 'victim / sacrifice', 'victim', 'sacrifice'],
      ['komemoracija', 'memorial service / commemoration', 'memorial service'],
      ['zaborav', 'oblivion'],
      ['vijenac', 'wreath / garland', 'wreath', 'garland'],
    ], [
      ['Svake godine obilježavamo obljetnicu.', 'Every year we mark the anniversary.', 'We mark the anniversary every year.'],
      ['U spomen na oca osnovala je zakladu.', 'In memory of her father she set up a foundation.', 'She founded a foundation in memory of her father.'],
      ['Ploča podsjeća na žrtve rata.', 'The plaque commemorates the victims of the war.', 'The plaque is a reminder of the war victims.'],
      ['Na komemoraciji je govorio gradonačelnik.', 'The mayor spoke at the memorial service.'],
      ['Ne smijemo dopustiti da to padne u zaborav.', 'We must not let that fall into oblivion.', 'We must not let that be forgotten.'],
      ['Položili su vijenac na grob.', 'They laid a wreath on the grave.'],
    ]),
    L('Heritage', [
      ['baština', 'heritage'],
      ['zaštićen', 'protected'],
      ['starina', 'antique / old thing', 'antique', 'old thing'],
      ['rukopis', 'manuscript / handwriting', 'manuscript', 'handwriting'],
      ['glagoljica', 'Glagolitic script', 'Glagolitic', 'Glagolitic alphabet'],
      ['čuvar', 'guardian / keeper / guard', 'guardian', 'keeper', 'guard'],
    ], [
      ['Dioklecijanova palača je dio svjetske baštine.', "Diocletian's Palace is part of world heritage.", "Diocletian's Palace is part of the world heritage."],
      ['Stari grad je zaštićen kao spomenik kulture.', 'The old town is protected as a cultural monument.'],
      ['Djed skuplja starine.', 'Grandpa collects antiques.', 'My grandfather collects antiques.'],
      ['Rukopis je star osamsto godina.', 'The manuscript is eight hundred years old.'],
      ['Glagoljica je staro hrvatsko pismo.', 'Glagolitic is an old Croatian script.', 'The Glagolitic alphabet is an old Croatian script.'],
      ['Baka je čuvar obiteljskih recepata.', 'Grandma is the keeper of the family recipes.', 'My grandmother is the guardian of the family recipes.'],
    ]),
    L('Legacy', [
      ['nasljeđe', 'legacy / inheritance', 'legacy', 'inheritance'],
      ['naslijediti', 'to inherit'],
      ['potomstvo', 'descendants / offspring / posterity', 'descendants', 'offspring', 'posterity'],
      ['oporuka', 'will (testament)', 'will', 'testament'],
      ['trajan', 'lasting / permanent', 'lasting', 'permanent', 'enduring'],
      ['utjecati', 'to influence / to affect', 'to influence', 'to affect'],
    ], [
      ['Njegovo nasljeđe živi u njegovim knjigama.', 'His legacy lives on in his books.'],
      ['Naslijedila je kuću od tete.', 'She inherited the house from her aunt.', 'She inherited a house from her aunt.'],
      ['Što ćemo ostaviti potomstvu?', 'What will we leave to future generations?', 'What will we leave to our descendants?', 'What will we leave to posterity?'],
      ['Oporuka je pročitana nakon sprovoda.', 'The will was read after the funeral.'],
      ['Ostavio je trajan trag u hrvatskoj glazbi.', 'He left a lasting mark on Croatian music.'],
      ['Učitelji mogu utjecati na cijeli život djeteta.', "Teachers can influence a child's whole life.", 'Teachers can affect the whole life of a child.'],
    ]),
  ], { title: 'Djedova bilježnica', lines: [
    ['Kći', 'Tata, pospremajući tavan, našla sam djedovu bilježnicu.', "Dad, while tidying the attic, I found Grandpa's notebook."],
    ['Otac', 'Onu s crnim koricama? Mislio sam da je izgubljena.', 'The one with the black covers? I thought it was lost.'],
    ['Kći', 'Puna je recepata, pjesama i crteža brodova.', 'It is full of recipes, poems and drawings of ships.'],
    ['Otac', 'Bio je mornar četrdeset godina. Sve što je vidio, zapisao je.', 'He was a sailor for forty years. He wrote down everything he saw.'],
    ['Kći', 'Ovdje piše: „Unucima, da ne zaborave odakle su.”', 'Here it says: To my grandchildren, so they do not forget where they come from.'],
    ['Otac', 'To je njegovo pravo nasljeđe. Ne kuća, nego ovo.', 'That is his real legacy. Not the house, but this.'],
    ['Kći', 'Mogli bismo je prepisati i dati svima u obitelji.', 'We could copy it out and give it to everyone in the family.'],
    ['Otac', 'Da. To bi ga razveselilo.', 'Yes. That would have made him happy.'],
  ], q: [['Where did she find the notebook?', ['In the attic', 'In the cellar', 'In a library']], ["What was Grandpa's job?", ['A sailor', 'A cook', 'A teacher']], ['What do they want to do with it?', ['Copy it for the family', 'Sell it', 'Give it to a museum']]] }),

  U('Mastery', 'Fine distinctions, register and sounding native', `
    <h3>Dying in four registers</h3>
    <p><b>umrijeti</b> is neutral, <b>preminuti</b> formal and respectful, <b>poginuti</b> means to be killed (in war or an accident), and <b>krepati</b> is for animals or, rudely, machines and people.</p>
    <h3>Seeing and looking</h3>
    <p><b>vidjeti</b> happens to you, <b>gledati</b> you do on purpose. Likewise <b>čuti</b> (to hear) and <b>slušati</b> (to listen), <b>primijetiti</b> (to notice) and <b>zapaziti</b> (to spot, to single out).</p>
    <h3>Sounding native</h3>
    <p>Natives soften with <b>ajde</b>, <b>pazi</b>, <b>ma</b> and the dative of interest: <b>Ne da mi se.</b> (I cannot be bothered.) <b>Svejedno mi je.</b> (I do not mind.) <b>Baš me briga.</b> (I could not care less.)</p>`, [
    L('Near-synonyms', [
      ['kušati', 'to taste (food) / to sample', 'to taste', 'to sample', 'to try'],
      ['ubrzo', 'soon afterwards / shortly', 'soon afterwards', 'shortly', 'soon after'],
      ['sjetiti se', 'to recall / to think of', 'to recall', 'to think of', 'to remember'],
      ['primijetiti', 'to notice / to remark', 'to notice', 'to remark'],
      ['zapaziti', 'to spot / to observe', 'to spot', 'to observe', 'to note'],
      ['nastojati', 'to strive / to endeavour', 'to strive', 'to endeavour', 'to endeavor', 'to try hard'],
    ], [
      ['Kušajte domaći sir.', 'Taste the homemade cheese.', 'Try the homemade cheese.', 'Have a taste of the homemade cheese.'],
      ['Ubrzo nakon toga je otišao.', 'Shortly after that he left.', 'He left soon afterwards.', 'Soon after that he left.'],
      ['Nisam se mogao sjetiti njezina imena.', 'I could not remember her name.', 'I could not recall her name.', '~Nisam se mogla sjetiti njezina imena.'],
      ['Jesi li primijetila da se ošišao?', 'Did you notice that he had his hair cut?', 'Have you noticed he got a haircut?', '~Jesi li primijetio da se ošišao?'],
      ['Kritičari su zapazili njezin talent.', 'Critics noticed her talent.', 'The critics spotted her talent.'],
      ['Nastojimo poboljšati uslugu.', 'We strive to improve the service.', 'We are trying to improve the service.', 'We endeavour to improve the service.'],
    ]),
    L('Register', [
      ['preminuti', 'to pass away'],
      ['poginuti', 'to be killed / to die (in an accident or war)', 'to be killed', 'to die'],
      ['krepati', 'to croak / to die (of animals, crude)', 'to croak', 'to die', 'to conk out'],
      ['blagovati', 'to dine (elevated)', 'to dine', 'to feast'],
      ['počivati', 'to rest / to lie (in peace)', 'to rest', 'to lie', 'to repose'],
      ['oprostiti se', 'to say goodbye / to take leave', 'to say goodbye', 'to take leave', 'to bid farewell'],
    ], [
      ['Preminuo je u devedesetoj godini.', 'He passed away at the age of ninety.', 'He passed away in his ninetieth year.', 'He died at ninety.'],
      ['U prometnoj nesreći poginula su dva mladića.', 'Two young men were killed in a traffic accident.', 'Two young men died in a car accident.'],
      ['Stari auto je napokon krepao.', 'The old car finally died.', 'The old car finally gave up the ghost.', 'The old car finally conked out.'],
      ['Kralj je blagovao u dvorani s ogledalima.', 'The king dined in the hall of mirrors.'],
      ['Ovdje počiva moj pradjed.', 'Here lies my great-grandfather.', 'My great-grandfather rests here.'],
      ['Oprostili smo se od pokojnika.', 'We said goodbye to the deceased.', 'We took leave of the deceased.'],
    ]),
    L('Sounding native', [
      ['baš me briga', 'I could not care less', 'I do not care'],
      ['nema veze', 'never mind / it does not matter', 'never mind', 'it does not matter', 'no matter'],
      ['ne da mi se', 'I cannot be bothered', 'I do not feel like it'],
      ['svejedno', 'all the same / anyway', 'all the same', 'anyway', 'nevertheless'],
      ['kako da ne', 'yeah right (ironic) / of course', 'yeah right', 'sure'],
      ['pazi', 'look / listen / watch out', 'look', 'listen', 'watch out'],
    ], [
      ['Baš me briga što misle.', 'I could not care less what they think.', 'I do not care what they think.'],
      ['Nema veze, sljedeći put.', 'Never mind, next time.', 'It does not matter, next time.'],
      ['Ne da mi se danas ništa raditi.', 'I cannot be bothered to do anything today.', 'I do not feel like doing anything today.'],
      ['Svejedno mi je, odaberi ti.', 'It is all the same to me, you choose.', 'I do not mind, you choose.'],
      ['Kako da ne, a ja sam papa.', 'Yeah right, and I am the Pope.', 'Sure, and I am the Pope.'],
      ['Pazi, stvar je jednostavna.', 'Look, it is simple.', 'Listen, the thing is simple.', 'Look, the matter is simple.'],
    ]),
  ], { title: 'Završni ispit', lines: [
    ['Ispitivačica', 'Recite mi, koja je razlika između „vidjeti” i „gledati”?', 'Tell me, what is the difference between vidjeti and gledati?'],
    ['Kandidatkinja', 'Vidim bez truda. Gledam kad hoću.', 'I see without effort. I look when I want to.'],
    ['Ispitivačica', 'Odlično. A između „poginuti” i „preminuti”?', 'Excellent. And between poginuti and preminuti?'],
    ['Kandidatkinja', 'Pogine se u nesreći ili ratu, a premine mirno, u krevetu.', 'You poginuti in an accident or a war, and preminuti peacefully, in bed.'],
    ['Ispitivačica', 'Recite nešto kao prava Zagrepčanka.', 'Say something like a real Zagreb local.'],
    ['Kandidatkinja', 'Ajde, bok, vidimo se na kavi!', 'Come on, bye, see you for coffee!'],
    ['Ispitivačica', 'A kao Dalmatinka?', 'And like someone from Dalmatia?'],
    ['Kandidatkinja', 'Polako, ne da mi se, ima vremena.', 'Take it easy, I cannot be bothered, there is time.'],
  ], q: [['When do we use gledati, according to the candidate?', ['When we want to look', 'Without effort', 'Only at night']], ['Where does one poginuti?', ['In an accident or a war', 'Peacefully in bed', 'At a party']], ['What is the Dalmatian answer about?', ['Taking it easy', 'Working hard', 'Eating fish']]] }),
);

Object.assign(C.gloss, {
  'baštine': 'heritage (of heritage)', 'blago': 'mildly / gently (blago rečeno = to put it mildly)', 'blagovao': 'dined',
  'briga': 'care / worry (baš me briga = I could not care less)', 'bude': 'is / will be (da bude = so that it is)',
  'časopisu': 'journal (in a journal)', 'čast': 'honour (svaka čast = hats off)', 'česta': 'frequent / common (f.)', 'cijeli': 'whole / entire',
  'čini': 'seems (čini se = it seems)', 'cjenkam': 'I haggle', 'cugu': 'booze (object)', 'čuje': 'is heard / can be heard',
  'desna': 'right (f.) (desna ruka = right hand)', 'devedesetoj': 'ninetieth (in the ninetieth)', 'dioklecijanova': "Diocletian's",
  'direktora': 'director (of the director)', 'djeteta': 'child (of a child)', 'dočarao': 'evoked / captured', 'dokazano': 'proven',
  'domaći': 'homemade / local', 'donosi': 'brings', 'dopustiti': 'to allow / to let', 'došao': 'came / arrived',
  'drugome': 'another / someone else (for another)', 'duboko': 'deeply', 'dugih': 'long (after long …)', 'duže': 'longer',
  'dviju': 'two (of two, f.)', 'dvjesto': 'two hundred', 'dvojbeni': 'questionable (pl.)', 'dvorani': 'hall (in the hall)',
  'frendovima': 'mates / friends (with friends)', 'fusnoti': 'footnote (in the footnote)', 'glavnu': 'main (f., object)',
  'glazbi': 'music (in music)', 'godini': 'year (in the … year)', 'govorili': 'spoke / told (pl.)', 'govorio': 'spoke (m.)', 'grabi': 'grabs',
  'griješite': 'you are wrong (polite)', 'grlu': 'throat (in the throat)', 'grob': 'grave', 'gubi': 'loses', 'hipotezu': 'hypothesis (object)',
  'hladan': 'cold (m.)', 'hrvatsko': 'Croatian (n.)', 'hvali': 'praise! (ti)', 'ideš': 'you go (ideš mi na živce = you get on my nerves)',
  'imati': 'to have', 'ironiju': 'irony (object)', 'ispitanici': 'respondents / test subjects', 'istaknuti': 'to point out / to stress',
  'izašla': 'came out / was published (f.)', 'izdalo': 'issued (n.)', 'izjavu': 'statement (object)', 'jamu': 'pit / hole (object)',
  'jasan': 'clear (m.)', 'jasno': 'clearly', 'katastrofa': 'disaster / catastrophe', 'kićene': 'flowery / ornate (pl.)', 'klade': 'log (of the log)',
  'ključeve': 'keys (object)', 'knedlu': 'lump / dumpling (object)', 'knjigama': 'books (in books)', 'komemoraciji': 'memorial service (at the)',
  'kontrolirati': 'to control', 'kontrolna': 'control (f.) (kontrolna skupina = control group)', 'kopa': 'digs', 'koristili': 'used (pl.)',
  'krajolika': 'landscape (of the landscape)', 'kralj': 'king', 'krepao': 'died / conked out (crude)',
  'krivim': 'guilty (proglasiti krivim = to find guilty)', 'kuću': 'house (object)', 'kulture': 'culture (of culture)', 'kupovati': 'to buy',
  'kušajte': 'taste! / try! (polite)', 'kvalitativnu': 'qualitative (f., object)', 'laskaj': 'flatter! (ti)',
  'literature': 'references / literature (of)', 'logična': 'logical (f.)', 'love': 'cash (of cash, slang)', 'menzi': 'canteen (in the canteen)',
  'metodu': 'method (object)', 'ministarstvo': 'ministry', 'misao': 'thought / idea', 'misle': 'they think', 'misli': 'thinks',
  'mjerenja': 'measurements', 'mjesecima': 'for months', 'mladića': 'young men (two young men)', 'mnoge': 'many (f. pl., object)', 'moć': 'power',
  'mogao': 'could (m.)', 'mudrosti': 'wisdom (of wisdom)', 'muke': 'pain / effort (of)', 'nadzorne': 'surveillance (of the)',
  'najljepša': 'the most beautiful (f.)', 'najstrožu': 'the harshest (f., object)', 'nalazi': 'is located (nalazi se = is)',
  'napokon': 'finally / at last', 'napravio': 'did / made (m.)', 'naslijedila': 'inherited (f.)', 'nastojimo': 'we strive',
  'našu': 'our (f., object)', 'nauke': 'learning (of learning)', 'navesti': 'to state / to cite', 'navodite': 'cite! (polite)',
  'navodnicima': 'quotation marks (in)', 'nebu': 'heaven / sky (in heaven)', 'neobična': 'unusual (f.)', 'neočekivane': 'unexpected (pl.)',
  'nesreći': 'accident (in an accident)', 'nevina': 'innocent (f.)', 'nevjerojatno': 'incredibly', 'nijanse': 'nuances',
  'nikakav': 'no … at all / not any', 'njegov': 'his', 'njegovi': 'his (pl.)', 'njegovim': 'his (in his, pl.)', 'njezina': 'her (of her)',
  'njezinu': 'her (f., object)', 'njihove': 'their (pl., object)', 'nos': 'nose', 'nožu': 'knife (on the knife)',
  'obećanjima': 'promises (with promises)', 'obilježavamo': 'we mark / we commemorate', 'obiteljskih': 'family (of the family …, pl.)',
  'objašnjenje': 'explanation', 'objavljen': 'published (m.)', 'obljetnicu': 'anniversary (object)', 'oca': 'father (of / object)',
  'odaberi': 'choose! (ti)', 'odbaciti': 'to reject', 'odbio': 'refused (m.)', 'odlazak': 'departure / leaving',
  'odlično': 'excellent / excellently', 'oduševljen': 'thrilled / delighted (m.)', 'odustaj': 'give up! (ti)', 'odvjetnici': 'lawyers',
  'ogledalima': 'mirrors (with mirrors)', 'opovrgnuli': 'disproved (pl.)', 'opravdanje': 'excuse / justification',
  'oprostili': 'said goodbye (pl.) (oprostiti se = to take leave)', 'osamsto': 'eight hundred', 'ošišao': 'got a haircut (m.)',
  'oslobađajuća': 'of acquittal (f.)', 'osnovala': 'founded (f.)', 'osudila': 'condemned (f.)', 'otisci': 'prints (otisci prstiju = fingerprints)',
  'otkazan': 'cancelled (m.)', 'padne': 'falls (da padne = to fall)', 'palača': 'palace', 'papa': 'Pope', 'petama': 'heels (in the heels)',
  'piši': 'write! (ti)', 'pisma': 'letter (of the letter)', 'pjesama': 'poems (of poems)', 'pjesme': 'poem (of the poem)',
  'pjesmi': 'poem (in the poem)', 'placebo': 'placebo', 'plakala': 'cried (f.)', 'plaži': 'beach (on the beach)', 'ploča': 'plaque / slab',
  'poboljšati': 'to improve', 'počiva': 'rests / lies (buried)', 'podsjeća': 'reminds / recalls (podsjeća na = is reminiscent of)',
  'poeziji': 'poetry (in poetry)', 'poginula': 'were killed (pl. with dva)', 'pojačava': 'strengthens / intensifies', 'pokazala': 'showed (f.)',
  'pokojnika': 'the deceased (object)', 'pokušali': 'tried (pl.)', 'polazimo': 'we start (from)', 'položili': 'laid (pl.)',
  'ponoći': 'midnight (until midnight)', 'ponovljena': 'repeated (pl.)', 'ponovljivi': 'reproducible (pl.)', 'popis': 'list',
  'postale': 'became (f. pl.)', 'potomstvu': 'to posterity / descendants', 'potpis': 'signature', 'potpisan': 'signed (m.)',
  'potpisat': 'will sign (potpisat ćemo = we will sign)', 'potvrdio': 'confirmed (m.)', 'potvrđuju': 'confirm (pl.)', 'pradjed': 'great-grandfather',
  'pravi': 'real / true', 'pravomoćna': 'final / legally binding (f.)', 'pregledaju': 'check / review (they)', 'pregovarali': 'negotiated (pl.)',
  'pregovora': 'negotiations (of)', 'prekršaj': 'offence / violation', 'premalen': 'too small', 'preminuo': 'passed away (m.)',
  'preniska': 'too low (f.)', 'pretpostavke': 'assumption (of / from the)', 'prevario': 'cheated (m.)', 'prihvatljiva': 'acceptable (f.)',
  'prihvatljivo': 'acceptable (n.)', 'prijevod': 'translation', 'primijetila': 'noticed (f.)', 'priredbi': 'show / performance (at the)',
  'pristali': 'agreed (pl.)', 'pristao': 'agreed (m.)', 'pročitana': 'read (f., passive)', 'prodavač': 'seller / salesman',
  'proglasio': 'declared / found (m.)', 'prometnoj': 'traffic (in a traffic …)', 'pronađeni': 'found (pl., passive)', 'pronašla': 'found (f.)',
  'protuponudu': 'counter-offer (object)', 'proturječni': 'contradictory (pl.)', 'prstiju': 'fingers (of fingers)',
  'pusti': 'let go! / forget it! (ti)', 'put': 'time / way (prvi put = the first time)', 'radosnice': 'of joy (suze radosnice = tears of joy)',
  'rani': 'rises early', 'razumljivo': 'understandable (n.)', 'rečeno': 'said (blago rečeno = to put it mildly)',
  'recenziranom': 'peer-reviewed (in a)', 'recepata': 'recipes (of recipes)', 'reci': 'say! / tell! (ti)', 'recitirala': 'recited (f.)',
  'rezultate': 'results (object)', 'riječi': 'words', 'rime': 'rhyme (of rhyme)', 'šanse': 'chance (nema šanse = no way)', 'savršeno': 'perfectly',
  'sedmom': 'seventh (on the seventh)', 'shvatio': 'understood / realised (m.)', 'situaciju': 'situation (object)', 'sjene': 'shadows',
  'sjetiti': 'to remember (sjetiti se)', 'skupina': 'groups (of groups)', 'službenu': 'official (f., object)', 'smije': 'may / is allowed',
  'snaći': 'to cope / to manage (snaći se)', 'soneta': 'sonnets (of sonnets)', 'spoznaje': 'realisation / insight (of)',
  'sprovoda': 'funeral (after the funeral)', 'srca': 'heart (from the heart)', 'starine': 'antiques', 'staro': 'old (n.)',
  'staru': 'old (f., object)', 'stignem': 'I manage / I get there in time', 'stotinu': 'a hundred', 'sumnje': 'doubt (no doubt)', 'suze': 'tears',
  'svega': 'everything (of everything)', 'sviđa': 'pleases (sviđa mi se = I like it)', 'svjetske': 'world (of world …)', 'tako': 'so / like that',
  'takta': 'tact (of tact)', 'takvim': 'such (towards such)', 'talent': 'talent', 'teoriju': 'theory (object)', 'tete': 'aunt (from the aunt)',
  'toga': 'that (of that)', 'totalno': 'totally (colloquial)', 'traži': 'seeks / asks for', 'tristo': 'three hundred',
  'tržnici': 'market (at the market)', 'tvrdnjama': 'claims (towards claims)', 'učitelji': 'teachers', 'ukazuje': 'points out',
  'uslugu': 'service (object)', 'uvjeren': 'convinced (m.)', 'uvjetnu': 'suspended (f., object)', 'uvodu': 'introduction (in the)',
  'valja': 'one should / it is worth', 'valove': 'waves (object)', 'vama': 'you (with you, polite)', 'van': 'out', 'varijable': 'variables',
  'važne': 'important (f., of)', 'važno': 'important (n.)', 'večeri': 'evening (before the evening)', 'velika': 'big / great (f.)',
  'veze': 'connection (nema veze = never mind)', 'vidimo': 'we see (vidimo se = see you)', 'vidjeli': 'saw (pl.)', 'vreći': 'sack (in a sack)',
  'vuče': 'pulls / drags', 'zakladu': 'foundation (object)', 'zaključke': 'conclusions (object)',
  'zamazati': "to smear (zamazati oči = to pull the wool over someone's eyes)", 'zanimljiva': 'interesting (f.)',
  'zaoštrila': 'escalated / worsened (f.)', 'zapazili': 'noticed / spotted (pl.)', 'želiš': 'you want', 'zemalja': 'countries (of countries)',
  'živ': 'vivid / alive (m.)', 'živce': 'nerves (object)', 'znanstveno': 'scientifically', 'znaš': 'you know', 'zrno': 'grain',
  'žrtve': 'victims (of)',
});
})();
