const quizzes = {
  niekerk: {
    label: "Niekerk",
    short: "NK",
    highlights: [
      "Het kerkschip stamt van rond 1200.",
      "De oude bebouwing groeide langs de Zandumerweg.",
      "Niekerk werd in 2013 het Leukste dorp van Groningen.",
    ],
    questions: [
      { category: "NU OP DE KAART", question: "Bij welke gemeente hoort Niekerk tegenwoordig?", options: ["Westerkwartier", "Het Hogeland", "Noordenveld", "Westerwolde"], answer: "Westerkwartier", fact: "De gemeente Westerkwartier ontstond in 2019 uit Grootegast, Leek, Marum, Zuidhorn en een deel van Winsum." },
      { category: "DORPSROEM", question: "Welke trotse titel kreeg Niekerk in 2013?", options: ["Leukste dorp van Groningen", "Groenste dorp van Nederland", "Oudste dorp van Groningen", "Beste brinkdorp van het Noorden"], answer: "Leukste dorp van Groningen", fact: "Geen dorpspraat: in 2013 werd Niekerk echt verkozen tot het Leukste dorp van Groningen." },
      { category: "DORPSVORM", question: "Wat voor soort dorp is Niekerk van oorsprong?", options: ["Een wegdorp", "Een vissersdorp", "Een vestingstad", "Een havendorp"], answer: "Een wegdorp", fact: "Niekerk ontstond in de middeleeuwen als wegdorp op een zandige hoogte in een oorspronkelijk venige omgeving." },
      { category: "HELE OUDE DOOS", question: "Wanneer wordt Niekerk voor het eerst in bronnen genoemd?", options: ["Eind 14e eeuw", "Begin 17e eeuw", "Rond 1800", "Na 1900"], answer: "Eind 14e eeuw", fact: "De eerste bekende vermelding komt uit het einde van de 14e eeuw. Het dorp heeft dus al flink wat verhalen verzameld." },
      { category: "BUREN & FAMILIE", question: "Welk dorp wordt het ‘moederdorp’ van Niekerk genoemd?", options: ["Oldekerk", "Grootegast", "Sebaldeburen", "Lutjegast"], answer: "Oldekerk", fact: "In de late middeleeuwen werd Niekerk zelfs belangrijker dan het moederdorp Oldekerk." },
      { category: "STRAATWIJS", question: "Langs welke weg concentreerde de oude dorpsbebouwing zich?", options: ["Zandumerweg", "Hoofdstraat", "Provincialeweg", "Kerkweg"], answer: "Zandumerweg", fact: "De historische bebouwing van het dorp concentreerde zich langs de Zandumerweg." },
      { category: "DE DORPSKERK", question: "Uit ongeveer welk jaar stamt het schip van de dorpskerk?", options: ["Rond 1200", "Rond 1450", "Rond 1700", "Rond 1900"], answer: "Rond 1200", fact: "Het schip van de romaanse dorpskerk stamt van rond 1200. De toren volgde in de 13e eeuw." },
      { category: "STEENGOED", question: "Van welk materiaal is het oude kerkschip volledig gemaakt?", options: ["Tufsteen", "Veldkeien", "Zandsteen", "Hout"], answer: "Tufsteen", fact: "Het schip is nog helemaal van tufsteen. In de toren zijn later afwisselende lagen tuf- en baksteen gebruikt." },
      { category: "BINNENKIJKEN", question: "Uit welk jaar komt de gesneden preekstoel in de kerk?", options: ["1705", "1568", "1842", "1967"], answer: "1705", fact: "De gesneden preekstoel uit 1705 werd gemaakt door Allert Meijer en Jan de Rijk." },
      { category: "MIDDEN IN HET DORP", question: "Hoe heet het dorpshuis voor Oldekerk, Niekerk en Faan?", options: ["De Rotonde", "Het Kompas", "De Schakel", "De Gast"], answer: "De Rotonde", fact: "Dorpshuis De Rotonde speelt een centrale rol voor Oldekerk, Niekerk en Faan — onder meer rond de feestweek in augustus." },
    ],
  },
  hoogkerk: {
    label: "Hoogkerk",
    short: "HK",
    highlights: [
      "De naam verwijst naar de hogere ligging op een zandrug.",
      "De suikerfabriek opende in 1896.",
      "Hoogkerk was tot 1969 een zelfstandige gemeente.",
    ],
    questions: [
      { category: "NAAM & LANDSCHAP", question: "Waar dankt Hoogkerk zijn naam aan?", options: ["De hogere ligging", "Een hoge kerktoren", "Een hoge brug", "Een familienaam"], answer: "De hogere ligging", fact: "Hoogkerk ligt op een zandrug, een uitloper van de Hondsrug. De hogere ligging dan het land eromheen gaf het dorp zijn naam." },
      { category: "LATIJNSE LES", question: "Met welke Latijnse naam werd Hoogkerk in 1370 aangeduid?", options: ["Alta Ecclesia", "Magna Villa", "Horta Regis", "Aqua Groninga"], answer: "Alta Ecclesia", fact: "In een oorkonde uit 1370 staat de naam ‘Alta Ecclesia’: letterlijk de hoge kerk." },
      { category: "DE OUDE KERN", question: "Rond wanneer werd op de huidige plek de eerste kerk gesticht?", options: ["Rond 1200", "Rond 1500", "Rond 1750", "Rond 1900"], answer: "Rond 1200", fact: "Rond 1200 werd op de huidige plek van de Hervormde kerk een kerk gesticht. De oudste kern ligt rond de Kerkstraat." },
      { category: "AAN HET WATER", question: "Aan welk kanaal ligt het oude Hoogkerk?", options: ["Hoendiep", "Winschoterdiep", "Damsterdiep", "Boterdiep"], answer: "Hoendiep", fact: "De oude dorpskern ligt waar de Zuiderweg en het Hoendiep elkaar kruisen. Het Hoendiep was ooit een belangrijke trekvaart naar Friesland." },
      { category: "ZOETE HISTORIE", question: "In welk jaar werd de bekende beetwortelsuikerfabriek opgericht?", options: ["1896", "1811", "1932", "1969"], answer: "1896", fact: "De Noord-Nederlandsche Beetwortelsuikerfabriek werd in 1896 opgericht en bepaalde sterk de groei en het aanzicht van Hoogkerk." },
      { category: "INDUSTRIEDORP", question: "Hoe heette de strokartonfabriek die zich in 1913 in Hoogkerk vestigde?", options: ["De Halm", "De Ploeg", "De Strokorf", "De Woldzoom"], answer: "De Halm", fact: "Strokartonfabriek De Halm vestigde zich in 1913. Daarna werd de Halmbuurt met arbeiderswoningen gebouwd." },
      { category: "OP HET SPOOR", question: "In welk jaar kwam de spoorlijn Groningen–Leeuwarden langs Hoogkerk?", options: ["1866", "1795", "1914", "1957"], answer: "1866", fact: "De aanleg van de spoorlijn Leeuwarden–Groningen in 1866 was belangrijk voor de latere groei van Hoogkerk." },
      { category: "EIGEN GEMEENTE", question: "In welke periode was Hoogkerk een zelfstandige gemeente?", options: ["1811–1969", "1600–1700", "1848–1912", "1900–2019"], answer: "1811–1969", fact: "Hoogkerk was van 1811 tot 1969 een zelfstandige gemeente en omvatte ook Leegkerk en Dorkwerd." },
      { category: "BIJ DE STAD", question: "In welk jaar werd Hoogkerk onderdeel van de gemeente Groningen?", options: ["1969", "1912", "1945", "1988"], answer: "1969", fact: "In 1969 werd Hoogkerk bij Groningen gevoegd. Een deel, het huidige Kostverloren, was al in 1912 geannexeerd." },
      { category: "WEGWIJS", question: "Wat was bijzonder aan de Zuiderweg die in 1927 werd aangelegd?", options: ["Het was de eerste betonweg van Nederland", "Het was de eerste snelweg", "Er reed de eerste tram", "Hij was alleen voor fietsen"], answer: "Het was de eerste betonweg van Nederland", fact: "De Zuiderweg werd in 1927 vervangen door een betonweg — volgens het gemeentelijke erfgoedonderzoek de eerste van Nederland." },
    ],
  },
  groningen: {
    label: "Groningen",
    short: "STAD",
    highlights: [
      "De stad wordt genoemd in een giftbrief uit 1040.",
      "De Martinitoren is 97 meter hoog.",
      "De universiteit werd opgericht in 1614.",
    ],
    questions: [
      { category: "OUD PAPIER", question: "Uit welk jaar komt het vroegst bekende document dat Groningen noemt?", options: ["1040", "1215", "1492", "1614"], answer: "1040", fact: "In een giftbrief uit 1040 schonk de Duitse koning Hendrik III de stad aan de bisschop van Utrecht." },
      { category: "UNIVERSITEITSSTAD", question: "In welk jaar werd de Groningse universiteit opgericht?", options: ["1614", "1040", "1815", "1914"], answer: "1614", fact: "De universiteit werd in 1614 opgericht door de Staten van Groningen en Ommelanden en opende op 23 augustus." },
      { category: "D’OLLE GRIEZE", question: "Hoe hoog is de Martinitoren?", options: ["97 meter", "72 meter", "114 meter", "45 meter"], answer: "97 meter", fact: "De Martinitoren is 97 meter hoog en nog altijd het hoogste gebouw van de stad." },
      { category: "BIJNAAM", question: "Wat is de bekende bijnaam van de Martinitoren?", options: ["d’Olle Grieze", "de Hoge Heer", "de Stadspieker", "de Grunneger Reus"], answer: "d’Olle Grieze", fact: "Groningers noemen hun Martinitoren liefkozend d’Olle Grieze: de oude grijze." },
      { category: "KLIMWERK", question: "Hoeveel stenen treden telt de beklimming van de Martinitoren ongeveer?", options: ["Bijna 300", "Precies 100", "Meer dan 600", "Ongeveer 40"], answer: "Bijna 300", fact: "De toren heeft bijna 300 stenen traptreden. De eerste omgang buiten ligt op 39 meter hoogte." },
      { category: "BIJ HET STATION", question: "In welk jaar werd het Peerd van Ome Loeks gemaakt?", options: ["1959", "1896", "1910", "1994"], answer: "1959", fact: "Kunstenaar Jan de Baat maakte het beeld in 1959. Het staat op het stationsplein en verwijst naar een bekend Gronings volksliedje." },
      { category: "GROENE GESCHIEDENIS", question: "Wat lag vroeger op de plek van het Noorderplantsoen?", options: ["Verdedigingswallen", "Een vliegveld", "Een zeehaven", "Een klooster"], answer: "Verdedigingswallen", fact: "Het Noorderplantsoen ligt op de plek van 17e-eeuwse vestingwerken. Oude grachten en wallen werden onderdeel van het park." },
      { category: "MUSEUMEILAND", question: "Wanneer opende het huidige gebouw van het Groninger Museum?", options: ["1994", "1874", "2001", "2019"], answer: "1994", fact: "Het postmoderne museumgebouw op het eiland tussen station en binnenstad opende in 1994." },
      { category: "NIEUWE MARKT", question: "Op welke datum opende Forum Groningen voor het publiek?", options: ["29 november 2019", "1 januari 2000", "14 juli 1614", "5 mei 1994"], answer: "29 november 2019", fact: "Forum Groningen opende op 29 november 2019. Het ontwerp is van NL Architects." },
      { category: "UITZICHT", question: "Hoe hoog is het dakterras van Forum Groningen?", options: ["45 meter", "97 meter", "29 meter", "70 meter"], answer: "45 meter", fact: "Het Forum is 45 meter hoog, telt tien verdiepingen en heeft bovenop een openbaar dakterras." },
    ],
  },
  eeldepaterswolde: {
    label: "Eelde-Paterswolde",
    short: "E-P",
    highlights: [
      "Eelde en Paterswolde groeiden in de twintigste eeuw aaneen tot een tweelingdorp.",
      "Het is de grootste kern van de Drentse gemeente Tynaarlo.",
      "Groningen Airport Eelde werd officieel geopend in 1931.",
    ],
    questions: [
      { category: "NET OVER DE GRENS", question: "In welke provincie ligt Eelde-Paterswolde?", options: ["Drenthe", "Groningen", "Friesland", "Overijssel"], answer: "Drenthe", fact: "Eelde-Paterswolde ligt in de provincie Drenthe, vlak ten zuiden van de stad Groningen." },
      { category: "NU OP DE KAART", question: "Bij welke gemeente hoort Eelde-Paterswolde?", options: ["Tynaarlo", "Groningen", "Noordenveld", "Assen"], answer: "Tynaarlo", fact: "Eelde-Paterswolde is de grootste kern van de gemeente Tynaarlo." },
      { category: "SAMEN STERK", question: "Waarom wordt Eelde-Paterswolde een tweelingdorp genoemd?", options: ["Eelde en Paterswolde groeiden aan elkaar", "Er staan twee identieke kerken", "Het dorp ligt in twee landen", "Het werd door een tweeling gesticht"], answer: "Eelde en Paterswolde groeiden aan elkaar", fact: "Eelde en Paterswolde groeiden in de loop van de twintigste eeuw steeds verder aan elkaar." },
      { category: "OUDE NAAM", question: "Onder welke naam werd Eelde al in 1139 genoemd?", options: ["Elde", "Elderia", "Paterswolda", "Aelderen"], answer: "Elde", fact: "Eelde is de oudste nederzetting van het tweelingdorp en werd in 1139 vermeld als ‘Elde’." },
      { category: "DE OUDE ROUTE", question: "Welke weg behoort tot de oudste wegen door Eelde-Paterswolde?", options: ["Hoofdweg", "A7", "Hereweg", "Nienoordlaan"], answer: "Hoofdweg", fact: "De Hoofdweg en de Hooiweg behoren tot de oudste wegen. Rond de Hoofdweg ontwikkelde het dorp zich verder." },
      { category: "LANDGOEDEREN", question: "Waarom vestigde de adel zich graag rond Eelde-Paterswolde?", options: ["Door de nabijheid van Groningen", "Door de zeehaven", "Door de steenkoolmijnen", "Door de hoge bergen"], answer: "Door de nabijheid van Groningen", fact: "De korte afstand tot de stad Groningen maakte het gebied aantrekkelijk voor adellijke families die er landgoederen stichtten." },
      { category: "IN DE LUCHT", question: "Welke luchthaven ligt bij het tweelingdorp?", options: ["Groningen Airport Eelde", "Schiphol", "Lelystad Airport", "Vliegbasis Leeuwarden"], answer: "Groningen Airport Eelde", fact: "Het nabijgelegen Groningen Airport Eelde geeft het tweelingdorp bekendheid in heel Noord-Nederland." },
      { category: "VLIEGVELDHISTORIE", question: "In welk jaar werd het vliegveld bij Eelde officieel geopend?", options: ["1931", "1913", "1954", "1988"], answer: "1931", fact: "Het vliegveld werd op 23 mei 1931 officieel geopend met een vliegshow die tienduizenden bezoekers trok." },
      { category: "EERSTE VLUCHT", question: "Waarheen ging in 1931 de eerste passagiersvlucht vanaf Eelde?", options: ["Schiphol", "Londen", "Borkum", "Kopenhagen"], answer: "Schiphol", fact: "Op 15 augustus 1931 vertrok de eerste passagiersvlucht van Eelde naar Schiphol en terug." },
      { category: "DORPSROEM", question: "Wat is Eelde-Paterswolde binnen de gemeente Tynaarlo?", options: ["De grootste kern", "De provinciehoofdstad", "De oudste vesting", "De enige plaats met een station"], answer: "De grootste kern", fact: "Samen vormen Eelde en Paterswolde de grootste kern van de gemeente Tynaarlo." },
    ],
  },
  dorpen: {
    label: "Groninger dorpen",
    short: "DORPEN",
    highlights: [
      "Winsum werd in 2020 verkozen tot allermooiste dorp van Nederland.",
      "Bourtange groeide uit tot een beroemde stervormige vesting.",
      "Van Haren tot Aduard: ieder dorp heeft een heel eigen verhaal.",
    ],
    questions: [
      { category: "WINSUM", question: "Welke landelijke titel kreeg Winsum in 2020 van de ANWB?", options: ["Allermooiste dorp van Nederland", "Groenste dorp van Europa", "Oudste dorp van Nederland", "Beste vestingdorp"], answer: "Allermooiste dorp van Nederland", fact: "De ANWB verkoos Winsum in 2020 tot het allermooiste dorp van Nederland." },
      { category: "WINSUM", question: "Welk water loopt als een blauwe ader door Winsum?", options: ["Winsumerdiep", "Hoendiep", "Damsterdiep", "Reitdiep"], answer: "Winsumerdiep", fact: "Het Winsumerdiep loopt dwars door het dorp en hoort samen met de bruggen, kerken en molens bij het bekende dorpsbeeld." },
      { category: "BOURTANGE", question: "Wie gaf in 1580 opdracht voor een eerste versterking bij Bourtange?", options: ["Willem van Oranje", "Bommen Berend", "Napoleon", "Karel de Grote"], answer: "Willem van Oranje", fact: "Willem van Oranje gaf in 1580 opdracht om de belangrijke doorgang door het moeras te versterken." },
      { category: "BOURTANGE", question: "In welk jaar bereikte Vesting Bourtange haar grootste omvang?", options: ["1742", "1580", "1851", "1992"], answer: "1742", fact: "De vesting bereikte in 1742 haar grootste omvang. De huidige reconstructie laat vooral die situatie zien." },
      { category: "BOURTANGE", question: "Wanneer werd de militaire vesting Bourtange officieel opgeheven?", options: ["1851", "1672", "1742", "1945"], answer: "1851", fact: "In 1851 werd de vesting opgeheven. Bourtange werd daarna een agrarisch dorp en is later zorgvuldig gereconstrueerd." },
      { category: "HAREN", question: "Op welke zandrug ligt het dorp Haren?", options: ["Hondsrug", "Utrechtse Heuvelrug", "Veluwe", "Sallandse Heuvelrug"], answer: "Hondsrug", fact: "Haren ontstond op de hoge ligging van de Hondsrug, langs de oude verbinding richting de stad Groningen." },
      { category: "HAREN", question: "Sinds welk jaar hoort Haren bij de gemeente Groningen?", options: ["2019", "1969", "1990", "2022"], answer: "2019", fact: "Bij de gemeentelijke herindeling van 2019 werden Haren en Ten Boer onderdeel van de gemeente Groningen." },
      { category: "LEEK", question: "Waarvoor is Museum Nienoord in Leek landelijk bekend?", options: ["Rijtuigen en arrensledes", "Treinen en trams", "Schepen en vuurtorens", "Vliegtuigen en zweefvliegers"], answer: "Rijtuigen en arrensledes", fact: "Museum Nienoord beheert de nationale collectie rijtuigen en arrensledes op het historische landgoed in Leek." },
      { category: "ZUIDHORN", question: "Welke Zuidhorner straat is bekend om statige rentenierswoningen en villa’s?", options: ["De Gast", "De Brink", "De Markt", "De Schans"], answer: "De Gast", fact: "De Gast in Zuidhorn is een beschermd dorpsgezicht met statige woningen van welvarende boeren en renteniers." },
      { category: "ADUARD", question: "Wat was de huidige Abdijkerk van Aduard oorspronkelijk?", options: ["De ziekenzaal van het klooster", "Een kasteelzaal", "Een korenmolen", "Een veerhuis"], answer: "De ziekenzaal van het klooster", fact: "De romanogotische Abdijkerk was ooit de ziekenzaal van het klooster en geldt als een bijzonder oud medisch monument." },
    ],
  },
  holwierde: {
    label: "Holwierde",
    short: "HLW",
    highlights: [
      "Holwierde ontstond in de vroege middeleeuwen als wierdedorp.",
      "De plaats werd in 1247 voor het eerst genoemd.",
      "In de Stefanuskerk bleef een laatgotisch oksaal uit 1560 bewaard.",
    ],
    questions: [
      { category: "NU OP DE KAART", question: "Bij welke gemeente hoort Holwierde?", options: ["Eemsdelta", "Het Hogeland", "Westerwolde", "Oldambt"], answer: "Eemsdelta", fact: "Holwierde hoort bij de gemeente Eemsdelta, die in 2021 ontstond uit Appingedam, Delfzijl en Loppersum." },
      { category: "DORPSVORM", question: "Wat voor soort dorp is Holwierde van oorsprong?", options: ["Een wierdedorp", "Een veenkolonie", "Een vestingdorp", "Een brinkdorp"], answer: "Een wierdedorp", fact: "Holwierde ontstond op een oeverwal die door bewoners kunstmatig werd verhoogd tot een wierde." },
      { category: "HELE OUDE DOOS", question: "In welke periode ontstond Holwierde?", options: ["Vroege middeleeuwen", "Romeinse tijd", "Zeventiende eeuw", "Na 1900"], answer: "Vroege middeleeuwen", fact: "Het dorp ontstond in de vroege middeleeuwen op de verhoogde oeverwal." },
      { category: "OUD PAPIER", question: "In welk jaar werd Holwierde voor het eerst genoemd?", options: ["1247", "1560", "1806", "1945"], answer: "1247", fact: "De eerste bekende vermelding van Holwierde komt uit 1247. Oude vormen van de naam zijn Halwirth en Halfwirth." },
      { category: "AAN ELKAAR GEGROEID", question: "Welke wierdebuurt groeide in de negentiende eeuw aan Holwierde vast?", options: ["Katmis", "Krewerd", "Marsum", "Biessum"], answer: "Katmis", fact: "De oostelijk gelegen wierdebuurt Katmis groeide in de negentiende eeuw aan Holwierde vast." },
      { category: "OVER HET WATER", question: "Via welk water kreeg Holwierde een verbinding richting het Damsterdiep?", options: ["Groote Heekt", "Winsumerdiep", "Hoendiep", "Boterdiep"], answer: "Groote Heekt", fact: "In de late middeleeuwen liep via de Groote Heekt een goede waterverbinding richting het Damsterdiep." },
      { category: "BORGVERHAAL", question: "Welke borg stond tot in de zeventiende eeuw bij Holwierde?", options: ["Eisingeheem", "Nienoord", "Verhildersum", "Fraeylemaborg"], answer: "Eisingeheem", fact: "Bij Holwierde stond de borg Eisingeheem. Later kwam op die plek een boerderij." },
      { category: "DE DORPSKERK", question: "Uit welke eeuw stamt de oudste kern van de Stefanuskerk?", options: ["11e eeuw", "14e eeuw", "17e eeuw", "20e eeuw"], answer: "11e eeuw", fact: "De oorspronkelijk romaanse kerk stamt waarschijnlijk uit de late elfde eeuw." },
      { category: "BIJZONDER BINNEN", question: "Welk zeldzaam kerkonderdeel uit 1560 bleef in Holwierde intact?", options: ["Een laatgotisch oksaal", "Een marmeren koepel", "Een glazen toren", "Een gouden orgel"], answer: "Een laatgotisch oksaal", fact: "De Stefanuskerk is een van de weinige kerken waar het laatgotische oksaal uit 1560 intact bleef." },
      { category: "OORLOGSSPOREN", question: "Wanneer werd Holwierde zwaar getroffen door oorlogsgeweld?", options: ["In de laatste maand van de Tweede Wereldoorlog", "Tijdens de Tachtigjarige Oorlog", "In de Franse tijd", "Tijdens de Eerste Wereldoorlog"], answer: "In de laatste maand van de Tweede Wereldoorlog", fact: "Holwierde liep in de laatste oorlogsmaand van 1945 zware schade op. Veel bebouwing dateert daarom van na de oorlog." },
    ],
  },
  appingedam: {
    label: "Appingedam",
    short: "APP",
    highlights: [
      "Appingedam verwierf in 1327 stadsrechten.",
      "De drie hangende keukens hangen boven het Damsterdiep.",
      "De dertiende-eeuwse Nicolaïkerk is ouder dan de stadstitel.",
    ],
    questions: [
      { category: "NU OP DE KAART", question: "Bij welke gemeente hoort Appingedam sinds 2021?", options: ["Eemsdelta", "Groningen", "Oldambt", "Het Hogeland"], answer: "Eemsdelta", fact: "Appingedam, Delfzijl en Loppersum gingen op 1 januari 2021 samen verder als de gemeente Eemsdelta." },
      { category: "ECHTE STAD", question: "In welk jaar verwierf Appingedam stadsrechten?", options: ["1327", "1224", "1635", "2021"], answer: "1327", fact: "Appingedam geldt sinds 1327 als stad en is een van de twee middeleeuwse steden in de provincie Groningen." },
      { category: "OUD PAPIER", question: "In welk jaar duikt de plaatsnaam Appingedam voor het eerst op in bronnen?", options: ["1224", "1040", "1560", "1815"], answer: "1224", fact: "De plaatsnaam Appingedam komt voor het eerst voor in een bron uit 1224." },
      { category: "AAN HET WATER", question: "Aan welk diep ligt de historische binnenstad van Appingedam?", options: ["Damsterdiep", "Winsumerdiep", "Hoendiep", "Boterdiep"], answer: "Damsterdiep", fact: "Het Damsterdiep was een belangrijke vaarweg voor de handel en loopt nog altijd door het historische centrum." },
      { category: "STADSICOON", question: "Hoeveel beroemde hangende keukens heeft Appingedam?", options: ["Drie", "Eén", "Zeven", "Twaalf"], answer: "Drie", fact: "De drie hangende keukens boven het Damsterdiep zijn de bekendste bezienswaardigheid van de stad." },
      { category: "SLIM VERBOUWD", question: "Waarom werden de keukens aan de achterkant van de huizen gehangen?", options: ["Om binnen woonruimte te behouden", "Om schepen tegen te houden", "Als verdediging", "Om vis te drogen"], answer: "Om binnen woonruimte te behouden", fact: "Toen pakhuizen woningen werden, bouwden bewoners de keukens boven het water zodat binnen meer woonruimte overbleef." },
      { category: "DE GROTE KERK", question: "Hoe heet de middeleeuwse kerk in het centrum?", options: ["Nicolaïkerk", "Martinitoren", "Stefanuskerk", "Petruskerk"], answer: "Nicolaïkerk", fact: "De dertiende-eeuwse Nicolaïkerk is een belangrijk voorbeeld van de romano-gotische bouwstijl." },
      { category: "GROOTS IN DE OMMELANDEN", question: "Wat is bijzonder aan de Nicolaïkerk?", options: ["Het is de grootste kerk van de Groninger Ommelanden", "Hij staat op een eiland", "Hij heeft geen muren", "Hij werd na 2000 gebouwd"], answer: "Het is de grootste kerk van de Groninger Ommelanden", fact: "De Nicolaïkerk geldt als de grootste kerk van de Groninger Ommelanden." },
      { category: "HET RAADHUIS", question: "Welke functie had de benedenverdieping van het oude raadhuis ooit?", options: ["Waag", "Scheepswerf", "Gevangenistoren", "Molen"], answer: "Waag", fact: "Het zeventiende-eeuwse raadhuis is tegen de Nicolaïkerk gebouwd en had beneden ooit een waagfunctie." },
      { category: "HANDELSSTAD", question: "Met welke stad concurreerde Appingedam in de middeleeuwen?", options: ["Groningen", "Assen", "Leeuwarden", "Emmen"], answer: "Groningen", fact: "Dankzij de gunstige ligging en handel groeide Appingedam uit tot een concurrent van de stad Groningen." },
    ],
  },
  delfzijl: {
    label: "Delfzijl",
    short: "DZL",
    highlights: [
      "De naam Delfzijlen komt al voor in een oorkonde uit 1303.",
      "De havenplaats ontstond bij sluizen in de Delf, het huidige Damsterdiep.",
      "Delfzijl is een poort naar het Werelderfgoed Waddenzee.",
    ],
    questions: [
      { category: "NU OP DE KAART", question: "Bij welke gemeente hoort Delfzijl sinds 2021?", options: ["Eemsdelta", "Oldambt", "Het Hogeland", "Westerwolde"], answer: "Eemsdelta", fact: "Delfzijl, Appingedam en Loppersum vormen sinds 2021 samen de gemeente Eemsdelta." },
      { category: "OUD PAPIER", question: "Uit welk jaar komt de vroegste vermelding van ‘Delfzijlen’?", options: ["1303", "1591", "1813", "1870"], answer: "1303", fact: "De naam ‘Delfzijlen’ staat al in een oorkonde uit 1303." },
      { category: "NAAMVERKLARING", question: "Waar verwijst het deel ‘zijl’ in Delfzijl naar?", options: ["Een sluis", "Een zeilschip", "Een eiland", "Een vuurtoren"], answer: "Een sluis", fact: "Een zijl is een sluis. Delfzijl ontstond bij de sluizen in de Delf." },
      { category: "DE OUDE DELF", question: "Hoe heet de waterweg de Delf tegenwoordig?", options: ["Damsterdiep", "Eemskanaal", "Reitdiep", "Hoendiep"], answer: "Damsterdiep", fact: "De Delf is de historische waterweg die we nu kennen als het Damsterdiep." },
      { category: "OVERLADEN", question: "Welke schepen wisselden bij de sluizen hun lading uit?", options: ["Binnenschippers en zeevaarders", "Alleen vissersboten", "Rondvaartboten en kano’s", "Veerponten en woonboten"], answer: "Binnenschippers en zeevaarders", fact: "Bij de sluizen konden binnenschippers en zeevaarders goederen van het ene op het andere schip overladen." },
      { category: "NIEUWE VAARWEG", question: "Welk kanaal werd rond 1870 gegraven om Groningen via Delfzijl met zee te verbinden?", options: ["Eemskanaal", "Van Starkenborghkanaal", "Noord-Willemskanaal", "Winschoterdiep"], answer: "Eemskanaal", fact: "Rond 1870 werd het Eemskanaal gegraven en kwam er een nieuwe zeesluis bij Delfzijl." },
      { category: "VESTINGSTAD", question: "Hoeveel bastions kreeg de versterkte vesting na 1591?", options: ["Zes", "Twee", "Negen", "Twaalf"], answer: "Zes", fact: "Na de verovering door Staatse troepen in 1591 werd Delfzijl versterkt met zes bastions en een brede gracht." },
      { category: "WERELDERFGOED", question: "Naar welk UNESCO-werelderfgoed vormt Delfzijl een poort?", options: ["De Waddenzee", "De Beemster", "Kinderdijk", "De Veluwe"], answer: "De Waddenzee", fact: "De Waddenzee staat sinds 2009 op de Werelderfgoedlijst. Het kustproject Marconi presenteert Delfzijl als poort naar dit gebied." },
      { category: "MUZEEAQUARIUM", question: "Uit welke zeeën komen de dieren in het aquarium van Delfzijl?", options: ["Waddenzee en Noordzee", "Middellandse Zee en Rode Zee", "Caribische Zee", "Oostzee en Zwarte Zee"], answer: "Waddenzee en Noordzee", fact: "Het MuzeeAquarium toont vissen en andere zeedieren uit de Waddenzee en Noordzee." },
      { category: "ARCHEOLOGIE", question: "Welk bijzonder bouwwerk is bij Delfzijl gevonden?", options: ["Het noordelijkste hunebed van Nederland", "Een Romeins amfitheater", "Een piramide", "Een middeleeuws paleis"], answer: "Het noordelijkste hunebed van Nederland", fact: "In de buurt van Delfzijl werd het noordelijkste hunebed van Nederland gevonden. Het is te zien in het MuzeeAquarium." },
    ],
  },
  martenshoek: {
    label: "Martenshoek",
    short: "MHK",
    highlights: [
      "Martenshoek ontstond als kanaaldorp bij een sluis in het Winschoterdiep.",
      "In de negentiende eeuw passeerden jaarlijks ongeveer 40.000 schepen de sluis.",
      "Scheepsbouw en toeleveringsbedrijven bepaalden lange tijd het dorpsbeeld.",
    ],
    questions: [
      { category: "NU OP DE KAART", question: "Waar maakt Martenshoek tegenwoordig deel van uit?", options: ["Hoogezand", "Delfzijl", "Winsum", "Stadskanaal"], answer: "Hoogezand", fact: "Martenshoek begon als zelfstandig kanaaldorp en is tegenwoordig een wijk van Hoogezand in de gemeente Midden-Groningen." },
      { category: "DORPSVORM", question: "Wat voor soort plaats was Martenshoek oorspronkelijk?", options: ["Een kanaaldorp", "Een wierdedorp", "Een vestingstad", "Een vissersdorp"], answer: "Een kanaaldorp", fact: "Martenshoek groeide als kanaaldorp langs het Winschoterdiep." },
      { category: "HET BEGIN", question: "Wanneer ontstond Martenshoek?", options: ["Begin 17e eeuw", "Rond 1200", "Eind 19e eeuw", "Na 1945"], answer: "Begin 17e eeuw", fact: "Het dorp ontstond in het begin van de zeventiende eeuw bij een sluizencomplex." },
      { category: "BIJ DE SLUIS", question: "Aan welk water ontstond Martenshoek?", options: ["Winschoterdiep", "Damsterdiep", "Reitdiep", "Eemskanaal"], answer: "Winschoterdiep", fact: "De sluis in het Winschoterdiep trok scheepvaart, handel en bedrijvigheid naar Martenshoek." },
      { category: "GRAVEN MAAR", question: "Vanaf welk jaar werd het Winschoterdiep op initiatief van de Stad gegraven?", options: ["1618", "1247", "1806", "1949"], answer: "1618", fact: "Vanaf 1618 liet de stad Groningen het Winschoterdiep in oostelijke richting graven." },
      { category: "DRUK BIJ DE SLUIS", question: "Hoeveel schepen passeerden in de negentiende eeuw ongeveer per jaar de sluis?", options: ["40.000", "400", "4.000", "400.000"], answer: "40.000", fact: "In de negentiende eeuw passeerden jaarlijks ongeveer 40.000 schepen de sluis van Martenshoek." },
      { category: "SCHEEPSBOUW", question: "Waardoor verplaatsten veel werven zich rond 1880 naar Martenshoek en Foxham?", options: ["De bouw van ijzeren schepen", "De komst van vliegtuigen", "De sluiting van de haven", "De aanleg van een snelweg"], answer: "De bouw van ijzeren schepen", fact: "Toen de bouw van ijzeren schepen opkwam, schoven werven vanuit Hoogezand westwaarts naar Martenshoek en Foxham." },
      { category: "DE KERK", question: "In welk jaar werd de Sint-Martinuskerk bij Martenshoek gebouwd?", options: ["1891", "1618", "1669", "1986"], answer: "1891", fact: "De Sint-Martinuskerk werd in 1891 gebouwd tussen Martenshoek en Foxham." },
      { category: "ARCHITECTUUR", question: "Wie ontwierp de Sint-Martinuskerk?", options: ["Nicolaas Molenaar", "Pierre Cuypers", "Berlage", "Egbert Reitsma"], answer: "Nicolaas Molenaar", fact: "De kerk werd ontworpen door Nicolaas Molenaar, een leerling van Pierre Cuypers." },
      { category: "HERINNERING", question: "Welk beeld kwam na het dempen van het diep op de plek van de sluis?", options: ["Salomon en Leentje", "Peerd van Ome Loeks", "Vrouwe Justitia", "Bommen Berend"], answer: "Salomon en Leentje", fact: "Na het dempen in 1986 kwam op de vroegere sluisplek een zandstenen beeld van Salomon en Leentje, een Joods echtpaar uit Martenshoek." },
    ],
  },
  hoogezand: {
    label: "Hoogezand",
    short: "HGZ",
    highlights: [
      "Hoogezand werd in 1618 door de stad Groningen als veenkolonie gesticht.",
      "De naam verwijst naar het hooggelegen ‘Hooge Sandt’ in het veen.",
      "Scheepvaart, scheepsbouw en industrie brachten het dorp tot bloei.",
    ],
    questions: [
      { category: "NU OP DE KAART", question: "Bij welke gemeente hoort Hoogezand?", options: ["Midden-Groningen", "Eemsdelta", "Oldambt", "Veendam"], answer: "Midden-Groningen", fact: "Hoogezand ligt in de gemeente Midden-Groningen." },
      { category: "DORPSVORM", question: "Wat voor soort dorp is Hoogezand van oorsprong?", options: ["Een veenkoloniaal dorp", "Een wierdedorp", "Een vestingdorp", "Een vissersdorp"], answer: "Een veenkoloniaal dorp", fact: "Hoogezand ontstond bij de ontginning van het hoogveen en groeide langs een kanaal uit tot veenkoloniaal dorp." },
      { category: "STICHTINGSJAAR", question: "In welk jaar werd Hoogezand door de Stad gesticht?", options: ["1618", "1327", "1669", "1949"], answer: "1618", fact: "De stad Groningen stichtte Hoogezand in 1618 tijdens de grootschalige vervening." },
      { category: "NAAM & LANDSCHAP", question: "Waar verwijst de naam Hoogezand naar?", options: ["Een hooggelegen zandige plek in het veen", "Een hoge zeedijk", "Een zandstenen kerktoren", "Een hoge duin aan zee"], answer: "Een hooggelegen zandige plek in het veen", fact: "De naam komt van het hooggelegen ‘Hooge Sandt’ dat men tijdens het graven door het veen aantrof." },
      { category: "AAN HET WATER", question: "Langs welk kanaal groeide Hoogezand?", options: ["Winschoterdiep", "Damsterdiep", "Hoendiep", "Boterdiep"], answer: "Winschoterdiep", fact: "Langs het Winschoterdiep ontstond een lang lint van woningen, werkplaatsen en scheepswerven." },
      { category: "VAARROUTE", question: "In welk jaar was het gegraven kanaal tot Zuidbroek bevaarbaar?", options: ["1628", "1618", "1734", "1868"], answer: "1628", fact: "In 1628 was de kanaalverbinding vanuit de Hunze via Hoogezand tot Zuidbroek voltooid." },
      { category: "DE DAMKERK", question: "In welk jaar werd de Damkerk gebouwd?", options: ["1669", "1618", "1783", "1926"], answer: "1669", fact: "De witgepleisterde Damkerk werd in 1669 met geld van de stad Groningen gebouwd." },
      { category: "INDUSTRIEPRIMEUR", question: "Welke landelijke primeur kreeg Hoogezand in 1869?", options: ["De eerste strokartonfabriek", "De eerste luchthaven", "De eerste suikerfabriek", "De eerste universiteit"], answer: "De eerste strokartonfabriek", fact: "In 1869 opende in Hoogezand de eerste strokartonfabriek van Nederland." },
      { category: "IJZEREN SCHEPEN", question: "Waarheen verplaatsten scheepswerven zich rond 1880?", options: ["Martenshoek en Foxham", "Appingedam en Delfzijl", "Winsum en Bedum", "Haren en Glimmen"], answer: "Martenshoek en Foxham", fact: "Met de opkomst van ijzeren schepen verhuisden veel werven westwaarts naar Martenshoek en Foxham." },
      { category: "SAMEN ÉÉN", question: "In welk jaar fuseerden Hoogezand en Sappemeer definitief tot één gemeente?", options: ["1949", "1811", "1969", "2018"], answer: "1949", fact: "Hoogezand en Sappemeer waren al aaneengegroeid, maar werden in 1949 definitief één gemeente." },
    ],
  },
};

