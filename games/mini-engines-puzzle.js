// Trivia, Puzzle, Board, Card, Math & Reflex Mini-Game Engines for Brillion Arcade
window.MINI_ENGINES_PUZZLE = (() => {
  const E = {};
  const shuf = (a) => a.slice().sort(() => Math.random() - 0.5);

  // Track seen items per game in sessionStorage so clicking Restart ALWAYS gives fresh, non-repeating questions/words!
  function drawFresh(key, items, count) {
    const sk = 'ba_seen_' + key;
    let seen = [];
    try { seen = JSON.parse(sessionStorage.getItem(sk) || '[]'); } catch (_) {}
    let pool = items.map((_, i) => i).filter(i => !seen.includes(i));
    pool = shuf(pool);
    const chosen = [];
    while (chosen.length < count && pool.length) {
      const idx = pool.pop(); chosen.push(idx); seen.push(idx);
    }
    if (chosen.length < count) {
      seen = [];
      const rest = shuf(items.map((_, i) => i).filter(i => !chosen.includes(i)));
      while (chosen.length < count && rest.length) {
        const idx = rest.pop(); chosen.push(idx); seen.push(idx);
      }
    }
    try { sessionStorage.setItem(sk, JSON.stringify(seen)); } catch (_) {}
    return chosen.map(i => items[i]);
  }

  // ==================== TRIVIA & WORD ENGINES ====================
  const QUIZ_BANKS = {
    space: [
      ['Which planet is known as the Red Planet?', ['Venus','Mars','Jupiter','Saturn'], 1],
      ['What is the largest moon of Saturn?', ['Europa','Ganymede','Titan','Phobos'], 2],
      ['Which planet has the most prominent ring system?', ['Uranus','Saturn','Neptune','Mars'], 1],
      ['What galaxy is closest to the Milky Way?', ['Whirlpool','Andromeda','Sombrero','Triangulum'], 1],
      ['How long does sunlight take to reach Earth?', ['8 seconds','8 minutes','8 hours','80 seconds'], 1],
      ['Which planet spins on its side?', ['Mercury','Venus','Uranus','Mars'], 2],
      ['Who was the first human in space?', ['Neil Armstrong','Yuri Gagarin','Buzz Aldrin','John Glenn'], 1],
      ['What is the hottest planet in our Solar System?', ['Mercury','Venus','Mars','Jupiter'], 1],
      ['What force keeps planets in orbit?', ['Magnetism','Gravity','Friction','Nuclear'], 1],
      ['Which telescope launched in December 2021?', ['Hubble','Spitzer','James Webb','Kepler'], 2]
    ],
    sports: [
      ['How many players are on a soccer team on the field?', ['9','10','11','12'], 2],
      ['Which country has won the most FIFA World Cups?', ['Germany','Argentina','Brazil','Italy'], 2],
      ['In tennis, what is a score of 40–40 called?', ['Advantage','Deuce','Love','Match'], 1],
      ['How many rings are on the Olympic flag?', ['4','5','6','7'], 1],
      ['Which NBA legend is known as "His Airness"?', ['Kobe Bryant','LeBron James','Michael Jordan','Magic Johnson'], 2],
      ['In cricket, how many balls are in an over?', ['4','5','6','8'], 2],
      ['Which sport uses the term "birdie" and "eagle"?', ['Badminton','Golf','Tennis','Baseball'], 1],
      ['How many points is a touchdown worth in NFL football?', ['3','5','6','7'], 2],
      ['Which country hosted the 2024 Summer Olympics?', ['Japan','France','USA','UK'], 1],
      ['Who holds the 100m world record at 9.58s?', ['Carl Lewis','Usain Bolt','Tyson Gay','Yohan Blake'], 1]
    ],
    movies: [
      ['Who directed "Jurassic Park" and "Jaws"?', ['James Cameron','Steven Spielberg','Christopher Nolan','Ridley Scott'], 1],
      ['Which animated film features Simba and Mufasa?', ['Aladdin','The Lion King','Tarzan','Bambi'], 1],
      ['In "The Matrix", which pill does Neo take?', ['Blue','Red','Green','Gold'], 1],
      ['Which 2019 South Korean film won Best Picture?', ['Oldboy','Parasite','Minari','Train to Busan'], 1],
      ['Who plays Iron Man in the Marvel Cinematic Universe?', ['Chris Evans','Robert Downey Jr.','Chris Hemsworth','Mark Ruffalo'], 1],
      ['What is the name of the fictional African nation in Black Panther?', ['Genosha','Wakanda','Latveria','Zamunda'], 1],
      ['Which movie features the quote "May the Force be with you"?', ['Star Trek','Star Wars','Dune','Avatar'], 1],
      ['Who directed "Inception" and "Oppenheimer"?', ['Denis Villeneuve','Christopher Nolan','Martin Scorsese','Quentin Tarantino'], 1],
      ['What is the name of the cowboy in Toy Story?', ['Buzz','Woody','Rex','Slinky'], 1],
      ['Which movie won 11 Oscars in 1998 starring Leonardo DiCaprio?', ['Titanic','Gladiator','Braveheart','Avatar'], 0]
    ],
    science: [
      ['What is the chemical symbol for Gold?', ['Go','Gd','Au','Ag'], 2],
      ['What powerhouse organelle produces ATP in cells?', ['Nucleus','Ribosome','Mitochondria','Golgi'], 2],
      ['What gas do plants absorb during photosynthesis?', ['Oxygen','Nitrogen','Carbon Dioxide','Helium'], 2],
      ['What is the boiling point of water at sea level?', ['90°C','100°C','110°C','120°C'], 1],
      ['Which blood cells fight infections?', ['Red blood cells','White blood cells','Platelets','Plasma'], 1],
      ['What is the hardest naturally occurring mineral?', ['Quartz','Topaz','Diamond','Ruby'], 2],
      ['How many bones are in the adult human body?', ['186','206','226','256'], 1],
      ['What is the speed of light in vacuum (approx)?', ['300,000 km/s','30,000 km/s','3,000 km/s','3,000,000 km/s'], 0],
      ['What pH value is pure neutral water?', ['5','7','9','14'], 1],
      ['Who formulated the laws of motion and gravity?', ['Einstein','Isaac Newton','Galileo','Tesla'], 1]
    ],
    history: [
      ['In what year did humans first land on the Moon?', ['1965','1969','1972','1959'], 1],
      ['Which ancient wonder was located in Giza, Egypt?', ['Hanging Gardens','Great Pyramid','Colossus','Lighthouse'], 1],
      ['Who was the first President of the United States?', ['Thomas Jefferson','John Adams','George Washington','Abraham Lincoln'], 2],
      ['In which year did World War II end?', ['1943','1944','1945','1946'], 2],
      ['Which empire built the Colosseum in Rome?', ['Greek','Roman','Ottoman','Byzantine'], 1],
      ['Who painted the Mona Lisa?', ['Michelangelo','Leonardo da Vinci','Raphael','Donatello'], 1],
      ['Which wall fell in November 1989?', ['Great Wall','Berlin Wall','Hadrian’s Wall','Western Wall'], 1],
      ['Which ship sank on its maiden voyage in 1912?', ['Lusitania','Titanic','Britannic','Olympic'], 1],
      ['Who led India’s non-violent independence movement?', ['Subhas Bose','Mahatma Gandhi','Bhagat Singh','Tilak'], 1],
      ['Which civilization built Machu Picchu?', ['Maya','Aztec','Inca','Olmec'], 2]
    ],
    music: [
      ['How many keys are on a standard full-size piano?', ['76','84','88','92'], 2],
      ['Which band recorded "Bohemian Rhapsody"?', ['The Beatles','Queen','Pink Floyd','Led Zeppelin'], 1],
      ['Who is known as the "King of Pop"?', ['Elvis Presley','Prince','Michael Jackson','Stevie Wonder'], 2],
      ['Which composer wrote the Ninth Symphony while deaf?', ['Mozart','Beethoven','Bach','Chopin'], 1],
      ['Which instrument has 4 strings and is played with a bow?', ['Guitar','Violin','Harp','Banjo'], 1],
      ['Who sang "Rolling in the Deep" and "Hello"?', ['Adele','Beyoncé','Rihanna','Taylor Swift'], 0],
      ['What does "forte" mean in sheet music?', ['Soft','Loud','Fast','Slow'], 1],
      ['Which city is the birthplace of jazz music?', ['Chicago','New Orleans','Nashville','Detroit'], 1],
      ['Which Beatles album features them walking across a crosswalk?', ['Revolver','Abbey Road','Help!','Let It Be'], 1],
      ['Which instrument does a percussionist play?', ['Flute','Drums','Trumpet','Cello'], 1]
    ],
    animals: [
      ['What is the fastest land animal on Earth?', ['Lion','Cheetah','Gazelle','Greyhound'], 1],
      ['How many hearts does an octopus have?', ['1','2','3','4'], 2],
      ['What is the largest mammal ever to live?', ['African Elephant','Blue Whale','Orca','Giraffe'], 1],
      ['Which bird can fly backward?', ['Eagle','Hummingbird','Penguin','Ostrich'], 1],
      ['What is a group of lions called?', ['Pack','Herd','Pride','Flock'], 2],
      ['Which animal has the longest neck?', ['Camel','Giraffe','Ostrich','Llama'], 1],
      ['Which mammal is capable of true sustained flight?', ['Flying Squirrel','Bat','Sugar Glider','Lemur'], 1],
      ['Where do penguins naturally live?', ['Arctic','Southern Hemisphere','Sahara','Amazon'], 1],
      ['Which reptile can change its skin color?', ['Gecko','Chameleon','Iguana','Cobra'], 1],
      ['What is the largest species of big cat?', ['Lion','Jaguar','Tiger','Leopard'], 2]
    ],
    tech: [
      ['What does "HTTP" stand for?', ['HyperText Transfer Protocol','High Tech Text Path','Host Transfer Type Program','Hyperlink Text Tool'], 0],
      ['Who co-founded Apple alongside Steve Wozniak?', ['Bill Gates','Steve Jobs','Jeff Bezos','Larry Page'], 1],
      ['What language runs natively in every web browser?', ['Python','JavaScript','C++','Rust'], 1],
      ['How many bits are in 1 byte?', ['4','8','16','32'], 1],
      ['What does "CPU" stand for?', ['Central Processing Unit','Core Power Unit','Computer Program Utility','Control Panel Unit'], 0],
      ['Which company created the Android OS?', ['Apple','Android Inc. / Google','Microsoft','Nokia'], 1],
      ['What symbol starts a hex color code in CSS?', ['@','$','#','&'], 2],
      ['Who invented the World Wide Web in 1989?', ['Alan Turing','Tim Berners-Lee','Linus Torvalds','Vint Cerf'], 1],
      ['What does "AI" stand for?', ['Automated Index','Artificial Intelligence','Analog Interface','Active Input'], 1],
      ['Which version control system was created by Linus Torvalds?', ['SVN','Git','Mercurial','CVS'], 1]
    ],
    myth: [
      ['Who is the Greek king of the gods on Mount Olympus?', ['Poseidon','Zeus','Hades','Apollo'], 1],
      ['What is the name of Thor’s hammer in Norse mythology?', ['Gungnir','Mjolnir','Stormbreaker','Excalibur'], 1],
      ['Who is the Egyptian god of the underworld?', ['Ra','Osiris','Anubis','Horus'], 1],
      ['Which Greek hero defeated Medusa?', ['Hercules','Perseus','Achilles','Odysseus'], 1],
      ['In Hindu mythology, who is the remover of obstacles?', ['Shiva','Ganesha','Indra','Surya'], 1],
      ['What three-headed dog guards the Greek underworld?', ['Hydra','Cerberus','Minotaur','Griffin'], 1],
      ['Who is the Norse trickster god?', ['Odin','Loki','Baldur','Freyr'], 1],
      ['What legendary bird rises from its own ashes?', ['Pegasus','Phoenix','Roc','Harpy'], 1],
      ['Who was the Greek goddess of wisdom?', ['Hera','Athena','Artemis','Aphrodite'], 1],
      ['Which hero’s only weak spot was his heel?', ['Hector','Achilles','Jason','Theseus'], 1]
    ],
    geo: [
      ['What is the longest river in Africa?', ['Congo','Nile','Zambezi','Niger'], 1],
      ['Which mountain is the tallest above sea level?', ['K2','Mount Everest','Kangchenjunga','Denali'], 1],
      ['Which country has the most natural lakes?', ['Russia','Canada','Finland','Brazil'], 1],
      ['What is the smallest country in the world by area?', ['Monaco','Vatican City','San Marino','Malta'], 1],
      ['Which desert is the largest hot desert?', ['Gobi','Sahara','Arabian','Kalahari'], 1],
      ['Which continent has the most countries?', ['Asia','Africa','Europe','South America'], 1],
      ['What is the capital city of Australia?', ['Sydney','Melbourne','Canberra','Perth'], 2],
      ['Which ocean is the deepest on Earth?', ['Atlantic','Indian','Pacific','Arctic'], 2],
      ['Mount Fuji is located in which country?', ['China','South Korea','Japan','Vietnam'], 2],
      ['Which river flows through London?', ['Seine','Thames','Danube','Rhine'], 1]
    ],
    food: [
      ['Sushi and ramen originated in which country?', ['China','Japan','Korea','Thailand'], 1],
      ['Which country is famous for inventing pizza?', ['France','Spain','Italy','Greece'], 2],
      ['Guacamole is primarily made from which fruit?', ['Lime','Avocado','Mango','Tomato'], 1],
      ['Croissants are an iconic pastry of which country?', ['France','Belgium','Germany','Austria'], 0],
      ['Paella is a traditional rice dish from which nation?', ['Portugal','Spain','Mexico','Brazil'], 1],
      ['Kimchi is a staple fermented dish from which country?', ['Japan','Korea','Vietnam','Thailand'], 1],
      ['What spice gives curry its bright yellow color?', ['Paprika','Turmeric','Cinnamon','Clove'], 1],
      ['Poutine (fries, curds & gravy) comes from which country?', ['USA','Canada','UK','Ireland'], 1],
      ['Tacos and enchiladas originate from which country?', ['Peru','Mexico','Argentina','Chile'], 1],
      ['Masala Dosa is a classic dish from which region?', ['South India','North Africa','Middle East','Europe'], 0]
    ],
    inventors: [
      ['Who invented the practical incandescent light bulb?', ['Nikola Tesla','Thomas Edison','Bell','Faraday'], 1],
      ['Who invented the telephone in 1876?', ['Marconi','Alexander Graham Bell','Edison','Morse'], 1],
      ['Who built and flew the first powered airplane in 1903?', ['Wright Brothers','Lindbergh','Da Vinci','Earhart'], 0],
      ['Who discovered penicillin in 1928?', ['Pasteur','Alexander Fleming','Curie','Jenner'], 1],
      ['Who invented the movable-type printing press in Europe?', ['Galileo','Johannes Gutenberg','Newton','Watt'], 1],
      ['Who pioneered alternating current (AC) electricity?', ['Edison','Nikola Tesla','Franklin','Volta'], 1],
      ['Who invented the polio vaccine in 1955?', ['Jonas Salk','Edward Jenner','Pasteur','Koch'], 0],
      ['Who invented dynamite and founded the Nobel Prizes?', ['Alfred Nobel','Marie Curie','Boyle','Dalton'], 0],
      ['Who created the first modern assembly-line car (Model T)?', ['Karl Benz','Henry Ford','Enzo Ferrari','Daimler'], 1],
      ['Who invented the telescope improvements that revealed Jupiter’s moons?', ['Kepler','Galileo Galilei','Copernicus','Hubble'], 1]
    ]
  };

  E.quiz = (api, cfg) => {
    const bank = QUIZ_BANKS[cfg.topic] || QUIZ_BANKS.space;
    const qs = drawFresh('quiz_' + (cfg.topic || 'space'), bank, Math.min(8, bank.length));
    let i = 0, score = 0, left = cfg.secs || 60, busy = false, over = false;
    api.setInterval(() => {
      if (over) return; left--; api.setInfo(`⏱️ ${left}s · Q ${Math.min(i + 1, qs.length)}/${qs.length}`);
      if (left <= 0) { over = true; Arcade.sfxWin(); api.save(score, score + ' pts'); api.stage.innerHTML = `<div class="mini-card"><div class="mini-big">⏱️ ${score} PTS</div><div class="mini-q">Time's up! Click Restart for fresh questions!</div></div>`; }
    }, 1000);
    const render = () => {
      if (over) return;
      if (i >= qs.length) {
        over = true;
        api.save(score, `${score} pts (${left}s left)`);
        api.stage.innerHTML = `<div class="mini-card"><div class="mini-big">🏆 ${score} PTS</div><div class="mini-q">Completed with ${left}s left! Click Restart for new questions!</div></div>`;
        return;
      }
      busy = false;
      const [q, opts, ans] = qs[i];
      const tagged = shuf(opts.map((t, k) => ({ t, ok: k === ans })));
      api.setScore(`SCORE: ${score}`); api.setInfo(`⏱️ ${left}s · Q ${i + 1}/${qs.length}`);
      api.stage.innerHTML = `<div class="mini-card"><div class="mini-sub">QUESTION ${i + 1} OF ${qs.length}</div><div class="mini-q">${q}</div><div class="mini-opts">${tagged.map((o, k) => `<button class="mini-btn" data-k="${k}">${o.t}</button>`).join('')}</div></div>`;
      api.stage.querySelectorAll('.mini-btn').forEach(b => b.onclick = () => {
        if (busy || over) return; busy = true;
        const k = Number(b.dataset.k);
        if (tagged[k].ok) { score += 100; b.classList.add('ok'); Arcade.sfxWin(); }
        else { b.classList.add('bad'); const ci = tagged.findIndex(x => x.ok); api.stage.querySelector(`[data-k="${ci}"]`)?.classList.add('ok'); Arcade.sfxLose(); }
        api.setTimeout(() => { i++; render(); }, 650);
      });
    };
    render();
  };

  E.flags = (api, cfg) => {
    const LIST = [['🇺🇸','United States'],['🇮🇳','India'],['🇯🇵','Japan'],['🇫🇷','France'],['🇧🇷','Brazil'],['🇩🇪','Germany'],['🇮🇹','Italy'],['🇬🇧','United Kingdom'],['🇨🇦','Canada'],['🇦🇺','Australia'],['🇰🇷','South Korea'],['🇲🇽','Mexico'],['🇪🇸','Spain'],['🇨🇭','Switzerland'],['🇸🇪','Sweden'],['🇦🇷','Argentina'],['🇳🇴','Norway'],['🇿🇦','South Africa'],['🇪🇬','Egypt'],['🇹🇷','Turkey']];
    let score = 0, left = cfg.secs || 60, over = false;
    const next = () => {
      if (over) return;
      const pick = LIST[Math.floor(Math.random() * LIST.length)];
      const opts = shuf([pick[1], ...shuf(LIST.filter(x => x[1] !== pick[1])).slice(0, 3).map(x => x[1])]);
      api.stage.innerHTML = `<div class="mini-card"><div style="font-size:68px;margin:8px 0">${pick[0]}</div><div class="mini-opts">${opts.map(o => `<button class="mini-btn" data-v="${o}">${o}</button>`).join('')}</div></div>`;
      api.stage.querySelectorAll('.mini-btn').forEach(b => b.onclick = () => {
        if (over) return;
        if (b.dataset.v === pick[1]) { score += 10; Arcade.beep(780, 0.05); }
        else { Arcade.beep(220, 0.09, 'sawtooth'); }
        api.setScore(`SCORE: ${score}`); next();
      });
    };
    api.setInterval(() => {
      if (over) return; left--; api.setInfo(`⏱️ ${left}s`);
      if (left <= 0) { over = true; Arcade.sfxWin(); api.save(score, score + ' pts'); api.stage.innerHTML = `<div class="mini-card"><div class="mini-big">🏁 ${score} PTS</div><div class="mini-q">Time's up!</div></div>`; }
    }, 1000);
    next();
  };

  E.elements = (api, cfg) => {
    const EL = [['H','Hydrogen'],['He','Helium'],['Li','Lithium'],['C','Carbon'],['N','Nitrogen'],['O','Oxygen'],['Na','Sodium'],['Mg','Magnesium'],['Al','Aluminum'],['Si','Silicon'],['P','Phosphorus'],['S','Sulfur'],['Cl','Chlorine'],['K','Potassium'],['Ca','Calcium'],['Fe','Iron'],['Cu','Copper'],['Zn','Zinc'],['Ag','Silver'],['Sn','Tin'],['I','Iodine'],['W','Tungsten'],['Pt','Platinum'],['Au','Gold'],['Hg','Mercury'],['Pb','Lead'],['U','Uranium']];
    let score = 0, left = cfg.secs || 60, over = false;
    const next = () => {
      if (over) return;
      const pick = EL[Math.floor(Math.random() * EL.length)];
      const opts = shuf([pick[1], ...shuf(EL.filter(x => x[1] !== pick[1])).slice(0, 3).map(x => x[1])]);
      api.stage.innerHTML = `<div class="mini-card"><div class="mini-sub">WHICH ELEMENT HAS SYMBOL:</div><div class="mini-big" style="font-size:52px;margin:10px 0">${pick[0]}</div><div class="mini-opts">${opts.map(o => `<button class="mini-btn" data-v="${o}">${o}</button>`).join('')}</div></div>`;
      api.stage.querySelectorAll('.mini-btn').forEach(b => b.onclick = () => {
        if (over) return;
        if (b.dataset.v === pick[1]) { score += 10; Arcade.beep(780, 0.05); } else Arcade.beep(220, 0.09, 'sawtooth');
        api.setScore(`SCORE: ${score}`); next();
      });
    };
    api.setInterval(() => {
      if (over) return; left--; api.setInfo(`⏱️ ${left}s`);
      if (left <= 0) { over = true; Arcade.sfxWin(); api.save(score, score + ' pts'); api.stage.innerHTML = `<div class="mini-card"><div class="mini-big">⚛️ ${score} PTS</div><div class="mini-q">Periodic Blitz Complete!</div></div>`; }
    }, 1000);
    next();
  };

  E.emoji_quiz = (api, cfg) => {
    const DATA = cfg.mode === 'countries'
      ? [['🗼🥐🍷','France'],['🍕🍝🏛️','Italy'],['🍣🗻🌸','Japan'],['🗽🍔🦅','USA'],['🕌🍛🏏','India'],['⚽🌴🎭','Brazil'],['🦘🐨🏄','Australia'],['🍁🏒🥞','Canada'],['🌮🌵🎉','Mexico'],['🐪🔺🏺','Egypt'],['🕰️🍫🏔️','Switzerland'],['🎭🫒🏛️','Greece']]
      : [['🦁👑🌅','The Lion King'],['🚢🧊💔','Titanic'],['🕷️🧑🕸️','Spider-Man'],['🧙‍♂️💍🌋','Lord of the Rings'],['🦖🏝️🚙','Jurassic Park'],['❄️👸☃️','Frozen'],['🚀🌌⚔️','Star Wars'],['🤡🎈🌧️','It'],['👻🚫🔫','Ghostbusters'],['🦈🏖️🏊','Jaws'],['🦇🌃🃏','The Dark Knight'],['🤖🌱🚀','WALL-E']];
    const qs = drawFresh('emoji_' + cfg.mode, DATA, 8);
    let i = 0, score = 0, left = cfg.secs || 60, over = false;
    api.setInterval(() => {
      if (over) return; left--; api.setInfo(`⏱️ ${left}s · ${Math.min(i + 1, qs.length)}/${qs.length}`);
      if (left <= 0) { over = true; Arcade.sfxWin(); api.save(score, score + ' pts'); api.stage.innerHTML = `<div class="mini-card"><div class="mini-big">⏱️ ${score} PTS</div></div>`; }
    }, 1000);
    const render = () => {
      if (over) return;
      if (i >= qs.length) { over = true; api.save(score, score + ' pts'); api.stage.innerHTML = `<div class="mini-card"><div class="mini-big">🍿 ${score} PTS</div><div class="mini-q">All ${qs.length} decoded!</div></div>`; return; }
      const [em, ans] = qs[i];
      const opts = shuf([ans, ...shuf(DATA.filter(x => x[1] !== ans)).slice(0, 3).map(x => x[1])]);
      api.setScore(`SCORE: ${score}`); api.setInfo(`⏱️ ${left}s · ${i + 1}/${qs.length}`);
      api.stage.innerHTML = `<div class="mini-card"><div style="font-size:48px;margin:10px 0">${em}</div><div class="mini-opts">${opts.map(o => `<button class="mini-btn" data-v="${o}">${o}</button>`).join('')}</div></div>`;
      api.stage.querySelectorAll('.mini-btn').forEach(b => b.onclick = () => {
        if (over) return;
        if (b.dataset.v === ans) { score += 100; Arcade.sfxWin(); } else Arcade.sfxLose();
        i++; render();
      });
    };
    render();
  };

  E.scramble = (api, cfg) => {
    const WORDS = cfg.topic === 'countries'
      ? ['CANADA','BRAZIL','FRANCE','JAPAN','INDIA','ITALY','SPAIN','EGYPT','MEXICO','SWEDEN','NORWAY','GREECE','TURKEY','POLAND','KENYA','PERU','CHILE','NEPAL']
      : ['PLANET','GALAXY','ROCKET','PUZZLE','ARCADE','DRAGON','CASTLE','JUNGLE','PIRATE','WIZARD','GUITAR','SOCCER','TROPHY','METEOR','KNIGHT','PYTHON','COSMIC','BRIDGE'];
    let score = 0, left = 60, cur = '', over = false;
    const next = () => {
      cur = WORDS[Math.floor(Math.random() * WORDS.length)];
      let scr = shuf(cur.split('')).join('');
      if (scr === cur) scr = cur.split('').reverse().join('');
      api.stage.innerHTML = `<div class="mini-card"><div class="mini-sub">UNSCRAMBLE THIS WORD:</div><div class="mini-big" style="letter-spacing:6px;margin:10px 0">${scr}</div><div style="display:flex;gap:8px;justify-content:center"><input id="scr-in" class="mini-input" placeholder="Type answer..." /><button id="scr-go" class="btn btn-gold">Check</button></div></div>`;
      const inp = document.getElementById('scr-in'); inp.focus();
      const check = () => {
        if (over) return;
        if (inp.value.trim().toUpperCase() === cur) { score += 20; Arcade.sfxWin(); api.setScore(`SCORE: ${score}`); next(); }
        else { Arcade.beep(220, 0.08, 'sawtooth'); inp.value = ''; inp.focus(); }
      };
      document.getElementById('scr-go').onclick = check;
      inp.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') check(); };
    };
    api.setInterval(() => {
      if (over) return; left--; api.setInfo(`⏱️ ${left}s`);
      if (left <= 0) { over = true; api.save(score, score + ' pts'); api.stage.innerHTML = `<div class="mini-card"><div class="mini-big">🔤 ${score} PTS</div><div class="mini-q">Time's up! Word was ${cur}</div></div>`; }
    }, 1000);
    next();
  };

  E.hangman = (api, cfg) => {
    const WORDS = ['GALAXY','ASTRONAUT','CHAMPION','LIGHTNING','ADVENTURE','TREASURE','LABYRINTH','VOLCANO','PYRAMID','SYMPHONY','DIAMOND','RAINBOW','HURRICANE','TELESCOPE','SATELLITE','PENGUIN'];
    let word = drawFresh('hangman', WORDS, 1)[0], guessed = new Set(), wrongs = 0, wins = 0, left = cfg.secs || 60, over = false;
    api.setInterval(() => {
      if (over) return; left--; api.setInfo(`⏱️ ${left}s · STRIKES: ${wrongs}/6`);
      if (left <= 0) { over = true; Arcade.sfxWin(); api.save(wins, wins + ' solved'); render(); }
    }, 1000);
    const render = () => {
      const disp = word.split('').map(c => guessed.has(c) ? c : '_').join(' ');
      const won = !disp.includes('_'), lost = wrongs >= 6;
      api.setScore(`WINS: ${wins}`); api.setInfo(`⏱️ ${left}s · STRIKES: ${wrongs}/6`);
      const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
      api.stage.innerHTML = `<div class="mini-card"><div class="mini-big" style="letter-spacing:6px;margin:10px 0">${(lost || over) ? word : disp}</div><div class="mini-sub" style="margin-bottom:12px">${over ? `⏱️ TIME UP! Solved: ${wins}` : (won ? '🎉 YOU SOLVED IT!' : (lost ? '💀 OUT OF GUESSES!' : 'Pick a letter:'))}</div><div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center">${over ? '' : ((won || lost) ? `<button class="btn btn-gold" id="hm-next">Next Word →</button>` : letters.map(l => `<button class="mini-btn" style="padding:7px 10px" data-l="${l}" ${guessed.has(l)?'disabled':''}>${l}</button>`).join(''))}</div></div>`;
      if (over) return;
      if (won || lost) {
        if (won) { wins++; api.save(wins, wins + ' solved'); }
        document.getElementById('hm-next').onclick = () => { word = drawFresh('hangman', WORDS, 1)[0]; guessed = new Set(); wrongs = 0; render(); };
      } else {
        api.stage.querySelectorAll('[data-l]').forEach(b => b.onclick = () => {
          const l = b.dataset.l; guessed.add(l);
          if (word.includes(l)) Arcade.beep(700, 0.05); else { wrongs++; Arcade.beep(220, 0.08, 'sawtooth'); }
          render();
        });
      }
    };
    render();
  };

  E.vowels = (api, cfg) => {
    const WORDS = ['COMPUTER','ELEPHANT','CHOCOLATE','BASKETBALL','MOUNTAIN','UNIVERSE','KEYBOARD','DINOSAUR','HAMBURGER','WATERFALL','TELESCOPE','BUTTERFLY','ASTRONAUT','ORCHESTRA','PINEAPPLE'];
    let score = 0, idx = 0, left = cfg.secs || 60, over = false, list = drawFresh('vowels', WORDS, 10);
    api.setInterval(() => {
      if (over) return; left--; api.setInfo(`⏱️ ${left}s · ${Math.min(idx + 1, list.length)}/${list.length}`);
      if (left <= 0) { over = true; Arcade.sfxWin(); api.save(score, score + ' pts'); api.stage.innerHTML = `<div class="mini-card"><div class="mini-big">⏱️ ${score} PTS</div></div>`; }
    }, 1000);
    const render = () => {
      if (over) return;
      if (idx >= list.length) { over = true; api.save(score, score + ' pts'); api.stage.innerHTML = `<div class="mini-card"><div class="mini-big">🅰️ ${score} PTS</div><div class="mini-q">All words restored!</div></div>`; return; }
      const w = list[idx], clue = w.replace(/[AEIOU]/g, '_');
      api.setScore(`SCORE: ${score}`); api.setInfo(`⏱️ ${left}s · ${idx + 1}/${list.length}`);
      api.stage.innerHTML = `<div class="mini-card"><div class="mini-sub">RESTORE THE MISSING VOWELS:</div><div class="mini-big" style="letter-spacing:5px;margin:10px 0">${clue}</div><div style="display:flex;gap:8px;justify-content:center"><input id="vw-in" class="mini-input" placeholder="Full word..." /><button id="vw-go" class="btn btn-gold">Submit</button><button id="vw-skip" class="btn btn-ghost">Skip</button></div></div>`;
      const inp = document.getElementById('vw-in'); inp.focus();
      const check = () => {
        if (over) return;
        if (inp.value.trim().toUpperCase() === w) { score += 50; Arcade.sfxWin(); idx++; render(); }
        else { Arcade.beep(220, 0.08, 'sawtooth'); inp.value = ''; inp.focus(); }
      };
      document.getElementById('vw-go').onclick = check;
      document.getElementById('vw-skip').onclick = () => { idx++; render(); };
      inp.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') check(); };
    };
    render();
  };

  // ==================== BOARD & LOGIC PUZZLES ====================
  E.tictactoe = (api) => {
    let b = Array(9).fill(''), wins = 0, over = false, msg = 'Your turn (X)';
    const W = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    const check = (g) => { for (const [a,c,d] of W) if (g[a] && g[a]===g[c] && g[a]===g[d]) return g[a]; return g.every(Boolean) ? 'D' : ''; };
    const render = () => {
      api.setScore(`WINS: ${wins}`); api.setInfo(msg);
      api.stage.innerHTML = `<div class="mini-grid" style="grid-template-columns:repeat(3,86px)">${b.map((v,i)=>`<button class="mini-btn" style="height:86px;font-size:32px;color:${v==='X'?'#38bdf8':'#f45b84'}" data-i="${i}">${v}</button>`).join('')}</div>${over?'<button class="btn btn-gold" id="ttt-n">Next Round</button>':''}`;
      if (over) { document.getElementById('ttt-n').onclick = () => { b = Array(9).fill(''); over = false; msg = 'Your turn (X)'; render(); }; return; }
      api.stage.querySelectorAll('[data-i]').forEach(btn => btn.onclick = () => {
        const i = Number(btn.dataset.i); if (b[i] || over) return;
        b[i] = 'X'; Arcade.beep(620, 0.04);
        let r = check(b);
        if (!r) {
          const empty = b.map((v,k)=>v?null:k).filter(v=>v!==null);
          const pick = empty.find(k => { b[k]='O'; const ok=check(b)==='O'; b[k]=''; return ok; })
            ?? empty.find(k => { b[k]='X'; const ok=check(b)==='X'; b[k]=''; return ok; })
            ?? (empty.includes(4) ? 4 : empty[Math.floor(Math.random()*empty.length)]);
          if (pick !== undefined) b[pick] = 'O';
          r = check(b);
        }
        if (r) {
          over = true;
          if (r === 'X') { wins++; msg = '🏆 YOU WIN!'; Arcade.sfxWin(); api.save(wins, wins + ' wins'); }
          else if (r === 'O') { msg = '🤖 AI WINS!'; Arcade.sfxLose(); }
          else msg = '🤝 DRAW!';
        }
        render();
      });
    };
    render();
  };

  E.connect4 = (api) => {
    const R = 6, C = 7;
    let g = Array.from({length:R}, () => Array(C).fill(0)), wins = 0, over = false, msg = 'Drop a RED disc!';
    const has4 = (p) => {
      for (let r=0;r<R;r++) for (let c=0;c<C;c++) for (const [dr,dc] of [[0,1],[1,0],[1,1],[1,-1]]) {
        let ok = true; for (let k=0;k<4;k++) if (g[r+dr*k]?.[c+dc*k] !== p) ok = false;
        if (ok) return true;
      }
      return false;
    };
    const drop = (c, p) => { for (let r=R-1;r>=0;r--) if (!g[r][c]) { g[r][c] = p; return true; } return false; };
    const render = () => {
      api.setScore(`WINS: ${wins}`); api.setInfo(msg);
      api.stage.innerHTML = `<div class="mini-grid" style="grid-template-columns:repeat(7,46px);background:#10203b;padding:10px;border-radius:12px">${g.flatMap((row,r)=>row.map((v,c)=>`<button data-c="${c}" style="width:46px;height:46px;border-radius:50%;border:2px solid #264268;background:${v===1?'#ef4444':(v===2?'#fde047':'#070f20')};cursor:pointer"></button>`)).join('')}</div>${over?'<button class="btn btn-gold" id="c4-n">Play Again</button>':''}`;
      if (over) { document.getElementById('c4-n').onclick = () => { g = Array.from({length:R},()=>Array(C).fill(0)); over = false; msg = 'Drop a RED disc!'; render(); }; return; }
      api.stage.querySelectorAll('[data-c]').forEach(b => b.onclick = () => {
        if (over || !drop(Number(b.dataset.c), 1)) return;
        Arcade.beep(520, 0.04);
        if (has4(1)) { over = true; wins++; msg = '🏆 YOU CONNECTED 4!'; Arcade.sfxWin(); api.save(wins, wins + ' wins'); render(); return; }
        const cols = [0,1,2,3,4,5,6].filter(c => g[0][c] === 0);
        if (cols.length) {
          drop(cols[Math.floor(Math.random()*cols.length)], 2);
          if (has4(2)) { over = true; msg = '🤖 AI CONNECTED 4!'; Arcade.sfxLose(); }
        } else { over = true; msg = '🤝 DRAW!'; }
        render();
      });
    };
    render();
  };

  E.lightsout = (api, cfg) => {
    const N = cfg.size || 5;
    let g = Array.from({length:N}, () => Array(N).fill(0)), moves = 0;
    const tog = (r, c) => [[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(([dr,dc]) => { if (g[r+dr]?.[c+dc] !== undefined) g[r+dr][c+dc] ^= 1; });
    for (let k = 0; k < 8; k++) tog(Math.floor(Math.random()*N), Math.floor(Math.random()*N));
    const render = () => {
      const left = g.flat().reduce((a,b)=>a+b, 0);
      api.setScore(`MOVES: ${moves}`); api.setInfo(`LIGHTS ON: ${left}`);
      api.stage.innerHTML = `<div class="mini-grid" style="grid-template-columns:repeat(${N},56px)">${g.flatMap((row,r)=>row.map((v,c)=>`<button data-r="${r}" data-c="${c}" style="width:56px;height:56px;border-radius:10px;border:2px solid ${v?'#fde047':'#1e3354'};background:${v?'#f59e0b':'#091326'};cursor:pointer;box-shadow:${v?'0 0 14px rgba(253,224,71,0.5)':'none'}"></button>`)).join('')}</div>`;
      if (left === 0) { const pts = Math.max(100, 1000 - moves * 25); Arcade.sfxWin(); api.save(pts, `${pts} pts (${moves} moves)`); api.setInfo('💡 ALL LIGHTS OUT!'); return; }
      api.stage.querySelectorAll('button').forEach(b => b.onclick = () => { tog(+b.dataset.r, +b.dataset.c); moves++; Arcade.beep(580, 0.03); render(); });
    };
    render();
  };

  E.slider15 = (api) => {
    let a = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,0], moves = 0;
    const swap = (i, j) => { [a[i], a[j]] = [a[j], a[i]]; };
    for (let k = 0; k < 80; k++) {
      const z = a.indexOf(0), r = Math.floor(z/4), c = z%4, nb = [];
      if (r>0) nb.push(z-4); if (r<3) nb.push(z+4); if (c>0) nb.push(z-1); if (c<3) nb.push(z+1);
      swap(z, nb[Math.floor(Math.random()*nb.length)]);
    }
    const render = () => {
      const solved = a.every((v, i) => v === (i === 15 ? 0 : i + 1));
      api.setScore(`MOVES: ${moves}`); api.setInfo(solved ? '🏆 SOLVED!' : 'SLIDE 1–15');
      api.stage.innerHTML = `<div class="mini-grid" style="grid-template-columns:repeat(4,68px)">${a.map((v,i)=>`<button class="mini-btn" data-i="${i}" style="height:68px;font-size:20px;visibility:${v?'visible':'hidden'}">${v}</button>`).join('')}</div>`;
      if (solved) { const pts = Math.max(100, 1500 - moves * 10); Arcade.sfxWin(); api.save(pts, `${pts} pts`); return; }
      api.stage.querySelectorAll('[data-i]').forEach(b => b.onclick = () => {
        const i = +b.dataset.i, z = a.indexOf(0);
        if (Math.abs(Math.floor(i/4)-Math.floor(z/4)) + Math.abs(i%4 - z%4) === 1) { swap(i, z); moves++; Arcade.beep(540, 0.03); render(); }
      });
    };
    render();
  };

  E.mastermind = (api) => {
    const COLS = ['#ef4444','#38bdf8','#4ade80','#fde047','#a855f7','#fb923c'];
    const secret = Array.from({length:4}, () => Math.floor(Math.random()*COLS.length));
    let cur = [0,1,2,3], hist = [], done = false;
    const render = () => {
      api.setScore(`TRIES: ${hist.length}/8`); api.setInfo('CRACK THE CODE');
      api.stage.innerHTML = `<div class="mini-card">
        <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:12px">${hist.map(h=>`<div style="display:flex;align-items:center;justify-content:center;gap:8px">${h.g.map(c=>`<span style="width:26px;height:26px;border-radius:50%;background:${COLS[c]};display:inline-block"></span>`).join('')}<span class="mono" style="font-size:12px;color:#fde047;margin-left:8px">🎯 ${h.ex} exact · 🟡 ${h.near} color</span></div>`).join('')}</div>
        ${done ? `<div class="mini-q">${hist[hist.length-1]?.ex===4 ? '🔓 CODE CRACKED!' : '🔒 OUT OF TRIES!'}</div>` : `
        <div style="display:flex;gap:10px;justify-content:center;margin-bottom:12px">${cur.map((c,i)=>`<button data-p="${i}" style="width:44px;height:44px;border-radius:50%;border:2px solid #fff;background:${COLS[c]};cursor:pointer"></button>`).join('')}</div>
        <button class="btn btn-gold" id="mm-sub">Submit Guess</button>`}
      </div>`;
      if (!done) {
        api.stage.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { cur[+b.dataset.p] = (cur[+b.dataset.p] + 1) % COLS.length; Arcade.beep(520, 0.03); render(); });
        document.getElementById('mm-sub').onclick = () => {
          let ex = 0, near = 0; const sUsed = [0,0,0,0], gUsed = [0,0,0,0];
          for (let i=0;i<4;i++) if (cur[i]===secret[i]) { ex++; sUsed[i]=gUsed[i]=1; }
          for (let i=0;i<4;i++) if (!gUsed[i]) for (let j=0;j<4;j++) if (!sUsed[j] && cur[i]===secret[j]) { near++; sUsed[j]=1; break; }
          hist.push({ g: cur.slice(), ex, near });
          if (ex === 4) { done = true; const pts = (9 - hist.length) * 150; Arcade.sfxWin(); api.save(pts, pts + ' pts'); }
          else if (hist.length >= 8) { done = true; Arcade.sfxLose(); }
          else Arcade.beep(420, 0.05);
          render();
        };
      }
    };
    render();
  };

  E.sudoku4 = (api) => {
    const SOL = [[1,2,3,4],[3,4,1,2],[2,1,4,3],[4,3,2,1]];
    const perm = shuf([1,2,3,4]);
    const ans = SOL.map(r => r.map(v => perm[v - 1]));
    const grid = ans.map(r => r.map(v => Math.random() < 0.45 ? v : 0));
    const fixed = grid.map(r => r.map(v => v !== 0));
    let moves = 0;
    const render = () => {
      const done = grid.every((r,ri) => r.every((v,ci) => v === ans[ri][ci]));
      api.setScore(`MOVES: ${moves}`); api.setInfo(done ? '🏆 SOLVED!' : 'CLICK TO CYCLE 1–4');
      api.stage.innerHTML = `<div class="mini-grid" style="grid-template-columns:repeat(4,62px)">${grid.flatMap((row,r)=>row.map((v,c)=>`<button class="mini-btn" data-r="${r}" data-c="${c}" style="height:62px;font-size:22px;color:${fixed[r][c]?'#fde047':'#38bdf8'};border-width:${c===1||r===1?'2px':'1.5px'}" ${fixed[r][c]?'disabled':''}>${v||''}</button>`)).join('')}</div>`;
      if (done) { const pts = Math.max(100, 1000 - moves * 15); Arcade.sfxWin(); api.save(pts, pts + ' pts'); return; }
      api.stage.querySelectorAll('button:not(:disabled)').forEach(b => b.onclick = () => {
        const r = +b.dataset.r, c = +b.dataset.c; grid[r][c] = (grid[r][c] % 4) + 1; moves++; Arcade.beep(580, 0.03); render();
      });
    };
    render();
  };

  E.memory = (api, cfg) => {
    const SETS = {
      emoji: ['🔥','⭐','⚡','💎','🎯','🚀','🌈','👑'],
      animals: ['🐼','🦁','🦊','🐸','🐙','🦋','🐬','🦄'],
      space: ['🪐','🌙','☄️','🛸','🚀','🌌','⭐','👽'],
      food: ['🍕','🍔','🍣','🍩','🌮','🍓','🥑','🍦']
    };
    const icons = shuf([...(SETS[cfg.set] || SETS.emoji), ...(SETS[cfg.set] || SETS.emoji)]);
    let open = [], matched = new Set(), moves = 0, lock = false, left = 60, over = false;
    api.setInterval(() => {
      if (over) return; left--; api.setInfo(`⏱️ ${left}s · PAIRS: ${matched.size/2}/8`);
      if (left <= 0) { over = true; Arcade.sfxLose(); api.stage.innerHTML = `<div class="mini-card"><div class="mini-big">⏱️ TIME UP!</div><div class="mini-q">Matched ${matched.size/2} / 8 pairs!</div></div>`; }
    }, 1000);
    const render = () => {
      if (over) return;
      api.setScore(`MOVES: ${moves}`); api.setInfo(`⏱️ ${left}s · PAIRS: ${matched.size/2}/8`);
      api.stage.innerHTML = `<div class="mini-grid" style="grid-template-columns:repeat(4,68px)">${icons.map((ic,i)=>{
        const show = matched.has(i) || open.includes(i);
        return `<button class="mini-btn" data-i="${i}" style="height:68px;font-size:28px;background:${matched.has(i)?'rgba(34,197,94,0.22)':'#10203b'}">${show ? ic : '❓'}</button>`;
      }).join('')}</div>`;
      if (matched.size === 16) { over = true; const pts = Math.max(100, 1200 + left * 10 - moves * 20); Arcade.sfxWin(); api.save(pts, `${pts} pts (${left}s left)`); return; }
      api.stage.querySelectorAll('[data-i]').forEach(b => b.onclick = () => {
        const i = +b.dataset.i; if (over || lock || matched.has(i) || open.includes(i)) return;
        open.push(i); Arcade.beep(560, 0.04); render();
        if (open.length === 2) {
          moves++; lock = true;
          const [a, c] = open;
          if (icons[a] === icons[c]) { matched.add(a); matched.add(c); open = []; lock = false; Arcade.beep(840, 0.06); render(); }
          else api.setTimeout(() => { open = []; lock = false; render(); }, 550);
        }
      });
    };
    render();
  };

  // ==================== MATH & BRAIN PUZZLES ====================
  E.math = (api, cfg) => {
    let score = 0, left = 60, over = false, ans = 0;
    const next = () => {
      let q = '';
      if (cfg.mode === 'mul') { const a = 2+Math.floor(Math.random()*14), b = 2+Math.floor(Math.random()*14); q = `${a} × ${b} = ?`; ans = a*b; }
      else if (cfg.mode === 'alg') { const x = 1+Math.floor(Math.random()*15), a = 2+Math.floor(Math.random()*7), b = 1+Math.floor(Math.random()*15); q = `${a}x + ${b} = ${a*x+b}  →  x = ?`; ans = x; }
      else { const a = 5+Math.floor(Math.random()*35), b = 2+Math.floor(Math.random()*25), op = ['+','-','×'][Math.floor(Math.random()*3)]; q = `${a} ${op} ${b} = ?`; ans = op==='+'?a+b:(op==='-'?a-b:a*b); }
      const opts = shuf([ans, ans+2, ans-2, ans+5].map((v,k) => k===0?v:(v===ans?v+3:v)));
      api.stage.innerHTML = `<div class="mini-card"><div class="mini-big" style="margin:12px 0">${q}</div><div class="mini-opts">${opts.map(o=>`<button class="mini-btn" data-v="${o}">${o}</button>`).join('')}</div></div>`;
      api.stage.querySelectorAll('.mini-btn').forEach(b => b.onclick = () => {
        if (over) return;
        if (Number(b.dataset.v) === ans) { score += 10; Arcade.beep(760, 0.04); } else Arcade.beep(220, 0.08, 'sawtooth');
        api.setScore(`SCORE: ${score}`); next();
      });
    };
    api.setInterval(() => {
      if (over) return; left--; api.setInfo(`⏱️ ${left}s`);
      if (left <= 0) { over = true; Arcade.sfxWin(); api.save(score, score + ' pts'); api.stage.innerHTML = `<div class="mini-card"><div class="mini-big">➕ ${score} PTS</div></div>`; }
    }, 1000);
    next();
  };

  E.prime = (api) => {
    const isP = (n) => { if (n<2) return false; for (let i=2;i*i<=n;i++) if (n%i===0) return false; return true; };
    let score = 0, left = 45, over = false, num = 7;
    const next = () => {
      num = 3 + Math.floor(Math.random() * 96);
      api.stage.innerHTML = `<div class="mini-card"><div class="mini-sub">IS THIS NUMBER PRIME?</div><div class="mini-big" style="font-size:52px;margin:12px 0">${num}</div><div class="mini-opts"><button class="mini-btn" id="p-yes">✅ PRIME</button><button class="mini-btn" id="p-no">❌ COMPOSITE</button></div></div>`;
      const pick = (v) => { if (over) return; if (v === isP(num)) { score += 10; Arcade.beep(780, 0.04); } else Arcade.beep(220, 0.08, 'sawtooth'); api.setScore(`SCORE: ${score}`); next(); };
      document.getElementById('p-yes').onclick = () => pick(true);
      document.getElementById('p-no').onclick = () => pick(false);
    };
    api.setInterval(() => {
      if (over) return; left--; api.setInfo(`⏱️ ${left}s`);
      if (left <= 0) { over = true; Arcade.sfxWin(); api.save(score, score + ' pts'); api.stage.innerHTML = `<div class="mini-card"><div class="mini-big">🔍 ${score} PTS</div></div>`; }
    }, 1000);
    next();
  };

  E.binary = (api) => {
    let score = 0, left = 60, over = false;
    const next = () => {
      const n = 1 + Math.floor(Math.random() * 31), bin = n.toString(2).padStart(5, '0');
      const opts = shuf([n, (n+3)%32||1, (n+7)%32||2, (n+12)%32||4]);
      api.stage.innerHTML = `<div class="mini-card"><div class="mini-sub">CONVERT BINARY TO DECIMAL:</div><div class="mini-big" style="letter-spacing:4px;margin:12px 0">${bin}</div><div class="mini-opts">${opts.map(o=>`<button class="mini-btn" data-v="${o}">${o}</button>`).join('')}</div></div>`;
      api.stage.querySelectorAll('.mini-btn').forEach(b => b.onclick = () => {
        if (over) return;
        if (+b.dataset.v === n) { score += 15; Arcade.beep(780, 0.05); } else Arcade.beep(220, 0.08, 'sawtooth');
        api.setScore(`SCORE: ${score}`); next();
      });
    };
    api.setInterval(() => {
      if (over) return; left--; api.setInfo(`⏱️ ${left}s`);
      if (left <= 0) { over = true; Arcade.sfxWin(); api.save(score, score + ' pts'); api.stage.innerHTML = `<div class="mini-card"><div class="mini-big">0️⃣ ${score} PTS</div></div>`; }
    }, 1000);
    next();
  };

  E.stroop = (api) => {
    const C = [['RED','#ef4444'],['BLUE','#38bdf8'],['GREEN','#22c55e'],['YELLOW','#fde047'],['PURPLE','#a855f7']];
    let score = 0, left = 35, over = false;
    const next = () => {
      const word = C[Math.floor(Math.random()*C.length)], ink = C[Math.floor(Math.random()*C.length)];
      api.stage.innerHTML = `<div class="mini-card"><div class="mini-sub">CLICK THE INK COLOR (NOT THE WORD!):</div><div class="mini-big" style="color:${ink[1]};font-size:44px;margin:14px 0">${word[0]}</div><div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">${C.map(c=>`<button class="mini-btn" data-v="${c[0]}" style="border-color:${c[1]}">${c[0]}</button>`).join('')}</div></div>`;
      api.stage.querySelectorAll('.mini-btn').forEach(b => b.onclick = () => {
        if (over) return;
        if (b.dataset.v === ink[0]) { score += 10; Arcade.beep(780, 0.04); } else Arcade.beep(220, 0.08, 'sawtooth');
        api.setScore(`SCORE: ${score}`); next();
      });
    };
    api.setInterval(() => {
      if (over) return; left--; api.setInfo(`⏱️ ${left}s`);
      if (left <= 0) { over = true; Arcade.sfxWin(); api.save(score, score + ' pts'); api.stage.innerHTML = `<div class="mini-card"><div class="mini-big">🎨 ${score} PTS</div></div>`; }
    }, 1000);
    next();
  };

  E.oddone = (api) => {
    let lvl = 1, over = false;
    const render = () => {
      const N = Math.min(6, 2 + Math.floor(lvl / 2));
      const h = Math.floor(Math.random() * 360), diff = Math.max(6, 28 - lvl * 2);
      const odd = Math.floor(Math.random() * N * N);
      api.setScore(`LEVEL: ${lvl}`); api.setInfo('SPOT THE ODD TILE');
      api.stage.innerHTML = `<div class="mini-grid" style="grid-template-columns:repeat(${N},${Math.floor(280/N)}px)">${Array.from({length:N*N},(_,i)=>`<button data-i="${i}" style="height:${Math.floor(280/N)}px;border-radius:8px;border:none;cursor:pointer;background:hsl(${h},75%,${i===odd?50+diff:50}%)"></button>`).join('')}</div>`;
      api.stage.querySelectorAll('button').forEach(b => b.onclick = () => {
        if (+b.dataset.i === odd) { lvl++; Arcade.beep(760, 0.05); api.save(lvl - 1, `Lvl ${lvl - 1}`); render(); }
        else { over = true; Arcade.sfxLose(); api.stage.innerHTML = `<div class="mini-card"><div class="mini-big">👁️ LVL ${lvl - 1}</div><div class="mini-q">Wrong tile!</div></div>`; }
      });
    };
    render();
  };

  E.chimp = (api) => {
    let count = 4, nextNum = 1, hidden = false, cells = [];
    const startRound = () => {
      nextNum = 1; hidden = false;
      const pos = shuf(Array.from({length:16}, (_,i)=>i)).slice(0, count);
      cells = Array(16).fill(0); pos.forEach((p, idx) => cells[p] = idx + 1);
      render();
    };
    const render = () => {
      api.setScore(`NUMBERS: ${count}`); api.setInfo(`CLICK ${nextNum}..${count}`);
      api.stage.innerHTML = `<div class="mini-grid" style="grid-template-columns:repeat(4,68px)">${cells.map((v,i)=>`<button class="mini-btn" data-i="${i}" style="height:68px;font-size:22px;visibility:${v?'visible':'hidden'};background:${hidden?'#2563eb':'#10203b'}">${hidden ? '' : v}</button>`).join('')}</div>`;
      api.stage.querySelectorAll('[data-i]').forEach(b => b.onclick = () => {
        const i = +b.dataset.i, v = cells[i];
        if (v === nextNum) {
          if (nextNum === 1) hidden = true;
          cells[i] = 0; nextNum++; Arcade.beep(660, 0.04);
          if (nextNum > count) { api.save(count, `${count} digits`); count = Math.min(12, count + 1); Arcade.sfxWin(); startRound(); }
          else render();
        } else { Arcade.sfxLose(); api.stage.innerHTML = `<div class="mini-card"><div class="mini-big">🐵 ${count - 1} MAX</div><div class="mini-q">Wrong square!</div></div>`; }
      });
    };
    startRound();
  };

  E.sequence = (api) => {
    let score = 0, streak = 0;
    const next = () => {
      const type = Math.floor(Math.random() * 3);
      let seq = [], ans = 0;
      if (type === 0) { const a = 2+Math.floor(Math.random()*10), d = 2+Math.floor(Math.random()*9); seq = [a,a+d,a+2*d,a+3*d]; ans = a+4*d; }
      else if (type === 1) { const a = 1+Math.floor(Math.random()*4), r = 2+Math.floor(Math.random()*2); seq = [a,a*r,a*r*r,a*r*r*r]; ans = a*r*r*r*r; }
      else { const a = 1+Math.floor(Math.random()*6); seq = [a, a+2, a+5, a+9]; ans = a+14; }
      const opts = shuf([ans, ans+2, ans-2, ans+6]);
      api.setScore(`SCORE: ${score}`); api.setInfo(`STREAK: ${streak}`);
      api.stage.innerHTML = `<div class="mini-card"><div class="mini-sub">WHAT NUMBER COMES NEXT?</div><div class="mini-big" style="margin:12px 0">${seq.join(', ')}, ?</div><div class="mini-opts">${opts.map(o=>`<button class="mini-btn" data-v="${o}">${o}</button>`).join('')}</div></div>`;
      api.stage.querySelectorAll('.mini-btn').forEach(b => b.onclick = () => {
        if (+b.dataset.v === ans) { score += 50; streak++; Arcade.sfxWin(); api.save(score, score + ' pts'); }
        else { streak = 0; Arcade.sfxLose(); }
        next();
      });
    };
    next();
  };

  E.hexguess = (api) => {
    const randHex = () => '#' + Math.floor(Math.random()*0xffffff).toString(16).padStart(6,'0').toUpperCase();
    let score = 0;
    const next = () => {
      const ans = randHex(), opts = shuf([ans, randHex(), randHex(), randHex()]);
      api.setScore(`SCORE: ${score}`); api.setInfo('MATCH THE HEX');
      api.stage.innerHTML = `<div class="mini-card"><div class="mini-big" style="margin:10px 0">${ans}</div><div class="mini-opts">${opts.map(c=>`<button data-c="${c}" style="height:64px;border-radius:10px;border:2px solid #fff;background:${c};cursor:pointer"></button>`).join('')}</div></div>`;
      api.stage.querySelectorAll('[data-c]').forEach(b => b.onclick = () => {
        if (b.dataset.c === ans) { score += 50; Arcade.sfxWin(); api.save(score, score + ' pts'); } else Arcade.sfxLose();
        next();
      });
    };
    next();
  };

  // ==================== CARD, DICE & REFLEX CLASSICS ====================
  E.blackjack = (api) => {
    const draw = () => Math.min(11, 2 + Math.floor(Math.random() * 10));
    const total = (h) => { let s = h.reduce((a,b)=>a+b,0), aces = h.filter(x=>x===11).length; while (s>21 && aces>0) { s-=10; aces--; } return s; };
    let p = [], d = [], chips = 100, done = false, msg = 'Hit or Stand?';
    const deal = () => { p = [draw(), draw()]; d = [draw(), draw()]; done = false; msg = 'Hit or Stand?'; render(); };
    const render = () => {
      api.setScore(`CHIPS: $${chips}`); api.setInfo(msg);
      api.stage.innerHTML = `<div class="mini-card">
        <div class="mini-sub">DEALER (${done ? total(d) : d[0] + ' + ?'})</div>
        <div class="mini-big" style="font-size:26px;margin:6px 0">${done ? d.join(' · ') : d[0] + ' · ❓'}</div>
        <div class="mini-sub" style="margin-top:12px">YOUR HAND (${total(p)})</div>
        <div class="mini-big" style="font-size:28px;color:#38bdf8;margin:6px 0">${p.join(' · ')}</div>
        <div style="display:flex;gap:10px;justify-content:center;margin-top:14px">
          ${done ? `<button class="btn btn-gold" id="bj-d">Deal Next</button>` : `<button class="btn btn-cyan" id="bj-h">Hit +</button><button class="btn btn-primary" id="bj-s">Stand</button>`}
        </div>
      </div>`;
      if (done) { document.getElementById('bj-d').onclick = deal; return; }
      document.getElementById('bj-h').onclick = () => {
        p.push(draw()); Arcade.beep(560, 0.04);
        if (total(p) > 21) { done = true; chips = Math.max(0, chips - 25); msg = '💥 BUST! (-$25)'; Arcade.sfxLose(); }
        render();
      };
      document.getElementById('bj-s').onclick = () => {
        while (total(d) < 17) d.push(draw());
        done = true;
        const pt = total(p), dt = total(d);
        if (dt > 21 || pt > dt) { chips += 25; msg = '🏆 YOU WIN! (+$25)'; Arcade.sfxWin(); api.save(chips, '$' + chips); }
        else if (pt === dt) { msg = '🤝 PUSH (TIE)'; }
        else { chips = Math.max(0, chips - 25); msg = '🤖 DEALER WINS (-$25)'; Arcade.sfxLose(); }
        render();
      };
    };
    deal();
  };

  E.highlow = (api) => {
    const NAMES = ['','','2','3','4','5','6','7','8','9','10','J','Q','K','A'];
    let cur = 2 + Math.floor(Math.random()*13), streak = 0;
    const render = () => {
      api.setScore(`STREAK: ${streak}`); api.setInfo('HIGHER OR LOWER?');
      api.stage.innerHTML = `<div class="mini-card"><div class="mini-big" style="font-size:56px;margin:12px 0">🂠 ${NAMES[cur]}</div><div class="mini-opts"><button class="mini-btn" id="hl-hi">⬆️ HIGHER</button><button class="mini-btn" id="hl-lo">⬇️ LOWER</button></div></div>`;
      const go = (hi) => {
        const nxt = 2 + Math.floor(Math.random()*13);
        const ok = hi ? nxt >= cur : nxt <= cur;
        cur = nxt;
        if (ok) { streak++; Arcade.sfxWin(); api.save(streak, streak + ' streak'); }
        else { streak = 0; Arcade.sfxLose(); }
        render();
      };
      document.getElementById('hl-hi').onclick = () => go(true);
      document.getElementById('hl-lo').onclick = () => go(false);
    };
    render();
  };

  E.rps = (api) => {
    const M = ['✊ Rock','✋ Paper','✌️ Scissors'];
    let wins = 0, msg = 'Make your move!';
    const render = () => {
      api.setScore(`WINS: ${wins}`); api.setInfo(msg);
      api.stage.innerHTML = `<div class="mini-card"><div class="mini-q">${msg}</div><div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">${M.map((m,i)=>`<button class="mini-btn" data-i="${i}">${m}</button>`).join('')}</div></div>`;
      api.stage.querySelectorAll('[data-i]').forEach(b => b.onclick = () => {
        const p = +b.dataset.i, a = Math.floor(Math.random()*3);
        if (p === a) msg = `🤝 Tie! Both picked ${M[p]}`;
        else if ((p+2)%3 === a) { wins++; msg = `🏆 You win! ${M[p]} beats ${M[a]}`; Arcade.sfxWin(); api.save(wins, wins + ' wins'); }
        else { msg = `💀 AI wins! ${M[a]} beats ${M[p]}`; Arcade.sfxLose(); }
        render();
      });
    };
    render();
  };

  E.pigdice = (api) => {
    let bank = 0, turn = 0, last = 6;
    const render = () => {
      api.setScore(`BANK: ${bank}`); api.setInfo(`TURN POT: ${turn}`);
      api.stage.innerHTML = `<div class="mini-card"><div class="mini-big" style="font-size:52px;margin:10px 0">🎲 ${last}</div><div class="mini-sub" style="margin-bottom:14px">Roll to build your pot — roll a 1 and lose the turn pot!</div><div style="display:flex;gap:10px;justify-content:center"><button class="btn btn-gold" id="pg-r">🎲 Roll Dice</button><button class="btn btn-cyan" id="pg-b">💰 Bank +${turn}</button></div></div>`;
      document.getElementById('pg-r').onclick = () => {
        last = 1 + Math.floor(Math.random()*6);
        if (last === 1) { turn = 0; Arcade.sfxLose(); } else { turn += last; Arcade.beep(620, 0.05); }
        render();
      };
      document.getElementById('pg-b').onclick = () => { bank += turn; turn = 0; Arcade.sfxWin(); api.save(bank, bank + ' pts'); render(); };
    };
    render();
  };

  E.shell = (api) => {
    let ball = Math.floor(Math.random()*3), streak = 0, shuffling = false, msg = 'Watch the ball...';
    const render = () => {
      api.setScore(`STREAK: ${streak}`); api.setInfo(msg);
      api.stage.innerHTML = `<div class="mini-card"><div class="mini-q">${msg}</div><div style="display:flex;gap:20px;justify-content:center">${[0,1,2].map(i=>`<button class="mini-btn" data-i="${i}" style="font-size:38px;padding:18px 24px">🥤</button>`).join('')}</div></div>`;
      api.stage.querySelectorAll('[data-i]').forEach(b => b.onclick = () => {
        if (shuffling) return;
        if (+b.dataset.i === ball) { streak++; msg = '🪙 FOUND IT! Shuffling again...'; Arcade.sfxWin(); api.save(streak, streak + ' streak'); }
        else { streak = 0; msg = `❌ It was under Cup #${ball + 1}!`; Arcade.sfxLose(); }
        ball = Math.floor(Math.random()*3); render();
      });
    };
    render();
  };

  E.coinflip = (api) => {
    let streak = 0, msg = 'Call Heads or Tails!';
    const render = () => {
      api.setScore(`STREAK: ${streak}`); api.setInfo(msg);
      api.stage.innerHTML = `<div class="mini-card"><div class="mini-big" style="font-size:48px;margin:10px 0">🪙</div><div class="mini-q">${msg}</div><div class="mini-opts"><button class="mini-btn" id="cf-h">HEADS</button><button class="mini-btn" id="cf-t">TAILS</button></div></div>`;
      const flip = (call) => {
        const res = Math.random() < 0.5 ? 'HEADS' : 'TAILS';
        if (call === res) { streak++; msg = `✅ ${res}! Streak: ${streak}`; Arcade.sfxWin(); api.save(streak, streak + ' streak'); }
        else { streak = 0; msg = `❌ Landed ${res}! Streak reset.`; Arcade.sfxLose(); }
        render();
      };
      document.getElementById('cf-h').onclick = () => flip('HEADS');
      document.getElementById('cf-t').onclick = () => flip('TAILS');
    };
    render();
  };

  E.cps = (api, cfg) => {
    let clicks = 0, left = cfg.secs || 10, started = false, over = false;
    const tap = () => {
      if (over) return;
      if (!started) {
        started = true;
        api.setInterval(() => {
          left = Math.max(0, +(left - 0.1).toFixed(1));
          api.setInfo(`⏱️ ${left.toFixed(1)}s`);
          if (left <= 0 && !over) { over = true; const cps = +(clicks / (cfg.secs || 10)).toFixed(1); Arcade.sfxWin(); api.save(clicks, `${cps} CPS (${clicks})`); render(); }
        }, 100);
      }
      clicks++; api.setScore(`TAPS: ${clicks}`); Arcade.beep(520 + (clicks%8)*35, 0.02, 'triangle', 0.05);
      const cnt = document.getElementById('cps-cnt'); if (cnt) cnt.textContent = clicks;
    };
    if (cfg.keyMode) api.addKey(e => { if (!e.repeat && e.code === 'Space') { e.preventDefault(); tap(); } });
    const render = () => {
      api.stage.innerHTML = `<div class="mini-card"><div class="mini-big" id="cps-cnt" style="font-size:56px;margin:12px 0">${clicks}</div><button class="btn btn-gold" id="cps-btn" style="padding:20px 36px;font-size:16px">${over ? `DONE! ${(clicks/(cfg.secs||10)).toFixed(1)} CPS` : (cfg.keyMode ? 'MASH SPACEBAR OR CLICK!' : 'CLICK AS FAST AS YOU CAN!')}</button></div>`;
      document.getElementById('cps-btn').onclick = tap;
    };
    render();
  };

  E.piano = (api) => {
    let rows = Array.from({length:4}, () => Math.floor(Math.random()*4)), score = 0, over = false;
    const KEYS = ['d','f','j','k'];
    const press = (col) => {
      if (over) return;
      if (col === rows[3]) {
        score++; rows.pop(); rows.unshift(Math.floor(Math.random()*4));
        Arcade.beep([523,587,659,784][col], 0.06); api.save(score, score + ' notes'); render();
      } else { over = true; Arcade.sfxLose(); render(); }
    };
    api.addKey(e => { const i = KEYS.indexOf(e.key.toLowerCase()); if (i >= 0) { e.preventDefault(); press(i); } });
    const render = () => {
      api.setScore(`NOTES: ${score}`); api.setInfo(over ? 'MISSED!' : 'D · F · J · K');
      api.stage.innerHTML = `<div class="mini-grid" style="grid-template-columns:repeat(4,72px)">${rows.flatMap((black,r)=>[0,1,2,3].map(c=>`<button data-r="${r}" data-c="${c}" style="height:64px;border-radius:8px;border:1.5px solid #264268;background:${c===black?(r===3?'#38bdf8':'#0f172a'):'#1e293b'};color:#fff;font-weight:800;cursor:pointer">${r===3?KEYS[c].toUpperCase():''}</button>`)).join('')}</div>`;
      api.stage.querySelectorAll('[data-r="3"]').forEach(b => b.onclick = () => press(+b.dataset.c));
    };
    render();
  };

  E.whack = (api, cfg) => {
    let score = 0, left = 30, active = -1, kind = 'good', over = false;
    const render = () => {
      api.setScore(`SCORE: ${score}`); api.setInfo(`⏱️ ${left}s`);
      api.stage.innerHTML = `<div class="mini-grid" style="grid-template-columns:repeat(3,88px)">${Array.from({length:9},(_,i)=>`<button class="mini-btn" data-i="${i}" style="height:88px;font-size:34px">${i===active?(kind==='bad'?cfg.bad:(kind==='bonus'?cfg.bonus:cfg.good)):''}</button>`).join('')}</div>`;
      api.stage.querySelectorAll('[data-i]').forEach(b => b.onclick = () => {
        if (over || +b.dataset.i !== active) return;
        if (kind === 'bad') { score = Math.max(0, score - 15); Arcade.sfxLose(); }
        else { score += kind === 'bonus' ? 25 : 10; Arcade.beep(780, 0.05); }
        active = -1; render();
      });
    };
    api.setInterval(() => {
      if (over) return;
      active = Math.floor(Math.random() * 9);
      const r = Math.random(); kind = r < 0.2 ? 'bad' : (r < 0.35 ? 'bonus' : 'good');
      render();
    }, 620);
    api.setInterval(() => {
      if (over) return; left--;
      if (left <= 0) { over = true; active = -1; Arcade.sfxWin(); api.save(score, score + ' pts'); }
      render();
    }, 1000);
    render();
  };

  E.schulte = (api) => {
    const nums = shuf(Array.from({length:25}, (_,i)=>i+1));
    let next = 1, t0 = performance.now(), done = false;
    const render = () => {
      api.setScore(`NEXT: ${done ? 'DONE' : next}`); api.setInfo('1 → 25 SPRINT');
      api.stage.innerHTML = `<div class="mini-grid" style="grid-template-columns:repeat(5,56px)">${nums.map(n=>`<button class="mini-btn" data-n="${n}" style="height:56px;font-size:17px;opacity:${n<next?0.2:1}">${n}</button>`).join('')}</div>`;
      api.stage.querySelectorAll('[data-n]').forEach(b => b.onclick = () => {
        if (+b.dataset.n === next) {
          next++; Arcade.beep(620 + next*15, 0.03);
          if (next > 25) { done = true; const sec = +((performance.now()-t0)/1000).toFixed(2); const pts = Math.max(100, Math.round(2000 - sec * 35)); Arcade.sfxWin(); api.save(pts, `${sec}s (${pts} pts)`); }
          render();
        }
      });
    };
    render();
  };

  E.stopclock = (api) => {
    let target = 5.0, running = false, t0 = 0, wins = 0, lastMatch = null;
    const BOTS = [
      { name: '🤖 ChronoBot',   spread: 0.035 },
      { name: '⚡ TimeNinja',   spread: 0.055 },
      { name: '🧙 ClockWizard', spread: 0.080 },
      { name: '🏎️ TurboTick',   spread: 0.110 },
      { name: '🎯 PulsePro',    spread: 0.140 }
    ];

    // Authentic Slanted Neon-Green 7-Segment LED Display (MM:SS:CS)
    const SEG_MAP = {
      '0':[1,1,1,1,1,1,0], '1':[0,1,1,0,0,0,0], '2':[1,1,0,1,1,0,1], '3':[1,1,1,1,0,0,1],
      '4':[0,1,1,0,0,1,1], '5':[1,0,1,1,0,1,1], '6':[1,0,1,1,1,1,1], '7':[1,1,1,0,0,0,0],
      '8':[1,1,1,1,1,1,1], '9':[1,1,1,1,0,1,1], '-':[0,0,0,0,0,0,1], ' ':[0,0,0,0,0,0,0]
    };
    function fmtLed(sec) {
      const totCs = Math.max(0, Math.round(sec * 100));
      const mm = Math.floor(totCs / 6000);
      const ss = Math.floor((totCs % 6000) / 100);
      const cs = totCs % 100;
      return `${String(mm).padStart(2,'0')}:${String(ss).padStart(2,'0')}:${String(cs).padStart(2,'0')}`;
    }
    function buildLedSvg(str, isBlind) {
      const lit = isBlind ? '#16a34a' : '#2bff88';
      const off = '#0d1f16';
      const glow = isBlind ? 'url(#ledGlowDim)' : 'url(#ledGlow)';
      let x = 18, body = '';
      for (const ch of str) {
        if (ch === ':') {
          const cCol = isBlind ? '#2bff88' : '#e2ffe8';
          body += `<circle cx="${x + 7}" cy="34" r="3.6" fill="${cCol}" filter="${glow}" /><circle cx="${x + 7}" cy="60" r="3.6" fill="${cCol}" filter="${glow}" />`;
          x += 18; continue;
        }
        const s = SEG_MAP[ch] || SEG_MAP[' '];
        const segs = [
          [x+5, 10, 26, 6],   // top
          [x+31, 15, 6, 26],  // top-right
          [x+31, 47, 6, 26],  // bot-right
          [x+5, 73, 26, 6],   // bottom
          [x, 47, 6, 26],     // bot-left
          [x, 15, 6, 26],     // top-left
          [x+5, 41, 26, 6]    // middle
        ];
        segs.forEach(([sx, sy, sw, sh], k) => {
          body += `<rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="3" fill="${s[k] ? lit : off}" ${s[k] ? `filter="${glow}"` : ''} />`;
        });
        x += 44;
      }
      return `<svg viewBox="0 0 330 92" style="width:100%;max-width:360px;display:block;margin:8px auto;background:#050a08;border:3px solid #2a3330;border-radius:10px;box-shadow:inset 0 0 22px rgba(0,0,0,0.9),0 6px 20px rgba(0,0,0,0.5)">
        <defs>
          <filter id="ledGlow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
          <filter id="ledGlowDim" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        <g transform="skewX(-8) translate(10,0)">${body}</g>
      </svg>`;
    }

    const startOrStop = () => {
      if (!running) {
        const inp = document.getElementById('sc-target');
        const val = parseFloat(inp ? inp.value : target);
        target = Number.isFinite(val) ? Math.max(1, Math.min(120, Math.round(val * 100) / 100)) : 5.0;
        running = true;
        t0 = performance.now();
        lastMatch = null;
        Arcade.beep(660, 0.06);
        render();
      } else {
        running = false;
        const el = (performance.now() - t0) / 1000;
        const err = Math.abs(target - el);
        const relErr = err / Math.max(1, target);
        const pts = Math.max(0, Math.round(1000 * Math.max(0, 1 - relErr * 2.5)));

        const entries = [{ name: '⭐ YOU', time: el, err, isMe: true }];
        BOTS.forEach(b => {
          const offset = (Math.random() * 2 - 1) * target * b.spread;
          const bt = Math.max(0.1, target + offset);
          entries.push({ name: b.name, time: bt, err: Math.abs(target - bt), isMe: false });
        });
        entries.sort((a, b) => a.err - b.err);
        const place = entries.findIndex(e => e.isMe) + 1;
        if (place === 1) { wins++; Arcade.sfxWin(); } else { Arcade.beep(440, 0.08); }

        lastMatch = { el, err, pts, place, entries };
        api.setScore(`SCORE: ${pts} · WINS: ${wins}`);
        api.setInfo(`TARGET: ${fmtLed(target)} · #${place}/6`);
        render();
      }
    };

    api.addKey(e => {
      if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
      if (!e.repeat && e.code === 'Space') { e.preventDefault(); startOrStop(); }
    });

    const render = () => {
      api.setHint('Type any target seconds, press the big green buzzer button (or Space) to start the BLIND clock, and press again to stop!');
      const presets = [3, 5, 10, 15, 30];
      const ledStr = running ? '--:--:--' : (lastMatch ? fmtLed(lastMatch.el) : '00:00:00');

      let resultsHtml = '';
      if (lastMatch) {
        const medal = lastMatch.place === 1 ? '🥇 1ST PLACE!' : (lastMatch.place === 2 ? '🥈 2ND PLACE!' : (lastMatch.place === 3 ? '🥉 3RD PLACE!' : `#${lastMatch.place} OF 6`));
        resultsHtml = `
          <div style="margin-top:14px;text-align:left;background:#071021;border:1.5px solid #264268;border-radius:10px;padding:10px 12px">
            <div class="mono" style="font-size:12px;font-weight:800;color:#2bff88;text-align:center;margin-bottom:8px">
              ${medal} · STOPPED AT ${fmtLed(lastMatch.el)} (OFF BY ±${lastMatch.err.toFixed(2)}s · TARGET ${target.toFixed(2)}s)
            </div>
            ${lastMatch.entries.map((e, idx) => `
              <div class="mono" style="display:flex;justify-content:space-between;padding:4px 8px;border-radius:6px;font-size:11.5px;${e.isMe ? 'background:rgba(43,255,136,0.14);color:#2bff88;font-weight:800;' : 'color:#cbd5e1;'}">
                <span>${idx===0?'🥇':idx===1?'🥈':idx===2?'🥉':'#'+(idx+1)} ${e.name}</span>
                <span>${fmtLed(e.time)} (±${e.err.toFixed(2)}s)</span>
              </div>
            `).join('')}
          </div>
        `;
      }

      api.stage.innerHTML = `<div class="mini-card">
        <div class="mini-sub">TARGET TIME (SECONDS):</div>
        <div style="display:flex;gap:6px;justify-content:center;align-items:center;flex-wrap:wrap;margin:8px 0 10px">
          <input type="number" id="sc-target" class="mini-input" min="1" max="120" step="0.5" value="${target}" style="width:90px;padding:7px 10px;font-size:14px" ${running ? 'disabled' : ''} />
          ${presets.map(p => `<button type="button" class="mini-btn sc-pre" data-p="${p}" style="padding:6px 10px;font-size:11.5px;${target===p?'border-color:#2bff88;color:#2bff88;':''}" ${running ? 'disabled' : ''}>${p}s</button>`).join('')}
        </div>

        ${buildLedSvg(ledStr, running)}
        <div class="mono" style="font-size:11px;color:${running ? '#2bff88' : '#94a3b8'};margin-bottom:14px">
          ${running ? '● BLIND TIMER RUNNING — PRESS THE GREEN BUTTON TO STOP!' : `READY FOR ${target.toFixed(2)}s CHALLENGE`}
        </div>

        <!-- 3D Glowing Emerald-Green Arcade Dome Buzzer Button -->
        <div style="display:flex;justify-content:center;padding:8px 0 10px">
          <button type="button" id="sc-b" aria-label="${running ? 'Stop Timer' : 'Start Timer'}" style="
            position:relative; width:156px; height:84px; border:none; background:none; cursor:pointer; padding:0; outline:none;
          ">
            <span style="
              position:absolute; inset:20px 2px 0 2px; border-radius:50%;
              background:linear-gradient(180deg, #1b2421 0%, #090e0c 100%);
              border:2px solid #2b3833;
              box-shadow:0 10px 22px rgba(0,0,0,0.7), inset 0 -4px 8px rgba(0,0,0,0.8);
              display:block;
            "></span>
            <span id="sc-dome" style="
              position:absolute; left:10px; right:10px; top:${running ? '10px' : '4px'}; height:58px; border-radius:50%;
              background:radial-gradient(ellipse at 48% 36%, #a7ffcb 0%, #2bff88 42%, #0fb85c 82%, #086e36 100%);
              border:2px solid #5cff9d;
              box-shadow:0 0 ${running ? '34px' : '22px'} rgba(43,255,136,0.75), 0 ${running ? '4px' : '10px'} 0 #0a4d28, inset 0 4px 10px rgba(255,255,255,0.55);
              display:flex; align-items:center; justify-content:center;
              font-family:var(--font-mono); font-size:12px; font-weight:900; color:#042412; letter-spacing:0.08em;
              transition:top 0.08s ease, box-shadow 0.08s ease;
            ">${running ? 'STOP' : 'START'}</span>
          </button>
        </div>

        ${resultsHtml}
      </div>`;

      const domeBtn = document.getElementById('sc-b');
      domeBtn.onpointerdown = () => {
        const d = document.getElementById('sc-dome');
        if (d) d.style.top = '12px';
      };
      domeBtn.onclick = startOrStop;

      const inp = document.getElementById('sc-target');
      if (inp) {
        inp.addEventListener('keydown', e => e.stopPropagation());
        inp.addEventListener('change', () => {
          const v = parseFloat(inp.value);
          if (Number.isFinite(v)) { target = Math.max(1, Math.min(120, Math.round(v * 100) / 100)); render(); }
        });
      }
      api.stage.querySelectorAll('.sc-pre').forEach(b => b.onclick = () => {
        if (running) return;
        target = Number(b.dataset.p);
        Arcade.beep(580, 0.04);
        render();
      });
    };
    render();
  };

  E.colortap = (api) => {
    const C = [['RED','#ef4444'],['BLUE','#38bdf8'],['GREEN','#22c55e'],['GOLD','#fde047']];
    let score = 0, left = 30, over = false;
    const next = () => {
      const target = C[Math.floor(Math.random()*4)], tiles = Array.from({length:9}, () => C[Math.floor(Math.random()*4)]);
      tiles[Math.floor(Math.random()*9)] = target;
      api.stage.innerHTML = `<div class="mini-card"><div class="mini-sub">TAP: <strong style="color:${target[1]}">${target[0]}</strong></div><div class="mini-grid" style="grid-template-columns:repeat(3,72px);margin-top:10px">${tiles.map((c,i)=>`<button data-c="${c[0]}" style="height:72px;border-radius:10px;border:none;background:${c[1]};cursor:pointer"></button>`).join('')}</div></div>`;
      api.stage.querySelectorAll('[data-c]').forEach(b => b.onclick = () => {
        if (over) return;
        if (b.dataset.c === target[0]) { score += 10; Arcade.beep(760, 0.04); } else Arcade.beep(220, 0.08, 'sawtooth');
        api.setScore(`SCORE: ${score}`); next();
      });
    };
    api.setInterval(() => {
      if (over) return; left--; api.setInfo(`⏱️ ${left}s`);
      if (left <= 0) { over = true; Arcade.sfxWin(); api.save(score, score + ' pts'); api.stage.innerHTML = `<div class="mini-card"><div class="mini-big">🟢 ${score} PTS</div></div>`; }
    }, 1000);
    next();
  };

  E.arrowblitz = (api) => {
    const A = [['ArrowUp','⬆️'],['ArrowDown','⬇️'],['ArrowLeft','⬅️'],['ArrowRight','➡️']];
    let score = 0, left = 30, over = false, cur = A[0];
    const next = () => {
      cur = A[Math.floor(Math.random()*4)];
      api.stage.innerHTML = `<div class="mini-card"><div class="mini-sub">PRESS THIS ARROW KEY!</div><div style="font-size:74px;margin:10px 0">${cur[1]}</div><div style="display:flex;gap:8px;justify-content:center">${A.map(a=>`<button class="mini-btn" data-k="${a[0]}">${a[1]}</button>`).join('')}</div></div>`;
      api.stage.querySelectorAll('[data-k]').forEach(b => b.onclick = () => check(b.dataset.k));
    };
    const check = (k) => {
      if (over) return;
      if (k === cur[0]) { score += 10; Arcade.beep(780, 0.04); } else Arcade.beep(220, 0.08, 'sawtooth');
      api.setScore(`SCORE: ${score}`); next();
    };
    api.addKey(e => { if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)) { e.preventDefault(); check(e.key); } });
    api.setInterval(() => {
      if (over) return; left--; api.setInfo(`⏱️ ${left}s`);
      if (left <= 0) { over = true; Arcade.sfxWin(); api.save(score, score + ' pts'); api.stage.innerHTML = `<div class="mini-card"><div class="mini-big">⬆️ ${score} PTS</div></div>`; }
    }, 1000);
    next();
  };

  E.bignum = (api) => {
    let score = 0, left = 30, over = false;
    const mk = () => { const a = 4+Math.floor(Math.random()*25), b = 2+Math.floor(Math.random()*15); return Math.random()<0.5 ? [`${a} + ${b}`, a+b] : [`${a} × 2`, a*2]; };
    const next = () => {
      const L = mk(), R = mk();
      api.stage.innerHTML = `<div class="mini-card"><div class="mini-sub">WHICH SIDE IS BIGGER?</div><div class="mini-opts" style="margin-top:14px"><button class="mini-btn" style="font-size:22px;padding:24px" id="bn-l">${L[0]}</button><button class="mini-btn" style="font-size:22px;padding:24px" id="bn-r">${R[0]}</button></div></div>`;
      const pick = (isL) => { if (over) return; if (isL ? L[1] >= R[1] : R[1] >= L[1]) { score += 10; Arcade.beep(780, 0.04); } else Arcade.beep(220, 0.08, 'sawtooth'); api.setScore(`SCORE: ${score}`); next(); };
      document.getElementById('bn-l').onclick = () => pick(true);
      document.getElementById('bn-r').onclick = () => pick(false);
    };
    api.setInterval(() => {
      if (over) return; left--; api.setInfo(`⏱️ ${left}s`);
      if (left <= 0) { over = true; Arcade.sfxWin(); api.save(score, score + ' pts'); api.stage.innerHTML = `<div class="mini-card"><div class="mini-big">⚖️ ${score} PTS</div></div>`; }
    }, 1000);
    next();
  };

  E.azsprint = (api) => {
    const AZ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let i = 0, t0 = 0, done = false;
    const render = () => {
      api.setScore(`PROGRESS: ${i}/26`); api.setInfo(done ? 'COMPLETE!' : `TYPE: ${AZ[i]}`);
      api.stage.innerHTML = `<div class="mini-card"><div class="mini-sub">TYPE A → Z IN ORDER AS FAST AS POSSIBLE!</div><div class="mini-big" style="font-size:64px;margin:12px 0">${done ? '🏆 DONE!' : AZ[i]}</div><div class="mono" style="color:#4ade80;letter-spacing:3px">${AZ.slice(0, i)}</div></div>`;
    };
    api.addKey(e => {
      if (done) return;
      if (e.key.toUpperCase() === AZ[i]) {
        if (i === 0) t0 = performance.now();
        i++; Arcade.beep(520 + i*18, 0.03);
        if (i >= 26) { done = true; const sec = +((performance.now()-t0)/1000).toFixed(2); const pts = Math.max(100, Math.round(1500 - sec * 60)); Arcade.sfxWin(); api.save(pts, `${sec}s`); }
        render();
      }
    });
    render();
  };

  E.digitspan = (api) => {
    let len = 4, code = '';
    const start = () => {
      code = Array.from({length:len}, () => Math.floor(Math.random()*10)).join('');
      api.setScore(`DIGITS: ${len}`); api.setInfo('MEMORIZE!');
      api.stage.innerHTML = `<div class="mini-card"><div class="mini-sub">MEMORIZE THIS NUMBER:</div><div class="mini-big" style="letter-spacing:6px;margin:14px 0">${code}</div></div>`;
      api.setTimeout(() => {
        api.setInfo('TYPE IT BACK!');
        api.stage.innerHTML = `<div class="mini-card"><div class="mini-sub">TYPE THE ${len}-DIGIT NUMBER:</div><div style="display:flex;gap:8px;justify-content:center;margin-top:12px"><input id="ds-in" class="mini-input" inputmode="numeric" /><button id="ds-go" class="btn btn-gold">Check</button></div></div>`;
        const inp = document.getElementById('ds-in'); inp.focus();
        const check = () => {
          if (inp.value.trim() === code) { api.save(len, `${len} digits`); len++; Arcade.sfxWin(); start(); }
          else { Arcade.sfxLose(); api.stage.innerHTML = `<div class="mini-card"><div class="mini-big">🧠 ${len - 1} DIGITS</div><div class="mini-q">It was ${code}</div></div>`; }
        };
        document.getElementById('ds-go').onclick = check;
        inp.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') check(); };
      }, 1500 + len * 260);
    };
    start();
  };

  return E;
})();
