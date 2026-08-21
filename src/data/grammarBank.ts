import type { GrammarQuestion } from "./grammarData";

/**
 * Topic-specific practice bank.
 * Every topic below has at least 10 questions that test ONLY that grammar point,
 * ordered easy -> medium -> difficult, with IELTS-style vocabulary.
 */

const q = (
  id: string,
  category: string,
  question: string,
  options: string[],
  correctAnswer: string,
  explanation: string
): GrammarQuestion => ({ id, category, type: "multiple_choice", question, options, correctAnswer, explanation });

export const presentSimple: GrammarQuestion[] = [
  q("ps1", "Present Simple", "Water ___ at 100 degrees Celsius.", ["boil", "boils", "is boiling", "boiled"], "boils", "Present simple with a third-person singular subject takes -s, and it is used for scientific facts."),
  q("ps2", "Present Simple", "The university ___ not accept late applications.", ["do", "does", "is", "has"], "does", "Negatives with a singular subject use 'does not' + base verb."),
  q("ps3", "Present Simple", "How often ___ you attend academic seminars?", ["do", "does", "are", "have"], "do", "Frequency questions in the present simple use 'do' with 'you'."),
  q("ps4", "Present Simple", "Choose the correct sentence.", ["She rarely goes to lectures.", "She goes rarely to lectures.", "She is rarely go to lectures.", "She rarely go to lectures."], "She rarely goes to lectures.", "Adverbs of frequency come before the main verb, and the verb keeps its -s ending."),
  q("ps5", "Present Simple", "My flight ___ at 6.15 tomorrow morning.", ["will leave", "leaves", "is leaving now", "left"], "leaves", "The present simple is used for fixed timetables and schedules, even about the future."),
  q("ps6", "Present Simple", "Error correction: 'Statistics shows that unemployment rise every year.'", ["...unemployment rises every year.", "...unemployment rose every year.", "...unemployment is rise every year.", "...unemployment risen every year."], "...unemployment rises every year.", "'Unemployment' is singular, so the present simple verb needs -s: 'rises'."),
  q("ps7", "Present Simple", "___ the government provide free healthcare in your country?", ["Do", "Does", "Is", "Has"], "Does", "'The government' is treated as singular here, so the auxiliary is 'does'."),
  q("ps8", "Present Simple", "I ___ that this policy will reduce pollution significantly.", ["am believing", "believe", "believes", "am believe"], "believe", "'Believe' is a state (non-continuous) verb, so the present simple is required."),
  q("ps9", "Present Simple", "Neither of the reports ___ a clear conclusion.", ["offer", "offers", "are offering", "have offer"], "offers", "'Neither of' + plural noun takes a singular present simple verb in formal writing."),
  q("ps10", "Present Simple", "If the data ___ reliable, the argument collapses.", ["isn't", "won't be", "hasn't", "doesn't"], "isn't", "In zero/first conditional 'if' clauses we use the present simple, never 'will'."),
  q("ps11", "Present Simple", "Choose the sentence with correct present simple usage for a general truth.", ["Renewable energy costs less than it did a decade ago.", "Renewable energy is costing less than it did a decade ago.", "Renewable energy cost less than it did a decade ago.", "Renewable energy has cost less than it did a decade ago."], "Renewable energy costs less than it did a decade ago.", "General present truths use the present simple with -s for uncountable singular subjects."),
];