Object.assign(quizzes, window.EXTRA_QUIZZES || {});
window.GRONINGER_QUIZZES = quizzes;

// De oorspronkelijke spelmotor blijft hier bewaard voor bronhistorie.
// De uitgebreide spelmotor in features.js neemt de bediening over.
if (false) {

const ROUTE_COUNT = Object.keys(quizzes).length;

const screens = {
  start: document.querySelector('[data-screen="start"]'),
  quiz: document.querySelector('[data-screen="quiz"]'),
  result: document.querySelector('[data-screen="result"]'),
};

const startForm = document.querySelector("[data-start-form]");
const playerInput = document.querySelector("#player-name");
const nameError = document.querySelector("[data-name-error]");
const placeError = document.querySelector("[data-place-error]");
const questionNumber = document.querySelector("[data-question-number]");
const scoreText = document.querySelector("[data-score]");
const progress = document.querySelector("[data-progress]");
const category = document.querySelector("[data-category]");
const questionText = document.querySelector("[data-question]");
const answers = document.querySelector("[data-answers]");
const factPanel = document.querySelector("[data-fact-panel]");
const factIdle = document.querySelector(".fact-idle");
const feedback = document.querySelector("[data-feedback]");
const feedbackLabel = document.querySelector("[data-feedback-label]");
const feedbackTitle = document.querySelector("[data-feedback-title]");
const feedbackCopy = document.querySelector("[data-feedback-copy]");
const nextButton = document.querySelector("[data-next]");
const factsDialog = document.querySelector("[data-facts-dialog]");
const diplomaDialog = document.querySelector("[data-diploma-dialog]");
const installDialog = document.querySelector("[data-install-dialog]");
const termsDialog = document.querySelector("[data-terms-dialog]");
const installButton = document.querySelector("[data-install-app]");
const appToast = document.querySelector("[data-app-toast]");
const PUBLIC_CONTACT_EMAIL = "john91aa@gmail.com";

let current = 0;
let score = 0;
let player = "";
let selectedPlace = "niekerk";
let activeQuiz = quizzes.niekerk;
let locked = false;
let deferredInstallPrompt = null;
let toastTimer = null;

function showToast(message) {
  appToast.textContent = message;
  appToast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => appToast.classList.remove("is-visible"), 3200);
}

