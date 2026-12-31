/* ============================================================
   AAA SPORTZ — MOCKUP CONTENT DATA
   All project / milestone details sourced from the live
   company site (aaasports.co.in) and public event records.
   ============================================================ */

window.AAA = window.AAA || {};

/* ---------- SPORTS SERVICES (11 verticals) ---------- */
AAA.SERVICES = [
  { i:'01', slug:'venue-management', t:'Venue Management', d:'Site selection, venue booking, layout design, seating, vendor coordination and full on-site management from setup to teardown.', tags:['Site Selection','Logistics','Vendor Coordination','On-site Ops','Compliance & Permits'], ph:'large sports stadium exterior at dusk with floodlights and empty field, architectural scale' },
  { i:'02', slug:'security-safety', t:'Security & Safety', d:'Comprehensive safety protocols, crowd-flow planning, accreditation and medical readiness that safeguard athletes, fans and staff.', tags:['Crowd Flow','Accreditation','Medical Readiness','Risk Audits'], ph:'security team in high-visibility vests managing crowd gates at a sports stadium, aerial perspective' },
  { i:'03', slug:'sports-branding', t:'Sports Branding', d:'Impactful branding strategy and fabrication — from stadium dressing and hoardings to full property identity systems.', tags:['Stadium Dressing','Hoardings','Property Identity','Fabrication'], ph:'giant sports brand hoardings and banners dressing a stadium concourse, bold graphic scale' },
  { i:'04', slug:'match-entertainment', t:'Match Entertainment', d:'Pre-match acts, half-time shows, drum lines, DJs, mascots and choreographed sequences built around the game clock.', tags:['Half-time Shows','Performers','Mascots','Choreography'], ph:'half time entertainment performers with lights on a floodlit sports field, crowd silhouettes' },
  { i:'05', slug:'audio-visual', t:'Audio Visual Enhancements', d:'Cutting-edge LED, sound reinforcement, broadcast-ready power and show-control that make every seat feel front row.', tags:['LED & Screens','Sound Reinforcement','Show Control','Power & Rigging'], ph:'massive LED screen wall and stage lighting rig inside a sports arena at night' },
  { i:'06', slug:'fan-engagement', t:'Fan Engagement', d:'Fan parks, activations, virtual batting zones, bowling nets, cheer-o-meters and 360° photo booths that turn viewers into participants.', tags:['Fan Parks','Activations','Virtual Zones','360° Booths'], ph:'huge fan park crowd watching cricket on giant screen, flags and excitement at night' },
  { i:'07', slug:'hospitality', t:'Hospitality', d:'VIP lounges, players and officials areas, F&B curation and guest journeys designed for distinguished attendees.', tags:['VIP Lounges','Guest Journey','F&B Curation','Player Areas'], ph:'luxury VIP hospitality lounge overlooking a sports stadium, warm elegant lighting' },
  { i:'08', slug:'overlays', t:'Overlays', d:'Pitches, perimeter boards, dugouts, goal posts, mats and arena systems — engineered, transported and installed to spec.', tags:['Pitch Systems','Perimeter Boards','Dugouts','Arena Build'], ph:'technical sports overlay installation crew building perimeter boards and dugouts at a stadium' },
  { i:'09', slug:'event-collaterals', t:'Event Collaterals', d:'Produced materials that communicate clearly and reinforce brand presence — signage, wayfinding, print and merch.', tags:['Signage','Wayfinding','Print','Merchandise'], ph:'stadium wayfinding signage and printed sports event collateral arranged in a flat lay' },
  { i:'10', slug:'transportation', t:'Transportation', d:'Fleet planning and movement control for teams, officials, artists and fans — with routes locked to the event clock.', tags:['Fleet Planning','Team Movement','Artist Logistics','Route Control'], ph:'fleet of black event vehicles lined up outside a stadium at night with light trails' },
  { i:'11', slug:'pr-media', t:'PR & Media', d:'Press operations, media zones, mixed-zone builds, content capture and amplification across broadcast and social.', tags:['Press Ops','Media Zones','Content Capture','Amplification'], ph:'press photographers and broadcast cameras at a sports media mixed zone' }
];

