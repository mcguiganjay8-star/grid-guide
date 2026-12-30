// Hand-written guides: teams, drivers, tracks and eras. Edit freely.
// Results and totals are NOT stored here; they come from the generated data files.
window.GG = window.GG || {};
GG.guidesChecked = 'December 2026';

// colour = accent on dark backgrounds; body/trim = colours of the car drawing
GG.teamGuides = {
  mercedes: {
    short: 'Mercedes', full: 'Mercedes-AMG Petronas Formula One Team', colour: '#00d7b6', body: '#c3cbd0', trim: '#00d7b6',
    base: 'Brackley, England', boss: 'Toto Wolff', bossRole: 'Team Principal & CEO', chassis: 'F1 W17', engine: 'Mercedes', since: '1954; current team since 2010',
    intro: 'The Silver Arrows are the most successful team of the hybrid era, winning eight constructors\' titles in a row from 2014 to 2021. They returned to the top when the rules changed again in 2026.',
    history: 'Mercedes first raced in 1954 and 1955, when Juan Manuel Fangio won both championships in its cars. It then left the sport for more than half a century. The modern team began life as Tyrrell, became BAR, then Honda, and won the 2009 title as Brawn GP before Mercedes bought it. Lewis Hamilton won six of his seven titles here, and Nico Rosberg won his in 2016.'
  },
  ferrari: {
    short: 'Ferrari', full: 'Scuderia Ferrari HP', colour: '#f0142f', body: '#d8101f', trim: '#ffffff',
    base: 'Maranello, Italy', boss: 'Benedetto Vigna', bossRole: 'Interim, after Frédéric Vasseur resigned in December 2026', chassis: 'SF-26', engine: 'Ferrari', since: '1950',
    intro: 'Ferrari is the only team to have taken part in every world championship season. It is also the most decorated, with more titles and race wins than any other team, and has a following like no one else: the tifosi.',
    history: 'Alberto Ascari gave Ferrari its first drivers\' titles in 1952 and 1953. Niki Lauda led a revival in the 1970s, and Michael Schumacher won five in a row from 2000 to 2004. Kimi Räikkönen is the team\'s most recent champion, in 2007, and its last constructors\' title came a year later. Lewis Hamilton joined Charles Leclerc in 2025.'
  },
  red_bull: {
    short: 'Red Bull', full: 'Oracle Red Bull Racing', colour: '#4a7de8', body: '#17264f', trim: '#e8192c',
    base: 'Milton Keynes, England', boss: 'Laurent Mekies', bossRole: 'Team Principal & CEO', chassis: 'RB22', engine: 'Red Bull Ford', since: '2005',
    intro: 'The energy drinks company that took on the car makers and won. Red Bull has had two long spells at the top: with Sebastian Vettel from 2010 to 2013, and with Max Verstappen from 2021.',
    history: 'Red Bull bought the Jaguar team, which had started out as Stewart Grand Prix, and first raced under its own name in 2005. Designer Adrian Newey shaped its greatest cars before leaving for Aston Martin. In 2023 it won all but one race of the season. For 2026 it began building its own power units, working with Ford.'
  },
  mclaren: {
    short: 'McLaren', full: 'McLaren Mastercard F1 Team', colour: '#ff8000', body: '#ff8000', trim: '#20242a',
    base: 'Woking, England', boss: 'Andrea Stella', bossRole: 'Team Principal', chassis: 'MCL40', engine: 'Mercedes', since: '1966',
    intro: 'Founded by New Zealand racer Bruce McLaren, this is one of the sport\'s great names. After a long dip it climbed back to win the constructors\' title in 2024 and 2025, with Lando Norris drivers\' champion in 2025.',
    history: 'Emerson Fittipaldi and James Hunt won titles for McLaren in the 1970s. The peak came in 1988, when Ayrton Senna and Alain Prost won 15 of the 16 races between them. Mika Häkkinen won in 1998 and 1999, and Lewis Hamilton in 2008. Its papaya orange goes back to the cars Bruce McLaren\'s team raced in the late 1960s.'
  },
  rb: {
    short: 'Racing Bulls', full: 'Visa Cash App Racing Bulls Formula One Team', colour: '#7ea2ff', body: '#eef1f6', trim: '#2b52d6',
    base: 'Faenza, Italy, and Milton Keynes, England', boss: 'Alan Permane', bossRole: 'Team Principal', chassis: 'VCARB 03', engine: 'Red Bull Ford', since: '2024 under this name',
    intro: 'Red Bull\'s second team, and the place where many of its young drivers get their start. Sebastian Vettel, Daniel Ricciardo and Max Verstappen all came through here.',
    history: 'The team was Minardi, a small and much-loved Italian outfit, until Red Bull bought it in 2005 and renamed it Toro Rosso. Vettel won in the rain at Monza in 2008, and Pierre Gasly won at the same track in 2020 after the team had become AlphaTauri. It has raced as RB and then Racing Bulls since 2024.'
  },
  alpine: {
    short: 'Alpine', full: 'BWT Alpine Formula One Team', colour: '#ff87bc', body: '#0f5fc4', trim: '#ff87bc',
    base: 'Enstone, England', boss: 'Steve Nielsen', bossRole: 'Managing Director, with Flavio Briatore as Executive Advisor', chassis: 'A526', engine: 'Mercedes', since: '2021 under this name',
    intro: 'Renault\'s sports car brand gives its name to a team with a championship past. In 2026 it became a Mercedes customer after Renault stopped making its own Formula 1 engines.',
    history: 'The Enstone team started as Toleman, where Ayrton Senna made his debut in 1984. As Benetton it won titles with Michael Schumacher in 1994 and 1995, and as Renault with Fernando Alonso in 2005 and 2006. It raced as Lotus from 2012 to 2015. Esteban Ocon won its first race as Alpine in Hungary in 2021.'
  },
  haas: {
    short: 'Haas', full: 'TGR Haas F1 Team', colour: '#d5dadd', body: '#f0f2f3', trim: '#d8202f',
    base: 'Kannapolis, USA, and Banbury, England', boss: 'Ayao Komatsu', bossRole: 'Team Principal', chassis: 'VF-26', engine: 'Ferrari', since: '2016',
    intro: 'Founded by American machine tool maker Gene Haas, this is one of the smallest teams on the grid. It keeps costs down by buying as many parts as the rules allow from Ferrari.',
    history: 'Haas scored points on its debut in Australia in 2016, when Romain Grosjean finished sixth. Its best season was fifth place in 2018. Kevin Magnussen took a surprise pole position in Brazil in 2022. Toyota\'s racing arm, Toyota Gazoo Racing, is a partner and became title sponsor for 2026.'
  },
  audi: {
    short: 'Audi', full: 'Audi Revolut F1 Team', colour: '#ff5f4a', body: '#9aa0a4', trim: '#f5321e',
    base: 'Hinwil, Switzerland, and Neuburg, Germany', boss: 'Mattia Binotto', bossRole: 'CEO and Team Principal', chassis: 'R26', engine: 'Audi', since: '2026',
    intro: 'Audi arrived in Formula 1 in 2026, taking over the Sauber team. It builds its cars in Switzerland and its own power units in Germany.',
    history: 'Peter Sauber\'s team entered in 1993 and gave debuts to Kimi Räikkönen and Felipe Massa. As BMW Sauber it won once, with Robert Kubica in Canada in 2008. It also raced as Alfa Romeo from 2019 to 2023. Nico Hülkenberg\'s third place at Silverstone in 2025, his first podium in 239 starts, was a memorable farewell to the Sauber name.'
  },
  williams: {
    short: 'Williams', full: 'Atlassian Williams F1 Team', colour: '#3f8cff', body: '#0b3fae', trim: '#9fd0ff',
    base: 'Grove, England', boss: 'James Vowles', bossRole: 'Team Principal', chassis: 'FW48', engine: 'Mercedes', since: '1977',
    intro: 'A family team that beat the giants. Williams won nine constructors\' titles between 1980 and 1997, a total that only Ferrari and McLaren have since passed.',
    history: 'Sir Frank Williams and engineer Patrick Head founded the team in 1977, and Clay Regazzoni gave it its first win in 1979. Alan Jones, Keke Rosberg, Nelson Piquet, Nigel Mansell, Alain Prost, Damon Hill and Jacques Villeneuve were all champions in its cars. The Williams family sold the team in 2020.'
  },
  aston_martin: {
    short: 'Aston Martin', full: 'Aston Martin Aramco F1 Team', colour: '#2bb583', body: '#00594f', trim: '#cedc00',
    base: 'Silverstone, England', boss: 'Jonathan Wheatley', bossRole: 'Team Principal from 1 January 2027', chassis: 'AMR26', engine: 'Honda', since: '2021; also raced 1959-60',
    intro: 'Owner Lawrence Stroll has invested heavily to turn this into a front-running team, with a new factory and wind tunnel, star designer Adrian Newey and works Honda power. The first year of the Honda partnership was a hard one.',
    history: 'This team started as Jordan in 1991, the year it gave Michael Schumacher his debut. It became Midland, Spyker, Force India and then Racing Point, winning in Bahrain in 2020 with Sergio Pérez. Renamed Aston Martin in 2021, it began 2023 with a run of podiums for Fernando Alonso.'
  },
  cadillac: {
    short: 'Cadillac', full: 'Cadillac Formula 1 Team', colour: '#c9ab62', body: '#1c1e21', trim: '#f2f2f2',
    base: 'Fishers, USA, and Silverstone, England', boss: 'Marcin Budkowski', bossRole: 'Team Principal', chassis: 'MAC-26', engine: 'Ferrari', since: '2026',
    intro: 'The first new team since Haas in 2016, and the grid\'s eleventh. Cadillac is backed by General Motors and uses Ferrari engines while GM develops its own.',
    history: 'The project began as a bid by the Andretti team that Formula 1 turned down in early 2024. It was accepted later that year with General Motors taking a leading role. Cadillac chose experience for its first season, signing race winners Sergio Pérez and Valtteri Bottas.'
  }
};