function showScreen(name) {
  Object.entries(screens).forEach(([key, screen]) => screen.classList.toggle("is-active", key === name));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function shuffled(items) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapWith = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapWith]] = [copy[swapWith], copy[index]];
  }
  return copy;
}

function renderQuestion() {
  locked = false;
  const item = activeQuiz.questions[current];
  questionNumber.textContent = String(current + 1);
  scoreText.textContent = String(score);
  progress.style.width = `${((current + 1) / activeQuiz.questions.length) * 100}%`;
  category.textContent = item.category;
  questionText.textContent = item.question;
  document.querySelector("[data-route-name]").textContent = activeQuiz.label.toLocaleUpperCase("nl-NL");
  document.querySelector("[data-top-place]").textContent = activeQuiz.short;
  answers.replaceChildren();
  factPanel.classList.remove("is-correct", "is-wrong");
  factIdle.hidden = false;
  feedback.hidden = true;

  shuffled(item.options).forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-button";
    button.dataset.answer = option;
    const letter = document.createElement("span");
    letter.className = "answer-letter";
    letter.textContent = String.fromCharCode(65 + index);
    const label = document.createElement("span");
    label.textContent = option;
    button.append(letter, label);
    button.addEventListener("click", () => answerQuestion(button, option));
    answers.append(button);
  });
}

