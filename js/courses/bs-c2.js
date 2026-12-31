// OpenFluent: Bosnian course, part 6 (CEFR C2). Adds units 51–60, each with three lessons, tips and a story.
// Same formats as bs.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.bs;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Nuance and irony', 'Hedging, understatement and saying less than you mean', `
    <h3>Hedging</h3>
    <p><b>navodno</b> (allegedly), <b>uglavnom</b> (mostly), <b>vjerovatno</b> (probably), <b>takoreći</b> (so to speak) and <b>poprilično</b> (fairly, rather) let you say something without fully committing to it.</p>
    <h3>Baš</h3>
    <p><b>baš</b> strengthens: <b>baš lijepo</b> (really nice). In irony it turns around: <b>Baš si pametan!</b> (oh, how clever you are). <b>Nije baš…</b> softens a criticism: <b>nije baš pametno</b> (not exactly clever).</p>
    <h3>To put it mildly</h3>
    <p><b>blago rečeno</b> = to put it mildly; <b>nije loše</b> (not bad) often means “quite good”. Bosnians like to understate praise and overstate complaints.</p>`, [
    L('Hedging', [
      ['navodno', 'allegedly / supposedly', 'allegedly', 'supposedly', 'apparently'],
      ['takoreći', 'so to speak / as it were', 'so to speak', 'as it were'],
      ['uglavnom', 'mostly / mainly / generally', 'mostly', 'mainly', 'generally'],
      ['poprilično', 'fairly / rather / quite', 'fairly', 'rather', 'quite', 'pretty'],
      ['vjerovatno', 'probably / likely', 'probably', 'likely'],
    ], [
      ['Navodno je ministar već podnio ostavku.', 'Allegedly the minister has already resigned.', 'The minister has allegedly already resigned.', 'Apparently the minister has already resigned.'],
      ['Bio je, takoreći, desna ruka direktora.', "He was, so to speak, the director's right hand.", 'He was, so to speak, the right hand of the director.'],
      ['Uglavnom se slažem, ali ne u svemu.', 'I mostly agree, but not on everything.', 'I mainly agree, but not with everything.', 'I generally agree, but not on everything.'],
      ['Film je poprilično dug.', 'The film is rather long.', 'The film is fairly long.', 'The movie is quite long.', 'The film is pretty long.'],
      ['Vjerovatno ćemo zakasniti.', 'We will probably be late.', 'We are probably going to be late.'],
    ]),
    L('Irony', [
      ['ironija', 'irony'],
      ['sarkazam', 'sarcasm'],
      ['podrugljivo', 'mockingly / scornfully', 'mockingly', 'scornfully', 'derisively'],
      ['ozbiljno', 'seriously / serious', 'seriously', 'serious'],
      ['šala', 'joke'],
    ], [
      ['Rekla je to s ironijom, a on je to shvatio ozbiljno.', 'She said it with irony, and he took it seriously.', 'She said it ironically, and he took it seriously.'],
      ['Njegov sarkazam je ponekad okrutan.', 'His sarcasm is sometimes cruel.'],
      ['Podrugljivo se nasmijao.', 'He laughed mockingly.', 'He gave a mocking laugh.', 'He laughed scornfully.'],
      ['Ne ljuti se, to je bila samo šala.', 'Do not be angry, it was only a joke.', 'Do not be cross, it was just a joke.', 'Do not get angry, it was just a joke.'],
    ]),
    L('Understatement', [
      ['nije loše', 'not bad'],
      ['blago rečeno', 'to put it mildly', 'mildly speaking'],
      ['ublažiti', 'to soften / to tone down / to ease', 'to soften', 'to tone down', 'to ease', 'to mitigate'],
      ['skromno', 'modestly / humbly', 'modestly', 'humbly'],
      ['ne baš', 'not exactly / not quite', 'not exactly', 'not quite', 'not really'],
    ], [
      ['Za prvi pokušaj, nije loše.', 'For a first attempt, not bad.', 'Not bad for a first try.', 'Not bad for a first attempt.'],
      ['Blago rečeno, nije bio oduševljen.', 'To put it mildly, he was not thrilled.', 'To put it mildly, he was not delighted.'],
      ['Pokušala je ublažiti kritiku.', 'She tried to soften the criticism.', 'She tried to tone down the criticism.'],
      ['Skromno je rekao da je samo imao sreće.', 'He said modestly that he had just been lucky.', 'He modestly said that he had only been lucky.'],
      ['To nije baš najpametnija odluka.', 'That is not exactly the smartest decision.', 'It is not exactly the wisest decision.', 'That is not exactly the wisest decision.'],
    ]),
  ], { title: 'Baš lijep dan', lines: [
    ['Mirza', 'Kakav dan! Pada kiša, autobus je kasnio, a šef mi je dao još jedan projekat.', 'What a day! It is raining, the bus was late, and the boss gave me another project.'],
    ['Ajla', 'Baš lijepo. Vidim da uživaš.', 'How lovely. I can see you are enjoying yourself.'],
    ['Mirza', 'Ironija ti ide od ruke. Ozbiljno, umoran sam.', 'You are good at irony. Seriously, I am tired.'],
    ['Ajla', 'Dobro, dobro. A kako je prošla prezentacija?', 'All right, all right. And how did the presentation go?'],
    ['Mirza', 'Nije loše. Direktor je, blago rečeno, bio iznenađen.', 'Not bad. The director was, to put it mildly, surprised.'],
    ['Ajla', 'Iznenađen u dobrom ili lošem smislu?', 'Surprised in a good or a bad way?'],
    ['Mirza', 'Navodno u dobrom. Rekao je da je to najbolji prijedlog ove godine.', 'Supposedly in a good way. He said it was the best proposal this year.'],
    ['Ajla', 'Pa to je fantastično! A ti kukaš zbog kiše.', 'Well, that is fantastic! And you are moaning about the rain.'],
  ], q: [['What did the boss give Mirza?', ['Another project', 'A pay rise', 'A day off']], ['What does "nije loše" mean here?', ['It went quite well', 'It went badly', 'It was cancelled']], ['What did the director say?', ['It was the best proposal this year', 'It was too expensive', 'It needed more work']]] }),

  U('Academic writing', 'Arguing in writing, citing and structuring a paper', `
    <h3>We, not I</h3>
    <p>Academic Bosnian uses <b>mi</b> or impersonal forms instead of <b>ja</b>: <b>Polazimo od hipoteze…</b>, <b>U radu se analizira…</b> (the paper analyses…).</p>
    <h3>Linking words</h3>
    <p><b>prema tome</b> (therefore), <b>s jedne strane… s druge strane</b> (on the one hand… on the other), <b>nadalje</b> (furthermore), <b>naime</b> (namely, that is), <b>međutim</b> (however).</p>
    <h3>Citing</h3>
    <p><b>citirati</b> (to cite), <b>navesti izvor</b> (to give the source), <b>prema Haliloviću</b> (according to Halilović). The bibliography is <b>popis literature</b>.</p>`, [
    L('Structure', [
      ['uvod', 'introduction'],
      ['sažetak', 'summary / abstract', 'summary', 'abstract'],
      ['struktura', 'structure'],
      ['pasus', 'paragraph'],
      ['fusnota', 'footnote'],
    ], [
      ['Uvod mora jasno predstaviti temu.', 'The introduction must present the topic clearly.', 'The introduction has to present the topic clearly.', 'The introduction must clearly present the topic.'],
      ['Sažetak ne smije imati više od dvjesto riječi.', 'The abstract must not be longer than two hundred words.', 'The summary must not have more than two hundred words.', 'The abstract may not exceed two hundred words.'],
      ['Struktura rada je logična.', 'The structure of the paper is logical.', 'The structure of the work is logical.'],
      ['Svaki pasus treba imati jednu glavnu misao.', 'Every paragraph should have one main idea.', 'Each paragraph should have one main thought.'],
      ['Objašnjenje je u fusnoti.', 'The explanation is in the footnote.', 'The explanation is in a footnote.'],
    ]),
    L('Argument', [
      ['hipoteza', 'hypothesis'],
      ['pretpostavka', 'assumption / premise', 'assumption', 'premise', 'supposition'],
      ['osporiti', 'to dispute / to challenge', 'to dispute', 'to challenge', 'to contest'],
      ['prema tome', 'therefore / accordingly', 'therefore', 'accordingly', 'consequently'],
      ['analiza', 'analysis'],
    ], [
      ['Polazimo od hipoteze da jezik oblikuje mišljenje.', 'We start from the hypothesis that language shapes thought.', 'We proceed from the hypothesis that language shapes thinking.'],
      ['Ta pretpostavka nije dokazana.', 'That assumption has not been proven.', 'That assumption is not proven.'],
      ['Autor osporava raniju teoriju.', 'The author disputes the earlier theory.', 'The author challenges the earlier theory.'],
      ['Prema tome, hipoteza je potvrđena.', 'Therefore, the hypothesis is confirmed.', 'Accordingly, the hypothesis has been confirmed.'],
      ['Analiza podataka traje mjesecima.', 'Data analysis takes months.', 'The analysis of the data takes months.'],
    ]),
    L('Sources', [
      ['citat', 'quotation / quote', 'quotation', 'quote', 'citation'],
      ['citirati', 'to cite / to quote', 'to cite', 'to quote'],
      ['literatura', 'literature / bibliography / sources', 'literature', 'bibliography', 'sources'],
      ['plagijat', 'plagiarism'],
      ['recenzija', 'review / peer review', 'review', 'peer review'],
    ], [
      ['Svaki citat mora imati izvor.', 'Every quotation must have a source.', 'Every quote must have a source.'],
      ['Rad citira više od sto autora.', 'The paper cites more than a hundred authors.', 'The paper cites over a hundred authors.'],
      ['Popis literature je na kraju rada.', 'The bibliography is at the end of the paper.', 'The list of references is at the end of the paper.'],
      ['Plagijat je ozbiljan prekršaj.', 'Plagiarism is a serious offence.', 'Plagiarism is a serious violation.'],
      ['Članak je prošao dvije recenzije.', 'The article went through two reviews.', 'The article passed two peer reviews.', 'The article has been through two reviews.'],
    ]),
  ], { title: 'Konsultacije', lines: [
    ['Profesorica', 'Pročitala sam vaš rad. Tema je odlična, ali struktura nije.', 'I have read your paper. The topic is excellent, but the structure is not.'],
    ['Emir', 'Šta tačno ne valja?', 'What exactly is wrong?'],
    ['Profesorica', 'Uvod ima pet stranica, a hipoteza se pojavljuje tek na desetoj.', 'The introduction is five pages long, and the hypothesis appears only on page ten.'],
    ['Emir', 'Htio sam prvo objasniti historijski kontekst.', 'I wanted to explain the historical context first.'],
    ['Profesorica', 'Kontekst stavite u prvo poglavlje. Uvod mora biti kratak i jasan.', 'Put the context in the first chapter. The introduction must be short and clear.'],
    ['Emir', 'Razumijem. A literatura?', 'I understand. And the bibliography?'],
    ['Profesorica', 'Citirate samo internetske izvore. Trebaju vam i knjige i recenzirani članci.', 'You only cite internet sources. You also need books and peer-reviewed articles.'],
    ['Emir', 'Hvala. Novu verziju šaljem do kraja mjeseca.', 'Thank you. I will send the new version by the end of the month.'],
  ], q: [['What is wrong with the paper?', ['The structure', 'The topic', 'The length of the title']], ['Where does the hypothesis appear?', ['Only on page ten', 'In the first sentence', 'In the footnotes']], ['What does Emir need in the bibliography?', ['Books and peer-reviewed articles', 'More internet sources', 'Fewer sources']]] }),

  U('Negotiation', 'Bargaining, diplomacy and compromise', `
    <h3>Haggling</h3>
    <p>In a <b>čaršija</b> shop it is normal to <b>cjenkati se</b>. Start with <b>Koja je zadnja cijena?</b> (What is your best price?) and be ready for <b>Ne mogu niže</b> (I cannot go lower).</p>
    <h3>Agreeing to</h3>
    <p><b>pristati na</b> + accusative = to agree to: <b>Pristali su na naše uslove.</b> <b>odustati od</b> + genitive = to give up: <b>odustati od plana</b>.</p>
    <h3>Mutual</h3>
    <p><b>obostrano</b> (mutually), <b>uzajamno</b> (reciprocally): <b>obostrano prihvatljivo rješenje</b> (a mutually acceptable solution).</p>`, [
    L('At the table', [
      ['pregovori', 'negotiations / talks', 'negotiations', 'talks'],
      ['ponuda', 'offer / supply', 'offer', 'supply', 'bid'],
      ['cjenkati se', 'to haggle / to bargain', 'to haggle', 'to bargain'],
      ['pregovarač', 'negotiator'],
      ['prihvatljiv', 'acceptable'],
    ], [
      ['Pregovori su trajali cijelu noć.', 'The negotiations lasted all night.', 'The talks went on all night.', 'The negotiations went on all night.'],
      ['Vaša ponuda nije prihvatljiva.', 'Your offer is not acceptable.', 'Your offer is unacceptable.'],
      ['Na Baščaršiji se uvijek cjenkaš.', 'At Baščaršija you always haggle.', 'On Baščaršija you always bargain.', 'At Bascarsija you always haggle.'],
      ['Iskusan pregovarač nikad ne pokazuje nervozu.', 'An experienced negotiator never shows nervousness.', 'An experienced negotiator never shows nerves.'],
    ]),
    L('Diplomacy', [
      ['posrednik', 'mediator / intermediary / go-between', 'mediator', 'intermediary', 'go-between'],
      ['primirje', 'ceasefire / truce', 'ceasefire', 'truce'],
      ['sporazum', 'agreement / treaty / accord', 'agreement', 'treaty', 'accord'],
      ['takt', 'tact'],
      ['neutralan', 'neutral'],
    ], [
      ['Posrednik je predložio novo rješenje.', 'The mediator proposed a new solution.', 'The mediator suggested a new solution.'],
      ['Primirje je potpisano u ponoć.', 'The ceasefire was signed at midnight.', 'The truce was signed at midnight.'],
      ['Sporazum je okončao rat.', 'The agreement ended the war.', 'The treaty ended the war.', 'The agreement put an end to the war.'],
      ['Za ovaj posao treba mnogo takta.', 'This job requires a lot of tact.', 'You need a lot of tact for this job.'],
      ['Švicarska je ostala neutralna.', 'Switzerland remained neutral.', 'Switzerland stayed neutral.'],
    ]),
    L('Compromise', [
      ['obostrano', 'mutually / on both sides', 'mutually', 'on both sides'],
      ['zadovoljiti', 'to satisfy / to please', 'to satisfy', 'to please'],
      ['pristati', 'to agree / to consent', 'to agree', 'to consent', 'to accept'],
      ['odustati', 'to give up / to abandon', 'to give up', 'to abandon', 'to quit'],
      ['nagodba', 'settlement / deal', 'settlement', 'deal'],
    ], [
      ['Rješenje mora biti obostrano prihvatljivo.', 'The solution must be mutually acceptable.', 'The solution has to be acceptable to both sides.'],
      ['Nemoguće je zadovoljiti sve.', 'It is impossible to satisfy everyone.', 'You cannot satisfy everyone.', 'It is impossible to please everyone.'],
      ['Pristali su na naše uslove.', 'They agreed to our conditions.', 'They accepted our terms.', 'They agreed to our terms.'],
      ['Nikad ne odustaj na pola puta.', 'Never give up halfway.', 'Never give up half way.'],
      ['Strane su postigle nagodbu izvan suda.', 'The parties reached a settlement out of court.', 'The sides reached an out-of-court settlement.'],
    ]),
  ], { title: 'Ćilim na Baščaršiji', lines: [
    ['Turistkinja', 'Koliko košta ovaj ćilim?', 'How much is this rug?'],
    ['Trgovac', 'Za vas, osamsto maraka. Ručni rad, iz Fojnice.', 'For you, eight hundred marks. Handmade, from Fojnica.'],
    ['Turistkinja', 'Osamsto? Lijep je, ali to je previše. Dajem četiristo.', 'Eight hundred? It is beautiful, but that is too much. I will give four hundred.'],
    ['Trgovac', 'Četiristo? Pa samo vuna toliko košta! Sedamsto, i častim vas kahvom.', 'Four hundred? The wool alone costs that much! Seven hundred, and I will treat you to a coffee.'],
    ['Turistkinja', 'Kahva je dobra ponuda. Ćilim još nije. Petsto.', 'The coffee is a good offer. The rug is not yet. Five hundred.'],
    ['Trgovac', 'Vi ste teži pregovarač od moje žene. Šesto, zadnja cijena.', 'You are a tougher negotiator than my wife. Six hundred, final price.'],
    ['Turistkinja', 'Pet stotina i pedeset, i odmah plaćam gotovinom.', 'Five hundred and fifty, and I pay in cash right now.'],
    ['Trgovac', 'Hajde, neka bude. Obostrano zadovoljstvo! A kahva ostaje na meni.', 'Go on then, let it be. Mutual satisfaction! And the coffee is still on me.'],
  ], q: [['Where is the rug from?', ['Fojnica', 'Mostar', 'Istanbul']], ['What was the first price?', ['Eight hundred marks', 'Six hundred marks', 'Four hundred marks']], ['What is the final price?', ['Five hundred and fifty marks', 'Six hundred marks', 'Five hundred marks']]] }),

  U('The courtroom', 'Trials, evidence and legal argument', `
    <h3>The roles</h3>
    <p><b>optuženi</b> (the accused) is an adjective used as a noun: <b>optuženi je rekao…</b>, <b>optužena je rekla…</b>. Others: <b>tužilac</b> (prosecutor), <b>branilac</b> or <b>advokat odbrane</b> (defence lawyer), <b>vještak</b> (expert witness).</p>
    <h3>Until proven otherwise</h3>
    <p><b>dok se ne dokaže suprotno</b> = until proven otherwise. After <b>dok</b> meaning “until”, Bosnian adds <b>ne</b>: <b>Čekaj dok ne dođem.</b></p>
    <h3>Final verdicts</h3>
    <p>A verdict becomes <b>pravosnažna</b> when no appeal (<b>žalba</b>) is possible any more. Before that, the accused is not yet <b>osuđen</b> in the legal sense.</p>`, [
    L('The trial', [
      ['optuženi', 'the accused / defendant', 'the accused', 'defendant', 'accused'],
      ['tužilac', 'prosecutor'],
      ['odbrana', 'defence / defense', 'defence', 'defense'],
      ['optužnica', 'indictment'],
      ['saslušanje', 'hearing / questioning', 'hearing', 'questioning', 'interrogation'],
    ], [
      ['Optuženi je odbio odgovarati na pitanja.', 'The accused refused to answer questions.', 'The defendant refused to answer the questions.'],
      ['Tužilac traži deset godina zatvora.', 'The prosecutor is asking for ten years in prison.', 'The prosecutor is seeking ten years in prison.'],
      ['Odbrana tvrdi da je optuženi bio u inostranstvu.', 'The defence claims that the accused was abroad.', 'The defense claims the defendant was abroad.'],
      ['Optužnica je podignuta prošlog mjeseca.', 'The indictment was filed last month.', 'The indictment was brought last month.', 'The indictment was issued last month.'],
      ['Saslušanje je zakazano za utorak.', 'The hearing is scheduled for Tuesday.', 'The hearing has been set for Tuesday.'],
    ]),
    L('Evidence', [
      ['alibi', 'alibi'],
      ['otisak prsta', 'fingerprint'],
      ['vještak', 'expert witness / expert', 'expert witness', 'expert'],
      ['snimak', 'recording / footage', 'recording', 'footage', 'video'],
      ['iskaz', 'statement / testimony', 'statement', 'testimony'],
    ], [
      ['Njegov alibi je provjeren.', 'His alibi has been checked.', 'His alibi was verified.', 'His alibi has been verified.'],
      ['Na nožu su pronađeni otisci prstiju.', 'Fingerprints were found on the knife.'],
      ['Vještak je potvrdio da je potpis lažan.', 'The expert witness confirmed that the signature was fake.', 'The expert confirmed the signature was forged.', 'The expert confirmed that the signature was fake.'],
      ['Snimak s kamere je ključni dokaz.', 'The camera footage is the key evidence.', 'The footage from the camera is the key piece of evidence.'],
      ['Iskaz svjedoka se ne slaže s činjenicama.', "The witness's statement does not match the facts.", 'The testimony of the witness does not agree with the facts.'],
    ]),
    L('The verdict', [
      ['osloboditi', 'to acquit / to free / to release', 'to acquit', 'to free', 'to release'],
      ['osuditi', 'to convict / to sentence / to condemn', 'to convict', 'to sentence', 'to condemn'],
      ['nevin', 'innocent'],
      ['pravosnažan', 'final (legally binding)', 'final', 'legally binding'],
      ['pomilovanje', 'pardon'],
    ], [
      ['Sud ga je oslobodio svih optužbi.', 'The court acquitted him of all charges.', 'The court cleared him of all charges.'],
      ['Osuđena je na tri godine zatvora.', 'She was sentenced to three years in prison.', 'She was sentenced to three years in jail.'],
      ['Svako je nevin dok se ne dokaže suprotno.', 'Everyone is innocent until proven otherwise.', 'Everyone is innocent until proven guilty.'],
      ['Presuda još nije pravosnažna.', 'The verdict is not yet final.', 'The judgement is not legally binding yet.', 'The verdict is not final yet.'],
      ['Predsjednik je odbio pomilovanje.', 'The president refused a pardon.', 'The president refused to grant a pardon.'],
    ]),
  ], { title: 'Završna riječ', lines: [
    ['Tužilac', 'Časni sude, dokazi su jasni. Otisci optuženog su na blagajni.', 'Your Honour, the evidence is clear. The fingerprints of the accused are on the till.'],
    ['Advokat', 'Moj klijent radi u toj prodavnici. Normalno je da su njegovi otisci na blagajni.', 'My client works in that shop. It is normal that his fingerprints are on the till.'],
    ['Tužilac', 'A snimak kamere? Vidi se muškarac u njegovoj jakni.', 'And the camera footage? A man in his jacket can be seen.'],
    ['Advokat', 'Vještak je potvrdio da se lice na snimku ne vidi. A jakna se prodaje u svakom tržnom centru.', 'The expert witness confirmed that the face cannot be seen in the footage. And the jacket is sold in every shopping centre.'],
    ['Tužilac', 'Optuženi nema alibi za tu noć.', 'The accused has no alibi for that night.'],
    ['Advokat', 'Nema alibi jer je spavao sam kod kuće. To nije zločin.', 'He has no alibi because he was asleep alone at home. That is not a crime.'],
    ['Sudija', 'Sud se povlači na vijećanje. Presuda će biti izrečena u petak.', 'The court will now withdraw to deliberate. The verdict will be announced on Friday.'],
    ['Advokat', 'Hvala, časni sude. Svako je nevin dok se ne dokaže suprotno.', 'Thank you, Your Honour. Everyone is innocent until proven otherwise.'],
  ], q: [['Why are the fingerprints not proof, according to the lawyer?', ['His client works in the shop', 'They belong to someone else', 'They were never checked']], ['What did the expert say about the footage?', ['The face cannot be seen', 'It shows the accused clearly', 'It is fake']], ['When will the verdict be announced?', ['On Friday', 'Tomorrow', 'Next month']]] }),

  U('Science and knowledge', 'How we know things: method, proof and doubt', `
    <h3>Let us suppose</h3>
    <p>The first person plural command makes a suggestion in an argument: <b>Pretpostavimo da…</b> (let us suppose that…), <b>Uzmimo primjer…</b> (let us take an example…).</p>
    <h3>Depending on</h3>
    <p><b>zavisiti od</b> + genitive = to depend on: <b>Rezultat zavisi od više varijabli.</b> <b>u zavisnosti od</b> = depending on.</p>
    <h3>Nauka and znanost</h3>
    <p>Bosnian says <b>nauka</b> (science) and <b>naučnik</b> (scientist). Croatian uses <b>znanost</b> and <b>znanstvenik</b>; you will see them in some texts from the region.</p>`, [
    L('Method', [
      ['metoda', 'method'],
      ['uzorak', 'sample / pattern', 'sample', 'pattern'],
      ['mjerenje', 'measurement'],
      ['varijabla', 'variable'],
      ['ponoviti', 'to repeat'],
    ], [
      ['Metoda mora biti jasno opisana.', 'The method must be clearly described.', 'The method has to be described clearly.'],
      ['Uzorak je premali za ozbiljne zaključke.', 'The sample is too small for serious conclusions.', 'The sample is too small to draw serious conclusions.'],
      ['Mjerenja su ponovljena tri puta.', 'The measurements were repeated three times.'],
      ['Rezultat zavisi od više varijabli.', 'The result depends on several variables.', 'The result depends on a number of variables.'],
      ['Eksperiment treba ponoviti u drugoj laboratoriji.', 'The experiment should be repeated in another laboratory.', 'The experiment needs to be repeated in another lab.'],
    ]),
    L('Proof and doubt', [
      ['opovrgnuti', 'to refute / to disprove', 'to refute', 'to disprove'],
      ['skeptičan', 'sceptical / skeptical', 'sceptical', 'skeptical'],
      ['pouzdan', 'reliable / dependable', 'reliable', 'dependable', 'trustworthy'],
      ['pretpostaviti', 'to assume / to suppose', 'to assume', 'to suppose'],
      ['neizvjesnost', 'uncertainty'],
    ], [
      ['Nova studija je opovrgla staru teoriju.', 'A new study has refuted the old theory.', 'The new study disproved the old theory.', 'The new study has refuted the old theory.'],
      ['Naučnici su skeptični prema tim rezultatima.', 'Scientists are sceptical about those results.', 'Scientists are skeptical of those results.'],
      ['Ovo nije pouzdan izvor.', 'This is not a reliable source.'],
      ['Pretpostavimo da je to tačno.', "Let's assume that it is true.", 'Let us suppose that it is correct.', "Let's suppose that is true."],
      ['Neizvjesnost je dio nauke.', 'Uncertainty is part of science.'],
    ]),
    L('Knowledge', [
      ['znanje', 'knowledge'],
      ['nauka', 'science'],
      ['saznanje', 'finding / insight / realisation', 'finding', 'insight', 'realisation', 'realization'],
      ['stručnjak', 'expert / specialist', 'expert', 'specialist'],
      ['znatiželja', 'curiosity'],
    ], [
      ['Znanje je moć.', 'Knowledge is power.'],
      ['Nauka napreduje sporije nego što mislimo.', 'Science advances more slowly than we think.', 'Science progresses more slowly than we think.'],
      ['Nova saznanja mijenjaju stare predrasude.', 'New findings change old prejudices.', 'New insights are changing old prejudices.'],
      ['Pitali smo stručnjake za mišljenje.', 'We asked experts for their opinion.', 'We asked the experts for an opinion.'],
      ['Znatiželja je pokretač svakog otkrića.', 'Curiosity is the driving force of every discovery.', 'Curiosity drives every discovery.'],
    ]),
  ], { title: 'Piramide u Visokom?', lines: [
    ['Jasmina', 'Moj tetak tvrdi da je brdo kod Visokog prava piramida, starija od egipatskih.', 'My uncle claims that the hill near Visoko is a real pyramid, older than the Egyptian ones.'],
    ['Profesor', 'To je zanimljiva tvrdnja. A koji su dokazi?', 'That is an interesting claim. And what is the evidence?'],
    ['Jasmina', 'Kaže da su strane brda pravilne, kao da ih je neko napravio.', 'He says that the sides of the hill are regular, as if someone made them.'],
    ['Profesor', 'Pravilan oblik nije dokaz. Takva brda postoje i u prirodi.', 'A regular shape is not proof. Hills like that also exist in nature.'],
    ['Jasmina', 'Ali tamo dolaze hiljade turista. Možda nešto ima u tome?', 'But thousands of tourists go there. Maybe there is something in it?'],
    ['Profesor', 'Broj turista nije naučna metoda. Geolozi su uzeli uzorke i opovrgli tu teoriju.', 'The number of tourists is not a scientific method. Geologists took samples and refuted that theory.'],
    ['Jasmina', 'Znači, ti ljudi samo prodaju maglu?', 'So those people are just selling smoke and mirrors?'],
    ['Profesor', 'Recimo da je turizam ponekad jači od nauke. Ali budi skeptična, to je početak znanja.', 'Let us say that tourism is sometimes stronger than science. But stay sceptical, that is the beginning of knowledge.'],
  ], q: [["What does Jasmina's uncle claim?", ['The hill near Visoko is a pyramid', 'There is gold under the hill', 'Visoko is the oldest town']], ['Who refuted the theory?', ['Geologists', 'Tourists', 'The uncle']], ['What does the professor advise?', ['To stay sceptical', 'To visit Visoko', 'To believe the tourists']]] }),

  U('Proverbs and idioms', 'Fixed expressions every native speaker knows', `
    <h3>Proverbs</h3>
    <p><b>Ko rano rani, dvije sreće grabi</b> (who gets up early grabs two lucks), <b>Zrno po zrno, pogača</b> (grain by grain, a loaf), <b>Ispeci pa reci</b> (bake it, then say it: think before you speak), <b>Laž ima kratke noge</b> (lies have short legs).</p>
    <h3>The body in idioms</h3>
    <p><b>Pao mi je kamen sa srca</b> (a stone fell from my heart: what a relief), <b>ići nekome na živce</b> (to get on someone's nerves), <b>biti u nečijoj koži</b> (to be in someone's shoes).</p>
    <h3>Deceit</h3>
    <p><b>prodavati maglu</b> (to sell fog: to talk empty promises), <b>vući za nos</b> (to lead by the nose), <b>muljati</b> (to fiddle, to scam).</p>`, [
    L('Proverbs', [
      ['poslovica', 'proverb / saying', 'proverb', 'saying'],
      ['mudrost', 'wisdom'],
      ['zrno', 'grain / bean', 'grain', 'bean', 'seed'],
      ['ispeći', 'to bake / to roast / to grill', 'to bake', 'to roast', 'to grill'],
      ['tuđe', "other people's / someone else's", "other people's", "someone else's"],
    ], [
      ['Ko rano rani, dvije sreće grabi.', 'The early bird catches the worm.', 'Whoever rises early grabs two lucks.'],
      ['Zrno po zrno, pogača.', 'Little by little, a loaf is made.', 'Grain by grain, a loaf.', 'Many a little makes a mickle.'],
      ['Ispeci pa reci.', 'Think before you speak.', 'Bake it, then say it.'],
      ['Tuđe nećemo, svoje ne damo.', 'We do not want what belongs to others, and we will not give away what is ours.', "We want nothing that is someone else's, and we give nothing that is ours."],
      ['Ova poslovica krije veliku mudrost.', 'This proverb hides great wisdom.', 'This proverb contains great wisdom.'],
    ]),
    L('Idioms of feeling', [
      ['srce', 'heart'],
      ['nebo', 'sky / heaven', 'sky', 'heaven'],
      ['živac', 'nerve'],
      ['muka', 'nausea / torment / hardship', 'nausea', 'torment', 'hardship'],
      ['koža', 'skin / leather', 'skin', 'leather'],
    ], [
      ['Pao mi je kamen sa srca.', 'That is a weight off my mind.', 'That is a load off my mind.', 'A stone fell from my heart.'],
      ['Na sedmom je nebu od sreće.', 'She is on cloud nine.', 'He is on cloud nine.', 'He is in seventh heaven.', 'She is in seventh heaven.'],
      ['Ide mi na živce.', 'He gets on my nerves.', 'She gets on my nerves.', 'It gets on my nerves.'],
      ['Muka mi je od njegovih laži.', 'His lies make me sick.', 'I am sick of his lies.'],
      ['Ne bih volio biti u njegovoj koži.', 'I would not like to be in his shoes.', 'I would not want to be in his shoes.', '~Ne bih voljela biti u njegovoj koži.'],
    ]),
    L('Idioms of deceit', [
      ['magla', 'fog / mist', 'fog', 'mist'],
      ['nos', 'nose'],
      ['laž', 'lie'],
      ['muljati', 'to fiddle / to scam / to cheat', 'to fiddle', 'to scam', 'to cheat'],
      ['varati', 'to cheat / to deceive', 'to cheat', 'to deceive', 'to be unfaithful'],
    ], [
      ['Nemoj mi prodavati maglu.', 'Do not sell me fog.', 'Do not feed me empty promises.', 'Stop talking nonsense to me.'],
      ['Vuče nas za nos već godinama.', 'He has been leading us by the nose for years.', 'He has been fooling us for years.', 'She has been leading us by the nose for years.'],
      ['Laž ima kratke noge.', 'Lies have short legs.', 'A lie does not get far.', 'The truth will out.'],
      ['Neko je muljao s računima.', 'Someone was fiddling the accounts.', 'Someone was cooking the books.', 'Someone was fiddling the books.'],
      ['Varao je na kartama.', 'He cheated at cards.'],
    ]),
  ], { title: 'Obećanja', lines: [
    ['Nana', 'Opet si gledao onog političara na televiziji?', 'Were you watching that politician on television again?'],
    ['Edin', 'Jesam. Obećao je nova radna mjesta, autoput i veće penzije.', 'I was. He promised new jobs, a motorway and higher pensions.'],
    ['Nana', 'Taj samo prodaje maglu. Isto je obećavao i prije četiri godine.', 'That one is only selling fog. He promised the same four years ago.'],
    ['Edin', 'Možda ovaj put misli ozbiljno.', 'Maybe this time he means it.'],
    ['Nana', 'Sine, laž ima kratke noge. Vuče vas za nos već dvadeset godina.', 'Son, lies have short legs. He has been leading you all by the nose for twenty years.'],
    ['Edin', 'Ali neko mora biti izabran. Za koga ćeš ti glasati?', 'But someone has to be elected. Who will you vote for?'],
    ['Nana', 'Za onoga ko manje priča, a više radi. Ispeci pa reci, kažu stari.', 'For the one who talks less and does more. Bake it, then say it, as the old people say.'],
    ['Edin', 'Pao mi je kamen sa srca. Mislio sam da ćeš reći da ne ideš na izbore.', 'What a relief. I thought you were going to say you were not voting.'],
  ], q: [['What did the politician promise?', ['New jobs, a motorway and higher pensions', 'Free coffee', 'A new bridge']], ['What does Grandma think of him?', ['He is only making empty promises', 'He is honest', 'He is too young']], ['Who will Grandma vote for?', ['Someone who talks less and does more', 'Nobody', 'The same politician']]] }),

  U('Everyday speech', 'Slang, fillers and how people really talk', `
    <h3>Fillers</h3>
    <p>Spoken Bosnian is full of little words: <b>ma</b> (oh, come on), <b>eto</b> (there you go), <b>ono</b> (like, you know), <b>znači</b> (so, I mean), <b>bona</b> (to a woman: my dear), <b>jarane</b> (mate). Use them with friends, not in a job interview.</p>
    <h3>Sarajevo slang</h3>
    <p><b>raja</b> (people, your crowd), <b>fol</b> (pretence: <b>to je samo fol</b>), <b>haman</b> (almost), <b>keva</b> (mum), <b>lova</b> (cash). Many come from Turkish (<b>haman, jok, bezbeli</b>) or from old city slang.</p>
    <h3>Reactions</h3>
    <p><b>Bezbeli!</b> (of course!), <b>Jok!</b> (no way!), <b>Majke mi!</b> (I swear!), <b>Auh!</b> (ugh, wow).</p>`, [
    L('Fillers', [
      ['ma', 'oh / come on (filler)', 'oh', 'come on'],
      ['eto', 'there you go / well / there', 'there you go', 'well', 'there'],
      ['bona', 'my dear (to a woman)', 'my dear', 'dear'],
      ['jaran', 'mate / buddy / pal', 'mate', 'buddy', 'pal'],
      ['ono', 'like / you know (filler)', 'like', 'you know'],
    ], [
      ['Ma, nema veze.', 'Oh, never mind.', 'Never mind.', 'Oh, it does not matter.'],
      ['Eto, sad znaš.', 'There you go, now you know.', 'Well, now you know.'],
      ['Šta ima, bona?', 'How is it going, dear?', 'What is new, dear?'],
      ['Jarane, gdje si ti?', 'Mate, where have you been?', 'Buddy, where have you been?', 'Mate, where are you?'],
      ['Bio sam, ono, malo umoran.', 'I was, like, a bit tired.', 'I was, you know, a little tired.', '~Bila sam, ono, malo umorna.'],
    ]),
    L('Slang', [
      ['raja', 'people / the gang / crowd (slang)', 'people', 'the gang', 'crowd'],
      ['fol', 'pretence / for show (slang)', 'pretence', 'for show', 'fake'],
      ['haman', 'almost / nearly (colloquial)', 'almost', 'nearly'],
      ['keva', 'mum (slang)', 'mum', 'mom', 'ma'],
      ['lova', 'cash / dough (slang)', 'cash', 'dough'],
    ], [
      ['Sva raja je bila na koncertu.', 'All the gang was at the concert.', 'Everybody was at the concert.', 'The whole crowd was at the concert.'],
      ['On to radi samo fol.', 'He only does it for show.', 'He is only pretending.'],
      ['Haman sam zaboravio!', 'I almost forgot!', 'I nearly forgot!', '~Haman sam zaboravila!'],
      ['Keva me zove na ručak.', 'My mum is calling me for lunch.', 'Mum is calling me to lunch.'],
      ['Nemam love za izlazak.', 'I have no cash for going out.', 'I have no money for a night out.'],
    ]),
    L('Reactions', [
      ['bezbeli', 'of course / sure (colloquial)', 'of course', 'sure'],
      ['stvarno', 'really / truly', 'really', 'truly', 'indeed'],
      ['majke mi', 'I swear (on my mother)', 'I swear'],
      ['auh', 'ugh / wow', 'ugh', 'wow'],
      ['jok', 'no way / no (colloquial)', 'no way', 'no'],
    ], [
      ['Hoćeš li doći? – Bezbeli!', 'Will you come? – Of course!', 'Are you coming? – Of course!'],
      ['Stvarno? Nisam znala.', 'Really? I did not know.', '~Stvarno? Nisam znao.'],
      ['Majke mi, nisam ja!', 'I swear it was not me!', 'I swear, it was not me!'],
      ['Auh, kakva gužva!', 'Ugh, what a crowd!', 'Wow, what a crowd!', 'Ugh, what a traffic jam!'],
      ['Jok, neću ja to jesti.', 'No way, I am not eating that.', 'No way, I will not eat that.'],
    ]),
  ], { title: 'Na Ferhadiji', lines: [
    ['Dino', 'Jarane! Đe si ti? Sto godina te nisam vidio!', 'Mate! Where have you been? I have not seen you in a hundred years!'],
    ['Kenan', 'Ma, eto, radim ko konj. A ti?', 'Oh, well, I work like a horse. And you?'],
    ['Dino', 'Isto. Nema love, nema odmora. Hoćemo na kahvu?', 'Same. No cash, no holiday. Shall we go for a coffee?'],
    ['Kenan', 'Bezbeli! Ali brzo, keva me čeka na ručku.', 'Of course! But quickly, my mum is waiting for me for lunch.'],
    ['Dino', 'Jesi čuo da se Mirza ženi?', 'Have you heard that Mirza is getting married?'],
    ['Kenan', 'Jok! Majke ti? Pa on je govorio da se nikad neće ženiti.', 'No way! Really? But he used to say he would never get married.'],
    ['Dino', 'To je bio fol. Zaljubio se haman preko noći.', 'That was just talk. He fell in love almost overnight.'],
    ['Kenan', 'Auh! Onda moramo organizovati momačko veče. Zovi raju!', 'Wow! Then we have to organise a stag night. Call the gang!'],
  ], q: [['Why must Kenan be quick?', ['His mum is waiting for him for lunch', 'He has a meeting', 'His bus is leaving']], ['What news does Dino share?', ['Mirza is getting married', 'Mirza has moved abroad', 'Mirza has a new job']], ['What do they decide to organise?', ['A stag night', 'A trip to the sea', 'A football match']]] }),

  U('Poetry and style', 'Reading poems, metaphor and the sound of language', `
    <h3>Verse</h3>
    <p>Traditional Bosnian poetry often uses the <b>deseterac</b>, a line of ten syllables, as in the old epic songs. Modern poets prefer free verse (<b>slobodni stih</b>).</p>
    <h3>Figures of speech</h3>
    <p><b>metafora</b> (metaphor), <b>poređenje</b> (simile, with <b>kao</b>: <b>hladan kao led</b>), <b>personifikacija</b> (personification), <b>kontrast</b> (contrast).</p>
    <h3>Style words</h3>
    <p>A style can be <b>jezgrovit</b> (concise), <b>kitnjast</b> (ornate), <b>arhaičan</b> (archaic) or <b>razgovoran</b> (conversational). Mak Dizdar used old words from Bosnian medieval texts on purpose.</p>`, [
    L('Verse', [
      ['stih', 'line (of verse) / verse', 'line', 'verse'],
      ['strofa', 'stanza / verse', 'stanza'],
      ['rima', 'rhyme'],
      ['ritam', 'rhythm'],
      ['sonet', 'sonnet'],
    ], [
      ['Svaki stih ima deset slogova.', 'Every line has ten syllables.', 'Each verse has ten syllables.', 'Each line has ten syllables.'],
      ['Pjesma ima četiri strofe.', 'The poem has four stanzas.'],
      ['Rima nije obavezna u modernoj poeziji.', 'Rhyme is not compulsory in modern poetry.', 'Rhyme is not obligatory in modern poetry.'],
      ['Ritam sevdalinke je spor i tužan.', 'The rhythm of a sevdalinka is slow and sad.'],
      ['Sonet ima četrnaest stihova.', 'A sonnet has fourteen lines.'],
    ]),
    L('Images', [
      ['metafora', 'metaphor'],
      ['poređenje', 'simile / comparison', 'simile', 'comparison'],
      ['motiv', 'motif / motive', 'motif', 'motive'],
      ['personifikacija', 'personification'],
      ['kontrast', 'contrast'],
    ], [
      ['Kameni spavač je metafora za stećak.', 'The stone sleeper is a metaphor for the stećak.', 'The stone sleeper is a metaphor for a medieval tombstone.'],
      ['Izraz „hladan kao led” je poređenje.', 'The phrase “cold as ice” is a simile.', 'The expression “cold as ice” is a simile.'],
      ['Rijeka je čest motiv u Andrićevim djelima.', "The river is a frequent motif in Andrić's works.", "The river is a common motif in Andrić's works.", "The river is a frequent motif in Andric's works."],
      ['Kad grad u pjesmi plače, to je personifikacija.', 'When the city weeps in the poem, that is personification.', 'When the city cries in the poem, that is personification.'],
      ['Pjesnik gradi kontrast između svjetla i tame.', 'The poet builds a contrast between light and darkness.', 'The poet creates a contrast between light and dark.'],
    ]),
    L('Style', [
      ['zvučnost', 'sound / sonority', 'sound', 'sonority', 'musicality'],
      ['arhaizam', 'archaism'],
      ['ton', 'tone'],
      ['jezgrovit', 'concise / pithy', 'concise', 'pithy', 'succinct'],
      ['kitnjast', 'ornate / flowery', 'ornate', 'flowery'],
    ], [
      ['Zvučnost stiha je važnija od značenja.', 'The sound of the line matters more than its meaning.', 'The sonority of the line is more important than the meaning.'],
      ['Pjesnik namjerno koristi arhaizme.', 'The poet deliberately uses archaisms.', 'The poet uses archaisms on purpose.'],
      ['Ton pjesme je melanholičan.', 'The tone of the poem is melancholic.', 'The tone of the poem is melancholy.'],
      ['Njen stil je jezgrovit, bez suvišnih riječi.', 'Her style is concise, without unnecessary words.', 'Her style is pithy, with no superfluous words.'],
      ['Kitnjast stil danas zvuči staromodno.', 'An ornate style sounds old-fashioned today.', 'A flowery style sounds old-fashioned nowadays.'],
    ]),
  ], { title: 'Kameni spavač', lines: [
    ['Studentica', 'Zašto se zbirka zove „Kameni spavač”?', 'Why is the collection called “Stone Sleeper”?'],
    ['Profesor', 'Kameni spavač je čovjek ispod stećka. Mrtav je, ali u pjesmama on govori.', 'The stone sleeper is the man beneath the stećak. He is dead, but in the poems he speaks.'],
    ['Studentica', 'Znači da je cijela zbirka jedna velika personifikacija?', 'So the whole collection is one big personification?'],
    ['Profesor', 'Može se i tako reći. Dizdar daje glas onima koji su šutjeli stoljećima.', 'You could put it that way. Dizdar gives a voice to those who were silent for centuries.'],
    ['Studentica', 'Neke riječi uopće ne razumijem. Šta je „zapis”?', 'I do not understand some of the words at all. What is a “zapis”?'],
    ['Profesor', 'To je natpis, tekst urezan u kamen. Dizdar namjerno koristi arhaizme iz srednjovjekovnih tekstova.', 'It is an inscription, a text carved into stone. Dizdar deliberately uses archaisms from medieval texts.'],
    ['Studentica', 'Zvuči kao da je pjesma starija od samog pjesnika.', 'It sounds as if the poem is older than the poet himself.'],
    ['Profesor', 'Upravo to je htio. Čitajte naglas, zvučnost je pola značenja.', 'That is exactly what he wanted. Read aloud, the sound is half the meaning.'],
  ], q: [['Who is the stone sleeper?', ['The man beneath the stećak', 'The poet himself', 'A sleeping child']], ['What is a "zapis"?', ['An inscription carved in stone', 'A love letter', 'A type of song']], ['What does the professor advise?', ['Reading the poems aloud', 'Reading them quickly', 'Translating them first']]] }),

  U('Memory and legacy', 'History, remembrance and what we leave behind', `
    <h3>Remembering</h3>
    <p><b>sjećati se</b> + genitive (to remember, recall): <b>sjećamo se žrtava</b>. <b>pamtiti</b> + accusative (to keep in memory): <b>Narod pamti.</b> <b>Zaborav</b> is oblivion, the opposite of both.</p>
    <h3>Dates</h3>
    <p>Dates use ordinals in the genitive: <b>jedanaestog jula</b> (on the eleventh of July), <b>šestog aprila</b> (on the sixth of April, Sarajevo's liberation day in 1945).</p>
    <h3>Inheriting</h3>
    <p><b>naslijediti</b> (to inherit) gives <b>nasljeđe</b> (inheritance) and <b>nasljednik</b> (heir). <b>Baština</b> is heritage in a wider, cultural sense; <b>ostavština</b> is what one person leaves behind.</p>`, [
    L('Remembrance', [
      ['komemoracija', 'commemoration / memorial service', 'commemoration', 'memorial service'],
      ['žrtva', 'victim / sacrifice', 'victim', 'sacrifice'],
      ['pamtiti', 'to remember / to keep in memory', 'to remember', 'to keep in memory', 'to memorise'],
      ['zaborav', 'oblivion / forgetting', 'oblivion', 'forgetting', 'forgetfulness'],
      ['godišnjica', 'anniversary'],
    ], [
      ['Komemoracija je održana u Potočarima.', 'The commemoration was held in Potočari.', 'The commemoration took place in Potočari.', 'The commemoration was held in Potocari.'],
      ['Svake godine jedanaestog jula sjećamo se žrtava Srebrenice.', 'Every year on the eleventh of July we remember the victims of Srebrenica.', 'Every year on July eleventh we remember the victims of Srebrenica.'],
      ['Narod koji ne pamti svoju historiju osuđen je da je ponovi.', 'A people that does not remember its history is condemned to repeat it.', 'Those who do not remember their history are condemned to repeat it.'],
      ['Zaborav je druga smrt.', 'Oblivion is a second death.', 'Being forgotten is a second death.'],
      ['Sljedeće godine je stota godišnjica škole.', 'Next year is the school\'s hundredth anniversary.', 'Next year is the hundredth anniversary of the school.'],
    ]),
    L('Heritage', [
      ['baština', 'heritage'],
      ['arhiv', 'archive / archives', 'archive', 'archives'],
      ['rukopis', 'manuscript / handwriting', 'manuscript', 'handwriting'],
      ['sačuvati', 'to preserve / to save / to keep', 'to preserve', 'to save', 'to keep'],
      ['hagada', 'Haggadah', 'haggadah'],
    ], [
      ['Sarajevska hagada je dio naše baštine.', 'The Sarajevo Haggadah is part of our heritage.'],
      ['Porodični arhiv čuvamo u staroj škrinji.', 'We keep the family archive in an old chest.'],
      ['Bibliotekari su spasili mnoge rukopise.', 'Librarians saved many manuscripts.', 'The librarians saved many manuscripts.'],
      ['Moramo sačuvati stare zanate.', 'We must preserve the old crafts.', 'We have to preserve traditional crafts.', 'We must preserve old crafts.'],
    ]),
    L('Legacy', [
      ['ostavština', 'legacy / estate (of a person)', 'legacy', 'estate'],
      ['potomak', 'descendant'],
      ['nastaviti', 'to continue / to carry on', 'to continue', 'to carry on', 'to go on'],
      ['naslijediti', 'to inherit / to succeed', 'to inherit', 'to succeed'],
      ['uzor', 'role model / model / example', 'role model', 'model', 'example'],
    ], [
      ['Njegova ostavština živi u njegovim knjigama.', 'His legacy lives on in his books.', 'His legacy lives in his books.'],
      ['Naši potomci će nas suditi po djelima.', 'Our descendants will judge us by our deeds.'],
      ['Kćerka je nastavila očev posao.', "The daughter carried on her father's business.", "The daughter continued her father's work.", "The daughter continued her father's business."],
      ['Naslijedila je kuću od nane.', 'She inherited the house from her grandmother.', 'She inherited the house from her grandma.'],
      ['Djed mi je bio uzor cijeli život.', 'My grandfather was my role model all my life.', 'My grandfather was a role model to me all my life.'],
    ]),
  ], { title: 'Hagada', lines: [
    ['Vodič', 'Ovo je Sarajevska hagada, jevrejski rukopis iz četrnaestog vijeka, iz Španije.', 'This is the Sarajevo Haggadah, a Jewish manuscript from the fourteenth century, from Spain.'],
    ['Turista', 'Kako je jedan španski rukopis završio u Sarajevu?', 'How did a Spanish manuscript end up in Sarajevo?'],
    ['Vodič', 'Jevreji protjerani iz Španije donijeli su ga na Balkan. Muzej ga je kupio krajem devetnaestog vijeka.', 'Jews expelled from Spain brought it to the Balkans. The museum bought it at the end of the nineteenth century.'],
    ['Turista', 'I preživio je sve ratove?', 'And it survived all the wars?'],
    ['Vodič', 'Jeste, zahvaljujući ljudima. U Drugom svjetskom ratu sakrio ga je jedan muslimanski bibliotekar.', 'It did, thanks to people. In the Second World War a Muslim librarian hid it.'],
    ['Turista', 'A u posljednjem ratu?', 'And in the last war?'],
    ['Vodič', 'Tada su ga čuvali u trezoru banke, dok su granate padale po gradu.', 'Then they kept it in a bank vault, while shells were falling on the city.'],
    ['Turista', 'Znači, ovo nije samo jevrejska baština.', 'So this is not only Jewish heritage.'],
  ], q: [['Where does the Haggadah come from?', ['Spain', 'Italy', 'Turkey']], ['Who hid it in the Second World War?', ['A Muslim librarian', 'A banker', 'A priest']], ['Where was it kept in the last war?', ['In a bank vault', 'In a mosque', 'In a private house']]] }),

  U('Mastery', 'Fine distinctions, register and sounding native', `
    <h3>Ways of speaking</h3>
    <p><b>govoriti</b> (to speak), <b>reći / kazati</b> (to say, to tell), <b>pričati</b> (to talk, to tell stories), <b>brbljati</b> (to chatter), <b>mrmljati</b> (to mumble), <b>zboriti</b> (to speak, poetic and old).</p>
    <h3>Ti or Vi</h3>
    <p><b>persirati</b> means to address someone with <b>Vi</b>. Use it with older people, officials and strangers until they say <b>Možemo na ti</b> (we can use ti).</p>
    <h3>Sounding native</h3>
    <p>Natives drop pronouns, put little words second (<b>Rekao mi je da…</b>), use <b>pa</b>, <b>ma</b> and <b>eto</b>, and switch register without thinking. Listen first, then copy.</p>`, [
    L('Near-synonyms', [
      ['pričati', 'to talk / to tell (stories) / to chat', 'to talk', 'to tell', 'to chat'],
      ['kazati', 'to say / to tell (regional)', 'to say', 'to tell'],
      ['zboriti', 'to speak (poetic)', 'to speak'],
      ['brbljati', 'to chatter / to babble', 'to chatter', 'to babble', 'to prattle'],
      ['mrmljati', 'to mumble / to mutter', 'to mumble', 'to mutter'],
    ], [
      ['Nana voli pričati o starim vremenima.', 'Grandma loves talking about the old days.', 'Grandmother likes to talk about the old times.', 'Grandma loves to talk about old times.'],
      ['Kaži mi istinu.', 'Tell me the truth.', '~Reci mi istinu.'],
      ['Riječ zboriti danas zvuči pjesnički.', 'The word zboriti sounds poetic today.', 'Today the word zboriti sounds poetic.'],
      ['Djeca su brbljala cijelim putem.', 'The children chattered the whole way.', 'The kids babbled all the way.', 'The children chattered all the way.'],
      ['Nešto je mrmljao sebi u bradu.', 'He was mumbling something into his beard.', 'He was muttering something under his breath.'],
    ]),
    L('Register', [
      ['formalan', 'formal'],
      ['uljudno', 'politely / polite / courteous', 'politely', 'polite', 'courteous'],
      ['vulgaran', 'vulgar / crude', 'vulgar', 'crude'],
      ['žargon', 'jargon / slang', 'jargon', 'slang'],
      ['persiranje', 'formal address (using Vi)', 'formal address'],
    ], [
      ['U pismu ministru budi formalan.', 'Be formal in a letter to the minister.', 'In a letter to the minister, be formal.', '~U pismu ministru budi formalna.'],
      ['Uljudno je persirati starijima.', 'It is polite to address older people formally.', 'It is polite to use Vi with older people.'],
      ['Ta riječ je vulgarna, nemoj je koristiti.', 'That word is vulgar, do not use it.'],
      ['Ne razumijem pravnički žargon.', 'I do not understand legal jargon.'],
      ['Persiranje u Bosni nije tako strogo kao u Njemačkoj.', 'Formal address in Bosnia is not as strict as in Germany.'],
    ]),
    L('Sounding native', [
      ['naglasak', 'accent / stress', 'accent', 'stress'],
      ['tečno', 'fluently / fluent', 'fluently', 'fluent'],
      ['prirodno', 'naturally / natural', 'naturally', 'natural'],
      ['osjećaj za jezik', 'feel for the language / feeling for language', 'feel for the language', 'feeling for language'],
      ['domaći', 'local / native / homemade', 'local', 'native', 'homemade', 'domestic'],
    ], [
      ['Imaš blagi strani naglasak.', 'You have a slight foreign accent.'],
      ['Govori bosanski tečno.', 'She speaks Bosnian fluently.', 'He speaks Bosnian fluently.', '=Tečno govori bosanski.'],
      ['Zvučiš sasvim prirodno.', 'You sound completely natural.', 'You sound quite natural.'],
      ['Osjećaj za jezik dolazi s vremenom.', 'A feel for the language comes with time.'],
      ['Misle da si domaći!', 'They think you are a local!', 'They think you are from here!', '~Misle da si domaća!'],
    ]),
  ], { title: 'Kao domaći', lines: [
    ['Prodavač', 'Izvolite, šta ćete?', 'Here you are, what will you have?'],
    ['Anna', 'Dajte mi pola kile ćevapa, pet u somunu, s lukom. I jedan jogurt.', 'Give me half a kilo of ćevapi, five in a flatbread, with onion. And one yogurt.'],
    ['Prodavač', 'Jeste li vi iz Sarajeva? Govorite kao da ste s Bistrika.', 'Are you from Sarajevo? You talk as if you were from Bistrik.'],
    ['Anna', 'Nisam, iz Engleske sam. Ali živim ovdje već šest godina.', 'No, I am from England. But I have lived here for six years now.'],
    ['Prodavač', 'Majke mi, ne bih rekao! Ni naglaska nemate.', 'I swear, I would never have said so! You do not even have an accent.'],
    ['Anna', 'Ma, imam malo. Kad sam umorna, brkam č i ć.', 'Oh, I have a little. When I am tired, I mix up č and ć.'],
    ['Prodavač', 'E, to brkaju i pola Sarajlija! Ćevapi su danas na kuću.', 'Well, half of Sarajevo mixes those up too! The ćevapi are on the house today.'],
    ['Anna', 'Hvala vam! Eto, to je najbolja diploma iz bosanskog.', 'Thank you! There you go, that is the best diploma in Bosnian.'],
  ], q: [['Where is Anna from?', ['England', 'Sarajevo', 'Germany']], ['What does Anna mix up when she is tired?', ['č and ć', 'Vi and ti', 'The numbers']], ['What does the seller give her?', ['The ćevapi on the house', 'A discount on yogurt', 'A free coffee']]] }),
);

Object.assign(C.gloss, {
  'ministar': 'minister', 'podnio': 'submitted (podnio ostavku = resigned)', 'ostavku': 'resignation', 'desna': 'right (side)', 'direktora': 'of the director', 'svemu': 'everything (u svemu = in everything)',
  'rekla': 'said (woman)', 'ironijom': 'irony (s ironijom = ironically)', 'shvatio': 'understood / took', 'ponekad': 'sometimes', 'okrutan': 'cruel', 'nasmijao': 'laughed (se nasmijao)',
  'ljuti': 'be angry (ne ljuti se = do not be angry)', 'blago': 'mildly / gently', 'rečeno': 'said', 'oduševljen': 'thrilled / delighted', 'pokušala': 'tried (woman)', 'kritiku': 'criticism',
  'baš': 'really / exactly / just', 'najpametnija': 'the smartest', 'jasno': 'clearly', 'predstaviti': 'to present', 'temu': 'topic', 'smije': 'may (ne smije = must not)', 'imati': 'to have',
  'riječi': 'words', 'logična': 'logical', 'glavnu': 'main', 'misao': 'thought / idea', 'objašnjenje': 'explanation', 'fusnoti': 'footnote', 'polazimo': '(we) start from / proceed',
  'hipoteze': 'hypothesis', 'oblikuje': 'shapes', 'dokazana': 'proven', 'osporava': 'disputes', 'raniju': 'earlier', 'teoriju': 'theory', 'mjesecima': 'for months', 'citira': 'cites',
  'autora': 'authors', 'popis': 'list (popis literature = bibliography)', 'literature': 'literature / sources', 'ozbiljan': 'serious', 'prekršaj': 'offence / violation', 'prošao': 'went through / passed',
  'recenzije': 'reviews', 'trajali': 'lasted', 'prihvatljiva': 'acceptable', 'baščaršiji': 'Baščaršija (old bazaar of Sarajevo)', 'cjenkaš': '(you) haggle (se cjenkaš)', 'iskusan': 'experienced',
  'nikad': 'never', 'pokazuje': 'shows', 'nervozu': 'nervousness', 'predložio': 'proposed / suggested', 'novo': 'new', 'potpisano': 'signed', 'ponoć': 'midnight', 'okončao': 'ended',
  'takta': 'tact', 'švicarska': 'Switzerland', 'ostala': 'remained / stayed', 'neutralna': 'neutral', 'prihvatljivo': 'acceptable', 'nemoguće': 'impossible', 'pristali': 'agreed (pristali na = agreed to)',
  'odustaj': 'give up!', 'strane': 'sides / parties', 'postigle': 'reached / achieved', 'nagodbu': 'settlement', 'izvan': 'outside / out of', 'suda': 'court', 'odgovarati': 'to answer',
  'pitanja': 'questions', 'traži': 'asks for / seeks', 'inostranstvu': 'abroad (u inostranstvu)', 'podignuta': 'raised / filed', 'zakazano': 'scheduled', 'provjeren': 'checked / verified',
  'nožu': 'knife', 'pronađeni': 'found', 'otisci': 'prints (otisci prstiju = fingerprints)', 'prstiju': 'of fingers', 'potvrdio': 'confirmed', 'potpis': 'signature', 'kamere': 'camera',
  'ključni': 'key / crucial', 'svjedoka': 'of the witness', 'slaže': 'agrees / matches (se slaže)', 'činjenicama': 'facts', 'oslobodio': 'acquitted / freed', 'svih': 'all', 'optužbi': 'charges / accusations',
  'osuđena': 'sentenced / convicted (woman)', 'dok': 'while / until (dok ne = until)', 'dokaže': 'is proven (se dokaže)', 'suprotno': 'the opposite / otherwise', 'pravosnažna': 'final (legally binding)',
  'predsjednik': 'president', 'opisana': 'described', 'premali': 'too small', 'zaključke': 'conclusions', 'mjerenja': 'measurements', 'ponovljena': 'repeated', 'zavisi': 'depends (zavisi od = depends on)',
  'varijabli': 'variables', 'drugoj': 'another / other', 'laboratoriji': 'laboratory', 'studija': 'study', 'opovrgla': 'refuted', 'skeptični': 'sceptical', 'rezultatima': 'results',
  'pretpostavimo': "let's assume", 'tačno': 'true / correct / exactly', 'nauke': 'science', 'moć': 'power', 'napreduje': 'advances / progresses', 'sporije': 'more slowly', 'mislimo': '(we) think',
  'saznanja': 'findings / insights', 'pitali': 'asked', 'stručnjake': 'experts', 'pokretač': 'driving force / driver', 'otkrića': 'discovery', 'rani': 'rises early (ko rano rani)', 'grabi': 'grabs',
  'pogača': 'round loaf / flatbread', 'ispeci': 'bake!', 'reci': 'say! / tell!', 'nećemo': '(we) do not want / will not', 'damo': '(we) give', 'krije': 'hides', 'srca': 'heart',
  'sedmom': 'seventh', 'nebu': 'sky / heaven', 'živce': 'nerves', 'njegovih': 'his', 'laži': 'lies', 'njegovoj': 'his', 'koži': 'skin (u njegovoj koži = in his shoes)', 'prodavati': 'to sell',
  'maglu': 'fog (prodavati maglu = to make empty promises)', 'vuče': 'pulls / drags (vuče za nos = leads by the nose)', 'kratke': 'short', 'neko': 'someone', 'muljao': 'was fiddling / scamming',
  'računima': 'accounts / bills', 'varao': 'cheated', 'kartama': 'cards', 'sad': 'now', 'znaš': '(you) know', 'jarane': 'mate! (vocative of jaran)', 'sva': 'all / whole', 'koncertu': 'concert',
  'love': 'cash (slang)', 'izlazak': 'going out / night out', 'hoćeš': 'do you want / will you', 'znala': 'knew (woman)', 'majke': 'mother (majke mi = I swear)', 'kakva': 'what a', 'neću': 'I will not / I do not want to',
  'slogova': 'syllables', 'strofe': 'stanzas', 'obavezna': 'compulsory', 'modernoj': 'modern', 'poeziji': 'poetry', 'četrnaest': 'fourteen', 'stihova': 'lines (of verse)', 'kameni': 'stone (adj.)',
  'spavač': 'sleeper', 'led': 'ice', 'čest': 'frequent / common', 'pjesmi': 'poem / song', 'plače': 'weeps / cries', 'svjetla': 'light', 'tame': 'darkness', 'stiha': 'line (of verse)',
  'važnija': 'more important', 'značenja': 'meaning', 'namjerno': 'deliberately / on purpose', 'arhaizme': 'archaisms', 'melanholičan': 'melancholic', 'suvišnih': 'unnecessary / superfluous',
  'zvuči': 'sounds', 'staromodno': 'old-fashioned', 'održana': 'held', 'potočarima': 'Potočari (memorial near Srebrenica)', 'jedanaestog': 'eleventh (on the eleventh)', 'jula': 'July',
  'sjećamo': '(we) remember (se sjećamo)', 'žrtava': 'victims', 'srebrenice': 'Srebrenica', 'pamti': 'remembers', 'historiju': 'history', 'ponovi': 'repeats', 'druga': 'second / other',
  'stota': 'hundredth', 'škole': 'school', 'sarajevska': 'Sarajevo (adj.)', 'baštine': 'heritage', 'porodični': 'family (adj.)', 'čuvamo': '(we) keep', 'staroj': 'old', 'škrinji': 'chest / trunk',
  'bibliotekari': 'librarians', 'spasili': 'saved', 'rukopise': 'manuscripts', 'zanate': 'crafts', 'njegova': 'his', 'njegovim': 'his', 'knjigama': 'books', 'naši': 'our', 'potomci': 'descendants',
  'suditi': 'to judge', 'nastavila': 'continued (woman)', 'očev': "father's", 'naslijedila': 'inherited (woman)', 'cijeli': 'whole / all', 'voli': 'loves / likes', 'starim': 'old',
  'kaži': 'say! / tell!', 'pjesnički': 'poetic', 'brbljala': 'chattered', 'cijelim': 'whole', 'putem': 'way (cijelim putem = the whole way)', 'mrmljao': 'mumbled', 'sebi': 'to oneself (sebi u bradu = under one\'s breath)',
  'bradu': 'beard / chin', 'pismu': 'letter', 'ministru': 'to the minister', 'budi': 'be!', 'persirati': 'to address formally (with Vi)', 'vulgarna': 'vulgar', 'koristiti': 'to use',
  'pravnički': 'legal (of lawyers)', 'strogo': 'strict / strictly', 'blagi': 'slight / mild', 'strani': 'foreign', 'zvučiš': '(you) sound', 'vremenom': 'time (s vremenom = with time)', 'misle': '(they) think',
});
})();