export const presentContinuous: GrammarQuestion[] = [
  q("pc1", "Present Continuous", "Look! The examiner ___ at your answer sheet.", ["looks", "is looking", "look", "has looked"], "is looking", "Present continuous describes an action happening at this moment."),
  q("pc2", "Present Continuous", "They ___ a new library on campus this year.", ["build", "are building", "builds", "built"], "are building", "Present continuous is used for temporary projects happening around now."),
  q("pc3", "Present Continuous", "I ___ to the conference tomorrow at nine.", ["fly", "am flying", "will fly probably", "flew"], "am flying", "Present continuous expresses fixed personal arrangements in the near future."),
  q("pc4", "Present Continuous", "Fill in the blank: 'Why ___ you taking so many notes?'", ["do", "are", "is", "have"], "are", "Questions in the present continuous use 'be' + subject + -ing."),
  q("pc5", "Present Continuous", "Global temperatures ___ steadily, according to recent data.", ["rise", "are rising", "have rise", "rises"], "are rising", "Present continuous shows a developing trend or change in progress."),
  q("pc6", "Present Continuous", "Error correction: 'She is understanding the theory better now.'", ["She understands the theory better now.", "She is understand the theory better now.", "She understanding the theory better now.", "She has understanding the theory better now."], "She understands the theory better now.", "'Understand' is a state verb and is not normally used in continuous forms."),
  q("pc7", "Present Continuous", "He ___ complaining about the workload — it is very annoying.", ["always is", "is always", "always", "always has"], "is always", "'Be + always + -ing' expresses irritation; the adverb sits between 'be' and the -ing form."),
  q("pc8", "Present Continuous", "At the moment, fewer students ___ for arts degrees than before.", ["apply", "are applying", "applies", "applied"], "are applying", "'At the moment' signals an action in progress now, so the continuous is required."),
  q("pc9", "Present Continuous", "Choose the correct sentence.", ["The committee is currently reviewing the proposal.", "The committee currently reviewing the proposal.", "The committee is currently review the proposal.", "The committee currently is review the proposal."], "The committee is currently reviewing the proposal.", "Present continuous = be + verb-ing; 'currently' goes before the -ing form."),
  q("pc10", "Present Continuous", "We ___ not using the old laboratory while it is being repaired.", ["do", "are", "have", "were"], "are", "The negative present continuous is 'are not + -ing' for a temporary situation."),
  q("pc11", "Present Continuous", "The number of applicants ___ this term, which worries the faculty.", ["falls", "is falling", "fall", "have fallen"], "is falling", "A change in progress right now is expressed with the present continuous."),
];

export const presentPerfect: GrammarQuestion[] = [
  q("pp1", "Present Perfect", "I ___ this article three times already.", ["read", "have read", "am reading", "was reading"], "have read", "Present perfect with 'already' links a completed action to the present."),
  q("pp2", "Present Perfect", "She ___ in Tashkent since 2019.", ["lives", "has lived", "lived", "is living"], "has lived", "'Since + point in time' requires the present perfect."),
  q("pp3", "Present Perfect", "___ you ever taken an IELTS mock test?", ["Did", "Have", "Are", "Do"], "Have", "Life experience questions with 'ever' use the present perfect."),
  q("pp4", "Present Perfect", "Researchers ___ not yet published their findings.", ["did", "have", "are", "were"], "have", "'Not yet' pairs with the present perfect for something expected but unfinished."),
  q("pp5", "Present Perfect", "Choose the correct sentence.", ["Technology has changed education dramatically in recent years.", "Technology has change education dramatically in recent years.", "Technology have changed education dramatically in recent years.", "Technology changed education dramatically in recent years, so far."], "Technology has changed education dramatically in recent years.", "Present perfect = has/have + past participle, used for a period continuing to now."),
  q("pp6", "Present Perfect", "Error correction: 'I have finished my essay yesterday.'", ["I finished my essay yesterday.", "I have finish my essay yesterday.", "I had finished my essay yesterday, yesterday.", "I have been finishing my essay yesterday."], "I finished my essay yesterday.", "The present perfect cannot be used with a finished time expression such as 'yesterday'."),
  q("pp7", "Present Perfect", "This is the first time I ___ an academic presentation.", ["give", "have given", "gave", "was giving"], "have given", "'This is the first time' is followed by the present perfect."),
  q("pp8", "Present Perfect", "The government ___ recently introduced stricter emission limits.", ["has", "have been", "did", "is"], "has", "'Recently' with a present result takes the present perfect; 'government' is singular here."),
  q("pp9", "Present Perfect", "How long ___ she worked as a translator?", ["did", "has", "does", "is"], "has", "'How long' about an ongoing situation requires the present perfect."),
  q("pp10", "Present Perfect", "Hardly any progress ___ made on the issue so far.", ["was", "has been", "is", "had been"], "has been", "'So far' connects to the present, so the present perfect passive is correct."),
  q("pp11", "Present Perfect", "I can't submit the form because I ___ my password.", ["forget", "have forgotten", "forgot yesterday", "was forgetting"], "have forgotten", "A past action with a present consequence is expressed with the present perfect."),
];