function answerQuestion(selectedButton, selectedAnswer) {
  if (locked) return;
  locked = true;
  const item = activeQuiz.questions[current];
  const correct = selectedAnswer === item.answer;
  if (correct) score += 1;
  scoreText.textContent = String(score);

  answers.querySelectorAll("button").forEach((button) => {
    button.disabled = true;
    if (button.dataset.answer === item.answer) button.classList.add("is-correct");
  });
  if (!correct) selectedButton.classList.add("is-wrong");

  factIdle.hidden = true;
  feedback.hidden = false;
  factPanel.classList.add(correct ? "is-correct" : "is-wrong");
  feedbackLabel.textContent = correct ? "GOED!" : "NET NAAST!";
  feedbackTitle.textContent = correct ? "Dat zit wel snor." : `Het was: ${item.answer}.`;
  feedbackCopy.textContent = item.fact;
  nextButton.textContent = current === activeQuiz.questions.length - 1 ? "Bekijk mijn uitslag" : "Volgende vraag";
  nextButton.focus();
}

function getRank(result) {
  if (result === 10) return [`${activeQuiz.label}-legende`, "Een foutloze ronde. Jij mag jezelf met recht een wandelende lokale encyclopedie noemen."];
  if (result >= 8) return [`${activeQuiz.label}-expert`, "Een uitstekende score. Jouw diploma is meer dan verdiend."];
  if (result >= 7) return [`${activeQuiz.label}-kenner`, "Geslaagd! Je kent de plaats goed genoeg voor een persoonlijk kennisdiploma."];
  if (result >= 4) return ["nieuwsgierige Groninger", "Je bent goed op weg. Nog een ronde en dat diploma komt binnen bereik."];
  return ["lokale verkenner", "Nog geen diploma, maar wel tien lokale verhalen rijker. Probeer het gerust opnieuw."];
}