// Helmet pattern for each driver: sweep, hoops, chevrons, checks, bolt, rays, halo or wave.
// Team-mates and drivers from one country should differ. Leave a driver out and one is picked for them.
GG.helmets = {
  antonelli: 'sweep', russell: 'bolt', max_verstappen: 'rays', hadjar: 'wave', norris: 'checks', piastri: 'chevrons',
  hamilton: 'halo', leclerc: 'sweep', lawson: 'chevrons', arvid_lindblad: 'wave', gasly: 'hoops', colapinto: 'halo',
  ocon: 'chevrons', bearman: 'rays', ryo_hirakawa: 'halo', rafael_camara: 'checks', bortoleto: 'sweep', hulkenberg: 'hoops',
  sainz: 'bolt', albon: 'hoops', alonso: 'chevrons', stroll: 'checks', bottas: 'wave', perez: 'bolt', tsunoda: 'rays'
};

GG.driverGuides = {
  antonelli: 'Mercedes signed him to its junior programme as a karting teenager and gave him Lewis Hamilton\'s seat in 2025, when he was 18. In 2026 he became the youngest world champion in history.',
  max_verstappen: 'The son of former F1 driver Jos Verstappen. He became the youngest driver to start a race in 2015, at 17, and the youngest winner a year later, on his Red Bull debut in Spain. He won four straight titles from 2021 to 2024.',
  russell: 'He won GP3 and Formula 2 in consecutive years, then learned his trade at Williams before joining Mercedes in 2022. His first win came in Brazil that season.',
  norris: 'McLaren\'s homegrown champion joined its junior programme in 2017 and has only ever raced for the team. He won his first Grand Prix in Miami in 2024 and the world title in 2025.',
  hamilton: 'One of the greatest of all time: seven world titles, level with Michael Schumacher, and more wins than anyone. He won his first title with McLaren in 2008 and six more with Mercedes, then moved to Ferrari in 2025.',
  leclerc: 'Raised in Monaco and brought through Ferrari\'s academy, he joined the team in 2019 and won at Monza in his first season there. He finally won his home race in 2024.',
  piastri: 'He won Formula 3 and Formula 2 as a rookie in back-to-back seasons. The calm Australian joined McLaren in 2023 and led much of the 2025 championship.',
  hadjar: 'Born in Paris, he impressed in his rookie season with Racing Bulls, including a podium at Zandvoort in 2025. Red Bull promoted him to partner Max Verstappen for 2026.',
  lawson: 'The New Zealander first raced as a stand-in for Daniel Ricciardo in 2023. He began 2025 at Red Bull, returned to its second team after two races, and stood in at Red Bull again for three races in 2026.',
  gasly: 'He was dropped by Red Bull midway through 2019, then answered with an emotional win for AlphaTauri at Monza in 2020. The Frenchman has raced for Alpine since 2023.',
  arvid_lindblad: 'A British teenager and Red Bull junior who moved up from Formula 2 to make his debut with Racing Bulls in 2026.',
  colapinto: 'He arrived midway through 2024 with Williams and quickly won a huge following in Argentina, which had waited more than 20 years for an F1 driver. He joined Alpine\'s race team during 2025.',
  bearman: 'At 18 he stood in for Carlos Sainz at Ferrari in Saudi Arabia in 2024, with almost no notice, and finished seventh. He has raced full time for Haas since 2025.',
  bortoleto: 'He won Formula 3 and Formula 2 in consecutive seasons, both at the first attempt. The Brazilian joined Sauber in 2025 and stayed as it became Audi.',
  hulkenberg: 'A Le Mans 24 Hours winner in 2015. He held the record for the most starts without a podium until he finished third at Silverstone in 2025, from 19th on the grid.',
  sainz: 'The son of rally champion Carlos Sainz. He won for Ferrari at four races, including Australia in 2024 two weeks after having his appendix removed, then joined Williams in 2025.',
  ocon: 'His family sold their house to pay for his early career. He won in Hungary for Alpine in 2021 and joined Haas in 2025, but left the car before the end of the 2026 season.',
  alonso: 'World champion with Renault in 2005 and 2006, and twice a Le Mans winner. His first race was in 2001, and no one has started more Grands Prix.',
  albon: 'Born in London and racing for Thailand. He lost his Red Bull seat after 2020, spent a year on the sidelines, then rebuilt his career at Williams.',
  tsunoda: 'A favourite for his speed and his honesty on the radio. He spent most of 2025 at Red Bull, became its reserve driver, and stood in for three races at Racing Bulls in 2026.',
  ryo_hirakawa: 'A World Endurance champion and Le Mans winner with Toyota. He made his Grand Prix debut for Haas in Mexico in 2026, standing in for Esteban Ocon.',
  stroll: 'He reached the podium as an 18-year-old rookie in Azerbaijan in 2017 and took pole in the rain in Turkey in 2020. His father Lawrence owns the Aston Martin team.',
  bottas: 'A ten-time winner with Mercedes, where he helped the team win five constructors\' titles alongside Lewis Hamilton. He returned to racing with Cadillac in 2026 after a year as a reserve.',
  perez: 'Mexico\'s most successful F1 driver. His first win came from last place on the opening lap in Bahrain in 2020, and he finished second in the 2023 championship with Red Bull.',
  rafael_camara: 'A Brazilian from Ferrari\'s academy and the 2025 Formula 3 champion. Already signed by Haas for 2027, he made an early debut at his home race in São Paulo in 2026.'
};