export const presentPerfectContinuous: GrammarQuestion[] = [
  q("ppc1", "Present Perfect Continuous", "She ___ for the exam since early morning.", ["revises", "has been revising", "is revising", "revised"], "has been revising", "Present perfect continuous stresses the duration of an activity continuing to now."),
  q("ppc2", "Present Perfect Continuous", "How long ___ you been studying English?", ["did", "have", "are", "do"], "have", "The structure is 'have/has + been + -ing'."),
  q("ppc3", "Present Perfect Continuous", "My eyes hurt because I ___ at the screen for hours.", ["look", "have been looking", "looked", "am looking"], "have been looking", "The continuous form explains a present result caused by an extended activity."),
  q("ppc4", "Present Perfect Continuous", "Scientists ___ this phenomenon for over a decade.", ["have been investigating", "investigate", "are investigating", "investigated"], "have been investigating", "'For + duration' up to now with an ongoing activity takes the perfect continuous."),
  q("ppc5", "Present Perfect Continuous", "Error correction: 'He has been knowing the answer all along.'", ["He has known the answer all along.", "He has been know the answer all along.", "He is knowing the answer all along.", "He has being knowing the answer all along."], "He has known the answer all along.", "State verbs like 'know' use the present perfect simple, not the continuous."),
  q("ppc6", "Present Perfect Continuous", "The team ___ hard, but they still haven't met the deadline.", ["has been working", "has worked out", "works", "worked"], "has been working", "The perfect continuous highlights recent continuing effort with no completed result."),
  q("ppc7", "Present Perfect Continuous", "Choose the sentence that emphasises duration rather than result.", ["I have been writing my thesis for six months.", "I have written my thesis.", "I wrote my thesis.", "I write my thesis."], "I have been writing my thesis for six months.", "The perfect continuous emphasises how long an unfinished activity has lasted."),
  q("ppc8", "Present Perfect Continuous", "It ___ raining heavily all week, which has delayed construction.", ["is", "has been", "was", "had been"], "has been", "A situation lasting from the past into the present uses 'has been + -ing'."),
  q("ppc9", "Present Perfect Continuous", "Prices ___ steadily since the new tax was introduced.", ["have been increasing", "are increasing since", "increased", "increase"], "have been increasing", "'Since + past event' plus an ongoing trend takes the present perfect continuous."),
  q("ppc10", "Present Perfect Continuous", "They ___ waiting for the results for three weeks and are losing patience.", ["are", "have been", "were", "had"], "have been", "The activity started in the past, continues now, and has a present effect."),
  q("ppc11", "Present Perfect Continuous", "Fill in the blank: 'I'm exhausted — I ___ all day.'", ["have been travelling", "travel", "travelled", "am travelling"], "have been travelling", "A recent, extended activity explaining a present state takes the perfect continuous."),
];