function certificateId(name) {
  const compact = name.toLocaleUpperCase("nl-NL").replace(/[^A-Z0-9]/g, "").slice(0, 4).padEnd(4, "X");
  const date = new Date().toISOString().slice(0, 10).replaceAll("-", "");
  return `${activeQuiz.short}-${date}-${score}${compact}`;
}

function fillDiploma() {
  document.querySelector("[data-diploma-name]").textContent = player;
  document.querySelector("[data-diploma-route]").textContent = activeQuiz.label;
  document.querySelector("[data-diploma-score]").textContent = String(score);
  document.querySelector("[data-diploma-date]").textContent = new Intl.DateTimeFormat("nl-NL", { day: "numeric", month: "long", year: "numeric" }).format(new Date());
  document.querySelector("[data-diploma-id]").textContent = certificateId(player);
}

function renderResult() {
  const [rank, message] = getRank(score);
  const passed = score >= 7;
  document.querySelector("[data-final-score]").textContent = String(score);
  document.querySelector("[data-result-name]").textContent = player;
  document.querySelector("[data-result-route]").textContent = activeQuiz.label.toLocaleUpperCase("nl-NL");
  document.querySelector("[data-rank]").textContent = rank;
  document.querySelector("[data-result-message]").textContent = message;
  document.querySelector("[data-score-medal]").style.setProperty("--score-angle", `${score * 36}deg`);
  document.querySelector("[data-open-diploma]").hidden = !passed;
  document.querySelector("[data-diploma-callout]").hidden = !passed;

  const factList = document.querySelector("[data-result-facts]");
  factList.replaceChildren(...activeQuiz.highlights.map((fact) => {
    const item = document.createElement("li");
    item.textContent = fact;
    return item;
  }));

  let highScore = score;
  let isRecord = false;
  try {
    const key = `groninger-kwis-high-score-${selectedPlace}`;
    const previous = Number(localStorage.getItem(key) || 0);
    highScore = Math.max(previous, score);
    isRecord = score > previous;
    localStorage.setItem(key, String(highScore));
  } catch {
    highScore = score;
  }
  document.querySelector("[data-high-score]").textContent = isRecord
    ? `Nieuwe topscore voor ${activeQuiz.label} — lokaal opgeslagen.`
    : `Jouw topscore voor ${activeQuiz.label}: ${highScore} van 10.`;
  if (passed) fillDiploma();
  showScreen("result");
}

