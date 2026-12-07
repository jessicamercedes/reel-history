/*
  Period Screen Timeline: data file
  ---------------------------------
  To add a title, copy one block in TITLES and edit it. Fields:
    id        short unique slug (letters, numbers, hyphens)
    title     display title
    format    "Series" or "Movie"
    released  years it came out, as text
    network   where it originally premiered ("Cinema" for theatrical films)
    start/end years depicted on screen (numbers). Cards are placed at `start`.
              Use negative numbers before year 1: -3000 is 3000 BCE, -4.54e9 is 4.54 billion years ago.
    depicted  optional label shown instead of "start–end" (e.g. "c. 1797")
    tier      "accurate" | "mixed" | "fiction"
    genres    any of GENRES below
    regions   where the story takes place
    figures   real historical people who appear (used for connections)
    note      one or two sentences: real history vs. fiction
    era       optional era id, for when eras overlap in time (e.g. "egypt" vs "bronze").
              Without it, a title goes in the narrowest era containing its start year.

  To add a world history marker, add a line to EVENTS.
  Eras (the time period filter and section headers) live in ERAS.
*/
window.TIMELINE_DATA = {
  TIERS: {
    accurate: { label: "Historically accurate", short: "Accurate", desc: "Real people and events, told close to the record." },
    mixed:    { label: "Mixed", short: "Mixed", desc: "Real history with invented characters, plots or big liberties." },
    fiction:  { label: "Non-historically accurate", short: "Fiction", desc: "Fiction or a loose reimagining. Fun, not a history lesson." }
  },

  ERAS: [
    { id: "cosmos",    label: "Birth of the universe and Earth", from: -13.8e9, to: -539e6 },
    { id: "stone",     label: "Early humans and the cave age", from: -4e6, to: -9701 },
    { id: "farms",     label: "First farms and cities", from: -9700, to: -3101 },
    { id: "egypt",     label: "Ancient Egypt", from: -3100, to: -30 },
    { id: "bronze",    label: "Bronze Age and Troy", from: -1600, to: -1100 },
    { id: "greece",    label: "Ancient Greece", from: -800, to: -146 },
    { id: "asia",      label: "Ancient China and India", from: -2600, to: 220 },
    { id: "nwei",      label: "China's Northern and Southern dynasties", from: 386, to: 589 },
    { id: "tudor",     label: "Tudor & Renaissance", from: 1500, to: 1602 },
    { id: "stuart",    label: "Baroque & Stuart age", from: 1603, to: 1713 },
    { id: "georgian",  label: "Georgian & Revolutions", from: 1714, to: 1810 },
    { id: "regency",   label: "Regency", from: 1811, to: 1836 },
    { id: "victorian", label: "Victorian age", from: 1837, to: 1901 }
  ],

  GENRES: ["Drama", "Romance", "Comedy", "Musical", "Biography", "Political", "War", "Adventure", "Fantasy", "Documentary", "Science", "Animation"],

  EVENTS: [
    { year: -13.8e9, text: "The Big Bang: space, time and matter begin" },
    { year: -13.6e9, text: "The first stars and galaxies light up" },
    { year: -4.6e9, text: "The Sun and the solar system form from a cloud of gas and dust" },
    { year: -4.54e9, text: "Earth forms" },
    { year: -4.5e9, text: "A Mars-sized world hits Earth; the debris becomes the Moon" },
    { year: -4.4e9, text: "The first oceans appear" },
    { year: -3.7e9, text: "Earliest signs of life: simple microbes" },
    { year: -2.4e9, text: "The Great Oxidation: microbes fill the air with oxygen" },
    { year: -1.8e9, text: "The first complex cells appear" },
    { year: -720e6, text: "'Snowball Earth': ice covers almost the whole planet" },
    { year: -539e6, text: "The Cambrian explosion: animal life takes off" },
    { year: -3.3e6, text: "The oldest known stone tools are made, in Kenya" },
    { year: -3.2e6, text: "\"Lucy\" lives in Ethiopia: an early human ancestor who walked upright" },
    { year: -1.9e6, text: "Homo erectus appears and soon spreads out of Africa" },
    { year: -1e6, text: "Around this time, early humans are using fire" },
    { year: -300000, text: "The oldest known Homo sapiens fossils, from Morocco" },
    { year: -70000, text: "Around this time, modern humans begin spreading out of Africa" },
    { year: -38000, text: "Around this time, the last Neanderthals disappear" },
    { year: -30000, text: "Paintings in France's Chauvet Cave, among the oldest known" },
    { year: -18000, text: "The coldest point of the last Ice Age" },
    { year: -15000, text: "The Lascaux cave paintings in France" },
    { year: -14000, text: "By around this time, people have reached the Americas" },
    { year: -9700, text: "The last Ice Age ends; farming will soon begin" },
    { year: -9500, text: "Göbekli Tepe, giant carved stone circles in Turkey, is built" },
    { year: -9000, text: "Around this time, people in the Fertile Crescent start farming wheat and barley" },
    { year: -8000, text: "Jericho builds a stone wall and tower" },
    { year: -7400, text: "Çatalhöyük in Turkey, a town of thousands, is settled" },
    { year: -7000, text: "Around this time, rice farming begins in China" },
    { year: -5500, text: "Farmers in southern Mesopotamia start digging irrigation canals" },
    { year: -4000, text: "Uruk begins growing into the world's first big city" },
    { year: -3500, text: "Around this time, the wheel is invented in Mesopotamia" },
    { year: -3300, text: "Ötzi the Iceman dies in the Alps; his body is found in 1991" },
    { year: -3200, text: "Writing is invented in Sumer" },
    { year: -3100, era: "egypt", text: "King Narmer unites Upper and Lower Egypt" },
    { year: -3000, era: "egypt", text: "Work begins on Stonehenge in England" },
    { year: -2670, era: "egypt", text: "Djoser's Step Pyramid, the first big stone pyramid, is built" },
    { year: -2560, era: "egypt", text: "The Great Pyramid of Giza is finished for King Khufu" },
    { year: -2500, era: "egypt", text: "Around this time, the Great Sphinx is carved" },
    { year: -1754, era: "egypt", text: "Hammurabi's code of laws in Babylon" },
    { year: -1479, era: "egypt", text: "Hatshepsut rules Egypt as a female pharaoh" },
    { year: -1353, era: "egypt", text: "Akhenaten makes Egypt worship one sun god, the Aten" },
    { year: -1332, era: "egypt", text: "Tutankhamun becomes pharaoh, aged about nine" },
    { year: -1279, era: "egypt", text: "Ramesses II, \"the Great\", begins his 66-year reign" },
    { year: -1274, era: "egypt", text: "Battle of Kadesh between Egypt and the Hittites" },
    { year: -1600, text: "Around this time, a huge eruption on Thera (Santorini) buries the Minoan town of Akrotiri" },
    { year: -1600, text: "Mycenaean Greek kingdoms rise on the mainland" },
    { year: -1450, text: "Mycenaean Greeks take over Knossos on Crete; they write in Linear B, the earliest Greek" },
    { year: -1250, text: "Mycenae's Lion Gate is built" },
    { year: -1184, text: "The traditional date for the fall of Troy, from ancient Greek writers" },
    { year: -1180, text: "Around this time, the real city at Troy, in today's Turkey, is destroyed" },
    { year: -1177, text: "Around this time, the Bronze Age world collapses and Greek palaces burn" },
    { year: -1100, text: "Greece enters a \"dark age\"; writing is forgotten for centuries" },
    { year: -750, era: "bronze", text: "Around this time, Homer's Iliad and Odyssey are written down, about 400 years after Troy fell" },
    { year: -1177, era: "egypt", text: "Around this time, the Bronze Age world collapses; Egypt fights off the Sea Peoples" },
    { year: -776, text: "The first Olympic Games in Greece" },
    { year: -508, text: "Cleisthenes' reforms bring democracy to Athens" },
    { year: -490, text: "Battle of Marathon: Athens defeats a Persian invasion" },
    { year: -480, text: "Battles of Thermopylae and Salamis against the Persian king Xerxes" },
    { year: -447, text: "Work begins on the Parthenon in Athens" },
    { year: -431, text: "The Peloponnesian War between Athens and Sparta begins" },
    { year: -404, text: "Athens surrenders to Sparta" },
    { year: -399, text: "The philosopher Socrates is put to death in Athens" },
    { year: -336, text: "Alexander becomes king of Macedon, aged 20" },
    { year: -331, text: "Battle of Gaugamela: Alexander defeats the Persian Empire" },
    { year: -323, text: "Alexander the Great dies in Babylon, aged 32" },
    { year: -146, text: "Rome destroys Corinth and takes control of Greece" },
    { year: -2600, era: "asia", text: "Indus Valley cities like Mohenjo-daro and Harappa flourish" },
    { year: -1600, era: "asia", text: "Around this time, the Shang dynasty begins, China's first with writing" },
    { year: -1046, era: "asia", text: "The Zhou dynasty takes over China" },
    { year: -563, era: "asia", text: "Around this time (the dates are debated), Siddhartha Gautama, the Buddha, is born" },
    { year: -551, era: "asia", text: "Confucius is born" },
    { year: -475, era: "asia", text: "China's Warring States period begins" },
    { year: -326, era: "asia", text: "Alexander the Great reaches India and fights King Porus" },
    { year: -322, era: "asia", text: "Chandragupta founds India's Maurya Empire" },
    { year: -268, era: "asia", text: "Ashoka becomes emperor; he later turns to Buddhism and spreads it" },
    { year: -221, era: "asia", text: "Qin Shi Huang unites China and becomes its first emperor" },
    { year: -210, era: "asia", text: "Qin Shi Huang dies and is buried with the Terracotta Army" },
    { year: -206, era: "asia", text: "The Han dynasty begins" },
    { year: -130, era: "asia", text: "Around this time, the Silk Road trade routes open" },
    { year: 208, era: "asia", text: "Battle of Red Cliffs in China" },
    { year: 220, era: "asia", text: "The Han dynasty ends; China splits into Three Kingdoms" },
    { year: 386, era: "nwei", text: "The Northern Wei dynasty rises in northern China, the setting of the Mulan legend" },
    { year: 589, era: "nwei", text: "The Sui dynasty reunites China" },
    { year: -525, era: "egypt", text: "Persia conquers Egypt" },
    { year: -332, era: "egypt", text: "Alexander the Great takes Egypt and founds Alexandria" },
    { year: -51, era: "egypt", text: "Cleopatra VII becomes queen of Egypt" },
    { year: -44, era: "egypt", text: "Julius Caesar is assassinated in Rome" },
    { year: -31, era: "egypt", text: "Battle of Actium: Octavian defeats Antony and Cleopatra" },
    { year: -30, era: "egypt", text: "Cleopatra dies and Egypt becomes part of the Roman Empire" },
    { year: 1509, text: "Henry VIII becomes King of England" },
    { year: 1517, text: "Martin Luther posts his 95 Theses; the Reformation begins" },
    { year: 1534, text: "Act of Supremacy: Henry VIII breaks with Rome" },
    { year: 1558, text: "Elizabeth I becomes Queen of England" },
    { year: 1587, text: "Mary, Queen of Scots is executed" },
    { year: 1588, text: "England defeats the Spanish Armada" },
    { year: 1600, text: "Battle of Sekigahara in Japan" },
    { year: 1603, text: "Elizabeth I dies; James VI of Scotland becomes James I of England" },
    { year: 1607, text: "Jamestown, the first lasting English colony in America" },
    { year: 1618, text: "The Thirty Years' War begins in Europe" },
    { year: 1643, text: "Louis XIV becomes King of France, aged four" },
    { year: 1649, text: "Charles I of England is executed" },
    { year: 1682, text: "Louis XIV moves his court to Versailles" },
    { year: 1707, text: "Acts of Union create the Kingdom of Great Britain" },
    { year: 1746, text: "Battle of Culloden ends the Jacobite rising" },
    { year: 1760, text: "George III becomes King of Great Britain" },
    { year: 1762, text: "Catherine the Great seizes the Russian throne" },
    { year: 1776, text: "American Declaration of Independence" },
    { year: 1789, text: "The French Revolution begins" },
    { year: 1793, text: "Louis XVI and Marie Antoinette are executed" },
    { year: 1804, text: "Napoleon crowns himself Emperor of the French" },
    { year: 1805, text: "Battle of Trafalgar" },
    { year: 1811, text: "The Regency begins: the Prince of Wales rules for his ill father, George III" },
    { year: 1815, text: "Battle of Waterloo; Napoleon is defeated" },
    { year: 1820, text: "George III dies" },
    { year: 1833, text: "Slavery is abolished across most of the British Empire" },
    { year: 1837, text: "Victoria becomes Queen" },
    { year: 1848, text: "Revolutions sweep across Europe" },
    { year: 1861, text: "The American Civil War begins" },
    { year: 1865, text: "The Civil War ends; Lincoln is assassinated" },
    { year: 1869, text: "First transcontinental railroad completed in the US" },
    { year: 1901, text: "Queen Victoria dies" }
  ],

  TITLES: [
    // ---- Birth of the universe and Earth ----
    { id: "cosmos-1980", title: "Cosmos: A Personal Voyage", searchTitle: "Cosmos", format: "Series", released: "1980", network: "PBS",
      start: -13.8e9, end: -539e6, depicted: "Big Bang to today", tier: "accurate",
      genres: ["Documentary", "Science", "Animation"], regions: ["Space", "Earth"], figures: [],
      note: "Carl Sagan's classic tour of the cosmos, from the Big Bang to the origin of life. A few details have been updated by newer science." },

    { id: "cosmos-2014", title: "Cosmos: A Spacetime Odyssey", searchTitle: "Cosmos", format: "Series", released: "2014", network: "Fox / National Geographic",
      start: -13.8e9, end: -539e6, depicted: "Big Bang to today", tier: "accurate",
      genres: ["Documentary", "Science", "Animation"], regions: ["Space", "Earth"], figures: [],
      note: "Neil deGrasse Tyson picks up Sagan's series, opening with the whole history of the universe squeezed into one calendar year." },

    { id: "cosmos-2020", title: "Cosmos: Possible Worlds", format: "Series", released: "2020", network: "National Geographic",
      start: -13.8e9, end: -539e6, depicted: "Big Bang to the far future", tier: "accurate",
      genres: ["Documentary", "Science", "Animation"], regions: ["Space", "Earth"], figures: [],
      note: "The third Cosmos season, mixing cosmic history with the origins of life and where we might go next." },

    { id: "into-the-universe", title: "Into the Universe with Stephen Hawking", format: "Series", released: "2010", network: "Discovery Channel",
      start: -13.8e9, end: -4.54e9, depicted: "Big Bang onward", tier: "accurate",
      genres: ["Documentary", "Science", "Animation"], regions: ["Space"], figures: [],
      note: "Stephen Hawking explains how the universe began and evolved. Its scenes of alien life are imagined, as the show says." },

    { id: "the-universe", title: "The Universe", format: "Series", released: "2007–2015", network: "History",
      start: -13.8e9, end: -4.54e9, depicted: "Big Bang onward", tier: "accurate",
      genres: ["Documentary", "Science", "Animation"], regions: ["Space"], figures: [],
      note: "Long-running series on stars, planets and the Big Bang, with interviews with working astronomers." },

    { id: "how-the-universe-works", title: "How the Universe Works", format: "Series", released: "2010–", network: "Science Channel",
      start: -13.8e9, end: -4.54e9, depicted: "Big Bang onward", tier: "accurate",
      genres: ["Documentary", "Science", "Animation"], regions: ["Space"], figures: [],
      note: "Episode-by-episode guide to how galaxies, stars, black holes and planets form." },

    { id: "wonders-of-the-universe", title: "Wonders of the Universe", format: "Series", released: "2011", network: "BBC Two",
      start: -13.8e9, end: -4.6e9, depicted: "Big Bang onward", tier: "accurate",
      genres: ["Documentary", "Science", "Animation"], regions: ["Space"], figures: [],
      note: "Brian Cox uses places on Earth to explain time, light and how the elements were made inside stars." },

    { id: "journey-of-the-universe", title: "Journey of the Universe", format: "Movie", released: "2011", network: "PBS",
      start: -13.8e9, end: -539e6, depicted: "Big Bang to today", tier: "accurate",
      genres: ["Documentary", "Science", "Animation"], regions: ["Space", "Earth"], figures: [],
      note: "Brian Swimme tells the 14-billion-year story of the universe, Earth and life as one connected story, with a reflective tone." },

    { id: "universe-2021", title: "Universe", format: "Series", released: "2021", network: "BBC Two",
      start: -13.8e9, end: -4.6e9, depicted: "Big Bang to the end of time", tier: "accurate",
      genres: ["Documentary", "Science", "Animation"], regions: ["Space"], figures: [],
      note: "Brian Cox follows the life story of stars, galaxies and black holes, from the first moments to the far future." },

    { id: "our-universe", title: "Our Universe", format: "Series", released: "2022", network: "Netflix",
      start: -13.8e9, end: -539e6, depicted: "Big Bang to today", tier: "accurate",
      genres: ["Documentary", "Science", "Animation"], regions: ["Space", "Earth"], figures: [],
      note: "Morgan Freeman narrates how cosmic events, like the Big Bang and the Moon's birth, shaped animals on Earth today." },

    { id: "voyage-of-time", title: "Voyage of Time: Life's Journey", format: "Movie", released: "2016", network: "Cinema",
      start: -13.8e9, end: -539e6, depicted: "Big Bang to the far future", tier: "accurate",
      genres: ["Documentary", "Science", "Animation"], regions: ["Space", "Earth"], figures: [],
      note: "Terrence Malick's poetic film of the universe's birth and the rise of life, narrated by Cate Blanchett. More art than lesson." },

    { id: "tree-of-life", title: "The Tree of Life", format: "Movie", released: "2011", network: "Cinema",
      start: -13.8e9, end: -13.8e9, depicted: "Big Bang to the dinosaurs; story set in 1950s Texas", tier: "mixed",
      genres: ["Drama"], regions: ["Space", "Earth", "America"], figures: [],
      note: "A family drama with a famous 20-minute sequence showing the birth of the universe, Earth and early life, made with scientific advice." },

    { id: "fantasia", title: "Fantasia", format: "Movie", released: "1940", network: "Cinema",
      start: -4.54e9, end: -4.54e9, depicted: "Earth's birth to the dinosaurs", tier: "fiction",
      genres: ["Musical"], regions: ["Earth"], figures: [],
      note: "Disney's \"Rite of Spring\" segment shows a young Earth, volcanoes and the first life. Beautiful, but the science is very dated." },

    { id: "the-planets", title: "The Planets", format: "Series", released: "2019", network: "BBC Two",
      start: -4.6e9, end: -4.54e9, depicted: "Solar system's birth onward", tier: "accurate",
      genres: ["Documentary", "Science", "Animation"], regions: ["Space"], figures: [],
      note: "Brian Cox tells the life story of each planet, starting with how the solar system formed 4.6 billion years ago." },

    { id: "earth-power-of-the-planet", title: "Earth: The Power of the Planet", format: "Series", released: "2007", network: "BBC Two",
      start: -4.54e9, end: -539e6, depicted: "Earth's birth to today", tier: "accurate",
      genres: ["Documentary", "Science", "Animation"], regions: ["Earth"], figures: [],
      note: "Geologist Iain Stewart shows how volcanoes, ice, oceans and air made Earth able to support life." },

    { id: "how-the-earth-was-made", title: "How the Earth Was Made", format: "Series", released: "2009–2010", network: "History",
      start: -4.54e9, end: -539e6, depicted: "Earth's birth onward", tier: "accurate",
      genres: ["Documentary", "Science", "Animation"], regions: ["Earth"], figures: [],
      note: "Each episode uses one famous place, like Hawaii or the Grand Canyon, to explain part of Earth's 4.5-billion-year story." },

    { id: "earth-2023", title: "Earth", format: "Series", released: "2023", network: "BBC One",
      start: -4.54e9, end: -539e6, depicted: "Earth's birth to today", tier: "accurate",
      genres: ["Documentary", "Science", "Animation"], regions: ["Earth"], figures: [],
      note: "Chris Packham tells Earth's whole 4.5-billion-year history in five episodes, including the Snowball Earth era." },

    { id: "life-on-our-planet", title: "Life on Our Planet", format: "Series", released: "2023", network: "Netflix",
      start: -3.7e9, end: -539e6, depicted: "First life to today", tier: "accurate",
      genres: ["Documentary", "Science", "Animation"], regions: ["Earth"], figures: [],
      note: "Morgan Freeman narrates life's 4-billion-year story with computer-made ancient creatures based on fossil evidence." },

    { id: "first-life", title: "First Life", format: "Series", released: "2010", network: "BBC Two",
      start: -3.7e9, end: -539e6, depicted: "First life to the Cambrian", tier: "accurate",
      genres: ["Documentary", "Science", "Animation"], regions: ["Earth"], figures: [],
      note: "David Attenborough looks for the very first animals, in fossils from before and during the Cambrian explosion." },

    // ---- Early humans and the cave age ----
    { id: "2001-dawn-of-man", title: "2001: A Space Odyssey", format: "Movie", released: "1968", network: "Cinema",
      start: -4e6, end: -4e6, depicted: "\"The Dawn of Man\" prologue, millions of years ago", tier: "fiction",
      genres: ["Drama", "Adventure"], regions: ["Africa"], figures: [],
      note: "Only the famous opening fits here: ape-like human ancestors learn to use a bone as a tool. The rest is set in space." },

    { id: "walking-with-cavemen", title: "Walking with Cavemen", format: "Series", released: "2003", network: "BBC One",
      start: -3.2e6, end: -30000, depicted: "Lucy to modern humans", tier: "accurate",
      genres: ["Documentary", "Science"], regions: ["Africa", "Europe"], figures: [],
      note: "Actors in prosthetics play early human species, from Lucy onward. Based on the science of its time, with some guesswork about behaviour." },

    { id: "becoming-human", title: "Becoming Human", format: "Series", released: "2009", network: "PBS",
      start: -3.2e6, end: -30000, depicted: "Lucy to modern humans", tier: "accurate",
      genres: ["Documentary", "Science"], regions: ["Africa", "Europe"], figures: [],
      note: "A NOVA series following the fossil hunters who pieced together the human family tree." },

    { id: "origins-of-us", title: "Origins of Us", format: "Series", released: "2011", network: "BBC Two",
      start: -3.2e6, end: -30000, depicted: "Millions of years of evolution", tier: "accurate",
      genres: ["Documentary", "Science"], regions: ["Africa"], figures: [],
      note: "Alice Roberts uses the human body itself, bones, guts and brain, to tell the story of how we evolved." },

    { id: "one-million-years-bc", title: "One Million Years B.C.", format: "Movie", released: "1966", network: "Cinema",
      start: -1e6, end: -1e6, depicted: "\"One million years B.C.\"", tier: "fiction",
      genres: ["Adventure", "Fantasy"], regions: ["Earth"], figures: [],
      note: "Raquel Welch's fur bikini and cavemen fighting dinosaurs. Dinosaurs died out about 65 million years before the first humans." },

    { id: "caveman-1981", title: "Caveman", format: "Movie", released: "1981", network: "Cinema",
      start: -1e6, end: -1e6, depicted: "\"One zillion B.C.\"", tier: "fiction",
      genres: ["Comedy"], regions: ["Earth"], figures: [],
      note: "Ringo Starr comedy with a made-up caveman language and clay-animation dinosaurs. Pure slapstick." },

    { id: "the-croods", title: "The Croods", format: "Movie", released: "2013", network: "Cinema",
      start: -300000, end: -300000, depicted: "A made-up prehistoric world", tier: "fiction",
      genres: ["Animation", "Comedy", "Adventure"], regions: ["Earth"], figures: [],
      note: "A cave family on a road trip through an invented world. Fun, with no attempt at real prehistory." },

    { id: "croods-new-age", title: "The Croods: A New Age", format: "Movie", released: "2020", network: "Cinema",
      start: -300000, end: -300000, depicted: "A made-up prehistoric world", tier: "fiction",
      genres: ["Animation", "Comedy", "Adventure"], regions: ["Earth"], figures: [],
      note: "The Croods meet a more \"advanced\" family. Still a cartoon world, not real history." },

    { id: "primal", title: "Primal", format: "Series", released: "2019–", network: "Adult Swim",
      start: -300000, end: -300000, depicted: "A made-up prehistoric world", tier: "fiction",
      genres: ["Animation", "Adventure", "Fantasy"], regions: ["Earth"], figures: [],
      note: "Wordless, violent animated series about a caveman and a dinosaur. Gorgeous, but it mixes eras freely. For adults." },

    { id: "cave-of-bones", title: "Unknown: Cave of Bones", format: "Movie", released: "2023", network: "Netflix",
      start: -250000, end: -250000, depicted: "About 250,000 years ago", tier: "accurate",
      genres: ["Documentary", "Science"], regions: ["Africa"], figures: [],
      note: "Scientists in a South African cave study Homo naledi. Its claims that naledi buried its dead are still debated by other experts." },

    { id: "quest-for-fire", title: "Quest for Fire", format: "Movie", released: "1981", network: "Cinema",
      start: -80000, end: -80000, depicted: "About 80,000 years ago", tier: "mixed",
      genres: ["Adventure", "Drama"], regions: ["Europe"], figures: [],
      note: "A tribe that can keep fire but not make it sends three men to find more. Made with expert advice on language and gesture, though it squeezes very different human groups together." },

    { id: "secrets-of-the-neanderthals", title: "Secrets of the Neanderthals", format: "Movie", released: "2024", network: "Netflix",
      start: -75000, end: -40000, depicted: "Neanderthal times", tier: "accurate",
      genres: ["Documentary", "Science"], regions: ["Asia", "Europe"], figures: [],
      note: "Follows a dig at Shanidar Cave in Iraqi Kurdistan, showing Neanderthals as caring people, not brutes." },

    { id: "incredible-human-journey", title: "The Incredible Human Journey", format: "Series", released: "2009", network: "BBC Two",
      start: -200000, end: -14000, depicted: "Out of Africa to the Americas", tier: "accurate",
      genres: ["Documentary", "Science"], regions: ["Africa", "Europe", "Asia", "America"], figures: [],
      note: "Alice Roberts follows how modern humans spread from Africa to every continent." },

    { id: "first-peoples", title: "First Peoples", format: "Series", released: "2015", network: "PBS",
      start: -200000, end: -14000, depicted: "Out of Africa to the Americas", tier: "accurate",
      genres: ["Documentary", "Science"], regions: ["Africa", "Europe", "Asia", "America"], figures: [],
      note: "One episode per continent, telling how the first modern humans arrived and met other human species." },

    { id: "cave-of-forgotten-dreams", title: "Cave of Forgotten Dreams", format: "Movie", released: "2010", network: "Cinema",
      start: -30000, end: -30000, depicted: "Chauvet Cave paintings, about 32,000 years ago", tier: "accurate",
      genres: ["Documentary"], regions: ["Europe"], figures: [],
      note: "Werner Herzog gets rare access to France's Chauvet Cave and its Ice Age paintings of horses, lions and rhinos." },

    { id: "clan-of-the-cave-bear", title: "The Clan of the Cave Bear", format: "Movie", released: "1986", network: "Cinema",
      start: -26000, end: -26000, depicted: "Ice Age Europe", tier: "mixed",
      genres: ["Drama", "Adventure"], regions: ["Europe"], figures: [],
      note: "A modern human girl raised by Neanderthals. Based on Jean Auel's novel; we now know Neanderthals were more capable than shown." },

    { id: "alpha", title: "Alpha", format: "Movie", released: "2018", network: "Cinema",
      start: -18000, end: -18000, depicted: "About 20,000 years ago", tier: "mixed",
      genres: ["Adventure", "Drama"], regions: ["Europe"], figures: [],
      note: "A young hunter befriends a wolf, a fictional take on how dogs were tamed. The Ice Age setting is well done; the story is invented." },

    { id: "ice-age", title: "Ice Age", format: "Movie", released: "2002", network: "Cinema",
      start: -18000, end: -18000, depicted: "The last Ice Age", tier: "fiction",
      genres: ["Animation", "Comedy"], regions: ["America"], figures: [],
      note: "A mammoth, a sloth and a sabre-tooth cat return a human baby to its tribe. Real Ice Age animals, cartoon everything else." },

    { id: "prehistoric-planet-ice-age", title: "Prehistoric Planet: Ice Age", format: "Series", released: "2023", network: "Apple TV+",
      start: -18000, end: -18000, depicted: "The last Ice Age", tier: "accurate",
      genres: ["Documentary", "Science"], regions: ["Earth"], figures: [],
      note: "Mammoths, cave lions and early humans brought to life with effects, based on fossil evidence." },

    { id: "ancient-apocalypse", title: "Ancient Apocalypse", format: "Series", released: "2022", network: "Netflix",
      start: -10800, end: -9700, depicted: "End of the Ice Age", tier: "fiction",
      genres: ["Documentary"], regions: ["Earth"], figures: [],
      note: "Graham Hancock argues for a lost Ice Age civilization. Archaeologists widely reject its claims, so treat it as entertainment." },

    { id: "10000-bc", title: "10,000 BC", format: "Movie", released: "2008", network: "Cinema",
      start: -10000, end: -10000, depicted: "\"10,000 BC\"", tier: "fiction",
      genres: ["Adventure", "Fantasy"], regions: ["Africa"], figures: [],
      note: "Mammoth hunters reach a pyramid-building empire. The pyramids came about 7,000 years later." },

    { id: "early-man", title: "Early Man", format: "Movie", released: "2018", network: "Cinema",
      start: -10000, end: -10000, depicted: "End of the Stone Age", tier: "fiction",
      genres: ["Animation", "Comedy"], regions: ["England"], figures: [],
      note: "Aardman's Stone Age tribe takes on the Bronze Age at football. A joke, not a history lesson." },

    // ---- First farms and cities ----
    { id: "ascent-of-man", title: "The Ascent of Man", format: "Series", released: "1973", network: "BBC Two",
      start: -9000, end: -3000, depicted: "First farms to modern science", tier: "accurate",
      genres: ["Documentary", "Science"], regions: ["Worldwide"], figures: [],
      note: "Jacob Bronowski's classic series. The \"Harvest of the Seasons\" episode shows how farming changed everything." },

    { id: "guns-germs-and-steel", title: "Guns, Germs and Steel", format: "Series", released: "2005", network: "PBS",
      start: -9000, end: -3000, depicted: "First farms to the age of empires", tier: "accurate",
      genres: ["Documentary"], regions: ["Mesopotamia", "Worldwide"], figures: [],
      note: "Jared Diamond argues that geography and the crops and animals of the Fertile Crescent gave some societies a head start. Some historians dispute how far that goes." },

    { id: "mankind", title: "Mankind: The Story of All of Us", format: "Series", released: "2012", network: "History",
      start: -9000, end: -3000, depicted: "First farms to today", tier: "mixed",
      genres: ["Documentary"], regions: ["Worldwide"], figures: [],
      note: "A fast, dramatized run through all of human history. Entertaining, with simplifications along the way." },

    { id: "first-civilizations", title: "First Civilizations", format: "Series", released: "2018", network: "PBS",
      start: -9000, end: -3000, depicted: "First farms and cities", tier: "accurate",
      genres: ["Documentary"], regions: ["Mesopotamia", "Worldwide"], figures: [],
      note: "Four episodes on war, religion, cities and trade, using archaeology to show how the first civilizations formed." },

    { id: "eternals", title: "Eternals", format: "Movie", released: "2021", network: "Cinema",
      start: -5000, end: -5000, depicted: "Mesopotamia, 5000 BCE (opening only)", tier: "fiction",
      genres: ["Adventure", "Fantasy"], regions: ["Mesopotamia"], figures: [],
      note: "A Marvel film whose immortal heroes first land in ancient Mesopotamia. Only the opening is set there, and it is pure fantasy." },

    { id: "year-one", title: "Year One", format: "Movie", released: "2009", network: "Cinema",
      start: -4000, end: -4000, depicted: "A made-up early world", tier: "fiction",
      genres: ["Comedy"], regions: ["Mesopotamia"], figures: [],
      note: "Jack Black and Michael Cera wander from a hunter village to a city, meeting Bible figures along the way. A silly comedy." },

    { id: "ancient-worlds", title: "Ancient Worlds", format: "Series", released: "2010", network: "BBC Two",
      start: -4000, end: -3000, depicted: "Uruk to the fall of Rome", tier: "accurate",
      genres: ["Documentary"], regions: ["Mesopotamia"], figures: [],
      note: "Historian Richard Miles opens in Uruk, the first city, to ask why people started living together in cities." },

    { id: "iceman", title: "Iceman", format: "Movie", released: "2017", network: "Cinema",
      start: -3300, end: -3300, depicted: "About 3300 BCE", tier: "mixed",
      genres: ["Drama", "Adventure"], regions: ["Europe"], figures: ["Ötzi the Iceman"],
      note: "Imagines the last days of Ötzi, whose real body was found in the Alps. Clothes and tools follow the finds; the revenge story is invented. Dialogue is in a made-up ancient language." },

    { id: "scorpion-king", era: "egypt", title: "The Scorpion King", format: "Movie", released: "2002", network: "Cinema",
      start: -3100, end: -3100, depicted: "About 5,000 years ago", tier: "fiction",
      genres: ["Adventure", "Fantasy"], regions: ["Egypt"], figures: [],
      note: "Dwayne Johnson as a warrior who becomes king. A real early Egyptian ruler was called Scorpion, but nothing else here is history." },

    // ---- Ancient Egypt ----
    { id: "gods-of-egypt", era: "egypt", title: "Gods of Egypt", format: "Movie", released: "2016", network: "Cinema",
      start: -2600, end: -2600, depicted: "A mythical Egypt", tier: "fiction",
      genres: ["Adventure", "Fantasy"], regions: ["Egypt"], figures: [],
      note: "Egyptian gods as giant warriors in a fantasy Egypt. Criticised for casting mostly white actors as Egyptians." },

    { id: "land-of-the-pharaohs", era: "egypt", title: "Land of the Pharaohs", format: "Movie", released: "1955", network: "Cinema",
      start: -2560, end: -2560, depicted: "Building the Great Pyramid", tier: "mixed",
      genres: ["Drama"], regions: ["Egypt"], figures: ["Khufu"],
      note: "Hollywood epic about Khufu building his pyramid. Huge crowd scenes; the palace plot is invented, and the slave labour idea is now known to be wrong." },

    { id: "secrets-of-the-saqqara-tomb", era: "egypt", title: "Secrets of the Saqqara Tomb", format: "Movie", released: "2020", network: "Netflix",
      start: -2400, end: -2400, depicted: "About 2400 BCE", tier: "accurate",
      genres: ["Documentary"], regions: ["Egypt"], figures: ["Wahtye"],
      note: "Archaeologists open an untouched 4,400-year-old tomb of a royal priest and try to learn who he and his family were." },

    { id: "egypts-golden-empire", era: "egypt", title: "Egypt's Golden Empire", format: "Series", released: "2001", network: "PBS",
      start: -1550, end: -1070, depicted: "The New Kingdom", tier: "accurate",
      genres: ["Documentary"], regions: ["Egypt"], figures: ["Hatshepsut", "Akhenaten", "Ramesses II"],
      note: "Three episodes on Egypt's most powerful age, from Hatshepsut to Ramesses the Great." },

    { id: "valley-of-the-kings", era: "egypt", title: "Ancient Egypt: Life and Death in the Valley of the Kings", format: "Series", released: "2013", network: "BBC Two",
      start: -1550, end: -1070, depicted: "The New Kingdom", tier: "accurate",
      genres: ["Documentary"], regions: ["Egypt"], figures: [],
      note: "Joann Fletcher looks at the ordinary workers who built and decorated the royal tombs, not just the kings." },

    { id: "the-egyptian", era: "egypt", title: "The Egyptian", format: "Movie", released: "1954", network: "Cinema",
      start: -1350, end: -1330, depicted: "Reign of Akhenaten", tier: "mixed",
      genres: ["Drama"], regions: ["Egypt"], figures: ["Akhenaten", "Horemheb"],
      note: "A fictional doctor lives through Akhenaten's religious revolution. Based on Mika Waltari's novel; the real history is followed loosely." },

    { id: "tut", era: "egypt", title: "Tut", format: "Series", released: "2015", network: "Spike",
      start: -1332, end: -1323, depicted: "Reign of Tutankhamun", tier: "mixed",
      genres: ["Drama", "Biography"], regions: ["Egypt"], figures: ["Tutankhamun", "Ay", "Horemheb"],
      note: "Shows the boy king as a warrior and lover. Tutankhamun was real, but the battles and intrigue are mostly invented." },

    { id: "ten-commandments", era: "egypt", title: "The Ten Commandments", format: "Movie", released: "1956", network: "Cinema",
      start: -1279, end: -1279, depicted: "Reign of Ramesses II", tier: "mixed",
      genres: ["Drama"], regions: ["Egypt"], figures: ["Ramesses II", "Seti I", "Nefertari"],
      note: "Charlton Heston as Moses against Yul Brynner's Ramesses. Ramesses was real; historians have found no evidence of the Exodus as told." },

    { id: "prince-of-egypt", era: "egypt", title: "The Prince of Egypt", format: "Movie", released: "1998", network: "Cinema",
      start: -1279, end: -1279, depicted: "Reign of Ramesses II", tier: "mixed",
      genres: ["Animation", "Musical", "Drama"], regions: ["Egypt"], figures: ["Ramesses II", "Seti I"],
      note: "Animated musical of the Exodus story, with Moses and Ramesses raised as brothers. A Bible story, not a history." },

    { id: "exodus-gods-and-kings", era: "egypt", title: "Exodus: Gods and Kings", format: "Movie", released: "2014", network: "Cinema",
      start: -1279, end: -1279, depicted: "Reign of Ramesses II", tier: "mixed",
      genres: ["Drama", "War"], regions: ["Egypt"], figures: ["Ramesses II", "Seti I"],
      note: "Ridley Scott's Exodus with Christian Bale. Lavish sets; criticised for casting white actors as Egyptians." },

    { id: "the-mummy-1999", era: "egypt", title: "The Mummy", format: "Movie", released: "1999", network: "Cinema",
      start: -1290, end: -1290, depicted: "Opens in 1290 BCE; story set in 1926", tier: "fiction",
      genres: ["Adventure", "Fantasy"], regions: ["Egypt"], figures: ["Seti I"],
      note: "Only the opening is in ancient Egypt, where a priest is cursed for killing Pharaoh Seti I. The rest is 1920s adventure." },

    { id: "pharaoh-1966", era: "egypt", title: "Pharaoh", searchTitle: "Faraon", format: "Movie", released: "1966", network: "Cinema",
      start: -1085, end: -1085, depicted: "End of the New Kingdom", tier: "mixed",
      genres: ["Drama", "Political"], regions: ["Egypt"], figures: [],
      note: "Polish epic about a young pharaoh fighting powerful priests. The king is fictional, but the power struggle reflects real history." },

    { id: "lost-treasures-of-egypt", era: "egypt", title: "Lost Treasures of Egypt", format: "Series", released: "2019–", network: "National Geographic",
      start: -3100, end: -30, depicted: "All of ancient Egypt", tier: "accurate",
      genres: ["Documentary"], regions: ["Egypt"], figures: [],
      note: "Follows real archaeologists on active digs, from early tombs to Cleopatra's time." },

    { id: "asterix-mission-cleopatra", era: "egypt", title: "Asterix & Obelix: Mission Cleopatra", format: "Movie", released: "2002", network: "Cinema",
      start: -50, end: -50, depicted: "Cleopatra's Egypt", tier: "fiction",
      genres: ["Comedy", "Adventure"], regions: ["Egypt"], figures: ["Cleopatra", "Julius Caesar"],
      note: "French comedy in which the Gauls help build a palace for Cleopatra. Full of jokes and anachronisms on purpose." },

    { id: "cleopatra-1963", era: "egypt", title: "Cleopatra", format: "Movie", released: "1963", network: "Cinema",
      start: -48, end: -30, tier: "mixed",
      genres: ["Drama", "Romance", "Biography"], regions: ["Egypt", "Rome"], figures: ["Cleopatra", "Julius Caesar", "Mark Antony", "Octavian"],
      note: "Elizabeth Taylor's famous epic. The main events are real; the romance and costumes are pure 1960s Hollywood." },

    { id: "cleopatra-1999", era: "egypt", title: "Cleopatra", format: "Series", released: "1999", network: "ABC",
      start: -48, end: -30, tier: "mixed",
      genres: ["Drama", "Romance", "Biography"], regions: ["Egypt", "Rome"], figures: ["Cleopatra", "Julius Caesar", "Mark Antony", "Octavian"],
      note: "TV miniseries of Cleopatra's affairs with Caesar and Antony. Follows the main events, with lots of romance added." },

    { id: "queen-cleopatra", era: "egypt", title: "Queen Cleopatra", format: "Series", released: "2023", network: "Netflix",
      start: -51, end: -30, tier: "mixed",
      genres: ["Documentary", "Biography"], regions: ["Egypt"], figures: ["Cleopatra", "Julius Caesar", "Mark Antony", "Octavian"],
      note: "Docudrama season of Netflix's African Queens. Casting Cleopatra as Black caused debate: her ancestry was Macedonian Greek and her mother's identity is unknown." },

    // ---- Bronze Age and Troy ----
    { id: "atlantis-thera", title: "Atlantis: End of a World, Birth of a Legend", format: "Movie", released: "2011", network: "BBC One",
      start: -1600, end: -1600, depicted: "About 1600 BCE", tier: "mixed",
      genres: ["Documentary", "Drama"], regions: ["Greece"], figures: [],
      note: "Docudrama about the Minoans of Thera when their volcano erupted, and how that may have inspired the Atlantis legend. The family story is invented." },

    { id: "the-greeks", title: "The Greeks", format: "Series", released: "2016", network: "PBS",
      start: -1600, end: -1100, depicted: "Bronze Age to classical Greece", tier: "accurate",
      genres: ["Documentary"], regions: ["Greece"], figures: [],
      note: "Starts with the Mycenaean world of Agamemnon and follows how Greek civilization grew from it." },

    { id: "in-search-of-the-trojan-war", title: "In Search of the Trojan War", format: "Series", released: "1985", network: "BBC Two",
      start: -1250, end: -1180, depicted: "Troy and Mycenae", tier: "accurate",
      genres: ["Documentary"], regions: ["Greece", "Troy"], figures: [],
      note: "Michael Wood asks whether the Trojan War really happened, visiting the digs at Troy and Mycenae. Some findings are now dated." },

    { id: "clash-of-the-titans-1981", title: "Clash of the Titans", searchTitle: "Clash of the Titans", format: "Movie", released: "1981", network: "Cinema",
      start: -1400, end: -1400, depicted: "Greek myth", tier: "fiction",
      genres: ["Adventure", "Fantasy"], regions: ["Greece"], figures: [],
      note: "Perseus fights Medusa and the Kraken, with Ray Harryhausen's stop-motion monsters. Myth, not history." },

    { id: "clash-of-the-titans-2010", title: "Clash of the Titans", format: "Movie", released: "2010", network: "Cinema",
      start: -1400, end: -1400, depicted: "Greek myth", tier: "fiction",
      genres: ["Adventure", "Fantasy"], regions: ["Greece"], figures: [],
      note: "Remake of the Perseus story with Sam Worthington. Mixes up its myths freely." },

    { id: "wrath-of-the-titans", title: "Wrath of the Titans", format: "Movie", released: "2012", network: "Cinema",
      start: -1400, end: -1400, depicted: "Greek myth", tier: "fiction",
      genres: ["Adventure", "Fantasy"], regions: ["Greece"], figures: [],
      note: "Sequel in which Perseus rescues Zeus from the underworld. Pure fantasy." },

    { id: "jason-and-the-argonauts", title: "Jason and the Argonauts", format: "Movie", released: "1963", network: "Cinema",
      start: -1300, end: -1300, depicted: "Greek myth, a generation before Troy", tier: "fiction",
      genres: ["Adventure", "Fantasy"], regions: ["Greece"], figures: [],
      note: "Jason sails for the Golden Fleece and fights the famous skeleton army. A classic of myth on film." },

    { id: "immortals", title: "Immortals", format: "Movie", released: "2011", network: "Cinema",
      start: -1300, end: -1300, depicted: "Greek myth", tier: "fiction",
      genres: ["Adventure", "Fantasy"], regions: ["Greece"], figures: [],
      note: "A violent, stylised take on Theseus fighting a mad king. Loose with the original myth." },

    { id: "hercules-1997", title: "Hercules", format: "Movie", released: "1997", network: "Cinema",
      start: -1250, end: -1250, depicted: "Greek myth", tier: "fiction",
      genres: ["Animation", "Musical", "Comedy"], regions: ["Greece"], figures: [],
      note: "Disney's gospel-singing take on Hercules. Very loose with the myths, but a lot of fun." },

    { id: "hercules-2014", title: "Hercules", format: "Movie", released: "2014", network: "Cinema",
      start: -1250, end: -1250, depicted: "Greek myth", tier: "fiction",
      genres: ["Adventure", "Fantasy"], regions: ["Greece"], figures: [],
      note: "Dwayne Johnson plays Hercules as a mercenary whose legend is partly spin. Myth, retold." },

    { id: "hercules-legendary-journeys", title: "Hercules: The Legendary Journeys", format: "Series", released: "1995–1999", network: "Syndication",
      start: -1250, end: -1250, depicted: "Greek myth", tier: "fiction",
      genres: ["Adventure", "Fantasy", "Comedy"], regions: ["Greece"], figures: [],
      note: "Kevin Sorbo's campy Hercules battles monsters and gods each week. Happily mixes up any era." },

    { id: "xena", title: "Xena: Warrior Princess", format: "Series", released: "1995–2001", network: "Syndication",
      start: -1250, end: -1250, depicted: "Greek myth and beyond", tier: "fiction",
      genres: ["Adventure", "Fantasy"], regions: ["Greece"], figures: [],
      note: "Spin-off of Hercules. Xena meets Troy, Caesar and more, ignoring the centuries between them." },

    { id: "blood-of-zeus", title: "Blood of Zeus", format: "Series", released: "2020–2025", network: "Netflix",
      start: -1250, end: -1250, depicted: "Greek myth", tier: "fiction",
      genres: ["Animation", "Adventure", "Fantasy"], regions: ["Greece"], figures: [],
      note: "Adult animated series about a son of Zeus fighting demons. Original story built from Greek myth." },

    { id: "kaos", title: "Kaos", format: "Series", released: "2024", network: "Netflix",
      start: -1250, end: -1250, depicted: "A modern-day mythical world", tier: "fiction",
      genres: ["Comedy", "Fantasy", "Drama"], regions: ["Greece"], figures: [],
      note: "Jeff Goldblum as a paranoid Zeus in a darkly comic retelling of the myths, set in a modern-looking world." },

    { id: "helen-of-troy-1956", title: "Helen of Troy", searchTitle: "Helen of Troy", format: "Movie", released: "1956", network: "Cinema",
      start: -1184, end: -1184, depicted: "The Trojan War", tier: "mixed",
      genres: ["Drama", "Romance", "War"], regions: ["Greece", "Troy"], figures: [],
      note: "Hollywood epic of Helen and Paris. Troy was a real city; the war as told is legend." },

    { id: "helen-of-troy-2003", title: "Helen of Troy", format: "Series", released: "2003", network: "USA Network",
      start: -1184, end: -1184, depicted: "The Trojan War", tier: "mixed",
      genres: ["Drama", "Romance", "War"], regions: ["Greece", "Troy"], figures: [],
      note: "Miniseries told from Helen's side, from her childhood to the fall of Troy. Legend, not history." },

    { id: "troy", title: "Troy", format: "Movie", released: "2004", network: "Cinema",
      start: -1184, end: -1184, depicted: "The Trojan War", tier: "mixed",
      genres: ["Drama", "War"], regions: ["Greece", "Troy"], figures: [],
      note: "Brad Pitt as Achilles. Drops the gods and squeezes a ten-year war into weeks. Troy was real; this story is legend." },

    { id: "troy-fall-of-a-city", title: "Troy: Fall of a City", format: "Series", released: "2018", network: "BBC One / Netflix",
      start: -1184, end: -1184, depicted: "The Trojan War", tier: "mixed",
      genres: ["Drama", "War", "Romance"], regions: ["Greece", "Troy"], figures: [],
      note: "Eight episodes covering the whole war, with the gods on screen. Legend told as drama." },

    { id: "the-trojan-women", title: "The Trojan Women", format: "Movie", released: "1971", network: "Cinema",
      start: -1184, end: -1184, depicted: "The day after Troy falls", tier: "mixed",
      genres: ["Drama", "War"], regions: ["Greece", "Troy"], figures: [],
      note: "Katharine Hepburn in Euripides' ancient play about the women of Troy after defeat. Legend, but a powerful anti-war story." },

    { id: "ulysses-1954", title: "Ulysses", format: "Movie", released: "1954", network: "Cinema",
      start: -1180, end: -1170, depicted: "After the Trojan War", tier: "fiction",
      genres: ["Adventure", "Fantasy"], regions: ["Greece"], figures: [],
      note: "Kirk Douglas as Ulysses (Odysseus) on his long voyage home. Myth with Hollywood touches." },

    { id: "the-odyssey-1997", title: "The Odyssey", searchTitle: "The Odyssey", format: "Series", released: "1997", network: "NBC",
      start: -1180, end: -1170, depicted: "After the Trojan War", tier: "fiction",
      genres: ["Adventure", "Fantasy"], regions: ["Greece"], figures: [],
      note: "Armand Assante as Odysseus in a fairly faithful TV version of Homer's poem." },

    { id: "the-odyssey-2026", title: "The Odyssey", format: "Movie", released: "2026", network: "Cinema",
      start: -1180, end: -1170, depicted: "After the Trojan War", tier: "fiction",
      genres: ["Adventure", "Fantasy", "Drama"], regions: ["Greece"], figures: [],
      note: "Christopher Nolan's epic of Odysseus' journey home, with Matt Damon. Homer's myth on a huge scale." },

    // ---- Ancient Greece ----
    { id: "the-spartans", title: "The Spartans", format: "Series", released: "2002", network: "Channel 4",
      start: -650, end: -371, depicted: "Rise and fall of Sparta", tier: "accurate",
      genres: ["Documentary"], regions: ["Greece"], figures: ["Leonidas I"],
      note: "Bettany Hughes tells the real story of Sparta, from its harsh training of boys to its defeat." },

    { id: "athens-dawn-of-democracy", title: "Athens: The Truth About Democracy", format: "Series", released: "2007", network: "Channel 4",
      start: -508, end: -399, depicted: "Athens' golden age", tier: "accurate",
      genres: ["Documentary"], regions: ["Greece"], figures: ["Pericles", "Socrates"],
      note: "Bettany Hughes on how Athens invented democracy, and who was left out of it." },

    { id: "greeks-crucible-of-civilization", title: "The Greeks: Crucible of Civilization", format: "Series", released: "2000", network: "PBS",
      start: -508, end: -399, depicted: "Athens' golden age", tier: "accurate",
      genres: ["Documentary"], regions: ["Greece"], figures: ["Pericles", "Socrates"],
      note: "Three-part PBS series on the rise of Athens, Pericles and the trial of Socrates." },

    { id: "greatest-show-on-earth", title: "Ancient Greece: The Greatest Show on Earth", format: "Series", released: "2013", network: "BBC Four",
      start: -500, end: -300, depicted: "Classical Greece", tier: "accurate",
      genres: ["Documentary"], regions: ["Greece"], figures: [],
      note: "Historian Michael Scott shows how Greek theatre grew up alongside democracy." },

    { id: "300-spartans-1962", title: "The 300 Spartans", format: "Movie", released: "1962", network: "Cinema",
      start: -480, end: -480, depicted: "480 BCE", tier: "mixed",
      genres: ["Drama", "War"], regions: ["Greece"], figures: ["Leonidas I", "Xerxes I", "Themistocles"],
      note: "The battle of Thermopylae told fairly straight, with a love story added. It inspired the comic behind 300." },

    { id: "300", title: "300", format: "Movie", released: "2006", network: "Cinema",
      start: -480, end: -480, depicted: "480 BCE", tier: "mixed",
      genres: ["War", "Fantasy"], regions: ["Greece"], figures: ["Leonidas I", "Xerxes I"],
      note: "Stylised take on Thermopylae from Frank Miller's comic. The battle was real; the monsters, giant Xerxes and many details are not." },

    { id: "300-rise-of-an-empire", title: "300: Rise of an Empire", format: "Movie", released: "2014", network: "Cinema",
      start: -480, end: -480, depicted: "480 BCE", tier: "fiction",
      genres: ["War", "Fantasy"], regions: ["Greece"], figures: ["Themistocles", "Artemisia I of Caria", "Xerxes I"],
      note: "Sequel about the sea battle of Salamis. Real people, but the story is heavily invented." },

    { id: "alexander-1956", title: "Alexander the Great", format: "Movie", released: "1956", network: "Cinema",
      start: -336, end: -323, depicted: "336–323 BCE", tier: "mixed",
      genres: ["Drama", "Biography", "War"], regions: ["Greece"], figures: ["Alexander the Great", "Philip II of Macedon", "Olympias"],
      note: "Richard Burton as Alexander. Follows the main events of his life in classic Hollywood style." },

    { id: "alexander-2004", title: "Alexander", format: "Movie", released: "2004", network: "Cinema",
      start: -336, end: -323, depicted: "336–323 BCE", tier: "mixed",
      genres: ["Drama", "Biography", "War"], regions: ["Greece", "Asia"], figures: ["Alexander the Great", "Philip II of Macedon", "Olympias", "Hephaestion", "Ptolemy I"],
      note: "Oliver Stone's epic with Colin Farrell. Big battles are carefully staged; the family drama is partly guesswork." },

    { id: "alexander-making-of-a-god", title: "Alexander: The Making of a God", format: "Series", released: "2024", network: "Netflix",
      start: -336, end: -331, depicted: "336–331 BCE", tier: "mixed",
      genres: ["Documentary", "Biography", "War"], regions: ["Greece", "Egypt", "Asia"], figures: ["Alexander the Great", "Philip II of Macedon", "Olympias", "Hephaestion", "Darius III"],
      note: "Docudrama mixing acted scenes with historians. Its focus on Alexander and Hephaestion as lovers sparked debate." },

    { id: "footsteps-of-alexander", title: "In the Footsteps of Alexander the Great", format: "Series", released: "1998", network: "BBC Two",
      start: -336, end: -323, depicted: "Alexander's route", tier: "accurate",
      genres: ["Documentary"], regions: ["Greece", "Egypt", "Asia"], figures: ["Alexander the Great"],
      note: "Michael Wood travels Alexander's whole 20,000-mile route, from Greece to India." },

    { id: "colossus-of-rhodes", title: "The Colossus of Rhodes", format: "Movie", released: "1961", network: "Cinema",
      start: -280, end: -280, depicted: "About 280 BCE", tier: "fiction",
      genres: ["Adventure"], regions: ["Greece"], figures: [],
      note: "Sergio Leone's first film, a plot around the giant statue at Rhodes. The statue was real; the story is invented." },

    // ---- Ancient China and India ----
    { id: "mohenjo-daro", era: "asia", title: "Mohenjo Daro", format: "Movie", released: "2016", network: "Cinema",
      start: -2016, end: -2016, depicted: "2016 BCE", tier: "fiction",
      genres: ["Drama", "Romance", "Adventure"], regions: ["India"], figures: [],
      note: "A love story in the great Indus Valley city. Historians criticised its horses, costumes and plot as mostly invented." },

    { id: "the-story-of-india", era: "asia", title: "The Story of India", format: "Series", released: "2007", network: "BBC Two",
      start: -2600, end: 220, depicted: "Ancient times to today", tier: "accurate",
      genres: ["Documentary"], regions: ["India"], figures: ["Gautama Buddha", "Ashoka"],
      note: "Michael Wood travels India, from the Indus cities and the Buddha to Ashoka's empire and beyond." },

    { id: "the-story-of-china", era: "asia", title: "The Story of China", format: "Series", released: "2016", network: "BBC Two",
      start: -1600, end: 220, depicted: "Ancient times to today", tier: "accurate",
      genres: ["Documentary"], regions: ["China"], figures: ["Confucius", "Qin Shi Huang"],
      note: "Michael Wood's journey through Chinese history, from the first dynasties to today." },

    { id: "the-buddha", era: "asia", title: "The Buddha", format: "Movie", released: "2010", network: "PBS",
      start: -563, end: -483, depicted: "The Buddha's life", tier: "accurate",
      genres: ["Documentary", "Biography"], regions: ["India"], figures: ["Gautama Buddha"],
      note: "Richard Gere narrates the life of the Buddha, with scholars and monks explaining his teachings." },

    { id: "siddhartha", era: "asia", title: "Siddhartha", format: "Movie", released: "1972", network: "Cinema",
      start: -500, end: -500, depicted: "The Buddha's time", tier: "fiction",
      genres: ["Drama"], regions: ["India"], figures: ["Gautama Buddha"],
      note: "Based on Hermann Hesse's novel about a young man searching for meaning who meets the Buddha. A spiritual story, not a history." },

    { id: "little-buddha", era: "asia", title: "Little Buddha", format: "Movie", released: "1993", network: "Cinema",
      start: -563, end: -528, depicted: "Buddha's life; story set in the 1990s", tier: "mixed",
      genres: ["Drama"], regions: ["India", "America"], figures: ["Gautama Buddha"],
      note: "Keanu Reeves plays Prince Siddhartha in flashbacks inside a modern story. The Buddha scenes follow the traditional legend." },

    { id: "confucius", era: "asia", title: "Confucius", format: "Movie", released: "2010", network: "Cinema",
      start: -500, end: -479, depicted: "Confucius' later life", tier: "mixed",
      genres: ["Drama", "Biography"], regions: ["China"], figures: ["Confucius"],
      note: "Chow Yun-fat as the great teacher. Follows his life broadly, with added battles and court drama." },

    { id: "kingdom-2019", era: "asia", title: "Kingdom", format: "Movie", released: "2019", network: "Cinema",
      start: -245, end: -245, depicted: "Warring States, about 245 BCE", tier: "fiction",
      genres: ["Adventure", "War"], regions: ["China"], figures: ["Qin Shi Huang"],
      note: "Japanese film of the hit manga about a war orphan and the young king who will unite China. Based on real people, but mostly invented." },

    { id: "emperor-and-assassin", era: "asia", title: "The Emperor and the Assassin", format: "Movie", released: "1998", network: "Cinema",
      start: -227, end: -227, depicted: "About 227 BCE", tier: "mixed",
      genres: ["Drama", "War"], regions: ["China"], figures: ["Qin Shi Huang", "Jing Ke"],
      note: "Chen Kaige's epic about the real failed plot to kill the future first emperor. The court romance is invented." },

    { id: "hero", era: "asia", title: "Hero", format: "Movie", released: "2002", network: "Cinema",
      start: -227, end: -227, depicted: "About 227 BCE", tier: "mixed",
      genres: ["Adventure", "Drama"], regions: ["China"], figures: ["Qin Shi Huang"],
      note: "Zhang Yimou's colourful martial arts film about assassins and the King of Qin. Inspired by real plots; the heroes are fictional." },

    { id: "emperors-shadow", era: "asia", title: "The Emperor's Shadow", format: "Movie", released: "1996", network: "Cinema",
      start: -221, end: -210, depicted: "Reign of the first emperor", tier: "mixed",
      genres: ["Drama"], regions: ["China"], figures: ["Qin Shi Huang", "Gao Jianli"],
      note: "The first emperor and his childhood friend, a musician, clash over an anthem. Built on a real story, much expanded." },

    { id: "first-emperor-man-who-made-china", era: "asia", title: "The First Emperor: The Man Who Made China", format: "Movie", released: "2006", network: "History",
      start: -221, end: -210, depicted: "Reign of the first emperor", tier: "accurate",
      genres: ["Documentary", "Biography"], regions: ["China"], figures: ["Qin Shi Huang"],
      note: "Docudrama on Qin Shi Huang's life, his wall and the Terracotta Army." },

    { id: "mummy-tomb-of-the-dragon-emperor", era: "asia", title: "The Mummy: Tomb of the Dragon Emperor", format: "Movie", released: "2008", network: "Cinema",
      start: -210, end: -210, depicted: "Opens in ancient China; story set in 1946", tier: "fiction",
      genres: ["Adventure", "Fantasy"], regions: ["China"], figures: [],
      note: "Jet Li as a cursed emperor modelled on Qin Shi Huang, buried with a terracotta army. Only the opening is ancient, and it is fantasy." },

    { id: "asoka", era: "asia", title: "Asoka", format: "Movie", released: "2001", network: "Cinema",
      start: -268, end: -261, depicted: "Ashoka's early reign", tier: "mixed",
      genres: ["Drama", "War", "Romance"], regions: ["India"], figures: ["Ashoka"],
      note: "Shah Rukh Khan as the emperor before he turned to peace after the Kalinga war. The romance is invented." },

    { id: "white-vengeance", era: "asia", title: "White Vengeance", format: "Movie", released: "2011", network: "Cinema",
      start: -206, end: -202, depicted: "Founding of the Han dynasty", tier: "mixed",
      genres: ["Drama", "War"], regions: ["China"], figures: ["Liu Bang", "Xiang Yu"],
      note: "The rivalry between Liu Bang and Xiang Yu after the fall of Qin, built around the famous Hongmen banquet. Dramatised." },

    { id: "dragon-blade", era: "asia", title: "Dragon Blade", format: "Movie", released: "2015", network: "Cinema",
      start: -48, end: -48, depicted: "About 48 BCE", tier: "fiction",
      genres: ["Adventure", "War"], regions: ["China", "Rome"], figures: [],
      note: "Jackie Chan meets a lost Roman legion on the Silk Road. Based on a theory that historians reject." },

    { id: "red-cliff", era: "asia", title: "Red Cliff", format: "Movie", released: "2008", network: "Cinema",
      start: 208, end: 208, depicted: "208 CE", tier: "mixed",
      genres: ["War", "Drama"], regions: ["China"], figures: ["Cao Cao", "Liu Bei", "Sun Quan", "Zhou Yu", "Zhuge Liang"],
      note: "John Woo's epic of the Battle of Red Cliffs. The battle and leaders are real; many details come from the later novel Romance of the Three Kingdoms." },

    { id: "mulan-1998", era: "nwei", title: "Mulan", format: "Movie", released: "1998", network: "Cinema",
      start: 450, end: 450, depicted: "Northern Wei era, 400s CE", tier: "fiction",
      genres: ["Animation", "Musical", "Adventure"], regions: ["China"], figures: [],
      note: "Disney's take on the Ballad of Mulan, a folk poem about a woman who fights in her father's place. Mulan is a legend, not a recorded person, and the film adds a dragon sidekick and Huns." },

    { id: "mulan-rise-of-a-warrior", era: "nwei", title: "Mulan: Rise of a Warrior", format: "Movie", released: "2009", network: "Cinema",
      start: 450, end: 450, depicted: "Northern Wei era, 400s CE", tier: "fiction",
      genres: ["War", "Drama"], regions: ["China"], figures: [],
      note: "Chinese live-action version starring Zhao Wei, told as a gritty war drama. Closer to the spirit of the old poem, but still a legend." },

    { id: "mulan-2020", era: "nwei", title: "Mulan", format: "Movie", released: "2020", network: "Cinema",
      start: 450, end: 450, depicted: "Northern Wei era, 400s CE", tier: "fiction",
      genres: ["Adventure", "Drama", "War"], regions: ["China"], figures: [],
      note: "Disney's live-action remake, without songs or the dragon. Adds magic powers and a witch; the legend is retold freely." },

    // ---- Tudor & Renaissance onward ----
    { id: "spanish-princess", title: "The Spanish Princess", format: "Series", released: "2019–2020", network: "Starz",
      start: 1501, end: 1520, depicted: "1501–c. 1520", tier: "mixed",
      genres: ["Drama", "Romance"], regions: ["England", "Spain"],
      figures: ["Catherine of Aragon", "Henry VIII", "Margaret Beaufort"],
      note: "Follows Catherine of Aragon's real path to the throne, but much of the romance and court intrigue is invented." },

    { id: "the-tudors", title: "The Tudors", format: "Series", released: "2007–2010", network: "Showtime",
      start: 1518, end: 1547, tier: "mixed",
      genres: ["Drama", "Romance", "Political"], regions: ["England"],
      figures: ["Henry VIII", "Anne Boleyn", "Catherine of Aragon", "Thomas More", "Cardinal Wolsey", "Thomas Cromwell"],
      note: "The big events (six wives, the break with Rome) are real. Henry stays young and slim, and two of his sisters are merged into one." },

    { id: "other-boleyn-girl", title: "The Other Boleyn Girl", format: "Movie", released: "2008", network: "Cinema",
      start: 1520, end: 1536, tier: "fiction",
      genres: ["Drama", "Romance"], regions: ["England"],
      figures: ["Anne Boleyn", "Mary Boleyn", "Henry VIII"],
      note: "Mary Boleyn's affair with Henry is real, but the sibling rivalry and many key scenes are the novelist's invention." },

    { id: "wolf-hall", title: "Wolf Hall", format: "Series", released: "2015, 2024", network: "BBC",
      start: 1529, end: 1540, tier: "accurate",
      genres: ["Drama", "Political", "Biography"], regions: ["England"],
      figures: ["Thomas Cromwell", "Henry VIII", "Anne Boleyn", "Thomas More", "Cardinal Wolsey"],
      note: "Praised for its research and candlelit realism. It does paint Thomas More darker and Cromwell kinder than many historians would." },

    { id: "elizabeth", title: "Elizabeth", format: "Movie", released: "1998", network: "Cinema",
      start: 1554, end: 1563, tier: "mixed",
      genres: ["Drama", "Biography", "Political"], regions: ["England"],
      figures: ["Elizabeth I", "Robert Dudley", "Francis Walsingham", "Mary I"],
      note: "Captures Elizabeth's rise, but squeezes decades of plots into a few years and changes who died when." },

    { id: "reign", title: "Reign", format: "Series", released: "2013–2017", network: "The CW",
      start: 1557, end: 1587, tier: "fiction",
      genres: ["Romance", "Drama"], regions: ["France", "Scotland"],
      figures: ["Mary, Queen of Scots", "Francis II", "Catherine de' Medici", "Elizabeth I"],
      note: "Real names, invented everything else: modern gowns, love triangles and a lot of supernatural mystery." },

    { id: "mary-queen-of-scots", title: "Mary Queen of Scots", format: "Movie", released: "2018", network: "Cinema",
      start: 1561, end: 1587, tier: "mixed",
      genres: ["Drama", "Biography", "Political"], regions: ["Scotland", "England"],
      figures: ["Mary, Queen of Scots", "Elizabeth I", "Lord Darnley"],
      note: "Follows the real rivalry, but the two queens never met in person, as they do in the film's big scene." },

    { id: "shakespeare-in-love", title: "Shakespeare in Love", format: "Movie", released: "1998", network: "Cinema",
      start: 1593, end: 1593, tier: "fiction",
      genres: ["Comedy", "Romance"], regions: ["England"],
      figures: ["William Shakespeare", "Elizabeth I", "Christopher Marlowe"],
      note: "A playful invented love story. The theatre world of 1590s London is lovingly recreated." },

    { id: "shogun", title: "Shōgun", format: "Series", released: "2024", network: "FX / Hulu",
      start: 1600, end: 1600, tier: "mixed",
      genres: ["Drama", "Political", "War"], regions: ["Japan"],
      figures: ["Tokugawa Ieyasu", "William Adams"],
      note: "Characters are renamed versions of real people (Toranaga is based on Tokugawa Ieyasu). The period detail is meticulous." },

    { id: "musketeers", title: "The Musketeers", format: "Series", released: "2014–2016", network: "BBC",
      start: 1630, end: 1640, tier: "fiction",
      genres: ["Adventure", "Drama"], regions: ["France"],
      figures: ["Louis XIII", "Cardinal Richelieu", "Anne of Austria"],
      note: "Swashbuckling fiction from Dumas. The king and cardinal were real, the adventures were not." },

    { id: "versailles", title: "Versailles", format: "Series", released: "2015–2018", network: "Canal+",
      start: 1667, end: 1686, tier: "mixed",
      genres: ["Drama", "Political", "Romance"], regions: ["France"],
      figures: ["Louis XIV", "Philippe d'Orléans", "Madame de Montespan"],
      note: "The building of Versailles and court politics are real. Many plots and the steamy parts are dramatised." },

    { id: "the-favourite", title: "The Favourite", format: "Movie", released: "2018", network: "Cinema",
      start: 1708, end: 1711, tier: "mixed",
      genres: ["Comedy", "Drama", "Political"], regions: ["England"],
      figures: ["Queen Anne", "Sarah Churchill", "Abigail Masham"],
      note: "The rivalry for Queen Anne's favour is real. The dark humour, dialogue and much of the intimacy are invented." },

    { id: "outlander", title: "Outlander", format: "Series", released: "2014–", network: "Starz",
      start: 1743, end: 1781, depicted: "1743 onward", tier: "mixed",
      genres: ["Romance", "Fantasy", "Adventure", "War"], regions: ["Scotland", "America"],
      figures: ["Bonnie Prince Charlie", "George Washington"],
      note: "Time travel romance, but the Jacobite rising, Culloden and the American Revolution are carefully researched." },

    { id: "the-great", title: "The Great", format: "Series", released: "2020–2023", network: "Hulu",
      start: 1745, end: 1762, tier: "fiction",
      genres: ["Comedy", "Drama", "Political"], regions: ["Russia"],
      figures: ["Catherine the Great", "Peter III"],
      note: "Calls itself \"an occasionally true story\". Catherine really did overthrow Peter, but nearly everything else is satire." },

    { id: "queen-charlotte", title: "Queen Charlotte: A Bridgerton Story", format: "Series", released: "2023", network: "Netflix",
      start: 1761, end: 1817, tier: "fiction",
      genres: ["Romance", "Drama"], regions: ["England"],
      figures: ["Queen Charlotte", "George III"],
      note: "George III's illness and his marriage to Charlotte are real. Same king as in Hamilton! The romance and society are reimagined." },

    { id: "belle", title: "Belle", format: "Movie", released: "2013", network: "Cinema",
      start: 1769, end: 1783, tier: "mixed",
      genres: ["Drama", "Romance", "Biography"], regions: ["England"],
      figures: ["Dido Elizabeth Belle", "Lord Mansfield"],
      note: "Dido Belle and the Zong slave ship case are real. Her romance and her role in the ruling are largely invented." },

    { id: "marie-antoinette", title: "Marie Antoinette", format: "Movie", released: "2006", network: "Cinema",
      start: 1770, end: 1789, tier: "mixed",
      genres: ["Drama", "Biography"], regions: ["France"],
      figures: ["Marie Antoinette", "Louis XVI"],
      note: "Sticks to the main facts of her life, with a deliberately modern soundtrack and even a pair of sneakers on screen." },

    { id: "john-adams", title: "John Adams", format: "Series", released: "2008", network: "HBO",
      start: 1770, end: 1826, tier: "accurate",
      genres: ["Drama", "Biography", "Political"], regions: ["America", "France", "England"],
      figures: ["John Adams", "Abigail Adams", "George Washington", "Thomas Jefferson", "Benjamin Franklin", "George III"],
      note: "Based on David McCullough's biography and closely follows letters and records, with some invented scenes." },

    { id: "the-duchess", title: "The Duchess", format: "Movie", released: "2008", network: "Cinema",
      start: 1774, end: 1792, tier: "mixed",
      genres: ["Drama", "Romance", "Biography"], regions: ["England"],
      figures: ["Georgiana Cavendish", "Duke of Devonshire", "Charles Grey"],
      note: "Georgiana's unhappy marriage and love affair are real, condensed for drama." },

    { id: "hamilton", title: "Hamilton", format: "Movie", released: "2020 (filmed stage show)", network: "Disney+",
      start: 1776, end: 1804, tier: "mixed",
      genres: ["Musical", "Biography", "Political"], regions: ["America"],
      figures: ["Alexander Hamilton", "George Washington", "Aaron Burr", "Thomas Jefferson", "George III"],
      note: "Real events told through hip-hop with a diverse cast. Some timelines and relationships are changed for the story." },

    { id: "poldark", title: "Poldark", format: "Series", released: "2015–2019", network: "BBC",
      start: 1783, end: 1801, tier: "mixed",
      genres: ["Drama", "Romance", "Adventure"], regions: ["England"],
      figures: ["William Pitt the Younger"],
      note: "Fictional family set against real Cornish mining hardship and the wars with France." },

    { id: "madness-of-king-george", title: "The Madness of King George", format: "Movie", released: "1994", network: "Cinema",
      start: 1788, end: 1789, tier: "accurate",
      genres: ["Drama", "Biography", "Political"], regions: ["England"],
      figures: ["George III", "Queen Charlotte", "George IV", "William Pitt the Younger"],
      note: "A close account of the king's 1788 illness and the Regency crisis, with events compressed into a shorter time." },

    { id: "napoleon", title: "Napoleon", format: "Movie", released: "2023", network: "Cinema",
      start: 1793, end: 1821, tier: "mixed",
      genres: ["War", "Biography", "Drama"], regions: ["France"],
      figures: ["Napoleon Bonaparte", "Joséphine de Beauharnais", "Duke of Wellington"],
      note: "The battles and the marriage are real, but historians criticised many scenes, like Napoleon firing on the pyramids." },

    { id: "pride-and-prejudice", title: "Pride & Prejudice", format: "Movie", released: "2005", network: "Cinema",
      start: 1797, end: 1797, depicted: "c. 1797", tier: "fiction",
      genres: ["Romance", "Drama"], regions: ["England"],
      figures: [],
      note: "Jane Austen's fictional story. No real events, but a faithful picture of country life for the landed gentry." },

    { id: "master-and-commander", title: "Master and Commander", format: "Movie", released: "2003", network: "Cinema",
      start: 1805, end: 1805, tier: "mixed",
      genres: ["Adventure", "War"], regions: ["At sea"],
      figures: [],
      note: "A fictional ship and crew, but life aboard a Napoleonic-era warship is shown with rare accuracy." },

    { id: "bridgerton", title: "Bridgerton", format: "Series", released: "2020–", network: "Netflix",
      start: 1813, end: 1815, depicted: "1813 onward", tier: "fiction",
      genres: ["Romance", "Drama"], regions: ["England"],
      figures: ["Queen Charlotte", "George III"],
      note: "A Regency fantasy: modern music, a reimagined society, and fictional families around a real queen." },

    { id: "les-miserables", title: "Les Misérables", format: "Movie", released: "2012", network: "Cinema",
      start: 1815, end: 1832, tier: "mixed",
      genres: ["Musical", "Drama"], regions: ["France"],
      figures: [],
      note: "Fictional characters, but the June Rebellion of 1832 at the climax really happened. It is not the French Revolution!" },

    { id: "gentleman-jack", title: "Gentleman Jack", format: "Series", released: "2019–2022", network: "BBC / HBO",
      start: 1832, end: 1835, tier: "accurate",
      genres: ["Drama", "Biography", "Romance"], regions: ["England"],
      figures: ["Anne Lister", "Ann Walker"],
      note: "Built from Anne Lister's own coded diaries, some lines are quoted almost word for word." },

    { id: "young-victoria", title: "The Young Victoria", format: "Movie", released: "2009", network: "Cinema",
      start: 1836, end: 1840, tier: "mixed",
      genres: ["Romance", "Biography", "Drama"], regions: ["England"],
      figures: ["Queen Victoria", "Prince Albert", "Lord Melbourne"],
      note: "The courtship is real. Albert was not actually hit by a bullet shielding Victoria in the 1840 assassination attempt." },

    { id: "victoria", title: "Victoria", format: "Series", released: "2016–2019", network: "ITV",
      start: 1837, end: 1851, tier: "mixed",
      genres: ["Drama", "Romance", "Biography"], regions: ["England"],
      figures: ["Queen Victoria", "Prince Albert", "Lord Melbourne", "Robert Peel"],
      note: "Real events and people, but the romance with Lord Melbourne is played up far beyond the evidence." },

    { id: "12-years-a-slave", title: "12 Years a Slave", format: "Movie", released: "2013", network: "Cinema",
      start: 1841, end: 1853, tier: "accurate",
      genres: ["Drama", "Biography"], regions: ["America"],
      figures: ["Solomon Northup"],
      note: "Closely based on Solomon Northup's own 1853 memoir of being kidnapped and enslaved." },

    { id: "harriet", title: "Harriet", format: "Movie", released: "2019", network: "Cinema",
      start: 1849, end: 1863, tier: "mixed",
      genres: ["Drama", "Biography", "War"], regions: ["America"],
      figures: ["Harriet Tubman", "Frederick Douglass"],
      note: "Tubman's escape and rescues are real. The main villain, a slave catcher, is invented." },

    { id: "little-women", title: "Little Women", format: "Movie", released: "2019", network: "Cinema",
      start: 1861, end: 1868, tier: "fiction",
      genres: ["Drama", "Romance"], regions: ["America"],
      figures: [],
      note: "Louisa May Alcott's fictional family, loosely based on her own, during and after the Civil War." },

    { id: "lincoln", title: "Lincoln", format: "Movie", released: "2012", network: "Cinema",
      start: 1865, end: 1865, tier: "accurate",
      genres: ["Drama", "Political", "Biography"], regions: ["America"],
      figures: ["Abraham Lincoln", "Mary Todd Lincoln", "Thaddeus Stevens"],
      note: "A detailed look at passing the 13th Amendment. A few vote details were changed for drama." },

    { id: "gilded-age", title: "The Gilded Age", format: "Series", released: "2022–", network: "HBO",
      start: 1882, end: 1885, depicted: "1882 onward", tier: "mixed",
      genres: ["Drama", "Romance"], regions: ["America"],
      figures: ["Caroline Astor", "Ward McAllister"],
      note: "Fictional families in a real New York society war between old money and new, with real figures like Mrs Astor." }
  ]
};
