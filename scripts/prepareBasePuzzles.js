const puzzles = [
  {
    words: ["CIGAR", "IGLOO", "GLORY", "AORTA", "ROYAL"],
    acrossClues: [
      "Rolled smoke saved for a celebration",
      "Shelter made of packed snow bricks",
      "Honor earned through achievement",
      "Body's largest artery",
      "Fit for a queen or king"
    ],
    downClues: [
      "Stogie, for example",
      "Dwelling built from ice blocks",
      "Radiant splendor",
      "Heart's main exit lane",
      "Like a monarch's decree"
    ]
  },
  {
    words: ["REBUT", "EARTH", "BRUTE", "UTTER", "THERE"],
    acrossClues: [
      "Argue back against a claim",
      "Third rock from the sun",
      "Savage, uncivilized sort",
      "Speak aloud",
      "Opposite of here"
    ],
    downClues: [
      "Counter in a debate",
      "Soil underfoot",
      "Beastly fellow",
      "Absolute, as silence",
      "Word pointing to a location"
    ]
  },
  {
    words: ["EVADE", "VEGAN", "AGENT", "DANCE", "ENTER"],
    acrossClues: [
      "Give a tricky question the slip",
      "Plant-based eater",
      "Representative acting on behalf of someone",
      "Move rhythmically to music",
      "Come inside"
    ],
    downClues: [
      "Dodge capture",
      "Avoiding all animal products",
      "Spy, perhaps",
      "Prom night activity",
      "Hit the return key"
    ]
  },
  {
    words: ["NAVAL", "AGILE", "VISTA", "ALTAR", "LEARN"],
    acrossClues: [
      "Relating to warships",
      "Quick on one's feet",
      "Panoramic view",
      "Wedding platform",
      "Pick up knowledge"
    ],
    downClues: [
      "Pertaining to the fleet",
      "Gymnast's trait",
      "Scenic sightline",
      "Sacred table",
      "Study successfully"
    ]
  },
  {
    words: ["HEATH", "EERIE", "AROMA", "TIMER", "HEART"],
    acrossClues: [
      "Open stretch of uncultivated land",
      "Spine-tingling",
      "Pleasant scent",
      "Kitchen countdown device",
      "Organ that pumps blood"
    ],
    downClues: [
      "Heather-covered plain",
      "Ghost-story vibe",
      "Soup's inviting signal",
      "Clock for short intervals",
      "Symbol of love"
    ]
  },
  {
    words: ["DWARF", "WIDER", "ADOBE", "REBUS", "FRESH"],
    acrossClues: [
      "Snow White companion",
      "More broad",
      "Sun-dried brick",
      "Picture puzzle",
      "Just picked"
    ],
    downClues: [
      "Shrink to a small size",
      "Less narrow",
      "Southwestern building material",
      "Puzzle with images and letters",
      "Unstale"
    ]
  },
  {
    words: ["MODEL", "OPERA", "DEPOT", "ERODE", "LATER"],
    acrossClues: [
      "Fashion runway pro",
      "Grand musical drama",
      "Train station",
      "Wear away slowly",
      "Afterward"
    ],
    downClues: [
      "Scale replica",
      "Work for diva and tenor",
      "Bus hub",
      "Be reduced by wind or water",
      "Not now"
    ]
  },
  {
    words: ["KARMA", "AVAIL", "RAISE", "MISER", "ALERT"],
    acrossClues: [
      "Spiritual cause-and-effect",
      "Use to one's advantage",
      "Increase someone's salary",
      "Stingy hoarder",
      "Wide awake"
    ],
    downClues: [
      "Future shaped by past deeds",
      "Benefit oneself",
      "Lift upward",
      "One tight with money",
      "Warning signal"
    ]
  },
  {
    words: ["ABATE", "BARON", "ARENA", "TONIC", "ENACT"],
    acrossClues: [
      "Lessen in intensity",
      "Titled nobleman",
      "Sports venue",
      "Carbonated mixer",
      "Make into law"
    ],
    downClues: [
      "Die down",
      "Landholding lord",
      "Site for gladiators",
      "Invigorating elixir",
      "Put a statute on the books"
    ]
  },
  {
    words: ["MAJOR", "ACUTE", "JUNTA", "OTTER", "REARM"],
    acrossClues: [
      "Primary field of college study",
      "Sharp-angled",
      "Group seizing power",
      "Playful river mammal",
      "Supply weapons again"
    ],
    downClues: [
      "High military rank",
      "Severe and sudden",
      "Coup leaders",
      "Shell-cracking swimmer",
      "Equip for battle anew"
    ]
  },
  {
    words: ["DEATH", "EERIE", "AROMA", "TIMER", "HEART"],
    acrossClues: [
      "Life's final act",
      "Hair-raising",
      "Pleasant kitchen smell",
      "Stopwatch cousin",
      "Card-suit symbol"
    ],
    downClues: [
      "Opposite of birth",
      "Giving goosebumps",
      "Coffeehouse allure",
      "Device that dings when done",
      "Valentine's Day icon"
    ]
  },
  {
    words: ["FRESH", "RELAY", "ELITE", "SATIN", "HYENA"],
    acrossClues: [
      "Straight from the oven",
      "Pass-the-baton race",
      "Top echelon",
      "Glossy fabric",
      "Laughing scavenger"
    ],
    downClues: [
      "Cheeky",
      "Transmit again",
      "Privileged few",
      "Silky material",
      "Striped plains prowler"
    ]
  },
  {
    words: ["CRUST", "RULER", "ULTRA", "SERUM", "TRAMP"],
    acrossClues: [
      "Outer edge of a pizza",
      "Measuring stick",
      "Extremely radical",
      "Fluid used in a vaccine",
      "Long, heavy-footed walk"
    ],
    downClues: [
      "Baker's browned top layer",
      "Monarch on a throne",
      "Prefix meaning beyond",
      "Beauty counter booster",
      "Itinerant wanderer"
    ]
  },
  {
    words: ["ABASE", "BEGAN", "AGENT", "SANER", "ENTRY"],
    acrossClues: [
      "Humiliate",
      "Started",
      "Talent scout",
      "More rational",
      "Doorway"
    ],
    downClues: [
      "Lower in rank",
      "Came into being",
      "Secret operative",
      "Less crazy",
      "Contest submission"
    ]
  },
  {
    words: ["REACT", "EAGLE", "AGREE", "CLEAT", "TEETH"],
    acrossClues: [
      "Respond emotionally",
      "Score of two-under-par",
      "See eye to eye",
      "Spiked athletic shoe",
      "Dentist's concern"
    ],
    downClues: [
      "Have a chemical response",
      "Large raptor",
      "Give assent",
      "Grip on a soccer shoe",
      "Gear cogs"
    ]
  },
  {
    words: ["FLOSS", "LAPEL", "OPINE", "SENSE", "SLEEP"],
    acrossClues: [
      "Dental string",
      "Suit collar fold",
      "State an opinion",
      "Perception like sight",
      "Forty winks"
    ],
    downClues: [
      "Glide between molars",
      "Boutonniere spot",
      "Offer commentary",
      "Intuition",
      "Slumber"
    ]
  },
  {
    words: ["CROAK", "ROBIN", "OBESE", "AISLE", "KNEEL"],
    acrossClues: [
      "Frog's sound",
      "Red-breasted bird",
      "Dangerously overweight",
      "Path between seats",
      "Drop to both knees"
    ],
    downClues: [
      "Die, colloquially",
      "Bird that heralds spring",
      "In need of a dramatic diet",
      "Wedding walkway",
      "Adopt a prayer posture"
    ]
  },
  {
    words: ["STAFF", "TONAL", "ANGLE", "FALSE", "FLEET"],
    acrossClues: [
      "Set of employees",
      "Related to musical pitch",
      "Geometric figure formed by two rays",
      "Not true",
      "Group of ships"
    ],
    downClues: [
      "Support stick for hikers",
      "Concerned with key signature",
      "Fish for information",
      "Dishonest",
      "Quick on one's feet"
    ]
  },
  {
    words: ["PAPER", "AWARE", "PAGAN", "ERASE", "RENEW"],
    acrossClues: [
      "Material made from wood pulp",
      "Conscious of a fact or situation",
      "A person holding religious beliefs other than those of the main world religions",
      "Remove all traces of",
      "Resume an activity after an interruption"
    ],
    downClues: [
      "A newspaper or academic article",
      "Having knowledge or perception",
      "A follower of a polytheistic religion",
      "Rub out or obliterate",
      "Give fresh life or strength to"
    ]
  },
  {
    words: ["UNFED", "NERVE", "FRAIL", "EVICT", "DELTA"],
    acrossClues: [
      "Still waiting for breakfast",
      "Courage",
      "Delicate in health",
      "Force from an apartment",
      "River-mouth landform"
    ],
    downClues: [
      "Empty-stomached",
      "Boldness; audacity",
      "Prone to breaking",
      "Serve with a removal notice",
      "Greek letter after gamma"
    ]
  },
  {
    words: ["WHELP", "HOVER", "EVADE", "LEDGE", "PREEN"],
    acrossClues: [
      "Puppy",
      "Stay suspended",
      "Slip away from",
      "Shelf-like rock projection",
      "Groom feathers"
    ],
    downClues: [
      "Give birth to pups",
      "Move in place like a hummingbird",
      "Sidestep responsibilities",
      "Window sill",
      "Admire oneself in a mirror"
    ]
  },
  {
    words: ["DIGIT", "INANE", "GAUGE", "INGOT", "TEETH"],
    acrossClues: [
      "Number between 0 and 9",
      "Silly",
      "Measure precisely",
      "Cast metal bar",
      "Chompers"
    ],
    downClues: [
      "Finger or toe",
      "Lacking sense",
      "Fuel indicator on a dash",
      "Gold brick",
      "The business end of a zipper"
    ]
  },
  {
    words: ["CRATE", "RAVEN", "AVERT", "TERSE", "ENTER"],
    acrossClues: [
      "Shipping box",
      "Large black bird",
      "Prevent",
      "Brief and to the point",
      "Step inside"
    ],
    downClues: [
      "Slatted fruit box",
      "Bird in a Poe poem",
      "Turn one's eyes away",
      "Economical with words",
      "Join a competition"
    ]
  },
  {
    words: ["FORTH", "OPERA", "REFER", "TREAD", "HARDY"],
    acrossClues: [
      "Out into view",
      "Stage work with arias",
      "Mention",
      "Step",
      "Tough"
    ],
    downClues: [
      "Forward, as progress",
      "La Scala presentation",
      "Send a patient to a specialist",
      "Tire's footprint",
      "Author Thomas of 'Tess'"
    ]
  },
  {
    words: ["FIRST", "INANE", "RACER", "SNEER", "TERRA"],
    acrossClues: [
      "Winning place",
      "Ridiculously empty-headed",
      "Indy driver",
      "Derisive curl of the lip",
      "Earth, to ancient Romans"
    ],
    downClues: [
      "Opening installment",
      "Brain-numbingly dumb",
      "Sprint competitor",
      "Disdainful expression",
      "Prefix meaning land"
    ]
  },
  {
    words: ["FIRST", "IRATE", "RADAR", "STAIR", "TERRA"],
    acrossClues: [
      "Earliest in sequence",
      "Seeing red",
      "Blip producer",
      "Step in a set",
      "Planet Earth, poetically"
    ],
    downClues: [
      "Primary",
      "Angered",
      "Pilot's detection aid",
      "Rise between floors",
      "Mother Earth, for short"
    ]
  },
  {
    words: ["STAND", "TENOR", "ANNOY", "NOOSE", "DRYER"],
    acrossClues: [
      "Stationary booth",
      "Operatic voice type",
      "Irritate",
      "Looped rope knot",
      "Laundry appliance"
    ],
    downClues: [
      "Take a position on an issue",
      "Overall meaning or tone",
      "Bug",
      "Hangman's tool",
      "Salon hot-air machine"
    ]
  },
  {
    words: ["DRAIN", "RHINO", "AIDER", "INERT", "NORTH"],
    acrossClues: [
      "Empty the tub",
      "Horned safari heavyweight",
      "Helper",
      "Chemically inactive",
      "Compass direction"
    ],
    downClues: [
      "Sink outlet",
      "Animal with a prominent horn",
      "___ and abettor",
      "Motionless",
      "Up on most maps"
    ]
  },
  {
    words: ["STOUT", "TERSE", "ORGAN", "USAGE", "TENET"],
    acrossClues: [
      "Dark, heavy beer",
      "Pithy",
      "Instrument with pipes",
      "How a word is typically used",
      "Core belief"
    ],
    downClues: [
      "Sturdy and thickset",
      "Short and curt",
      "Body part like a liver",
      "Dictionary guide section",
      "Doctrine"
    ]
  },
  {
    words: ["PANEL", "AGORA", "NOMAD", "ERASE", "LADEN"],
    acrossClues: [
      "Discussion group",
      "Ancient Greek marketplace",
      "Wanderer",
      "Delete",
      "Heavily loaded"
    ],
    downClues: [
      "Section of a comic strip",
      "Assembly place of Athens",
      "One who roams with the seasons",
      "Wipe from a whiteboard",
      "Burdened"
    ]
  },
  {
    words: ["CRASS", "RECAP", "ACUTE", "SATIN", "SPEND"],
    acrossClues: [
      "Insensitive",
      "Summary after the game",
      "Angle less than 90 degrees",
      "Shiny cloth",
      "Shell out cash"
    ],
    downClues: [
      "Tactless",
      "Go over the highlights again",
      "Sudden and severe",
      "Material for a prom dress",
      "Use up a resource"
    ]
  }
];

function buildPuzzle({ words, acrossClues, downClues }) {
  if (words.length !== 5) throw new Error('Each puzzle must have exactly five words.');
  if (acrossClues.length !== 5 || downClues.length !== 5) {
    throw new Error('Provide exactly five across and five down clues.');
  }

  const grid = words.map(word => word.split(''));
  const clues = [];

  for (let i = 0; i < 5; i += 1) {
    clues.push({
      number: i + 1,
      direction: 'across',
      clue: acrossClues[i],
      row: i,
      col: 0,
      length: 5
    });
  }

  for (let i = 0; i < 5; i += 1) {
    clues.push({
      number: 6 + i,
      direction: 'down',
      clue: downClues[i],
      row: 0,
      col: i,
      length: 5
    });
  }

  return { grid, clues };
}

const built = puzzles.map(buildPuzzle);

if (require.main === module) {
  console.log(JSON.stringify(built, null, 2));
}

module.exports = built;
