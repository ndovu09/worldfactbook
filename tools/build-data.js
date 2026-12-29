// Builds data.js (in the folder above this one) from orig.json plus the checked tables below.
// Run from the top folder of the project: node tools/build-data.js
const fs = require('fs');
const orig = JSON.parse(fs.readFileSync(__dirname + '/orig.json', 'utf8'));

const ISO = {"Afghanistan":"AF","Albania":"AL","Algeria":"DZ","Andorra":"AD","Angola":"AO","Antigua & Barb.":"AG","Argentina":"AR","Armenia":"AM","Australia":"AU","Austria":"AT","Azerbaijan":"AZ","Bahamas":"BS","Bahrain":"BH","Bangladesh":"BD","Barbados":"BB","Belarus":"BY","Belgium":"BE","Belize":"BZ","Benin":"BJ","Bhutan":"BT","Bolivia":"BO","Bosnia & Herz.":"BA","Botswana":"BW","Brazil":"BR","Brunei":"BN","Bulgaria":"BG","Burkina Faso":"BF","Burundi":"BI","Cabo Verde":"CV","Cambodia":"KH","Cameroon":"CM","Canada":"CA","Cent. Afr. Rep.":"CF","Chad":"TD","Chile":"CL","China":"CN","Colombia":"CO","Comoros":"KM","Congo (Dem. Rep.)":"CD","Congo (Rep.)":"CG","Costa Rica":"CR","Croatia":"HR","Cuba":"CU","Cyprus":"CY","Czechia":"CZ","Denmark":"DK","Djibouti":"DJ","Dominica":"DM","Dominican Rep.":"DO","East Timor":"TL","Ecuador":"EC","Egypt":"EG","El Salvador":"SV","Eq. Guinea":"GQ","Eritrea":"ER","Estonia":"EE","Eswatini":"SZ","Ethiopia":"ET","Fiji":"FJ","Finland":"FI","France":"FR","Gabon":"GA","Gambia":"GM","Georgia":"GE","Germany":"DE","Ghana":"GH","Greece":"GR","Grenada":"GD","Guatemala":"GT","Guinea":"GN","Guinea-Bissau":"GW","Guyana":"GY","Haiti":"HT","Holy See":"VA","Honduras":"HN","Hungary":"HU","Iceland":"IS","India":"IN","Indonesia":"ID","Iran":"IR","Iraq":"IQ","Ireland":"IE","Israel":"IL","Italy":"IT","Ivory Coast":"CI","Jamaica":"JM","Japan":"JP","Jordan":"JO","Kazakhstan":"KZ","Kenya":"KE","Kiribati":"KI","Kuwait":"KW","Kyrgyzstan":"KG","Laos":"LA","Latvia":"LV","Lebanon":"LB","Lesotho":"LS","Liberia":"LR","Libya":"LY","Liechtenstein":"LI","Lithuania":"LT","Luxembourg":"LU","Madagascar":"MG","Malawi":"MW","Malaysia":"MY","Maldives":"MV","Mali":"ML","Malta":"MT","Marshall Is.":"MH","Mauritania":"MR","Mauritius":"MU","Mexico":"MX","Micronesia":"FM","Moldova":"MD","Monaco":"MC","Mongolia":"MN","Montenegro":"ME","Morocco":"MA","Mozambique":"MZ","Myanmar":"MM","Namibia":"NA","Nauru":"NR","Nepal":"NP","Netherlands":"NL","New Zealand":"NZ","Nicaragua":"NI","Niger":"NE","Nigeria":"NG","North Korea":"KP","N. Macedonia":"MK","Norway":"NO","Oman":"OM","Pakistan":"PK","Palau":"PW","Palestine":"PS","Panama":"PA","Papua NG":"PG","Paraguay":"PY","Peru":"PE","Philippines":"PH","Poland":"PL","Portugal":"PT","Qatar":"QA","Romania":"RO","Russia":"RU","Rwanda":"RW","Samoa":"WS","San Marino":"SM","Sao Tome":"ST","Saudi Arabia":"SA","Senegal":"SN","Serbia":"RS","Seychelles":"SC","Sierra Leone":"SL","Singapore":"SG","Slovakia":"SK","Slovenia":"SI","Solomon Is.":"SB","Somalia":"SO","South Africa":"ZA","South Korea":"KR","South Sudan":"SS","Spain":"ES","Sri Lanka":"LK","St. Kitts & Nevis":"KN","St. Lucia":"LC","St. Vincent":"VC","Sudan":"SD","Suriname":"SR","Sweden":"SE","Switzerland":"CH","Syria":"SY","Tajikistan":"TJ","Tanzania":"TZ","Thailand":"TH","Togo":"TG","Tonga":"TO","Trinidad & Tob.":"TT","Tunisia":"TN","Turkey":"TR","Turkmenistan":"TM","Tuvalu":"TV","UAE":"AE","Uganda":"UG","Ukraine":"UA","United Kingdom":"GB","United States":"US","Uruguay":"UY","Uzbekistan":"UZ","Vanuatu":"VU","Venezuela":"VE","Vietnam":"VN","Yemen":"YE","Zambia":"ZM","Zimbabwe":"ZW"};