// km = lap length of the layout last used for a Grand Prix (rounded where sources differ)
GG.trackGuides = {
  adelaide: [3.78, 'Australia\'s first world championship venue closed the season for 11 years and became known for drama. Nigel Mansell\'s tyre exploded here in 1986 with the title in sight, and Michael Schumacher and Damon Hill collided in the 1994 decider.'],
  'ain-diab': [7.6, 'A fast road course along the coast near Casablanca. Its only championship race, in 1958, made Mike Hawthorn Britain\'s first world champion, but Vanwall driver Stuart Lewis-Evans died from burns suffered in the race.'],
  aintree: [4.828, 'Built inside the Grand National horse racing course and sharing its grandstands. Stirling Moss won his first Grand Prix here in 1955, just ahead of Juan Manuel Fangio.'],
  albert_park: [5.278, 'A parkland circuit around a lake close to central Melbourne, made mostly from public roads. It took over the Australian Grand Prix in 1996 and has often opened the season. Changes for 2022 made it faster.'],
  americas: [5.513, 'Austin\'s purpose-built track starts with a steep climb to a blind left-hander. Its designers borrowed ideas from great European corners, including Silverstone\'s fast sweeps.'],
  anderstorp: [4.03, 'Sweden\'s only Grand Prix track used an airfield runway as its main straight. Tyrrell\'s six-wheeled car won here in 1976, and Brabham\'s "fan car" won its only race here in 1978.'],
  avus: [8.3, 'Two long stretches of Berlin motorway joined by a hairpin at one end and a steep brick banking at the other. The 1959 German Grand Prix was run in two heats, with Tony Brooks the overall winner.'],
  bahrain: [5.412, 'Opened in 2004 as the first Grand Prix venue in the Middle East, and a night race since 2014. A shorter, almost oval outer layout was used once in 2020, when Sergio Pérez took his first win.'],
  baku: [6.003, 'A street circuit of two halves: a very narrow climb past the walls of the old city, then a flat-out run of about two kilometres along the Caspian shore. Races here are rarely predictable.'],
  boavista: [7.4, 'Porto\'s street course had tram tracks and cobbles. In 1958 Stirling Moss spoke up for rival Mike Hawthorn at a stewards\' hearing, saving him points. Moss lost the title to Hawthorn by a single point.'],
  brands_hatch: [4.21, 'A swooping track in a natural bowl in Kent, opening with the plunging Paddock Hill Bend. It shared the British Grand Prix with Silverstone until 1986. Nigel Mansell won his first Grand Prix here in 1985.'],
  bremgarten: [7.28, 'A tree-lined course near Bern with hardly a straight, dangerous when wet. Switzerland banned circuit racing after the 1955 Le Mans disaster, ending its Grand Prix.'],
  buddh: [5.125, 'India\'s only Grand Prix circuit, near Delhi, was popular with drivers for its flowing middle section. Sebastian Vettel won all three races and sealed his fourth title here in 2013.'],
  catalunya: [4.657, 'Teams know this track better than almost any other after years of testing here. Max Verstappen became the youngest race winner here in 2016. It kept a place on the calendar in 2026 when the Spanish Grand Prix moved to Madrid.'],
  charade: [8.055, 'A twisting mountain road around an extinct volcano near Clermont-Ferrand, often compared to a small Nürburgring. Loose volcanic stones at the roadside were a constant hazard.'],
  dallas: [3.9, 'One race, in fierce July heat in 1984, on a surface that broke up as the weekend went on. Keke Rosberg won, and Nigel Mansell collapsed while pushing his car to the line.'],
  detroit: [4.023, 'A slow, bumpy course around the Renaissance Center in the home of the American car industry. Ayrton Senna won three years in a row from 1986. In 1983 it saw the last win for the famous Cosworth DFV engine.'],
  dijon: [3.8, 'A short, rolling track best known for 1979, when Jean-Pierre Jabouille took the first win for a turbo car while René Arnoux and Gilles Villeneuve banged wheels in a brilliant fight for second.'],
  donington: [4.02, 'One world championship race, and an unforgettable one. In the rain in 1993, Ayrton Senna went from fifth to first on the opening lap and won by more than a minute.'],
  essarts: [6.542, 'French public roads with fast downhill bends through the woods and a cobbled hairpin. Dan Gurney gave Porsche its only win as a constructor here in 1962. It was dropped after Jo Schlesser\'s death in 1968.'],
  estoril: [4.36, 'Near the coast west of Lisbon. Ayrton Senna took his first win here in heavy rain in 1985, and a year earlier Niki Lauda had won the title here by half a point.'],
  fuji: [4.563, 'Beneath Mount Fuji, it hosted Japan\'s first Grand Prix in 1976, when James Hunt won the title in the rain after Niki Lauda withdrew. A rebuilt version returned for 2007 and 2008.'],
  galvez: [4.259, 'The Buenos Aires track staged the first championship Grand Prix in South America in 1953. Local hero Juan Manuel Fangio won four in a row here from 1954. Layouts changed often over the decades.'],
  george: [3.92, 'A seaside track in East London, South Africa. Graham Hill won the final race of 1962 here to become champion, after Jim Clark\'s leading Lotus lost its oil.'],
  hockenheimring: [4.574, 'Once a flat-out blast through the forest broken up by chicanes. Jim Clark died here in a Formula 2 race in 1968. The long forest straights were removed in 2002 and replaced by a shorter, tighter layout.'],
  hungaroring: [4.381, 'Formula 1\'s first race behind the Iron Curtain, in 1986, drew a huge crowd. The tight, twisting layout makes passing difficult. Fernando Alonso, Jenson Button and Esteban Ocon all took their first wins here.'],
  imola: [4.909, 'An old-school track in northern Italy, named after Enzo Ferrari and his son Dino. Roland Ratzenberger and Ayrton Senna died here on the same weekend in 1994, leading to sweeping safety reforms. It returned from 2020 to 2025.'],
  indianapolis: [4.192, 'The Indianapolis 500 counted towards the world championship from 1950 to 1960, though few European teams entered. Formula 1 came back from 2000 to 2007 on a road course using part of the banking. Only six cars raced in 2005 because of tyre safety fears.'],
  interlagos: [4.309, 'A short, hilly, anticlockwise lap in São Paulo with a passionate crowd and changeable weather. It has decided several titles, including Lewis Hamilton\'s in 2008, won at the last corner. It is named after Brazilian winner José Carlos Pace.'],
  istanbul: [5.338, 'Famous for Turn 8, a long, fast left-hander with several apexes. Felipe Massa won here three times in a row, and Lewis Hamilton clinched his seventh title in the wet in 2020.'],
  jacarepagua: [5.031, 'Rio de Janeiro\'s flat, hot circuit hosted Brazil\'s race for most of the 1980s. Alain Prost won here five times. The site was later cleared for the 2016 Olympic Park.'],
  jarama: [3.3, 'A tight track near Madrid. In 1981 Gilles Villeneuve held off a queue of four faster cars to win, with the top five covered by just over a second. It was his last victory.'],
  jeddah: [6.174, 'A very fast street circuit beside the Red Sea, with walls close by and more corners than any other modern track. First used in 2021. Its 2026 race was cancelled.'],
  jerez: [4.428, 'In 1986 Ayrton Senna beat Nigel Mansell here by 0.014 seconds. In 1997 Michael Schumacher turned into Jacques Villeneuve in the title decider, retired, and was thrown out of the championship.'],
  kyalami: [4.261, 'South Africa\'s fast home of Grand Prix racing, near Johannesburg, was a drivers\' favourite. The original layout ran until 1985. A largely new track was used in 1992 and 1993.'],
  las_vegas: [3.65, 'A flat course laid out in the car park of the Caesars Palace hotel. Nelson Piquet won the 1981 title here and Keke Rosberg the 1982 title, but the races never caught on.'],
  lemans: [4.4, 'The Bugatti Circuit shares its pits with the 24 Hours track but turns back into a series of tight corners. It hosted one French Grand Prix, in 1967, won by Jack Brabham in front of a small crowd.'],
  long_beach: [3.3, 'The Californian street race ran past the harbour from 1976 to 1983. In its final year John Watson won from 22nd on the grid, still the lowest starting position of any winner.'],
  losail: [5.419, 'Built for motorcycles in 2004 and first used by Formula 1 in 2021. Its quick, flowing corners are hard on tyres, and the race is run at night.'],
  madring: [5.414, 'The newest track of all, built around Madrid\'s exhibition centre. It took over the Spanish Grand Prix in 2026 and mixes city roads with new sections, including a long banked corner.'],
  magny_cours: [4.411, 'A smooth, modern track in rural central France with corners named after other circuits. Michael Schumacher won here eight times and clinched the 2002 title here with six races to spare.'],
  marina_bay: [4.927, 'The first Formula 1 night race, in 2008. Heat, humidity and close walls make it one of the hardest races of the year. That first race was later found to have been fixed by a deliberate crash.'],
  miami: [5.412, 'A temporary track around the Hard Rock Stadium in Miami Gardens, first used in 2022. Lando Norris took his first Grand Prix win here in 2024.'],
  monaco: [3.337, 'The most famous race of all. The narrow streets between the harbour and the casino leave almost no room to pass, so qualifying is crucial. Ayrton Senna won here a record six times.'],
  monsanto: [5.44, 'A course through a hilly park in Lisbon, with changing surfaces and even a tramline to cross. Stirling Moss dominated its only Grand Prix, in 1959, lapping the whole field.'],
  montjuic: [3.791, 'A beautiful and dangerous circuit through a hillside park in Barcelona. The 1975 race was stopped after Rolf Stommelen\'s car crashed into the crowd area, killing five people. Lella Lombardi became the only woman to score in a championship race.'],
  monza: [5.793, 'The Temple of Speed. Built in 1922, it has held the Italian Grand Prix in every championship season but one. Long straights and few corners make it the fastest track on the calendar, and Ferrari\'s fans fill it every year.'],
  mosport: [3.957, 'A fast, hilly track in Ontario that was Canada\'s main Grand Prix venue before Montreal. Safety worries ended its time in Formula 1 after 1977.'],
  mugello: [5.245, 'Ferrari\'s own track in the Tuscan hills, better known for motorcycles. It stepped in during the disrupted 2020 season for Ferrari\'s 1,000th Grand Prix, which was red-flagged twice.'],
  nivelles: [3.724, 'A safe but plain replacement for the old Spa. It hosted the Belgian Grand Prix in 1972 and 1974, and Emerson Fittipaldi won both. The site is now a business park.'],
  nurburgring: [5.148, 'The original 22 km circuit through the Eifel forest was nicknamed the Green Hell. Niki Lauda\'s fiery crash in 1976 ended its use by Formula 1. A much shorter modern track opened beside it in 1984.'],
  okayama: [3.703, 'A tight, remote private circuit that hosted the Pacific Grand Prix in 1994 and 1995. Michael Schumacher won both, and the second gave him his second title.'],
  pedralbes: [6.33, 'Wide Barcelona avenues made this one of the most popular street courses of its time. Juan Manuel Fangio won his first title here in 1951. It was abandoned after the 1955 Le Mans disaster.'],
  pescara: [25.8, 'The longest track ever used for a championship race: public roads through villages and hills by the Adriatic. Stirling Moss won the only Grand Prix here, in 1957.'],
  phoenix: [3.7, 'A course of right-angled turns in downtown Phoenix. In 1990 a young Jean Alesi stunned everyone by fighting Ayrton Senna for the lead in a Tyrrell. Crowds were small and the race ended after 1991.'],
  portimao: [4.653, 'A rollercoaster of crests and blind drops in the Algarve. It joined the calendar in 2020, when Lewis Hamilton took his 92nd win here to break Michael Schumacher\'s record.'],
  red_bull_ring: [4.326, 'A short lap in the Styrian hills with few corners and big climbs. It began as the very fast Österreichring, was rebuilt as the A1-Ring, and came back under Red Bull in 2014.'],
  reims: [8.302, 'A triangle of straight roads through the Champagne countryside where slipstreaming decided everything. In 1961 Giancarlo Baghetti won here on his championship debut, the only driver to do so since the first season in 1950.'],
  ricard: [5.842, 'Built by drinks magnate Paul Ricard near Marseille and known for the long Mistral Straight. Elio de Angelis died in testing here in 1986. It returned from 2018 to 2022 with striking blue and red run-off areas.'],
  riverside: [5.23, 'A desert track east of Los Angeles. Stirling Moss won its only championship race, the last round of 1960. The circuit closed in 1989 and was replaced by housing and shops.'],
  rodriguez: [4.304, 'Named after racing brothers Ricardo and Pedro Rodríguez. At more than 2,200 metres above sea level, the thin air robs cars of downforce and cooling. The lap passes through a packed former baseball stadium.'],
  sebring: [8.4, 'A bumpy airfield course in Florida, famous for its 12-hour sports car race. In its only Grand Prix, in 1959, 22-year-old Bruce McLaren won and Jack Brabham pushed his car over the line to take the title.'],
  sepang: [5.543, 'Two huge straights, sweeping corners and sudden tropical storms made it a favourite from 1999 to 2017. It returned unexpectedly in 2026, hosting the relocated Bahrain Grand Prix.'],
  shanghai: [5.451, 'The layout is based on the Chinese character "shang", the first in the city\'s name. It opens with a corner that keeps tightening like a snail\'s shell. The race returned in 2024 after a four-year gap.'],
  silverstone: [5.891, 'A former wartime airfield that held the first world championship race, on 13 May 1950. Fast corners such as Copse, Maggotts and Becketts still make it one of the great tests of a car.'],
  sochi: [5.848, 'Built around the park used for the 2014 Winter Olympics. Mercedes won every race held here. Russia\'s Grand Prix was cancelled in 2022 after the invasion of Ukraine.'],
  spa: [7.004, 'The longest lap on today\'s calendar, through the Ardennes forest, with the climb through Eau Rouge and Raidillon its signature. The original 14 km road course was even faster and very dangerous. Rain can fall on one part of the track only.'],
  suzuka: [5.807, 'Honda\'s test track is the only figure-of-eight layout in Formula 1. Its opening curves are a driver favourite. Ayrton Senna and Alain Prost collided here in both 1989 and 1990 with the title at stake.'],
  tremblant: [4.3, 'A narrow, hilly track in the Quebec mountains, near a ski resort. It hosted the Canadian Grand Prix twice, in 1968 and 1970, before safety standards moved on.'],
  valencia: [5.419, 'A street circuit around the America\'s Cup harbour, including a swing bridge. Most races were quiet, but the last, in 2012, was a thriller won by Fernando Alonso from 11th on the grid.'],
  vegas: [6.201, 'A night race with a long flat-out run down the Las Vegas Strip, first held in 2023. Cold desert nights and long straights make it hard to keep tyres warm. Max Verstappen clinched his fourth title here in 2024.'],
  villeneuve: [4.361, 'On a man-made island in Montreal, it is named after Gilles Villeneuve, who won the first race here in 1978. The wall at the final chicane became the Wall of Champions after three of them hit it in 1999.'],
  watkins_glen: [5.4, 'The home of the United States Grand Prix for 20 years, in upstate New York. Its autumn races had a festival feel. François Cevert died here in 1973, and Helmut Koinigg a year later.'],
  yas_marina: [5.281, 'A twilight race on a man-made island in Abu Dhabi, usually the last of the season. In 2021 Max Verstappen passed Lewis Hamilton on the final lap to win the title in the most debated finish of modern times.'],
  yeongam: [5.615, 'Built for South Korea\'s first Grand Prix in 2010, in a remote spot meant to grow into a city that never came. Sebastian Vettel won three of its four races.'],
  zandvoort: [4.259, 'In the dunes beside the North Sea, with two steeply banked corners added for its 2021 return. Max Verstappen won the first three races back in front of an orange crowd. The 2026 race was its last.'],
  zeltweg: [3.19, 'Austria\'s first Grand Prix ran on a military airfield in 1964. Concrete so rough that it broke many cars sent the race to a new track nearby, now the Red Bull Ring. Lorenzo Bandini took his only win.'],
  zolder: [4.262, 'Belgium\'s main venue through the 1970s and early 1980s. It is remembered above all for Gilles Villeneuve, who died after a crash in qualifying here in 1982.']
};

