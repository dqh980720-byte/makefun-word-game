// WORDWEAVE's dictionary: common English words, 3 to 8 letters, written for this game.
// The board is seeded from these words, and a guess only scores when it is one of them.
export const WORDS = new Set([
  // 3 letters
  'ace','act','add','age','ago','aid','aim','air','all','and','ant','ape','apt','arc','are','arm','art','ash','ask','ate','awe','axe',
  'bad','bag','ban','bar','bat','bay','bed','bee','beg','bet','bib','big','bit','bow','box','boy','bud','bug','bun','bus','but','buy',
  'cab','can','cap','car','cat','cod','cog','cop','cow','coy','cry','cub','cue','cup','cut',
  'dab','dad','dam','day','den','dew','did','die','dig','dim','dip','doc','dog','dot','dry','due','dug',
  'ear','eat','egg','ego','elf','elm','end','era','eve','eye',
  'fan','far','fat','fed','fee','few','fit','fix','flu','fly','fog','for','fun','fur',
  'gap','gas','gem','get','gig','gin','got','gum','gun','gut','guy',
  'ham','has','hat','hay','hen','her','hey','hid','him','hip','his','hit','hog','hop','hot','how','hub','hue','hug','hut',
  'ice','ill','ink','inn','ion','its',
  'jam','jar','jaw','jet','job','jog','joy','jug','jut',
  'keg','ken','key','kid','kin','kit',
  'lab','lad','lag','lam','lap','law','lay','leg','let','lid','lie','lip','lit','log','lot','low',
  'mad','man','map','mar','mat','may','men','met','mix','mom','mud','mug',
  'nap','net','new','nil','nod','nor','not','now','nut',
  'oak','oar','oat','odd','off','oil','old','one','opt','orb','ore','our','out','owl','own',
  'pad','pal','pan','pat','paw','pay','pea','pen','per','pet','pie','pig','pin','pit','ply','pod','pop','pot','pro','pry','pub','pun','pup','put',
  'rag','ram','ran','rap','rat','raw','ray','red','rib','rid','rig','rim','rip','rob','rod','rot','row','rub','rug','rum','run','rut',
  'sad','sap','sat','saw','say','sea','see','set','sew','she','shy','sin','sip','sir','sit','six','ski','sky','sob','sod','son','sow','soy','spa','spy','sty','sub','sue','sum','sun',
  'tab','tag','tan','tap','tar','tea','ten','the','tie','tin','tip','toe','ton','top','tow','toy','try','tub','tug','two',
  'use',
  'van','vat','vet','via','vow',
  'war','was','wax','way','web','wet','who','why','wig','win','wit','wok','won','woo',
  'yak','yam','yap','yaw','yep','yes','yet','you',
  'zip','zoo',
]);
// 4 letters
for (const w of ('able acid acre aged aide airy aloe also alto alum amen amid ammo anew ante anti apex area arid army atom aunt auto avid away axle ' +
' baby back bake bald bale ball band bang bank bare bark barn base bash bath beam bean bear beat beef been beer bell belt bend bent best beta bias bike bill bind bird bite bite ' +
' blot blow blue boar boat body boil bold bolt bomb bond bone book boost boot born borrow boss both bottle bottom bought bounce bound bowl brain branch brave bread break breath breeze brick bride bridge brief bright bring broad broke bronze brook broom brother brown brush bubble bucket budget build bulk bullet bunch burden burn burst bury bush busy butter button buyer buzz ' +
' cabin cable cake call calm camera camp canal cancel cancer candy capital captain carbon card care career careful carpet carry cart case cash cast catch cattle cause cease ceiling cell cent center century certain chain chair chalk chance change chaos chapter charge charity chart chase cheap check cheese chef chest chicken chief child chip choice choose church circle citizen city civil claim class clause clean clear clerk clever click client climate climb clinic clock close cloth cloud club clue coach coal coast coat code coffee coin cold collapse colleague collect college color column combat combine come comedy comfort comic command comment common company compare compete complete complex compose compound computer concept concern concert conclude condition conduct conference confidence confirm conflict congress connect consider consist constant construct consult contact contain content contest context control convert cook cool cope copy core corn correct cost cotton couch could count county couple course court cousin cover crack craft crash crazy cream create credit creek crew crime crisis criteria critic crop cross crowd crucial cruel cruise crush cry cultural culture cup cure curious current curtain curve custom cut cycle ' +
' daily damage dance danger dare dark data date daughter dawn day dead deal dear death debate debt decade decide decision deep deer defeat defend define degree delay deliver demand democracy dentist deny depart depend deposit deputy derive describe desert design desk despite detail detect determine develop device devote diagram dial diamond diary die diet differ difficult dig digital dimension dinner direct dirt dirty disagree discover discuss disease disk dismiss display distance distinct district divide doctor dog dollar domain door dose dot double doubt down dozen draft drag drama draw dream dress drift drill drink drive driver drop drug drum dry duck due dull dump during dust duty').split(' ')) if (w) WORDS.add(w);
// 5 to 8 letters, E to M
for (const w of ('each eager eagle early earn earth ease east easy echo edge edit editor educate effect effort either elastic elder elect element elephant elite else email embrace emerge emotion employ empty enable enemy energy engage engine enjoy enough ensure enter entire entry equal equip error escape essay essential estate estimate ethics even evening event every evidence exact exam example exceed except exchange excite excuse exercise exist exit expand expect expense expert explain explode export expose express extend extra ' +
' face fact factor fail fair faith fall false familiar family famous fancy farm fashion fast fate father fault favor fear feather feature feed feel fellow female fence fever fiction field fierce fight figure file fill film final finance find fine finger finish fire firm first fish flag flame flash flat flavor fleet flesh flight float flood floor flour flow fluid focus fold folk follow food fool foot force foreign forest forget form formal former forth fortune forward found frame free freeze frequent fresh friend frog front frost fruit fuel full fund funny future ' +
' gain game gap garden gather gear gender gene general gentle ghost giant gift girl give glad glass global glory glove goal goat god gold golf good govern grab grace grade grain grand grant grape graph grasp grass grateful grave gray great green greet grief grin grip grocery ground group grow growth guard guess guest guide guilty guitar ' +
' habit hair half hall hand handle hang happen happy hard harm harvest hate have hazard head health hear heart heat heavy hello help here hero hidden high hill hint hire history hit hockey hold hole holiday holy home honest honey honor hook hope horizon horn horse hospital host hotel hour house however huge human humor hunt hurry hurt husband ' +
' icon idea ideal identify ignore image imagine impact imply import improve inch income indeed index indoor industry infant infect inform initial injury inner input insect inside insist inspect inspire install instance instead instrument insult insurance intact intake integer intend intense intent interest internal internet interpret interrupt interview into introduce invent invest invite involve iron island issue item itself ' +
' jacket jazz jeans jewel join joint joke joy judge juice jump junior jury just ' +
' keen keep kick kill kind king kiss kitchen knee knife knock know ' +
' label labor lack lady lake lamp land lane language large last late laugh launch law layer lazy lead leader leaf league lean learn least leather leave lecture left legal legend lemon lend length lens less lesson letter level library license life lift light like likely limb limit line link lion liquid list listen little live load loan local locate lock long look loose lose loss loud love low loyal luck lunch lung ' +
' machine magazine magic mail main major make male mall manage manner manual many march mark market marriage married marry mask mass master match mate math matter maybe mayor meal mean meanwhile measure meat media medical meet member memory mental mention menu mere mess metal method middle might mild mile milk mill mind mine minor minute mirror miss mission mistake mix mode model modern modest moment money monitor monkey month mood moon moral morning most mother motion motor mount mouse mouth move movie much multiple muscle museum music must mutual myself').split(' ')) if (w) WORDS.add(w);
// 5 to 8 letters, N to Z
for (const w of ('nail name narrow nation native natural nature near neat necessary neck need negative neighbor neither nerve net network neutral never news next nice night noble noise none normal north nose note nothing notice notion novel now nuclear number nurse ' +
' obey object observe obtain obvious occasion occur ocean offer office often oil old once one only onto open operate opinion oppose option orange order organ origin other ought our outcome outer output outside oven over own owner ' +
' pace pack page pain paint pair pale panel panic paper parade parent park part party pass past path patient pattern pay peace peak peer pen pencil people pepper perfect perform perhaps period person pet phase phone photo phrase physical piano pick picture piece pill pilot pink pipe pitch pity place plain plan plane planet plant plastic plate play player pleasant please pleasure plenty plot plus pocket poem poet point pole police policy pond pool poor popular pore port pose position positive possess post pound pour powder power practice praise pray precise predict prefer prepare present president press pressure pretty prevent price pride priest prime print prior prison private prize problem proceed process produce product profile profit program progress project promise prompt proper protect proud prove provide public pull pulse pump punch pupil pure purple purpose pursue push ' +
' quality quantity quarter queen question quick quiet quit quite ' +
' race radio rail rain raise range rank rapid rare rate rather raw reach react read ready real reality realize really reason rebel recall receive recent recipe record recover red reduce refer reflect reform refuse regard region regret regular reject relate relax release relevant relief rely remain remark remember remind remote remove rent repair repeat replace reply report represent request require rescue research reserve resist resolve resort resource respect respond rest result retire return reveal revenue review reward rice rich ride right ring rise risk river road rock role roll roof room root rope rough round route row royal rub rude rug ruin rule run rural rush ' +
' safe sail salad sale salt same sample sand satisfy sauce save scale scan scandal scar scare scene schedule scheme school science scope score scout scrap screen screw script sea seal search season seat second secret section sector secure seed seek seem segment seize select sell send senior sense sentence separate series serious serve session settle seven severe shade shake shall shame shape share sharp sheep sheet shelf shell shelter shift shine ship shirt shock shoe shoot shop shore short shot should shoulder shout show shower shut sick side sigh sight sign signal silence silly silver similar simple since sing single sink sister sit site situation six size skill skin skirt sky slave sleep slice slide slight slim slip slope slow small smart smell smile smoke smooth snake snap snow soap social society sock soft soil solar soldier solid solution solve some song soon sorry sort soul sound soup source south space spare speak special speech speed spell spend sphere spin spirit split spoil spoke sponsor spoon sport spot spray spread spring square stable stage stair stand standard star stare start state station stay steady steal steam steel steep stem step stick still stir stock stomach stone stop store storm story stove straight strange strategy stream street stress stretch strict strike string strip stroke strong struggle student studio study stuff stupid style subject submit subtle suburb succeed such sudden suffer sugar suggest suit summer sun super supply support suppose sure surface surgery surprise surround survey survive suspect sustain swallow swear sweat sweep sweet swim swing switch symbol symptom system ' +
' table tackle tail take tale talk tall tank tap tape target task taste tax teach team tear technical technique tell temper temple tend tennis tension term test text than thank that their theme then theory therapy there therefore these thick thin thing think third this those though thought thousand threat three throat through throw thumb ticket tide tie tight time tiny tip tire title toast today toe together toilet tomato tomorrow ton tone tongue tonight too tool tooth top topic total touch tough tour toward towel tower town toy trace track trade traffic trail train transfer trap travel tray tread treat tree trend trial tribe trick trip troop trouble truck true truly trust truth try tube tune tunnel turn twice twin two type ' +
' ugly ultimate unable uncle under unfair uniform union unique unit united universe unknown unless until upon upper upset urban urge use used useful usual ' +
' vacation valid valley value various vary vast vegetable vehicle venture verb version very vessel veteran victim victory video view village vine violent virtual virus visible vision visit visual vital vivid voice volume vote voyage ' +
' wage wait wake walk wall wander want war warm warn wash waste watch water wave way weak wealth weapon wear weather weave web wedding week weird welcome well west wet whale what wheat wheel when where whether which while whip whisper white who whole whom whose why wide wife wild will win wind window wine wing winner winter wipe wire wise wish with within without witness wolf woman wonder wood wool word work world worry worth would wound wrap write writer wrong ' +
' yard year yellow yes yesterday yet yield you young your youth ' +
' zero zone').split(' ')) if (w) WORDS.add(w);

// Letter values, Scrabble-style: rare letters pay more, and gold tiles double them.
export const LETTER_VALUE = {
  a: 1, b: 3, c: 3, d: 2, e: 1, f: 4, g: 2, h: 4, i: 1, j: 8, k: 5, l: 1, m: 3,
  n: 1, o: 1, p: 3, q: 10, r: 1, s: 1, t: 1, u: 1, v: 4, w: 4, x: 8, y: 4, z: 10,
};

// The letter bag: how often each letter is drawn, Scrabble-style counts.
const BAG = 'aaaaaaaaabbccddddeeeeeeeeeeeeffggghhiiiiiiiiijkllllmmnnnnnnooooooooppqrrrrrrssssttttttuuuuvvwwxyyz';
export function drawLetter(random) {
  return BAG[Math.floor(random() * BAG.length)];
}

// Every prefix of every word, so the board search can prune dead paths early.
export const PREFIXES = new Set();
for (const word of WORDS) {
  for (let end = 1; end < word.length; end += 1) PREFIXES.add(word.slice(0, end));
}
export const BY_LENGTH = [...WORDS].sort((a, b) => b.length - a.length);