const EU27 = 'AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE'.split(' ');

// Transparency International CPI 2025 (0 = highly corrupt, 100 = very clean)
const CPI = Object.fromEntries('DK89 FI88 SG84 NZ81 NO81 SE80 CH80 LU78 NL78 DE77 IS77 AU76 EE76 IE76 CA75 UY73 BT71 JP71 GB70 AT69 BE69 AE69 BB68 SC68 FR66 LT65 BS64 US64 BN63 CL63 VC63 KR63 CV62 IL62 DM60 LV60 CZ59 LC59 BW58 QA58 RW58 SI58 SA57 CR56 GD56 PT56 CY55 FJ55 ES55 IT53 PL52 MY52 OM52 BH50 GE50 GR50 JO50 MT49 MU48 SK48 HR47 VU47 AM46 KW46 ME46 NA46 SN46 BJ45 RO45 ST45 JM44 SB44 TL44 CN43 GH43 CI43 MD42 ZA41 TT41 VN41 BG40 BF40 CU40 GY40 HU40 MK40 TZ40 AL39 IN39 MV39 MA39 TN39 ET38 KZ38 SR38 CO37 DO37 GM37 LS37 ZM37 AR36 BZ36 UA36 BR35 LK35 DZ34 BA34 ID34 LA34 MW34 NP34 SL34 EC33 PA33 RS33 TH33 AO32 SV32 PH32 TG32 BY31 DJ31 MN31 NE31 TR31 UZ31 AZ30 EG30 KE30 MR30 PE30 GA29 BO28 IQ28 LR28 ML28 PK28 MX27 CM26 GT26 GN26 KG26 NG26 PG26 MG25 UG25 BD24 CF24 PY24 CG23 SZ23 IR23 LB23 TD22 HN22 RU22 ZW22 GW21 MZ21 KH20 KM20 CD20 TJ19 BI17 TM17 AF16 HT16 MM16 GQ15 KP15 SY15 NI14 SD14 ER13 LY13 YE13 VE10 SO9 SS9'
  .split(' ').map(s => [s.slice(0, 2), +s.slice(2)]));