function startQuiz() {
  current = 0;
  score = 0;
  activeQuiz = quizzes[selectedPlace];
  document.body.dataset.route = selectedPlace;
  showScreen("quiz");
  renderQuestion();
}

function validateStart() {
  player = playerInput.value.trim().replace(/\s+/g, " ").slice(0, 40);
  const placeChoice = startForm.querySelector('input[name="place"]:checked');
  nameError.textContent = "";
  placeError.textContent = "";
  playerInput.removeAttribute("aria-invalid");

  if (!player) {
    nameError.textContent = "Vul eerst je naam in.";
    playerInput.setAttribute("aria-invalid", "true");
    playerInput.focus();
    return false;
  }
  if (!placeChoice) {
    placeError.textContent = "Kies eerst een plaats of dorpenroute.";
    startForm.querySelector('input[name="place"]').focus();
    return false;
  }
  selectedPlace = placeChoice.value;
  return true;
}

startForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (validateStart()) startQuiz();
});

playerInput.addEventListener("input", () => {
  if (playerInput.value.trim()) {
    nameError.textContent = "";
    playerInput.removeAttribute("aria-invalid");
  }
});

startForm.querySelectorAll('input[name="place"]').forEach((radio) => {
  radio.addEventListener("change", () => { placeError.textContent = ""; });
});