/* ---------- PROJECTS / PORTFOLIO ---------- */
AAA.PROJECTS = [
  {
    slug:'tata-ipl-fan-parks', title:'TATA IPL Fan Parks', cat:'cricket', year:'2015 — 2026',
    client:'BCCI · TATA IPL', size:'landscape_16_9', span:'pcard--8',
    ph:'massive outdoor cricket fan park at night, giant LED screen showing match, huge crowd with flags',
    short:'Taking the IPL experience beyond the stadium into 50 cities across 23 states.',
    intro:'Since the initiative began in 2015, AAA Sportz has helped build and run the TATA IPL Fan Parks — turning grounds, colleges and city maidans into stadium-grade viewing arenas. The 2025 season alone reached 50 cities across 23 states and one union territory over 10 weekends.',
    scope:['Venue & ground management','Giant LED screens and AV','Fan-zone fabrication & branding','Virtual batting zone, bowling nets','Cheer-o-meter & 360° photo booths','Kids play zone, food courts, music acts'],
    kpis:[['50','Cities · 2025 season'],['23','States covered'],['10','Weekends live'],['2015','Fan Park inception']],
    gallery:['cricket fan park crowd at night with giant screen and orange flags','virtual reality batting activation zone at a sports fan park','360 degree photo booth activation at a cricket fan park','kids play zone and food court stalls at a cricket fan park at night'],
    next:'tata-mumbai-marathon'
  },
  {
    slug:'tata-mumbai-marathon', title:'Tata Mumbai Marathon', cat:'marathon', year:'2024 — 2026',
    client:'Procam International', size:'landscape_4_3', span:'pcard--4',
    ph:'marathon runners in early morning light on a city bridge, cinematic motion blur',
    short:'Route branding, overlays and city-wide event infrastructure for Asia\'s largest marathon.',
    intro:'From route branding across Mumbai to start/finish infrastructure and city dressing, AAA Sportz supports one of the world\'s largest mass-participation running events across multiple editions.',
    scope:['Route branding & gantries','Start / finish infrastructure','City dressing & wayfinding','Overlays and barricading','Volunteer & crew management'],
    kpis:[['42.195','km of route dressing'],['40k+','Participating runners'],['3','Editions supported'],['05:00','Call-time start']],
    gallery:['marathon start line gantry structure at dawn in an Indian city','route branding banners lining a city marathon street','marathon finish line arch with crowds in early morning light','volunteers in race kit managing a marathon hydration station'],
    next:'bwf-world-championships'
  },
  {
    slug:'bwf-world-championships', title:'BWF World Championships', cat:'badminton', year:'2026',
    client:'Badminton World Federation', size:'landscape_4_3', span:'pcard--4',
    ph:'professional badminton arena with spotlight on court, dark stadium and deep shadows',
    short:'World championship presentation standards across courts, arena and broadcast.',
    intro:'Delivering venue overlays, arena dressing and match presentation for one of badminton\'s flagship global properties — engineered to federation and broadcast specification.',
    scope:['Court and arena overlays','Match presentation & branding','Lighting and AV coordination','Media and mixed-zone builds'],
    kpis:[['1','World title event'],['6','Competition courts'],['Global','Broadcast standard'],['Zero','Re-work tolerance']],
    gallery:['badminton court with dramatic spotlight in a dark arena','badminton federation event branding around a competition court','badminton media mixed zone set up at a world championships','badminton arena seating bowl at full capacity with lights'],
    next:'khelo-india'
  },
  {
    slug:'khelo-india', title:'Khelo India Games', cat:'multi-sport', year:'2020 — 2024',
    client:'Sports Authority of India', size:'landscape_16_9', span:'pcard--6',
    ph:'large multi sport youth games opening ceremony with athletes marching and stadium lights',
    short:'Multi-venue games operations across University and Youth Games editions.',
    intro:'Guwahati 2020, Madhya Pradesh 2022 and Guwahati Youth Games 2024 — multi-venue operations, branding and games delivery for India\'s flagship grassroots sports programme.',
    scope:['Multi-venue operations','Games branding across cities','Ceremony and field of play','Accreditation and signage','Games operation management'],
    kpis:[['3','Games editions'],['12+','Venues per edition'],['40+','Disciplines'],['Multi','City footprint']],
    gallery:['youth athletes marching in an opening ceremony under stadium floodlights','multi sport event branding across a games village walkway','medal ceremony podium set up at an Indian multi sport games','field of play preparation for a multi sport games at an Indian stadium'],
    next:'ipl-lucknow-super-giants'
  },
  {
    slug:'isl-hil-laliga', title:'ISL · HIL · LaLiga', cat:'football', year:'2016',
    client:'Multiple League Properties', size:'landscape_4_3', span:'pcard--4',
    ph:'football stadium at night with green pitch, floodlights and packed stands',
    short:'League football presentation across Indian and international properties.',
    intro:'Indian Super League, Hockey India League and LaLiga event delivery — venue dressing, match-day operations and broadcast-facing branding across league football and hockey.',
    scope:['Venue dressing','Match-day operations','Broadcast-facing branding','Overlays and perimeters'],
    kpis:[['3','Major leagues'],['Pan-India','Venue footprint'],['Match-day','Ops control']],
    gallery:['football match at night in an Indian stadium with floodlights','pitch side branding boards at a football stadium','football dugout area prepared for a league match','aerial view of a football stadium during a night match'],
    next:'pro-kabaddi-league'
  },
  {
    slug:'pro-kabaddi-league', title:'Pro Kabaddi League', cat:'kabaddi', year:'2018',
    client:'Mashal Sports', size:'landscape_4_3', span:'pcard--4',
    ph:'kabaddi players in action on a mat under arena spotlights, dramatic sport moment',
    short:'Arena build, mat presentation and match-day entertainment.',
    intro:'Delivering the arena overlay, mat presentation, branding and in-venue entertainment that gives the Pro Kabaddi League its unmistakably loud, close-format feel.',
    scope:['Mat overlay build','Arena branding','Match entertainment','Crowd engagement'],
    kpis:[['Indoor','Arena format'],['High','Intensity delivery'],['Full','Venue dressing']],
    gallery:['kabaddi players competing on a mat in a bright indoor arena','indoor arena crowd cheering at a kabaddi match','kabaddi court branding and mat preparation','kabaddi trophy on a presentation stage'],
    next:'legends-league-cricket'
  },
  {
    slug:'legends-league-cricket', title:'Legends League Cricket', cat:'cricket', year:'2023',
    client:'Legends League Cricket', size:'landscape_4_3', span:'pcard--4',
    ph:'floodlit cricket stadium at twilight with cricket pitch in foreground, nostalgic cinematic mood',
    short:'Stadium dressing and match presentation for the legends format.',
    intro:'Stadium dressing, overlays and match presentation for a cricket property built around the game\'s biggest retired names.',
    scope:['Stadium dressing','Overlays and perimeters','Match presentation','Fan zones'],
    kpis:[['Multi','City tour'],['Legends','Property'],['Full','Branding kit']],
    gallery:['floodlit cricket stadium at twilight with a pitch in the foreground','cricket stadium stands full of fans during a legends league match','cricket perimeter branding around a floodlit stadium','cricket players walkout with stadium lights behind'],
    next:'ipl-lucknow-super-giants'
  },
  {
    slug:'ipl-lucknow-super-giants', title:'IPL · Lucknow Super Giants', cat:'cricket', year:'2023',
    client:'Lucknow Super Giants', size:'landscape_16_9', span:'pcard--6',
    ph:'cricket franchise home stadium at night, orange and blue team branding around the ground',
    short:'Franchise home-venue dressing, fan engagement and match-day delivery.',
    intro:'Franchise-driven venue dressing and fan-engagement programmes across a full IPL home season, built around the roar of a home crowd.',
    scope:['Home-venue dressing','Fan engagement zones','Match-day ops','Signage and wayfinding'],
    kpis:[['7','Home matches'],['Full','Venue branding'],['Daily','Fan activations']],
    gallery:['cricket franchise home stadium branding at night in orange and blue','cricket franchise fan engagement zone outside a stadium','cricket stadium giant screen and crowd at an IPL night match','IPL match day crowd with team flags'],
    next:'delhi-marathon-series'
  },
  {
    slug:'delhi-marathon-series', title:'Delhi Marathon Series', cat:'marathon', year:'2020 — 2022',
    client:'Procam International', size:'landscape_4_3', span:'pcard--4',
    ph:'thousands of runners crossing a city marathon start line at sunrise, wide city street',
    short:'Airtel Delhi Half Marathon and Vedanta Delhi Marathon delivery.',
    intro:'Airtel Delhi Half Marathon 2020 and Vedanta Delhi Marathon 2022 — route dressing, start and finish infrastructure and city-scale logistics.',
    scope:['Route infrastructure','Start / finish build','City permissions interface','Crew and volunteer ops'],
    kpis:[['21.1','km half marathon'],['Two','Editions delivered'],['City-scale','Logistics']],
    gallery:['thousands of runners at a sunrise marathon start line in Delhi','marathon sponsors branding along a Delhi city route','marathon finish arch with timing clock and runners','marathon elite athletes running on a Delhi road'],
    next:'tata-steel-kolkata-marathon'
  },
  {
    slug:'tata-steel-kolkata-marathon', title:'Tata Steel Kolkata Marathon', cat:'marathon', year:'2022',
    client:'Tata Steel', size:'landscape_4_3', span:'pcard--4',
    ph:'marathon runners on the Howrah bridge area of Kolkata in early morning haze',
    short:'Route branding and event infrastructure in Kolkata.',
    intro:'Route branding, gantries and event infrastructure delivered across Kolkata\'s landmark route for one of eastern India\'s biggest running events.',
    scope:['Route branding','Gantries and arches','City dressing','Logistics'],
    kpis:[['Kolkata','City route'],['Landmark','Course'],['Full','Branding kit']],
    gallery:['marathon runners crossing a bridge in Kolkata at sunrise','marathon route branding on a Kolkata street corner','marathon arch structure on a city road in Kolkata','marathon volunteers and hydration tables in an Indian city'],
    next:'fiba-asia-cup'
  },
  {
    slug:'fiba-asia-cup', title:'FIBA Asia Cup Qualifiers', cat:'basketball', year:'2024',
    client:'FIBA / BFI', size:'landscape_4_3', span:'pcard--4',
    ph:'basketball game in an indoor arena with spotlight on court and dark stands',
    short:'International basketball presentation and arena dressing.',
    intro:'Arena dressing, court presentation and match operations for FIBA Asia Cup Qualifiers — delivered to international basketball federation presentation standards.',
    scope:['Court presentation','Arena dressing','Match operations','Broadcast coordination'],
    kpis:[['FIBA','Standard'],['International','Fixtures'],['Indoor','Arena build']],
    gallery:['basketball court with dramatic spotlight in an indoor arena','basketball international event branding around a court','basketball arena crowd and scoreboard during a FIBA game','basketball hoop detail with arena lights behind'],
    next:'live-in-india'
  },
  {
    slug:'live-in-india', title:'Travis Scott · Post Malone Live in India', cat:'live', year:'2025',
    client:'Live Nation / Promoters', size:'landscape_16_9', span:'pcard--8',
    ph:'massive concert stage with huge LED screens and dense crowd silhouettes at night',
    short:'Stadium-scale live music production and venue operations in India.',
    intro:'Bringing the same stadium infrastructure discipline to live music — production support, venue operations, crowd management and site build for two of the biggest global live acts to play India.',
    scope:['Venue operations','Site & stage support','Crowd management','VIP and hospitality','Access control'],
    kpis:[['2','Global headline acts'],['Stadium','Scale production'],['Full','Site operations']],
    gallery:['huge concert stage with LED wall and packed crowd at night','stadium concert crowd with phone lights raised','concert production lighting rig above a stadium crowd','concert VIP area and access control at a stadium event'],
    next:'income-tax-iitf'
  },
  {
    slug:'income-tax-iitf', title:'IITF — Income Tax Department', cat:'multi-sport', year:'2011',
    client:'Income Tax Department, Govt. of India', size:'landscape_4_3', span:'pcard--4',
    ph:'large government exhibition pavilion at India International Trade Fair with crowds',
    short:'Bronze Medal winning pavilion — consulted and delivered by AAA.',
    intro:'AAA\'s early landmark: consulting and delivering the Income Tax Department pavilion at the India International Trade Fair, which went on to win a Bronze Medal.',
    scope:['Pavilion design & fabrication','Exhibition experience','Government stakeholder management'],
    kpis:[['2011','Edition'],['Bronze','Medal outcome'],['Govt.','Client']],
    gallery:['large government exhibition pavilion at a trade fair with crowds','exhibition hall interior with custom designed pavilions','visitors at a government exhibition pavilion in India','exhibition stand detail with graphics and lighting'],
    next:'khelo-india'
  }
];

