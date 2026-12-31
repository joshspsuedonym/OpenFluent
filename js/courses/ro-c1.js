// OpenFluent: Romanian, C1 (units 41–50).
(() => {
const C = window.OL_COURSES.ro;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Leadership', 'Delegate work and record decisions', `
    <h3>Turning action into a noun</h3>
    <p><b>A împărți sarcinile</b> becomes <b>împărțirea sarcinilor</b>. The former object now carries the genitive ending.</p>
    <h3>Before committing</h3>
    <p>With different subjects use <b>înainte ca</b> and the subjunctive, as in <b>înainte ca echipa să voteze</b>.</p>`, [
    L('Delegation', [
      ['coordonare', 'coordination'],
      ['sarcină', 'task'],
      ['deleg', 'I delegate'],
      ['termen', 'deadline', 'term'],
      ['prioritate', 'priority'],
      ['autonomie', 'autonomy'],
    ], [
      ['Coordonarea echipelor îmi revine mie.', 'I am responsible for coordinating the teams.'],
      ['Deleg sarcinile care nu necesită prezența mea.', 'I delegate tasks that do not require my presence.'],
      ['Cine stabilește ordinea priorităților?', 'Who sets the order of priorities?', 'Who sets the priorities?'],
      ['Termenul poate fi prelungit la cerere.', 'The deadline can be extended on request.'],
      ['Aș acorda echipei mai multă autonomie.', 'I would give the team more autonomy.'],
    ]),
    L('Meetings', [
      ['ordine de zi', 'agenda'],
      ['proces-verbal', 'minutes (record)'],
      ['intervenție', 'contribution to a discussion'],
      ['supun', 'I submit for consideration'],
      ['vot', 'vote'],
      ['amân', 'I postpone'],
    ], [
      ['Ce figurează pe ordinea de zi?', 'What is on the agenda?'],
      ['Vă rog să consemnați obiecția în procesul-verbal.', 'Please record the objection in the minutes.'],
      ['Intervenția ei a schimbat cursul discuției.', 'Her intervention changed the course of the discussion.'],
      ['Supun la vot propunerea revizuită.', 'I put the revised proposal to a vote.'],
      ['Amânăm ședința până când primim datele.', 'We are postponing the meeting until we receive the data.'],
    ]),
    L('Decisions', [
      ['hotărâre', 'resolution', 'decision'],
      ['criteriu', 'criterion'],
      ['consens', 'consensus'],
      ['îmi asum', 'I take on'],
      ['consecință', 'consequence'],
      ['răspundere', 'accountability'],
    ], [
      ['Hotărârea a fost luată prin consens.', 'The decision was made by consensus.'],
      ['Stabilim criteriile înainte ca echipa să voteze.', 'We set the criteria before the team votes.'],
      ['Îmi asum răspunderea pentru întârziere.', 'I take responsibility for the delay.'],
      ['Consecințele se vor vedea abia peste un an.', 'The consequences will only become apparent in a year.'],
      ['Cine va fi tras la răspundere?', 'Who will be held accountable?'],
    ]),
  ], { title: 'Un vot lipsă', lines: [
    ['Dan', 'Putem trece în procesul-verbal că am decis în unanimitate?', 'Can we record in the minutes that we decided unanimously?'],
    ['Irina', 'Nu încă. Lipsește votul echipei de noapte.', "Not yet. The night team's vote is missing."],
    ['Dan', 'Dar nu s-a opus nimeni.', 'But nobody objected.'],
    ['Irina', 'Ședința a început după ce au plecat.', 'The meeting started after they left.'],
    ['Dan', 'Le-am trimis ordinea de zi.', 'I sent them the agenda.'],
    ['Irina', 'Între timp ai schimbat propunerea.', 'You have changed the proposal since then.'],
    ['Dan', 'Atunci amânăm votul până mâine.', 'Then we will postpone the vote until tomorrow.'],
    ['Irina', 'Și le trimit chiar acum noua versiune.', 'And I will send them the new version right now.'],
  ], q: [
    ['Why is silence inconclusive?', ['One team was absent', 'Nobody understood the vote', 'The minutes were lost']],
    ['What must the team see?', ['The revised proposal', "Last year's budget", 'A shift rota']],
  ] }),

  U('Persuasion', 'Win support without overstating a case', `
    <h3>Drawing attention</h3>
    <p><b>Ceea ce</b> introduces a whole idea. <b>Ceea ce contează este timpul</b> puts the focus on time.</p>
    <h3>A concession</h3>
    <p>Pair <b>e drept că</b> with <b>însă</b>. The first clause grants a point before the second limits its force.</p>`, [
    L('A case', [
      ['premisă', 'premise'],
      ['temei', 'grounds', 'basis'],
      ['invoc', 'I invoke', 'I cite'],
      ['beneficiu', 'benefit'],
      ['conving', 'I convince'],
      ['miză', 'stakes', 'stake'],
    ], [
      ['Pornim de la o premisă discutabilă.', 'We start from a questionable premise.'],
      ['În ce temei invocați această excepție?', 'On what grounds do you invoke this exception?'],
      ['Beneficiile nu se limitează la reducerea costurilor.', 'The benefits are not limited to cost reduction.'],
      ['Ce te-ar convinge să îți schimbi poziția?', 'What would persuade you to change your position?'],
      ['Miza e mai mare decât pare.', 'The stakes are higher than they seem.'],
    ]),
    L('Rhetoric', [
      ['retorică', 'rhetoric'],
      ['analogie', 'analogy'],
      ['contrast', 'contrast'],
      ['accent', 'emphasis', 'accent'],
      ['evidențiez', 'I highlight'],
      ['întrebare', 'question'],
    ], [
      ['Întrebarea retorică nu cere un răspuns.', 'The rhetorical question does not require an answer.'],
      ['Analogia funcționează doar până la un punct.', 'The analogy only works up to a point.'],
      ['Contrastul scoate în evidență diferența de ton.', 'The contrast highlights the difference in tone.'],
      ['Aș pune accentul pe ceea ce avem în comun.', 'I would emphasise what we have in common.'],
      ['Ceea ce vreau să evidențiez este riscul.', 'What I want to highlight is the risk.'],
    ]),
    L('Concessions', [
      ['concesie', 'concession'],
      ['recunosc', 'I acknowledge', 'I recognise'],
      ['însă', 'however'],
      ['chiar dacă', 'even if'],
      ['rezervă', 'reservation (doubt)'],
      ['în parte', 'partly'],
    ], [
      ['Recunosc că obiecția e în parte justificată.', 'I acknowledge that the objection is partly justified.'],
      ['E drept că avem timp, însă ne lipsesc banii.', 'It is true that we have time but we lack money.'],
      ['Chiar dacă accept premisa, concluzia nu decurge din ea.', 'Even if I accept the premise the conclusion does not follow from it.'],
      ['Am rezerve față de ultima propunere.', 'I have reservations about the last proposal.'],
      ['Concesia făcută nu schimbă fondul problemei.', 'The concession made does not change the substance of the issue.'],
    ]),
  ], { title: 'Cinci minute', lines: [
    ['Ana', 'Am cinci minute să conving consiliul.', 'I have five minutes to persuade the council.'],
    ['Mihai', 'Cu ce ai de gând să începi?', 'What do you plan to start with?'],
    ['Ana', 'Cu un tabel despre timpul pierdut în trafic.', 'With a table about time lost in traffic.'],
    ['Mihai', 'Cât durează să explici tabelul?', 'How long does it take to explain the table?'],
    ['Ana', 'Cam șase minute, dacă mă grăbesc.', 'About six minutes if I hurry.'],
    ['Mihai', 'Începe cu drumul tău de azi până aici.', 'Start with your journey here today.'],
    ['Ana', 'Am stat o oră în autobuz pentru doi kilometri.', 'I spent an hour on the bus for two kilometres.'],
    ['Mihai', 'Uite, ai și început.', 'There, you have already started.'],
  ], q: [
    ['Why is the table a problem?', ['It takes too long to explain', 'It lacks numbers', 'It is out of date']],
    ['What does Mihai suggest?', ['A personal example', 'An extra meeting', 'A different table']],
  ] }),

  U('Law and the state', 'Navigate administrative language', `
    <h3>Dative after conform</h3>
    <p>Use <b>conform regulamentului</b> for “under the regulations”. With a plural noun, say <b>conform normelor</b>.</p>
    <h3>Official instructions</h3>
    <p>Formal notices often use a reflexive passive. Compare <b>se depune cererea</b> with <b>se depun actele</b>. The verb agrees with the item submitted.</p>`, [
    L('Paperwork', [
      ['dosar', 'file', 'dossier'],
      ['formular', 'form'],
      ['act', 'document'],
      ['ghișeu', 'counter (service)'],
      ['adeverință', 'certificate'],
      ['eliberare', 'issuance', 'release'],
    ], [
      ['Dosarul se depune la ghișeul din dreapta.', 'The file is submitted at the counter on the right.'],
      ['Formularul se completează cu litere mari.', 'The form is filled in using capital letters.'],
      ['Ce acte sunt necesare pentru eliberarea adeverinței?', 'What documents are needed to issue the certificate?'],
      ['Cererea a rămas fără răspuns.', 'The request went unanswered.'],
      ['Lipsește semnătura de pe ultima pagină.', 'The signature on the last page is missing.'],
    ]),
    L('Regulations', [
      ['regulament', 'regulations'],
      ['prevedere', 'provision'],
      ['normă', 'standard', 'rule'],
      ['obligație', 'obligation'],
      ['excepție', 'exception'],
      ['conform', 'in accordance with'],
    ], [
      ['Conform regulamentului, accesul se face pe bază de permis.', 'Under the regulations access requires a permit.'],
      ['Prevederea se aplică fără excepție.', 'The provision applies without exception.'],
      ['Normele au intrat în vigoare ieri.', 'The rules came into force yesterday.'],
      ['Obligația de a anunța schimbarea revine solicitantului.', 'The applicant is responsible for reporting the change.'],
      ['Cine poate aproba o excepție de la regulă?', 'Who can approve an exception to the rule?'],
    ]),
    L('Official notices', [
      ['autoritate', 'authority'],
      ['solicitant', 'applicant'],
      ['termen-limită', 'cutoff date'],
      ['în temeiul', 'by virtue of'],
      ['respingere', 'rejection'],
      ['notificare', 'notification'],
    ], [
      ['Autoritatea competentă va analiza dosarul.', 'The competent authority will review the file.'],
      ['Solicitantul va fi informat în scris.', 'The applicant will be notified in writing.'],
      ['Termenul-limită a fost prelungit cu o zi.', 'The deadline was extended by one day.'],
      ['În temeiul cărei legi a fost respinsă cererea?', 'Under which law was the request rejected?'],
      ['Notificarea precizează motivele respingerii.', 'The notice specifies the reasons for rejection.'],
    ]),
  ], { title: 'În două exemplare', lines: [
    ['Radu', 'Am adus formularul în două exemplare.', 'I brought the form in duplicate.'],
    ['Mara', 'De luna trecută îl primim doar online.', 'Since last month we have only accepted it online.'],
    ['Radu', 'Dar pe site scrie să vin la ghișeu.', 'But the website says to come to the counter.'],
    ['Mara', 'Ia să vedem ce pagină ați deschis.', "Let's see which page you opened."],
    ['Radu', 'Pagina indicată în notificarea de ieri.', "The page listed in yesterday's notice."],
    ['Mara', 'Aveți dreptate, trimite la regulamentul vechi.', 'You are right, it links to the old regulations.'],
    ['Radu', 'Pot depune aici o sesizare?', 'Can I file a report here?'],
    ['Mara', 'Da, pentru asta avem un formular pe hârtie.', 'Yes, for that we have a paper form.'],
  ], q: [
    ['Why did Radu come in person?', ['An outdated link', 'No internet at home', 'A missing signature']],
    ['What is ironic?', ['The report still uses paper', 'The site is offline', 'The counter has closed']],
  ] }),

  U('The mind', 'Describe reactions and examine assumptions', `
    <h3>An impression</h3>
    <p><b>Mi se pare că</b> introduces an impression. With an adjective use <b>mi se par</b> when several things seem a certain way.</p>
    <h3>Unreal comparisons</h3>
    <p>Use <b>ca și cum</b> with the conditional. <b>Ca și cum ar ști</b> means “as if they knew”. Add <b>fi știut</b> after <b>ar</b> to look further back.</p>`, [
    L('Emotions', [
      ['neliniște', 'unease'],
      ['ușurare', 'relief'],
      ['dezamăgire', 'disappointment'],
      ['entuziasm', 'enthusiasm'],
      ['copleșit', 'overwhelmed'],
      ['stare', 'state', 'condition'],
    ], [
      ['Tăcerea lui mi-a stârnit o vagă neliniște.', 'His silence caused me a vague sense of unease.'],
      ['Am răsuflat cu ușurare când am auzit vestea.', 'I breathed a sigh of relief when I heard the news.'],
      ['Își ascundea cu greu dezamăgirea.', 'She could barely hide her disappointment.', 'He could hardly hide his disappointment.'],
      ['Entuziasmul de la început s-a risipit.', 'The initial enthusiasm faded.'],
      ['Mă simțeam copleșit de întrebări.', 'I felt overwhelmed by questions.', '~Mă simțeam copleșită de întrebări.'],
    ]),
    L('Thought', [
      ['gând', 'thought'],
      ['amintire', 'memory (recollection)'],
      ['atenție', 'attention'],
      ['percepție', 'perception'],
      ['presupun', 'I assume'],
      ['judecată', 'judgement'],
    ], [
      ['Mi-a trecut prin minte un gând ciudat.', 'A strange thought crossed my mind.'],
      ['Mirosul a trezit o amintire din copilărie.', 'The smell brought back a childhood memory.'],
      ['Mi se pare că îți pierzi atenția.', 'It seems to me that you are losing focus.'],
      ['Presupun că percepția mea e influențată de trecut.', 'I assume my perception is influenced by the past.'],
      ['Teama ne poate afecta judecata.', 'Fear can affect our judgement.'],
    ]),
    L('Behaviour', [
      ['comportament', 'behaviour'],
      ['reacție', 'reaction'],
      ['impuls', 'impulse'],
      ['tendință', 'tendency', 'trend'],
      ['mă abțin', 'I refrain'],
      ['obișnuință', 'habitual practice', 'habit'],
    ], [
      ['Comportamentul lui a dat naștere unor întrebări.', 'His behaviour raised some questions.'],
      ['A reacționat ca și cum ar fi știut deja.', 'She reacted as if she had already known.', 'He reacted as if he already knew.'],
      ['Primul impuls a fost să plec.', 'My first impulse was to leave.'],
      ['Am tendința să răspund din obișnuință.', 'I tend to answer out of habit.'],
      ['Cu greu mă abțin să nu râd.', 'I can hardly keep from laughing.'],
    ]),
  ], { title: 'Pauza', lines: [
    ['Ana', 'De ce ai tăcut când ți-am prezentat ideea?', 'Why were you silent when I presented my idea?'],
    ['Dan', 'Încercam să-mi imaginez cum ar funcționa.', 'I was trying to imagine how it would work.'],
    ['Ana', 'Eu am luat tăcerea drept dezamăgire.', 'I took your silence for disappointment.'],
    ['Dan', 'Iar eu am crezut că aștepți o soluție.', 'And I thought you were waiting for a solution.'],
    ['Ana', 'Voiam doar să știu dacă merită încercat.', 'I just wanted to know if it was worth trying.'],
    ['Dan', 'Mi se pare atât de bună ideea încât am și făcut un desen.', 'I think the idea is so good that I have already made a drawing.'],
    ['Ana', 'Și eu care eram gata să renunț!', 'And to think I was about to give up!'],
    ['Dan', 'Data viitoare gândesc cu voce tare.', 'Next time I will think aloud.'],
  ], q: [
    ['What did Ana infer?', ['Dan was disappointed', 'Dan needed paper', 'Dan already knew the idea']],
    ["What shows Dan's interest?", ['A drawing', 'A speech', 'A formal vote']],
  ] }),

  U('The wider world', 'Discuss international links and development', `
    <h3>Reciprocal relations</h3>
    <p><b>Între</b> can link two countries or introduce a group. Use <b>dintre</b> in <b>relațiile dintre state</b> to attach the phrase directly to a noun.</p>
    <h3>Two trends</h3>
    <p>Pair <b>cu cât</b> with <b>cu atât</b> to link changes. Put a comparative in each clause.</p>`, [
    L('Global ties', [
      ['globalizare', 'globalisation'],
      ['comerț', 'trade'],
      ['schimburi', 'exchanges'],
      ['dependență', 'dependence'],
      ['lanț', 'chain'],
      ['aprovizionare', 'supply (provisioning)'],
    ], [
      ['Globalizarea a schimbat direcția schimburilor comerciale.', 'Globalisation has changed the direction of trade flows.'],
      ['Comerțul dintre cele două țări s-a intensificat.', 'Trade between the two countries has intensified.'],
      ['Lanțul de aprovizionare a fost întrerupt.', 'The supply chain was disrupted.'],
      ['Cum reducem dependența de importuri?', 'How do we reduce dependence on imports?'],
      ['Cu cât drumul e mai lung, cu atât costul e mai mare.', 'The longer the journey the higher the cost.'],
    ]),
    L('Diplomacy', [
      ['stat', 'state (country)'],
      ['tratat', 'treaty'],
      ['alianță', 'alliance'],
      ['relații', 'relations'],
      ['diplomat', 'diplomat'],
      ['cooperare', 'cooperation'],
    ], [
      ['Relațiile dintre state s-au îmbunătățit treptat.', 'Relations between states have gradually improved.'],
      ['Tratatul prevede o cooperare mai strânsă.', 'The treaty provides for closer cooperation.'],
      ['Alianța a trecut printr-o perioadă dificilă.', 'The alliance went through a difficult period.'],
      ['Diplomații au reluat discuțiile la cererea ambelor părți.', 'The diplomats resumed talks at the request of both sides.'],
      ['Statele semnatare au publicat un comunicat comun.', 'The signatory states issued a joint statement.'],
    ]),
    L('Development', [
      ['dezvoltare', 'development'],
      ['infrastructură', 'infrastructure'],
      ['finanțare', 'funding'],
      ['durabil', 'sustainable', 'lasting'],
      ['regional', 'regional'],
      ['decalaj', 'gap', 'disparity'],
    ], [
      ['Dezvoltarea regiunii depinde de infrastructură.', 'The development of the region depends on infrastructure.'],
      ['Proiectul a rămas fără finanțare.', 'The project ran out of funding.'],
      ['O soluție durabilă presupune cooperare regională.', 'A lasting solution requires regional cooperation.'],
      ['Decalajul dintre oraș și sat s-a redus.', 'The gap between urban and rural areas has narrowed.'],
      ['Cu cât investim mai devreme, cu atât câștigăm mai mult.', 'The earlier we invest the more we gain.'],
    ]),
  ], { title: 'Podul', lines: [
    ['Ion', 'În sfârșit s-a deschis podul dintre cele două țări.', 'The bridge between the two countries has finally opened.'],
    ['Mara', 'Și cât durează acum drumul până la piață?', 'And how long is the journey to the market now?'],
    ['Ion', 'Cu mașina, un sfert de oră.', 'By car, a quarter of an hour.'],
    ['Mara', 'Dar autobuzul cât face?', 'But how long does the bus take?'],
    ['Ion', 'Tot două ore. Trece pe podul vechi.', 'Still two hours. It crosses the old bridge.'],
    ['Mara', 'De ce nu i-au schimbat traseul?', "Why didn't they change its route?"],
    ['Ion', 'Acordul dintre regiuni menționează un singur pod.', 'The agreement between the regions mentions just one bridge.'],
    ['Mara', 'Se pare că hârtiile circulă mai încet decât mașinile.', 'It seems paperwork moves more slowly than cars.'],
  ], q: [
    ['Who benefits immediately?', ['Drivers', 'Bus passengers', 'Only diplomats']],
    ['What delays a route change?', ['An existing agreement', 'A broken bridge', 'A shortage of fuel']],
  ] }),

  U('Technology and ethics', 'Question automated decisions and data use', `
    <h3>A clause as subject</h3>
    <p><b>Faptul că</b> turns a statement into a noun phrase. In <b>faptul că știm nu ajunge</b>, the whole phrase is the subject of “is not enough”.</p>
    <h3>Who owns what?</h3>
    <p>In <b>datele ale căror surse</b>, <b>ale</b> agrees with the sources and <b>căror</b> refers back to the data.</p>`, [
    L('Automation', [
      ['inteligență', 'intelligence'],
      ['artificial', 'artificial'],
      ['algoritm', 'algorithm'],
      ['model', 'model', 'pattern'],
      ['automat', 'automatic'],
      ['eroare', 'error'],
    ], [
      ['Inteligența artificială poate reproduce erori umane.', 'Artificial intelligence can reproduce human errors.'],
      ['Algoritmul clasifică cererile în funcție de urgență.', 'The algorithm ranks requests by urgency.'],
      ['Modelul a fost testat pe date incomplete.', 'The model was tested on incomplete data.'],
      ['Cine verifică deciziile automate?', 'Who checks automated decisions?'],
      ['Faptul că sistemul învață nu exclude eroarea.', 'The fact that the system learns does not rule out error.'],
    ]),
    L('Privacy', [
      ['confidențialitate', 'confidentiality'],
      ['viață privată', 'privacy'],
      ['consimțământ', 'consent'],
      ['utilizator', 'user'],
      ['stocare', 'storage'],
      ['ștergere', 'deletion'],
    ], [
      ['Utilizatorii pot cere ștergerea datelor personale.', 'Users can request the deletion of personal data.'],
      ['Consimțământul poate fi retras oricând.', 'Consent can be withdrawn at any time.'],
      ['Politica de confidențialitate precizează durata stocării.', 'The privacy policy specifies the storage period.'],
      ['Respectarea vieții private este esențială.', 'Respect for privacy is essential.'],
      ['Excludem datele ale căror surse sunt necunoscute.', 'We exclude data whose sources are unknown.'],
    ]),
    L('Responsibility', [
      ['etică', 'ethics'],
      ['transparență', 'transparency'],
      ['părtinire', 'bias'],
      ['impact', 'impact'],
      ['supraveghere', 'oversight', 'surveillance'],
      ['atribuire', 'attribution', 'allocation'],
    ], [
      ['Problema de etică rămâne deschisă.', 'The ethical question remains open.'],
      ['Lipsa de transparență alimentează suspiciunile.', 'A lack of transparency fuels suspicion.'],
      ['Cum putem depista semnele de părtinire?', 'How can we detect signs of bias?'],
      ['Impactul deciziei justifică supravegherea umană.', 'The impact of the decision justifies human oversight.'],
      ['Atribuirea răspunderii devine tot mai dificilă.', 'Assigning responsibility is becoming increasingly difficult.'],
    ]),
  ], { title: 'Pe ultimul loc', lines: [
    ['Ana', 'Cererea mea a ajuns iar pe ultimul loc.', 'My request has come last again.'],
    ['Ion', 'Sistemul acordă prioritate celor vechi.', 'The system gives priority to older requests.'],
    ['Ana', 'A mea e de anul trecut.', 'Mine is from last year.'],
    ['Ion', 'Ai modificat-o recent?', 'Did you edit it recently?'],
    ['Ana', 'Ieri am corectat o literă din nume.', 'Yesterday I corrected a letter in my name.'],
    ['Ion', 'Atunci sistemul o consideră o cerere nouă.', 'Then the system considers it a new request.'],
    ['Ana', 'Prin urmare, aș fi fost avantajată dacă lăsam greșeala?', 'So I would have been better off leaving the mistake?'],
    ['Ion', 'Da, iar asta e o greșeală de-a noastră.', 'Yes, and that is a mistake on our part.'],
  ], q: [
    ['What reset the date?', ['A spelling correction', 'A new address', 'A late payment']],
    ['What does Ion acknowledge?', ['A flaw in the system', 'A missed appointment', 'A deliberate delay']],
  ] }),

  U('Language and literature', 'Read closely and discuss literary voice', `
    <h3>The sound of narration</h3>
    <p>The simple past often moves a written story forward. Compare literary <b>intră și văzu</b> with conversational <b>a intrat și a văzut</b>.</p>
    <h3>Quoted or reported?</h3>
    <p><b>Se întrebă dacă</b> reports a question. A sudden <b>Oare?</b> can bring the reader closer to a character's thoughts.</p>`, [
    L('Voice', [
      ['narator', 'narrator'],
      ['voce', 'voice'],
      ['ton', 'tone'],
      ['fragment', 'passage', 'fragment'],
      ['perspectivă', 'perspective'],
      ['descriere', 'description'],
    ], [
      ['Naratorul își schimbă tonul la jumătatea frazei.', 'The narrator changes tone halfway through the sentence.'],
      ['A cui voce se aude în acest fragment?', 'Whose voice can be heard in this passage?'],
      ['Descrierea e făcută din perspectiva copilului.', "The description is given from the child's perspective."],
      ['Intră în cameră și văzu scrisoarea.', 'He entered the room and saw the letter.', 'She entered the room and saw the letter.'],
      ['Cititorul știe mai mult decât naratorul.', 'The reader knows more than the narrator.'],
    ]),
    L('Expressions', [
      ['expresie', 'expression'],
      ['figurat', 'figurative'],
      ['literal', 'literal'],
      ['aluzie', 'allusion'],
      ['regionalism', 'regional expression'],
      ['traduc', 'I translate'],
    ], [
      ['Expresia are aici un sens figurat.', 'The expression has a figurative meaning here.'],
      ['Dacă traduc literal, pierd aluzia.', 'If I translate literally I lose the allusion.'],
      ['Regionalismele dau viață dialogului.', 'Regional expressions bring the dialogue to life.'],
      ['La ce face aluzie ultimul vers?', 'What does the last line allude to?'],
      ['Sensul literal nu explică reacția personajului.', "The literal meaning does not explain the character's reaction."],
    ]),
    L('Classics', [
      ['operă', 'work of art', 'opera'],
      ['ediție', 'edition'],
      ['manuscris', 'manuscript'],
      ['capitol', 'chapter'],
      ['recitesc', 'I reread'],
      ['clasic', 'classic', 'classical'],
    ], [
      ['Recitesc primul capitol într-o ediție veche.', 'I am rereading the first chapter in an old edition.'],
      ['Manuscrisul păstrează două variante ale finalului.', 'The manuscript preserves two versions of the ending.'],
      ['Cum ajunge o operă să fie considerată clasică?', 'How does a work come to be considered a classic?'],
      ['Din ediția nouă lipsește un paragraf.', 'A paragraph is missing from the new edition.'],
      ['Aș reciti romanul doar pentru dialoguri.', 'I would reread the novel just for the dialogue.'],
    ]),
  ], { title: 'O virgulă', lines: [
    ['Mara', 'În ediția mea, după „nu” apare o virgulă.', 'In my edition there is a comma after the word no.'],
    ['Dan', 'La mine scrie „Nu pleca!”', 'Mine says not to leave!'],
    ['Mara', 'La mine scrie „Nu, pleca!”', 'In mine it says no, he was leaving!'],
    ['Dan', 'Atunci s-a schimbat și timpul verbului.', 'Then the tense of the verb has changed too.'],
    ['Mara', 'Tocmai de aceea am căutat manuscrisul.', 'That is precisely why I looked for the manuscript.'],
    ['Dan', 'Și ce ai găsit?', 'And what did you find?'],
    ['Mara', 'O pată de cerneală chiar după „nu”.', 'An ink stain right after the word no.'],
    ['Dan', 'Iată de unde avem două interpretări.', 'So that is why we have two interpretations.'],
  ], q: [
    ['Which detail changes the reading?', ['A comma', 'A missing chapter', 'A name']],
    ['Why is the manuscript inconclusive?', ['An ink stain', 'A torn page', 'A modern translation']],
  ] }),

  U('Medicine and bioethics', 'Discuss consent and difficult choices in care', `
    <h3>Who decides?</h3>
    <p>Use <b>îi revine</b> with a dative to assign responsibility. In <b>decizia îi revine pacientei</b>, the patient is the decision maker.</p>
    <h3>Making room for uncertainty</h3>
    <p><b>În măsura în care</b> sets a limit. In a discussion it can mean “insofar as” or “to the extent that”.</p>`, [
    L('Care', [
      ['tratament', 'treatment'],
      ['diagnostic', 'diagnosis'],
      ['intervenție medicală', 'medical procedure'],
      ['recuperare', 'recovery'],
      ['evoluție', 'progression'],
      ['alternativă', 'alternative'],
    ], [
      ['Medicul a explicat ce presupune intervenția.', 'The doctor explained what the procedure involves.'],
      ['Pacienta a cerut o a doua opinie privind diagnosticul.', 'The patient requested a second opinion on the diagnosis.'],
      ['Evoluția diferă de la un pacient la altul.', 'Progress varies from patient to patient.'],
      ['Au discutat despre durata recuperării.', 'They discussed the length of recovery.'],
      ['Ce alternative la tratament au fost prezentate?', 'What alternatives to treatment were presented?'],
    ]),
    L('Provision', [
      ['îngrijire', 'care (nursing)'],
      ['personal', 'staff', 'personal'],
      ['secție', 'ward', 'department'],
      ['disponibil', 'available (resource)'],
      ['distribuire', 'distribution'],
      ['echitabil', 'fair', 'equitable'],
    ], [
      ['Secția duce lipsă de personal.', 'The ward is short of staff.'],
      ['Resursele disponibile nu acoperă toate nevoile.', 'The available resources do not cover all needs.'],
      ['Cum asigurăm o distribuire echitabilă a fondurilor?', 'How do we ensure a fair distribution of funds?'],
      ['Îngrijirea la domiciliu presupune o bună coordonare.', 'Home care requires good coordination.'],
      ['Personalul a fost consultat înainte de reorganizare.', 'The staff were consulted before the reorganisation.'],
    ]),
    L('Values in care', [
      ['demnitate', 'dignity'],
      ['voință', 'will (wish)'],
      ['dilemă', 'dilemma'],
      ['refuz', 'refusal'],
      ['informat', 'informed'],
      ['revine', 'falls to', 'returns'],
    ], [
      ['Decizia finală îi revine pacientei.', 'The final decision rests with the patient.'],
      ['Refuzul ei a ridicat o dilemă etică.', 'Her refusal raised an ethical dilemma.'],
      ['Ce înseamnă consimțământ informat?', 'What does informed consent mean?'],
      ['Respectăm voința exprimată de pacient.', 'We respect the wishes expressed by the patient.'],
      ['În ce măsură este protejată demnitatea persoanei?', "To what extent is the person's dignity protected?"],
    ]),
  ], { title: 'Cuvinte simple', lines: [
    ['Irina', 'Pacienta a semnat formularul?', 'Has the patient signed the form?'],
    ['Dan', 'A cerut mai întâi o explicație.', 'She asked for an explanation first.'],
    ['Irina', 'Dar i-am citit tot textul.', 'But I read her the entire text.'],
    ['Dan', 'Da, iar ea m-a întrebat ce înseamnă „evoluție favorabilă”.', 'Yes, and she asked me what a favourable outcome means.'],
    ['Irina', 'Ce anume voia să știe?', 'What exactly did she want to know?'],
    ['Dan', 'Dacă va putea urca scările până acasă.', 'Whether she will be able to climb the stairs to her flat.'],
    ['Irina', 'Acum înțeleg ce lipsește din explicația mea.', 'Now I understand what my explanation is missing.'],
    ['Dan', 'Hai să pornim de la întrebarea ei.', "Let's start with her question."],
  ], q: [
    ['What matters to the patient?', ['Climbing her stairs', 'The length of the form', 'The visiting hours']],
    ['Why did reading the text fail?', ['It left a practical question open', 'It was read too quietly', 'A page was missing']],
  ] }),

  U('Cities and architecture', 'Evaluate urban plans and public space', `
    <h3>A place where</h3>
    <p>Use <b>în care</b> for “in which” and <b>prin care</b> for “through which”. The preposition shows how a place is used.</p>
    <h3>Plans on paper</h3>
    <p><b>Urmează să</b> points to a planned next step. <b>Urmează să fie construit</b> means “is due to be built”.</p>`, [
    L('Planning', [
      ['urbanism', 'urban planning'],
      ['spațiu', 'space'],
      ['zonă', 'area', 'zone'],
      ['traseu', 'route'],
      ['extindere', 'expansion'],
      ['amenajare', 'layout', 'landscaping'],
    ], [
      ['Planul de urbanism prevede extinderea parcului.', 'The urban plan provides for the expansion of the park.'],
      ['Zona prin care trece traseul e protejată.', 'The area through which the route passes is protected.'],
      ['Amenajarea spațiului public va dura un an.', 'The redevelopment of the public space will take a year.'],
      ['Unde urmează să fie construit podul?', 'Where is the bridge due to be built?'],
      ['Locuitorii au propus un traseu mai scurt.', 'Residents proposed a shorter route.'],
    ]),
    L('Buildings', [
      ['arhitect', 'architect'],
      ['fațadă', 'facade'],
      ['clădire', 'building'],
      ['structură', 'structure'],
      ['renovare', 'renovation'],
      ['material', 'material'],
    ], [
      ['Arhitecta a păstrat fațada originală.', 'The architect kept the original facade.'],
      ['Clădirea în care lucram e în renovare.', 'The building where I worked is being renovated.'],
      ['Structura permite folosirea unor materiale ușoare.', 'The structure allows the use of lightweight materials.'],
      ['Lucrările de renovare au scos la iveală o scară veche.', 'Renovation work revealed an old staircase.'],
      ['Materialele provin din clădirile demolate.', 'The materials come from demolished buildings.'],
    ]),
    L('City life', [
      ['locuitor', 'resident'],
      ['trafic', 'traffic'],
      ['mobilitate', 'mobility'],
      ['pistă', 'lane', 'track'],
      ['periferie', 'outskirts'],
      ['aglomerație', 'congestion', 'crowds'],
    ], [
      ['La periferie, locuitorii depind de autobuz.', 'On the outskirts residents depend on the bus.'],
      ['Pista de biciclete se termină brusc.', 'The cycle lane ends abruptly.'],
      ['Traficul s-a mutat pe străzile laterale.', 'Traffic has shifted to the side streets.'],
      ['Planul de mobilitate vizează reducerea aglomerației.', 'The mobility plan aims to reduce congestion.'],
      ['Orașul în care am crescut e de nerecunoscut.', 'The city I grew up in is unrecognisable.'],
    ]),
  ], { title: 'O bancă la soare', lines: [
    ['Mara', 'În desen, piața pare plină de oameni.', 'In the drawing the square looks full of people.'],
    ['Ion', 'În realitate, lumea doar o traversează.', 'In reality people just walk across it.'],
    ['Mara', 'Am pus bănci pe toate laturile.', 'We put benches on every side.'],
    ['Ion', 'Ai încercat să stai pe una la prânz?', 'Have you tried sitting on one at noon?'],
    ['Mara', 'Nu, vin aici doar dimineața.', 'No, I only come here in the morning.'],
    ['Ion', 'La prânz nu găsești niciun petic de umbră.', 'At noon you cannot find a single patch of shade.'],
    ['Mara', 'Așadar, mai avem de desenat niște copaci.', 'So we still have some trees to draw.'],
    ['Ion', 'Și de plantat, sper.', 'And to plant, I hope.'],
  ], q: [
    ['What do people really do?', ['Cross the square', 'Sit all day', 'Draw the benches']],
    ['What was overlooked?', ['Midday shade', 'The price of benches', 'Traffic at night']],
  ] }),

  U('Values and ideas', 'Weigh principles against everyday choices', `
    <h3>What matters</h3>
    <p>In <b>ceea ce contează</b>, <b>ceea ce</b> is the subject. In <b>ceea ce alegem</b> it is the object of our choice.</p>
    <h3>Whether or not</h3>
    <p>Pair <b>indiferent dacă</b> with <b>sau nu</b> to say that a condition has no bearing on a principle.</p>`, [
    L('Principles', [
      ['valoare', 'value'],
      ['principiu', 'principle'],
      ['scop', 'purpose', 'goal'],
      ['mijloc', 'means', 'middle'],
      ['adevăr', 'truth'],
      ['căutare', 'search'],
    ], [
      ['Ce valori ne ghidează alegerile?', 'What values guide our choices?'],
      ['În principiu, suntem de acord.', 'In principle we agree.'],
      ['Poate scopul să justifice mijloacele?', 'Can the end justify the means?'],
      ['Căutarea adevărului presupune răbdare.', 'The search for truth requires patience.'],
      ['Adevărul rămâne același indiferent dacă ne place sau nu.', 'The truth remains the same whether we like it or not.'],
    ]),
    L('Right and wrong', [
      ['conștiință', 'conscience', 'consciousness'],
      ['dreptate', 'justice', 'fairness'],
      ['nedrept', 'unfair', 'unjust'],
      ['moral', 'moral'],
      ['alegere', 'choice'],
      ['vinovăție', 'guilt'],
    ], [
      ['Nu pot acționa împotriva propriei conștiințe.', 'I cannot act against my own conscience.'],
      ['E nedrept să judecăm fără să ascultăm.', 'It is unfair to judge without listening.'],
      ['Dorința de dreptate nu explică totul.', 'The desire for justice does not explain everything.'],
      ['Alegerea a avut un cost moral.', 'The choice came at a moral cost.'],
      ['Sentimentul de vinovăție nu dovedește nimic.', 'A feeling of guilt proves nothing.'],
    ]),
    L('What matters', [
      ['contează', 'matters', 'counts'],
      ['rost', 'point', 'purpose'],
      ['fericire', 'happiness'],
      ['recunoștință', 'gratitude'],
      ['curaj', 'courage'],
      ['împlinire', 'fulfilment'],
    ], [
      ['Ceea ce contează e cum ne purtăm.', 'What matters is how we behave.'],
      ['Ce rost are să mai așteptăm?', 'What is the point of waiting any longer?'],
      ['Pentru mine, fericirea ține de lucruri mărunte.', 'For me happiness is about little things.'],
      ['Îi port o recunoștință profundă.', 'I am deeply grateful to her.', 'I am deeply grateful to him.'],
      ['Mi-a trebuit curaj să recunosc ce îmi aduce împlinire.', 'It took courage to admit what brings me fulfilment.'],
    ]),
  ], { title: 'Premiul', lines: [
    ['Ana', 'De ce ai refuzat premiul pentru voluntariat?', 'Why did you turn down the volunteering award?'],
    ['Dan', 'Pe diplomă era trecut doar numele meu.', 'Only my name was on the certificate.'],
    ['Ana', 'Tu ai coordonat proiectul.', 'You coordinated the project.'],
    ['Dan', 'Da, dar cine a venit în fiecare seară după serviciu?', 'Yes, but who came every evening after work?'],
    ['Ana', 'Toată echipa, firește.', 'The whole team, of course.'],
    ['Dan', 'Atunci de ce să urc singur pe scenă?', 'Then why should I go on stage alone?'],
    ['Ana', 'Dacă schimbăm diploma, vii?', 'If we change the certificate, will you come?'],
    ['Dan', 'Venim cu toții.', 'We will all come.'],
  ], q: [
    ['What did Dan object to?', ['Individual credit', 'The prize money', 'Evening work']],
    ['What does the final reply imply?', ['He wants shared recognition', 'He dislikes the team', 'He will stay home']],
  ] }),
);

