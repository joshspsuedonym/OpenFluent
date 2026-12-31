// OpenFluent Lithuanian, C2.
(() => {
const C = window.OL_COURSES.lt;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U("Nuance and irony", "Recognise hedges, dry praise and irony", `
    <h3>A cautious claim</h3>
    <p><b>Vargu ar</b> casts doubt on a whole clause. <b>Vargu ar pavyks</b> means it is unlikely to work. <b>Veikiau</b> suggests a more fitting interpretation.</p>
    <h3>Tone does the work</h3>
    <p><b>Puiku</b> can be sincere or ironic. A detail like a missed train can turn praise into a complaint. Listen for a pause after the praise.</p>`, [
    L("Hedges", [
      ["veikiau", "rather", "more likely"],
      ["ko gero", "probably"],
      ["vargu ar", "hardly likely"],
      ["tarsi", "as if"],
      ["lyg ir", "sort of"],
      ["regis", "it seems"],
    ], [
      ["Tai veikiau užuomina nei pažadas.", "It is more of a hint than a promise."],
      ["Ko gero, jis teisus.", "He is probably right."],
      ["Vargu ar kas pastebėjo.", "Hardly anyone noticed.", "I doubt anyone noticed."],
      ["Ji kalbėjo tarsi niekur nieko.", "She spoke as if nothing had happened."],
      ["Regis, viską aptarėme.", "It seems we have discussed everything."],
    ]),
    L("Understatement", [
      ["švelniai tariant", "to put it mildly"],
      ["menkas", "slight", "meagre"],
      ["šioks toks", "some degree of"],
      ["anaiptol", "by no means"],
      ["neblogai", "not bad"],
      ["kuklus", "modest"],
    ], [
      ["Tai, švelniai tariant, keista.", "That is odd to put it mildly."],
      ["Liko šiokių tokių abejonių.", "A few doubts remain."],
      ["Užduotis anaiptol nelengva.", "The task is by no means easy."],
      ["Pasiekimai gana kuklūs.", "The achievements are rather modest."],
      ["Visai neblogai kaip pradžiai.", "Not bad at all for a start."],
    ]),
    L("Irony", [
      ["ironija", "irony"],
      ["kandus", "biting", "sarcastic"],
      ["pašaipa", "mockery"],
      ["puiku", "great", "excellent"],
      ["dar vienas", "yet another"],
      ["mat", "apparently", "you see"],
    ], [
      ["Puiku, dar vienas posėdis.", "Great, another meeting."],
      ["Jo balse girdėjosi pašaipa.", "There was mockery in his voice."],
      ["Kokia kandi pastaba!", "What a biting remark!"],
      ["Jis mat viską žino.", "Apparently he knows everything.", "He knows everything you see."],
      ["Ne visi suprato ironiją.", "Not everyone understood the irony."],
    ]),
  ], { title: "Perfect timing", lines: [
      ["Rūta", "Puiku, atėjai kaip tik laiku.", "Great, you arrived just in time."],
      ["Matas", "Spėjau į koncertą?", "Did I make it to the concert?"],
      ["Rūta", "Į paskutinį plojimą.", "For the last clap."],
      ["Matas", "Vadinasi, bent jau pabaigą išgirdau.", "So at least I heard the ending."],
      ["Rūta", "Ir sutaupei dvi valandas.", "And you saved two hours."],
      ["Matas", "Ar labai pyksti?", "Are you very angry?"],
      ["Rūta", "Švelniai tariant, pasiilgau tavęs.", "To put it mildly, I missed you."],
      ["Matas", "Kitą kartą laikrodį nustatysiu pagal tave.", "Next time I will set my watch by you."],
    ], q: [
      ["What does the opening praise mean?",["He is late", "He is early", "The music is good"]],
      ["What did he catch?",["Applause", "The first song", "The interval"]],
    ] }),
  U("Academic writing", "Frame an argument and acknowledge limitations", `
    <h3>Naming the source</h3>
    <p><b>Remiantis</b> (on the basis of) takes the instrumental. Use it in an impersonal clause such as <b>remiantis duomenimis, galima teigti</b>.</p>
    <h3>Avoiding overstatement</h3>
    <p><b>Leidžia manyti</b> presents an inference. <b>Įrodo</b> makes a stronger claim. Choose according to the evidence.</p>`, [
    L("Structure", [
      ["įvadas", "introduction"],
      ["santrauka", "abstract", "summary"],
      ["išvada", "conclusion"],
      ["pastraipa", "paragraph"],
      ["glaustai", "concisely"],
      ["išdėstyti", "to set out"],
    ], [
      ["Įvade išdėstyti tyrimo tikslai.", "The introduction sets out the aims of the study."],
      ["Santraukoje glaustai aptariami rezultatai.", "The abstract briefly discusses the results."],
      ["Šią pastraipą siūlyčiau perkelti.", "I would suggest moving this paragraph."],
      ["Išvada neišplaukia iš prielaidų.", "The conclusion does not follow from the premises."],
      ["Pirmiausia apibrėžkime sąvokas.", "First let us define the terms."],
    ]),
    L("Sources", [
      ["cituoti", "to quote"],
      ["nuoroda", "reference"],
      ["bibliografija", "bibliography"],
      ["remtis", "to rely on"],
      ["išnaša", "footnote"],
      ["rankraštis", "manuscript"],
    ], [
      ["Autorius remiasi pirminiais šaltiniais.", "The author relies on primary sources."],
      ["Citata pateikta be nuorodos.", "The quotation is given without a reference."],
      ["Išnašoje nurodytas puslapis.", "The page is specified in a footnote."],
      ["Rankraštį cituoju pažodžiui.", "I quote the manuscript verbatim."],
      ["Bibliografiją reikėtų papildyti.", "The bibliography should be expanded."],
    ]),
    L("Qualification", [
      ["apimtis ir ribos", "scope and limits"],
      ["apibendrinti", "to generalise"],
      ["teigti", "to assert"],
      ["ribotumas", "limitation"],
      ["tikėtina", "likely"],
      ["atžvilgiu", "with respect to"],
    ], [
      ["Duomenys leidžia manyti, kad ryšys silpnas.", "The data suggest that the link is weak."],
      ["Šių išvadų negalima apibendrinti.", "These conclusions cannot be generalised."],
      ["Tikėtina, kad imtis šališka.", "The sample is likely to be biased."],
      ["Šiuo atžvilgiu tyrimas ribotas.", "The study is limited in this respect."],
      ["Remiantis apklausa, galima teigti priešingai.", "The survey provides grounds for claiming the opposite."],
    ]),
  ], { title: "The missing page", lines: [
      ["Rūta", "Išnašoje nurodei penktą puslapį.", "You cited page five in the footnote."],
      ["Matas", "Taip, ten prasideda skyrius.", "Yes, the chapter starts there."],
      ["Rūta", "O kur pats sakinys?", "But where is the sentence itself?"],
      ["Matas", "Kitame leidime jis penktame puslapyje.", "In another edition it is on page five."],
      ["Rūta", "Kurį leidimą skaitei?", "Which edition did you read?"],
      ["Matas", "Elektroninį. Jame puslapiai nesunumeruoti.", "The electronic one. Its pages are not numbered."],
      ["Rūta", "Tada nurodyk skyrių ir pastraipą.", "Then cite the chapter and paragraph."],
      ["Matas", "Ir patikslinsiu leidimą bibliografijoje.", "And I will specify the edition in the bibliography."],
    ], q: [
      ["Which edition was read?",["Electronic", "First printed", "Revised print"]],
      ["What replaces the page number?",["Chapter and paragraph", "Title alone", "Author's name"]],
    ] }),
  U("Negotiation", "Set terms, make concessions and confirm a deal", `
    <h3>Only if</h3>
    <p><b>Su sąlyga, kad</b> makes an explicit condition. <b>Nebent</b> introduces an exception that could change the outcome.</p>
    <h3>The scope of a promise</h3>
    <p><b>Įsipareigojame pristatyti</b> commits to delivery. <b>Sieksime pristatyti</b> promises an effort. The infinitive stays the same.</p>`, [
    L("Terms", [
      ["sąmata", "cost estimate"],
      ["įkainis", "rate", "fee"],
      ["apimtis", "scope", "volume"],
      ["įsipareigoti", "to commit"],
      ["grafikas", "work schedule"],
      ["derinti", "to coordinate"],
    ], [
      ["Sąmata viršija mūsų biudžetą.", "The estimate exceeds our budget."],
      ["Nuo ko priklauso įkainis?", "What determines the rate?"],
      ["Patikslinkime darbų apimtį.", "Let us clarify the scope of work."],
      ["Įsipareigojame pristatyti iki gegužės.", "We undertake to deliver by May."],
      ["Dar deriname terminus.", "We are still coordinating deadlines."],
    ]),
    L("Concessions", [
      ["nusileisti", "to give in"],
      ["užtat", "in return", "but then"],
      ["nebent", "unless"],
      ["mainais", "in exchange"],
      ["abipusis", "mutual"],
      ["priemonė", "measure", "means"],
    ], [
      ["Ką siūlote mainais?", "What do you offer in return?"],
      ["Nusileisime dėl kainos.", "We will compromise on price."],
      ["Nesutiksime, nebent pratęsite terminą.", "We will not agree unless you extend the deadline."],
      ["Nuolaidos turi būti abipusės.", "Concessions must be mutual."],
      ["Kaina didesnė, užtat pristatymas nemokamas.", "The price is higher but delivery is free."],
    ]),
    L("Agreement", [
      ["susitarimas", "agreement"],
      ["įtvirtinti", "to formalise"],
      ["raštu", "in writing"],
      ["punktas", "clause", "item"],
      ["galutinis", "final"],
      ["atšaukti", "to cancel", "to withdraw"],
    ], [
      ["Susitarimą įtvirtinkime raštu.", "Let us put the agreement in writing."],
      ["Šį punktą reikėtų patikslinti.", "This clause needs clarification."],
      ["Ar tai galutinis pasiūlymas?", "Is this the final offer?"],
      ["Jie atšaukė ankstesnį pasiūlymą.", "They withdrew their earlier offer."],
      ["Sutiksime su sąlyga, kad kaina nesikeis.", "We will agree on condition that the price stays the same."],
    ]),
  ], { title: "By Friday", lines: [
      ["Rūta", "Penktadienį norėtume gauti visą tiražą.", "We would like to receive the entire print run on Friday."],
      ["Matas", "Iki tol spėsime įrišti tik pusę.", "We can bind only half by then."],
      ["Rūta", "Pusės pristatymui tikrai užtektų.", "Half would certainly be enough for the launch."],
      ["Matas", "O likusią dalį atvežtume pirmadienį.", "And we could deliver the rest on Monday."],
      ["Rūta", "Kas mokėtų už antrą kelionę?", "Who would pay for the second trip?"],
      ["Matas", "Mes, jei knygas priimsite ryte.", "We would if you take the books in the morning."],
      ["Rūta", "Iki dešimtos būsiu vietoje.", "I will be there until ten."],
      ["Matas", "Sutarta. Atsiųsiu patikslintą grafiką.", "Agreed. I will send the revised schedule."],
    ], q: [
      ["What is being delivered?",["Books", "Chairs", "Meals"]],
      ["Who pays for the second trip?",["The supplier", "The customer", "The audience"]],
    ] }),
  U("The courtroom", "Follow testimony and distinguish claims from findings", `
    <h3>Reported testimony</h3>
    <p>A participle can mark reported information. <b>Jis teigė nieko nematęs</b> reports his claim to have seen nothing. With a woman use <b>nemačiusi</b>.</p>
    <h3>Absence of proof</h3>
    <p><b>Nenustatyta, kad</b> leaves an allegation unproven. Moving the negative to the second clause changes what was established.</p>`, [
    L("Proceedings", [
      ["ieškovas", "claimant"],
      ["atsakovas", "defendant (civil)"],
      ["ieškinys", "civil claim"],
      ["advokatas", "lawyer"],
      ["ginčyti", "to contest"],
      ["nagrinėti", "to examine"],
    ], [
      ["Ieškovas patikslino ieškinį.", "The claimant amended the claim."],
      ["Atsakovas ginčija žalos dydį.", "The defendant disputes the amount of damages."],
      ["Advokatas paprašė pertraukos.", "The lawyer requested a recess."],
      ["Teismas nutarė bylą nagrinėti viešai.", "The court decided to hear the case in public."],
      ["Ieškinys patenkintas iš dalies.", "The claim was granted in part."],
    ]),
    L("Testimony", [
      ["parodymai", "testimony"],
      ["apklausti", "to question"],
      ["aplinkybė", "circumstance"],
      ["patikslinti", "to clarify"],
      ["prieštaringas", "contradictory"],
      ["liudyti", "to testify"],
    ], [
      ["Liudytoja teigė nieko nemačiusi.", "The witness said she had seen nothing."],
      ["Parodymai prieštaringi.", "The testimony is contradictory."],
      ["Prašau patikslinti aplinkybes.", "Please clarify the circumstances."],
      ["Liudytoją apklausė dar kartą.", "The witness was questioned again."],
      ["Jis atsisakė liudyti.", "He refused to testify."],
    ]),
    L("Findings", [
      ["nuosprendis", "verdict", "sentence"],
      ["kaltinimas", "accusation", "charge"],
      ["abejotinas", "questionable"],
      ["įrodyti", "to prove"],
      ["išteisinti", "to acquit"],
      ["apskųsti", "to appeal a decision"],
    ], [
      ["Kaltinimas neįrodytas.", "The charge has not been proven."],
      ["Jį išteisino dėl įrodymų stokos.", "He was acquitted for lack of evidence."],
      ["Įrašo kilmė abejotina.", "The origin of the recording is questionable."],
      ["Nuosprendis dar neįsiteisėjo.", "The verdict has not yet taken effect."],
      ["Gynyba ketina apskųsti nuosprendį.", "The defence intends to appeal the verdict."],
    ]),
  ], { title: "Through the window", lines: [
      ["Teisėja", "Sakėte matęs vairuotoją?", "Did you say you saw the driver?"],
      ["Liudytojas", "Mačiau, kaip jis išlipo iš automobilio.", "I saw him get out of the car."],
      ["Teisėja", "Iš kurios pusės išlipo?", "Which side did he get out on?"],
      ["Liudytojas", "Iš dešinės. Žiūrėjau pro langą.", "The right. I was looking through a window."],
      ["Teisėja", "Ar matėte, kas vairavo?", "Did you see who was driving?"],
      ["Liudytojas", "Ne, automobilis jau stovėjo.", "No, the car was already parked."],
      ["Teisėja", "Tuomet iš kur žinote, kad tai vairuotojas?", "Then how do you know he was the driver?"],
      ["Liudytojas", "Tiksliau būtų sakyti, kad mačiau žmogų.", "It would be more accurate to say I saw a person."],
    ], q: [
      ["What did the witness see?",["Someone getting out", "Someone driving", "A collision"]],
      ["What is uncertain?",["Who drove", "The side of the car", "The viewing point"]],
    ] }),
  U("Science and knowledge", "Distinguish proof, inference and uncertainty", `
    <h3>If it had been otherwise</h3>
    <p>Use <b>būtų</b> with a past participle for an unreal past condition. <b>Jei būtų pakakę duomenų</b> means if there had been enough data.</p>
    <h3>What follows?</h3>
    <p><b>Iš to dar neišplaukia</b> challenges a proposed inference without denying the evidence. Follow it with <b>kad</b> and a clause.</p>`, [
    L("Method", [
      ["hipotezė", "hypothesis"],
      ["metodas", "method"],
      ["bandymas", "experiment", "attempt"],
      ["atkartoti", "to replicate"],
      ["matavimas", "measurement"],
      ["paklaida", "margin of error"],
    ], [
      ["Hipotezę galima patikrinti.", "The hypothesis can be tested."],
      ["Bandymo nepavyko atkartoti.", "The experiment could not be replicated."],
      ["Metodas turi trūkumų.", "The method has shortcomings."],
      ["Matavimo paklaida nežinoma.", "The measurement error is unknown."],
      ["Pakartotiniai matavimai sutapo.", "The repeated measurements agreed."],
    ]),
    L("Inference", [
      ["priežastis", "cause", "reason"],
      ["ryšio stiprumas", "strength of association"],
      ["koreliacija", "correlation"],
      ["dėsningumas", "regularity", "pattern"],
      ["atsitiktinumas", "coincidence", "chance"],
      ["paaiškinimas", "explanation"],
    ], [
      ["Koreliacija neįrodo priežastinio ryšio.", "Correlation does not prove causation."],
      ["Ar tai dėsningumas, ar atsitiktinumas?", "Is this a pattern or a coincidence?"],
      ["Ryšio stiprumas priklauso nuo imties.", "The strength of the association depends on the sample."],
      ["Galimas ir kitas paaiškinimas.", "Another explanation is also possible."],
      ["Priežastis taip ir liko neaiški.", "The cause remained unclear."],
    ]),
    L("Doubt", [
      ["neapibrėžtumas", "uncertainty"],
      ["tikimybė", "probability"],
      ["pakakti", "to suffice"],
      ["atmesti", "to reject"],
      ["patikra", "verification"],
      ["išplaukti", "to follow logically"],
    ], [
      ["Tokios galimybės atmesti negalime.", "We cannot rule out that possibility."],
      ["Tikimybė maža, bet ne nulinė.", "The probability is low but not zero."],
      ["Neapibrėžtumas išlieka.", "Uncertainty remains."],
      ["Jei būtų pakakę duomenų, būtume pastebėję.", "If there had been enough data we would have noticed."],
      ["Iš to dar neišplaukia, kad jis teisus.", "It does not follow that he is right."],
    ]),
  ], { title: "A finer scale", lines: [
      ["Rūta", "Šįkart gavome tris skirtingus skaičius.", "This time we got three different numbers."],
      ["Matas", "O vakar visi sutapo?", "And yesterday they all matched?"],
      ["Rūta", "Taip, bet vakar matavome centimetrais.", "Yes, but yesterday we measured in centimetres."],
      ["Matas", "O šiandien milimetrais?", "And today in millimetres?"],
      ["Rūta", "Taip. Skirtumas vos du milimetrai.", "Yes. The difference is barely two millimetres."],
      ["Matas", "Suapvalink iki centimetrų.", "Round to centimetres."],
      ["Rūta", "Dabar visi skaičiai vienodi.", "Now all the numbers are the same."],
      ["Matas", "Vadinasi, sutapo tik suapvalintos vertės.", "So only the rounded values agreed."],
    ], q: [
      ["Which unit was used today?",["Millimetres", "Centimetres", "Metres"]],
      ["What hid the difference?",["Rounding", "A broken ruler", "A missing number"]],
    ] }),
  U("Proverbs and idioms", "Interpret sayings and use idioms in context", `
    <h3>Proverb structure</h3>
    <p>Proverbs often leave out verbs. In <b>Devynis kartus pamatuok, dešimtą kirpk</b>, the word for time is understood after the ordinal.</p>
    <h3>Fixed forms</h3>
    <p>In <b>laužyti galvą</b> (to puzzle over something) the verb changes with the speaker. Keep <b>galvą</b> in the accusative.</p>`, [
    L("Sayings", [
      ["patarlė", "proverb"],
      ["pamatuoti", "to measure"],
      ["kirpti", "to cut with scissors"],
      ["šaukštai po pietų", "too late now"],
      ["devynis kartus", "nine times"],
      ["neskubėk", "take your time"],
    ], [
      ["Devynis kartus pamatuok, dešimtą kirpk.", "Measure nine times and cut the tenth.", "Measure twice cut once."],
      ["Dabar jau šaukštai po pietų.", "It is too late now.", "That ship has sailed."],
      ["Neskubėk spręsti.", "Do not rush to judge."],
      ["Ką reiškia ši patarlė?", "What does this proverb mean?"],
      ["Lengva pasakyti, sunku padaryti.", "Easier said than done.", "It is easy to say but hard to do."],
    ]),
    L("Body idioms", [
      ["laužyti galvą", "to rack one's brains"],
      ["numoti ranka", "to dismiss with a wave"],
      ["sukti galvą", "to worry over"],
      ["prikąsti liežuvį", "to bite one's tongue"],
      ["nuleisti rankas", "to give up"],
      ["akis į akį", "face to face"],
    ], [
      ["Visą naktį laužiau galvą.", "I racked my brains all night."],
      ["Jis tik numojo ranka.", "He just waved it away."],
      ["Nesuk dėl to galvos.", "Do not worry about it."],
      ["Vos spėjau prikąsti liežuvį.", "I bit my tongue just in time."],
      ["Pasikalbėkime akis į akį.", "Let us talk face to face."],
    ]),
    L("Images", [
      ["pilti alyvos į ugnį", "to add fuel to the fire"],
      ["kaip iš kibiro", "in torrents"],
      ["kaip ant adatų", "on pins and needles"],
      ["už nosies", "by the nose"],
      ["vedžioti", "to lead around"],
      ["lyg tyčia", "as luck would have it"],
    ], [
      ["Nepilk alyvos į ugnį.", "Do not add fuel to the fire."],
      ["Lijo kaip iš kibiro.", "It was pouring.", "It rained cats and dogs."],
      ["Sėdėjau kaip ant adatų.", "I was on pins and needles."],
      ["Jis mus vedžiojo už nosies.", "He led us by the nose.", "He strung us along."],
      ["Lyg tyčia, autobusas vėlavo.", "As luck would have it the bus was late."],
    ]),
  ], { title: "The last cut", lines: [
      ["Rūta", "Kiek kartų matuosi tą lentą?", "How many times are you going to measure that board?"],
      ["Matas", "Devynis, kaip patarlėje.", "Nine, like in the proverb."],
      ["Rūta", "O kodėl ji jau per trumpa?", "Then why is it too short already?"],
      ["Matas", "Nes vakar pirmiausia pjoviau.", "Because yesterday I cut first."],
      ["Rūta", "Dabar jau šaukštai po pietų.", "It is too late now."],
      ["Matas", "Dar nenuleidžiu rankų.", "I am not giving up yet."],
      ["Rūta", "Ką iš jos padarysi?", "What will you make out of it?"],
      ["Matas", "Vietoj lentynos bus dvi lentynėlės.", "Instead of a shelf there will be two little shelves."],
    ], q: [
      ["What went wrong?",["He cut too soon", "He lost the board", "He forgot the proverb"]],
      ["How will he adapt?",["Make smaller shelves", "Buy a door", "Use the board as a seat"]],
    ] }),
  U("Everyday speech", "Follow informal speech and manage a conversation", `
    <h3>Shortened endings</h3>
    <p>In conversation <b>einame</b> often becomes <b>einam</b> and <b>palauk</b> can shorten to <b>pala</b>. Restore full forms in formal prose.</p>
    <h3>Small particles</h3>
    <p><b>Juk</b> appeals to shared knowledge. <b>Gi</b> adds insistence. Tone can make either sound reassuring or impatient.</p>`, [
    L("Fillers", [
      ["na", "well (discourse marker)"],
      ["žodžiu", "in short"],
      ["šiaip", "generally", "just"],
      ["ta prasme", "I mean"],
      ["nu", "well (colloquial)"],
      ["pala", "hang on"],
    ], [
      ["Na, ką darom?", "Well what do we do now?", "So what are we doing?"],
      ["Žodžiu, likau vienas.", "In short I was left alone.", "~Žodžiu, likau viena."],
      ["Šiaip sau užėjau.", "I just dropped by."],
      ["Pala, kur mes einam?", "Hang on where are we going?"],
      ["Ta prasme, tu jau išėjai?", "You mean you have already left?"],
    ]),
    L("Emphasis", [
      ["juk", "after all"],
      ["gi", "indeed (emphasis)"],
      ["argi", "really (question)"],
      ["nagi", "come on"],
      ["va", "here (look)"],
      ["net", "even"],
    ], [
      ["Juk sakiau, kad vėluosim.", "I told you we would be late."],
      ["Kur gi tu buvai?", "Where on earth were you?"],
      ["Argi ne gražu?", "Is it not beautiful?"],
      ["Nagi, pasakok!", "Come on tell me!"],
      ["Va kur mano raktai!", "There are my keys!"],
    ]),
    L("Reactions", [
      ["faina", "nice", "cool"],
      ["ai", "oh (interjection)"],
      ["nieko tokio", "no big deal"],
      ["kažkaip", "somehow"],
      ["vis vien", "anyway"],
      ["beje", "by the way"],
    ], [
      ["Kaip čia faina!", "It is so nice here!", "How cool it is here!"],
      ["Ai, nieko tokio.", "Oh it is no big deal.", "Oh never mind."],
      ["Kažkaip nesinori eiti.", "I somehow do not feel like going."],
      ["Aš vis vien ateisiu.", "I will come anyway."],
      ["Beje, matei Ievą?", "By the way have you seen Ieva?"],
    ]),
  ], { title: "Already there", lines: [
      ["Rūta", "Pala, sakei, kad jau čia?", "Hang on, did you say you were here already?"],
      ["Matas", "Nu taip, prie durų.", "Well yes, by the door."],
      ["Rūta", "Tai kodėl tavęs nematau?", "Then why can I not see you?"],
      ["Matas", "Va, net mojuoju tau.", "Look, I am even waving to you."],
      ["Rūta", "Kokios spalvos durys?", "What colour is the door?"],
      ["Matas", "Žalios. O kas?", "Green. Why?"],
      ["Rūta", "Mūsų gi mėlynos!", "Ours is blue!"],
      ["Matas", "Ai, tada mojuoju tavo kaimynui.", "Oh, then I am waving to your neighbour."],
    ], q: [
      ["What gives away the mistake?",["The door colour", "The street name", "The time"]],
      ["Who sees Matas wave?",["A neighbour", "Rūta", "A driver"]],
    ] }),
  U("Poetry and style", "Read verse aloud and discuss sound and metaphor", `
    <h3>Poetic order</h3>
    <p>An adjective can follow its noun for emphasis or rhythm. In <b>upe tylioji</b> both words address the river. The definite adjective adds a lyrical tone.</p>
    <h3>Sound patterns</h3>
    <p><b>Aliteracija</b> repeats consonants. In <b>šlama šilko šalis</b>, repeated š suggests a rustle. Try reading it aloud slowly.</p>`, [
    L("Verse", [
      ["eilėraštis", "poem"],
      ["posmas", "stanza"],
      ["eilutė", "line of verse"],
      ["rimas", "rhyme"],
      ["ritmas", "rhythm"],
      ["kirtis", "stress (word)"],
    ], [
      ["Paskutiniame posme ritmas lūžta.", "The rhythm breaks in the last stanza."],
      ["Perskaityk eilėraštį balsu.", "Read the poem aloud."],
      ["Eilutės pabaigoje trūksta skiemens.", "A syllable is missing at the end of the line."],
      ["Rimas skamba dirbtinai.", "The rhyme sounds forced."],
      ["Kur krinta kirtis?", "Where does the stress fall?"],
    ]),
    L("Images", [
      ["metafora", "metaphor"],
      ["įvaizdis", "image", "motif"],
      ["personifikacija", "personification"],
      ["šlamėti", "to rustle"],
      ["šilkas", "silk"],
      ["tylus", "quiet"],
    ], [
      ["Upė neša miesto sapnus.", "The river carries the city's dreams."],
      ["Ką slepia ši metafora?", "What does this metaphor conceal?"],
      ["Vėjas beldžiasi į langą.", "The wind knocks on the window."],
      ["Šlama šilkas.", "Silk rustles."],
      ["Kartojasi upės įvaizdis.", "The image of the river recurs."],
    ]),
    L("Sound", [
      ["aliteracija", "alliteration"],
      ["skiemuo", "syllable"],
      ["sąskambis", "harmony of sounds"],
      ["pauzė", "pause"],
      ["aidėti", "to echo"],
      ["nutylėjimas", "omission", "silence"],
    ], [
      ["Kieme aidi žingsniai.", "Footsteps echo in the yard."],
      ["Pauzė pakeičia eilutės prasmę.", "The pause changes the meaning of the line."],
      ["Aliteracija primena lietų.", "The alliteration recalls the sound of rain."],
      ["Paklausyk šių žodžių sąskambio.", "Listen to the way these words sound together."],
      ["Nutylėjimas čia iškalbingas.", "The silence here speaks volumes."],
    ]),
  ], { title: "A pause", lines: [
      ["Ieva", "Perskaityk paskutinę eilutę.", "Read the last line."],
      ["Lukas", "Grįžo paukščiai. Tu ne.", "The birds returned. You did not."],
      ["Ieva", "Kodėl po paukščių sustojai?", "Why did you stop after the birds?"],
      ["Lukas", "Ten taškas.", "There is a full stop there."],
      ["Ieva", "O jei jo nebūtų?", "What if it were not there?"],
      ["Lukas", "Tada abu vaizdai susilietų.", "Then the two images would merge."],
      ["Ieva", "Man ta pauzė ilgesnė už visą žiemą.", "To me that pause is longer than the whole winter."],
      ["Lukas", "Palikime tašką.", "Let us keep the full stop."],
    ], q: [
      ["What returns?",["Birds", "A person", "Winter"]],
      ["What creates the pause?",["A full stop", "A rhyme", "A question"]],
    ] }),
  U("Memory and legacy", "Consider how private memories become public history", `
    <h3>Marking a purpose</h3>
    <p>Use the dative of a noun plus an infinitive in <b>atminimui pagerbti</b> (to honour the memory). This is common on plaques and in dedications.</p>
    <h3>Accounts at a distance</h3>
    <p><b>Esą buvęs</b> attributes a claim about the past to others. An ordinary past form makes the narrator sound more committed to the account.</p>`, [
    L("Remembrance", [
      ["atminimas", "remembrance"],
      ["įamžinti", "to commemorate"],
      ["paminklas", "monument"],
      ["lenta", "board", "plaque"],
      ["minėjimas", "commemoration"],
      ["pagerbti", "to honour"],
    ], [
      ["Aikštėje pastatė paminklą.", "A monument was erected in the square."],
      ["Lenta skirta mokytojos atminimui.", "The plaque is dedicated to the teacher's memory."],
      ["Kaip įamžinti jų vardus?", "How can we commemorate their names?"],
      ["Minėjimas prasidėjo tylos minute.", "The commemoration began with a minute of silence."],
      ["Susirinkome pagerbti žuvusiųjų.", "We gathered to honour those who died."],
    ]),
    L("Archives", [
      ["archyvas", "archive"],
      ["liudijimas", "account", "testimony"],
      ["dienoraštis", "diary"],
      ["palikimas", "legacy"],
      ["išlikti", "to survive"],
      ["perduoti", "to pass on"],
    ], [
      ["Archyve išliko tik laiškai.", "Only letters survived in the archive."],
      ["Dienoraštis nutrūksta rudenį.", "The diary breaks off in autumn."],
      ["Liudijimai ne visada sutampa.", "Accounts do not always agree."],
      ["Kam perduosime šį palikimą?", "Who will we pass this legacy on to?"],
      ["Čia esą buvęs malūnas.", "There was reportedly a mill here."],
    ]),
    L("Inheritance", [
      ["protėvis", "ancestor"],
      ["palikuonis", "descendant"],
      ["paveldėti", "to inherit"],
      ["ištakos", "origins", "source"],
      ["tęstinumas", "continuity"],
      ["užmarštis", "oblivion"],
    ], [
      ["Ką paveldėjome iš protėvių?", "What did we inherit from our ancestors?"],
      ["Palikuonys išsaugojo laiškus.", "The descendants preserved the letters."],
      ["Tradicijos ištakos neaiškios.", "The origins of the tradition are unclear."],
      ["Kas užtikrina tęstinumą?", "What ensures continuity?"],
      ["Vardas nugrimzdo į užmarštį.", "The name sank into oblivion."],
    ]),
  ], { title: "An unsigned letter", lines: [
      ["Rūta", "Kam priskirsime šį laišką?", "Who shall we attribute this letter to?"],
      ["Matas", "Močiutei. Atpažįstu jos rašyseną.", "Grandma. I recognise her handwriting."],
      ["Rūta", "Bet ji juk rašydavo ir už kitus.", "But she used to write for others too."],
      ["Matas", "Tiesa, senelis po traumos nebegalėjo rašyti.", "True, Grandpa could no longer write after his injury."],
      ["Rūta", "Paskaityk, kaip laiškas baigiasi.", "Read how the letter ends."],
      ["Matas", "Bučiuoju jus abu. Jūsų tėvas.", "Kisses to you both. Your father."],
      ["Rūta", "Vadinasi, ranka jos, o žodžiai jo.", "So the handwriting is hers but the words are his."],
      ["Matas", "Įrašykime abi pavardes.", "Let us enter both surnames."],
    ], q: [
      ["Whose handwriting is it?",["Grandma's", "Grandpa's", "A child's"]],
      ["What reveals the speaker?",["The closing words", "The date", "The envelope"]],
    ] }),
  U("Mastery", "Adjust register and preserve precise shades of meaning", `
    <h3>Asking tactfully</h3>
    <p><b>Gal galėtumėte</b> leaves more room to decline than an imperative. <b>Malonėkite</b> is formal and can sound stern in a reminder.</p>
    <h3>A narrow distinction</h3>
    <p><b>Vos spėjau</b> means I barely made it. <b>Vos nepavėlavau</b> means I almost arrived late. Both describe arriving in time.</p>`, [
    L("Precision", [
      ["vos", "barely", "as soon as"],
      ["beveik", "almost"],
      ["vien tik", "solely"],
      ["iš esmės", "essentially"],
      ["tikslinti", "to refine"],
      ["skirti", "to differentiate"],
    ], [
      ["Vos spėjau į traukinį.", "I barely caught the train.", "I just made the train."],
      ["Vos nepavėlavau.", "I was almost late."],
      ["Tai ne vien tik skonio klausimas.", "It is not just a matter of taste."],
      ["Iš esmės sutariame.", "We essentially agree.", "We agree in principle."],
      ["Svarbu skirti faktą nuo nuomonės.", "It is important to distinguish fact from opinion."],
    ]),
    L("Register", [
      ["registras", "register (language)"],
      ["mandagumas", "politeness"],
      ["kreipinys", "form of address"],
      ["malonėkite", "kindly (formal)"],
      ["neformalus", "informal"],
      ["santūriai", "with restraint"],
    ], [
      ["Malonėkite atsakyti raštu.", "Kindly reply in writing.", "Please respond in writing."],
      ["Kreipinys skamba pernelyg oficialiai.", "The form of address sounds too formal."],
      ["Ji atsakė santūriai.", "She replied with restraint."],
      ["Mandagumas netrukdo kalbėti tiesiai.", "Politeness does not prevent frank speech."],
      ["Čia tiktų neformalus registras.", "An informal register would suit this context."],
    ]),
    L("Reformulation", [
      ["kitaip tariant", "in other words"],
      ["tiksliau", "more precisely"],
      ["veikiau nei", "rather than"],
      ["perteikti", "to convey"],
      ["užčiuopti", "to grasp", "to detect"],
      ["atitikti", "to match", "to meet"],
    ], [
      ["Tiksliau tariant, jis susilaikė.", "More precisely he abstained."],
      ["Sunku perteikti jos balso atspalvį.", "It is hard to convey the nuance in her voice."],
      ["Pagaliau užčiuopiau esmę.", "I finally grasped the point."],
      ["Ar vertimas atitinka originalą?", "Does the translation match the original?"],
      ["Kitaip tariant, spręsti tau.", "In other words it is up to you."],
    ]),
  ], { title: "The last word", lines: [
      ["Rūta", "Parašiau, kad komisija pasiūlymą atmetė.", "I wrote that the committee rejected the proposal."],
      ["Matas", "Ar tikrai atmetė?", "Did it really reject it?"],
      ["Rūta", "Na, jam nepritarė.", "Well, it did not approve it."],
      ["Matas", "Ar buvo balsuota?", "Was there a vote?"],
      ["Rūta", "Ne, svarstymą atidėjo iki rudens.", "No, discussion was postponed until autumn."],
      ["Matas", "Tai visai kas kita.", "That is quite different."],
      ["Rūta", "Tuomet rašysiu, kad sprendimas atidėtas.", "Then I will write that the decision was deferred."],
      ["Matas", "Dabar ir aš pritarčiau tokiai formuluotei.", "Now I too would approve that wording."],
    ], q: [
      ["What actually happened?",["Discussion was postponed", "The proposal failed", "The vote was tied"]],
      ["What did Rūta change?",["Her wording", "The date of the meeting", "The proposal"]],
    ] }),
);

Object.assign(C.gloss, {
  "nei": "than", "pažadas": "promise", "vargu": "hardly", "pastebėjo": "noticed", "kalbėjo": "spoke", "niekur": "nowhere", "švelniai": "gently", "tariant": "speaking", "keista": "strange", "šiokių": "some",
  "tokių": "such", "nelengva": "not easy", "pasiekimai": "achievements", "kuklūs": "modest", "visai": "quite", "pradžiai": "for a start", "balse": "in the voice", "girdėjosi": "could be heard", "kandi": "biting", "pastaba": "remark",
  "žino": "knows", "ironiją": "irony", "įvade": "in the introduction", "tyrimo": "study", "tikslai": "goals", "santraukoje": "in the abstract", "aptariami": "discussed", "rezultatai": "results", "pastraipą": "paragraph", "siūlyčiau": "I would suggest",
  "perkelti": "to move", "neišplaukia": "does not follow", "prielaidų": "premises", "pirmiausia": "first", "apibrėžkime": "let us define", "sąvokas": "concepts", "pirminiais": "primary", "šaltiniais": "sources", "citata": "quotation", "pateikta": "provided",
  "nuorodos": "reference", "išnašoje": "in a footnote", "nurodytas": "indicated", "puslapis": "page", "rankraštį": "manuscript", "cituoju": "I quote", "bibliografiją": "bibliography", "papildyti": "to expand", "leidžia": "allows", "manyti": "to think",
  "silpnas": "weak", "šių": "these", "išvadų": "conclusions", "negalima": "cannot", "šališka": "biased", "šiuo": "this", "ribotas": "limited", "remiantis": "based on", "priešingai": "the opposite", "patikslinkime": "let us clarify",
  "darbų": "work", "apimtį": "scope", "įsipareigojame": "we commit", "pristatyti": "to deliver", "gegužės": "May", "deriname": "we coordinate", "terminus": "deadlines", "siūlote": "you offer", "nusileisime": "we will yield", "nesutiksime": "we will not agree",
  "pratęsite": "you will extend", "terminą": "deadline", "nuolaidos": "concessions", "abipusės": "mutual", "didesnė": "higher", "susitarimą": "agreement", "įtvirtinkime": "let us formalise", "punktą": "clause", "atšaukė": "withdrew", "ankstesnį": "earlier",
  "pasiūlymą": "offer", "sutiksime": "we will agree", "nesikeis": "will not change", "patikslino": "clarified", "ieškinį": "claim", "ginčija": "disputes", "žalos": "damage", "dydį": "amount", "paprašė": "asked for", "pertraukos": "break",
  "nutarė": "decided", "viešai": "publicly", "patenkintas": "granted", "liudytoja": "witness", "teigė": "stated", "nemačiusi": "not having seen", "prieštaringi": "contradictory", "aplinkybes": "circumstances", "liudytoją": "witness", "apklausė": "questioned",
  "atsisakė": "refused", "neįrodytas": "unproven", "išteisino": "acquitted", "stokos": "lack", "įrašo": "recording", "abejotina": "questionable", "neįsiteisėjo": "has not taken effect", "gynyba": "defence", "ketina": "intends", "nuosprendį": "verdict",
  "hipotezę": "hypothesis", "patikrinti": "to check", "bandymo": "experiment", "nepavyko": "failed", "trūkumų": "shortcomings", "matavimo": "measurement", "nežinoma": "unknown", "pakartotiniai": "repeated", "matavimai": "measurements", "sutapo": "matched",
  "neįrodo": "does not prove", "priežastinio": "causal", "stiprumas": "strength", "imties": "sample", "galimas": "possible", "kitas": "another", "neaiški": "unclear", "tokios": "such", "negalime": "we cannot", "nulinė": "zero",
  "išlieka": "remains", "būtų": "would be", "pakakę": "been enough", "duomenų": "data", "būtume": "we would be", "pastebėję": "having noticed", "to": "that", "devynis": "nine", "kartus": "times", "pamatuok": "measure",
  "dešimtą": "tenth", "kirpk": "cut", "šaukštai": "spoons", "pietų": "lunch", "spręsti": "to decide", "lengva": "easy", "pasakyti": "to say", "padaryti": "to do", "laužiau": "I broke / racked", "numojo": "waved",
  "ranka": "hand", "nesuk": "do not twist", "galvos": "head", "spėjau": "I managed in time", "prikąsti": "to bite", "liežuvį": "tongue", "pasikalbėkime": "let us talk", "akį": "eye", "nepilk": "do not pour", "alyvos": "oil",
  "ugnį": "fire", "lijo": "it rained", "kibiro": "bucket", "sėdėjau": "I sat", "adatų": "needles", "vedžiojo": "led around", "nosies": "nose", "lyg": "as if", "tyčia": "on purpose", "vėlavo": "was late",
  "darom": "we do", "likau": "I remained", "sau": "for oneself", "užėjau": "I dropped by", "einam": "we go", "išėjai": "you left", "sakiau": "I said", "vėluosim": "we will be late", "gražu": "beautiful", "pasakok": "tell me",
  "raktai": "keys", "tokio": "such", "nesinori": "do not feel like", "eiti": "to go", "ateisiu": "I will come", "matei": "you saw", "ievą": "Ieva", "paskutiniame": "last", "posme": "in the stanza", "lūžta": "breaks",
  "perskaityk": "read", "eilėraštį": "poem", "balsu": "aloud", "eilutės": "line", "pabaigoje": "at the end", "skiemens": "syllable", "dirbtinai": "artificially", "krinta": "falls", "neša": "carries", "sapnus": "dreams",
  "slepia": "hides", "beldžiasi": "knocks", "langą": "window", "šlama": "rustles", "kartojasi": "recurs", "aidi": "echo", "žingsniai": "steps", "pakeičia": "changes", "primena": "reminds of", "lietų": "rain",
  "paklausyk": "listen", "žodžių": "words", "sąskambio": "sound together", "iškalbingas": "eloquent", "pastatė": "erected", "paminklą": "monument", "mokytojos": "teacher", "atminimui": "to the memory", "vardus": "names", "minute": "with a minute",
  "susirinkome": "we gathered", "žuvusiųjų": "those who died", "archyve": "in the archive", "laiškai": "letters", "nutrūksta": "breaks off", "liudijimai": "accounts", "perduosime": "we will pass on", "palikimą": "legacy", "buvęs": "said to have been", "malūnas": "mill",
  "paveldėjome": "we inherited", "protėvių": "ancestors", "palikuonys": "descendants", "išsaugojo": "preserved", "neaiškios": "unclear", "užtikrina": "ensures", "tęstinumą": "continuity", "nugrimzdo": "sank", "užmarštį": "oblivion", "traukinį": "train",
  "nepavėlavau": "I was not late", "skonio": "taste", "esmės": "essence", "sutariame": "we agree", "faktą": "fact", "nuomonės": "opinion", "oficialiai": "formally", "netrukdo": "does not prevent", "kalbėti": "to speak", "tiktų": "would fit",
  "susilaikė": "abstained", "balso": "voice", "atspalvį": "shade", "užčiuopiau": "I grasped", "esmę": "essence", "atitinka": "matches", "originalą": "original", "kitaip": "otherwise",
  // Additional forms in the story dialogues.
  "atėjai": "you came", "laiku": "on time", "koncertą": "concert", "plojimą": "clap", "bent": "at least",
  "sutaupei": "you saved", "nustatysiu": "I will set", "nurodei": "you indicated", "puslapį": "page",
  "kitame": "other", "leidime": "in an edition", "penktame": "fifth", "leidimą": "edition / permit",
  "skaitei": "you read", "elektroninį": "electronic", "jame": "in it", "puslapiai": "pages",
  "nesunumeruoti": "not numbered", "nurodyk": "specify", "patikslinsiu": "I will clarify",
  "bibliografijoje": "in the bibliography", "penktadienį": "on Friday", "norėtume": "we would like",
  "tiražą": "print run", "tol": "then (with iki)", "spėsime": "we will have time", "įrišti": "to bind",
  "pusę": "half", "pristatymui": "for the launch", "likusią": "remaining", "dalį": "part",
  "atvežtume": "we would deliver", "mokėtų": "would pay", "kelionę": "trip", "priimsite": "you will accept",
  "vietoje": "on site", "sutarta": "agreed", "patikslintą": "revised", "grafiką": "schedule",
  "sakėte": "you said", "matęs": "having seen", "vairuotoją": "driver", "išlipo": "got out",
  "automobilio": "car", "kurios": "which", "dešinės": "right", "žiūrėjau": "I was looking",
  "matėte": "you saw", "vairavo": "drove", "žinote": "you know", "sakyti": "to say", "šįkart": "this time",
  "skirtingus": "different", "matavome": "we measured", "centimetrais": "in centimetres", "milimetrais": "in millimetres",
  "skirtumas": "difference", "milimetrai": "millimetres", "suapvalink": "round", "centimetrų": "centimetres",
  "skaičiai": "numbers", "vienodi": "identical", "suapvalintos": "rounded", "vertės": "values",
  "matuosi": "you will measure", "lentą": "board", "patarlėje": "in the proverb", "pjoviau": "I cut",
  "nenuleidžiu": "I am not lowering", "rankų": "hands", "padarysi": "you will make", "lentynos": "shelf",
  "lentynėlės": "little shelves", "nematau": "I cannot see", "mojuoju": "I am waving", "spalvos": "colour / colours",
  "žalios": "green", "kaimynui": "to a neighbour", "paskutinę": "last", "eilutę": "line", "paukščiai": "birds",
  "paukščių": "birds", "sustojai": "you stopped", "taškas": "full stop", "nebūtų": "would not be",
  "vaizdai": "images", "susilietų": "would merge", "tašką": "full stop", "priskirsime": "we will attribute",
  "močiutei": "to Grandma", "atpažįstu": "I recognise", "rašyseną": "handwriting", "rašydavo": "used to write",
  "kitus": "others", "traumos": "injury", "rašyti": "to write", "paskaityk": "read", "bučiuoju": "I kiss",
  "jus": "you", "žodžiai": "words", "pavardes": "surnames", "parašiau": "I wrote", "atmetė": "rejected",
  "nepritarė": "did not approve", "balsuota": "a vote was taken", "svarstymą": "consideration",
  "atidėjo": "postponed", "rudens": "autumn", "rašysiu": "I will write", "pritarčiau": "I would approve",
  "tokiai": "such", "formuluotei": "wording",
});
})();