export const pastSimple: GrammarQuestion[] = [
  q("psi1", "Past Simple", "The conference ___ place in Vienna last June.", ["takes", "took", "has taken", "was taking"], "took", "A completed action with a finished time reference uses the past simple."),
  q("psi2", "Past Simple", "She ___ not attend the seminar because of illness.", ["does", "did", "was", "had"], "did", "Past simple negatives use 'did not' + base verb."),
  q("psi3", "Past Simple", "When ___ the industrial revolution begin?", ["did", "does", "has", "was"], "did", "Past simple questions use 'did' + base form."),
  q("psi4", "Past Simple", "Error correction: 'Last year I have visited three European countries.'", ["Last year I visited three European countries.", "Last year I had visited three European countries.", "Last year I was visiting three European countries.", "Last year I visit three European countries."], "Last year I visited three European countries.", "Finished time expressions such as 'last year' require the past simple."),
  q("psi5", "Past Simple", "He ___ his degree in 2018 and started work immediately.", ["completes", "completed", "has completed", "was completing"], "completed", "Two sequential finished past events are both in the past simple."),
  q("psi6", "Past Simple", "Choose the correct past simple form: 'The council ___ the proposal.'", ["rejected", "rejects", "has rejected", "rejecting"], "rejected", "Regular past simple verbs add -ed."),
  q("psi7", "Past Simple", "I wish I ___ more time to prepare, but the notice was short.", ["have", "had", "will have", "having"], "had", "'I wish' about the present/past uses the past simple form 'had'."),
  q("psi8", "Past Simple", "They ___ to reach an agreement despite hours of discussion.", ["fail", "failed", "have failed", "were failing"], "failed", "A single completed past outcome is expressed with the past simple."),
  q("psi9", "Past Simple", "Fill in the blank: 'The results ___ surprising at the time.'", ["are", "were", "have been", "had"], "were", "The past simple of 'be' with a plural subject is 'were'."),
  q("psi10", "Past Simple", "It's time you ___ your revision schedule seriously.", ["take", "took", "will take", "taking"], "took", "'It's time' + past simple expresses a criticism about the present."),
  q("psi11", "Past Simple", "In 1990 the country ___ far less on education than it does today.", ["spent", "has spent", "spends", "was spent"], "spent", "A specific past year requires the past simple, contrasted with the present."),
];

export const pastContinuous: GrammarQuestion[] = [
  q("pco1", "Past Continuous", "I ___ my notes when the fire alarm rang.", ["reviewed", "was reviewing", "review", "have reviewed"], "was reviewing", "Past continuous shows a longer action interrupted by a short past action."),
  q("pco2", "Past Continuous", "While the students ___, the teacher marked essays.", ["worked", "were working", "have worked", "work"], "were working", "'While' + past continuous describes two simultaneous past activities."),
  q("pco3", "Past Continuous", "What ___ you doing at ten o'clock last night?", ["did", "were", "have", "are"], "were", "Questions about an action in progress at a past time use 'were + -ing'."),
  q("pco4", "Past Continuous", "At this time last year I ___ in a different city.", ["live", "was living", "have lived", "lived"], "was living", "A temporary situation around a past moment takes the past continuous."),
  q("pco5", "Past Continuous", "Error correction: 'He was belonging to the debate club then.'", ["He belonged to the debate club then.", "He was belong to the debate club then.", "He is belonging to the debate club then.", "He were belonging to the debate club then."], "He belonged to the debate club then.", "'Belong' is a state verb and is not used in continuous tenses."),
  q("pco6", "Past Continuous", "The economy ___ steadily when the crisis suddenly hit.", ["grew", "was growing", "has grown", "grows"], "was growing", "The background trend is in the past continuous; the sudden event is past simple."),
  q("pco7", "Past Continuous", "Choose the correct sentence.", ["They were discussing the data when the power failed.", "They discussed the data when the power was failing.", "They were discuss the data when the power failed.", "They discussing the data when the power failed."], "They were discussing the data when the power failed.", "Longer background action = past continuous; interrupting event = past simple."),
  q("pco8", "Past Continuous", "I ___ not paying attention, so I missed the instructions.", ["did", "was", "have", "am"], "was", "The negative past continuous is 'was not + -ing'."),
  q("pco9", "Past Continuous", "She kept apologising because she ___ constantly interrupting.", ["was", "did", "has been", "is"], "was", "'Was always/constantly + -ing' describes a repeated, irritating past habit."),
  q("pco10", "Past Continuous", "Fill in the blank: 'The sun ___ brightly as the ceremony began.'", ["shone but stopped", "was shining", "shines", "has shone"], "was shining", "Past continuous sets the scene for a past event."),
  q("pco11", "Past Continuous", "While I ___ for the bus, I revised twenty new words.", ["waited and waiting", "was waiting", "have waited", "wait"], "was waiting", "'While' introduces the ongoing action, so the past continuous is required."),
];