// Heads of state / government, as of 27 Nov 2026 (Wikipedia list of current heads of state and government,
// with surprising changes cross-checked in news reports). Format "titleKey:Name", trailing * = female. '' = no separate head of government.
const L = {
AF:['supreme:Hibatullah Akhundzada','pm:Hasan Akhund'],AL:['pres:Bajram Begaj','pm:Edi Rama'],DZ:['pres:Abdelmadjid Tebboune','pm:Sifi Ghrieb'],
AD:['coprince:Josep-Lluís Serrano Pentinat & Emmanuel Macron','pm:Xavier Espot Zamora'],AO:['pres:João Lourenço',''],AG:['king:Charles III','pm:Gaston Browne'],
AR:['pres:Javier Milei',''],AM:['pres:Vahagn Khachaturyan','pm:Nikol Pashinyan'],AU:['king:Charles III','pm:Anthony Albanese'],AT:['pres:Alexander Van der Bellen','chan:Christian Stocker'],
AZ:['pres:Ilham Aliyev','pm:Ali Asadov'],BS:['king:Charles III','pm:Philip Davis'],BH:['king:Hamad bin Isa Al Khalifa','pm:Salman bin Hamad Al Khalifa'],
BD:['pres:Mirza Fakhrul Islam Alamgir','pm:Tarique Rahman'],BB:['pres:Jeffrey Bostic','pm:Mia Mottley*'],BY:['pres:Alexander Lukashenko','pm:Alexander Turchin'],
BE:['king:Philippe','pm:Bart De Wever'],BZ:['king:Charles III','pm:Johnny Briceño'],BJ:['pres:Romuald Wadagni',''],BT:['king:Jigme Khesar Namgyel Wangchuck','pm:Tshering Tobgay'],
BO:['pres:Rodrigo Paz',''],BA:['presidency:Denis Bećirović, Željka Cvijanović, Željko Komšić','chairCM:Borjana Krišto*'],BW:['pres:Duma Boko',''],
BR:['pres:Luiz Inácio Lula da Silva',''],BN:['sultan:Hassanal Bolkiah','pm:Hassanal Bolkiah'],BG:['pres:Iliana Iotova*','pm:Rumen Radev'],
BF:['interimPres:Ibrahim Traoré','interimPM:Jean Emmanuel Ouédraogo'],BI:['pres:Évariste Ndayishimiye','pm:Nestor Ntahontuye'],CV:['pres:José Maria Neves','pm:Francisco Carvalho'],
KH:['king:Norodom Sihamoni','pm:Hun Manet'],CM:['pres:Paul Biya','pm:Joseph Ngute'],CA:['king:Charles III','pm:Mark Carney'],CF:['pres:Faustin-Archange Touadéra','pm:Félix Moloua'],
TD:['pres:Mahamat Déby','pm:Allamaye Halina'],CL:['pres:José Antonio Kast',''],CN:['pres:Xi Jinping','premier:Li Qiang'],CO:['pres:Abelardo de la Espriella',''],
KM:['pres:Azali Assoumani',''],CD:['pres:Félix Tshisekedi','pm:Judith Suminwa*'],CG:['pres:Denis Sassou Nguesso','pm:Anatole Collinet Makosso'],CR:['pres:Laura Fernández*',''],
HR:['pres:Zoran Milanović','pm:Andrej Plenković'],CU:['pres:Miguel Díaz-Canel','pm:Manuel Marrero Cruz'],CY:['pres:Nikos Christodoulides',''],CZ:['pres:Petr Pavel','pm:Andrej Babiš'],
DK:['king:Frederik X','pm:Mette Frederiksen*'],DJ:['pres:Ismaïl Omar Guelleh',''],DM:['pres:Sylvanie Burton*','pm:Roosevelt Skerrit'],DO:['pres:Luis Abinader',''],
TL:['pres:José Ramos-Horta','pm:Xanana Gusmão'],EC:['pres:Daniel Noboa',''],EG:['pres:Abdel Fattah el-Sisi','pm:Mostafa Madbouly'],SV:['pres:Nayib Bukele',''],
GQ:['pres:Teodoro Obiang Nguema Mbasogo','pm:Manuel Osa Nsue Nsua'],ER:['pres:Isaias Afwerki',''],EE:['pres:Alar Karis','pm:Kristen Michal'],SZ:['king:Mswati III','pm:Russell Dlamini'],
ET:['pres:Taye Atske Selassie','pm:Abiy Ahmed'],FJ:['pres:Naiqama Lalabalavu','pm:Sitiveni Rabuka'],FI:['pres:Alexander Stubb','pm:Petteri Orpo'],FR:['pres:Emmanuel Macron','pm:Sébastien Lecornu'],
GA:['pres:Brice Oligui Nguema',''],GM:['pres:Adama Barrow',''],GE:['pres:Mikheil Kavelashvili','pm:Irakli Kobakhidze'],DE:['pres:Frank-Walter Steinmeier','chan:Friedrich Merz'],
GH:['pres:John Mahama',''],GR:['pres:Konstantinos Tasoulas','pm:Kyriakos Mitsotakis'],GD:['king:Charles III','pm:Dickon Mitchell'],GT:['pres:Bernardo Arévalo',''],
GN:['pres:Mamady Doumbouya','pm:Bah Oury'],GW:['transPres:Horta Inta-A Na Man','pm:Ilídio Vieira Té'],GY:['pres:Irfaan Ali',''],HT:['pres:','actingPM:Alix Didier Fils-Aimé'],
VA:['pope:Leo XIV','govPres:Raffaella Petrini*'],HN:['pres:Nasry Asfura',''],HU:['pres:András Baka','pm:Péter Magyar'],IS:['pres:Halla Tómasdóttir*','pm:Kristrún Frostadóttir*'],
IN:['pres:Droupadi Murmu*','pm:Narendra Modi'],ID:['pres:Prabowo Subianto',''],IR:['supreme:Mojtaba Khamenei','pres:Masoud Pezeshkian'],IQ:['pres:Nizar Amidi','pm:Ali al-Zaidi'],
IE:['pres:Catherine Connolly*','taoiseach:Micheál Martin'],IL:['pres:Isaac Herzog','pm:Benjamin Netanyahu'],IT:['pres:Sergio Mattarella','pm:Giorgia Meloni*'],
CI:['pres:Alassane Ouattara','pm:Robert Beugré Mambé'],JM:['king:Charles III','pm:Andrew Holness'],JP:['emperor:Naruhito','pm:Sanae Takaichi*'],JO:['king:Abdullah II','pm:Jafar Hassan'],
KZ:['pres:Kassym-Jomart Tokayev','pm:Oljas Bektenov'],KE:['pres:William Ruto',''],KI:['pres:Taneti Maamau',''],KW:['emir:Mishal Al-Ahmad Al-Jaber Al-Sabah','pm:Ahmad Al-Abdullah Al-Sabah'],
KG:['pres:Sadyr Japarov',''],LA:['pres:Thongloun Sisoulith','pm:Sonexay Siphandone'],LV:['pres:Edgars Rinkēvičs','pm:Andris Kulbergs'],LB:['pres:Joseph Aoun','pm:Nawaf Salam'],
LS:['king:Letsie III','pm:Sam Matekane'],LR:['pres:Joseph Boakai',''],LY:['chairPC:Mohamed al-Menfi','pm:Abdul Hamid Dbeibeh'],LI:['prince:Hans-Adam II','pm:Brigitte Haas*'],
LT:['pres:Gitanas Nausėda','pm:Mindaugas Sinkevičius'],LU:['grandduke:Guillaume V','pm:Luc Frieden'],MG:['pres:Michael Randrianirina','pm:Mamitiana Rajaonarison'],
MW:['pres:Peter Mutharika',''],MY:['king:Ibrahim Iskandar','pm:Anwar Ibrahim'],MV:['pres:Mohamed Muizzu',''],ML:['pres:Assimi Goïta',''],MT:['pres:Myriam Spiteri Debono*','pm:Robert Abela'],
MH:['pres:Hilda Heine*',''],MR:['pres:Mohamed Ould Ghazouani','pm:Mokhtar Ould Djay'],MU:['pres:Dharam Gokhool','pm:Navin Ramgoolam'],MX:['pres:Claudia Sheinbaum*',''],
FM:['pres:Wesley Simina',''],MD:['pres:Maia Sandu*','pm:Vasile Tofan'],MC:['prince:Albert II','minstate:Christophe Mirmand'],MN:['pres:Ukhnaagiin Khürelsükh','pm:Nyam-Osoryn Uchral'],
ME:['pres:Jakov Milatović','pm:Milojko Spajić'],MA:['king:Mohammed VI','pm:Aziz Akhannouch'],MZ:['pres:Daniel Chapo',''],MM:['pres:Min Aung Hlaing',''],
NA:['pres:Netumbo Nandi-Ndaitwah*',''],NR:['pres:David Adeang',''],NP:['pres:Ram Chandra Paudel','pm:Balen Shah'],NL:['king:Willem-Alexander','pm:Rob Jetten'],
NZ:['king:Charles III','pm:Christopher Luxon'],NI:['copres:Daniel Ortega & Rosario Murillo',''],NE:['transPres:Abdourahamane Tiani','pm:Ali Lamine Zeine'],NG:['pres:Bola Tinubu',''],
KP:['presSA:Kim Jong Un','premier:Pak Thae-song'],MK:['pres:Gordana Siljanovska-Davkova*','pm:Hristijan Mickoski'],NO:['king:Haakon VIII','pm:Jonas Gahr Støre'],
OM:['sultan:Haitham bin Tariq','pm:Haitham bin Tariq'],PK:['pres:Asif Ali Zardari','pm:Shehbaz Sharif'],PW:['pres:Surangel Whipps Jr.',''],PS:['pres:Mahmoud Abbas','pm:Mohammad Mustafa'],
PA:['pres:José Raúl Mulino',''],PG:['king:Charles III','pm:James Marape'],PY:['pres:Santiago Peña',''],PE:['pres:Keiko Fujimori*',''],PH:['pres:Ferdinand "Bongbong" Marcos Jr.',''],
PL:['pres:Karol Nawrocki','pm:Donald Tusk'],PT:['pres:António José Seguro','pm:Luís Montenegro'],QA:['emir:Tamim bin Hamad Al Thani','pm:Mohammed bin Abdulrahman Al Thani'],
RO:['pres:Nicușor Dan','caretakerPM:Ilie Bolojan'],RU:['pres:Vladimir Putin','pm:Mikhail Mishustin'],RW:['pres:Paul Kagame','pm:Justin Nsengiyumva'],
KN:['king:Charles III','pm:Terrance Drew'],LC:['king:Charles III','pm:Philip J. Pierre'],VC:['king:Charles III','pm:Godwin Friday'],
WS:['hos:Tuimalealiʻifano Vaʻaletoʻa Sualauvi II','pm:Laʻauli Leuatea Schmidt'],SM:['captains:Alice Mina & Vladimiro Selva','secState:Luca Beccari'],
ST:['pres:Carlos Vila Nova','pm:Américo Ramos'],SA:['king:Salman bin Abdulaziz','pm:Mohammed bin Salman'],SN:['pres:Bassirou Diomaye Faye','pm:Ahmadou Al Aminou Lo'],
RS:['actingPres:Ana Brnabić*','pm:Đuro Macut'],SC:['pres:Patrick Herminie',''],SL:['pres:Julius Maada Bio',''],SG:['pres:Tharman Shanmugaratnam','pm:Lawrence Wong'],
SK:['pres:Peter Pellegrini','pm:Robert Fico'],SI:['pres:Nataša Pirc Musar*','pm:Janez Janša'],SB:['king:Charles III','pm:Matthew Wale'],SO:['pres:Hassan Sheikh Mohamud','pm:Hamza Abdi Barre'],
ZA:['pres:Cyril Ramaphosa',''],KR:['pres:Lee Jae-myung',''],SS:['pres:Salva Kiir',''],ES:['king:Felipe VI','pm:Pedro Sánchez'],LK:['pres:Anura Kumara Dissanayake',''],
SD:['chairSC:Abdel Fattah al-Burhan','pm:Kamil Idris'],SR:['pres:Jennifer Geerlings-Simons*',''],SE:['king:Carl XVI Gustaf','caretakerPM:Ulf Kristersson'],
CH:['confPres:Guy Parmelin','fedcouncil:'],SY:['pres:Ahmed al-Sharaa',''],TJ:['pres:Emomali Rahmon','pm:Qohir Rasulzoda'],TZ:['pres:Samia Suluhu Hassan*',''],
TH:['king:Vajiralongkorn','pm:Anutin Charnvirakul'],TG:['pres:Jean-Lucien Savi de Tové','pm:Faure Gnassingbé'],TO:['king:Tupou VI','pm:Fatafehi Fakafānua'],
TT:['pres:Christine Kangaloo*','pm:Kamla Persad-Bissessar*'],TN:['pres:Kais Saied','pm:Sara Zaafarani*'],TR:['pres:Recep Tayyip Erdoğan',''],TM:['pres:Serdar Berdimuhamedow',''],
TV:['king:Charles III','pm:Feleti Teo'],AE:['pres:Mohamed bin Zayed Al Nahyan','pm:Mohammed bin Rashid Al Maktoum'],UG:['pres:Yoweri Museveni',''],
UA:['pres:Volodymyr Zelenskyy','pm:Serhii Koretskyi'],GB:['king:Charles III','pm:Andy Burnham'],US:['pres:Donald Trump',''],UY:['pres:Yamandú Orsi',''],
UZ:['pres:Shavkat Mirziyoyev','pm:Abdulla Aripov'],VU:['pres:Nikenike Vurobaravu','pm:Jotham Napat'],VE:['actingPres:Delcy Rodríguez*',''],VN:['pres:Tô Lâm','pm:Lê Minh Hưng'],
YE:['chairPLC:Rashad al-Alimi','pm:Shaya al-Zindani'],ZM:['pres:Hakainde Hichilema',''],ZW:['pres:Emmerson Mnangagwa','']
};