GG.eras = [
  ['1950-1957', 'The first champions', 'The world championship begins at Silverstone on 13 May 1950. Front-engined cars from Alfa Romeo, Ferrari, Mercedes and Maserati lead the way, and Juan Manuel Fangio wins five titles with four teams.'],
  ['1958-1967', 'The engine moves back', 'Small British teams such as Cooper and Lotus put the engine behind the driver and beat the big factories. The constructors\' championship starts in 1958. Jim Clark and Graham Hill are the stars.'],
  ['1968-1976', 'Wings and sponsors', 'Cars grow wings, wear sponsors\' colours and mostly use the affordable Cosworth DFV engine. Racing is deadly, and Jackie Stewart leads the campaign for safer tracks.'],
  ['1977-1982', 'Ground effect', 'Lotus shapes the underside of its car to suck it onto the road and Mario Andretti wins the 1978 title. Renault brings turbo engines. Shaped floors are banned for 1983.'],
  ['1983-1988', 'Turbo power', 'Small turbo engines make more than 1,000 horsepower in qualifying. McLaren, Williams and Brabham fight for titles, and in 1988 McLaren wins 15 of 16 races before turbos are banned.'],
  ['1989-1993', 'Senna, Prost and electronics', 'The rivalry between Ayrton Senna and Alain Prost grips the world. Semi-automatic gearboxes, traction control and active suspension arrive, with Williams the master of them.'],
  ['1994-1999', 'Safety first', 'The deaths of Roland Ratzenberger and Ayrton Senna at Imola in 1994 change the sport. Cars and tracks are redesigned. Benetton, Williams and McLaren share the titles.'],
  ['2000-2004', 'The Schumacher years', 'Michael Schumacher and Ferrari win five drivers\' titles in a row, with V10 engines screaming to around 19,000 rpm by the end of the period.'],
  ['2005-2013', 'New names, new rules', 'Fernando Alonso ends Ferrari\'s run. In 2009 a rules reset helps Brawn GP win in its only season. Sebastian Vettel and Red Bull then win four titles in a row.'],
  ['2014-2021', 'The hybrid age', 'Quiet, very efficient 1.6-litre V6 hybrid engines arrive and Mercedes dominates, with Lewis Hamilton winning six titles in this period. The halo protects drivers\' heads from 2018. Max Verstappen wins a dramatic 2021 finale.'],
  ['2022-2025', 'Closer racing', 'Ground effect returns to help cars follow each other, alongside a limit on team spending. Red Bull wins 21 of 22 races in 2023, before McLaren takes over at the front.'],
  ['2026-', 'Electric power doubles up', 'Smaller, lighter cars adjust their wings on the straights. Around half the power is electric and the fuel is sustainable. Audi and Cadillac join, and Kimi Antonelli becomes the youngest champion.']
];