nextButton.addEventListener("click", () => {
  current += 1;
  if (current >= activeQuiz.questions.length) renderResult();
  else renderQuestion();
});

document.querySelector("[data-restart]").addEventListener("click", startQuiz);
document.querySelector("[data-choose-route]").addEventListener("click", () => {
  document.querySelector("[data-top-place]").textContent = `${ROUTE_COUNT} ROUTES`;
  showScreen("start");
});
document.querySelector("[data-home]").addEventListener("click", (event) => {
  event.preventDefault();
  document.querySelector("[data-top-place]").textContent = `${ROUTE_COUNT} ROUTES`;
  showScreen("start");
});

document.querySelector("[data-open-facts]").addEventListener("click", () => factsDialog.showModal());
document.querySelector("[data-close-facts]").addEventListener("click", () => factsDialog.close());
document.querySelector("[data-open-diploma]").addEventListener("click", () => diplomaDialog.showModal());
document.querySelector("[data-close-diploma]").addEventListener("click", () => diplomaDialog.close());
document.querySelector("[data-print-diploma]").addEventListener("click", () => window.print());
document.querySelector("[data-close-install]").addEventListener("click", () => installDialog.close());
document.querySelector("[data-open-terms]").addEventListener("click", () => termsDialog.showModal());
document.querySelector("[data-close-terms]").addEventListener("click", () => termsDialog.close());