export const pastPerfect: GrammarQuestion[] = [
  q("ppf1", "Past Perfect", "By the time we arrived, the lecture ___.", ["started", "had started", "has started", "starts"], "had started", "Past perfect marks the earlier of two past events."),
  q("ppf2", "Past Perfect", "She ___ never seen such detailed statistics before that project.", ["has", "had", "was", "did"], "had", "'Before' a past reference point requires 'had + past participle'."),
  q("ppf3", "Past Perfect", "After he ___ the data, he wrote the report.", ["analysed", "had analysed", "has analysed", "was analysing"], "had analysed", "The completed earlier action uses the past perfect."),
  q("ppf4", "Past Perfect", "Error correction: 'When I arrived, he already left.'", ["When I arrived, he had already left.", "When I arrived, he has already left.", "When I arrived, he was already left.", "When I arrived, he already had leaving."], "When I arrived, he had already left.", "The earlier past action needs the past perfect: 'had already left'."),
  q("ppf5", "Past Perfect", "I didn't recognise the campus because it ___ so much.", ["changed", "had changed", "has changed", "was changing"], "had changed", "The change happened before the past moment of not recognising it."),
  q("ppf6", "Past Perfect", "If she ___ harder, she would have achieved band 8.", ["studied", "had studied", "has studied", "would study"], "had studied", "Third conditional 'if' clauses use the past perfect."),
  q("ppf7", "Past Perfect", "Choose the correct sentence.", ["The train had left before we reached the station.", "The train has left before we reached the station.", "The train left before we had reach the station.", "The train was left before we reached the station."], "The train had left before we reached the station.", "The first past event takes the past perfect; the later one the past simple."),
  q("ppf8", "Past Perfect", "He said he ___ the assignment the previous week.", ["submits", "had submitted", "has submitted", "submitting"], "had submitted", "In reported speech, a past simple original becomes the past perfect."),
  q("ppf9", "Past Perfect", "It was the most challenging test I ___ ever taken.", ["have", "had", "was", "did"], "had", "Superlative + experience before a past moment uses the past perfect."),
  q("ppf10", "Past Perfect", "Hardly ___ the results been announced when protests began.", ["have", "had", "did", "were"], "had", "'Hardly had + subject + past participle' is a past perfect inversion structure."),
  q("ppf11", "Past Perfect", "She wished she ___ the earlier flight.", ["took", "had taken", "has taken", "would take"], "had taken", "'Wish' about regret in the past uses the past perfect."),
];