/* ---------- FLOATING MEDIA GALLERY (signature feature) ----------
   h = row height · dur = base loop duration · dir = travel direction
   speed = parallax factor · items = [width, prompt, ratio, tag, height-mod] */
AAA.GALLERY = [
  { h: 350, dur: 82, dir: 'left', speed: 26, items: [
    ['lg', 'floodlit cricket stadium at night, batsman playing an off drive, packed stands', 'landscape_16_9', 'Live Reel', 'play', 'assets/images/2024_Hockey_Ind_Ger%20Bailateral.mp4'],
    ['sm', 'professional badminton player mid smash under arena spotlights', 'portrait_4_3', 'Badminton', 'low'],
    ['md', 'cricket fan park at night, huge crowd watching a giant LED screen', 'landscape_4_3', 'Fan Parks'],
    ['xl', 'marathon runners in early morning city light with motion blur', 'landscape_16_9', 'Marathon', 'tall'],
    ['sm', 'gold sporting trophy on a stage under a dramatic spotlight', 'square_hd', 'Trophies', 'sq'],
    ['md', 'stadium crowd with phone lights and team flags, wide angle', 'portrait_4_3', 'Crowd', 'overlap']
  ]},
  { h: 235, dur: 96, dir: 'right', speed: -20, items: [
    ['md', 'field hockey action on blue turf under stadium floodlights', 'landscape_4_3', 'Hockey'],
    ['xs', 'kabaddi players raiding on a mat in a bright indoor arena', 'square_hd', 'Kabaddi', 'sq'],
    ['lg', 'stadium concourse dressed in bold sports branding hoardings', 'landscape_16_9', 'Branding', 'overlap'],
    ['sm', 'basketball player dunking under a spotlight in a dark arena', 'portrait_4_3', 'Basketball', 'low'],
    ['xl', 'aerial drone view of a glowing stadium in a night city', 'landscape_16_9', 'Venues'],
    ['sm', 'stadium wayfinding signage and event branding tunnel', 'portrait_4_3', 'Signage', 'low']
  ]},
  { h: 395, dur: 74, dir: 'left', speed: 34, items: [
    ['xl', 'live event production lighting rig and crew above a stadium crowd', 'landscape_16_9', 'Live Production'],
    ['sm', 'VIP hospitality lounge overlooking a floodlit sports stadium', 'portrait_4_3', 'Hospitality'],
    ['md', 'football stadium night match, player striking the ball, blurred crowd', 'landscape_4_3', 'Football', 'tall'],
    ['xl', 'marathon runners in early morning city light with motion blur', 'landscape_16_9', 'Live Reel', 'play', 'assets/images/2024_Delhi_Marathon%20R2.mp4'],
    ['sm', 'cricket practice nets session with floodlights in the background', 'portrait_4_3', 'Nets', 'low'],
    ['lg', 'stadium crowd celebrating with confetti and lights, wide shot', 'landscape_16_9', 'Celebration', 'overlap'],
    ['md', 'sports team celebrating a trophy under stadium floodlights', 'portrait_4_3', 'Winners']
  ]},
  { h: 262, dur: 90, dir: 'right', speed: -16, items: [
    ['md', 'broadcast camera crew filming a sports event from the touchline', 'landscape_4_3', 'Media'],
    ['lg', 'marathon route branding gantry on a city road at dawn', 'landscape_16_9', 'Live Reel', 'play', 'assets/images/2024_Delhi_Marathon%20R2.mp4'],
    ['sm', 'empty modern stadium bowl under floodlights, geometric architecture', 'landscape_4_3', 'Stadiums'],
    ['md', 'marathon route branding gantry on a city road at dawn', 'landscape_4_3', 'Route', 'overlap'],
    ['sm', 'medal ceremony podium with athletes and flags at a multi sport games', 'portrait_4_3', 'Games', 'low']
  ]}
];