// Electricity generation shares, approx. 2024 [solar, wind, hydro, bio/other renewables, nuclear, fossil]
// for countries with nuclear power or where the original mix was clearly wrong (Ember / Our World in Data, rounded).
const MIX = {FR:[5,9,14,2,67,3],BE:[11,17,0,5,41,26],SK:[3,0,15,5,62,15],FI:[2,24,18,13,39,4],SE:[2,21,42,6,29,0],CH:[7,0,58,3,31,1],
CZ:[5,1,3,7,40,44],HU:[25,2,1,5,44,23],UA:[8,2,10,2,50,28],SI:[7,0,30,3,37,23],BG:[15,3,7,3,42,30],ES:[17,23,13,3,20,24],RO:[9,12,27,2,19,31],
AM:[7,0,21,0,31,41],KR:[6,1,1,2,32,58],US:[7,10,6,1,18,58],GB:[5,30,2,12,14,37],CA:[1,7,58,1,14,19],RU:[0,0,17,0,19,64],JP:[11,1,7,5,9,67],
CN:[8,10,13,2,4.5,62.5],IN:[7,5,8,2,3,75],AR:[2,10,25,1,7,55],BR:[9,14,56,8,2,11],ZA:[7,5,1,0,4,83],MX:[6,5,7,2,4,76],PK:[3,4,26,2,18,47],
NL:[21,30,0,5,3,41],AE:[8,0,0,0,22,70],BY:[1,0,0,2,38,59],IR:[0.5,0.2,5,0.1,1.5,92.7],DE:[14,33,4,9,0,40],LU:[20,30,5,25,0,20],PL:[9,14,1,4,0,72],EE:[15,20,0,20,0,45]};