export const pastPerfectContinuous: GrammarQuestion[] = [
  q("ppcc1", "Past Perfect Continuous", "He ___ for two hours before the examiner arrived.", ["waited", "had been waiting", "has been waiting", "was waiting"], "had been waiting", "Past perfect continuous shows duration before another past event."),
  q("ppcc2", "Past Perfect Continuous", "They were tired because they ___ all night.", ["studied", "had been studying", "have been studying", "were studying"], "had been studying", "It explains a past state caused by an earlier extended activity."),
  q("ppcc3", "Past Perfect Continuous", "How long ___ she been teaching before she retired?", ["has", "had", "did", "was"], "had", "The structure is 'had + been + -ing' for duration up to a past point."),
  q("ppcc4", "Past Perfect Continuous", "The road was wet because it ___.", ["had been raining", "has been raining", "rained heavily now", "is raining"], "had been raining", "An earlier ongoing activity explains the past result."),
  q("ppcc5", "Past Perfect Continuous", "Error correction: 'She had been owning the shop for ten years before selling it.'", ["She had owned the shop for ten years before selling it.", "She had been own the shop for ten years.", "She has been owning the shop for ten years.", "She was owning the shop for ten years."], "She had owned the shop for ten years before selling it.", "'Own' is a state verb, so the perfect simple is used instead of the continuous."),
  q("ppcc6", "Past Perfect Continuous", "Researchers ___ the samples for months before they found the pattern.", ["had been testing", "have been testing", "tested once", "test"], "had been testing", "Long preparatory activity before a past discovery takes this tense."),
  q("ppcc7", "Past Perfect Continuous", "Choose the correct sentence.", ["I had been living abroad for a year when the pandemic started.", "I have been living abroad for a year when the pandemic started.", "I had been live abroad for a year when the pandemic started.", "I was been living abroad when the pandemic started."], "I had been living abroad for a year when the pandemic started.", "'Had been + -ing' plus 'for + duration' precedes a past event."),
  q("ppcc8", "Past Perfect Continuous", "The company ___ losing money for years before it finally closed.", ["has been", "had been", "was", "is"], "had been", "The situation continued up to the later past event."),
  q("ppcc9", "Past Perfect Continuous", "By 2015 they ___ campaigning for reform for a decade.", ["had been", "have been", "were", "are"], "had been", "'By + past year' with duration requires the past perfect continuous."),
  q("ppcc10", "Past Perfect Continuous", "His voice was hoarse; he ___ all afternoon.", ["had been presenting", "presented once", "has presented", "presents"], "had been presenting", "The extended earlier activity explains the past physical result."),
  q("ppcc11", "Past Perfect Continuous", "I ___ hoping for better marks, so the results disappointed me.", ["had been", "have been", "am", "did"], "had been", "The hope existed continuously before the past disappointment."),
];

export const futureSimple: GrammarQuestion[] = [
  q("fs1", "Future Simple", "I think technology ___ solve many of these problems.", ["will", "is", "does", "has"], "will", "'Will' expresses a prediction or opinion about the future."),
  q("fs2", "Future Simple", "Don't worry — I ___ help you with your writing task.", ["am helping", "will help", "help", "helped"], "will help", "'Will' is used for spontaneous offers and decisions."),
  q("fs3", "Future Simple", "The results ___ be published next month.", ["will", "are going", "have", "would"], "will", "'Will + base verb' states a future fact."),
  q("fs4", "Future Simple", "If it rains tomorrow, we ___ the trip.", ["cancel", "will cancel", "cancelled", "are cancel"], "will cancel", "First conditional: present simple in the 'if' clause, 'will' in the main clause."),
  q("fs5", "Future Simple", "Error correction: 'I think it will to improve soon.'", ["I think it will improve soon.", "I think it will improving soon.", "I think it will improved soon.", "I think it wills improve soon."], "I think it will improve soon.", "'Will' is followed by the bare infinitive, without 'to'."),
  q("fs6", "Future Simple", "Look at those clouds — it ___ rain.", ["will", "is going to", "shall", "would"], "is going to", "'Be going to' is used for predictions based on present evidence."),
  q("fs7", "Future Simple", "___ I open the window for you?", ["Shall", "Will", "Do", "Am"], "Shall", "'Shall I' is the standard form for offers and suggestions."),
  q("fs8", "Future Simple", "Experts predict that sea levels ___ continue to rise.", ["will", "are", "have", "were"], "will", "Predictions in academic writing typically use 'will'."),
  q("fs9", "Future Simple", "I promise I ___ tell anyone about the results.", ["won't", "don't", "am not", "haven't"], "won't", "'Won't' is the negative of 'will', used here for a promise."),
  q("fs10", "Future Simple", "Choose the correct sentence.", ["She will probably apply for a scholarship.", "She probably will to apply for a scholarship.", "She will probably applies for a scholarship.", "She probably applying for a scholarship."], "She will probably apply for a scholarship.", "'Probably' comes after 'will', which is followed by the base verb."),
  q("fs11", "Future Simple", "When you arrive, I ___ waiting for you at the entrance — but the plan may change.", ["will", "will be", "am", "have"], "will be", "'Will be + -ing' is needed because the action is in progress at that future moment."),
];

