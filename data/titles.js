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
    depicted  optional label shown instead of "start–end" (e.g. "c. 1797")
    tier      "accurate" | "mixed" | "fiction"
    genres    any of GENRES below
    regions   where the story takes place
    figures   real historical people who appear (used for connections)
    note      one or two sentences: real history vs. fiction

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
    { id: "tudor",     label: "Tudor & Renaissance", from: 1500, to: 1602 },
    { id: "stuart",    label: "Baroque & Stuart age", from: 1603, to: 1713 },
    { id: "georgian",  label: "Georgian & Revolutions", from: 1714, to: 1810 },
    { id: "regency",   label: "Regency", from: 1811, to: 1836 },
    { id: "victorian", label: "Victorian age", from: 1837, to: 1901 }
  ],

  GENRES: ["Drama", "Romance", "Comedy", "Musical", "Biography", "Political", "War", "Adventure", "Fantasy"],

  EVENTS: [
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