const GOV = {Democracy:'monarchy',Republic:'republic',Monarchy:'monarchy',Principality:'principality',Theocracy:'theocracy',Socialist:'oneparty',
  Junta:'military',Dictatorship:'oneparty',Transitional:'transitional',Federal:'federal',Federation:'federation'};
const GOV_FIX = {GA:'republic',TD:'republic',GN:'republic',MG:'military',GW:'military',SY:'transitional',HT:'transitional',CU:'oneparty'};

// Capital names that differ in French / German / Luxembourgish (null = same as English)
const CAP = {"Vienna":["Vienne","Wien","Wien"],"Brussels":["Bruxelles","Brüssel","Bréissel"],"Copenhagen":["Copenhague","Kopenhagen","Kopenhagen"],
"Prague":[null,"Prag","Prag"],"Warsaw":["Varsovie","Warschau","Warschau"],"Lisbon":["Lisbonne","Lissabon","Lissabon"],"Athens":["Athènes","Athen","Athen"],
"Rome":[null,"Rom","Roum"],"Moscow":["Moscou","Moskau","Moskau"],"Bucharest":["Bucarest","Bukarest","Bukarest"],"Belgrade":[null,"Belgrad","Belgrad"],
"Kyiv":[null,"Kyjiw","Kyjiw"],"Nicosia":["Nicosie","Nikosia","Nikosia"],"Valletta":["La Valette",null,null],"Luxembourg":[null,"Luxemburg","Lëtzebuerg"],
"Bern":["Berne",null,null],"London":["Londres",null,null],"Washington D.C.":["Washington","Washington, D.C.","Washington"],"Beijing":["Pékin","Peking","Peking"],
"Tokyo":[null,"Tokio","Tokio"],"Seoul":["Séoul",null,null],"New Delhi":[null,"Neu-Delhi","Neu-Delhi"],"Mexico City":["Mexico","Mexiko-Stadt","Mexiko-Stad"],
"Cairo":["Le Caire","Kairo","Kairo"],"Algiers":["Alger","Algier","Algier"],"Baghdad":["Bagdad","Bagdad","Bagdad"],"Tehran":["Téhéran","Teheran","Teheran"],
"Damascus":["Damas","Damaskus","Damaskus"],"Beirut":["Beyrouth",null,null],"Jerusalem":["Jérusalem",null,null],"Riyadh":["Riyad","Riad","Riad"],
"Kuwait City":["Koweït","Kuwait-Stadt","Kuwait-Stad"],"Muscat":["Mascate","Maskat","Maskat"],"Andorra la Vella":["Andorre-la-Vieille",null,null],
"Vatican City":["Cité du Vatican","Vatikanstadt","Vatikanstad"],"San Marino":["Saint-Marin",null,null],"Tbilisi":["Tbilissi","Tiflis","Tiflis"],
"Yerevan":["Erevan","Jerewan","Jerewan"],"Baku":["Bakou",null,null],"Tashkent":["Tachkent","Taschkent","Taschkent"],"Bishkek":["Bichkek","Bischkek","Bischkek"],
"Dushanbe":["Douchanbé","Duschanbe","Duschanbe"],"Ashgabat":["Achgabat","Aschgabat","Aschgabat"],"Kabul":["Kaboul",null,null],"Singapore":["Singapour","Singapur","Singapur"],
"Manila":["Manille",null,null],"Kathmandu":["Katmandou",null,null],"Male":["Malé","Malé","Malé"],"Ulaanbaatar":["Oulan-Bator",null,null],"Havana":["La Havane","Havanna","Havanna"],
"Panama City":["Panama","Panama-Stadt","Panama-Stad"],"Guatemala City":["Guatemala","Guatemala-Stadt","Guatemala-Stad"],"Bogota":["Bogota","Bogotá","Bogotá"],
"Brasilia":["Brasilia","Brasília","Brasília"],"Asuncion":["Asunción","Asunción","Asunción"],"San Jose":["San José","San José","San José"],
"Santiago":[null,"Santiago de Chile","Santiago de Chile"],"Addis Ababa":["Addis-Abeba","Addis Abeba","Addis Abeba"],"Yaounde":["Yaoundé","Yaoundé","Yaoundé"],
"N'Djamena":["N'Djaména",null,null],"Khartoum":[null,"Khartum","Khartum"],"Mogadishu":["Mogadiscio","Mogadischu","Mogadischu"],"Port Louis":["Port-Louis",null,null],
"Lome":["Lomé","Lomé","Lomé"],"Sao Tome":["São Tomé","São Tomé","São Tomé"],"Santo Domingo":["Saint-Domingue",null,null],"St. John's":["Saint John's",null,null],
"St. George's":["Saint-Georges",null,null],"Port of Spain":["Port-d'Espagne",null,null],"Port Vila":["Port-Vila",null,null],"Chisinau":["Chișinău","Chișinău","Chișinău"],
"Tirana":[null,null,null],"Sanaa":[null,null,null]};