[factsDialog, diplomaDialog, installDialog, termsDialog].forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    const rect = dialog.getBoundingClientRect();
    const inside = event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
    if (!inside) dialog.close();
  });
});

document.querySelector("[data-share]").addEventListener("click", async () => {
  const status = document.querySelector("[data-share-status]");
  const diplomaText = score >= 7 ? " en verdiende een diploma" : "";
  const text = `${player} scoorde ${score}/10 in de ${activeQuiz.label} Kennis Kwis${diplomaText}. Welke route kies jij?`;
  try {
    if (navigator.share) {
      await navigator.share({ title: "De Groninger Kennis Kwis", text, url: window.location.href });
      status.textContent = "Je uitslag is gedeeld!";
    } else {
      await navigator.clipboard.writeText(`${text} ${window.location.href}`);
      status.textContent = "Je score en de link staan op je klembord.";
    }
  } catch (error) {
    if (error?.name !== "AbortError") status.textContent = "Delen lukte niet. Kopieer de link uit de adresbalk.";
  }
});

if (PUBLIC_CONTACT_EMAIL) {
  const contactLink = document.querySelector("[data-contact-email]");
  contactLink.href = `mailto:${PUBLIC_CONTACT_EMAIL}`;
  contactLink.textContent = PUBLIC_CONTACT_EMAIL;
  contactLink.hidden = false;
  document.querySelector("[data-terms-contact]").innerHTML = `Neem contact op via <a href="mailto:${PUBLIC_CONTACT_EMAIL}">${PUBLIC_CONTACT_EMAIL}</a>.`;
}

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  installButton.classList.add("is-ready");
});

installButton.addEventListener("click", async () => {
  if (!deferredInstallPrompt) {
    installDialog.showModal();
    return;
  }

  deferredInstallPrompt.prompt();
  const choice = await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  installButton.classList.remove("is-ready");
  if (choice.outcome === "accepted") showToast("De app wordt op je apparaat geïnstalleerd.");
});

window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  installButton.hidden = true;
  showToast("De Groninger Kennis Kwis staat op je beginscherm.");
});

if (window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true) {
  installButton.hidden = true;
}

document.querySelector("[data-share-app]").addEventListener("click", async () => {
  const url = `${window.location.origin}${window.location.pathname}`;
  const text = `Speel de Groninger Kennis Kwis: kies uit ${ROUTE_COUNT} lokale routes en verdien een diploma.`;
  try {
    if (navigator.share) {
      await navigator.share({ title: "De Groninger Kennis Kwis", text, url });
    } else {
      await navigator.clipboard.writeText(url);
      showToast("De openbare link staat op je klembord.");
    }
  } catch (error) {
    if (error?.name !== "AbortError") showToast("Delen lukte niet. Kopieer de link uit de adresbalk.");
  }
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {
      showToast("Offline installatie is op dit apparaat niet beschikbaar.");
    });
  });
}
}
