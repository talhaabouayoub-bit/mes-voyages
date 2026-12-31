/* Fabriqué par aeroports.py. Sources : OurAirports (domaine public), mwgg/Airports (MIT, fuseaux), Wikidata (CC0, noms français). */
export const ZONES = ["Africa/Abidjan", "Africa/Accra", "Africa/Addis_Ababa", "Africa/Algiers", "Africa/Asmara", "Africa/Bamako", "Africa/Bangui", "Africa/Banjul", "Africa/Bissau", "Africa/Blantyre", "Africa/Brazzaville", "Africa/Bujumbura", "Africa/Cairo", "Africa/Casablanca", "Africa/Conakry", "Africa/Dakar", "Africa/Dar_es_Salaam", "Africa/Djibouti", "Africa/Douala", "Africa/El_Aaiun", "Africa/Freetown", "Africa/Gaborone", "Africa/Harare", "Africa/Johannesburg", "Africa/Juba", "Africa/Kampala", "Africa/Khartoum", "Africa/Kigali", "Africa/Kinshasa", "Africa/Lagos", "Africa/Libreville", "Africa/Lome", "Africa/Luanda", "Africa/Lubumbashi", "Africa/Lusaka", "Africa/Malabo", "Africa/Maputo", "Africa/Maseru", "Africa/Mbabane", "Africa/Mogadishu", "Africa/Monrovia", "Africa/Nairobi", "Africa/Ndjamena", "Africa/Niamey", "Africa/Nouakchott", "Africa/Ouagadougou", "Africa/Porto-Novo", "Africa/Sao_Tome", "Africa/Tripoli", "Africa/Tunis", "Africa/Windhoek", "America/Adak", "America/Anchorage", "America/Anguilla", "America/Antigua", "America/Araguaina", "America/Argentina/Buenos_Aires", "America/Argentina/Cordoba", "America/Argentina/Ushuaia", "America/Aruba", "America/Asuncion", "America/Atikokan", "America/Bahia", "America/Bahia_Banderas", "America/Barbados", "America/Belem", "America/Belize", "America/Blanc-Sablon", "America/Boa_Vista", "America/Bogota", "America/Boise", "America/Cambridge_Bay", "America/Campo_Grande", "America/Cancun", "America/Caracas", "America/Cayenne", "America/Cayman", "America/Chicago", "America/Chihuahua", "America/Ciudad_Juarez", "America/Costa_Rica", "America/Cuiaba", "America/Curacao", "America/Dawson", "America/Dawson_Creek", "America/Denver", "America/Detroit", "America/Dominica", "America/Edmonton", "America/El_Salvador", "America/Fort_Nelson", "America/Fortaleza", "America/Glace_Bay", "America/Goose_Bay", "America/Grand_Turk", "America/Grenada", "America/Guadeloupe", "America/Guatemala", "America/Guayaquil", "America/Guyana", "America/Halifax", "America/Havana", "America/Hermosillo", "America/Indiana/Indianapolis", "America/Inuvik", "America/Iqaluit", "America/Jamaica", "America/Juneau", "America/Kentucky/Louisville", "America/Kralendijk", "America/La_Paz", "America/Lima", "America/Los_Angeles", "America/Lower_Princes", "America/Maceio", "America/Managua", "America/Manaus", "America/Marigot", "America/Martinique", "America/Matamoros", "America/Mazatlan", "America/Menominee", "America/Merida", "America/Mexico_City", "America/Miquelon", "America/Moncton", "America/Monterrey", "America/Montevideo", "America/Montserrat", "America/Nassau", "America/New_York", "America/Nome", "America/Noronha", "America/Nuuk", "America/Panama", "America/Paramaribo", "America/Phoenix", "America/Port-au-Prince", "America/Port_of_Spain", "America/Porto_Velho", "America/Puerto_Rico", "America/Punta_Arenas", "America/Rankin_Inlet", "America/Recife", "America/Regina", "America/Resolute", "America/Rio_Branco", "America/Santarem", "America/Santiago", "America/Santo_Domingo", "America/Sao_Paulo", "America/Scoresbysund", "America/Sitka", "America/St_Barthelemy", "America/St_Johns", "America/St_Kitts", "America/St_Lucia", "America/St_Thomas", "America/St_Vincent", "America/Swift_Current", "America/Tegucigalpa", "America/Thule", "America/Tijuana", "America/Toronto", "America/Tortola", "America/Vancouver", "America/Whitehorse", "America/Winnipeg", "America/Yakutat", "Asia/Aden", "Asia/Almaty", "Asia/Amman", "Asia/Anadyr", "Asia/Ashgabat", "Asia/Baghdad", "Asia/Bahrain", "Asia/Baku", "Asia/Bangkok", "Asia/Barnaul", "Asia/Beirut", "Asia/Bishkek", "Asia/Brunei", "Asia/Chita", "Asia/Choibalsan", "Asia/Colombo", "Asia/Damascus", "Asia/Dhaka", "Asia/Dili", "Asia/Dubai", "Asia/Dushanbe", "Asia/Ho_Chi_Minh", "Asia/Hong_Kong", "Asia/Hovd", "Asia/Irkutsk", "Asia/Jakarta", "Asia/Jayapura", "Asia/Jerusalem", "Asia/Kabul", "Asia/Kamchatka", "Asia/Karachi", "Asia/Kathmandu", "Asia/Khandyga", "Asia/Kolkata", "Asia/Krasnoyarsk", "Asia/Kuala_Lumpur", "Asia/Kuwait", "Asia/Macau", "Asia/Magadan", "Asia/Makassar", "Asia/Manila", "Asia/Muscat", "Asia/Nicosia", "Asia/Novokuznetsk", "Asia/Novosibirsk", "Asia/Omsk", "Asia/Phnom_Penh", "Asia/Pontianak", "Asia/Pyongyang", "Asia/Qatar", "Asia/Riyadh", "Asia/Sakhalin", "Asia/Samarkand", "Asia/Seoul", "Asia/Shanghai", "Asia/Singapore", "Asia/Srednekolymsk", "Asia/Taipei", "Asia/Tbilisi", "Asia/Tehran", "Asia/Thimphu", "Asia/Tokyo", "Asia/Tomsk", "Asia/Ulaanbaatar", "Asia/Ust-Nera", "Asia/Vientiane", "Asia/Vladivostok", "Asia/Yakutsk", "Asia/Yangon", "Asia/Yekaterinburg", "Asia/Yerevan", "Atlantic/Azores", "Atlantic/Bermuda", "Atlantic/Canary", "Atlantic/Cape_Verde", "Atlantic/Faroe", "Atlantic/Madeira", "Atlantic/Reykjavik", "Atlantic/St_Helena", "Atlantic/Stanley", "Australia/Adelaide", "Australia/Brisbane", "Australia/Broken_Hill", "Australia/Darwin", "Australia/Hobart", "Australia/Lindeman", "Australia/Lord_Howe", "Australia/Melbourne", "Australia/Perth", "Australia/Sydney", "Europe/Amsterdam", "Europe/Astrakhan", "Europe/Athens", "Europe/Belgrade", "Europe/Berlin", "Europe/Bratislava", "Europe/Brussels", "Europe/Bucharest", "Europe/Budapest", "Europe/Chisinau", "Europe/Copenhagen", "Europe/Dublin", "Europe/Gibraltar", "Europe/Guernsey", "Europe/Helsinki", "Europe/Isle_of_Man", "Europe/Istanbul", "Europe/Jersey", "Europe/Kaliningrad", "Europe/Kirov", "Europe/Lisbon", "Europe/Ljubljana", "Europe/London", "Europe/Luxembourg", "Europe/Madrid", "Europe/Malta", "Europe/Minsk", "Europe/Moscow", "Europe/Oslo", "Europe/Paris", "Europe/Podgorica", "Europe/Prague", "Europe/Riga", "Europe/Rome", "Europe/Samara", "Europe/Sarajevo", "Europe/Saratov", "Europe/Skopje", "Europe/Sofia", "Europe/Stockholm", "Europe/Tallinn", "Europe/Tirane", "Europe/Ulyanovsk", "Europe/Vienna", "Europe/Vilnius", "Europe/Volgograd", "Europe/Warsaw", "Europe/Zagreb", "Europe/Zurich", "Indian/Antananarivo", "Indian/Christmas", "Indian/Cocos", "Indian/Comoro", "Indian/Mahe", "Indian/Maldives", "Indian/Mauritius", "Indian/Mayotte", "Indian/Reunion", "Pacific/Apia", "Pacific/Auckland", "Pacific/Bougainville", "Pacific/Chatham", "Pacific/Chuuk", "Pacific/Easter", "Pacific/Efate", "Pacific/Fiji", "Pacific/Funafuti", "Pacific/Galapagos", "Pacific/Gambier", "Pacific/Guadalcanal", "Pacific/Guam", "Pacific/Honolulu", "Pacific/Kiritimati", "Pacific/Kosrae", "Pacific/Majuro", "Pacific/Marquesas", "Pacific/Nauru", "Pacific/Niue", "Pacific/Norfolk", "Pacific/Noumea", "Pacific/Pago_Pago", "Pacific/Palau", "Pacific/Pohnpei", "Pacific/Port_Moresby", "Pacific/Rarotonga", "Pacific/Saipan", "Pacific/Tahiti", "Pacific/Tarawa", "Pacific/Tongatapu", "Pacific/Wake", "Pacific/Wallis"];
/* code|ville|autre nom|aéroport|pays|fuseau|taille */
export const LISTE = `AAL|Aalborg|||DK|269|0
AAR|Aarhus|||DK|269|0
ABD|Abadan||Abadan Ayatollah Jami|IR|228|0
ABA|Abakan|||RU|203|0
ABZ|Aberdeen|||GB|281|0
AHB|Abha|||SA|219|0
ABJ|Abidjan||Félix-Houphouët-Boigny|CI|0|0
AUH|Abou Dabi|Abu Dhabi|Zayed|AE|188|0
ABV|Abuja||Nnamdi Azikiwe|NG|29|0
ACA|Acapulco||General Juan N. Álvarez|MX|123|0
ACC|Accra||Kotoka|GH|1|0
ASB|Achgabat|Ashgabat||TM|173|0
COV|Adana Mersin|Tarsus Cukurova|Çukurova|TR|275|0
ADD|Addis-Abeba|Addis Ababa|Addis Ababa Bole|ET|2|0
GAN|Addu (ville)|Gan||MV|313|0
ADL|Adélaïde|||AU|249|0
ADE|Aden|||YE|169|0
AGA|Agadir||Al Massira|MA|13|0
AGU|Aguascalientes|||MX|123|0
AMD|Ahmedabad||Sardar Vallabh Patel|IN|202|0
AWZ|Ahvaz||Qasem Soleimani|IR|228|0
ROR|Airai|Babelthuap Island|Roman Tmetuchl|PW|340|0
SCO|Aktaou|Aktau||KZ|170|0
AKX|Aktioubé|Aktobe||KZ|170|0
AEY|Akureyri|||IS|246|0
RIY|Al Mukalla|Mukalla|Riyan|YE|169|0
ULH|Al-'Ula|Al-Ula||SA|219|0
HOF|Al-Ahsa Hofuf|Hofuf|Al-Ahsa|SA|219|0
AAN|Al-Aïn|Al Ain||AE|188|0
AJF|Al-Jouf Sakaka|Al-Jawf||SA|219|0
ALB|Albany|||US|130|0
ABQ|Albuquerque||Albuquerque Sunport|US|85|0
ALP|Alep|Aleppo||SY|185|0
AES|Ålesund|||NO|287|0
HBE|Alexandrie|Alexandria||EG|12|0
ALG|Alger|Algiers|Houari Boumediene|DZ|3|0
ALC|Alicante||Alicante-Elche Miguel Hernández|ES|283|0
ALA|Almaty|||KZ|170|0
AMQ|Ambon||Pattimura|ID|195|0
ADJ|Amman||Marka (Amman Civil)|JO|171|0
AMM|Amman||Queen Alia|JO|171|0
ATQ|Amritsar||Sri Guru Ram Das Ji|IN|202|0
AMS|Amsterdam||Amsterdam Schiphol|NL|259|0
ANC|Anchorage||Ted Stevens Anchorage|US|52|0
ESB|Ankara||Esenboğa|TR|275|0
AAE|Annaba||Annaba Rabah Bitat|DZ|3|0
AYT|Antalya|||TR|275|0
TNR|Antananarivo||Ivato|MG|308|0
ANF|Antofagasta||Andrés Sabella Gálvez|CL|148|0
AOJ|Aomori|||JP|230|0
APW|Apia||Faleolo|WS|317|0
AQJ|Aqaba||King Hussein|JO|171|0
AQP|Arequipa||Rodríguez Ballón|PE|111|0
HLD|Argoun|Hailar|Hulunbuir Hailar|CN|223|0
JRO|Arusha||Kilimanjaro|TZ|16|0
ABB|Asaba|||NG|29|0
ATZ|Assiout|Asyut||EG|12|0
ASW|Assouan|Aswan||EG|12|0
NQZ|Astana||Nursultan Nazarbayev|KZ|170|0
ASF|Astrakhan||Astrakhan Narimanovo Boris M. Kustodiev|RU|260|0
ASU|Asunción||Silvio Pettirossi|PY|60|0
ATH|Athènes|Spata-Artemida|Athens Eleftherios Venizelos|GR|261|0
ATL|Atlanta||Hartsfield Jackson Atlanta|US|130|0
GUW|Atyraou|Atyrau||KZ|170|0
AKL|Auckland|||NZ|318|0
AUS|Austin||Austin Bergstrom|US|77|0
RAR|Avarua||Rarotonga|CK|343|0
BCM|Bacău||Bacău George Enescu|RO|266|0
BCD|Bacolod City||Bacolod-Silay|PH|209|0
BGW|Baghdad||Baghdad / New Al Muthana Air Base|IQ|174|0
BAH|Bahreïn|Manama|Bahrain|BH|175|0
BXY|Baikonur||Baikonur Krayniy|KZ|170|0
GYD|Bakou|Baku|Heydar Aliyev|AZ|176|0
BSL|Bâle-Mulhouse|Bâle MLH EAP Basel|EuroAirport Basel–Mulhouse–Freiburg|FR|288|0
DPS|Bali Denpasar|Kuta|Denpasar I Gusti Ngurah Rai|ID|208|0
BPN|Balikpapan||Sultan Aji Muhammad Sulaiman Sepinggan|ID|208|0
BWI|Baltimore||Baltimore/Washington Thurgood Marshall|US|130|0
EDO|Balıkesir|Edremit|Balıkesir Koca Seyit|TR|275|0
BKO|Bamako||Modibo Keita|ML|5|0
BTJ|Banda Aceh||Sultan Iskandar Muda|ID|194|0
BND|Bandar Abbas|||IR|228|0
BKK|Bangkok||Suvarnabhumi|TH|177|0
DMK|Bangkok||Don Mueang|TH|177|0
BGF|Bangui||Bangui M'Poko|CF|6|0
BNX|Banja Luka|Mahovljani||BA|294|0
BDJ|Banjarbaru||Syamsudin Noor|ID|208|0
BJL|Banjul|||GM|7|0
BAV|Baotou||Baotou Donghe|CN|223|0
BGI|Barbade|Bridgetown|Grantley Adams|BB|64|0
BLA|Barcelona||General José Antonio Anzoategui|VE|74|0
BCN|Barcelone|Barcelona|Josep Tarradellas Barcelona-El Prat|ES|283|0
BRI|Bari||Bari Karol Wojtyła|IT|292|0
BAX|Barnaoul|Barnaul|Barnaul Gherman Titov|RU|178|0
BRM|Barquisimeto||Jacinto Lara|VE|74|0
BAQ|Barranquilla||Ernesto Cortissoz|CO|69|0
SKB|Basseterre||Robert L. Bradshaw|KN|155|0
BSR|Bassorah|Basra||IQ|174|0
BIA|Bastia||Bastia-Poretta|FR|288|0
BSG|Bata|||GQ|35|0
BTH|Batam||Hang Nadim|ID|194|0
BLJ|Batna||Batna Mostefa Ben Boulaid|DZ|3|0
BUS|Batoumi|Batumi|Alexander Kartveli Batumi|GE|227|0
BCU|Bauchi||Sir Abubakar Tafawa Balewa Bauchi State|NG|29|0
BVA|Beauvais||Beauvais-Tillé|FR|288|0
BEW|Beira|||MZ|36|0
BJA|Béjaïa||Soummam–Abane Ramdane|DZ|3|0
BEL|Belém||Val de Cans/Júlio Cezar Ribeiro|BR|65|0
BFS|Belfast|||GB|281|0
BEG|Belgrade||Belgrade Nikola Tesla|RS|262|0
BZE|Belize City||Philip S. W. Goldson|BZ|66|0
CNF|Belo Horizonte||Tancredo Neves|BR|150|0
VNS|Bénarès|Varanasi|Lal Bahadur Shastri|IN|202|0
BLR|Bengaluru||Kempegowda Bengaluru|IN|202|0
BEM|Béni Mellal|Oulad Yaich||MA|13|0
BEN|Benina|||LY|48|0
BGO|Bergen||Bergen , Flesland|NO|287|0
BER|Berlin||Berlin Brandenburg|DE|263|0
BDA|Bermudes|Hamilton|L.F. Wade|BM|241|0
BEY|Beyrouth|Beirut|Beirut Rafic Hariri|LB|179|0
BHO|Bhopal||Raja Bhoj|IN|202|0
BBI|Bhubaneswar||Biju Patnaik|IN|202|0
BSZ|Bichkek|Bishkek|Manas|KG|180|0
BIO|Bilbao|||ES|283|0
BLL|Billund|||DK|269|0
XBJ|Birjand|||IR|228|0
BHM|Birmingham||Birmingham-Shuttlesworth|US|77|0
BHX|Birmingham|||GB|281|0
BSK|Biskra||Biskra - Mohamed Khider|DZ|3|0
OXB|Bissau||Osvaldo Vieira|GW|8|0
BLZ|Blantyre||Chileka|MW|9|0
BFN|Bloemfontein||Bram Fischer|ZA|23|0
BVC|Boa Vista|Rabil|Aristides Pereira|CV|243|0
BOY|Bobo-Dioulasso|Bobo Dioulasso||BF|45|0
BJV|Bodrum||Milas Bodrum|TR|275|0
BOO|Bodø|||NO|287|0
BOG|Bogota||El Dorado|CO|69|0
BOI|Boise||Boise Air Terminal/Gowen Field|US|70|0
KQT|Bokhtar|||TJ|189|0
BLQ|Bologne|Bologna|Bologna Guglielmo Marconi|IT|292|0
BOM|Bombay|Mumbai|Chhatrapati Shivaji Maharaj|IN|202|0
BON|Bonaire|Kralendijk|Flamingo|BQ|109|0
BOD|Bordeaux||Bordeaux–Mérignac|FR|288|0
BSA|Bosasso|Bosaso|Bender Qassim|SO|39|0
BOS|Boston||Boston Logan|US|130|0
BHK|Boukhara|Bukhara||UZ|221|0
BOJ|Bourgas|Burgas||BG|297|0
BSB|Brasilia||Presidente Juscelino Kubitschek|BR|150|0
GHV|Brașov||Brașov-Ghimbav|RO|266|0
BTS|Bratislava||M. R. Štefánik|SK|264|0
BZV|Brazzaville||Maya-Maya|CG|10|0
BRE|Brême|Bremen||DE|263|0
BES|Brest||Brest Bretagne|FR|288|0
BQT|Brest|||BY|285|0
BDS|Brindisi|||IT|292|0
BNE|Brisbane|||AU|250|0
BRS|Bristol|||GB|281|0
BME|Broome|||AU|257|0
BWN|Brunei|Bandar Seri Begawan||BN|181|0
BRU|Bruxelles|Zaventem|Brussels|BE|265|0
BBU|Bucarest|Bucharest|Bucharest Băneasa Aurel Vlaicu|RO|266|0
OTP|Bucarest|Otopeni|Bucharest Henri Coandă|RO|266|0
BUD|Budapest||Budapest Liszt Ferenc|HU|267|0
AEP|Buenos Aires||Aeroparque Jorge Newbery|AR|56|0
EZE|Buenos Aires||Ezeiza - Ministro Pistarini|AR|56|0
BUF|Buffalo||Buffalo Niagara|US|130|0
BJM|Bujumbura||Bujumbura Melchior Ndadaye|BI|11|0
BUQ|Bulawayo||Joshua Mqabuko Nkomo|ZW|22|0
BUR|Burbank||Hollywood Burbank/Bob Hope|US|112|0
CGY|Cagayán de Oro|Laguindingan||PH|209|0
CAG|Cagliari||Cagliari Elmas|IT|292|0
CNS|Cairns|||AU|250|0
CCU|Calcutta|Kolkata|Netaji Subhash Chandra Bose|IN|202|0
YYC|Calgary|||CA|88|0
CLO|Cali||Alfonso Bonilla Aragon|CO|69|0
CCJ|Calicut Kozhikode|Calicut||IN|202|0
CMW|Camagüey||Ignacio Agramonte|CU|101|0
VCP|Campinas||Viracopos|BR|150|0
VCA|Cần Thơ|||VN|190|0
CUN|Cancún|||MX|73|0
CAP|Cap-Haïtien|Cap Haitien||HT|137|0
CCS|Caracas|Maiquetía|Maiquetía Simón Bolívar|VE|74|0
CWL|Cardiff|||GB|281|0
CTG|Carthagène des Indes|Cartagena|Rafael Nuñez|CO|69|0
CMN|Casablanca||Mohammed V|MA|13|0
KSF|Cassel|Calden|Kassel|DE|263|0
CTA|Catane|Catania|Catania-Fontanarossa|IT|292|0
CAY|Cayenne|Matoury Guyane|Cayenne – Félix Eboué|GF|75|0
CEB|Cebu|Cebu City|Mactan Cebu|PH|209|0
EFL|Céphalonie|Kefallinia Island|Kefalonia "Anna Pollatou"|GR|261|0
JCL|České Budějovice||České Budějovice South Bohemian|CZ|290|0
IXC|Chandigarh||Shaheed Bhagat Singh|IN|202|0
CGQ|Changchun||Changchun Longjia|CN|223|0
CSX|Changsha||Changsha Huanghua|CN|223|0
SHJ|Charjah|Sharjah||AE|188|0
CRL|Charleroi||Brussels South Charleroi|BE|265|0
CHS|Charleston|||US|130|0
CLT|Charlotte||Charlotte Douglas|US|130|0
STT|Charlotte-Amélie|Charlotte Amalie|Cyril E. King|VI|157|0
SSH|Charm el-Cheikh|Sharm El Sheikh||EG|12|0
CTU|Chengdu||Chengdu Shuangliu|CN|223|0
TFU|Chengdu||Chengdu Tianfu|CN|223|0
MAA|Chennai|||IN|202|0
CJJ|Cheongju|||KR|222|0
CNX|Chiang Mai|||TH|177|0
CEI|Chiang Rai||Mae Fah Luang - Chiang Rai|TH|177|0
MDW|Chicago||Chicago Midway|US|77|0
ORD|Chicago||Chicago O'Hare|US|77|0
CIX|Chiclayo||Capitán FAP José A. Quiñones González|PE|111|0
CUU|Chihuahua||General Roberto Fierro Villalobos|MX|78|0
CIT|Chimkent|Shymkent||KZ|170|0
SYZ|Chiraz|Shiraz|Shiraz Shahid Dastghaib|IR|228|0
RMO|Chișinău|||MD|268|0
CGP|Chittagong|Chattogram|Shah Amanat|BD|186|0
CFK|Chlef||Chlef Aboubakr Belkaid|DZ|3|0
UTP|Chonburi|Rayong|U-Tapao–Rayong–Pattaya|TH|177|0
CKG|Chongqing||Chongqing Jiangbei|CN|223|0
CHC|Christchurch|||NZ|318|0
CVG|Cincinnati||Cincinnati Northern Kentucky|US|130|0
PZO|Ciudad Guayana|Guyana City|General Manuel Carlos Piar|VE|74|0
CJS|Ciudad Juárez||Abraham González|MX|79|0
CFE|Clermont-Ferrand||Clermont-Ferrand Auvergne|FR|288|0
CLE|Cleveland||Cleveland Hopkins|US|130|0
CLJ|Cluj-Napoca||Avram Iancu Cluj|RO|266|0
CBB|Cochabamba||Jorge Wilsterman|BO|110|0
COK|Cochin|Kochi||IN|202|0
CJB|Coimbatore|||IN|202|0
CGN|Cologne|Köln|Cologne Bonn|DE|263|0
CMB|Colombo||Bandaranaike Colombo|LK|184|0
RML|Colombo||Colombo Ratmalana|LK|184|0
YAP|Colonia|Yap Island|Yap|FM|321|0
COS|Colorado Springs|||US|85|0
CMH|Columbus||John Glenn Columbus|US|130|0
CRD|Comodoro Rivadavia||General Enrique Mosconi|AR|56|0
CKY|Conakry||Ahmed Sékou Touré|GN|14|0
CND|Constanța||Mihail Kogălniceanu|RO|266|0
CZL|Constantine||Mohamed Boudiaf|DZ|3|0
CPH|Copenhague|Copenhagen|Copenhagen Kastrup|DK|269|0
COR|Córdoba||Ingeniero Aeronáutico Ambrosio L.V. Taravella|AR|56|0
CFU|Corfou|Kerkyra|Corfu Ioannis Kapodistrias|GR|261|0
OCS|Corisco|Corisco Island||GQ|35|0
ORK|Cork|||IE|270|0
COO|Cotonou||Cotonou Cadjehoun|BJ|46|0
KRK|Cracovie|Balice|Kraków John Paul II|PL|305|0
CRA|Craiova|||RO|266|0
CGB|Cuiabá||Várzea Grande–Marechal Rondon|BR|81|0
CUL|Culiacán||Bachigualato Federal|MX|120|0
CWB|Curitiba||Curitiba-Afonso Pena|BR|150|0
CUZ|Cuzco|Cusco|Alejandro Velasco Astete|PE|111|0
DAC|Dacca|Dhaka|Hazrat Shahjalal|BD|186|0
TAE|Daegu|||KR|222|0
DSS|Dakar||Blaise Diagne|SN|15|0
VIL|Dakhla|||EH|19|0
DLM|Dalaman|||TR|275|0
DLC|Dalian||Dalian Zhoushuizi|CN|223|0
DAL|Dallas||Dallas Love Field|US|77|0
DFW|Dallas|Dallas-Fort Worth|Dallas Fort Worth|US|77|0
DAM|Damas|Damascus||SY|185|0
DMM|Dammam|Ad Dammam|King Fahd|SA|219|0
DAR|Dar es Salam|Dar es Salaam|Julius Nyerere|TZ|16|0
DRW|Darwin||Darwin / RAAF Darwin|AU|252|0
TAZ|Daşoguz||Dashoguz|TM|173|0
DAT|Datong||Datong Yungang|CN|223|0
DVO|Davao||Francisco Bangoy|PH|209|0
DEB|Debrecen|||HU|267|0
DEL|Delhi|New Delhi|Indira Gandhi|IN|202|0
DXN|Delhi Noida|Gautam Buddha Nagar|Noida|IN|202|0
DEN|Denver|||US|85|0
DSM|Des Moines|||US|77|0
DTW|Détroit||Detroit Metropolitan Wayne County|US|86|0
DIL|Dili||Presidente Nicolau Lobato|TL|187|0
DIR|Dire Dawa||Aba Tenna Dejazmach Yilma|ET|2|0
DJG|Djanet||Tiska Djanet|DZ|3|0
JED|Djeddah|Jeddah La Mecque Makkah Mecca Mekka Jedda Jiddah|King Abdulaziz|SA|219|0
DJE|Djerba|Mellita|Djerba Zarzis|TN|49|0
DZN|Djezkazgan|Zhezkazgan|Zhezkazgan National|KZ|170|0
JIB|Djibouti|Djibouti City|Djibouti-Ambouli|DJ|17|0
JIJ|Djidjiga|Jijiga|Gerad Wilwal|ET|2|0
JUB|Djouba|Juba||SS|24|0
DOH|Doha||Hamad|QA|218|0
DTM|Dortmund|||DE|263|0
DLA|Douala|||CM|18|0
DYU|Douchanbé|Dushanbe||TJ|189|0
DRS|Dresde|Dresden||DE|263|0
DWC|Dubaï||Al Maktoum|AE|188|0
DXB|Dubaï|||AE|188|0
DUB|Dublin|||IE|270|0
DBV|Dubrovnik||Dubrovnik Ruđer Bošković|HR|306|0
DNH|Dunhuang||Dunhuang Mogao|CN|223|0
DQM|Duqm|||OM|210|0
DUR|Durban||King Shaka|ZA|23|0
DUS|Düsseldorf|||DE|263|0
ELS|East London||King Phalo|ZA|23|0
EDI|Édimbourg|Ingliston|Edinburgh|GB|281|0
YEG|Edmonton|||CA|88|0
ETM|Eilat||Ramon|IL|196|0
EIN|Eindhoven|||NL|259|0
DBB|El Alamein|||EG|12|0
LAQ|El Beïda|Al Albraq|Al Abraq|LY|48|0
ELP|El Paso|||US|85|0
AAC|El-Arich|El Arish||EG|12|0
EDL|Eldoret|||KE|41|0
ENO|Encarnación||Teniente Ramon A. Ayub Gonzalez|PY|60|0
ENU|Enugu|Enegu|Akanu Ibiam|NG|29|0
EBL|Erbil|Arbil||IQ|174|0
EVN|Erevan|Yerevan|Zvartnots|AM|239|0
ERF|Erfurt||Erfurt-Weimar|DE|263|0
KDU|Eskerdou|Skardu||PK|199|0
AOE|Eskişehir||Hasan Polatkan|TR|275|0
ESM|Esmeraldas|Tachina|Carlos Concha Torres|EC|98|0
EHU|Ezhou||Ezhou Huahu|CN|223|0
LYP|Faisalabad|||PK|199|0
FAO|Faro||Faro - Gago Coutinho|PT|279|0
FEZ|Fès|Saïss|Fes Saïss|MA|13|0
FLR|Florence|Firenze|Florence , Peretola|IT|292|0
FLN|Florianópolis||Hercílio Luz|BR|150|0
FLL|Fort Lauderdale||Fort Lauderdale Hollywood|US|130|0
RSW|Fort Myers||Southwest Florida|US|130|0
FOR|Fortaleza||Pinto Martins|BR|91|0
IGU|Foz do Iguaçu||Cataratas|BR|57|0
FRA|Francfort|Frankfurt am Main|Frankfurt Main|DE|263|0
HHN|Francfort-Hahn|Frankfurt am Main|Frankfurt-Hahn|DE|263|0
FRW|Francistown||Phillip Gaonwe Matante|BW|21|0
FPO|Freeport||Grand Bahama|BS|129|0
FNA|Freetown||Lungi|SL|20|0
FAT|Fresno||Fresno Yosemite|US|112|0
FDH|Friedrichshafen||Bodensee Friedrichshafen|DE|263|0
FUE|Fuerteventura|El Matorral||ES|242|0
FJR|Fujaïrah|||AE|188|0
FUK|Fukuoka|||JP|230|0
FOC|Fuzhou||Fuzhou Changle|CN|223|0
GBE|Gaborone||Sir Seretse Khama|BW|21|0
GNJ|Gandja|Ganja||AZ|176|0
GOU|Garoua|||CM|18|0
GZT|Gaziantep||Gaziantep Oğuzeli|TR|275|0
GDN|Gdańsk||Gdańsk Lech Wałęsa|PL|305|0
GES|General Santos|||PH|209|0
GOA|Gênes|Genova|Genoa Cristoforo Colombo|IT|292|0
GVA|Genève|Geneva||CH|307|0
GRJ|George|||ZA|23|0
GCM|George Town||Owen Roberts|KY|76|0
PEN|George Town|Penang||MY|204|0
GEO|Georgetown Guyana|Georgetown|Cheddi Jagan|GY|99|0
GRO|Gérone|Girona|Girona-Costa Brava|ES|283|0
GIB|Gibraltar|||GI|271|0
GLA|Glasgow|||GB|281|0
PIK|Glasgow|Prestwick|Glasgow Prestwick|GB|281|0
GOI|Goa|Vasco da Gama|Goa Dabolim|IN|202|0
GYN|Goiânia||Santa Genoveva|BR|150|0
OOL|Gold Coast|||AU|250|0
GOM|Goma|||CD|27|0
YNY|Gonghang-ro||Yangyang|KR|222|0
GOT|Göteborg||Göteborg Landvetter|SE|298|0
AGT|Gran Ciudad del Este|Ciudad del Este|Guaraní|PY|60|0
GRR|Grand Rapids||Gerald R. Ford|US|86|0
GRZ|Graz|Feldkirchen bei Graz||AT|302|0
GSO|Greensboro||Piedmont Triad|US|130|0
GRQ|Groningue|Groningen|Groningen Eelde|NL|259|0
GRV|Grozny||Akhmat Kadyrov Grozny|RU|286|0
GDL|Guadalajara|||MX|123|0
PTP|Guadeloupe|Pointe-à-Pitre Pointe-à-Pitre|Maryse Condé|GP|96|0
GUM|Guam|Hagåtña|Antonio B. Won Pat|GU|329|0
BJX|Guanajuato|Silao||MX|123|0
CAN|Guangzhou||Guangzhou Baiyun|CN|223|0
GUA|Guatemala|Guatemala City|La Aurora|GT|97|0
GYE|Guayaquil||José Joaquín de Olmedo|EC|98|0
KWL|Guilin||Guilin Liangjiang|CN|223|0
KWE|Guiyang||Guiyang Longdongbao|CN|223|0
GAU|Guwahati||Lokpriya Gopinath Bordoloi|IN|202|0
GWD|Gwadar|Gurandani|New Gwadar|PK|199|0
LWN|Gyumri||Shirak|AM|239|0
HAQ|Haa Dhaalu Atoll||Hanimaadhoo|MV|313|0
HAK|Haikou||Haikou Meilan|CN|223|0
HAS|Haïl|||SA|219|0
HPH|Haïphong||Cat Bi|VN|190|0
HKD|Hakodate|||JP|230|0
YHZ|Halifax||Halifax / Stanfield|CA|100|0
HWR|Halwara|||IN|202|0
HAM|Hambourg|Hamburg|Hamburg Helmut Schmidt|DE|263|0
YHM|Hamilton||John C. Munro Hamilton|CA|163|0
RSI|Hanak||Red Sea|SA|219|0
HGH|Hangzhou||Hangzhou Xiaoshan|CN|223|0
HAN|Hanoï||Noi Bai|VN|190|0
HAJ|Hanovre|Hannover||DE|263|0
HRE|Harare||Robert Gabriel Mugabe|ZW|22|0
HRB|Harbin||Harbin Taiping|CN|223|0
HGA|Hargeisa||Egal|SO|39|0
MDT|Harrisburg|||US|130|0
EVE|Harstad|Evenes|Harstad/Narvik|NO|287|0
BDL|Hartford||Bradley|US|130|0
HDY|Hat Yai|||TH|177|0
AWA|Hawassa|||ET|2|0
HFE|Hefei||Hefei Xinqiao|CN|223|0
HEL|Helsinki||Helsinki Vantaa|FI|273|0
HER|Héraklion||Heraklion Nikos Kazantzakis|GR|261|0
HEA|Hérat|Guzara|Herat - Khwaja Abdullah Ansari|AF|197|0
HMO|Hermosillo||General Ignacio L. Pesqueira|MX|102|0
HIJ|Hiroshima|||JP|230|0
HSS|Hisar||Maharaja Agrasen|IN|202|0
SGN|Hô Chi Minh-Ville|Ho Chi Minh City|Tan Son Nhat|VN|190|0
HBA|Hobart|||AU|253|0
HET|Hohhot||Hohhot Shengle|CN|223|0
HOG|Holguín||Frank Pais|CU|101|0
HKG|Hong Kong|||HK|191|0
HIR|Honiara|||SB|328|0
HNL|Honolulu||Daniel K. Inouye|US|330|0
HOU|Houston||William P. Hobby|US|77|0
IAH|Houston||George Bush Intercontinental|US|77|0
HIA|Huai'an||Huai'an Lianshui|CN|223|0
HUN|Hualien|Hualien City|Hualien Chiashan|TW|226|0
TXN|Huangshan||Huangshan Tunxi|CN|223|0
HUX|Huatulco||Bahías de Huatulco|MX|123|0
HUI|Huế||Phu Bai|VN|190|0
HRG|Hurghada|||EG|12|0
MZG|Huxi||Penghu Magong|TW|226|0
HYD|Hyderabad||Rajiv Gandhi|IN|202|0
YKS|Iakoutsk|Yakutsk|Platon Oyunsky Yakutsk|RU|236|0
IAR|Iaroslavl|Tunoshna|Golden Ring Yaroslavl|RU|286|0
IAS|Iași|||RO|266|0
IBR|Ibaraki|Omitama||JP|230|0
IBZ|Ibiza|||ES|283|0
SVX|Iekaterinbourg|Yekaterinburg|Koltsovo|RU|238|0
IOM|Île de Man|Castletown|Isle of Man|IM|274|0
IPC|Île de Pâques|Isla De Pascua|Mataveri|CL|322|0
MRU|Île Maurice|Plaine Magnien Mauritius|Sir Seewoosagur Ramgoolam|MU|314|0
ILO|Iloïlo|Cabatuan||PH|209|0
ILR|Ilorin||General Tunde Idiagbon|NG|29|0
JAV|Ilulissat|||GL|133|0
IMF|Imphāl||Bir Tikendrajit|IN|202|0
IND|Indianapolis|||US|103|0
IDR|Indore||Devi Ahilya Bai Holkar|IN|202|0
INN|Innsbruck|||AT|302|0
UUS|Ioujno-Sakhalinsk|Yuzhno-Sakhalinsk||RU|220|0
IQQ|Iquique||Diego Aracena|CL|148|0
IQT|Iquitos||Coronel FAP Francisco Secada Vignetta|PE|111|0
IKT|Irkoutsk|Irkutsk||RU|193|0
ISB|Islamabad|Attock||PK|199|0
IFN|Ispahan|Isfahan|Isfahan Shahid Beheshti|IR|228|0
IST|Istanbul|||TR|275|0
SAW|Istanbul|Pendik|Istanbul Sabiha Gökçen|TR|275|0
IVL|Ivalo|||FI|273|0
ADB|Izmir|Gaziemir|Adnan Menderes|TR|275|0
JAX|Jacksonville|||US|130|0
JAF|Jaffna|||LK|184|0
JAI|Jaipur|||IN|202|0
CGK|Jakarta||Soekarno-Hatta|ID|194|0
HLP|Jakarta||Halim Perdanakusuma|ID|194|0
DJJ|Jayapura|Sentani|Dortheys Hiyo Eluay|ID|195|0
CJU|Jeju|Jeju City||KR|222|0
MWX|Jeolla du Sud|Muan||KR|222|0
JGN|Jiayuguan|||CN|223|0
SWA|Jieyang||Jieyang Chaoshan|CN|223|0
GJL|Jijel|Tahir|Jijel Ferhat Abbas|DZ|3|0
TNA|Jinan||Jinan Yaoqiang|CN|223|0
JHG|Jinghong||Xishuangbanna Gasa|CN|223|0
JPA|João Pessoa||Presidente Castro Pinto|BR|91|0
JNB|Johannesbourg|Johannesburg|O.R. Tambo|ZA|23|0
HLA|Johannesburg||Lanseria|ZA|23|0
JHB|Johor|Johor Bahru|Senai|MY|204|0
JUL|Juliaca||Inca Manco Capac|PE|111|0
KBL|Kaboul|Kabul||AF|197|0
KHG|Kachgar|Kashgar|Kashgar Laining|CN|223|0
KAD|Kaduna|||NG|29|0
KOJ|Kagoshima|||JP|230|0
OGG|Kahului|||US|330|0
KOA|Kailua-Kona||Ellison Onizuka Kona at Keāhole|US|330|0
KLO|Kalibo|||PH|209|0
KGD|Kaliningrad||Khrabrovo|RU|277|0
EBB|Kampala|Entebbe||UG|25|0
KMQ|Kanazawa||Komatsu / JASDF Komatsu Air Base|JP|230|0
KDH|Kandahâr||Ahmad Shah Baba|AF|197|0
CNN|Kannur|||IN|202|0
KAN|Kano||Mallam Aminu Kano|NG|29|0
MCI|Kansas City|||US|77|0
KHH|Kaohsiung|||TW|226|0
KHI|Karachi||Jinnah|PK|199|0
KGF|Karaganda||Sary-Arka|KZ|170|0
PYK|Karaj||Payam|IR|228|0
FKB|Karlsruhe|Rheinmünster|Karlsruhe Baden-Baden|DE|263|0
BBK|Kasane|||BW|21|0
KTM|Katmandou|Kathmandu|Tribhuvan|NP|200|0
KTW|Katowice||Katowice Wojciech Korfanty|PL|305|0
KUN|Kaunas|||LT|303|0
KVA|Kavála||Kavala Alexander the Great|GR|261|0
ASR|Kayseri||Kayseri Erkilet|TR|275|0
KZN|Kazan|||RU|286|0
KEF|Keflavík|Reykjavík||IS|246|0
YLW|Kelowna|||CA|165|0
KEJ|Kemerovo||Alexei Leonov Kemerovo|RU|212|0
KER|Kerman||Ayatollah Hashemi Rafsanjani|IR|228|0
KRT|Khartoum|||SD|26|0
LBD|Khodjent|Khujand||TJ|189|0
KGL|Kigali|||RW|27|0
KIM|Kimberley|||ZA|23|0
KIN|Kingston||Norman Manley|JM|106|0
SVD|Kingstown||Argyle|VC|158|0
FIH|Kinshasa||Ndjili|CD|28|0
CXI|Kiritimati||Cassidy|KI|331|0
KIK|Kirkouk|Kirkuk||IQ|174|0
KRN|Kiruna|||SE|298|0
FKI|Kisangani||Bangoka|CD|33|0
KIH|Kish|Kish Island||IR|228|0
KIS|Kisumu|||KE|41|0
KKJ|Kitakyūshū|||JP|230|0
KTT|Kittilä|||FI|273|0
KLU|Klagenfurt|Klagenfurt am Wörthersee||AT|302|0
NOC|Knock|Charlestown|Ireland West Knock|IE|270|0
TYS|Knoxville||McGhee Tyson|US|130|0
USM|Ko Samui|Na Thon|Samui|TH|177|0
UKB|Kobe|||JP|230|0
KCZ|Kōchi|Nankoku|Kochi Ryoma|JP|230|0
KOV|Kökşetaw|Kokshetau||KZ|170|0
KYA|Konya|||TR|275|0
KGS|Kos|Kos Island|Kos "Ippokratis"|GR|261|0
KSN|Kostanaï|Kostanay||KZ|170|0
BKI|Kota Kinabalu|||MY|204|0
KUT|Koutaïssi|Kopitnari|David the Builder Kutaisi|GE|227|0
KWI|Koweït|Kuwait City|Kuwait|KW|205|0
KBV|Krabi|||TH|177|0
KRR|Krasnodar||Krasnodar Pashkovsky|RU|286|0
KJA|Krasnoïarsk|Krasnoyarsk||RU|203|0
KRS|Kristiansand|||NO|287|0
KUL|Kuala Lumpur|Sepang||MY|204|0
PNK|Kubu Raya|Pontianak|Supadio|ID|216|0
KCH|Kuching|||MY|204|0
TJU|Kulob|||TJ|189|0
KMJ|Kumamoto|||JP|230|0
KMS|Kumasi||Prempeh I|GH|1|0
KMG|Kunming||Kunming Changshui|CN|223|0
KUO|Kuopio|||FI|273|0
KZO|Kyzylorda||Korkyt Ata|KZ|170|0
CHQ|La Canée|Souda|Chania|GR|261|0
HAV|La Havane|Havana|José Martí|CU|101|0
MSY|La Nouvelle-Orléans|New Orleans|Louis Armstrong New Orleans|US|77|0
LPB|La Paz||El Alto|BO|110|0
RUN|La Réunion|Sainte-Marie Saint-Denis|Roland Garros|RE|316|0
ZSE|La Réunion Saint-Pierre|Saint-Pierre|Saint-Pierre Pierrefonds|RE|316|0
LRM|La Romana||Casa De Campo|DO|149|0
EUN|Laâyoune|El Aaiún|Laayoune Hassan I|EH|19|0
LAE|Lae||Nadzab Tomodachi|PG|342|0
LOS|Lagos||Murtala Muhammed|NG|29|0
LHE|Lahore||Allama Iqbal|PK|199|0
SUF|Lamezia Terme||Lamezia Terme Sant'Eufemia|IT|292|0
LGK|Langkawi|||MY|204|0
ACE|Lanzarote|San Bartolomé Arrecife|César Manrique-Lanzarote|ES|242|0
LHW|Lanzhou||Lanzhou Zhongchuan|CN|223|0
LAO|Laoag|Laoag City||PH|209|0
LPP|Lappeenranta|||FI|273|0
LCA|Larnaca|||CY|211|0
LPA|Las Palmas de Grande Canarie|Gran Canaria Island|Gran Canaria|ES|242|0
LAS|Las Vegas||Harry Reid|US|112|0
CAI|Le Caire|Cairo||EG|12|0
SPX|Le Caire|Al Jiza|Sphinx|EG|12|0
CPT|Le Cap|Cape Town||ZA|23|0
LBA|Leeds Bradford|Leeds||GB|281|0
DRP|Legazpi||Bicol|PH|209|0
LEJ|Leipzig|Schkeuditz|Leipzig/Halle|DE|263|0
LXA|Lhassa|Shannan|Lhasa Gonggar|CN|223|0
LYG|Lianyungang||Lianyungang Huaguoshan|CN|223|0
LIR|Liberia||Daniel Oduber Quirós|CR|80|0
LBV|Libreville||Libreville Leon M'ba|GA|30|0
LIH|Lihue|||US|330|0
LJG|Lijiang||Lijiang Sanyi|CN|223|0
LIL|Lille|Lesquin||FR|288|0
LLW|Lilongwe|Lumbadzi|Kamuzu|MW|9|0
LIM|Lima||Jorge Chávez|PE|111|0
LPI|Linköping||Linköping City|SE|298|0
LNZ|Linz||Linz-Hörsching|AT|302|0
PAD|Lippstadt|Büren|Paderborn Lippstadt|DE|263|0
LIS|Lisbonne|Lisbon|Lisbon Humberto Delgado|PT|279|0
LPL|Liverpool||Liverpool John Lennon|GB|281|0
LVI|Livingstone||Harry Mwanga Nkumbula|ZM|34|0
LJU|Ljubljana|Zgornji Brnik|Ljubljana Jože Pučnik|SI|280|0
LFW|Lomé||Lomé–Tokoin|TG|31|0
LGW|Londres|London|London Gatwick|GB|281|0
LHR|Londres|London|London Heathrow|GB|281|0
LTN|Londres|Luton|London Luton|GB|281|0
STN|Londres|London|London Stansted|GB|281|0
LGB|Long Beach|||US|112|0
LTO|Loreto|||MX|120|0
LAX|Los Angeles|||US|112|0
SDF|Louisville||Louisville Muhammad Ali|US|108|0
LXR|Louxor|Luxor||EG|12|0
NBJ|Luanda||Dr. Antonio Agostinho Neto|AO|32|0
LPQ|Luang Prabang|Luang Phabang||LA|234|0
LUZ|Lublin|||PL|305|0
FBM|Lubumbashi|||CD|33|0
LKO|Lucknow||Chaudhary Charan Singh|IN|202|0
LLA|Luleå|||SE|298|0
LYA|Luoyang||Luoyang Beijiao|CN|223|0
LUN|Lusaka||Kenneth Kaunda|ZM|34|0
LUX|Luxembourg||Luxembourg-Findel|LU|282|0
LYS|Lyon|Colombier-Saugnieu|Lyon Saint-Exupéry|FR|288|0
MST|Maastricht||Maastricht Aachen|NL|259|0
MFM|Macao|Nossa Senhora do Carmo|Macau|MO|206|0
MCZ|Maceió||Zumbi dos Palmares|BR|114|0
MHD|Machhad|Mashhad||IR|228|0
FNC|Madère|Funchal|Cristiano Ronaldo|PT|245|0
MAD|Madrid||Adolfo Suárez Madrid–Barajas|ES|283|0
MQF|Magnitogorsk|||RU|238|0
MJN|Mahajanga||Amborovy|MG|308|0
MIU|Maiduguri|||NG|29|0
MAJ|Majuro|Majuro Atoll|Marshall Islands|MH|333|0
UPG|Makassar||Sultan Hasanuddin|ID|208|0
MCX|Makhatchkala|Makhachkala|Makhachkala Uytash|RU|286|0
SSG|Malabo|||GQ|35|0
AGP|Malaga||Málaga-Costa del Sol|ES|283|0
MLE|Malé||Velana|MV|313|0
MMX|Malmö||Malmö Sturup|SE|298|0
MLA|Malte|Valletta|Malta|MT|284|0
MDC|Manado||Sam Ratulangi|ID|208|0
MGA|Managua||Augusto C. Sandino (Managua)|NI|115|0
MAO|Manaus||Eduardo Gomes|BR|116|0
MAN|Manchester|||GB|281|0
MDL|Mandalay|||MM|237|0
IXE|Mangalore|Mangaluru||IN|202|0
CRK|Manille|Mabalacat|Clark / Clark Air Base|PH|209|0
MNL|Manille|Manila|Ninoy Aquino|PH|209|0
SHO|Manzini|Mpaka|King Mswati III|SZ|38|0
MPM|Maputo|||MZ|36|0
MAR|Maracaibo||La Chinita|VE|74|0
RAK|Marrakech|Marrakesh|Marrakesh Menara|MA|13|0
RMF|Marsa Alam|||EG|12|0
MUH|Marsa Matruh||Mersa Matruh|EG|12|0
MRS|Marseille|Marignane|Marseille Provence|FR|288|0
FDF|Martinique|Fort-de-France Fort-de-France|Martinique Aimé Césaire|MQ|118|0
MCT|Mascate|Muscat||OM|210|0
MSU|Maseru||Moshoeshoe I|LS|37|0
LOP|Mataram||Lombok|ID|208|0
MYJ|Matsuyama|||JP|230|0
MUB|Maun|||BW|21|0
DZA|Mayotte|Dzaoudzi Dzaoudzi|Dzaoudzi Pamandzi|YT|315|0
MZR|Mazâr-e Charîf|Mazar-i-Sharif||AF|197|0
MZT|Mazatlán||General Rafael Buelna|MX|120|0
MQP|Mbombela||Kruger Mpumalanga|ZA|23|0
KNO|Medan|Beringin|Kualanamu|ID|194|0
MDE|Medellín||Jose Maria Córdova|CO|69|0
MED|Médine|Medina Madinah Medinah|Prince Mohammad Bin Abdulaziz|SA|219|0
AVV|Melbourne|Geelong|Melbourne Avalon|AU|256|0
MEL|Melbourne|||AU|256|0
FMM|Memmingen||Memmingen Allgau|DE|263|0
MEM|Memphis||Frederick W. Smith|US|77|0
MDZ|Mendoza||Governor Francisco Gabrielli|AR|56|0
MID|Mérida||Manuel Crescencio Rejón|MX|122|0
MEX|Mexico|Mexico City|Mexico City Benito Juárez|MX|123|0
NLU|Mexico Felipe Ángeles|Mexico City|Felipe Ángeles|MX|123|0
MFU|Mfuwe|||ZM|34|0
MIA|Miami|||US|130|0
LIN|Milan|Segrate|Milano Linate|IT|292|0
MXP|Milan|Ferno|Milan Malpensa|IT|292|0
BGY|Milan Bergame|Orio al Serio Bergamo|Il Caravaggio|IT|292|0
MKE|Milwaukee||General Mitchell|US|77|0
VXE|Mindelo|São Pedro|Cesaria Evora|CV|243|0
MRV|Mineralnye Vody|Mineralnyye Vody||RU|286|0
MSP|Minneapolis||Minneapolis–Saint Paul / Wold–Chamberlain Field|US|77|0
MAH|Minorque|Mahón Mahon Menorca|Menorca|ES|283|0
MSQ|Minsk||Minsk National|BY|285|0
KMI|Miyazaki|||JP|230|0
MGQ|Mogadiscio|Mogadishu|Aden Adde|SO|39|0
MBA|Mombasa||Moi|KE|41|0
ROB|Monrovia||Roberts|LR|40|0
MBJ|Montego Bay||Sangster|JM|106|0
MTY|Monterrey|||MX|126|0
MVD|Montevideo|Ciudad de la Costa|Carrasco General Cesáreo L. Berisso|UY|127|0
MPL|Montpellier||Montpellier-Méditerranée|FR|288|0
YUL|Montréal||Montreal / Pierre Elliott Trudeau|CA|163|0
GOX|Mopa||Manohar|IN|202|0
MLM|Morelia||General Francisco J. Mujica|MX|123|0
DME|Moscou|Moscow|Domodedovo|RU|286|0
SVO|Moscou|Moscow|Sheremetyevo|RU|286|0
VKO|Moscou|Moscow|Vnukovo|RU|286|0
ZIA|Moscou|Moscow|Zhukovsky|RU|286|0
OMO|Mostar|||BA|294|0
MMK|Mourmansk|Murmansk|Emperor Nicholas II Murmansk|RU|286|0
MUX|Multan|||PK|199|0
MUC|Munich|||DE|263|0
FMO|Münster|Greven|Münster Osnabrück|DE|263|0
RMU|Murcie|Corvera|Region of Murcia|ES|283|0
MWZ|Mwanza|||TZ|16|0
MYR|Myrtle Beach|||US|130|0
NDJ|N'Djaména|||TD|42|0
NAN|Nadi|||FJ|324|0
NJF|Nadjaf|Najaf|Al Najaf|IQ|174|0
NDR|Nador|Al Aaroui|Nador Al Aaroui|MA|13|0
NGS|Nagasaki|||JP|230|0
NGO|Nagoya|Tokoname|Chubu Centrair|JP|230|0
NAG|Nagpur||Dr. Babasaheb Ambedkar|IN|202|0
OKA|Naha|||JP|230|0
NBO|Nairobi||Jomo Kenyatta|KE|41|0
NAJ|Nakhchivan|||AZ|176|0
APL|Nampula|||MZ|36|0
KHN|Nanchang||Nanchang Changbei|CN|223|0
NKG|Nankin|Nanjing|Nanjing Lukou|CN|223|0
NNG|Nanning||Nanning Wuxu|CN|223|0
NTE|Nantes||Nantes Atlantique|FR|288|0
NAP|Naples|Napoli||IT|292|0
BNA|Nashville|||US|77|0
ISK|Nasik|Nashik||IN|202|0
NAS|Nassau||Lynden Pindling|BS|129|0
NAT|Natal||Rio Grande do Norte/São Gonçalo do Amarante–Governador Aluízio Alves|BR|91|0
NVT|Navegantes||Ministro Victor Konder|BR|150|0
NMI|Navi Mumbai|||IN|202|0
NYT|Naypyidaw|Naypyitaw|Nay Pyi Taw|MM|237|0
NLA|Ndola||Simon Mwansa Kapwepwe|ZM|34|0
NQN|Neuquén||Presidente Perón|AR|56|0
NAV|Nevşehir||Nevşehir Kapadokya|TR|275|0
EWR|New York|Newark|Newark Liberty|US|130|0
JFK|New York||John F. Kennedy|US|130|0
LGA|New York||LaGuardia|US|130|0
SWF|Newburgh||New York Stewart|US|130|0
NCL|Newcastle|Newcastle upon Tyne||GB|281|0
NTL|Newcastle|Williamtown||AU|258|0
CXR|Nha Trang||Cam Ranh / Cam Ranh Air Base|VN|190|0
NIM|Niamey||Diori Hamani|NE|43|0
NCE|Nice||Nice-Côte d'Azur|FR|288|0
ECN|Nicosie (Chypre du Nord)|Tymbou Ercan Lefkosa|Ercan|CY|211|0
KIJ|Niigata|||JP|230|0
NJC|Nijnevartovsk|Nizhnevartovsk||RU|238|0
GOJ|Nijni Novgorod|Nizhny Novgorod|Nizhny Novgorod / Strigino|RU|286|0
NGB|Ningbo||Ningbo Lishe|CN|223|0
INI|Niš||Niš Constantine the Great|RS|262|0
ORF|Norfolk|||US|130|0
NSK|Norilsk||Alykel|RU|203|0
NOS|Nosy Be|||MG|308|0
EMA|Nottingham East Midlands|Nottingham|East Midlands|GB|281|0
NDB|Nouadhibou|||MR|44|0
NKC|Nouakchott||Nouakchott–Oumtounsy|MR|44|0
NCU|Noukous|Nukus||UZ|221|0
NOU|Nouméa||La Tontouta|NC|338|0
OVB|Novossibirsk|Novosibirsk|Novosibirsk Tolmachevo|RU|213|0
TBU|Nukuʻalofa|Nuku'alofa|Fua'amotu|TO|347|0
NUE|Nuremberg|||DE|263|0
GOH|Nuuk|||GL|133|0
OAK|Oakland||Oakland San Francisco Bay|US|112|0
OAX|Oaxaca de Juárez|Oaxaca|Xoxocotlán|MX|123|0
OSS|Och|Osh||KG|180|0
ODE|Odense||Odense Hans Christian Andersen|DK|269|0
OEC|Oecussi-Ambeno||Oecusse Route of the Sandalwood|TL|187|0
OKJ|Okayama||Okayama Momotaro|JP|230|0
OKC|Oklahoma City||OKC Will Rogers World|US|77|0
OLB|Olbia||Olbia Costa Smeralda|IT|292|0
SFS|Olongapo||Subic Bay / Naval Air Station Cubi Point|PH|209|0
OMA|Omaha||Eppley Airfield|US|77|0
OMS|Omsk||Omsk Central|RU|214|0
ONT|Ontario|||US|112|0
OMR|Oradea|||RO|266|0
ORN|Oran|Es-Sénia|Oran Es-Sénia (Ahmed Ben Bella)|DZ|3|0
SNA|Orange County Santa Ana|Santa Ana|John Wayne Orange County|US|112|0
AUA|Oranjestad||Queen Beatrix|AW|59|0
DSN|Ordos||Ordos Ejin Horo|CN|223|0
MCO|Orlando|||US|130|0
SFB|Orlando||Orlando Sanford|US|130|0
ORU|Oruro||Juan Mendoza|BO|110|0
ITM|Osaka||Osaka Itami|JP|230|0
KIX|Osaka||Kansai|JP|230|0
UKK|Öskemen|Ust-Kamenogorsk||KZ|170|0
OSL|Oslo|||NO|287|0
TRF|Oslo Torp|Sandefjord|Sandefjord , Torp|NO|287|0
OST|Ostende|Oostende|Ostend-Bruges|BE|265|0
OSR|Ostrava|Mošnov|Leoš Janáček Ostrava|CZ|290|0
YOW|Ottawa||Ottawa Macdonald-Cartier|CA|163|0
OUA|Ouagadougou||Ouagadougou Thomas Sankara|BF|45|0
OZZ|Ouarzazate|||MA|13|0
UFA|Oufa|Ufa||RU|238|0
OUD|Oujda|Ahl Angad|Oujda Angads|MA|13|0
UUD|Oulan-Oudé|Ulan Ude|Baikal|RU|193|0
OUL|Oulu|||FI|273|0
URA|Oural|Uralsk|Manshuk Mametova|KZ|170|0
UGC|Ourguentch|Urgench||UZ|221|0
OVD|Oviedo|Ranón|Asturias|ES|283|0
PDG|Padang||Minangkabau|ID|194|0
PPG|Pago Pago|||AS|339|0
PKZ|Pakxé|Pakse||LA|234|0
PLQ|Palanga|||LT|303|0
PMO|Palerme|Palermo|Falcone–Borsellino|IT|292|0
PSP|Palm Springs|||US|112|0
PMI|Palma de Majorque|Palma de Mallorca Mallorca||ES|283|0
XPL|Palmerola|||HN|160|0
PTY|Panama|Tocumen||PA|134|0
TAG|Panglao||Bohol-Panglao|PH|209|0
PFO|Paphos|||CY|211|0
PBM|Paramaribo||Johan Adolf Pengel|SR|135|0
PED|Pardubice|||CZ|290|0
CDG|Paris|Roissy|Charles de Gaulle|FR|288|0
ORY|Paris||Paris-Orly|FR|288|0
PWQ|Pavlodar|||KZ|170|0
PEV|Pécs||Pécs-Pogány|HU|267|0
PEK|Pékin|Beijing|Beijing Capital|CN|223|0
PKX|Pékin|Beijing|Beijing Daxing|CN|223|0
PNS|Pensacola|||US|77|0
IPH|Perak|Ipoh|Sultan Azlan Shah|MY|204|0
PEE|Perm|||RU|238|0
PEG|Pérouse|Perugia|Perugia San Francesco d'Assisi – Umbria|IT|292|0
PER|Perth|||AU|257|0
PSR|Pescara||Abruzzo|IT|292|0
PEW|Peshawar||Bacha Khan|PK|199|0
PPK|Petropavl|||KZ|170|0
PKC|Petropavlovsk-Kamtchatski|Petropavlovsk-Kamchatsky|Yelizovo|RU|198|0
PHL|Philadelphie|Philadelphia||US|130|0
SXM|Philipsburg|Sint Maarten|Princess Juliana|SX|113|0
KTI|Phnom Penh||Techo|KH|215|0
PHX|Phoenix||Phoenix Sky Harbor|US|136|0
PQC|Phú Quốc|Phu Quoc Island||VN|190|0
HKT|Phuket|||TH|177|0
PSA|Pise|Pisa||IT|292|0
PIT|Pittsburgh|||US|130|0
PDV|Plovdiv|||BG|297|0
MNI|Plymouth|Gerald's Park|John A. Osborne|MS|128|0
TGD|Podgorica||Podgorica / Podgorica Golubovci Airbase|ME|289|0
PNR|Pointe-Noire|Pointe Noire|Antonio Agostinho-Neto|CG|10|0
PHH|Pokhara|||NP|200|0
PTG|Polokwane|||ZA|23|0
PDL|Ponta Delgada||João Paulo II|PT|240|0
PMV|Porlamar|Isla Margarita|Del Caribe Santiago Mariño|VE|74|0
PLZ|Port Elizabeth|Gqeberha|Chief Dawid Stuurman|ZA|23|0
PHC|Port Harcourt|||NG|29|0
PHE|Port Hedland|||AU|257|0
POM|Port Moresby||Port Moresby Jacksons|PG|342|0
PAP|Port-au-Prince||Toussaint Louverture|HT|137|0
POS|Port-d'Espagne|Port of Spain|Piarco|TT|138|0
POG|Port-Gentil|Port Gentil||GA|30|0
PSD|Port-Saïd|Port Said||EG|12|0
PZU|Port-Soudan|Port Sudan|Port Sudan New|SD|26|0
VLI|Port-Vila|Port Vila|Bauerfield|VU|323|0
PDX|Portland|||US|112|0
PWM|Portland||Portland Jetport|US|130|0
OPO|Porto||Francisco de Sá Carneiro|PT|279|0
POA|Porto Alegre||Porto Alegre-Salgado Filho|BR|150|0
BPS|Porto Seguro|||BR|62|0
PVH|Porto Velho||Governador Jorge Teixeira de Oliveira|BR|139|0
FSC|Porto-Vecchio|Figari|Figari Sud-Corse|FR|288|0
POZ|Poznań||Poznań-Ławica|PL|305|0
PRG|Prague||Václav Havel Prague|CZ|290|0
RAI|Praia||Nelson Mandela|CV|243|0
PRN|Pristina|Prishtina|Priština Adem Jashari|XK|262|0
PVD|Providence||Rhode Island T. F. Green|US|130|0
PLS|Providenciales|||TC|94|0
PCL|Pucallpa||Cap FAP David Abenzur Rengifo|PE|111|0
PBC|Puebla||Hermanos Serdán|MX|123|0
PMC|Puerto Montt||El Tepual|CL|148|0
PPS|Puerto Princesa||Puerto Princesa / PAF Antonio Bautista Air Base|PH|209|0
PVR|Puerto Vallarta|||MX|63|0
PUY|Pula|||HR|306|0
PNQ|Pune|||IN|202|0
PUQ|Punta Arenas||President Carlos Ibáñez|CL|141|0
PUJ|Punta Cana|||DO|149|0
PUS|Pusan|Busan|Gimhae|KR|222|0
FNJ|Pyongyang||Pyongyang Sunan|KP|217|0
AQI|Qaisumah||Qaisumah–Hafar Al-Batin|SA|219|0
ELQ|Qasim|Qassim|Prince Naif bin Abdulaziz|SA|219|0
GSM|Qechm|Qeshm||IR|228|0
TAO|Qingdao||Qingdao Jiaodong|CN|223|0
NDG|Qiqihar||Qiqihar Sanjiazi|CN|223|0
JJN|Quanzhou||Quanzhou Jinjiang|CN|223|0
YQB|Québec||Quebec Jean Lesage|CA|163|0
ZQN|Queenstown|||NZ|318|0
QRO|Querétaro||Querétaro Intercontinental|MX|123|0
UET|Quetta|||PK|199|0
UIO|Quito||Mariscal Sucre|EC|98|0
RBA|Rabat||Rabat-Salé|MA|13|0
HSR|Rajkot|||IN|202|0
RDU|Raleigh||Raleigh-Durham|US|130|0
RGN|Rangoun|Yangon||MM|237|0
RKT|Ras Al Khaimah|||AE|188|0
REC|Recife||Recife/Guararapes - Gilberto Freyre|BR|143|0
RNO|Reno||Reno Tahoe|US|112|0
RES|Resistencia|||AR|56|0
REU|Reus|||ES|283|0
RHO|Rhodes||Rhodes "Diagoras"|GR|261|0
RIC|Richmond|||US|130|0
RIX|Riga|||LV|291|0
RJK|Rijeka|||HR|306|0
RMI|Rimini||Federico Fellini|IT|292|0
RBR|Rio Branco||Rio Branco-Plácido de Castro|BR|146|0
GIG|Rio de Janeiro||Rio de Janeiro Galeão – Tom Jobim|BR|150|0
SDU|Rio de Janeiro||Santos Dumont|BR|150|0
RGL|Río Gallegos||Piloto Civil Norberto Fernández|AR|56|0
RUH|Riyad|Riyadh|King Khalid|SA|219|0
RTB|Roatán|Coxen Hole|Juan Manuel Gálvez|HN|160|0
ROC|Rochester||Frederick Douglass Greater Rochester|US|130|0
CIA|Rome||Ciampino–G. B. Pastine|IT|292|0
FCO|Rome||Rome–Fiumicino Leonardo da Vinci|IT|292|0
ROS|Rosario||Rosario Islas Malvinas|AR|56|0
ROP|Rota Island||Rota|MP|344|0
RTM|Rotterdam||Rotterdam The Hague|NL|259|0
RVN|Rovaniemi|||FI|273|0
RZE|Rzeszów|Jasionka|Rzeszów-Jasionka|PL|305|0
SMF|Sacramento|||US|112|0
HSG|Saga||Kyushu Saga|JP|230|0
ANU|Saint John's|Osbourn|V. C. Bird|AG|54|0
SDQ|Saint-Domingue|Santo Domingo|Las Américas|DO|149|0
GND|Saint-Georges|Saint George's|Maurice Bishop|GD|95|0
SCQ|Saint-Jacques-de-Compostelle|Santiago de Compostela|Santiago-Rosalía de Castro|ES|283|0
YYT|Saint-Jean de Terre-Neuve|St. John's||CA|154|0
STL|Saint-Louis|St Louis|St. Louis Lambert|US|77|0
LED|Saint-Pétersbourg|St. Petersburg|Pulkovo|RU|286|0
SID|Sal|Espargos|Amílcar Cabral|CV|243|0
SLL|Salalah|||OM|210|0
SCR|Sälen Trysil|Malung-Sälen|Scandinavian Mountains|SE|298|0
SNC|Salinas||General Ulpiano Paez|EC|98|0
SLC|Salt Lake City|||US|85|0
SLA|Salta||Martín Miguel de Güemes|AR|56|0
SSA|Salvador||Deputado Luiz Eduardo Magalhães|BR|62|0
SZG|Salzbourg|Salzburg||AT|302|0
KUF|Samara||Kurumoch|RU|293|0
SKD|Samarcande|Samarkand||UZ|221|0
ADZ|San Andrés||Gustavo Rojas Pinilla|CO|69|0
SAT|San Antonio|||US|77|0
SBD|San Bernardino|||US|112|0
BRC|San Carlos de Bariloche||Teniente Luis Candelaria|AR|56|0
SAN|San Diego|||US|112|0
SFO|San Francisco|||US|112|0
SJC|San José||Mineta San Jose|US|112|0
SJO|San José||Juan Santamaría|CR|80|0
SJD|San José del Cabo||Los Cabos|MX|120|0
SJU|San Juan||Luis Munoz Marin|PR|140|0
CZM|San Miguel de Cozumel|Cozumel||MX|73|0
SAP|San Pedro Sula||Ramón Villeda Morales|HN|160|0
SAL|San Salvador||El Salvador Saint Óscar Arnulfo Romero y Galdámez|SV|89|0
ZSA|San Salvador|||BS|129|0
JUJ|San Salvador de Jujuy||Gobernador Horacio Guzman|AR|56|0
SAH|Sanaa|||YE|169|0
GNY|Şanlıurfa||Şanlıurfa GAP|TR|275|0
SNU|Santa Clara||Abel Santamaria|CU|101|0
VVI|Santa Cruz de la Sierra|Santa Cruz|Viru Viru|BO|110|0
SCL|Santiago||Comodoro Arturo Merino Benítez|CL|148|0
SCU|Santiago de Cuba|Santiago|Antonio Maceo|CU|101|0
STI|Santiago de los Caballeros|Santiago|Cibao|DO|149|0
JTR|Santorin|Santorini Island|Santorini|GR|261|0
SYX|Sanya||Sanya Phoenix|CN|223|0
SLZ|São Luís||Marechal Cunha Machado|BR|91|0
CGH|São Paulo||Congonhas–Deputado Freitas Nobre|BR|150|0
GRU|São Paulo||São Paulo/Guarulhos–Governor André Franco Montoro|BR|150|0
TMS|São Tomé|||ST|47|0
CTS|Sapporo||New Chitose|JP|230|0
ZAZ|Saragosse|Zaragoza||ES|283|0
SJJ|Sarajevo|||BA|294|0
SKX|Saransk|||RU|286|0
SRQ|Sarasota||Sarasota Bradenton|US|130|0
GSV|Saratov||Gagarin|RU|295|0
YXE|Saskatoon||Saskatoon John G. Diefenbaker|CA|144|0
SAV|Savannah||Savannah Hilton Head|US|130|0
GXF|Say'un|Seiyun|Seiyun Hadhramaut|YE|169|0
TAB|Scarborough||A.N.R. Robinson|TT|138|0
SEA|Seattle||Seattle–Tacoma|US|112|0
SRG|Semarang||Jenderal Ahmad Yani|ID|194|0
PLX|Semeï|Semey||KZ|170|0
SDJ|Sendai|Natori||JP|230|0
GMP|Séoul||Seoul Gimpo|KR|222|0
ICN|Séoul||Incheon|KR|222|0
SVQ|Séville|||ES|283|0
PVG|Shanghaï||Shanghai Pudong|CN|223|0
SHA|Shanghaï||Shanghai Hongqiao|CN|223|0
SNN|Shannon|||IE|270|0
NUM|Sharma||Neom Bay|SA|219|0
SHE|Shenyang||Shenyang Taoxian|CN|223|0
SZX|Shenzhen||Shenzhen Bao'an|CN|223|0
SJW|Shijiazhuang||Shijiazhuang Zhengding|CN|223|0
SAG|Shirdi|Kakadi||IN|202|0
FSZ|Shizuoka|Makinohara|Mount Fuji Shizuoka|JP|230|0
SKT|Sialkot|||PK|199|0
SBZ|Sibiu|||RO|266|0
BWA|Siddharthanagar||Gautam Buddha|NP|200|0
SAI|Siem Reap||Siem Reap-Angkor|KH|215|0
KOS|Sihanoukville|Preah Sihanouk|Sihanouk|KH|215|0
IXB|Siliguri||Bagdogra|IN|202|0
SIN|Singapour|Singapore|Singapore Changi|SG|224|0
SKP|Skopje|Ilinden||MK|296|0
SOF|Sofia|||BG|297|0
HMB|Sohag|Suhaj||EG|12|0
SKO|Sokoto||Sadiq Abubakar III|NG|29|0
AER|Sotchi|Sochi||RU|286|0
SUI|Soukhoumi|Sukhumi|Vladislav Ardzinba Sukhum|GE|227|0
SGC|Sourgout|Surgut||RU|238|0
SPU|Split||Split Saint Jerome|HR|306|0
GEG|Spokane|||US|112|0
IXZ|Sri Vijaya Puram|Port Blair|Veer Savarkar / INS Utkrosh|IN|202|0
SXR|Srinagar|||IN|202|0
PIE|St. Petersburg|Pinellas Park|St. Petersburg Clearwater|US|130|0
SVG|Stavanger||Stavanger , Sola|NO|287|0
ARN|Stockholm||Stockholm-Arlanda|SE|298|0
NYO|Stockholm|Nyköping|Stockholm Skavsta|SE|298|0
VST|Stockholm||Stockholm Västerås|SE|298|0
SXB|Strasbourg|||FR|288|0
STR|Stuttgart|||DE|263|0
SZB|Subang Jaya|Subang|Sultan Abdul Aziz Shah|MY|204|0
SCV|Suceava||Suceava Ștefan cel Mare|RO|266|0
SRE|Sucre||Alcantarí|BO|110|0
MCY|Sunshine Coast|Maroochydore||AU|250|0
SUB|Surabaya||Juanda|ID|194|0
SOC|Surakarta||Adisoemarmo|ID|194|0
STV|Surat|||IN|202|0
SUV|Suva|Nausori||FJ|324|0
WUX|Suzhou|Wuxi|Sunan Shuofang|CN|223|0
SYD|Sydney||Sydney Kingsford Smith|AU|258|0
WSI|Sydney||Western Sydney (Nancy-Bird Walton)|AU|258|0
ZYL|Sylhet||Osmany|BD|186|0
SYR|Syracuse||Syracuse Hancock|US|130|0
SZZ|Szczecin||Solidarity Szczecin–Goleniów|PL|305|0
DSY|Ta Noun||Dara Sakor|KH|215|0
TBZ|Tabriz|||IR|228|0
TUU|Tabuk||Prince Sultan bin Abdulaziz|SA|219|0
TAS|Tachkent|Tashkent||UZ|221|0
TIF|Taëf|Taif La Mecque Makkah||SA|219|0
KSA|Tafunsak|Okat|Kosrae|FM|332|0
PPT|Tahiti|Papeete|Fa'a'ā|PF|345|0
RMQ|Taichung||Taichung / Ching Chuang Kang Air Base|TW|226|0
TNN|Tainan||Tainan / Tainan Air Base|TW|226|0
TPE|Taipei|Taoyuan|Taiwan Taoyuan|TW|226|0
TSA|Taipei||Taipei Songshan|TW|226|0
TYN|Taiyuan||Taiyuan Wusu|CN|223|0
TAK|Takamatsu|||JP|230|0
CCP|Talcahuano|Concepcion|Carriel Sur|CL|148|0
TLL|Tallinn||Lennart Meri Tallinn|EE|299|0
TML|Tamale||Yakubu Tali|GH|1|0
TMR|Tamanrasset||Aguenar – Hadj Bey Akhamok|DZ|3|0
TMM|Tamatave|Toamasina|Toamasina Ambalamanasy|MG|308|0
IKU|Tamchy||Issyk-Kul|KG|180|0
TPA|Tampa|||US|130|0
TMP|Tampere||Tampere-Pirkkala|FI|273|0
TNG|Tanger|Tangier|Tangier Ibn Battuta|MA|13|0
TRW|Tarawa|South Tarawa|Bonriki|KI|346|0
DMB|Taraz|||KZ|170|0
TBS|Tbilissi|Tbilisi||GE|227|0
CEK|Tcheliabinsk|Chelyabinsk|Kurchatov Chelyabinsk|RU|238|0
HTA|Tchita|Chita|Chita-Kadala|RU|182|0
IKA|Téhéran|Tehran|Imam Khomeini|IR|228|0
THR|Téhéran|Tehran|Mehrabad|IR|228|0
TLV|Tel Aviv||Ben Gurion|IL|196|0
ZCO|Temuco||La Araucanía|CL|148|0
TFN|Tenerife Nord|Tenerife|Tenerife Norte-Ciudad de La Laguna|ES|242|0
TFS|Tenerife Sud|Tenerife|Tenerife Sur|ES|242|0
TET|Tete|||MZ|36|0
TTU|Tétouan||Sania Ramel|MA|13|0
SKG|Thessalonique|Thessaloniki|Thessaloniki Macedonia|GR|261|0
PBH|Thimphou|Paro||BT|229|0
TSN|Tianjin||Tianjin Binhai|CN|223|0
TIJ|Tijuana||General Abelardo L. Rodriguez|MX|112|0
TSR|Timișoara||Timișoara Traian Vuia|RO|266|0
TJM|Tioumen|Tyumen|Roshchino|RU|238|0
TIA|Tirana|Rinas|Tirana Mother Teresa|AL|300|0
TRZ|Tiruchirappalli|||IN|202|0
TIR|Tirupati|||IN|202|0
TLM|Tlemcen|Zenata|Zenata – Messali El Hadj|DZ|3|0
TKS|Tokushima||Tokushima Awaodori / JMSDF Tokushima Air Base|JP|230|0
HND|Tokyo||Tokyo Haneda|JP|230|0
NRT|Tokyo|Narita||JP|230|0
TLC|Toluca||Adolfo López Mateos|MX|123|0
TOM|Tombouctou|Timbuktu|Tombouktou|ML|5|0
TOF|Tomsk||Tomsk Kamov|RU|231|0
WTB|Toowoomba||Toowoomba Wellcamp|AU|250|0
YYZ|Toronto||Toronto Pearson|CA|163|0
EIS|Tortola|Beef Island|Terrance B. Lettsome|VG|164|0
TLS|Toulouse||Toulouse-Blagnac|FR|288|0
TRS|Trieste|Ronchi dei Legionari||IT|292|0
MJI|Tripoli||Mitiga|LY|48|0
TRV|Trivandrum|Thiruvananthapuram Thiruvananthapuram||IN|202|0
TOS|Tromsø|||NO|287|0
TRD|Trondheim||Trondheim , Værnes|NO|287|0
TRU|Trujillo||Capitán FAP Carlos Martínez de Pinillos|PE|111|0
TUS|Tucson|||US|136|0
TUC|Tucumán|San Miguel de Tucumán|Teniente Benjamín Matienzo|AR|56|0
TUL|Tulsa|||US|77|0
TQO|Tulum||Felipe Carrillo Puerto Tulum|MX|73|0
TUN|Tunis||Tunis Carthage|TN|49|0
TUK|Turbat|||PK|199|0
TRN|Turin|Caselle Torinese||IT|292|0
HSA|Turkestan|Turkıstan|Hazrat Sultan|KZ|170|0
CRZ|Türkmenabat|||TM|173|0
TKU|Turku|||FI|273|0
TZL|Tuzla|Dubrave Gornje||BA|294|0
UTH|Udon Thani|||TH|177|0
UBN|Ulaanbaatar||Ulaanbaatar Chinggis Khaan|MN|232|0
UME|Umeå|||SE|298|0
URC|Ürümqi||Ürümqi Tianshan|CN|223|0
UYU|Uyuni|Quijarro|Joya Andina|BO|110|0
VAA|Vaasa|||FI|273|0
BDQ|Vadodara|||IN|202|0
FAE|Vágar|||FO|244|0
VLC|Valence|Valencia||ES|283|0
VLN|Valencia||Arturo Michelena|VE|74|0
YVR|Vancouver|||CA|165|0
VRA|Varadero|Matanzas|Juan Gualberto Gomez|CU|101|0
VAR|Varna|||BG|297|0
WAW|Varsovie|Warsaw|Warsaw Chopin|PL|305|0
WMI|Varsovie|Nowy Dwór Mazowiecki|Warsaw Modlin|PL|305|0
VAV|Vava'u Island||Vava'u|TO|347|0
VCE|Venise|Venezia|Venice Marco Polo|IT|292|0
TSF|Venise Trévise|Treviso||IT|292|0
VER|Veracruz||General Heriberto Jara|MX|123|0
VRN|Vérone|Caselle|Verona Villafranca Valerio Catullo|IT|292|0
SEZ|Victoria||Seychelles|SC|312|0
YYJ|Victoria|||CA|165|0
VFA|Victoria Falls|||ZW|22|0
VIE|Vienne|Vienna||AT|302|0
VTE|Vientiane||Wattay|LA|234|0
UVF|Vieux Fort||Hewanorra|LC|156|0
VGA|Vijayawada|||IN|202|0
VSA|Villahermosa||Carlos Rovirosa Pérez|MX|123|0
VNO|Vilnius|||LT|303|0
VTZ|Visakhapatnam||Alluri Sitarama Raju (Vizag)|IN|202|0
VBY|Visby|||SE|298|0
VIX|Vitória||Eurico de Aguiar Salles|BR|150|0
VVO|Vladivostok|Artyom||RU|235|0
VOG|Volgograd|||RU|304|0
WLS|Wallis|Wallis Island|Hihifo|WF|349|0
WVB|Walvis Bay|||NA|50|0
DCA|Washington||Ronald Reagan Washington National|US|130|0
IAD|Washington|Dulles|Washington Dulles|US|130|0
NRN|Weeze||Weeze (Niederrhein)|DE|263|0
WLG|Wellington|||NZ|318|0
TKK|Weno|Weno Island|Chuuk|FM|321|0
WNZ|Wenzhou||Wenzhou Longwan|CN|223|0
CCK|West Island||Cocos (Keeling) Islands|CC|310|0
DJT|West Palm Beach||President Donald J. Trump|US|130|0
CUR|Willemstad||Hato|CW|82|0
WDH|Windhoek||Hosea Kutako|NA|50|0
YQG|Windsor|||CA|163|0
YWG|Winnipeg||Winnipeg / James Armstrong Richardson|CA|167|0
WRO|Wrocław||Copernicus Wrocław|PL|305|0
WUH|Wuhan||Wuhan Tianhe|CN|223|0
XIY|Xi'an||Xi'an Xianyang|CN|223|0
XMN|Xiamen||Xiamen Gaoqi|CN|223|0
XNN|Xining|Haidong|Xining Caojiabao|CN|223|0
YNB|Yanbu||Prince Abdulmohsen Bin Abdulaziz|SA|219|0
YNZ|Yancheng||Yancheng Nanyang|CN|223|0
YNT|Yantai||Yantai Penglai|CN|223|0
NSI|Yaoundé||Yaoundé Nsimalen|CM|18|0
INC|Yinchuan||Yinchuan Hedong|CN|223|0
YIW|Yiwu|||CN|223|0
YIA|Yogyakarta|||ID|194|0
YCU|Yuncheng||Yuncheng Yanhu|CN|223|0
ZAD|Zadar|||HR|306|0
OZG|Zagora|||MA|13|0
ZAG|Zagreb|Velika Gorica|Zagreb Franjo Tuđman|HR|306|0
ZAH|Zâhedân|||IR|228|0
ZAM|Zamboanga|||PH|209|0
ZTH|Zante|Zakynthos|Zakynthos "Dionysios Solomos"|GR|261|0
ZNZ|Zanzibar||Abeid Amani Karume|TZ|16|0
DYG|Zhangjiajie||Zhangjiajie Hehua|CN|223|0
ZHA|Zhanjiang||Zhanjiang Wuchuan|CN|223|0
CGO|Zhengzhou||Zhengzhou Xinzheng|CN|223|0
HSN|Zhoushan||Zhoushan Putuoshan|CN|223|0
ZUH|Zhuhai||Zhuhai Jinwan|CN|223|0
ZIH|Zihuatanejo|Ixtapa|Ixtapa-Zihuatanejo|MX|123|0
ZRH|Zurich|||CH|307|0
DAD|Đà Nẵng|Da Nang||VN|190|0
LCJ|Łódź||Łódź Władysław Reymont|PL|305|0
JEG|Aasiaat|||GL|133|1
ABR|Aberdeen|||US|77|1
ABI|Abilene|||US|77|1
MYG|Abraham Bay Settlement||Mayaguana|BS|129|1
AEU|Abu Musa||Abu Musa Island|IR|228|1
ABS|Abu Simbel|||EG|12|1
ADK|Adak|||US|51|1
AZR|Adrar||Touat-Cheikh Sidi Mohamed Belkebir|DZ|3|1
ADF|Adıyaman|||TR|275|1
IXA|Agartala||Agartala - Maharaja Bir Bikram|IN|202|1
AGR|Agra||Agra / Agra Air Force Station|IN|202|1
AJI|Ağrı|||TR|275|1
BQN|Aguadilla||Rafael Hernández|PR|140|1
AHE|Ahe|Ahe Atoll||PF|345|1
AJL|Aizawl||Lengpui|IN|202|1
AJA|Ajaccio||Ajaccio Napoléon Bonaparte|FR|288|1
KQH|Ajmer||Kishangarh Ajmer|IN|202|1
AXT|Akita|||JP|230|1
CAK|Akron||Akron Canton|US|130|1
AKU|Aksou|Aksu|Aksu Hongqipo|CN|223|1
AXU|Aksoum|Axum||ET|2|1
AKR|Akure|||NG|29|1
ABT|Al Bahah|Al-Baha|King Saud Bin Abdulaziz (Al Baha)|SA|219|1
AAY|Al Ghaydah|||YE|169|1
AHU|Al Hoceïma||Cherif Al Idrissi|MA|13|1
URY|Al Qurayyat|Gurayat|Gurayat Domestic|SA|219|1
EJH|Al Wajh||Al Wajh Domestic|SA|219|1
DWD|Al-Duwadmi|Dawadmi|Dawadmi Domestic|SA|219|1
ALS|Alamosa||San Luis Valley /Bergman Field|US|85|1
ABY|Albany||Southwest Georgia|US|130|1
ALH|Albany|||AU|257|1
ABX|Albury|East Albury||AU|256|1
TBH|Alcantara|Tablas Island|Tugdan|PH|209|1
AEX|Alexandria|||US|77|1
AXD|Alexandroúpoli|Alexandroupolis|Alexandroupoli Democritus|GR|261|1
AHO|Alghero||Alghero-Fertilia|IT|292|1
ASP|Alice Springs|||AU|252|1
IXD|Allahabad||Prayagraj|IN|202|1
ABE|Allentown||Lehigh Valley|US|130|1
AIA|Alliance||Alliance Municipal|US|85|1
LEI|Almería|||ES|283|1
GUR|Alotau|Gurney||PG|342|1
APN|Alpena||Alpena County|US|86|1
ALF|Alta|||NO|287|1
AFL|Alta Floresta||Piloto Osvaldo Marques Dias|BR|81|1
ATM|Altamira||Altamira Interstate|BR|147|1
AAT|Altay||Altay Xuedu|CN|223|1
LTI|Altay (Mongolie)|Altai||MN|192|1
AOO|Altoona||Altoona Blair County|US|130|1
TKN|Amagi||Tokunoshima|JP|230|1
AXJ|Amakusa|||JP|230|1
ASJ|Amami|||JP|230|1
AMA|Amarillo||Rick Husband Amarillo|US|77|1
MZH|Amasya||Amasya Merzifon|TR|275|1
AHA|Ambikapur||Maa Mahamaya|IN|202|1
ABL|Ambler|||US|52|1
AMV|Amderma|||RU|286|1
AVR|Amravati|||IN|202|1
AAA|Anaa|||PF|345|1
DYR|Anadyr||Ugolny Yuri Ryktheu|RU|172|1
YAA|Anahim Lake|||CA|165|1
AKP|Anaktuvuk Pass|||US|52|1
MRI|Anchorage||Merrill Field|US|52|1
AOI|Ancône|Falconara Marittima|Marche|IT|292|1
ANX|Andenes||Andøya , Andenes|NO|287|1
AZN|Andijan|||UZ|221|1
LEU|Andorre|La Seu d'Urgell Pyrenees and Andorra|Pirineus - la Seu d'Urgel|ES|283|1
ASD|Andros Town|||BS|129|1
AGH|Ängelholm||Ängelholm-Helsingborg|SE|298|1
MME|Angleterre du Nord-Est|Darlington|Teesside|GB|281|1
ANI|Aniak|||US|52|1
NCY|Annecy||Annecy Meythet|FR|288|1
AQG|Anqing||Anqing Tianzhushan / Anqing North Air Base|CN|223|1
AOG|Anshan||Anshan Teng'ao / Anshan Air Base|CN|223|1
AVA|Anshun||Anshun Huangguoshu|CN|223|1
HTY|Antakya||Hatay|TR|275|1
DIE|Antsiranana|Antisiranana|Arrachart|MG|308|1
ANR|Anvers|Antwerp|Antwerp (Deurne)|BE|265|1
ANV|Anvik|||US|52|1
APO|Apartadó|Carepa|Antonio Roldán Betancur|CO|69|1
ATW|Appleton|||US|77|1
AJU|Aracaju||Aracaju - Santa Maria|BR|114|1
ARU|Araçatuba|||BR|150|1
ARW|Arad|||RO|266|1
AUX|Araguaína|||BR|55|1
RAE|Arar||Arar Domestic|SA|219|1
AQA|Araraquara|||BR|150|1
AUC|Arauca||Santiago Perez|CO|69|1
AAX|Araxá||Romeu Zema|BR|150|1
AMH|Arba Minch|||ET|2|1
ACV|Arcata||California Redwood Coast-Humboldt County|US|112|1
ARC|Arctic Village|||US|52|1
ADU|Ardabil|||IR|228|1
ARH|Arkhangelsk|Archangelsk|Talagi|RU|286|1
AXM|Armenia||El Eden|CO|69|1
ARM|Armidale|||AU|258|1
ATC|Arthur's Town|||BS|129|1
RZV|Artvin|Rize|Rize–Artvin|TR|275|1
RUA|Arua|||UG|25|1
ARK|Arusha|||TZ|16|1
AXR|Arutua|||PF|345|1
AVK|Arvaikheer|||MN|232|1
AJR|Arvidsjaur|||SE|298|1
YIE|Arxan||Arxan Yi'ershi|CN|223|1
AKJ|Asahikawa|Higashikagura||JP|230|1
AVL|Asheville|||US|130|1
ASM|Asmara|||ER|4|1
ASO|Asosa|||ET|2|1
ASE|Aspen||Aspen-Pitkin County (Sardy Field)|US|85|1
PGU|Assalouyeh|Khiyaroo|Persian Gulf|IR|228|1
PDK|Atlanta||DeKalb Peachtree|US|130|1
ACY|Atlantic City|||US|130|1
KDM|Atoll Huvadhu|Huvadhu Atoll|Kaadedhdhoo|MV|313|1
ATK|Atqasuk||Atqasuk Edward Burnell Sr Memorial|US|52|1
AUQ|Atuona|Hiva Oa Island|Hiva Oa-Atuona|PF|334|1
AGS|Augusta||Augusta At Bush Field|US|130|1
AUG|Augusta||Augusta State|US|130|1
IXU|Aurangābād|||IN|202|1
ACI|Aurigny|Saint Anne|Alderney|GG|272|1
AUR|Aurillac|||FR|288|1
AVN|Avignon||Avignon Caumont|FR|288|1
KAT|Awanui||Kaitaia|NZ|318|1
AYP|Ayacucho||Air Force Colonel Alfredo Mendivil Duarte|PE|111|1
AYJ|Ayodhya|Faizabad|Maharshi Valmiki|IN|202|1
BJZ|Badajoz|||ES|283|1
BHV|Bahawâlpur|||PK|199|1
BJR|Baher Dar|Bahir Dar||ET|2|1
BHI|Bahía Blanca||Comandante Espora|AR|56|1
BSC|Bahía Solano||José Celestino Mutis|CO|69|1
BAY|Baia Mare|Tăuții-Măgherăuș|Maramureș|RO|266|1
VMU|Baimuru|||PG|342|1
AEB|Baise||Baise (Bose) Bama|CN|223|1
NBS|Baishan||Changbaishan|CN|223|1
BFL|Bakersfield||Meadows Field|US|112|1
BWO|Balakovo|||RU|295|1
OPU|Balimo|||PG|342|1
BKN|Balkanabat|||TM|173|1
BXH|Balkhash|||KZ|170|1
BNK|Ballina||Ballina Byron Gateway|AU|258|1
BZI|Balıkesir|||TR|275|1
BXR|Bam|||IR|228|1
BDH|Bandar Lengueh|Bandar Lengeh||IR|228|1
MRX|Bandar-e Mahchahr|Mahshahr||IR|228|1
FDU|Bandundu|||CD|28|1
BDO|Bandung||Husein Sastranegara|ID|194|1
BGR|Bangor|||US|130|1
BSD|Baoshan||Baoshan Yunrui|CN|223|1
BHB|Bar Harbor||Hancock County-Bar Harbor|US|130|1
BCA|Baracoa||Gustavo Rizo|CU|101|1
BCI|Barcaldine|||AU|250|1
BEK|Bareilly||Bareilly Air Force Station|IN|202|1
BNS|Barinas|||VE|74|1
BBN|Bario (Malaisie)|Bario||MY|204|1
BZL|Barisal|||BD|186|1
BRR|Barra|Eoligarry||GB|281|1
EJA|Barrancabermeja||Yariguíes|CO|69|1
YLK|Barrie||Barrie-Lake Simcoe|CA|163|1
BTI|Barter Island||Barter Island Long Range Radar Station|US|52|1
BSO|Basco|||PH|209|1
BHS|Bathurst|||AU|258|1
ZBF|Bathurst|South Tetagouche||CA|125|1
BAL|Batman|||TR|275|1
BTR|Baton Rouge||Baton Rouge Metropolitan|US|77|1
BJF|Båtsfjord|||NO|287|1
BBM|Battambang|||KH|215|1
BTC|Batticaloa|||LK|184|1
BCH|Baucau|||TL|187|1
JTC|Bauru||Bauru/Arealva–Moussa Nakhal Tobias State|BR|150|1
BYM|Bayamo||Carlos Manuel de Cespedes|CU|101|1
BYN|Bayankhongor|||MN|232|1
RLK|Baynnur|Bayannur|Bayannur Tianjitai|CN|223|1
BZX|Bazhong||Bazhong Enyang|CN|223|1
BPT|Beaumont||Jack Brooks|US|77|1
CBH|Béchar||Béchar Boudghene Ben Ali Lotfi|DZ|3|1
BKW|Beckley|Beaver|Raleigh County Memorial|US|130|1
BED|Bedford||Laurence G Hanscom Field|US|130|1
BEU|Bedourie|||AU|250|1
MFK|Beigan|Matsu|Matsu Beigan|TW|226|1
BHY|Beihai||Beihai Fucheng|CN|223|1
BHD|Belfast||George Best Belfast City|GB|281|1
IXG|Belgaum||Belagavi|IN|202|1
TZA|Belize City||Sir Barry Bowen Municipal|BZ|66|1
ZEL|Bella Bella||Bella Bella (Campbell Island)|CA|165|1
QBC|Bella Coola|||CA|165|1
BLV|Belleville||Scott AFB/Midamerica|US|77|1
BLI|Bellingham|||US|112|1
BEB|Benbecula|Balivanich||GB|281|1
BKS|Bengkulu||Fatmawati Soekarno|ID|194|1
BNI|Benin City|Benin||NG|29|1
BQU|Bequia||J F Mitchell|VC|158|1
BBO|Berbera|||SO|39|1
EGC|Bergerac||Bergerac Dordogne-Périgord|FR|288|1
BVG|Berlevåg|||NO|287|1
BRN|Berne|Bern||CH|307|1
BPY|Besalampy|||MG|308|1
BET|Bethel|||US|52|1
BZR|Béziers||Béziers Vias|FR|288|1
BHU|Bhavnagar|||IN|202|1
UKE|Bhawanipatna||Utkela|IN|202|1
BHJ|Bhuj|||IN|202|1
BIK|Biak||Frans Kaisiepo|ID|195|1
BIQ|Biarritz||Biarritz Pays Basque|FR|288|1
BFJ|Bijie||Bijie Feixiong|CN|223|1
PAB|Bilaspur|||IN|202|1
KPW|Bilibino|Keperveem||RU|172|1
BIL|Billings||Billings Logan|US|85|1
THG|Biloela||Thangool|AU|250|1
BMU|Bima||Sultan Muhammad Salahuddin|ID|208|1
BGM|Binghamton||Greater Binghamton/Edwin A Link field|US|130|1
BGG|Bingöl|||TR|275|1
BIR|Biratnagar|||NP|200|1
BVI|Birdsville|||AU|250|1
BIH|Bishop||Eastern Sierra|US|112|1
BIS|Bismarck||Bismarck Municipal|US|77|1
BKQ|Blackall|||AU|250|1
BQS|Blagovechtchensk|Blagoveschensk|Ignatyevo|RU|236|1
YBX|Blanc-Sablon||Lourdes-de-Blanc-Sablon|CA|67|1
BHE|Blenheim||Woodbourne|NZ|318|1
BMI|Bloomington||Central Illinois at Bloomington-Normal|US|77|1
BEF|Bluefields|||NI|115|1
BVB|Boa Vista||Atlas Brasil Cantanhede|BR|68|1
BOC|Bocas del Toro|Isla Colón|Bocas del Toro "Isla Colón"|PA|134|1
BJB|Bojnord|||IR|228|1
BPL|Bole||Bole Alashankou|CN|223|1
BZO|Bolzano|||IT|292|1
YVB|Bonaventure|||CA|163|1
YBY|Bonnyville|||CA|88|1
BOB|Bora-Bora|Motu Mute|Bora Bora|PF|345|1
BMW|Bordj Badji Mokhtar|||DZ|3|1
BLE|Borlange||Dala|SE|298|1
RNN|Bornholm|Rønne||DK|269|1
BYK|Bouaké|||CI|0|1
UAR|Bouarfa|||MA|13|1
BUZ|Bouchehr|Bushehr||IR|228|1
UUA|Bougoulma|Bugulma||RU|286|1
BLD|Boulder City||Boulder City Municipal|US|112|1
BQL|Boulia Airport||Boulia|AU|250|1
BRK|Bourke|||AU|258|1
BOH|Bournemouth|||GB|281|1
BVJ|Bovanenkovo|||RU|238|1
BZN|Bozeman||Bozeman Yellowstone|US|85|1
BWK|Brač|Gornji Humac||HR|306|1
BFD|Bradford|||US|130|1
BGC|Bragance|Bragança||PT|279|1
BRD|Brainerd||Brainerd Lakes|US|77|1
YBR|Brandon||Brandon Municipal|CA|167|1
BKG|Branson|||US|77|1
BTK|Bratsk|||RU|193|1
VBS|Brescia|Montichiari|Brescia Gabriele d'Annunzio|IT|292|1
YKF|Breslau||Region of Waterloo|CA|163|1
BVE|Brive-la-Gaillarde|Brive|Brive Souillac|FR|288|1
BRQ|Brno||Brno-Tuřany|CZ|290|1
BHQ|Broken Hill|||AU|251|1
BRO|Brownsville||Brownsville South Padre Island|US|77|1
BQK|Brunswick||Brunswick Golden Isles|US|130|1
BNN|Brønnøysund|Brønnøy|Brønnøysund , Brønnøy|NO|287|1
BGA|Bucaramanga||Palonegro|CO|69|1
BUN|Buenaventura||Gerardo Tobar López|CO|69|1
BUA|Buka|Buka Island||PG|319|1
UGA|Bulgan|||MN|232|1
BDB|Bundaberg|||AU|250|1
BUX|Bunia|||CD|33|1
BMV|Buôn Ma Thuột|||VN|190|1
BFV|Buriram||Buri Ram|TH|177|1
BRL|Burlington||Southeast Iowa|US|77|1
BTV|Burlington||Patrick Leahy Burlington|US|130|1
BWT|Burnie||Wynyard|AU|253|1
YPZ|Burns Lake|||CA|165|1
BTM|Butte||Bert Mooney|US|85|1
BXU|Butuan||Bancasi|PH|209|1
BZG|Bydgoszcz||Ignacy Jan Paderewski Bydgoszcz|PL|305|1
CAH|Cà Mau|Ca Mau City||VN|190|1
CAB|Cabinda|||AO|32|1
CFR|Caen||Caen Carpiquet|FR|288|1
CJA|Cajamarca||Mayor General FAP Armando Revoredo Iglesias|PE|111|1
CBQ|Calabar||Margaret Ekpo|NG|29|1
CJC|Calama||El Loa|CL|148|1
CYP|Calbayog|Calbayog City||PH|209|1
CLY|Calvi||Calvi Sainte Catherine|FR|288|1
VII|Cam Ranh|Vinh||VN|190|1
YBL|Campbell River|||CA|165|1
CAL|Campbeltown|||GB|281|1
CPE|Campeche||Ingeniero Alberto Acuña Ongay|MX|122|1
CPV|Campina Grande||Presidente João Suassuna|BR|91|1
CGR|Campo Grande|||BR|72|1
EBA|Campo nell'Elba||Marina di Campo|IT|292|1
CAW|Campos dos Goytacazes||Bartolomeu Lisandro|BR|150|1
CAJ|Canaima|||VE|74|1
CKZ|Çanakkale|||TR|275|1
CBR|Canberra|||AU|258|1
CIW|Canouan|||VC|158|1
CSK|Cap Skirring|||SN|15|1
CGI|Cap-Girardeau|Cape Girardeau||US|77|1
LUR|Cape Lisburne||Cape Lisburne LRRS|US|131|1
CCF|Carcassonne||Carcassonne Salvaza|FR|288|1
DNZ|Çardak|Denizli||TR|275|1
CLD|Carlsbad||McClellan-Palomar|US|112|1
CNM|Carlsbad||Cavern City Air Terminal|US|85|1
KLV|Carlsbad|Karlovy Vary||CZ|290|1
CVQ|Carnarvon|||AU|257|1
FAY|Caroline du Nord|Fayetteville|Fayetteville - Grannis Field|US|130|1
CUP|Carúpano||General Francisco Bermúdez|VE|74|1
CAT|Cascais|||PT|279|1
CAC|Cascavel||Coronel Adalberto Mendes da Silva|BR|150|1
CPR|Casper||Casper-Natrona County|US|85|1
CDT|Castelló de la Plana|Castellón de la Plana|Castellón-Costa Azahar|ES|283|1
YCG|Castlegar||Castlegar/West Kootenay|CA|165|1
DCM|Castres||Castres Mazamet|FR|288|1
SLU|Castries||George F. L. Charles|LC|156|1
TBI|Cat Island||New Bight|BS|129|1
MPH|Caticlan||Godofredo P. Ramos|PH|209|1
CBT|Catumbela|||AO|32|1
CYZ|Cauayan|Cauayan City||PH|209|1
CXJ|Caxias do Sul||Hugo Cantergiani|BR|150|1
SPR|Caye Ambergris|San Pedro|John Greif II|BZ|66|1
CUK|Caye Caulker|||BZ|66|1
CYC|Caye Chapel|||BZ|66|1
CCC|Cayo Coco||Jardines Del Rey|CU|101|1
CYO|Cayo Largo|Cayo Largo del Sur|Vilo Acuña|CU|101|1
CDC|Cedar City|||US|85|1
CID|Cedar Rapids||The Eastern Iowa|US|77|1
CED|Ceduna|||AU|249|1
NRR|Ceiba||José Aponte de la Torre|PR|140|1
RGO|Ch'ŏngjin|Hoemun-ri|Orang (Chongjin)|KP|217|1
PSO|Chachagüí||Antonio Nariño|CO|69|1
CHH|Chachapoyas|||PE|111|1
CDR|Chadron||Chadron Municipal|US|85|1
XCR|Châlons Vatry|Chalons en Champagne Reims||FR|288|1
CMF|Chambéry||Chambéry Aix les Bains|FR|288|1
BPX|Chamdo|Bangda|Qamdo Bangda|CN|223|1
CMI|Champaign-Urbana|Savoy|University of Illinois Willard|US|77|1
CHX|Changuinola||Changuinola Captain Manuel Niño|PA|134|1
CZX|Changzhou||Changzhou Benniu|CN|223|1
CHG|Chaoyang|Shuangta||CN|223|1
XAP|Chapecó||Serafin Enoss Bertaso|BR|150|1
CRW|Charleston||Yeager|US|130|1
NEV|Charlestown||Vance W. Amory|KN|155|1
CTL|Charleville|||AU|250|1
CHO|Charlottesville||Charlottesville Albemarle|US|130|1
YYG|Charlottetown|||CA|100|1
CHA|Chattanooga||Chattanooga Metropolitan (Lovell Field)|US|130|1
CDE|Chengde||Chengde Puning|CN|223|1
HCZ|Chenzhou||Chenzhou Beihu|CN|223|1
CEE|Cherepovets|||RU|286|1
CTM|Chetumal|||MX|73|1
CYS|Cheyenne||Cheyenne Jerry Olson Field|US|85|1
YMT|Chibougamau||Chapais|CA|163|1
GYY|Chicago|Gary|Gary/Chicago|US|77|1
CIF|Chifeng||Chifeng Yulong|CN|223|1
CHM|Chimbote||FAP Lieutenant Jaime Andres de Montreuil Morales|PE|111|1
VPY|Chimoio|||MZ|36|1
JKH|Chíos|Chios Island|Chios Island National|GR|261|1
SDW|Chipi||Sindhudurg|IN|202|1
CJL|Chitrâl|||PK|199|1
CTD|Chitré||Alonso Valderrama|PA|134|1
CKH|Chokurdah||Chokurdakh|RU|225|1
COQ|Choybalsan||Choibalsan|MN|183|1
CCZ|Chub Cay|||BS|129|1
CJM|Chumphon|||TH|177|1
YYQ|Churchill|||CA|167|1
CFG|Cienfuegos||Jaime Gonzalez|CU|101|1
CXP|Cilacap||Tunggul Wulung|ID|194|1
LUK|Cincinnati||Cincinnati Municipal Lunken Field|US|130|1
CME|Ciudad del Carmen|||MX|122|1
CEN|Ciudad Obregón|||MX|102|1
CKB|Clarksburg|Bridgeport|North Central West Virginia|US|130|1
CNJ|Cloncurry|||AU|250|1
CVN|Clovis||Clovis Municipal|US|85|1
MTT|Coatzacoalcos|Cosoleacaque|Minatitlán/Coatzacoalcos|MX|123|1
CAZ|Cobar|||AU|258|1
CIJ|Cobija||Capitán Aníbal Arab|BO|110|1
GDT|Cockburn Town||JAGS McCartney|TC|94|1
BBQ|Codrington||Burton-Nibbs|AG|54|1
COD|Cody||Yellowstone|US|85|1
CUQ|Coen|||AU|250|1
CFS|Coffs Harbour|||AU|258|1
CDB|Cold Bay|||US|131|1
CLQ|Colima||Licenciado Miguel de la Madrid|MX|123|1
CLL|College Station||Easterwood Field|US|77|1
ONX|Colón||Enrique Adolfo Jimenez|PA|134|1
CRI|Colonel Hill|||BS|129|1
CAE|Columbia||Columbia Metropolitan|US|130|1
COU|Columbia|||US|77|1
CSG|Columbus|||US|130|1
GTR|Columbus||Golden Triangle|US|77|1
LCK|Columbus||Rickenbacker|US|130|1
CIY|Comiso|||IT|292|1
YQQ|Comox||Comox Valley / CFB Comox|CA|165|1
VCS|Côn Đảo|Con Dao||VN|190|1
CCR|Concord||Buchanan Field|US|112|1
USA|Concord||Concord-Padgett|US|130|1
TZN|Congo Town|Andros||BS|129|1
CUF|Coni|Levaldigi|Cuneo|IT|292|1
CPD|Coober Pedy|||AU|249|1
CTN|Cooktown|||AU|250|1
OOM|Cooma||Cooma Snowy Mountains|AU|258|1
CNB|Coonamble Airport||Coonamble|AU|258|1
RKE|Copenhague|Roskilde|Copenhagen Roskilde|DK|269|1
CPO|Copiapó||Desierto de Atacama|CL|148|1
YZS|Coral Harbour|||CA|61|1
ODB|Cordoue|Córdoba||ES|283|1
CDV|Cordova||Merle K (Mudhole) Smith|US|52|1
TEQ|Çorlu||Tekirdağ Çorlu|TR|275|1
CZE|Coro||José Leonardo Chirinos|VE|74|1
USU|Coron||Francisco B. Reyes (Busuanga)|PH|209|1
CZH|Corozal|||BZ|66|1
CZU|Corozal||Las Brujas|CO|69|1
CRP|Corpus Christi|||US|77|1
CNQ|Corrientes|||AR|56|1
CEZ|Cortez||Cortez Municipal|US|85|1
CMG|Corumbá|||BR|72|1
CXB|Cox's Bazar|||BD|186|1
BBA|Coyhaique|Balmaceda||CL|148|1
YXC|Cranbrook||Cranbrook/Canadian Rockies|CA|88|1
CEC|Crescent City||Jack Mc Namara Field|US|112|1
CRV|Crotone|Isola di Capo Rizzuto|Crotone Sant'Anna Pythagoras|IT|292|1
CZS|Cruzeiro do Sul|||BR|146|1
CUC|Cúcuta||Camilo Daza|CO|69|1
CUE|Cuenca||Mariscal Lamar|EC|98|1
CPX|Culebra||Benjamin Rivera Noriega|PR|140|1
CUM|Cumaná||Antonio José de Sucre|VE|74|1
CMA|Cunnamulla Airport||Cunnamulla|AU|250|1
FCN|Cuxhaven|Wurster Nordseeküste|Sea- Cuxhaven/Nordholz / Nordholz Naval Airbase|DE|263|1
KME|Cyangugu|Kamembe||RW|27|1
DLZ|Dalanzadgad|||MN|232|1
DLU|Dali||Dali Fengyi|CN|223|1
DDG|Dandong||Dandong Langtou|CN|223|1
DGA|Dangriga|||BZ|66|1
DBR|Darbhanga|||IN|202|1
DAU|Daru|||PG|342|1
YDN|Dauphin||Dauphin Barker|CA|167|1
DAV|David||Enrique Malek|PA|134|1
YDA|Dawson City|||CA|83|1
DAY|Dayton||James M. Cox Dayton|US|130|1
DAB|Daytona Beach|||US|130|1
DZH|Dazhou||Dazhou Jinya|CN|223|1
SCC|Deadhorse|||US|52|1
DOL|Deauville||Deauville Normandie|FR|288|1
DEC|Decatur|||US|77|1
YDF|Deer Lake|||CA|154|1
DRG|Deering|||US|131|1
LUM|Dehong||Dehong Mangshi|CN|223|1
DED|Dehradun||Dehradun Jolly Grant|IN|202|1
HXD|Delingha||Haixi Delingha|CN|223|1
MJK|Denham||Shark Bay|AU|257|1
DEA|Dera Ghazi Khan|||PK|199|1
LDY|Derry||City of Derry|GB|281|1
DSI|Destin||Destin Executive|US|77|1
DVL|Devils Lake|||US|77|1
DPO|Devonport|||AU|253|1
DEF|Dezful|||IR|228|1
DIB|Dibrugarh|||IN|202|1
DIK|Dickinson||Dickinson Theodore Roosevelt|US|85|1
DLG|Dillingham|||US|52|1
DMU|Dimapur|||IN|202|1
DPL|Dipolog|||PH|209|1
DIG|Diqing||Diqing Shangri-La|CN|223|1
BTU|Division de Bintulu|Bintulu||MY|204|1
MKM|Division de Mukah|Mukah||MY|204|1
DIY|Diyarbakır|||TR|275|1
DDC|Dodge City|||US|77|1
DOD|Dodoma|||TZ|16|1
DLE|Dole||Dole Tavaux|FR|288|1
CFN|Donegal|||IE|270|1
DOG|Dongola|||SD|26|1
DOY|Dongying||Dongying Shengli|CN|223|1
DHN|Dothan|||US|77|1
DOV|Dover||Dover Civil Air Terminal/Dover Air Force Base|US|130|1
DBO|Dubbo||Dubbo City|AU|258|1
DUJ|DuBois|||US|130|1
DBQ|Dubuque|||US|77|1
DLH|Duluth|||US|77|1
DGT|Dumaguete City||Sibulan|PH|209|1
DUM|Dumai||Pinang Kampai|ID|194|1
DND|Dundee|||GB|281|1
DUE|Dundo|Chitato||AO|32|1
DUD|Dunedin|||NZ|318|1
CVM|Durango|Ciudad Victoria|General Pedro Jose Mendez|MX|126|1
DGO|Durango||General Guadalupe Victoria|MX|126|1
DRO|Durango||Durango La Plata County|US|85|1
RDP|Durgapur||Kazi Nazrul Islam|IN|202|1
MLI|East Moline|Moline|Quad City|US|77|1
PIA|East Peoria|Peoria|General Wayne A. Downing Peoria|US|77|1
OCE|Eastern Shore du Maryland|Ocean City|Ocean City Municipal|US|130|1
ESD|Eastsound||Orcas Island|US|112|1
EAU|Eau Claire||Chippewa Valley|US|77|1
EOI|Eday|||GB|281|1
EGX|Egegik|||US|52|1
EGS|Egilsstaðir|||IS|246|1
FTE|El Calafate||El Calafate - Commander Armando Tola|AR|56|1
ELD|El Dorado||South Arkansas at Goodwin Field|US|77|1
ELF|El Fasher|||SD|26|1
VDE|El Hierro|El Hierro Island||ES|242|1
ELG|El Menia||El Golea|DZ|3|1
ELU|El Oued|Guemar|Guemar - مطار قمار بالوادي|DZ|3|1
ESR|El Salvador||Ricardo García Posada|CL|148|1
SOM|El Tigre||San Tomé|VE|74|1
VIG|El Vigía||Juan Pablo Pérez Alfonso|VE|74|1
EBD|El-Obeid|||SD|26|1
EZS|Elazığ|||TR|275|1
ELC|Elcho Island|||AU|252|1
ESL|Elista|||RU|286|1
EKO|Elko|||US|112|1
ELM|Elmira||Elmira Corning|US|130|1
EMD|Emerald|||AU|250|1
EMK|Emmonak|||US|131|1
NBE|Enfidha Hammamet|Enfidha|Enfidha - Hammamet|TN|49|1
ENF|Enontekiö|||FI|273|1
ENH|Enshi||Enshi Xujiaping|CN|223|1
ONQ|Ereğli|Zonguldak|Zonguldak Çaycuma|TR|275|1
ERL|Erenhot||Erenhot Saiwusu|CN|223|1
ERI|Érié||Erie Tom Ridge Field|US|130|1
ERH|Errachidia||Moulay Ali Cherif|MA|13|1
ERC|Erzincan|||TR|275|1
ERZ|Erzurum|||TR|275|1
SMW|Es-Semara|Smara||EH|19|1
EBJ|Esbjerg|||DK|269|1
ESC|Escanaba||Delta County|US|86|1
EPR|Esperance|||AU|257|1
EQS|Esquel||Esquel Brigadier Antonio Parodi|AR|56|1
ESU|Essaouira||Essaouira-Mogador|MA|13|1
EUG|Eugene|||US|112|1
EVV|Evansville|||US|77|1
PAE|Everett||Seattle Paine Field|US|112|1
EXT|Exeter|||GB|281|1
LEA|Exmouth||Learmonth|AU|257|1
FAI|Fairbanks|||US|52|1
FAV|Fakarava|||PF|345|1
FKQ|Fakfak|||ID|195|1
FGU|Fangatau|||PF|345|1
FAR|Fargo||Hector|US|77|1
MHQ|Fasta Åland|Mariehamn||FI|273|1
XNA|Fayetteville||Northwest Arkansas National|US|77|1
FEG|Ferghana|Fergana||UZ|221|1
FEN|Fernando de Noronha|||BR|132|1
FIZ|Fitzroy Crossing Airport||Fitzroy Crossing|AU|257|1
FLG|Flagstaff||Flagstaff Pulliam|US|136|1
FNT|Flint||Bishop|US|86|1
FLO|Florence|||US|130|1
FLA|Florencia||Gustavo Artunduaga Paredes|CO|69|1
FRO|Florø|||NO|287|1
XCH|Flying Fish Cove||Christmas Island|CX|309|1
FOG|Foggia||Foggia Gino Lisa|IT|292|1
FRL|Forlì||Forlì-Luigi Ridolfi|IT|292|1
FMA|Formosa||Formosa National|AR|56|1
GRK|Fort Cavazos||Killeen / Robert Gray Army Airfield|US|77|1
YPY|Fort Chipewyan|||CA|88|1
FOD|Fort Dodge|||US|77|1
YAG|Fort Frances||Fort Frances Municipal|CA|167|1
YYE|Fort Nelson|||CA|90|1
PZH|Fort Sandeman||Zhob|PK|199|1
YFS|Fort Simpson|||CA|104|1
FSM|Fort Smith|||US|77|1
YSM|Fort Smith|||CA|88|1
YXJ|Fort St. John|Fort Saint John|Fort St John / North Peace|CA|84|1
VPS|Fort Walton Beach|Valparaiso|Destin-Fort Walton Beach|US|77|1
FWA|Fort Wayne|||US|103|1
FTW|Fort Worth||Fort Worth Meacham|US|77|1
FYU|Fort Yukon|||US|52|1
FUO|Foshan||Foshan Shadi|CN|223|1
MVB|Franceville||M'Vengue El Hadj Omar Bongo Ondimba|GA|30|1
YFC|Fredericton|||CA|125|1
FRD|Friday Harbor|||US|112|1
FKS|Fukushima|Sukagawa||JP|230|1
FUN|Funafuti|||TV|325|1
FUG|Fuyang|Yingzhou|Fuyang Xiguan|CN|223|1
GBB|Gabala|||AZ|176|1
GCH|Gachsaran|||IR|228|1
GNV|Gainesville|||US|130|1
GAL|Galena||Edward G. Pitka Sr|US|52|1
GEV|Gällivare|||SE|298|1
GUP|Gallup||Gallup Municipal|US|85|1
GMB|Gambela|||ET|2|1
GAM|Gambell|||US|131|1
MEH|Gamvik|Mehamn||NO|287|1
YQX|Gander|||CA|154|1
GAQ|Gao|||ML|5|1
GCK|Garden City|||US|77|1
DCY|Garzê||Daocheng Yading|CN|223|1
YGP|Gaspé||Michel-Pouliot Gaspé|CA|163|1
NYK|Gathiuru||Nanyuki Civil|KE|41|1
YND|Gatineau||Ottawa / Gatineau|CA|163|1
GAY|Gaya|||IN|202|1
GZP|Gazipaşa||Gazipaşa-Alanya|TR|275|1
BDT|Gbadolite|||CD|28|1
GMA|Gemena|||CD|28|1
ASI|Georgetown|Cat Hill|RAF Ascension Island|SH|247|1
OGL|Georgetown|Ogle|Eugene F. Correia|GY|99|1
GET|Geraldton|Moonyoonooka||AU|257|1
LTD|Ghadames|||LY|48|1
GHA|Ghardaïa|El Atteuf|Noumérat - Moufdi Zakaria|DZ|3|1
GIL|Gilgit|||PK|199|1
GCC|Gillette||Northeast Wyoming|US|85|1
GIS|Gisborne|||NZ|318|1
GID|Gitega|||BI|11|1
GLT|Gladstone|||AU|250|1
GGW|Glasgow||Glasgow Valley County Wokal Field|US|85|1
GDV|Glendive||Dawson Community|US|85|1
GDE|Gode|||ET|2|1
GLF|Golfito|||CR|80|1
GOQ|Golmud|||CN|223|1
GMO|Gombe||Gombe Lawanti|NG|29|1
GDQ|Gondar|Azezo||ET|2|1
GDB|Gondia|||IN|202|1
GOP|Gorakhpur|||IN|202|1
GKA|Goronka||Goroka|PG|342|1
FUJ|Goto||Fukue|JP|230|1
GVR|Governador Valadares||Coronel Altino Machado|BR|150|1
GHB|Governor's Harbour|||BS|129|1
GCN|Grand Canyon - Tusayan||Grand Canyon National Park|US|136|1
GFK|Grand Forks|||US|77|1
GRI|Grand Island||Central Nebraska|US|77|1
GJT|Grand Junction|||US|85|1
GBJ|Grand-Bourg||Marie-Galante|GP|96|1
YQU|Grande Prairie|||CA|88|1
YQA|Gravenhurst||Muskoka|CA|163|1
GTF|Great Falls|||US|85|1
GRB|Green Bay||Austin Straubel|US|77|1
GLH|Greenville||Mid Delta|US|77|1
PGV|Greenville||Pitt-Greenville|US|130|1
GSP|Greer|Greenville|Greenville-Spartanburg|US|130|1
GRX|Grenade|Granada|F.G.L. Granada-Jaén|ES|283|1
GNB|Grenoble||Grenoble Alpes Isère|FR|288|1
GRY|Grímsey|||IS|246|1
GTE|Groote Eylandt|||AU|252|1
GJA|Guanaja||La Laguna|HN|160|1
GYS|Guangyuan||Guangyuan Panlong|CN|223|1
GPI|Guapi|||CO|69|1
GYA|Guayaramerín|||BO|110|1
GYM|Guaymas||General José María Yáñez|MX|102|1
GDZ|Guelendjik|Gelendzhik||RU|286|1
GCI|Guernesey|Saint Peter Port|Guernsey|GG|272|1
GPT|Gulfport||Gulfport Biloxi|US|77|1
GKN|Gulkana|||US|52|1
ULU|Gulu|||UG|25|1
GUC|Gunnison||Gunnison Crested Butte|US|85|1
KUV|Gunsan||Gunsan / Gunsan Air Base|KR|222|1
GNS|Gunungsitoli||Binaka|ID|194|1
GST|Gustavus|||US|107|1
GYU|Guyuan||Guyuan Liupanshan|CN|223|1
GWL|Gwâlior|||IN|202|1
KWJ|Gwangju|||KR|222|1
HAC|Hachijō|Hachijojima||JP|230|1
KMC|Hafar Al-Batin|King Khaled Military City||SA|219|1
HGR|Hagerstown||Hagerstown Richard A Henson Field|US|130|1
IWJ|Hagi|Masuda|Iwami|JP|230|1
YZP|Haïda Gwaïi|Sandspit||CA|165|1
HFA|Haïfa||Uri Michaeli Haifa|IL|196|1
HNS|Haines|||US|107|1
YKO|Hakkari||Hakkari Yüksekova|TR|275|1
HAD|Halmstad|||SE|298|1
HDM|Hamadan|||IR|228|1
HRI|Hambantota|Mattala|Mattala Rajapaksa|LK|184|1
HMI|Hami|||CN|223|1
HLZ|Hamilton|||NZ|318|1
HTI|Hamilton Island|||AU|254|1
HFT|Hammerfest|||NO|287|1
HNM|Hana|||US|330|1
HNA|Hanamaki||Iwate Hanamaki|JP|230|1
CMX|Hancock||Houghton County Memorial|US|86|1
HDG|Handan|||CN|223|1
HZG|Hanzhong||Hanzhong Chenggu|CN|223|1
HOI|Hao|Otepa||PF|345|1
YYR|Happy Valley-Goose Bay|Goose Bay||CA|93|1
HRL|Harlingen||Valley|US|77|1
HRO|Harrison||Boone County|US|77|1
HME|Hassi Messaoud||Hassi Messaoud-Oued Irara Krim Belkacem|DZ|3|1
PIB|Hattiesburg|Moselle|Hattiesburg Laurel|US|77|1
HAU|Haugesund|Karmøy|Haugesund , Karmøy|NO|287|1
HVR|Havre||Havre City County|US|85|1
YGV|Havre-Saint-Pierre|||CA|163|1
HHR|Hawthorne||Jack Northrop Field Hawthorne Municipal|US|112|1
YHY|Hay River||Hay River / Merlyn Carter|CA|88|1
HYS|Hays|||US|77|1
LZO|Hefei|Luzhou|Luzhou Yunlong|CN|223|1
HEH|Heho|||MM|237|1
HEK|Heihe||Heihe Aihui|CN|223|1
HLN|Helena|||US|85|1
HNY|Hengyang||Hengyang Nanyue|CN|223|1
HDF|Heringsdorf|Zirchow||DE|263|1
HVB|Hervey Bay|||AU|250|1
HIB|Hibbing||Range|US|77|1
YOJ|High Level|||CA|88|1
ITO|Hilo|||US|330|1
HHH|Hilton Head Island||Hilton Head|US|130|1
HOB|Hobbs||Lea County|US|85|1
HDS|Hoedspruit||Eastgate / Air Force Base Hoedspruit|ZA|23|1
HFN|Höfn||Hornafjörður|IS|246|1
HKK|Hokitika||Hokitika Airfield|NZ|318|1
HUO|Holingol||Holingol Huolinhe|CN|223|1
HCR|Holy Cross|||US|52|1
HOM|Homer|||US|52|1
GME|Homiel|Gomel||BY|285|1
HVG|Honningsvåg||Honningsvåg , Valan|NO|287|1
HID|Horn||Horn Island|AU|250|1
HOR|Horta|||PT|240|1
HOT|Hot Springs||Memorial Field|US|77|1
HTN|Hotan|||CN|223|1
HVN|Houston|New Haven|Tweed New Haven|US|130|1
HHQ|Hua Hin|||TH|177|1
HUH|Huahine|Fare|Huahine-Fare|PF|345|1
NOV|Huambo||Albano Machado|AO|32|1
HUU|Huánuco||Alferez Fap David Figueroa Fernandini|PE|111|1
HBX|Hubballi|||IN|202|1
HUZ|Huizhou||Huizhou Pingtan|CN|223|1
HTS|Huntington||Tri-State / Milton J. Ferguson Field|US|130|1
HSV|Huntsville|||US|77|1
HSL|Huslia|||US|52|1
HYA|Hyannis||Cape Cod Gateway|US|130|1
IBA|Ibadan|||NG|29|1
IBE|Ibagué||Perales|CO|69|1
IDA|Idaho Falls|||US|70|1
EIE|Ienisseïsk|Yeniseysk||RU|203|1
IAA|Igarka|||RU|203|1
IGD|Iğdır|||TR|275|1
IJK|Ijevsk|Izhevsk||RU|293|1
YCB|Ikaluktutiak|Cambridge Bay||CA|71|1
IKI|Iki|||JP|230|1
ILP|Île des Pins|||NC|338|1
IOS|Ilhéus||Bahia - Jorge Amado|BR|62|1
ILI|Iliamna|||US|52|1
VVZ|Illizi||Illizi Takhamalt|DZ|3|1
ILQ|Ilo||General Jorge Fernandez Maldon|PE|111|1
IMP|Imperatriz||Prefeito Renato Moreira|BR|91|1
IPL|Imperial||Imperial County|US|112|1
IAM|In Amenas||Zarzaitine - In Aménas|DZ|3|1
INZ|In Salah|||DZ|3|1
INH|Inhambane|||MZ|36|1
PDA|Inírida|Puerto Inírida|Obando Cesar Gaviria Trujillo|CO|69|1
INL|International Falls||Falls|US|77|1
YEV|Inuvik||Inuvik Mike Zubko|CA|104|1
IVC|Invercargill|||NZ|318|1
INV|Inverness|||GB|281|1
IOA|Ioánnina||Ioannina King Pyrrhus National|GR|261|1
IPN|Ipatinga||Usiminas|BR|150|1
IPI|Ipiales||San Luis|CO|69|1
YFB|Iqaluit|||CA|105|1
IMT|Iron Mountain|Kingsford|Ford|US|77|1
IFJ|Ísafjörður|||IS|246|1
ISG|Ishigaki||New Ishigaki|JP|230|1
IRP|Isiro||Matari|CD|33|1
GPS|Isla Baltra||Seymour Galapagos Ecological|EC|326|1
YIV|Island Lake|||CA|167|1
ILY|Islay|Isle of Islay||GB|281|1
ISE|Isparta||Süleyman Demirel|TR|275|1
ITB|Itaituba|||BR|147|1
HGI|Itanagar|Hollongi|Itanagar Donyi Polo Hollongi|IN|202|1
ITH|Ithaca||Ithaca Tompkins|US|130|1
CNP|Ittoqqortoormiit|Neerlerit Inaat||GL|151|1
IWA|Ivanovo||Ivanovo South|RU|286|1
IWK|Iwakuni||Iwakuni Kintaikyo|JP|230|1
IZT|Ixtepec||General Antonio Cárdenas Rodríguez National / Ixtepec Air Base|MX|123|1
OIM|Izu Oshima||Oshima|JP|230|1
IZO|Izumo||Izumo Enmusubi|JP|230|1
JLR|Jabalpur|||IN|202|1
JAC|Jackson||Jackson Hole|US|85|1
JAN|Jackson||Jackson-Medgar Wiley Evers|US|77|1
MKL|Jackson||McKellar-Sipes|US|77|1
OAJ|Jacksonville|Richlands|Albert J Ellis|US|130|1
JAE|Jaén||Shumba|PE|111|1
JSA|Jaisalmer|||IN|202|1
HLE|Jamestown||Saint Helena|SH|247|1
JMS|Jamestown|||US|77|1
IXJ|Jammu|||IN|202|1
JGA|Jamnagar|||IN|202|1
JAU|Jauja||Francisco Carle|PE|111|1
KJT|Java occidental|Kertajati||ID|194|1
JEE|Jérémie|Carrefour Sanon||HT|137|1
XRY|Jerez de la Frontera||Jerez|ES|283|1
JJD|Jericoacoara|Cruz|Comandante Ariston Pessoa|BR|91|1
JER|Jersey|St. Peter||JE|276|1
JSR|Jessore|Jashore||BD|186|1
JGS|Ji'an||Jinggangshan|CN|223|1
JMU|Jiamusi||Jiamusi Songjiang|CN|223|1
JNH|Jiaxing|Xiuzhou|Jiaxing Nanhu|CN|223|1
JIM|Jimma|||ET|2|1
JIC|Jinchang||Jinchang Jinchuan|CN|223|1
JDZ|Jingdezhen||Jingdezhen Luojia|CN|223|1
SHS|Jingzhou||Jingzhou Shashi|CN|223|1
JNG|Jining||Jining Da'an|CN|223|1
BCO|Jinka|||ET|2|1
KNH|Jinmen|Shang-I|Kinmen|TW|226|1
JNZ|Jinzhou||Jinzhou Bay|CN|223|1
JXA|Jixi||Jixi Xingkaihu|CN|223|1
GIZ|Jizan||Jizan / King Abdullah bin Abdulaziz|SA|219|1
JDH|Jodhpur|||IN|202|1
JOE|Joensuu|||FI|273|1
JST|Johnstown||John Murtha Johnstown Cambria County|US|130|1
JOI|Joinville||Lauro Carneiro de Loyola|BR|150|1
JOL|Jolo|||PH|209|1
JBR|Jonesboro||Jonesboro Municipal|US|77|1
JKG|Jönköping|||SE|298|1
JLN|Joplin|||US|77|1
JRH|Jorhat|||IN|202|1
JOS|Jos||Yakubu Gowon|NG|29|1
IZA|Juiz de Fora||Presidente Itamar Franco|BR|150|1
JDF|Juiz de Fora||Francisco de Assis|BR|150|1
IXK|Junâgadh|Keshod||IN|202|1
JNU|Juneau|||US|107|1
JYV|Jyväskylä|Jyväskylän Maalaiskunta||FI|273|1
KKS|Kachan|Kashan||IR|228|1
CDP|Kadapa|||IN|202|1
KDO|Kadhdhoo|||MV|313|1
KCM|Kahramanmaraş|||TR|275|1
KAI|Kaieteur Falls||Kaieteur|GY|99|1
KJH|Kaili||Kaili Huangping|CN|223|1
KNG|Kaimana||Utarom|ID|195|1
KAJ|Kajaani|||FI|273|1
KLX|Kalamáta|||GR|261|1
AZO|Kalamazoo||Kalamazoo/Battle Creek|US|86|1
FMI|Kalemie|||CD|33|1
KGI|Kalgoorlie|Broadwood|Kalgoorlie Boulder|AU|257|1
FCA|Kalispell||Glacier Park|US|85|1
KLR|Kalmar|||SE|298|1
YKA|Kamloops||Kamloops John Moose Fulton Field|CA|165|1
KGA|Kananga|||CD|33|1
IXY|Kandla|||IN|202|1
SFJ|Kangerlussuaq|||GL|133|1
DHM|Kangra|||IN|202|1
KNU|Kanpur|||IN|202|1
IKG|Karakol|||KG|180|1
KSQ|Karchi|Karshi||UZ|221|1
KDL|Kärdla|||EE|299|1
KAB|Kariba|||ZW|22|1
RNB|Karlskrona|Ronneby||SE|298|1
KSD|Karlstad|||SE|298|1
AOK|Karpathos Island||Karpathos|GR|261|1
KTA|Karratha|||AU|257|1
KSY|Kars|||TR|275|1
KRP|Karup||Midtjyllands / Air Base Karup|DK|269|1
XKS|Kasabonika|||CA|167|1
KSL|Kassala|||SD|26|1
KFS|Kastamonu|||TR|275|1
MPA|Katima Mulilo|Mpacha||NA|50|1
JKR|Katmandou|Janakpur||NP|200|1
DKA|Katsina||Umaru Musa Yar'adua|NG|29|1
KKR|Kaukura|Raitahiti||PF|345|1
MKK|Kaunakakai||Molokai|US|330|1
KVG|Kavieng|||PG|342|1
KAW|Kawthaung|Kawthoung||MM|237|1
KYS|Kayes||Kayes Dag Dag|ML|5|1
EAR|Kearney|||US|77|1
ABK|Kebri Dahar|||ET|2|1
AOR|Kedah|Alor Satar|Sultan Abdul Halim|MY|204|1
KEM|Kemi||Kemi-Tornio|FI|273|1
ENA|Kenai||Kenai Municipal|US|52|1
KET|Kengtung|||MM|237|1
YQK|Kenora|||CA|167|1
KMA|Kerema|||PG|342|1
KKE|Kerikeri|||NZ|318|1
KSH|Kermanchah|Kermanshah|Shahid Ashrafi Esfahani|IR|228|1
KTG|Ketapang||Rahadi Osman|ID|216|1
KTN|Ketchikan|||US|152|1
SUN|Ketchum|Hailey|Friedman Memorial|US|70|1
EYW|Key West|||US|130|1
KHV|Khabarovsk||Khabarovsk Novy|RU|235|1
HJR|Khajurâho|||IN|202|1
HMA|Khanty-Mansiïsk|Khanty-Mansiysk|Khanty Mansiysk|RU|238|1
KHK|Kharg|Khark||IR|228|1
KHS|Khasab|||OM|210|1
HTG|Khatanga|||RU|203|1
KKC|Khon Kaen|||TH|177|1
MQJ|Khonuu||Moma|RU|225|1
KHD|Khorramabad||Khoram Abad|IR|228|1
KHT|Khôst|||AF|197|1
HVD|Khovd|||MN|192|1
IAN|Kiana||Bob Baker Memorial|US|52|1
KHX|Kihiihi|Kihihi|Savannah Airstrip|UG|25|1
KKX|Kikai|||JP|230|1
KKW|Kikwit|||CD|28|1
GGG|Kilgore|Longview|East Texas|US|77|1
HKN|Kimbe||Hoskins|PG|342|1
KND|Kindu|||CD|33|1
KNS|King Island Airport||King Island|AU|253|1
AKN|King Salmon|||US|52|1
KGC|Kingscote Airport||Kingscote|AU|249|1
KTP|Kingston|Tinson Pen||JM|106|1
NLK|Kingston|Burnt Pine|Norfolk Island|NF|337|1
KKN|Kirkenes||Kirkenes , Høybuktmoen|NO|287|1
IRK|Kirksville|||US|77|1
KVX|Kirov||Pobedilovo|RU|278|1
KTD|Kitadaitōjima||Kitadaito|JP|230|1
KLW|Klawock|||US|152|1
ADQ|Kodiak|||US|52|1
KGP|Kogalym|||RU|238|1
KCT|Koggala|Galle||LK|184|1
KOK|Kokkola||Kokkola-Pietarsaari|FI|273|1
KXB|Kolaka||Sangia Nibandera|ID|208|1
KLH|Kolhapur|||IN|202|1
KWZ|Kolwezi|||CD|33|1
KXK|Komsomolsk-sur-l'Amour|Komsomolsk-on-Amur||RU|235|1
KNQ|Koné|||NC|338|1
HGO|Korhogo|||CI|0|1
KRL|Korla||Korla Licheng|CN|223|1
KSC|Košice|||SK|264|1
KMW|Kostroma||Kostroma Sokerkino|RU|286|1
KBR|Kota Bharu|Kota Baharu|Sultan Ismail Petra|MY|204|1
KSZ|Kotlas|||RU|286|1
OTZ|Kotzebue||Ralph Wien Memorial|US|131|1
AKF|Koufra|Kufra||LY|48|1
KRO|Kourgan|Kurgan||RU|238|1
KWM|Kowanyama|||AU|250|1
KZI|Kozáni||Kozani National Filippos|GR|261|1
KVO|Kraljevo||Morava|RS|262|1
KRF|Kramfors|Nyland|Kramfors-Sollefteå Höga Kusten|SE|298|1
KSU|Kristiansund|Kvernberget|Kristiansund , Kvernberget|NO|287|1
MEQ|Kuala Pesisir||Cut Nyak Dhien|ID|194|1
KUU|Kullu|Bhuntar|Kullu Manali|IN|202|1
KUS|Kulusuk|||GL|133|1
UEO|Kumejima|||JP|230|1
CMU|Kundiawa||Chimbu|PG|342|1
KNX|Kununurra||East Kimberley (Kununurra)|AU|257|1
KOE|Kupang||El Tari|ID|208|1
URE|Kuressaare|||EE|299|1
KJB|Kurnool|Orvakal||IN|202|1
KUH|Kushiro|||JP|230|1
KZR|Kütahya|Altıntaş|Zafer|TR|275|1
YVP|Kuujjuaq|||CA|163|1
YGW|Kuujjuarapik|||CA|105|1
KAO|Kuusamo|||FI|273|1
KWA|Kwajalein||Bucholz Army Air Field|MH|333|1
EAX|Kwatta||Eduard Alexander Gummels|SR|135|1
KYP|Kyaukpyu|||MM|237|1
KYZ|Kyzyl|||RU|203|1
LCE|La Ceiba||Golosón|HN|160|1
LCG|La Corogne|Culleredo|A Coruña|ES|283|1
LSE|La Crosse|||US|77|1
FON|La Fortuna||La Fortuna Arenal|CR|80|1
LAP|La Paz||Manuel Márquez de León|MX|120|1
IRJ|La Rioja||Capitan V A Almonacid|AR|56|1
LRH|La Rochelle||La Rochelle Île de Ré|FR|288|1
YVC|La Ronge|||CA|144|1
LSC|La Serena|La Serena-Coquimbo|La Florida|CL|148|1
LBS|Labasa|||FJ|324|1
LBU|Labuan|||MY|204|1
LHL|Lachin|||AZ|176|1
LAF|Lafayette|West Lafayette|Purdue University|US|103|1
LFT|Lafayette|||US|77|1
LAJ|Lages|||BR|150|1
LOO|Laghouat||Laghouat - Molay Ahmed Medeghri|DZ|3|1
LDU|Lahad Datu|||MY|204|1
JHM|Lahaina||Kapalua|US|330|1
PIX|Lajes do Pico|Pico Island|Pico|PT|240|1
LCH|Lake Charles|||US|77|1
HII|Lake Havasu City|||US|136|1
LAL|Lakeland||Lakeland Linder|US|130|1
LKL|Lakselv||Lakselv , Banak|NO|287|1
AGX|Lakshadweep|Agatti||IN|202|1
LFM|Lamerd|||IR|228|1
LPT|Lampang Airport||Lampang|TH|177|1
LMP|Lampedusa|||IT|292|1
TKG|Lampung|Bandar Lampung|Radin Inten II|ID|194|1
LAU|Lamu||Manda|KE|41|1
LNY|Lanai City||Lanai|US|330|1
LNS|Lancaster|||US|130|1
LUV|Langgur||Karel Sadsuitubun|ID|195|1
LZG|Langzhong|Nanchong|Langzhong Gucheng|CN|223|1
LAN|Lansing||Capital Region|US|86|1
KYD|Lanyu|Orchid Island||TW|226|1
LRR|Lar|||IR|228|1
LAR|Laramie|||US|85|1
LRD|Laredo|||US|77|1
LRU|Las Cruces|||US|85|1
LHS|Las Heras|||AR|56|1
VTU|Las Tunas||Hermanos Ameijeiras|CU|101|1
LSH|Lashio|||MM|237|1
LTX|Latacunga||Cotopaxi|EC|98|1
LBE|Latrobe||Arnold Palmer|US|130|1
LTU|Latur||Murod Kond|IN|202|1
LST|Launceston|||AU|253|1
LAW|Lawton||Lawton Fort Sill|US|77|1
CCE|Le Caire|New Cairo|Capital|EG|12|1
OCC|Le Coca|Coca|Francisco de Orellana|EC|98|1
LEB|Lebanon||Lebanon Municipal|US|130|1
IXL|Leh||Leh Kushok Bakula Rimpochee|IN|202|1
LKN|Leknes|||NO|287|1
ULK|Lensk|||RU|236|1
LEN|León|La Virgen del Camino||ES|283|1
LNO|Leonora|||AU|257|1
LER|Léré||Leinster|AU|257|1
ILD|Lérida|Lleida|Lleida-Alguaire|ES|283|1
CYA|Les Cayes||Antoine-Simon|HT|137|1
YGR|Les Îles-de-la-Madeleine||Îles-de-la-Madeleine|CA|100|1
YQL|Lethbridge||Lethbridge County|CA|88|1
LTM|Lethem|||GY|99|1
LET|Leticia||Alfredo Vásquez Cobo|CO|69|1
LWB|Lewisburg||Greenbrier Valley|US|130|1
LWS|Lewiston||Lewiston Nez Perce County|US|112|1
LEX|Lexington||Blue Grass|US|130|1
LBL|Liberal||Liberal Mid-America|US|77|1
VXC|Lichinga|||MZ|36|1
LGG|Liège|Grâce-Hollogne||BE|265|1
LIF|Lifou|||NC|338|1
HPA|Lifuka||Lifuka Island|TO|347|1
LHG|Lightning Ridge Airport||Lightning Ridge|AU|258|1
AXF|Ligue d'Alxa|Bayanhot|Alxa Left Banner Bayanhot|CN|223|1
LMN|Limbang|||MY|204|1
MGB|Limestone Coast|Mount Gambier||AU|249|1
LIG|Limoges|||FR|288|1
LNJ|Lincang||Lincang Boshang|CN|223|1
LNK|Lincoln|||US|77|1
LYI|Linyi||Linyi Qiyang|CN|223|1
HZH|Liping|||CN|223|1
LSY|Lismore|||AU|258|1
LIT|Little Rock||Bill & Hillary Clinton National /Adams Field|US|77|1
LPF|Liupanshui||Liupanshui Yuezhao|CN|223|1
LZH|Liuzhou||Liuzhou Bailian / Bailian Air Base|CN|223|1
YLL|Lloydminster|||CA|88|1
IRG|Lockhart River|||AU|250|1
LOE|Loei Airport||Loei|TH|177|1
RJL|Logroño||Logroño-Agoncillo|ES|283|1
LIW|Loikaw|||MM|237|1
YXU|London|||CA|163|1
LCY|Londres|London|London City|GB|281|1
SEN|Londres|Southend-on-Sea|London Southend|GB|281|1
LDB|Londrina||Governor José Richa|BR|150|1
ISP|Long Island|Islip|Long Island MacArthur|US|130|1
LGI|Long Island|Deadman's Cay||BS|129|1
SML|Long Island|Stella Maris||BS|129|1
LNL|Longnan||Longnan Chengzhou|CN|223|1
LRE|Longreach|||AU|250|1
YHU|Longueuil|Montréal|Montréal / Saint-Hubert Metropolitan|CA|163|1
LCX|Longyan||Liancheng Guanzhishan|CN|223|1
LYR|Longyearbyen||Svalbard , Longyear|NO|287|1
LMM|Los Mochis||Valle del Fuerte|MX|120|1
MQS|Lovell||Mustique|VC|158|1
SDD|Lubango||Lubango Mukanka|AO|32|1
LBB|Lubbock||Lubbock Preston Smith|US|77|1
LBC|Lübeck||Lübeck Blankensee|DE|263|1
LUD|Lüderitz|||NA|50|1
LUG|Lugano|Agno||CH|307|1
SON|Luganville||Santo Pekoa|VU|323|1
LUA|Lukla||Tenzing-Hillary|NP|200|1
LYC|Lycksele|||SE|298|1
LYH|Lynchburg||Lynchburg - Preston Glenn Field|US|130|1
YYL|Lynn Lake|||CA|167|1
NMF|Maafaru|Noonu Atoll||MV|313|1
VAM|Maamigili||Villa Maamigili|MV|313|1
MCP|Macapá||Macapá - Alberto Alcolumbre|BR|65|1
XMS|Macas||Coronel E Carvajal|EC|98|1
MKY|Mackay|||AU|250|1
MCN|Macon||Middle Georgia|US|130|1
MAG|Madang|||PG|342|1
MSN|Madison||Dane County Truax Field|US|77|1
IXM|Madurai|||IN|202|1
HGN|Mae Hong Son|||TH|177|1
MAQ|Mae Sot|||TH|177|1
GDX|Magadan||Sokol|RU|207|1
IGT|Magas|Sunzha||RU|286|1
MBD|Mahikeng|Mafeking|George Dick Montshioa|ZA|23|1
MVQ|Mahiliow|Mogilev||BY|285|1
KOI|Mainland|Kirkwall||GB|281|1
MKP|Makemo|||PF|345|1
MKU|Makokou|||GA|30|1
MDI|Makurdi|||NG|29|1
MKZ|Malacca|||MY|204|1
MAK|Malakal|||SS|24|1
MLG|Malang||Abdul Rachman Saleh|ID|194|1
MEG|Malanje|||AO|32|1
MLX|Malatya||Malatya Erhaç|TR|275|1
URG|Maldonado|Uruguaiana|Rubem Berta|BR|150|1
MYD|Malindi|||KE|41|1
BDU|Målselv||Bardufoss|NO|287|1
CGM|Mambajao||Camiguin|PH|209|1
MMH|Mammoth Lakes||Mammoth Yosemite|US|112|1
MNJ|Mananjary|||MG|308|1
MHT|Manchester||Manchester-Boston|US|130|1
MHK|Manhattan|||US|77|1
MNX|Manicoré|||BR|116|1
XMH|Manihiki||Manihi|PF|345|1
MNG|Maningrida|||AU|252|1
MZL|Manizales||La Nubia|CO|69|1
MHG|Mannheim||Mannheim-City|DE|263|1
MKW|Manokwari||Rendani|ID|195|1
MEC|Manta||Eloy Alfaro|EC|98|1
MAS|Manus Island||Momote|PG|342|1
MZO|Manzanillo||Sierra Maestra|CU|101|1
ZLO|Manzanillo||Playa de Oro|MX|123|1
NZH|Manzhouli||Manzhouli Xijiao|CN|223|1
MDQ|Mar del Plata||Ástor Piazzola|AR|56|1
MAB|Marabá||João Correa da Rocha|BR|65|1
MQM|Mardin|||TR|275|1
MEE|Maré|||NC|338|1
MGH|Margate|||ZA|23|1
MBX|Maribor||Maribor Edvard Rusjan|SI|280|1
MII|Marília||Frank Miloye Milenkowichi–Marília State|BR|150|1
MGF|Maringá||de Maringá - Sílvio Name Júnior|BR|150|1
MWA|Marion||Veterans of Southern Illinois|US|77|1
MPY|Maripasoula|||GF|75|1
WMN|Maroantsetra|||MG|308|1
MVR|Maroua||Salak|CM|18|1
MQT|Marquette|Gwinn|Marquette Sawyer|US|86|1
MHH|Marsh Harbour||Leonard M. Thompson|BS|129|1
MUR|Marudi|||MY|204|1
MYP|Mary|||TM|173|1
MBT|Masbate||Moises R. Espinosa|PH|209|1
MCW|Mason City||Mason City Municipal|US|77|1
MSS|Massena||Massena Richards Field|US|130|1
ZMT|Masset|||CA|165|1
MVT|Mataiva|||PF|345|1
MAM|Matamoros||General Servando Canales|MX|119|1
MMJ|Matsumoto||Shinshu-Matsumoto|JP|230|1
IGA|Matthew Town||Inagua|BS|129|1
MUN|Maturín||José Tadeo Monagas|VE|74|1
MAU|Maupiti|||PF|345|1
MAZ|Mayagüez||Eugenio Maria De Hostos|PR|140|1
MDK|Mbandaka|||CD|28|1
SSY|Mbanza Congo|||AO|32|1
MBI|Mbeya||Songwe|TZ|16|1
MJM|Mbujimayi|Mbuji Mayi||CD|33|1
MFE|McAllen||McAllen Miller|US|77|1
MYL|McCall||McCall Municipal|US|70|1
MCK|McCook||McCook Ben Nelson|US|77|1
MCG|McGrath|||US|52|1
MZW|Méchria|Mecheria||DZ|3|1
EOH|Medellín||Enrique Olaya Herrera|CO|69|1
MFR|Medford||Rogue Valley -Medford|US|112|1
YXH|Medicine Hat|||CA|88|1
MKR|Meekatharra Airport||Meekatharra|AU|257|1
MQX|Mekele||Mekele Alula Aba Nega|ET|2|1
MYU|Mekoryuk|||US|131|1
MBW|Melbourne||Melbourne Moorabbin|AU|256|1
MEB|Melbourne|Essendon Fields|Melbourne Essendon|AU|256|1
MLB|Melbourne||Melbourne Orlando|US|130|1
MDU|Mendi|||PG|342|1
SPP|Menongue|||AO|32|1
MKQ|Merauke||Mopah|ID|195|1
MCE|Merced||Merced Macready Field|US|112|1
MGZ|Mergui|Mkeik|Myeik|MM|237|1
MEI|Meridian||Key Field / Meridian|US|77|1
MIM|Merimbula|||AU|258|1
WNP|Metro Naga|Naga||PH|209|1
ETZ|Metz|Goin|Metz-Nancy-Lorraine|FR|288|1
MXL|Mexicali||General Rodolfo Sánchez Taboada|MX|162|1
OPF|Miami||Miami-Opa Locka Executive|US|130|1
MIG|Mianyang||Mianyang Nanjiao|CN|223|1
MGC|Michigan City||Michigan City Municipal|US|77|1
MAF|Midland||Midland Air and Space Port|US|77|1
MQL|Mildura|||AU|256|1
SNB|Milikapiti||Snake Bay|AU|252|1
MMD|Minamidaito|||JP|230|1
MWL|Mineral Wells|||US|77|1
MOT|Minot|||US|77|1
MYY|Miri|||MY|204|1
MJZ|Mirny|||RU|236|1
MSJ|Misawa||Misawa / Misawa Air Base|JP|230|1
MSO|Missoula||Missoula Montana|US|85|1
MVP|Mitú||Fabio Alberto Leon Bentley|CO|69|1
MYE|Miyakejima|||JP|230|1
MMY|Miyakojima||Miyako|JP|230|1
SHI|Miyakojima||Shimojishima|JP|230|1
MZQ|Mkuze|||ZA|23|1
MQN|Mo i Rana||Mo i Rana , Røssvoll|NO|287|1
CNY|Moab||Canyonlands|US|85|1
MOB|Mobile|||US|77|1
MSZ|Moçâmedes||Welwitschia Mirabilis|AO|32|1
MOL|Molde|Årø|Molde , Årø|NO|287|1
MIR|Monastir||Monastir Habib Bourguiba|TN|49|1
MBE|Monbetsu|||JP|230|1
YQM|Moncton||Greater Moncton Roméo LeBlanc|CA|125|1
MOG|Mong Hsat|||MM|237|1
GEM|Mongomo|Mengomeyén|President Obiang Nguema|GQ|35|1
MLU|Monroe|||US|77|1
MLW|Monrovia||Spriggs Payne|LR|40|1
YYY|Mont-Joli||Mont Joli|CA|163|1
MRY|Monterey|||US|112|1
MTR|Montería||Los Garzones|CO|69|1
MOC|Montes Claros||Mário Ribeiro|BR|150|1
MGM|Montgomery||Montgomery (Dannelly Field)|US|77|1
YMX|Montréal||Montreal Mirabel|CA|163|1
MTJ|Montrose|||US|85|1
MOZ|Moorea-Maiao||Moorea Temae|PF|345|1
YMO|Moosonee|||CA|163|1
MZI|Mopti|Sévaré||ML|5|1
MXX|Mora|||SE|298|1
MZS|Moradabad|||IN|202|1
MOV|Moranbah|||AU|250|1
MRZ|Moree|||AU|258|1
MGW|Morgantown||Morgantown Municipal Walter L. (Bill) Hart Field|US|130|1
MXV|Mörön|||MN|232|1
MOQ|Morondava|||MG|308|1
HAH|Moroni||Prince Said Ibrahim|KM|311|1
MYA|Moruya|||AU|258|1
MJF|Mosjøen||Mosjøen , Kjærstad|NO|287|1
GGT|Moss Town||Exuma|BS|129|1
MVF|Mossoró||Dix-Sept Rosado|BR|91|1
HGU|Mount Hagen||Mount Hagen Kagamuga|PG|342|1
MHU|Mount Hotham|||AU|256|1
ISA|Mount Isa|||AU|250|1
MMG|Mount Magnet Airport||Mount Magnet|AU|257|1
MPN|Mount Pleasant||Mount Pleasant / RAF Mount Pleasant|FK|248|1
UTT|Mthatha||K. D. Matanzima|ZA|23|1
MYW|Mtwara|||TZ|16|1
MDG|Mudanjiang||Mudanjiang Hailang|CN|223|1
NNT|Mueang Nan||Nan|TH|177|1
UNN|Mueang Ranong|Ranong||TH|177|1
MZV|Mulu|||MY|204|1
MUA|Munda|||SB|328|1
MSR|Muş|||TR|275|1
MSL|Muscle Shoals||Northwest Alabama|US|77|1
MKG|Muskegon||Muskegon County|US|86|1
MYT|Myitkyina|||MM|237|1
JMK|Mykonos||Mykonos Island National|GR|261|1
MYQ|Mysore|||IN|202|1
MJT|Mytilène|||GR|261|1
MNC|Nacala|||MZ|36|1
NYM|Nadym|||RU|238|1
NKM|Nagoya||Nagoya / JASDF Komaki Air Base|JP|230|1
WIL|Nairobi||Nairobi Wilson|KE|41|1
EAM|Najran||Najran Domestic|SA|219|1
SHB|Nakashibetsu|||JP|230|1
KOP|Nakhon Phanom|||TH|177|1
NST|Nakhon Si Thammarat|||TH|177|1
YQN|Nakina|||CA|163|1
NAL|Naltchik|Nalchik||RU|286|1
NMA|Namangan|||UZ|221|1
NAM|Namniwel|||ID|195|1
YCD|Nanaimo|||CA|165|1
NDC|Nanded|||IN|202|1
NPO|Nanga Pinoh-Borneo Island||Nanga Pinoh|ID|216|1
LZN|Nangan|Matsu|Matsu Nangan|TW|226|1
NTG|Nantong||Nantong Xingdong|CN|223|1
ACK|Nantucket||Nantucket Memorial|US|130|1
NPE|Napier||Hawke's Bay|NZ|318|1
APF|Naples||Naples Municipal|US|130|1
VEL|Naples|Vernal||US|85|1
NAW|Narathiwat Airport||Narathiwat|TH|177|1
NNM|Narian-Mar|Naryan Mar||RU|286|1
NAA|Narrabri|||AU|258|1
NRA|Narrandera|||AU|258|1
YNA|Natashquan|||CA|67|1
NVI|Navoï|||UZ|221|1
WNS|Nawabshah|Nawabashah|Shaheed Benazirabad|PK|199|1
NZC|Nazca||Maria Reiche Neuman|PE|111|1
NEC|Necochea|||AR|56|1
GXG|Negage|||AO|32|1
NVA|Neiva||Benito Salas|CO|69|1
NSN|Nelson|||NZ|318|1
KEP|Nepalganj|Nepalgunj||NP|200|1
EWB|New Bedford|||US|130|1
EWN|New Bern||Coastal Carolina|US|130|1
NPL|New Plymouth|||NZ|318|1
ZNE|Newman|||AU|257|1
NPT|Newport||Newport State|US|130|1
PHF|Newport News||Newport News Williamsburg|US|130|1
NQY|Newquay||Cornwall Newquay|GB|281|1
NGE|Ngaoundéré|N'Gaoundéré||CM|18|1
JZH|Ngawa||Jiuzhai Huanglong|CN|223|1
GOV|Nhulunbuy||Gove|AU|252|1
NYA|Niagan|Nyagan||RU|238|1
IAG|Niagara Falls|||US|130|1
YCM|Niagara-on-the-Lake||Niagara District|CA|163|1
SAQ|Nicholls Town|Andros Island|San Andros|BS|129|1
NOB|Nicoya||Nosara|CR|80|1
NBC|Nijnekamsk|Nizhnekamsk|Begishevo|RU|286|1
NLI|Nikolaïevsk-sur-l'Amour|Nikolayevsk-na-Amure Airport|Nikolayevsk-na-Amure|RU|235|1
FNI|Nîmes||Nîmes-Arles-Camargue|FR|288|1
IUE|Niue|Alofi||NU|336|1
NOJ|Noïabrsk|Noyabrsk||RU|238|1
OME|Nome|||US|131|1
YVQ|Norman Wells|||CA|104|1
NTN|Normanton|||AU|250|1
NRK|Norrköping|||SE|298|1
YYB|North Bay||North Bay Jack Garland|CA|163|1
OTH|North Bend||Southwest Oregon|US|112|1
NCA|North Caicos|||TC|94|1
ELH|North Eleuthera|||BS|129|1
IXI|North Lakhimpur|Lilabari|Lilabari North Lakhimpur|IN|202|1
LBF|North Platte||North Platte Lee Bird Field|US|77|1
ORT|Northway|||US|52|1
NWI|Norwich|||GB|281|1
GEA|Nouméa||Nouméa Magenta|NC|338|1
NOZ|Novokouznetsk|Novokuznetsk|Spichenkovo|RU|212|1
NUX|Novy Ourengoï|Novy Urengoy||RU|238|1
NSH|Nowshahr|||IR|228|1
GER|Nueva Gerona||Rafael Cabrera|CU|101|1
NLD|Nuevo Laredo||Quetzalcóatl|MX|119|1
NUI|Nuiqsut|||US|52|1
UYL|Nyala|||SD|26|1
LZY|Nyingchi||Nyingchi Mainling|CN|223|1
OKY|Oakey Army Aviation Centre|||AU|250|1
OBO|Obihiro||Tokachi-Obihiro|JP|230|1
OCJ|Ocho Rios|Boscobel|Ian Fleming|JM|106|1
ONJ|Ōdate|Kitaakita|Odate Noshiro|JP|230|1
OGD|Ogden||Ogden Hinckley|US|85|1
OGS|Ogdensburg|||US|130|1
OHD|Ohrid||Ohrid St. Paul the Apostle|MK|296|1
OIT|Ōita|||JP|230|1
OHO|Okhotsk|||RU|235|1
OKI|Okinoshima||Oki Global Geopark|JP|230|1
QRW|Okpe||Warri|NG|29|1
OKL|Oksibil|||ID|195|1
OIR|Okushiri Island||Okushiri|JP|230|1
ASV|Ol Tukai||Amboseli|KE|41|1
ULG|Ölgiy|Ölgii|Ölgii Mongolei|MN|192|1
OLZ|Oliokminsk|Olyokminsk||RU|236|1
OLM|Olympia|||US|112|1
OND|Ondangua|Ondangwa||NA|50|1
VPE|Ondjiva|Ngiva|Ngjiva Pereira|AO|32|1
OMD|Oranjemund|||NA|50|1
EUX|Oranjestad||F. D. Roosevelt|BQ|109|1
OGU|Ordu||Ordu–Giresun|TR|275|1
ORB|Örebro|||SE|298|1
REN|Orenbourg|Orenburg|Orenburg Central|RU|238|1
TMT|Oriximiná||Trombetas|BR|147|1
OER|Örnsköldsvik|||SE|298|1
OSW|Orsk|||RU|238|1
OSI|Osijek|||HR|306|1
ZOS|Osorno||Cañal Bajo Carlos Hott Siebert|CL|148|1
OSD|Östersund||Åre Östersund|SE|298|1
AJN|Ouani|||KM|311|1
OGX|Ouargla||Ain Beida|DZ|3|1
PYJ|Oudatchny|Yakutia|Polyarny|RU|236|1
UCT|Oukhta|Ukhta||RU|286|1
ULV|Oulianovsk|Ulyanovsk|Ulyanovsk Baratayevka|RU|301|1
ULY|Oulianovsk|Cherdakly|Ulyanovsk Vostochny|RU|301|1
URJ|Ouraï|Uray||RU|238|1
OMH|Ourmia|Urmia||IR|228|1
USK|Oussinsk|Usinsk||RU|286|1
UKX|Oust-Kout|Ust-Kut||RU|193|1
USR|Oust-Nera|Ust-Nera||RU|233|1
UVE|Ouvéa|||NC|338|1
OWB|Owensboro||Owensboro Daviess County|US|77|1
QOW|Owerri||Sam Mbakwe Cargo|NG|29|1
OYE|Oyem|||GA|30|1
OZC|Ozamiz||Labo|PH|209|1
MMB|Ōzora||Memanbetsu|JP|230|1
PAH|Paducah||Barkley|US|77|1
PAG|Pagadian|||PH|209|1
PGA|Page||Page Municipal|US|136|1
KUA|Pahang|Kuantan||MY|204|1
PKY|Palangkaraya||Tjilik Riwut|ID|216|1
PLM|Palembang||Sultan Mahmud Badaruddin II|ID|194|1
PMW|Palmas||Brigadeiro Lysias Rodrigues|BR|55|1
PMR|Palmerston North|||NZ|318|1
PLW|Palu||Mutiara - SIS Al-Jufrie|ID|208|1
PNA|Pampelune|Pamplona||ES|283|1
PAC|Panama|Albrook|Marcos A. Gelabert|PA|134|1
BLB|Panamá City||Panamá Pacífico|PA|134|1
ECP|Panama City|Panama City Beach|Northwest Florida Beaches|US|77|1
PGK|Pangkal Pinang||Depati Amir|ID|194|1
PNL|Pantelleria|||IT|292|1
PGH|Pantnagar|||IN|202|1
PZI|Panzhihua||Panzhihua Bao'anying|CN|223|1
PBO|Paraburdoo|||AU|257|1
PRA|Paraná||General Urquiza|AR|56|1
CKS|Parauapebas||Carajás|BR|65|1
PKB|Parkersburg||Mid Ohio Valley|US|130|1
PKE|Parkes|||AU|258|1
PMF|Parme|Parma||IT|292|1
PHB|Parnaíba||Parnaíba - Prefeito Doutor João Silva Filho|BR|91|1
EPU|Pärnu|||EE|299|1
PFB|Passo Fundo||Lauro Kurtz|BR|150|1
IXP|Pathankot|||IN|202|1
PAT|Patna||Jay Prakash Narayan|IN|202|1
GPA|Patras||Patras Araxos Agamemnon|GR|261|1
PUF|Pau||Pau Pyrénées|FR|288|1
PAV|Paulo Afonso|||BR|62|1
YPE|Peace River|||CA|88|1
PKU|Pekanbaru||Sultan Syarif Kasim II / Roesmin Nurjadin AFB|ID|194|1
PLN|Pellston||Pellston of Emmet County|US|86|1
PET|Pelotas||João Simões Lopes Neto|BR|150|1
POL|Pemba|||MZ|36|1
PDT|Pendleton||Eastern Oregon at Pendleton|US|112|1
YYF|Penticton|||CA|165|1
PEZ|Penza|||RU|286|1
PEI|Pereira||Matecaña|CO|69|1
PMQ|Perito Moreno||Perito Moreno Jalil Hamer|AR|56|1
PGF|Perpignan||Perpignan-Rivesaltes (Llabanère)|FR|288|1
PEX|Petchora|Pechora||RU|286|1
FRS|Petén|San Benito|Mundo Maya|GT|97|1
YPQ|Peterborough|||CA|163|1
PSG|Petersburg||Petersburg James A Johnson|US|152|1
PNZ|Petrolina||Senador Nilo Coelho|BR|143|1
PES|Petrozavodsk|||RU|286|1
PWE|Pevek|Apapelgino||RU|172|1
PHW|Phalaborwa||Hendrik Van Eck|ZA|23|1
PHY|Phetchabun|||TH|177|1
AZA|Phoenix|Mesa|Mesa Gateway|US|136|1
YPL|Pickle Lake|||CA|61|1
PDS|Piedras Negras|||MX|119|1
PIR|Pierre|||US|77|1
PZB|Pietermaritzburg|||ZA|23|1
PIU|Piura||PAF Captain Guillermo Concha Iberico|PE|111|1
PLJ|Placencia|||BZ|66|1
PTU|Platinum|||US|52|1
PBG|Plattsburgh|||US|130|1
PXU|Pleiku|||VN|190|1
PIH|Pocatello|||US|70|1
KPO|Pohang||Pohang (G-815/K-3)|KR|222|1
PNI|Pohnpei|Pohnpei Island||FM|341|1
PIZ|Point Lay||Point Lay LRRS|US|131|1
YBC|Pointe-Lebel|Baie-Comeau||CA|163|1
YNL|Points North Landing|||CA|144|1
PIS|Poitiers||Poitiers-Biard|FR|288|1
PKR|Pokhara||Pokhara Domestic|NP|200|1
PSE|Ponce||Mercedita|PR|140|1
PNY|Pondichéry|Puducherry|Pondicherry|IN|202|1
PGZ|Ponta Grossa||Ponta Grossa - Comandante Antonio Amilton Beraldo|BR|150|1
PMG|Ponta Porã|||BR|60|1
PPN|Popayán||Guillermo León Valencia|CO|69|1
PNP|Popondetta||Girua|PG|342|1
TAT|Poprad||Poprad-Tatry|SK|264|1
PBD|Porbandar|||IN|202|1
POR|Pori|||FI|273|1
PUG|Port Augusta|||AU|249|1
PHG|Port Harcourt NAF Base|Port Harcourt|Port Harcourt City / Port Harcourt Air Force Base|NG|29|1
YZT|Port Hardy|||CA|165|1
PTH|Port Heiden|||US|52|1
PLO|Port Lincoln|||AU|249|1
PQQ|Port Macquarie|||AU|258|1
RRG|Port Mathurin||Sir Charles Gaetan Duval|MU|314|1
YPN|Port-Menier|||CA|163|1
PRM|Portimão|||PT|279|1
PXO|Porto Santo|Vila Baleira||PT|245|1
PSM|Portsmouth||Portsmouth at Pease|US|130|1
PSS|Posadas||Libertador Gral D Jose De San Martin|AR|56|1
YPW|Powell River|||CA|165|1
PAZ|Poza Rica||El Tajín National|MX|123|1
TER|Praia da Vitória||Lajes|PT|240|1
PRI|Praslin|Praslin Island||SC|312|1
PRC|Prescott||Prescott - Ernest A. Love Field|US|136|1
PPB|Presidente Prudente|||BR|150|1
PQI|Presque Isle|||US|130|1
PVK|Préveza||Aktion National|GR|261|1
YPA|Prince Albert||Prince Albert Glass Field|CA|144|1
YXS|Prince George||Prince George ()|CA|165|1
YPR|Prince Rupert|||CA|165|1
PCP|Principe|São Tomé & Príncipe||ST|47|1
PPP|Proserpine||Proserpine Whitsunday Coast|AU|250|1
PVA|Providencia y Santa Catalina|Providencia|El Embrujo|CO|69|1
PVU|Provo||Provo Municipal|US|85|1
PKV|Pskov||Princess Olga Pskov|RU|286|1
PUB|Pueblo||Pueblo Memorial|US|85|1
PUU|Puerto Asís||Tres De Mayo|CO|69|1
PBR|Puerto Barrios|||GT|97|1
PUZ|Puerto Cabezas|||NI|115|1
PCR|Puerto Carreño||German Olano|CO|69|1
PUD|Puerto Deseado|||AR|56|1
PXM|Puerto Escondido|||MX|123|1
IGR|Puerto Iguazú||Cataratas Del Iguazú|AR|56|1
PJM|Puerto Jiménez|||CR|80|1
LIO|Puerto Limón|Limón||CR|80|1
PMY|Puerto Madryn||El Tehuelche|AR|56|1
PEM|Puerto Maldonado||Padre Aldamiz|PE|111|1
PNT|Puerto Natales||Lieutenant Julio Gallardo|CL|141|1
POP|Puerto Plata||Gregorio Luperon|DO|149|1
PSZ|Puerto Suárez||Capitán Av. Salvador Ogaya G.|BO|110|1
WPU|Puerto Williams||Guardia Marina Zañartu|CL|58|1
PUW|Pullman||Pullman-Moscow|US|112|1
PDP|Punta del Este||Capitan Corbeta CA Curbelo|UY|127|1
PGD|Punta Gorda|||US|130|1
LSP|Punto Fijo|Paraguaná|Josefa Camejo|VE|74|1
PBU|Putao|||MM|237|1
PSU|Putussibau-Borneo Island||Pangsuma|ID|216|1
YPX|Puvirnituq|||CA|105|1
NAQ|Qaanaaq|||GL|161|1
BHH|Qal'at Bishah|Bisha||SA|219|1
YBK|Qamani'tuaq|Baker Lake||CA|142|1
KAC|Qamichli|Qamishli||SY|185|1
JIQ|Qianjiang||Qianjiang Wulingshan|CN|223|1
IQM|Qiemo||Qiemo Yudu|CN|223|1
IQN|Qingyang||Qingyang Xifeng|CN|223|1
BAR|Qionghai||Qionghai Bo'ao|CN|223|1
UEL|Quelimane|||MZ|36|1
XQP|Quepos||Quepos Managua|CR|80|1
YQZ|Quesnel|||CA|165|1
UIB|Quibdó||El Caraño|CO|69|1
ULP|Quilpie|||AU|250|1
UIN|Quincy||Quincy Baldwin Field|US|77|1
UIH|Quy Nhơn|Quy Nohn|Phu Cat|VN|190|1
JUZ|Quzhou|||CN|223|1
RAB|Rabaul|Kokopo|Tokua|PG|342|1
VKG|Rạch Giá|||VN|190|1
RAS|Racht|Rasht|Sardar-e-Jangal|IR|228|1
YGL|Radisson|La Grande Rivière||CA|163|1
RDO|Radom||Warsaw Radom|PL|305|1
RAH|Rafha||Rafha Domestic|SA|219|1
RJN|Rafsanjan|||IR|228|1
RYK|Rahim Yar Khan||Shaikh Zaid|PK|199|1
RFP|Raiatea|Uturoa||PF|345|1
RPR|Raipur||Swami Vivekananda|IN|202|1
RJA|Rajahmundry|Madhurapudi||IN|202|1
RJH|Râjshâhî||Shah Makhdum|BD|186|1
RZR|Ramsar|||IR|228|1
NTX|Ranai-Natuna Besar Island||Ranai|ID|194|1
IXR|Ranchi||Birsa Munda|IN|202|1
RGI|Rangiroa|||PF|345|1
YRT|Rankin Inlet|||CA|142|1
RAP|Rapid City|||US|85|1
YRL|Red Lake|||CA|167|1
RDD|Redding||Redding Municipal|US|112|1
RDM|Redmond||Roberts Field|US|112|1
REG|Reggio de Calabre|Reggio Calabria||IT|292|1
YQR|Regina|||CA|144|1
WMT|Renhuai|Zunyi|Zunyi Maotai|CN|223|1
RNS|Rennes|Saint-Jacques-de-la-Lande|Rennes-Saint-Jacques|FR|288|1
YRB|Resolute|Resolute Bay||CA|145|1
RER|Retalhuleu|||GT|97|1
REW|Rewa||Rewa , Chorhata, REWA|IN|202|1
RKV|Reykjavik||Reykjavík Domestic|IS|246|1
REX|Reynosa||General Lucio Blanco|MX|119|1
RHI|Rhinelander||Rhinelander Oneida County|US|77|1
RAO|Ribeirão Preto||Leite Lopes|BR|150|1
RIB|Riberalta||Capitán Av. Selin Zeitun Lopez|BO|110|1
RCB|Richards Bay|||ZA|23|1
RGA|Río Grande||Gobernador Ramón Trejo Noel|AR|56|1
RCH|Riohacha||Almirante Padilla|CO|69|1
RIS|Rishiri|||JP|230|1
RVY|Rivera||Pres. Gral. Óscar D. Gestido Binational|UY|127|1
RIW|Riverton||Central Wyoming|US|85|1
ROA|Roanoke||Roanoke–Blacksburg|US|130|1
YRJ|Roberval|||CA|163|1
RST|Rochester|||US|77|1
RSD|Rock Sound|||BS|129|1
RKS|Rock Springs||Southwest Wyoming|US|85|1
RFD|Rockford|Chicago|Chicago Rockford|US|77|1
ROK|Rockhampton|||AU|250|1
RKD|Rockland||Knox County|US|130|1
RDZ|Rodez||Rodez–Aveyron|FR|288|1
RMA|Roma|||AU|250|1
ROO|Rondonópolis||Maestro Marinho Franco|BR|81|1
DCF|Roseau|Canefield||DM|87|1
DOM|Roseau|Marigot|Douglas-Charles|DM|87|1
RLG|Rostock|Laage|Rostock-Laage|DE|263|1
ROW|Roswell||Roswell Air Center|US|85|1
ROT|Rotorua|||NZ|318|1
YUY|Rouyn-Noranda||Rouyn Noranda|CA|163|1
RXS|Roxas|Roxas City||PH|209|1
RBY|Ruby|||US|52|1
NDU|Rundu|||NA|50|1
RQA|Ruoqiang Town||Ruoqiang Loulan|CN|223|1
RUR|Rurutu|||PF|345|1
RUT|Rutland||Rutland - Southern Vermont|US|130|1
RRS|Røros|||NO|287|1
RVK|Rørvik||Rørvik , Ryum|NO|287|1
SBT|Sabetta|||RU|238|1
AFZ|Sabzevar||Sabzevar National|IR|228|1
HIN|Sacheon||Sacheon / Sacheon Air Base|KR|222|1
SDS|Sado|||JP|230|1
MBS|Saginaw|Freeland|MBS|US|86|1
YBG|Saguenay||Saguenay-Bagotville|CA|163|1
SPD|Saidpur|||BD|186|1
STC|Saint Cloud|||US|77|1
SGU|Saint George|St George||US|85|1
STG|Saint George|St George||US|131|1
SBH|Saint-Barthélemy|Gustavia|St. Jean|BL|153|1
JBQ|Saint-Domingue|La Isabela||DO|149|1
ACH|Saint-Gall|St. Gallen|Sankt Gallen Altenrhein|CH|307|1
YSJ|Saint-Jean|Saint John||CA|125|1
LDX|Saint-Laurent-du-Maroni|||GF|75|1
SFG|Saint-Martin|Grand Case|Grand Case-l'Espérance|MF|117|1
FSP|Saint-Pierre||Saint-Pierre Pointe-Blanche|PM|124|1
EAS|Saint-Sébastien|Hondarribia|San Sebastián|ES|283|1
STX|Sainte-Croix|Christiansted|Henry E. Rohlsen|VI|157|1
SPN|Saïpan|I Fadang||MP|344|1
SYO|Sakata|Shonai||JP|230|1
SNO|Sakon Nakhon Airport||Sakon Nakhon|TH|177|1
SLM|Salamanque|Salamanca||ES|283|1
SLY|Salekhard|||RU|238|1
SLE|Salem||Salem-Willamette Valley /McNary Field|US|112|1
QSR|Salerne|Salerno|Salerno Costa d'Amalfi|IT|292|1
SLN|Salina||Salina Municipal|US|77|1
SBY|Salisbury||Salisbury Ocean City Wicomico|US|130|1
SMN|Salmon||Lemhi County|US|70|1
SLW|Saltillo||Plan de Guadalupe|MX|126|1
CRM|Samar du Nord|Catarman|Catarman National|PH|209|1
AAP|Samarinda||Aji Pangeran Tumenggung Pranoto|ID|208|1
SVB|Sambava|||MG|308|1
SZF|Samsun||Samsun-Çarşamba|TR|275|1
SJT|San Angelo||San Angelo Mathis Field|US|77|1
SVZ|San Antonio del Tachira||Juan Vicente Gómez|VE|74|1
SQL|San Carlos|||US|112|1
STD|San Cristóbal|Santo Domingo|Mayor Buenaventura Vivas|VE|74|1
CTC|San Fernando del Valle de Catamarca|Catamarca|Coronel Felipe Varela|AR|56|1
SJI|San Jose|||PH|209|1
SYQ|San José||Tobías Bolaños|CR|80|1
SJE|San José del Guaviare||Jorge E. Gonzalez Torres|CO|69|1
SIG|San Juan||Fernando Luis Ribas Dominicci|PR|140|1
UAQ|San Juan||Domingo Faustino Sarmiento|AR|56|1
LUQ|San Luis||Brigadier Mayor D Cesar Raul Ojeda|AR|56|1
YUM|San Luis|Yuma|Yuma / Marine Corps Air Station Yuma|US|136|1
SBP|San Luis Obispo||San Luis County|US|112|1
SLP|San Luis Potosí||Ponciano Arriaga|MX|123|1
CPC|San Martín de los Andes|Chapelco|Aviador C. Campos|AR|56|1
AFA|San Rafael||Suboficial Ay Santiago Germano|AR|56|1
ILS|San Salvador||Ilopango|SV|89|1
SVI|San Vicente del Caguán||Eduardo Falla Solano|CO|69|1
SPY|San-Pédro||San Pedro|CI|0|1
SDG|Sanandaj|||IR|228|1
SDP|Sand Point|||US|52|1
SDK|Sandakan Division|Sandakan||MY|204|1
SSJ|Sandnessjøen|Alstahaug|Sandnessjøen , Stokka|NO|287|1
ZSJ|Sandy Lake|||CA|167|1
YUX|Sanirajak||Hall Beach|CA|105|1
SQJ|Sanming||Sanming Shaxian|CN|223|1
SBA|Santa Barbara||Santa Barbara Municipal|US|112|1
AZS|Santa Bárbara de Samaná|Samana|Samaná El Catey|DO|149|1
GRW|Santa Cruz da Graciosa||Graciosa|PT|240|1
FLW|Santa Cruz das Flores||Flores|PT|240|1
BRX|Santa Cruz de Barahona|Barahona|Maria Montez|DO|149|1
SPC|Santa Cruz de La Palma|Sta Cruz de la Palma|La Palma|ES|242|1
SRZ|Santa Cruz de la Sierra|Santa Cruz|El Trompillo|BO|110|1
SNV|Santa Elena de Uairén|||VE|74|1
SAF|Santa Fe||Santa Fe Municipal|US|85|1
SFN|Santa Fe||Sauce Viejo|AR|56|1
RIA|Santa Maria|||BR|150|1
SMX|Santa Maria||Santa Maria Public Captain G Allan Hancock Field|US|112|1
SMR|Santa Marta||Simón Bolívar|CO|69|1
ETR|Santa Rosa||Santa Rosa - Artillery Colonel Victor Larrea|EC|98|1
RSA|Santa Rosa|||AR|56|1
STS|Santa Rosa||Charles M. Schulz Sonoma County|US|112|1
SST|Santa Teresita|||AR|56|1
SDR|Santander||Seve Ballesteros-Santander|ES|283|1
STM|Santarém||Santarém - Maestro Wilson Fonseca|BR|147|1
SDE|Santiago del Estero||Vicecomodoro Angel D. La Paz Aragonés|AR|56|1
GEL|Santo Ângelo|||BR|150|1
SJL|São Gabriel da Cachoeira|||BR|116|1
SJP|São José do Rio Preto||Prof. Eribelto Manoel Reino State|BR|150|1
SJK|São José dos Campos||Professor Urbano Ernesto Stumpf|BR|150|1
SNE|São Nicolau|Preguiça||CV|243|1
OKD|Sapporo||Sapporo Okadama|JP|230|1
SLK|Saranac Lake||Adirondack|US|130|1
SRY|Sari||Sari Dasht-e Naz|IR|228|1
SOB|Sármellék||Hévíz–Balaton|HU|267|1
SCN|Sarrebruck|Saarbrücken||DE|263|1
SYS|Saskylakh|||RU|236|1
SUJ|Satu Mare|||RO|266|1
CIU|Sault Ste. Marie|Kincheloe|Chippewa County|US|86|1
YAM|Sault Ste. Marie|Sault Ste Marie||CA|86|1
SVL|Savonlinna|||FI|273|1
SVA|Savoonga|||US|131|1
YKL|Schefferville|||CA|163|1
BFF|Scottsbluff||Western Neb. Rgnl/William B. Heilig|US|85|1
BFI|Seattle||King County - Boeing Field|US|112|1
SEB|Sebha|Sabha||LY|48|1
TKD|Sékondi|Sekondi-Takoradi|Takoradi|GH|1|1
YZV|Sept-Îles|||CA|163|1
MRE|Serena||Mara Serena Lodge Airstrip|KE|41|1
QSF|Sétif||Ain Arnat|DZ|3|1
SFA|Sfax||Sfax Thyna|TN|49|1
HSC|Shaoguan||Shaoguan Danxia|CN|223|1
SHW|Sharurah||Sharurah Domestic|SA|219|1
SHR|Sheridan||Sheridan County|US|85|1
LSI|Shetland|Lerwick|Sumburgh|GB|281|1
SHL|Shillong|||IN|202|1
NGQ|Shiquanhe||Ngari Gunsa|CN|223|1
SHM|Shirahama||Nanki Shirahama|JP|230|1
SOW|Show Low|||US|136|1
SHV|Shreveport|||US|77|1
CYI|Shuishang||Chiayi|TW|226|1
SZH|Shuozhou||Shuozhou Zirun|CN|223|1
FLZ|Sibolga||Dr. Ferdinand Lumban Tobing|ID|194|1
SBW|Sibu|||MY|204|1
SDY|Sidney||Sidney - Richland|US|85|1
IXS|Silchar|||IN|202|1
SVC|Silver City||Grant County|US|85|1
XSP|Singapour|Seletar||SG|224|1
NOP|Sinop|||TR|275|1
SQG|Sintang||Tebelian|ID|216|1
SUX|Sioux City||Sioux Gateway / Brigadier General Bud Day Field|US|77|1
FSD|Sioux Falls|||US|77|1
YXL|Sioux Lookout|||CA|167|1
SIS|Sishen|||ZA|23|1
JHS|Sisimiut|||GL|133|1
JSH|Sitía|Crete Island||GR|261|1
SIT|Sitka||Sitka Rocky Gutierrez|US|152|1
AKY|Sittwe|||MM|237|1
VAS|Sivas||Sivas Nuri Demirağ|TR|275|1
SFT|Skellefteå|||SE|298|1
JSI|Skiathos||Skiathos Island National|GR|261|1
SZK|Skukuza|||ZA|23|1
SLD|Sliač|||SK|264|1
YYD|Smithers|||CA|165|1
SCT|Socotra|Mori||YE|169|1
OHS|Sohar|Suhar||OM|210|1
DSO|Sŏndŏng-ni||Sondok|KP|217|1
YSQ|Songyuan|Qian Gorlos Mongol Autonomous County|Songyuan Chaganhu|CN|223|1
SOQ|Sorong||Domine Eduard Osok|ID|195|1
SRT|Soroti|||UG|25|1
ISU|Souleimaniye|Sulaymaniyah|Jalal Talabani|IQ|174|1
SBN|South Bend|||US|103|1
BIM|South Bimini|||BS|129|1
XSC|South Caicos|||TC|94|1
SOU|Southampton|||GB|281|1
OVS|Sovetski|Sovetskiy||RU|238|1
SZA|Soyo|||AO|32|1
VIJ|Spanish Town||Virgin Gorda|VG|164|1
AXP|Spring Point|||BS|129|1
SGF|Springfield||Springfield Branson National|US|77|1
SPI|Springfield||Abraham Lincoln Capital|US|77|1
UST|St Augustine||Northeast Florida|US|130|1
SNP|St Paul Island|||US|131|1
YIF|St-Augustin||St Augustin|CA|67|1
YAY|St. Anthony|||CA|154|1
SCE|State College|||US|130|1
SHD|Staunton|Weyers Cave|Shenandoah Valley|US|130|1
STW|Stavropol||Stavropol Shpakovskoye|RU|286|1
HDN|Steamboat Springs|Hayden|Yampa Valley|US|85|1
SWO|Stillwater|||US|77|1
BMA|Stockholm||Stockholm-Bromma|SE|298|1
SCK|Stockton||Stockton Metropolitan|US|112|1
SKN|Stokmarknes|Hadsel|Stokmarknes , Skagen|NO|287|1
YSF|Stony Rapids|||CA|144|1
SRP|Stord|Leirvik|Stord , Sørstokken|NO|287|1
SYY|Stornoway|||GB|281|1
UAI|Suai||Commander in Chief of FALINTIL, Kay Rala Xanana Gusmão,|TL|187|1
YSB|Sudbury|||CA|163|1
THS|Sukhothai|||TH|177|1
SKZ|Sukkur||Begum Nusrat Bhutto Sukkur|PK|199|1
NYI|Sunyani|||GH|1|1
URT|Surat Thani|||TH|177|1
SUG|Surigao City||Surigao|PH|209|1
PXR|Surin|||TH|177|1
SVJ|Svolvær||Svolvær , Helle|NO|287|1
YQY|Sydney||Sydney / J.A. Douglas McCurdy|CA|92|1
SCW|Syktyvkar|||RU|286|1
GWT|Sylt||Westerland Sylt|DE|263|1
SZY|Szczytno|Szymany|Olsztyn-Mazury|PL|305|1
SGD|Sønderborg|||DK|269|1
SOJ|Sørkjosen|||NO|287|1
NKT|Şırnak||Şırnak Şerafettin Elçi|TR|275|1
TAI|Ta'izz|Taiz||YE|169|1
TCP|Taba|||EG|12|1
TBJ|Tabarka||Tabarka-Aïn Draham|TN|49|1
TBT|Tabatinga|||BR|69|1
NAH|Tabukan Utara||Naha|ID|208|1
THL|Tachileik|||MM|237|1
TAC|Tacloban|Tacloban City|Daniel Z. Romualdez|PH|209|1
TCQ|Tacna||Coronel FAP Carlos Ciriani Santa Rosa|PE|111|1
TIW|Tacoma||Tacoma Narrows|US|112|1
NHV|Taiohae|Nuku Hiva||PF|334|1
TTT|Taitung|Taitung City||TW|226|1
HYN|Taizhou||Taizhou Luqiao|CN|223|1
YTY|Taizhou|Yangzhou|Yangzhou Taizhou|CN|223|1
TKP|Takapoto|||PF|345|1
TKX|Takaroa|||PF|345|1
PDO|Talang Gudang-Sumatra Island||Pendopo|ID|194|1
TYL|Talara||Captain Victor Montes Arias|PE|111|1
TDK|Taldykourgan|Taldykorgan||KZ|170|1
TLH|Tallahassee|||US|130|1
TME|Tame||Gustavo Vargas|CO|69|1
TAM|Tampico|Ciudad Madero|General Francisco Javier Mina|MX|126|1
TMW|Tamworth|||AU|258|1
TTA|Tan-Tan|Tan Tan||MA|13|1
TMH|Tanah Merah|||ID|195|1
TNE|Tanegashima||New Tanegashima|JP|230|1
TGT|Tanga|||TZ|16|1
BEJ|Tanjung Redeb|Tanjung Redeb - Borneo Island|Kalimarau|ID|208|1
TNJ|Tanjungpinang|Tanjung Pinang-Bintan Island|Raja Haji Fisabilillah|ID|194|1
TAH|Tanna|Tanna Island|Whitegrass|VU|323|1
TJG|Tanta-Tabalong||Warukin|ID|208|1
TSM|Taos|||US|85|1
TAP|Tapachula|||MX|123|1
TPJ|Taplejung|||NP|200|1
TRK|Tarakan||Juwata / Suharnoko Harbani AFB|ID|208|1
TRA|Tarama|||JP|230|1
TPP|Tarapoto||Cadete FAP Guillermo Del Castillo Paredes|PE|111|1
LDE|Tarbes||Tarbes-Lourdes-Pyrénées|FR|288|1
TGM|Târgu Mureș|Recea|Târgu Mureş Transilvania|RO|266|1
TJA|Tarija||Capitan Oriel Lea Plaza|BO|110|1
TAY|Tartu|||EE|299|1
HQL|Tashikuergan||Tashikuergan Hongqilafu|CN|223|1
TUO|Taupo|||NZ|318|1
TRG|Tauranga|||NZ|318|1
TVY|Tavoy|Dawei||MM|237|1
TWU|Tawau|||MY|204|1
TWT|Tawi-Tawi|Bongao|Sanga Sanga|PH|209|1
ZBR|Tchabahar|Konarak|Chabahar Konarak|IR|228|1
CSY|Tcheboksary|Cheboksary||RU|286|1
CYX|Tcherski|Cherskiy||RU|225|1
NER|Tchoulman|Neryungri|Chulman|RU|236|1
CHT|Te One||Inia William Tuuta Memorial|NZ|320|1
TEE|Tébessa|Tébessi|Cheikh Larbi Tébessi|DZ|3|1
TFF|Tefé|||BR|116|1
TGU|Tegucigalpa||Toncontín|HN|160|1
TEX|Telluride|||US|85|1
TCA|Tennant Creek|||AU|252|1
TPQ|Tepic||Amado Nervo National|MX|120|1
TGG|Terengganu|Kuala Terengganu|Sultan Mahmud|MY|204|1
THE|Teresina||Senador Petrônio Portela|BR|91|1
RHD|Termas de Río Hondo|||AR|56|1
TMJ|Termez|||UZ|221|1
TTE|Ternate||Sultan Babullah|ID|195|1
YXT|Terrace||Northwest Terrace-Kitimat|CA|165|1
TEB|Teterboro|||US|130|1
TXK|Texarkana||Texarkana (Webb Field)|US|77|1
TEZ|Tezpur Airport||Tezpur|IN|202|1
SNW|Thandwe|||MM|237|1
XTG|Thargomindah|||AU|250|1
ROI|Thawat Buri|Roi Et||TH|177|1
SAB|The Bottom|Zion's Hill|Juancho E. Yrausquin|BQ|109|1
YQD|The Pas|||CA|167|1
AXA|The Valley||Clayton J. Lloyd|AI|53|1
TVF|Thief River Falls|||US|77|1
YTH|Thompson|||CA|167|1
YQT|Thunder Bay|||CA|163|1
THQ|Tianshui||Tianshui Maijishan|CN|223|1
TGJ|Tiga|||NC|338|1
TIH|Tikehau|Tuherahera||PF|345|1
IKS|Tiksi|||RU|236|1
TIU|Timaru|||NZ|318|1
TIM|Timika||Mozes Kilangin|ID|195|1
TMX|Timimoun|||DZ|3|1
YTS|Timmins||Timmins/Victor M. Power|CA|163|1
SDL|Timrå|Sundsvall|Sundsvall-Härnösand|SE|298|1
TIN|Tindouf|||DZ|3|1
TIQ|Tinian Island||Francisco Manglona Borja / Tinian|MP|344|1
TOD|Tioman Island||Tioman|MY|204|1
TRE|Tiree|Balemartine||GB|281|1
TIV|Tivat|||ME|289|1
YAZ|Tofino||Tofino / Long Beach|CA|165|1
TJK|Tokat|||TR|275|1
FTU|Tôlanaro|||MG|308|1
TOL|Toledo||Eugene F. Kranz Toledo Express|US|130|1
TLE|Toliara|||MG|308|1
TNH|Tonghua||Tonghua Sanyuanpu|CN|223|1
TGO|Tongliao|||CN|223|1
TEN|Tongren||Tongren Fenghuang|CN|223|1
YTZ|Toronto||Billy Bishop Toronto City|CA|163|1
TRC|Torreón||Francisco Sarabia Tinoco|MX|126|1
TYF|Torsby|||SE|298|1
GMR|Totegegie Airport||Totegegie|PF|327|1
TTJ|Tottori||Tottori Sand Dunes Conan|JP|230|1
TGR|Touggourt||Touggourt Sidi Madhi|DZ|3|1
TOU|Touho|||NC|338|1
TLN|Toulon|Hyères|Toulon-Hyères|FR|288|1
TLQ|Tourfan|Turpan|Turpan Jiaohe|CN|223|1
TUF|Tours||Tours Val de Loire|FR|288|1
TSV|Townsville||Townsville / RAAF Base Townsville|AU|250|1
TOY|Toyama||Toyama Kitokito|JP|230|1
TJH|Toyooka||Konotori Tajima|JP|230|1
TOE|Tozeur||Tozeur Nefta|TN|49|1
TZX|Trabzon|||TR|275|1
KIR|Tralee|Farranfore|Kerry|IE|270|1
TST|Trang|||TH|177|1
TPS|Trapani||Vincenzo Florio Trapani-Birgi|IT|292|1
TDX|Trat|Laem Ngop||TH|177|1
TVC|Traverse City||Cherry Capital|US|86|1
TCB|Treasure Cay|||BS|129|1
REL|Trelew|Rawson|Almirante Marco Andres Zar|AR|56|1
TTN|Trenton|Ewing Township|Trenton Mercer|US|130|1
PSC|Tri-Cities|Pasco|Tri Cities|US|112|1
TRI|Tri-Cities (Tennessee)|Blountville|Tri-Cities TN/VA|US|130|1
TDD|Trinidad||Teniente Av. Jorge Henrich Arauz|BO|110|1
TND|Trinidad||Alberto Delgado|CU|101|1
TRR|Trinquemalay|Trincomalee|China Bay|LK|184|1
THN|Trollhättan||Trollhättan-Vänersborg|SE|298|1
TKF|Truckee||Truckee Tahoe|US|112|1
TSJ|Tsushima|||JP|230|1
TUB|Tubuai|||PF|345|1
TUR|Tucuruí|||BR|65|1
TUG|Tuguegarao|Tuguegarao City||PH|209|1
TUA|Tulcán||Lieutenant Colonel Luis A. Mantilla|EC|98|1
TCO|Tumaco||La Florida|CO|69|1
TBP|Tumbes||Captain Pedro Canga Rodríguez|PE|111|1
TUP|Tupelo|||US|77|1
TUI|Turaif||Turaif Domestic|SA|219|1
KRW|Türkmenbaşy|||TM|173|1
TGZ|Tuxtla Gutiérrez||Angel Albino Corzo|MX|123|1
TBB|Tuy Hòa||Dong Tac|VN|190|1
TWF|Twin Falls||Joslin Field Magic Valley|US|70|1
TYR|Tyler||Tyler Pounds|US|77|1
UBA|Uberaba||Mário de Almeida Franco|BR|150|1
UDI|Uberlândia||Ten. Cel. Aviador César Bombonato|BR|150|1
UBP|Ubon Ratchathani|||TH|177|1
UDR|Udaipur||Maharana Pratap|IN|202|1
UCB|Ulaan Chab|Ulanqab|Ulanqab Jining|CN|223|1
ULO|Ulaangom|||MN|192|1
USN|Ulsan|||KR|222|1
UNK|Unalakleet|||US|52|1
DUT|Unalaska||Tom Madsen (Dutch Harbor)|US|131|1
UNI|Union|Union Island||VC|158|1
UTN|Upington|||ZA|23|1
UPN|Uruapan||Uruapan - Licenciado y General Ignacio Lopez Rayon|MX|123|1
USH|Ushuaïa||Ushuaia - Malvinas Argentinas|AR|56|1
UTO|Utopia Creek||Indian Mountain LRRS|US|52|1
BRW|Utqiaġvik||Wiley Post Will Rogers Memorial|US|52|1
PHS|Uttaradit|Phitsanulok||TH|177|1
QUO|Uyo||Akwa Ibom|NG|29|1
VDS|Vadsø|||NO|287|1
EGE|Vail|Eagle|Eagle County|US|85|1
YVO|Val-d'Or|||CA|163|1
VDZ|Valdez||Valdez Pioneer Field|US|52|1
ZAL|Valdivia||Pichoy|CL|148|1
VLD|Valdosta|||US|130|1
VLV|Valera||Dr. Antonio Nicolás Briceño|VE|74|1
VLL|Valladolid|||ES|283|1
VUP|Valledupar||Alfonso López Pumarejo|CO|69|1
VAN|Van||Van Ferit Melen|TR|275|1
VDO|Van Don|||VN|190|1
VAI|Vanimo|||PG|342|1
VAW|Vardø||Vardø , Svartnes|NO|287|1
SMI|Vathý|Samos Island|Samos|GR|261|1
VXO|Växjö||Växjö Kronoberg|SE|298|1
SJZ|Velas||São Jorge|PT|240|1
VUS|Veliki Oustioug|Velikiy Ustyug||RU|286|1
VRB|Vero Beach|||US|130|1
PTJ|Victoria||Portland|AU|256|1
VCT|Victoria|||US|77|1
VDM|Viedma||Gobernador Castello|AR|56|1
VQS|Vieques||Antonio Rivera Rodriguez|PR|140|1
VGO|Vigo|||ES|283|1
MMO|Vila do Maio||Maio|CV|243|1
SMA|Vila do Porto||Santa Maria|PT|240|1
VRL|Vila Real|||PT|279|1
VNX|Vilankulo|Vilanculo||MZ|36|1
VHM|Vilhelmina||Vilhelmina South Lapland|SE|298|1
BVH|Vilhena||Brigadeiro Camarão|BR|139|1
VYI|Viliouïsk|Vilyuisk||RU|236|1
VVC|Villavicencio||Vanguardia|CO|69|1
CBO|Ville de Cotabato|Datu Odin Sinsuat|Cotabato (Awang)|PH|209|1
GFF|Ville de Griffith|Griffith||AU|258|1
VRC|Virac|||PH|209|1
VSE|Viseu||Aerodromo Goncalves Lobato (Viseu )|PT|279|1
VDC|Vitória da Conquista||Glauber de Andrade Rocha|BR|62|1
VIT|Vitoria-Gasteiz|Alava|Vitoria|ES|283|1
OGZ|Vladikavkaz|Beslan|Vladikavkaz Beslan|RU|286|1
SMS|Vohilava||Sainte Marie|MG|308|1
VOL|Vólos|Nea Anchialos|Nea Anchialos National|GR|261|1
VPN|Vopnafjörður|||IS|246|1
VKT|Vorkouta|Vorkuta||RU|286|1
VOZ|Voronej|Voronezh||RU|286|1
YWK|Wabush|||CA|93|1
ACT|Waco|||US|77|1
WAE|Wadi ad-Dawasir|Wadi Al Dawasir|Wadi Al Dawasir Domestic|SA|219|1
OKE|Wadomari||Okinoerabu|JP|230|1
WGA|Wagga Wagga|Forest Hill||AU|258|1
MUE|Waimea||Waimea Kohala|US|330|1
AIN|Wainwright|||US|52|1
NTQ|Wajima||Noto Satoyama|JP|230|1
WJR|Wajir|||KE|41|1
AWK|Wake Island||Wake Island Airfield|UM|348|1
WKJ|Wakkanai|||JP|230|1
WGE|Walgett Airport||Walgett|AU|258|1
ALW|Walla Walla|||US|112|1
WMX|Wamena|||ID|195|1
WKA|Wanaka|||NZ|318|1
WBM|Wapenamanda|||PG|342|1
ALO|Waterloo|||US|77|1
ART|Watertown|||US|130|1
ATY|Watertown|||US|77|1
YQH|Watson Lake|||CA|166|1
WUU|Wau|||SS|24|1
CWA|Wausau|Mosinee|Central Wisconsin|US|77|1
TBN|Waynesville|Fort Leonard Wood|Waynesville-St. Robert -Forney Field|US|77|1
WEF|Weifang||Weifang Nanyuan|CN|223|1
WEH|Weihai||Weihai Dashuibo|CN|223|1
WEI|Weipa|||AU|250|1
EAT|Wenatchee||Pangborn Memorial|US|112|1
CYB|West End||Charles Kirkconnell|KY|76|1
WYS|West Yellowstone||Yellowstone|US|85|1
WST|Westerly||Westerly State|US|130|1
WSZ|Westport|||NZ|318|1
WWK|Wewak|||PG|342|1
WHK|Whakatane|||NZ|318|1
WAG|Whanganui|Wanganui||NZ|318|1
WRE|Whangarei|||NZ|318|1
HPN|White Plains||Westchester County|US|130|1
YZU|Whitecourt|||CA|88|1
YXY|Whitehorse||Whitehorse / Erik Nielsen|CA|166|1
WYA|Whyalla|||AU|249|1
YVV|Wiarton|||CA|163|1
ICT|Wichita||Wichita Dwight D. Eisenhower National|US|77|1
SPS|Wichita Falls||Wichita Falls Municipal / Sheppard Air Force Base|US|77|1
WIC|Wick||Wick John O'Groats|GB|281|1
AVP|Wilkes-Barre||Wilkes-Barre/Scranton|US|130|1
YWL|Williams Lake|||CA|165|1
IPT|Williamsport|||US|130|1
XWA|Williston||Williston Basin|US|77|1
ILG|Wilmington|||US|130|1
ILM|Wilmington|||US|130|1
WUN|Wiluna Airport||Wiluna|AU|257|1
ERS|Windhoek||Eros|NA|50|1
WNR|Windorah|||AU|250|1
WIN|Winton|||AU|250|1
OLF|Wolf Point||L M Clayton|US|85|1
WJU|Wonju||Wonju / Hoengseong Air Base (K-38/K-46)|KR|222|1
WOS|Wonsan||Wonsan Kalma|KP|217|1
YMM|Wood Buffalo|Fort McMurray||CA|88|1
ORH|Worcester|||US|130|1
WRG|Wrangell|||US|152|1
WUA|Wuhai|||CN|223|1
WHA|Wuhu||Wuhu Xuanzhou|CN|223|1
WUS|Wuyishan||Nanping Wuyishan|CN|223|1
WUZ|Wuzhou|Tangbu|Wuzhou Xijiang|CN|223|1
OHE|Xian de Mohe|Mohe|Mohe Gulian|CN|223|1
TCZ|Xian de Tengchong|Baoshan|Tengchong Tuofeng|CN|223|1
CQW|Xian de Wulong|Wulong|Chongqing Xiannüshan|CN|223|1
YUS|Xian de Yushu|Yushu|Yushu Batang|CN|223|1
XFN|Xiangfan|Xiangyang|Xiangyang Liuji|CN|223|1
XIC|Xichang|Liangshan|Xichang Qingshan|CN|223|1
DDR|Xigazê||Shigatse Tingri|CN|223|1
XIL|Xilinhot|||CN|223|1
ACX|Xingyi||Xingyi Wanfenglin|CN|223|1
XAI|Xinyang||Xinyang Minggang|CN|223|1
XUZ|Xuzhou||Xuzhou Guanyin|CN|223|1
YKM|Yakima||Yakima Air Terminal McAllister Field|US|112|1
KUM|Yakushima|||JP|230|1
YAK|Yakutat|||US|168|1
GAJ|Yamagata|Higashine||JP|230|1
UBJ|Yamaguchi|Ube|Yamaguchi Ube|JP|230|1
ENY|Yan'an||Yan'an Nanniwan|CN|223|1
YNJ|Yanji||Yanji Chaoyangchuan|CN|223|1
INU|Yaren||Nauru|NR|335|1
AZD|Yazd||Shahid Sadooghi|IR|228|1
YZF|Yellowknife|||CA|88|1
YEI|Yenişehir||Bursa Yenişehir|TR|275|1
RSU|Yeosu|||KR|222|1
YBP|Yibin||Yibin Wuliangye|CN|223|1
YIH|Yichang||Yichang Sanxia|CN|223|1
LDS|Yichun||Yichun Lindu|CN|223|1
YKH|Yingkou||Yingkou Lanqi|CN|223|1
YIN|Yining|Ili|Ili Yining|CN|223|1
JOG|Yogyakarta||Adisutjipto|ID|194|1
YOL|Yola|||NG|29|1
YGJ|Yonago||Yonago Kitaro / JASDF Miho Air Base|JP|230|1
OGN|Yonaguni|||JP|230|1
LLF|Yongzhou||Yongzhou Lingling|CN|223|1
EYP|Yopal||El Alcaravan - Yopal|CO|69|1
HUY|Yorkshire de l'Est|Grimsby|Humberside|GB|281|1
RNJ|Yoron|||JP|230|1
CGD|Yueyang|Changde|Changde Taohuayuan|CN|223|1
YYA|Yueyang||Yueyang Sanhe|CN|223|1
AYQ|Yulara||Ayers Rock Connellan|AU|252|1
UYN|Yulin||Yulin Yuyang|CN|223|1
YLX|Yulin||Yulin Fumian|CN|223|1
YMS|Yurimaguas||Moises Benzaquen Rengifo|PE|111|1
ZCL|Zacatecas||General Leobardo C. Ruiz|MX|123|1
NZL|Zhalantun||Zhalantun Genghis Khan|CN|223|1
ZAT|Zhaotong||Zhaotong Zhaoyang|CN|223|1
ZIX|Zhigansk|||RU|236|1
HJJ|Zhijiang|Huaihua|Huaihua Zhijiang|CN|223|1
ZHY|Zhongwei||Zhongwei Shapotou|CN|223|1
IEG|Zielona Góra|Nowe Kramsko|Zielona Góra-Babimost|PL|305|1
ZIG|Ziguinchor|||SN|15|1
ZND|Zinder|||NE|43|1
OMN|Zomin|||UZ|221|1
BOR|Zone économique spéciale du Triangle d'or|Ton Phueng|Bokeo|LA|234|1
OUZ|Zouerate||Tazadit|MR|44|1
ZYI|Zunyi||Zunyi Xinzhou|CN|223|1
ZKP|Zyrianka|Zyryanka||RU|225|1
DIN|Ðiện Biên Phủ|Dien Bien Phu||VN|190|1
OLA|Ørland|||NO|287|1
HOV|Ørsta||Ørsta-Volda , Hovden|NO|287|1
DLI|Đà Lạt|Da Lat|Lien Khuong|VN|190|1
VDH|Đồng Hới|Dong Hoi||VN|190|1
AIP|Adampur|||IN|202|2
JIK|Ágios Kírykos|Ikaria Island|Ikaria|GR|261|2
AGJ|Aguni|||JP|230|2
JEJ|Ailinglaplap|Ailinglapalap Atoll|Jeh|MH|333|2
AIT|Aitutaki|||CK|343|2
AKK|Akhiok|||US|52|2
AKI|Akiak|||US|52|2
LAK|Aklavik||Aklavik/Freddie Carmichael|CA|104|2
AKV|Akulivik|||CA|105|2
AUK|Alakanuk|||US|131|2
YAL|Alert Bay|||CA|165|2
AET|Allakaket|||US|52|2
GGF|Almeirim|||BR|147|2
ANS|Andahuaylas|||PE|111|2
YAX|Angling Lake||Wapekeka|CA|167|2
AKA|Ankang||Ankang Fuqiang|CN|223|2
BNY|Anua||Bellona/Anua|SB|328|2
APK|Apataki|||PF|345|2
ACF|Aral||Aral Tarim|CN|223|2
AAK|Aranuka|Buariki||KI|346|2
YAB|Arctic Bay|||CA|142|2
KSO|Argos Orestiko||Kastoria National Aristotle|GR|261|2
YEK|Arviat|||CA|142|2
JTY|Astypalée|Astypalaia Island|Astypalaia|GR|261|2
ABU|Atambua||AA Bere Tallo (Haliwen)|ID|208|2
AIU|Atiu Island||Enua|CK|343|2
AKB|Atka|||US|51|2
GKK|Atoll Huvadhu|Huvadhu Atoll|Kooddoo|MV|313|2
TMF|Atoll Kolhumadulu|Thimarafushi||MV|313|2
YAT|Attawapiskat|||CA|163|2
AKS|Auki||Gwaunaru'u|SB|328|2
YPJ|Aupaluk|||CA|163|2
AUL|Aur|Aur Atoll|Aur Island|MH|333|2
AUU|Aurukun|||AU|250|2
BKM|Ba'kelalan|Bakalalan||MY|204|2
DRV|Baa|Baa Atoll|Dharavandhoo|MV|313|2
BDD|Badu Island|||AU|250|2
NYU|Bagan|Nyaung U||MM|237|2
BSI|Balesín||Balesin Island|PH|209|2
BAS|Ballalae|||SB|328|2
BMR|Baltrum|||DE|263|2
ABM|Bamaga||Northern Peninsula|AU|250|2
JSK|Bandar-e-Jask||Jask|IR|228|2
RHT|Bannière droite d'Alxa|Badanjilin|Alxa Right Banner Badanjilin|CN|223|2
BAZ|Barcelos|||BR|116|2
BRA|Barreiras||Dom Ricardo Weberberger|BR|62|2
BBR|Basse-Terre||Basse-Terre Baillif|GP|96|2
BTW|Batu Licin||Bersujud|ID|208|2
XBE|Bearskin Lake|||CA|167|2
WBQ|Beaver|||US|52|2
BLW|Beledweyne|||SO|39|2
BMY|Bélep|Waala|Île Art - Waala|NC|338|2
BXG|Bendigo Airport||Bendigo|AU|256|2
YBV|Berens River|||CA|167|2
BTT|Bettles|||US|52|2
BDP|Bhadrapur|||NP|200|2
BMO|Bhamo|Banmaw||MM|237|2
BHR|Bhâratpur|||NP|200|2
BGK|Big Creek|||BZ|66|2
YTL|Big Trout Lake|||CA|167|2
SKH|Birendranagar|Surkhet||NP|200|2
YBI|Black Tickle|||CA|154|2
BYW|Blakely Island|||US|112|2
BID|Block Island||Block Island State|US|130|2
ODO|Bodaïbo|Bodaybo||RU|193|2
BNB|Boende|||CD|28|2
BQG|Bogorodskoye|||RU|235|2
GIC|Boigu Island|||AU|250|2
BUI|Bokondini|||ID|195|2
BYO|Bonito|||BR|72|2
BXT|Bontang|Bontang-Borneo Island|LNG Badak|ID|208|2
RBB|Borba|||BR|116|2
BMK|Borkum|||DE|263|2
BVS|Breves|||BR|65|2
KTS|Brevig Mission|||US|131|2
YBT|Brochet|||CA|167|2
BKC|Buckland|||US|52|2
BKZ|Bukoba|||TZ|16|2
UOL|Buol||Buol - Pogogul|ID|208|2
BUC|Burketown Airport||Burketown|AU|250|2
BQB|Busselton||Busselton Margaret River|AU|257|2
BBG|Butaritari|||KI|346|2
CFB|Cabo Frio|||BR|150|2
OAL|Cacoal|||BR|139|2
CLV|Caldas Novas||Nelson Ribeiro Guimarães|BR|150|2
CYT|Cape Yakataga|Yakataga||US|52|2
CAF|Carauari|||BR|116|2
YRF|Cartwright (Terre-Neuve-et-Labrador)|Cartwright||CA|93|2
CAU|Caruaru|||BR|143|2
MHC|Castro|Dalcahue|Mocopulli|CL|148|2
YAC|Cat Lake|||CA|167|2
CEM|Central|||US|52|2
CIK|Chalkyitsik|||US|52|2
CIH|Changzhi||Changzhi Wangcun|CN|223|2
CYF|Chefornak|||US|131|2
NCN|Chenega||Chenega Bay|US|52|2
YCS|Chesterfield Inlet|||CA|142|2
VAK|Chevak|||US|131|2
YHR|Chevery|||CA|67|2
YNC|Chibougamau|Wemindji||CA|105|2
CCA|Chimoré|||BO|110|2
YKU|Chisasibi|||CA|163|2
CHY|Choiseul Bay|||SB|328|2
CKW|Christmas Creek Mine||Christmas Creek|AU|257|2
CHU|Chuathbaluk|||US|52|2
ZUM|Churchill Falls|||CA|93|2
ICI|Cicia|||FJ|324|2
IRC|Circle||Circle City (New)|US|52|2
CUA|Ciudad Constitución|Comondú|Ciudad Constitución National|MX|120|2
GBZ|Claris||Great Barrier Aerodrome|NZ|318|2
CLP|Clark's Point|Clarks Point||US|52|2
YCY|Clyde River|||CA|105|2
CNC|Coconut Island Airport||Coconut Island|AU|250|2
COL|Coll Island||Coll|GB|281|2
CSA|Colonsay||Colonsay Airstrip|GB|281|2
YCK|Colville Lake||Tommy Kochon|CA|104|2
NNR|Connemara|Inverin||IE|270|2
OTD|Contadora Island||Raul Arias Espinoza|PA|134|2
RNI|Corn Island|||NI|115|2
CVU|Corvo|||PT|240|2
GYZ|Cosmo Newbery||Gruyere|AU|257|2
CCV|Craig Cove|||VU|323|2
YCR|Cross Lake||Cross Lake (Charlie Sinclair Memorial)|CA|167|2
CYU|Cuyo|||PH|209|2
KIT|Cythère|Kithira Island|Kithira|GR|261|2
DBA|Dalbandin|||PK|199|2
CNI|Dalian||Changhai Dachangshandao|CN|223|2
DQA|Daqing||Daqing Sartu|CN|223|2
NLF|Darnley Island|||AU|250|2
DTD|Datadawai-Borneo Island||Datadawai|ID|208|2
DAX|Dazhou||Dachuan|CN|223|2
YDL|Dease Lake|||CA|165|2
DBM|Debre Marqos|Debre Markos||ET|2|2
DTR|Decatur||Decatur Shores|US|112|2
YWJ|Déline|||CA|104|2
ZDY|Delma Island||Delma|AE|188|2
DEM|Dembi Dolo|Dembidollo||ET|2|2
DGH|Deoghar|||IN|202|2
DIU|Diu|||IN|202|2
DOP|Dolpa|||NP|200|2
DMD|Doomadgee|||AU|250|2
DOU|Dourados|||BR|72|2
DRJ|Drietabbetje|||SR|135|2
EAA|Eagle|||US|52|2
ZEM|Eastmain River|||CA|105|2
EEK|Eek|||US|131|2
EBH|El Bayadh|||DZ|3|2
ENI|El Nido|||PH|209|2
CEL|Eleuthera|Canela||BR|150|2
ELI|Elim|||US|131|2
EME|Emden|||DE|263|2
ENE|Ende||H. Hasan Aroeboesman (Ende)|ID|208|2
ENT|Eniwetok|Eniwetok Atoll||MH|333|2
VLS|Epi Island||Valesdir|VU|323|2
EUA|Eua Island||Kaufana|TO|347|2
FIE|Fair Isle|||GB|281|2
FHZ|Fakahina|||PF|345|2
KFP|False Pass|||US|131|2
FMT|Faresmaathodaa||Faresmaathoda|MV|313|2
FBD|Fayzabad|||AF|197|2
FRE|Fera Island||Fera/Maringe|SB|328|2
FTI|Fitiuta Village||Fitiuta|AS|339|2
ZFD|Fond-du-Lac|||CA|159|2
YFA|Fort Albany|||CA|163|2
YGH|Fort Good Hope|||CA|104|2
YFH|Fort Hope|||CA|163|2
ZFM|Fort Mcpherson|||CA|104|2
FOA|Foula||Foula Airfield|GB|281|2
FBE|Francisco Beltrão||Paulo Abdala|BR|150|2
FND|Funadhoo|||MV|313|2
FTA|Futuna|Futuna Island||VU|323|2
FDE|Førde||Førde , Bringeland|NO|287|2
GLK|Gaal Kacyo|Galcaio||SO|39|2
GAX|Gamba|||GA|30|2
YRA|Gamètì||Rae Lakes|CA|88|2
KOW|Ganzhou||Ganzhou Huangjin|CN|223|2
GGR|Garowe|||SO|39|2
GZG|Garzê||Garze Gesar|CN|223|2
GMI|Gasmata Island|||PG|342|2
GTA|Gatokae||Gatokae Aerodrome|SB|328|2
NGI|Gau|Ngau||FJ|324|2
HDO|Ghaziabad||Hindon / Hindon Air Force Station|IN|202|2
YGX|Gillam|||CA|167|2
GZO|Gizo||Nusatupe|SB|328|2
YHK|Gjoa Haven|||CA|71|2
GGS|Gobernador Gregores|||AR|56|2
YGO|Gods Lake Narrows|||CA|167|2
GLV|Golovin|||US|131|2
GTO|Gorontalo||Jalaluddin|ID|208|2
LRV|Gran Roque Island||Los Roques|VE|74|2
YGZ|Grise Fiord|||CA|105|2
ZLT|Gros-Mécatina|La Tabatière||CA|67|2
GUZ|Guarapari|||BR|150|2
OOD|Gudai Darri Mine|||AU|257|2
GUB|Guerrero Negro|San Quintín||MX|120|2
GBI|Gulbarga|Kalaburagi||IN|202|2
HFS|Hagfors|Råda||SE|298|2
HBQ|Haibei||Haibei Qilian|CN|223|2
UAP|Hakahau|Ua Pou||PF|334|2
HAL|Halali|||NA|50|2
UAH|Hane|Ua Huka||PF|334|2
HAA|Hasvik|||NO|287|2
HEI|Heide|Oesterdeichstrich|Heide-Büsum|DE|263|2
HGL|Heligoland|Helgoland|Helgoland-Düne|DE|263|2
HMV|Hemavan|||SE|298|2
HHZ|Hikueru|||PF|345|2
CRU|Hillsborough|Carriacou Island|Lauriston|GD|95|2
HRF|Hoarafushi Airport||Hoarafushi|MV|313|2
HNH|Hoonah|||US|107|2
HPB|Hooper Bay|||US|131|2
YHO|Hopedale|||CA|93|2
YTW|Hotan||Yutian Wanfang|CN|223|2
HUG|Huehuetenango|||GT|97|2
HGD|Hughenden|||AU|250|2
HUS|Hughes|||US|52|2
HUE|Humera|Akwi||ET|2|2
HDD|Hyderâbâd|||PK|199|2
IGG|Igiugig|||US|52|2
YGT|Igloolik|||CA|105|2
PFR|Ilebo|||CD|33|2
ILF|Ilford|||CA|167|2
IIA|Inis Meáin||Inishmaan Aerodrome|IE|270|2
IOR|Inis Mór||Inishmore Aerodrome|IE|270|2
INQ|Inis Oírr||Inisheer Aerodrome|IE|270|2
INO|Inongo|||CD|28|2
YPH|Inukjuak|||CA|163|2
DEE|Ioujno-Kourilsk|Yuzhno-Kurilsk|Yuzhno-Kurilsk Mendeleyevo|RU|207|2
IWD|Ironwood||Gogebic Iron County|US|121|2
ICC|Isla de Coche||Andrés Miguel Salazar Marcano|VE|74|2
YIK|Ivujivik|||CA|105|2
UIT|Jabor|Jabor Jaluit Atoll|Jaluit|MH|333|2
JGB|Jagdalpur|||IN|202|2
JJG|Jaguaruna||Humberto Ghizzo Bortoluzzi|BR|150|2
BUT|Jakar||Bathpalathang|BT|229|2
JLG|Jalgaon|||IN|202|2
DJB|Jambi||Sultan Thaha|ID|194|2
JRG|Jharsuguda Airport||Jharsuguda|IN|202|2
JPR|Ji-Paraná|||BR|139|2
JIU|Jiujiang||Jiujiang Lushan|CN|223|2
JMO|Jomoson|Jomsom||NP|200|2
JDO|Juazeiro do Norte||Orlando Bezerra de Menezes|BR|91|2
JUI|Juist|||DE|263|2
JCK|Julia Creek Airport||Julia Creek|AU|250|2
JUM|Jumla|||NP|200|2
ARD|Kabola||Alor Island - Mali|ID|208|2
KGE|Kagau Island||Kaghau|SB|328|2
LUP|Kalaupapa|||US|330|2
KAX|Kalbarri|||AU|257|2
KFG|Kalkarindji||Kalkgurung|AU|252|2
KLG|Kalskag|||US|52|2
KAL|Kaltag|||US|52|2
KMN|Kamina||Kamina City|CD|33|2
XGR|Kangiqsualujjuaq||Kangiqsualujjuaq (Georges River)|CA|163|2
YWB|Kangiqsujuaq||Kangiqsujuaq (Wakeham Bay)|CA|163|2
YKG|Kangirsuk|||CA|163|2
KHM|Kanti|||MM|237|2
KRY|Karamay|||CN|223|2
KYK|Karluk|||US|52|2
KRB|Karumba Airport||Karumba|AU|250|2
KAA|Kasama|||ZM|34|2
ZKE|Kashechewan|||CA|163|2
KUK|Kasigluk|||US|131|2
KSJ|Kassos|Kasos Island|Kasos|GR|261|2
KZS|Kastellórizo|Kastelorizo Island|Kastelorizo|GR|261|2
KHZ|Kauehi|||PF|345|2
KEW|Keewaywin|||CA|167|2
YFO|Kelsey|Flin Flon||CA|167|2
KDI|Kendari||Haluoleo|ID|208|2
KDD|Khuzdar|||PK|199|2
KIE|Kieta||Aropa|PG|319|2
TKQ|Kigoma|||TZ|16|2
KRI|Kikori|||PG|342|2
KIO|Kili|Kili Island||MH|333|2
MFA|Kilindoni||Mafia|TZ|16|2
YLC|Kimmirut|||CA|105|2
KVC|King Cove|||US|131|2
KIF|Kingfisher Lake|||CA|167|2
YTE|Kinngait||Cape Dorset|CA|105|2
KPN|Kipnuk|||US|131|2
IRA|Kirakira||Ngorangora|SB|328|2
KVK|Kirovsk|Apatity|Kirovsk-Apatity|RU|286|2
KRE|Kirundo|||BI|11|2
KXO|Kisoro|||UG|25|2
UNG|Kiunga|||PG|342|2
KVL|Kivalina|||US|131|2
OBU|Kobuk|||US|52|2
OQN|Kokand|||UZ|221|2
KNK|Kokhanok|||US|52|2
KGK|Koliganek|||US|52|2
DSE|Kombolcha|Dessie||ET|2|2
KKH|Kongiganak|||US|131|2
KXF|Koro|Koro Island||FJ|324|2
PCN|Koromiko||Picton Aerodrome|NZ|318|2
KOT|Kotlik|||US|131|2
KOC|Koumac|||NC|338|2
KKA|Koyuk||Koyuk Alfred Adams|US|52|2
KYU|Koyukuk|||US|52|2
KUG|Kubin Island|||AU|250|2
KCA|Kucha|Kuqa|Kuqa Qiuci|CN|223|2
KUD|Kudat|||MY|204|2
YBB|Kugaaruk|||CA|71|2
YCO|Kugluktuk|||CA|71|2
HDK|Kulhudhuffushi|||MV|313|2
KWT|Kwethluk|||US|52|2
KWK|Kwigillingok|||US|131|2
LCR|La Chorrera||Virgilio Barco Vargas (La Chorrera)|CO|69|2
DSD|La Désirade|Grande Anse||GP|96|2
GMZ|La Gomera|Alajero||ES|242|2
LMC|La Macarena|||CO|69|2
LPD|La Pedrera|||CO|69|2
LBR|Lábrea|||BR|116|2
LBJ|Labuan Bajo||Komodo|ID|208|2
HOK|Lajamanu||Hooker Creek|AU|252|2
NUS|Lakatoro|Norsup||VU|323|2
LEL|Lake Evella Airport||Lake Evella|AU|252|2
LMA|Lake Minchumina|Minchumina||US|52|2
LMY|Lake Murray|||PG|342|2
LKB|Lakeba|Lakeba Island||FJ|324|2
LNB|Lamen Bay|||VU|323|2
LEQ|Lands End|Land's End||GB|281|2
LLK|Lankaran|||AZ|176|2
YLH|Lansdowne House|||CA|163|2
KLN|Larsen Bay|||US|52|2
LVO|Laverton|||AU|257|2
LWY|Lawas|||MY|204|2
LPY|Le Puy-en-Velay|Chaspuzac|Le Puy-Loudes Airfield|FR|288|2
LXS|Lemnos|Limnos Island|Limnos|GR|261|2
LEC|Lençóis||Coronel Horácio de Mattos|BR|62|2
LRS|Leros|Leros Island||GR|261|2
LDG|Leshukonskoye|||RU|286|2
LEV|Levuka|Bureta|Levuka Airfield|FJ|324|2
LSW|Lhokseumawe|Lhok Seumawe-Sumatra Island|Malikus Saleh|ID|194|2
LIK|Likiep|Likiep Island||MH|333|2
LOH|Loja|La Toma|Ciudad de Catamayo|EC|98|2
LNV|Londolovit|||PG|342|2
LPU|Long Ampung|Long Apung-Borneo Island|Long Apung|ID|208|2
LBP|Long Banga|||MY|204|2
LBW|Long Bawan||Yuvai Semaring|ID|208|2
LGL|Long Datih||Long Lellang|MY|204|2
ODN|Long Seridan|||MY|204|2
LOD|Longana|||VU|323|2
LNE|Lonorore|||VU|323|2
LDH|Lord Howe Island|||AU|255|2
LSA|Losuia|||PG|342|2
LXG|Luang Namtha|||LA|234|2
YSG|Lutselk'e|||CA|88|2
BYR|Læsø|||DK|269|2
RUL|Maavaarulu||Maavaarulaa|MV|313|2
UBB|Mabuiag Island|||AU|250|2
MWQ|Magway|||MM|237|2
YMN|Makkovik|||CA|93|2
LPM|Malekula|Lamap||VU|323|2
PTF|Malolo Lailai Island|||FJ|324|2
MNF|Mana Island|||FJ|324|2
MHM|Manaoba|||SB|328|2
INB|Mango Creek|Independence||BZ|66|2
MHX|Manihiki Island|||CK|343|2
JSU|Maniitsoq|||GL|133|2
MBL|Manistee||Manistee County Blacker|US|86|2
MLY|Manley Hot Springs|||US|52|2
KMO|Manokotak|||US|52|2
RUS|Marau|||SB|328|2
KVM|Markovo|||RU|172|2
MLL|Marshall||Marshall Don Hunter Sr|US|52|2
MVY|Martha's Vineyard|||US|130|2
YMH|Mary's Harbour|||CA|154|2
TVU|Matei|||FJ|324|2
MUK|Mauke Island||Mauke|CK|343|2
MOF|Maumere|Waioti|Frans Xavier Seda|ID|208|2
MCV|McArthur River Mine|||AU|252|2
MXZ|Meizhou||Meizhou Meixian Changgangji|CN|223|2
JJM|Meru|Meru-Kinna|Mulika Lodge|KE|41|2
EJT|Mili|Enejit Island|Enejit|MH|333|2
MIJ|Mili|Mili Island||MH|333|2
MGT|Milingimbi|Milingimbi Island||AU|252|2
MLO|Milos|Milos Island||GR|261|2
MQC|Miquelon-Langlade|Miquelon||PM|124|2
MIS|Misima|Misima Island||PG|342|2
MOI|Mitiaro Island|||CK|343|2
MTF|Mizan Teferi|||ET|2|2
MFJ|Moala|||FJ|324|2
MOJ|Moengo||Moengo Airstrip|SR|135|2
MTP|Montauk|||US|130|2
ONG|Mornington Island Airport||Mornington Island|AU|250|2
MXH|Moro|||PG|342|2
MNU|Moulmein|Mawlamyine||MM|237|2
MOU|Mountain Village|||US|131|2
MPC|Muko Muko|||ID|194|2
MYI|Murray Island|||AU|250|2
MSA|Muskrat Dam|||CA|167|2
MUZ|Musoma|||TZ|16|2
MFG|Muzaffarabad|||PK|199|2
YDP|Nain|||CA|93|2
OSY|Namsos|||NO|287|2
MJE|Namu|Majkin||MH|333|2
NAO|Nanchong||Nanchong Gaoping|CN|223|2
NNY|Nanyang||Nanyang Jiangying|CN|223|2
WNA|Napakiak|||US|52|2
PKA|Napaskiak|||US|52|2
NAU|Napuka|Napuka Island||PF|345|2
ZGI|Nation crie de Manto Sipi|Gods River||CA|167|2
YUT|Naujaat|Repulse Bay||CA|142|2
JNX|Naxos||Naxos Island National|GR|261|2
NLG|Nelson Lagoon|||US|52|2
YNS|Nemaska|Nemiscau||CA|163|2
KNW|New Stuyahok|||US|52|2
WWT|Newtok|Mertarvik||US|131|2
NME|Nightmute|||US|131|2
NIB|Nikolai|||US|52|2
IKO|Nikolski||Nikolski Air Station|US|131|2
NTT|Niuatoputapu||Kuini Lavenia|TO|347|2
WTK|Noatak|||US|131|2
ORV|Noorvik||Robert (Bob) Curtis Memorial|US|52|2
NOD|Norddeich||Norden-Norddeich|DE|263|2
NRD|Norderney|||DE|263|2
NRL|North Ronaldsay|||GB|281|2
YNO|North Spirit Lake|||CA|167|2
YNE|Norway House|||CA|167|2
NUL|Nulato|||US|52|2
NQU|Nuquí||Reyes Murillo|CO|69|2
OBN|Oban|North Connel||GB|281|2
OFU|Ofu-Olosega|Ofu||AS|339|2
YOG|Ogoki Post|||CA|163|2
YOC|Old Crow|||CA|83|2
OLJ|Olpoi||North West Santo|VU|323|2
OLP|Olympic Dam|||AU|249|2
ORZ|Orange Walk Town|Orange Walk|H.E Alfredo Martinez (Tower Hill) Airstrip|BZ|66|2
ODY|Oudomsay|||LA|234|2
OUI|Ouessant|Ushant||FR|288|2
UZR|Ourdchar|Urzhar||KZ|170|2
UKG|Oust-Kouïga|Ust-Kuyga||RU|235|2
YOH|Oxford House|||CA|167|2
PBJ|Paama|Paama Island|Tavie|VU|323|2
JFR|Paamiut|||GL|133|2
PJA|Pajala|||SE|298|2
PMK|Palm Island Shire||Palm Island|AU|250|2
PKN|Pangkalanbun||Iskandar|ID|216|2
PKG|Pangkor Island||Pulau Pangkor|MY|204|2
YXP|Pangnirtung|||CA|105|2
PPW|Papa Westray|||GB|281|2
ORG|Paramaribo||Zorg en Hoop|SR|135|2
PAS|Paros||Paros National|GR|261|2
PFQ|Parsabad||Parsabad-Moghan|IR|228|2
BSX|Pathein|||MM|237|2
PTO|Pato Branco||Juvenal Loureiro Cardoso|BR|150|2
YPC|Paulatuk||Paulatuk (Nora Aliqatchialuk Ruben)|CA|104|2
YPO|Peawanuck|||CA|163|2
PDM|Pedasí||Capt. J. Montenegro|PA|134|2
SSR|Pentecost Island||Sara|VU|323|2
KPV|Perryville|||US|52|2
PIP|Pilot Point|||US|52|2
TLY|Plastun|||RU|235|2
PHO|Point Hope|||US|131|2
YIO|Pond Inlet|||CA|105|2
EDR|Pormpuraaw|||AU|250|2
PTA|Port Alsworth|||US|52|2
YHA|Port Hope Simpson|||CA|154|2
PSY|Port Stanley|Stanley||FK|248|2
YSO|Postville|||CA|93|2
JKL|Póthia|Kalymnos Island|Kalymnos|GR|261|2
YDV|Première Nation de Bloodvein|Bloodvein River||CA|167|2
YVZ|Première Nation de Deer Lake|Deer Lake||CA|167|2
YER|Première Nation de Fort Severn|Fort Severn||CA|163|2
YPM|Première Nation de Pikangikum|Pikangikum||CA|167|2
YHP|Première Nation de Poplar Hill|Poplar Hill||CA|167|2
ZTM|Première Nation de Shamattawa|Shamattawa||CA|167|2
SYM|Pu'er||Pu'er Simao|CN|223|2
ZPC|Pucón|||CL|148|2
SCY|Puerto Baquerizo Moreno||San Cristóbal|EC|326|2
LQM|Puerto Leguízamo||Caucaya|CO|69|2
PEU|Puerto Lempira|||HN|160|2
PPE|Puerto Peñasco||Mar de Cortés|MX|102|2
BFQ|Puerto Piña||Bahia Piña|PA|134|2
IBB|Puerto Villamil||General Villamil|EC|326|2
PKP|Puka Puka|||PF|345|2
PND|Punta Gorda|||BZ|66|2
JQA|Qaarsut|Uummannaq||GL|133|2
LLB|Qiannan||Libo|CN|223|2
YVM|Qikiqtarjuaq|||CA|105|2
YQC|Quaqtaq|||CA|105|2
AAZ|Quetzaltenango|Quezaltenango||GT|97|2
KWN|Quinhagak|||US|52|2
RVV|Raivavae|||PF|345|2
RBV|Ramata|||SB|328|2
RAM|Ramingining Airport||Ramingining|AU|252|2
RRR|Raroia|||PF|345|2
YRS|Red Sucker Lake|||CA|167|2
RCM|Richmond|||AU|250|2
YRG|Rigolet|||CA|93|2
RIH|Río Hato||Scarlett Martinez|PA|134|2
RYO|Río Turbio||28 de Noviembre|AR|56|2
RNP|Rongelap|Rongelap Island||MH|333|2
RTA|Rotuma|||FJ|324|2
ZRJ|Round Lake||Round Lake (Weagamow Lake)|CA|167|2
RBQ|Rurrenabaque|||BO|110|2
RSH|Russian Mission|||US|52|2
RTG|Ruteng|Satar Tacik|Frans Sales Lega|ID|208|2
RET|Røst|||NO|287|2
ZPB|Sachigo Lake|||CA|167|2
YSY|Sachs Harbour||Sachs Harbour (David Nasogaluak Jr. Saaryuaq)|CA|104|2
SBR|Saibai|Saibai Island||AU|250|2
SFC|Saint-François|St-François||GP|96|2
LTT|Saint-Tropez||La Môle|FR|288|2
OPP|Salinópolis|||BR|65|2
YZG|Salluit|||CA|163|2
SLX|Salt Cay|||TC|94|2
SMQ|Sampit||Sampit (H.Asan)|ID|216|2
NBN|San Antonio de Palé||Annobón|GQ|35|2
OES|San Antonio Oeste||Antoine de Saint Exupéry|AR|56|2
SWL|San Vicente|||PH|209|2
SDN|Sandane||Sandane , Anda|NO|287|2
NDY|Sanday|||GB|281|2
YSK|Sanikiluaq|||CA|105|2
NNB|Santa Ana Island||Santa Ana|SB|328|2
SCZ|Santa Cruz||Santa Cruz/Graciosa Bay/Luova|SB|328|2
IRZ|Santa Isabel do Rio Negro||Tapuruquara|BR|116|2
SRA|Santa Rosa||Luis Alberto Lehr|BR|150|2
TLU|Santiago de Tolú||Golfo de Morrosquillo|CO|69|2
SFL|São Filipe|||CV|243|2
RVE|Saravena||Los Colonizadores|CO|69|2
TDS|Sasereme|||PG|342|2
SXK|Saumlaki|Saumlaki-Yamdena Island|Mathilda Batlayeri|ID|195|2
SVU|Savusavu|||FJ|324|2
SCM|Scammon Bay|||US|131|2
WLK|Selawik|||US|52|2
SOV|Seldovia|||US|52|2
SZE|Semera|||ET|2|2
SNX|Semnan||Semnan Municipal|IR|228|2
SEU|Seronera|||TZ|16|2
RBZ|Shahrisabz||Shahrisabz Southwest|UZ|221|2
SWX|Shakawe|||BW|21|2
EKS|Shakhtyorsk|||RU|220|2
SKK|Shaktoolik|||US|52|2
LWK|Shetland|Lerwick|Lerwick / Tingwall|GB|281|2
HIL|Shilavo|||ET|2|2
SHY|Shinyanga|||TZ|16|2
SHC|Shire Inda Selassie|||ET|2|2
SHH|Shishmaref|||US|131|2
VSV|Shravasti|||IN|202|2
SHG|Shungnak|||US|52|2
IAO|Siargao|Del Carmen||PH|209|2
DTB|Siborongborong|Siborong-Borong|Silangit|ID|194|2
SIH|Silgadi Doti|||NP|200|2
SIF|Simara|||NP|200|2
IMK|Simikot|||NP|200|2
OPS|Sinop||Presidente João Batista Figueiredo|BR|81|2
SGY|Skagway|||US|107|2
SKU|Skyros|Skiros Island|Skiros|GR|261|2
SLQ|Sleetmute|||US|52|2
DWB|Soalala|||MG|308|2
SOG|Sogndal||Sogndal , Haukåsen|NO|287|2
CSH|Solovetsky Islands||Solovki|RU|286|2
SLI|Solwesi|||ZM|34|2
SOD|Sorocaba|||BR|150|2
XSI|South Indian Lake|||CA|167|2
WSN|South Naknek||South Naknek Number 2|US|52|2
SGO|St George Airport||St George|AU|250|2
KSM|St Mary's|||US|131|2
YST|St Theresa Point|St. Theresa Point||CA|167|2
YFX|St. Lewis||St. Lewis (Fox Harbour)|CA|154|2
ISC|St. Mary's|||GB|281|2
SMK|St. Michael|St Michael||US|131|2
KBU|Stagen||Gusti Syamsir Alam|ID|208|2
MNY|Stirling Island||Mono|SB|328|2
SOY|Stronsay|||GB|281|2
VAO|Suavanao|||SB|328|2
SYU|Sue Islet||Warraber Island|AU|250|2
SWQ|Sumbawa Besar||Sultan Muhammad Kaharuddin III|ID|208|2
SUR|Summer Beaver|||CA|163|2
KRC|Sungai Penuh||Departi Parbo|ID|194|2
SUY|Suntar|||RU|236|2
EVG|Sveg|||SE|298|2
JSY|Syros|Syros Island||GR|261|2
TBO|Tabora|||TZ|16|2
TBG|Tabubil|||PG|342|2
TCG|Tacheng||Tacheng Qianquan|CN|223|2
XTL|Tadoule Lake|||CA|167|2
YYH|Taloyoak|||CA|71|2
VCL|Tam Kỳ|Tam Nghĩa|Chu Lai|VN|190|2
WTA|Tambohorano|||MG|308|2
TAL|Tanana||Ralph M Calhoun Memorial|US|52|2
TGQ|Tangará da Serra|||BR|81|2
TVS|Tangshan||Tangshan Sannühe|CN|223|2
TJQ|Tanjung Pandan||H A S Hanandjoeddin|ID|194|2
TJS|Tanjung Selor-Borneo Island||Tanjung Harapan|ID|208|2
TPI|Tapini|||PG|342|2
TCD|Tarapacá|||CO|69|2
TIZ|Tari|||PG|342|2
YTQ|Tasiujaq|||CA|163|2
TKV|Tatakoto|||PF|345|2
TLA|Teller|||US|131|2
ZTB|Tête-à-la-Baleine|||CA|67|2
THD|Thanh Hóa||Tho Xuan|VN|190|2
TCR|Thoothukudi|Vagaikulam|Tuticorin|IN|202|2
RNL|Tigoa|Rennell Island|Rennell/Tingoa|SB|328|2
TNC|Tin City||Tin City Long Range Radar Station|US|131|2
TIE|Tippi|||ET|2|2
LKA|Tiwatobi||Larantuka Gewayentana|ID|208|2
TOG|Togiak|Togiak Village||US|52|2
TKJ|Tok||Tok Junction|US|52|2
OOK|Toksook Bay|||US|131|2
TOW|Toledo||Toledo - Luiz Dalcanale Filho Municipal|BR|150|2
TLI|Toli-Toli|Toli Toli-Celebes Island|Sultan Bantilan|ID|208|2
TMG|Tomanggong|||MY|204|2
TGH|Tongoa Island||Tongoa|VU|323|2
THX|Touroukhansk|Turukhansk||RU|203|2
YZZ|Trail|||CA|165|2
YON|Trashigang|Yongphulla||BT|229|2
TJL|Três Lagoas||Plínio Alarcom|BR|72|2
MRA|Tripolitaine|Misrata||LY|48|2
TTS|Tsaratanana|||MG|308|2
TFI|Tufi|||PG|342|2
ZFN|Tulita|||CA|104|2
TMI|Tumling Tar|||NP|200|2
TWC|Tumushuke|Tumxuk|Tumxuk Tangwangcheng|CN|223|2
UJE|Ujae|Ujae Atoll||MH|333|2
HLH|Ulan Hot|Ulanhot|Ulanhot Yilelite|CN|223|2
YHI|Ulukhaktok||Ulukhaktok Holman|CA|88|2
YUD|Umiujaq|||CA|105|2
UMU|Umuarama||Orlando de Carvalho|BR|150|2
UNA|Una||Una-Comandatuba|BR|62|2
JUV|Upernavik|||GL|133|2
YBE|Uranium City|||CA|159|2
USJ|Usharal|||KZ|170|2
UMS|Ust-Maya|||RU|201|2
UII|Útila|Utila Island||HN|160|2
UTK|Utirik|Utirik Island||MH|333|2
VAL|Valença|||BR|62|2
VBV|Vanua Balavu|||FJ|324|2
SLH|Vanua Lava|Sola||VU|323|2
FUT|Vele|Futuna Island|Pointe Vele|WF|349|2
VEE|Venetie|||US|52|2
VHV|Verjneviliouïsk|Verkhnevilyuisk||RU|236|2
KDV|Vunisea|||FJ|324|2
AGI|Wageningen||Wageningen Airstrip|SR|135|2
TMC|Waikabubak|Radamata|Tambolaka|ID|208|2
WGP|Waingapu|Waingapu-Sumba Island|Umbu Mehang Kunda|ID|208|2
WLH|Walaha|||VU|323|2
WAA|Wales|||US|131|2
AGE|Wangerooge|||DE|263|2
WXN|Wanzhou||Wanzhou Wuqiao|CN|223|2
YKQ|Waskaganish|||CA|105|2
YWP|Webequie|||CA|163|2
YFJ|Wekweètì|||CA|88|2
WRY|Westray|||GB|281|2
YXN|Whale Cove|||CA|142|2
YLE|Whatì|||CA|88|2
WMO|White Mountain|||US|131|2
FLS|Whitemark||Flinders Island|AU|253|2
YWM|William's Harbour|Williams Harbour||CA|154|2
ZWL|Wollaston Lake|||CA|144|2
WTO|Wotho|Wotho Island||MH|333|2
WTE|Wotje|||MH|333|2
WNN|Wunnumin Lake|||CA|167|2
WSK|Wushan||Chongqing Wushan|CN|223|2
VJB|Xai-Xai||Xai-Xai Chongoene|MZ|36|2
XKH|Xieng Khouang|||LA|234|2
XMY|Yam Island|||AU|250|2
XYA|Yandina|||SB|328|2
YAS|Yasawa|Yasawa Island||FJ|324|2
OKR|Yorke Island|||AU|250|2
SZI|Zaïssan|Zaysan||KZ|170|2
ZFL|Zhaosu||Zhaosu Tianma|CN|223|2
THO|Þórshöfn|||IS|246|2`;