// Country names in all four languages, generated with ICU (Node) so every browser shows the same names.
const LANGS = ['en', 'fr', 'de', 'lb'];
const dn = Object.fromEntries(LANGS.map(l => [l, new Intl.DisplayNames([l], { type: 'region' })]));
const NAME_FIX = { PS: { en: 'Palestine', fr: 'Palestine', de: 'Palästina', lb: 'Palestina' }, VA: { en: 'Holy See (Vatican City)', fr: 'Saint-Siège (Vatican)', de: 'Heiliger Stuhl (Vatikanstadt)', lb: 'Hellege Stull (Vatikanstad)' } };

const parsePop = s => { const m = String(s).match(/([\d.]+)\s*([kmb]?)/i); const n = +m[1]; return Math.round(n * ({ k: 1e3, m: 1e6, b: 1e9 }[m[2].toLowerCase()] || 1)); };
const parseL = s => { if (!s) return null; const i = s.indexOf(':'); let t = s.slice(0, i), n = s.slice(i + 1), f = false; if (n.endsWith('*')) { f = true; n = n.slice(0, -1); } return [t, n, f ? 1 : 0]; };

const out = [], missing = [];
for (const c of orig) {
  const iso = ISO[c.n]; if (!iso) { missing.push(c.n); continue; }
  if (!L[iso]) missing.push('leader ' + iso);
  let e = c.e.slice(); // [s,w,h,b,fossil]
  let mix = MIX[iso] || [e[0], e[1], e[2], e[3], 0, e[4]];
  const tot = mix.reduce((a, b) => a + b, 0); mix = mix.map(v => Math.round(v / tot * 1000) / 10);
  const names = {}; for (const l of LANGS) names[l] = (NAME_FIX[iso] && NAME_FIX[iso][l]) || dn[l].of(iso);
  const capT = CAP[c.cap];
  const cap = { en: c.cap }; ['fr', 'de', 'lb'].forEach((l, i) => cap[l] = (capT && capT[i]) || c.cap);
  if (iso === 'BT') { c.c = 1.8; c.sc = 1.4; }
  out.push({
    iso, f: c.f, n: names, cap, lat: c.l, lon: c.g, r: c.r === 'EU' ? 'EUR' : c.r, eu: EU27.includes(iso) ? 1 : 0,
    area: c.sa, pop: parsePop(c.pop), gov: GOV_FIX[iso] || GOV[c.gov], hs: parseL(L[iso][0]), hg: parseL(L[iso][1]),
    cpi: CPI[iso] ?? null, gini: c.gi || null, gpg: c.gpg || null, co2pc: c.c, co2: c.sc, pe: c.pe, mix, ws: c.ws, forest: c.fc,
    ns: c.ns, nt: c.nt, ms: c.ms, mt: c.mt, chickens: c.ch, cats: c.cat
  });
}
if (missing.length) { console.error('MISSING', missing); process.exit(1); }
out.sort((a, b) => a.n.en.localeCompare(b.n.en));
const eu = out.filter(c => c.eu).length;
const js = `// World Factbook data. Generated by tools/build-data.js on ${new Date().toISOString().slice(0, 10)}. Leaders as of 27 Nov 2026; CPI = TI 2025.\nwindow.WFB_DATA = ${JSON.stringify(out)};\n`;
fs.writeFileSync(__dirname + '/../data.js', js);
console.log('countries', out.length, 'EU', eu, 'CPI', out.filter(c => c.cpi != null).length, 'bytes', js.length);
console.log(out.find(c => c.iso === 'LU'));