Object.assign(C.gloss, {
  'asum': 'take on (with îmi)',
  'coordonarea': 'the coordination', 'echipelor': 'of the teams', 'sarcinile': 'the tasks', 'necesită': 'require',
  'prezența': 'the presence', 'stabilește': 'sets', 'ordinea': 'the order', 'priorităților': 'of priorities',
  'termenul': 'the deadline', 'prelungit': 'extended', 'acorda': 'grant', 'figurează': 'appears',
  'consemnați': 'record', 'obiecția': 'the objection', 'procesul-verbal': 'the minutes', 'intervenția': 'the intervention',
  'discuției': 'of the discussion', 'propunerea': 'the proposal', 'revizuită': 'revised', 'amânăm': 'we postpone',
  'primim': 'we receive', 'hotărârea': 'the decision', 'luată': 'taken', 'stabilim': 'we set',
  'criteriile': 'the criteria', 'voteze': 'vote', 'răspunderea': 'the responsibility', 'consecințele': 'the consequences',
  'vor': 'will/want', 'vedea': 'see', 'abia': 'only/just', 'va': 'will',
  'tras': 'drawn', 'pornim': 'we start', 'discutabilă': 'debatable', 'invocați': 'you invoke',
  'beneficiile': 'the benefits', 'limitează': 'limits', 'reducerea': 'the reduction', 'te-ar': 'you would (object)',
  'convinge': 'convince', 'schimbi': 'you change', 'miza': 'the stakes', 'întrebarea': 'the question',
  'analogia': 'the analogy', 'funcționează': 'works', 'contrastul': 'the contrast', 'scoate': 'brings out',
  'evidență': 'prominence', 'accentul': 'the emphasis', 'ceea': 'that which', 'justificată': 'justified',
  'lipsesc': 'are missing', 'chiar': 'even/actually', 'premisa': 'the premise', 'concluzia': 'the conclusion',
  'decurge': 'follows', 'rezerve': 'reservations', 'propunere': 'proposal', 'concesia': 'the concession',
  'făcută': 'made', 'schimbă': 'changes', 'fondul': 'the substance', 'problemei': 'of the problem',
  'dosarul': 'the file', 'ghișeul': 'the counter', 'formularul': 'the form', 'completează': 'fills in',
  'litere': 'letters', 'mari': 'large', 'acte': 'documents', 'necesare': 'needed',
  'eliberarea': 'the issuance', 'adeverinței': 'of the certificate', 'semnătura': 'the signature', 'regulamentului': 'of the regulations',
  'bază': 'basis', 'prevederea': 'the provision', 'aplică': 'applies', 'normele': 'the rules',
  'vigoare': 'force', 'obligația': 'the obligation', 'anunța': 'announce', 'schimbarea': 'the change',
  'solicitantului': 'to the applicant', 'aproba': 'approve', 'autoritatea': 'the authority', 'competentă': 'competent',
  'analiza': 'analyse', 'solicitantul': 'the applicant', 'termenul-limită': 'the deadline', 'temeiul': 'the basis',
  'cărei': 'of which', 'legi': 'laws', 'respinsă': 'rejected', 'notificarea': 'the notification',
  'precizează': 'specifies', 'motivele': 'the reasons', 'respingerii': 'of rejection', 'tăcerea': 'the silence',
  'lui': 'his/to him', 'vagă': 'vague', 'răsuflat': 'breathed', 'ascundea': 'was hiding',
  'dezamăgirea': 'the disappointment', 'entuziasmul': 'the enthusiasm', 'risipit': 'dispersed', 'simțeam': 'I/we felt',
  'întrebări': 'questions', 'ciudat': 'strange', 'mirosul': 'the smell', 'trezit': 'awakened',
  'pierzi': 'you lose', 'atenția': 'the attention', 'percepția': 'the perception', 'influențată': 'influenced',
  'teama': 'the fear', 'afecta': 'affect', 'judecata': 'the judgement', 'comportamentul': 'the behaviour',
  'naștere': 'birth/rise', 'unor': 'to some', 'reacționat': 'reacted', 'știut': 'known',
  'tendința': 'the tendency', 'abțin': 'I refrain', 'râd': 'I laugh', 'globalizarea': 'globalisation',
  'direcția': 'the direction', 'schimburilor': 'of exchanges', 'comerciale': 'commercial', 'comerțul': 'the trade',
  'dintre': 'between', 'țări': 'countries', 'intensificat': 'intensified', 'lanțul': 'the chain',
  'întrerupt': 'interrupted', 'reducem': 'we reduce', 'dependența': 'the dependence', 'importuri': 'imports',
  'drumul': 'the road', 'atât': 'so much', 'costul': 'the cost', 'relațiile': 'the relations',
  'state': 'states', 'îmbunătățit': 'improved', 'tratatul': 'the treaty', 'prevede': 'provides for',
  'strânsă': 'close', 'alianța': 'the alliance', 'printr-o': 'through a', 'perioadă': 'period',
  'dificilă': 'difficult', 'diplomații': 'the diplomats', 'reluat': 'resumed', 'discuțiile': 'the talks',
  'ambelor': 'of both', 'părți': 'parties', 'statele': 'the states', 'semnatare': 'signatory',
  'publicat': 'published', 'comunicat': 'communiqué', 'dezvoltarea': 'the development', 'proiectul': 'the project',
  'durabilă': 'lasting', 'regională': 'regional', 'decalajul': 'the gap', 'investim': 'we invest',
  'câștigăm': 'we gain', 'inteligența': 'the intelligence', 'artificială': 'artificial', 'reproduce': 'reproduce',
  'erori': 'errors', 'umane': 'human', 'algoritmul': 'the algorithm', 'clasifică': 'classifies',
  'cererile': 'the requests', 'urgență': 'urgency', 'modelul': 'the model', 'testat': 'tested',
  'incomplete': 'incomplete', 'verifică': 'checks', 'deciziile': 'the decisions', 'automate': 'automatic',
  'faptul': 'the fact', 'sistemul': 'the system', 'învață': 'learns', 'exclude': 'excludes',
  'eroarea': 'the error', 'utilizatorii': 'the users', 'ștergerea': 'the deletion', 'datelor': 'of the data',
  'personale': 'personal', 'consimțământul': 'the consent', 'retras': 'withdrawn', 'oricând': 'anytime',
  'politica': 'the policy', 'durata': 'the duration', 'stocării': 'of storage', 'respectarea': 'the observance',
  'vieții': 'of life', 'private': 'private', 'esențială': 'essential', 'excludem': 'we exclude',
  'ale': 'of', 'căror': 'of whom/which', 'surse': 'sources', 'necunoscute': 'unknown',
  'lipsa': 'the lack', 'alimentează': 'fuels', 'suspiciunile': 'the suspicions', 'depista': 'detect',
  'semnele': 'the signs', 'impactul': 'the impact', 'deciziei': 'of the decision', 'justifică': 'justifies',
  'supravegherea': 'the oversight', 'umană': 'human', 'atribuirea': 'the assignment', 'răspunderii': 'of responsibility',
  'naratorul': 'the narrator', 'tonul': 'the tone', 'jumătatea': 'the half', 'frazei': 'of the sentence',
  'cui': 'whose/to whom', 'aude': 'hears', 'acest': 'this', 'descrierea': 'the description',
  'perspectiva': 'the perspective', 'copilului': 'of the child', 'intră': 'enters/entered', 'văzu': 'saw',
  'scrisoarea': 'the letter', 'cititorul': 'the reader', 'știe': 'knows', 'expresia': 'the expression',
  'pierd': 'I lose', 'aluzia': 'the allusion', 'regionalismele': 'the regional expressions', 'dialogului': 'to the dialogue',
  'ultimul': 'last', 'sensul': 'the meaning', 'explică': 'explains', 'personajului': 'of the character',
  'într-o': 'in a', 'manuscrisul': 'the manuscript', 'păstrează': 'keeps', 'variante': 'versions',
  'finalului': 'of the ending', 'ajunge': 'reaches/is enough', 'considerată': 'considered', 'clasică': 'classic',
  'ediția': 'the edition', 'paragraf': 'paragraph', 'reciti': 'reread', 'romanul': 'the novel',
  'dialoguri': 'dialogues', 'medicul': 'the doctor', 'explicat': 'explained', 'pacienta': 'the patient',
  'privind': 'regarding', 'diagnosticul': 'the diagnosis', 'evoluția': 'the progression', 'altul': 'another',
  'discutat': 'discussed', 'recuperării': 'of recovery', 'alternative': 'alternatives', 'prezentate': 'presented',
  'secția': 'the ward', 'duce': 'takes/carries', 'disponibile': 'available', 'nevoile': 'the needs',
  'asigurăm': 'we ensure', 'echitabilă': 'equitable', 'fondurilor': 'of funds', 'îngrijirea': 'the care',
  'domiciliu': 'home', 'personalul': 'the staff', 'consultat': 'consulted', 'reorganizare': 'reorganisation',
  'finală': 'final', 'pacientei': 'to the patient', 'refuzul': 'the refusal', 'respectăm': 'we respect',
  'voința': 'the will', 'exprimată': 'expressed', 'protejată': 'protected', 'demnitatea': 'the dignity',
  'persoanei': 'of the person', 'planul': 'the plan', 'extinderea': 'the expansion', 'parcului': 'of the park',
  'zona': 'the area', 'traseul': 'the route', 'amenajarea': 'the layout', 'spațiului': 'of the space',
  'dura': 'last', 'urmează': 'follows/is due', 'construit': 'built', 'locuitorii': 'the residents',
  'propus': 'proposed', 'arhitecta': 'the architect', 'fațada': 'the facade', 'originală': 'original',
  'lucram': 'I/we worked', 'structura': 'the structure', 'permite': 'allows', 'folosirea': 'the use',
  'materiale': 'materials', 'ușoare': 'light', 'lucrările': 'the works', 'scos': 'brought out',
  'iveală': 'view (la iveală = to light)', 'scară': 'staircase', 'materialele': 'the materials', 'provin': 'come from',
  'clădirile': 'the buildings', 'demolate': 'demolished', 'depind': 'depend', 'pista': 'the lane',
  'biciclete': 'bicycles', 'termină': 'ends', 'brusc': 'abruptly', 'traficul': 'the traffic',
  'străzile': 'the streets', 'laterale': 'side', 'vizează': 'aims at', 'aglomerației': 'of congestion',
  'nerecunoscut': 'unrecognisable', 'valori': 'values', 'ghidează': 'guide', 'scopul': 'the goal',
  'justifice': 'justify', 'mijloacele': 'the means', 'căutarea': 'the search', 'adevărului': 'of truth',
  'adevărul': 'the truth', 'indiferent': 'regardless', 'acționa': 'act', 'împotriva': 'against',
  'propriei': 'own', 'conștiințe': 'conscience', 'judecăm': 'we judge', 'ascultăm': 'we listen',
  'dorința': 'the desire', 'alegerea': 'the choice', 'avut': 'had', 'sentimentul': 'the feeling',
  'dovedește': 'proves', 'purtăm': 'we carry/behave', 'mine': 'me', 'fericirea': 'happiness',
  'ține': 'holds/depends', 'lucruri': 'things', 'mărunte': 'small', 'profundă': 'deep',
  'trebuit': 'needed', 'aduce': 'brings',
});
})();