/* ---------- JOURNEY / TROPHY ROOM (verified milestones) ---------- */
AAA.JOURNEY = [
  { y:'2009', t:'The beginning', items:['AAA Creative Solutions Pvt. Ltd. incorporated','First sports property — Game On India'] },
  { y:'2010', t:'Public sector consulting', items:['Consulting engagement for the Income Tax Department'] },
  { y:'2011', t:'Bronze at IITF', items:['Income Tax Department wins Bronze Medal at IITF','Pavilion consulted and delivered by AAA'] },
  { y:'2016', t:'League scale', items:['Indian Super League','Hockey India League','LaLiga','IPL Fan Park'] },
  { y:'2018', t:'Multi-property year', items:['Premier Badminton League','Pro Kabaddi League','IPL Fan Park'] },
  { y:'2020', t:'National games', items:['IPL Fan Park','Khelo India University Games — Guwahati','Airtel Delhi Half Marathon'] },
  { y:'2022', t:'Return to mass events', items:['Khelo India University Games — Madhya Pradesh','Vedanta Delhi Marathon','Tata Steel Kolkata Marathon'] },
  { y:'2023', t:'Cricket & franchise', items:['Legends League Cricket','IPL — Lucknow Super Giants','TCS Bangalore Marathon'] },
  { y:'2024', t:'International standard', items:['Tata Mumbai Marathon','Khelo India Youth Games — Guwahati','FIBA Asia Cup Qualifiers'] },
  { y:'2025', t:'Stadium-scale live', items:['Travis Scott Live in India','Post Malone Live in India'] },
  { y:'2026', t:'World championship year', items:['BWF World Championships','India Open Badminton','Tata Mumbai Marathon — route branding'] }
];

/* ---------- CLIENTS / PARTNERS (typographic strip) ---------- */
AAA.CLIENTS = [
  'BCCI · TATA IPL','Khelo India','Tata Mumbai Marathon','Vedanta Delhi Marathon','Indian Super League',
  'Hockey India League','Pro Kabaddi League','LaLiga','BWF World Championships','FIBA Asia Cup',
  'Premier Badminton League','Lucknow Super Giants','Legends League Cricket','Tata Steel Kolkata Marathon',
  'TCS Bangalore Marathon','Airtel Delhi Half Marathon','India Open Badminton','Post Malone Live','Travis Scott Live'
];