export const futureContinuous: GrammarQuestion[] = [
  q("fc1", "Future Continuous", "This time tomorrow I ___ my speaking test.", ["will take", "will be taking", "take", "have taken"], "will be taking", "Future continuous describes an action in progress at a future moment."),
  q("fc2", "Future Continuous", "Don't call at eight — we ___ dinner then.", ["will have", "will be having", "have", "had"], "will be having", "The action will be in progress at that specific future time."),
  q("fc3", "Future Continuous", "What ___ you be doing at this time next week?", ["will", "do", "are", "have"], "will", "The structure is 'will + be + -ing' in questions too."),
  q("fc4", "Future Continuous", "Error correction: 'I will be finish the essay at 9 p.m.'", ["I will be finishing the essay at 9 p.m.", "I will be finished the essay at 9 p.m.", "I will being finish the essay at 9 p.m.", "I am will finishing the essay at 9 p.m."], "I will be finishing the essay at 9 p.m.", "Future continuous requires 'be' + the -ing form."),
  q("fc5", "Future Continuous", "By the summer, more students ___ using online resources than textbooks.", ["will be", "will have", "are", "were"], "will be", "An ongoing future trend is expressed with the future continuous."),
  q("fc6", "Future Continuous", "I ___ passing your office later, so I can drop the papers off.", ["will be", "will have", "am", "was"], "will be", "Future continuous can describe an expected future arrangement."),
  q("fc7", "Future Continuous", "Choose the correct sentence.", ["The committee will be meeting all morning.", "The committee will meeting all morning.", "The committee will be meet all morning.", "The committee will been meeting all morning."], "The committee will be meeting all morning.", "'Will be + -ing' is the only correct future continuous form."),
  q("fc8", "Future Continuous", "She ___ working here next year; she has accepted another post.", ["won't be", "won't have", "isn't", "hasn't"], "won't be", "The negative future continuous is 'will not be + -ing'."),
  q("fc9", "Future Continuous", "While you ___ revising, I'll prepare the listening materials.", ["will be", "will have", "are being", "have been"], "will be", "Two simultaneous future actions: the longer one takes the future continuous."),
  q("fc10", "Future Continuous", "In ten years, people ___ commuting far less than today.", ["will be", "will been", "are", "have been"], "will be", "A predicted future situation in progress uses the future continuous."),
  q("fc11", "Future Continuous", "Fill in the blank: 'At midnight the candidates ___ still ___.'", ["will / write", "will be / writing", "are / writing", "will have / written"], "will be / writing", "Future continuous = will be + -ing, with 'still' between 'be' and the verb."),
];

export const futurePerfect: GrammarQuestion[] = [
  q("fp1", "Future Perfect", "By 2030, the city ___ its emissions by half.", ["will reduce", "will have reduced", "reduces", "had reduced"], "will have reduced", "Future perfect describes something completed before a future point."),
  q("fp2", "Future Perfect", "By the time you return, I ___ the report.", ["will finish", "will have finished", "finish", "have finished"], "will have finished", "'By the time' + future reference requires 'will have + past participle'."),
  q("fp3", "Future Perfect", "___ they have completed the building by December?", ["Will", "Do", "Are", "Have"], "Will", "Future perfect questions begin with 'will + subject + have + participle'."),
  q("fp4", "Future Perfect", "Error correction: 'By Friday I will have wrote four essays.'", ["By Friday I will have written four essays.", "By Friday I will have write four essays.", "By Friday I will wrote four essays.", "By Friday I will having written four essays."], "By Friday I will have written four essays.", "The future perfect uses the past participle 'written', not 'wrote'."),
  q("fp5", "Future Perfect", "In two months she ___ enough money for the course fees.", ["will have saved", "will save up until", "saves", "had saved"], "will have saved", "The action will be complete before that future moment."),
  q("fp6", "Future Perfect", "By next term, the university ___ its new syllabus.", ["will have introduced", "will introducing", "introduces", "has introduce"], "will have introduced", "Completion before a stated future time takes the future perfect."),
  q("fp7", "Future Perfect", "Choose the correct sentence.", ["They will have left before the storm arrives.", "They will leave before the storm will arrive.", "They will have leave before the storm arrives.", "They have left before the storm arrives."], "They will have left before the storm arrives.", "Future perfect + present simple in the time clause is the correct pattern."),
  q("fp8", "Future Perfect", "I ___ finished by then, so please don't wait.", ["won't have", "won't", "haven't", "didn't have"], "won't have", "The negative future perfect is 'will not have + past participle'."),
  q("fp9", "Future Perfect", "By the end of the decade, most cars ___ electric.", ["will have become", "will became", "become", "have become"], "will have become", "Completion by a future deadline requires the future perfect."),
  q("fp10", "Future Perfect", "Fill in the blank: 'By June, we ___ all four IELTS modules at least once.'", ["will have practised", "will practise", "practise", "had practised"], "will have practised", "'By June' signals completion before a future point."),
  q("fp11", "Future Perfect", "The delegates ___ voted by the time the session closes.", ["will have", "will", "are", "had"], "will have", "'By the time' clause requires the future perfect in the main clause."),
];

export const futurePerfectContinuous: GrammarQuestion[] = [
  q("fpc1", "Future Perfect Continuous", "By July I ___ studying here for two years.", ["will be", "will have been", "have been", "am"], "will have been", "Future perfect continuous shows duration up to a future point."),
  q("fpc2", "Future Perfect Continuous", "Next month she ___ working on the project for a year.", ["will have been", "will be", "has been", "was"], "will have been", "The structure is 'will have been + -ing' with a duration."),
  q("fpc3", "Future Perfect Continuous", "How long ___ you have been teaching by the end of 2030?", ["will", "do", "have", "are"], "will", "The full form is 'will you have been + -ing'."),
  q("fpc4", "Future Perfect Continuous", "Error correction: 'By then I will have been work here for a decade.'", ["By then I will have been working here for a decade.", "By then I will have been worked here for a decade.", "By then I will been working here for a decade.", "By then I have been working here for a decade."], "By then I will have been working here for a decade.", "The tense requires 'will have been' + the -ing form."),
  q("fpc5", "Future Perfect Continuous", "By the time the results arrive, we ___ waiting for six weeks.", ["will have been", "will be", "have been", "had been"], "will have been", "Duration continuing up to a future event takes this tense."),
  q("fpc6", "Future Perfect Continuous", "In 2035 the observatory ___ collecting data for fifty years.", ["will have been", "will be", "has been", "was"], "will have been", "A long ongoing activity measured to a future date uses the future perfect continuous."),
  q("fpc7", "Future Perfect Continuous", "Choose the correct sentence.", ["By 6 p.m. they will have been negotiating for eight hours.", "By 6 p.m. they will been negotiating for eight hours.", "By 6 p.m. they will have negotiating for eight hours.", "By 6 p.m. they have been negotiating for eight hours."], "By 6 p.m. they will have been negotiating for eight hours.", "'Will have been + -ing' expresses duration up to a future deadline."),
  q("fpc8", "Future Perfect Continuous", "She ___ commuting for three hours a day by the end of the term, unless she moves.", ["will have been", "will have", "is", "had been"], "will have been", "The activity continues repeatedly up to a future point."),
  q("fpc9", "Future Perfect Continuous", "Which tense emphasises duration up to a future moment?", ["will have been living", "will have lived", "will live", "will be living"], "will have been living", "Only the future perfect continuous stresses the length of the activity."),
  q("fpc10", "Future Perfect Continuous", "By December, the volunteers ___ the programme for a full year.", ["will have been running", "will have run out", "run", "were running"], "will have been running", "Continuous duration up to a future date is expressed with 'will have been + -ing'."),
  q("fpc11", "Future Perfect Continuous", "They ___ been travelling for 20 hours by the time they land.", ["will have", "will", "have", "had"], "will have", "The complete form is 'will have been travelling'."),
];
