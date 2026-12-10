export type WordCategory =
  | 'Technology'
  | 'Programming'
  | 'Animals'
  | 'Fruits'
  | 'Countries'
  | 'Science'
  | 'Sports'
  | 'Education'
  | 'Movies';

export type DifficultyLevel = 'easy' | 'medium' | 'hard';

export interface WordEntry {
  word: string;
  category: WordCategory;
  difficulty: DifficultyLevel;
  description: string;
}

export const CATEGORIES: WordCategory[] = [
  'Technology',
  'Programming',
  'Animals',
  'Fruits',
  'Countries',
  'Science',
  'Sports',
  'Education',
  'Movies',
];

/**
 * 108 curated words across 9 categories (12 per category: 4 easy, 4 medium, 4 hard).
 * All words contain only A-Z alphabetical characters for clean Hangman gameplay.
 */
export const WORD_BANK: WordEntry[] = [
  // Technology (12)
  { word: 'laptop', category: 'Technology', difficulty: 'easy', description: 'Portable personal computer with a folding screen.' },
  { word: 'camera', category: 'Technology', difficulty: 'easy', description: 'Device used to capture still photos or video.' },
  { word: 'tablet', category: 'Technology', difficulty: 'easy', description: 'Flat touchscreen computer larger than a phone.' },
  { word: 'router', category: 'Technology', difficulty: 'easy', description: 'Networking device that directs internet traffic.' },
  { word: 'battery', category: 'Technology', difficulty: 'medium', description: 'Cell or pack that stores electrical energy.' },
  { word: 'firewall', category: 'Technology', difficulty: 'medium', description: 'Security barrier that filters network traffic.' },
  { word: 'bluetooth', category: 'Technology', difficulty: 'medium', description: 'Short-range wireless standard for connecting peripherals.' },
  { word: 'satellite', category: 'Technology', difficulty: 'medium', description: 'Object orbiting Earth to relay signals or images.' },
  { word: 'microchip', category: 'Technology', difficulty: 'hard', description: 'Tiny wafer of silicon holding integrated circuits.' },
  { word: 'bandwidth', category: 'Technology', difficulty: 'hard', description: 'Maximum data transfer rate across a network path.' },
  { word: 'encryption', category: 'Technology', difficulty: 'hard', description: 'Scrambling data so only authorized parties can read it.' },
  { word: 'hologram', category: 'Technology', difficulty: 'hard', description: 'Three-dimensional image formed by light interference.' },

  // Programming (12)
  { word: 'string', category: 'Programming', difficulty: 'easy', description: 'Data type representing a sequence of characters.' },
  { word: 'array', category: 'Programming', difficulty: 'easy', description: 'Indexed collection storing multiple values in order.' },
  { word: 'python', category: 'Programming', difficulty: 'easy', description: 'Popular high-level language named after a comedy troupe.' },
  { word: 'loop', category: 'Programming', difficulty: 'easy', description: 'Control structure that repeats a block of code.' },
  { word: 'function', category: 'Programming', difficulty: 'medium', description: 'Reusable block of code that performs a specific task.' },
  { word: 'variable', category: 'Programming', difficulty: 'medium', description: 'Named container in memory that holds a value.' },
  { word: 'compiler', category: 'Programming', difficulty: 'medium', description: 'Program that translates source code into machine code.' },
  { word: 'database', category: 'Programming', difficulty: 'medium', description: 'Organized system for storing and querying structured data.' },
  { word: 'recursion', category: 'Programming', difficulty: 'hard', description: 'Technique where a function calls itself until a base case.' },
  { word: 'algorithm', category: 'Programming', difficulty: 'hard', description: 'Step-by-step procedure for solving a computational problem.' },
  { word: 'closure', category: 'Programming', difficulty: 'hard', description: 'Function bundled together with references to its lexical scope.' },
  { word: 'polymorphism', category: 'Programming', difficulty: 'hard', description: 'OOP principle allowing one interface for multiple data types.' },

  // Animals (12)
  { word: 'tiger', category: 'Animals', difficulty: 'easy', description: 'Striped big cat native to Asian forests.' },
  { word: 'otter', category: 'Animals', difficulty: 'easy', description: 'Playful aquatic mammal known for floating on its back.' },
  { word: 'eagle', category: 'Animals', difficulty: 'easy', description: 'Large bird of prey with sharp eyesight.' },
  { word: 'panda', category: 'Animals', difficulty: 'easy', description: 'Black-and-white bear that feeds primarily on bamboo.' },
  { word: 'dolphin', category: 'Animals', difficulty: 'medium', description: 'Intelligent marine mammal that uses echolocation.' },
  { word: 'penguin', category: 'Animals', difficulty: 'medium', description: 'Flightless tuxedo-patterned bird built for swimming.' },
  { word: 'cheetah', category: 'Animals', difficulty: 'medium', description: 'Fastest land mammal capable of explosive sprints.' },
  { word: 'octopus', category: 'Animals', difficulty: 'medium', description: 'Clever ocean creature with eight flexible arms.' },
  { word: 'chameleon', category: 'Animals', difficulty: 'hard', description: 'Tree-dwelling lizard famous for shifting skin colors.' },
  { word: 'platypus', category: 'Animals', difficulty: 'hard', description: 'Egg-laying Australian mammal with a duck-like bill.' },
  { word: 'albatross', category: 'Animals', difficulty: 'hard', description: 'Oceanic seabird with one of the widest wingspans.' },
  { word: 'porcupine', category: 'Animals', difficulty: 'hard', description: 'Rodent defended by thousands of sharp quills.' },

  // Fruits (12)
  { word: 'mango', category: 'Fruits', difficulty: 'easy', description: 'Sweet tropical stone fruit with golden flesh.' },
  { word: 'peach', category: 'Fruits', difficulty: 'easy', description: 'Fuzzy-skinned summer fruit with a single large pit.' },
  { word: 'grape', category: 'Fruits', difficulty: 'easy', description: 'Small round berry growing in clusters on vines.' },
  { word: 'lemon', category: 'Fruits', difficulty: 'easy', description: 'Bright yellow citrus fruit prized for its tart juice.' },
  { word: 'apricot', category: 'Fruits', difficulty: 'medium', description: 'Small velvety orange fruit related to plums.' },
  { word: 'avocado', category: 'Fruits', difficulty: 'medium', description: 'Creamy green fruit rich in healthy fats.' },
  { word: 'coconut', category: 'Fruits', difficulty: 'medium', description: 'Large tropical palm seed filled with sweet water.' },
  { word: 'papaya', category: 'Fruits', difficulty: 'medium', description: 'Orange tropical melon-like fruit with black seeds.' },
  { word: 'pineapple', category: 'Fruits', difficulty: 'hard', description: 'Spiky tropical fruit topped with a leafy crown.' },
  { word: 'blueberry', category: 'Fruits', difficulty: 'hard', description: 'Small indigo berry packed with antioxidants.' },
  { word: 'pomegranate', category: 'Fruits', difficulty: 'hard', description: 'Ruby-red fruit filled with hundreds of juicy arils.' },
  { word: 'tangerine', category: 'Fruits', difficulty: 'hard', description: 'Easy-to-peel sweet orange citrus variety.' },

  // Countries (12)
  { word: 'brazil', category: 'Countries', difficulty: 'easy', description: 'Largest South American nation, home to the Amazon.' },
  { word: 'japan', category: 'Countries', difficulty: 'easy', description: 'East Asian island nation known as the Land of the Rising Sun.' },
  { word: 'canada', category: 'Countries', difficulty: 'easy', description: 'Northern North American country famous for maple leaves.' },
  { word: 'egypt', category: 'Countries', difficulty: 'easy', description: 'North African nation famed for ancient pyramids along the Nile.' },
  { word: 'iceland', category: 'Countries', difficulty: 'medium', description: 'Nordic island nation of volcanoes, geysers, and glaciers.' },
  { word: 'morocco', category: 'Countries', difficulty: 'medium', description: 'North African country bordering both the Atlantic and Mediterranean.' },
  { word: 'portugal', category: 'Countries', difficulty: 'medium', description: 'Iberian coastal nation famous for pastel de nata and explorers.' },
  { word: 'thailand', category: 'Countries', difficulty: 'medium', description: 'Southeast Asian kingdom known for ornate temples and street food.' },
  { word: 'switzerland', category: 'Countries', difficulty: 'hard', description: 'Alpine European confederation famed for watches and neutrality.' },
  { word: 'argentina', category: 'Countries', difficulty: 'hard', description: 'South American nation stretching from the Andes to Patagonia.' },
  { word: 'australia', category: 'Countries', difficulty: 'hard', description: 'Country and continent surrounded by the Indian and Pacific oceans.' },
  { word: 'singapore', category: 'Countries', difficulty: 'hard', description: 'Island city-state at the southern tip of the Malay Peninsula.' },

  // Science (12)
  { word: 'planet', category: 'Science', difficulty: 'easy', description: 'Large celestial body orbiting a star.' },
  { word: 'energy', category: 'Science', difficulty: 'easy', description: 'Capacity to do work or produce heat and light.' },
  { word: 'oxygen', category: 'Science', difficulty: 'easy', description: 'Essential gas making up about 21% of Earth atmosphere.' },
  { word: 'fossil', category: 'Science', difficulty: 'easy', description: 'Preserved trace or remains of ancient life in rock.' },
  { word: 'gravity', category: 'Science', difficulty: 'medium', description: 'Fundamental force attracting masses toward one another.' },
  { word: 'neutron', category: 'Science', difficulty: 'medium', description: 'Subatomic particle in an atomic nucleus with zero charge.' },
  { word: 'eclipse', category: 'Science', difficulty: 'medium', description: 'Astronomical event when one celestial body shadows another.' },
  { word: 'molecule', category: 'Science', difficulty: 'medium', description: 'Group of two or more atoms bonded together chemically.' },
  { word: 'quantum', category: 'Science', difficulty: 'hard', description: 'Smallest discrete unit of any physical property.' },
  { word: 'catalyst', category: 'Science', difficulty: 'hard', description: 'Substance that speeds up a chemical reaction without being consumed.' },
  { word: 'spectrum', category: 'Science', difficulty: 'hard', description: 'Band of colors produced when light splits by wavelength.' },
  { word: 'supernova', category: 'Science', difficulty: 'hard', description: 'Luminous explosion marking the end of a massive star.' },

  // Sports (12)
  { word: 'soccer', category: 'Sports', difficulty: 'easy', description: 'Global team sport played by kicking a ball into a goal.' },
  { word: 'tennis', category: 'Sports', difficulty: 'easy', description: 'Racket sport played across a net on grass, clay, or hard court.' },
  { word: 'boxing', category: 'Sports', difficulty: 'easy', description: 'Combat sport fought with padded gloves inside a roped ring.' },
  { word: 'hockey', category: 'Sports', difficulty: 'easy', description: 'Fast team game using curved sticks on ice or turf.' },
  { word: 'archery', category: 'Sports', difficulty: 'medium', description: 'Precision sport of shooting arrows with a bow at a target.' },
  { word: 'cycling', category: 'Sports', difficulty: 'medium', description: 'Competitive racing or endurance riding on bicycles.' },
  { word: 'fencing', category: 'Sports', difficulty: 'medium', description: 'Olympic sword-fighting sport using foil, epee, or sabre.' },
  { word: 'cricket', category: 'Sports', difficulty: 'medium', description: 'Bat-and-ball sport played with wickets and overs.' },
  { word: 'marathon', category: 'Sports', difficulty: 'hard', description: 'Long-distance running race spanning 42.195 kilometers.' },
  { word: 'triathlon', category: 'Sports', difficulty: 'hard', description: 'Multi-stage endurance race combining swim, bike, and run.' },
  { word: 'badminton', category: 'Sports', difficulty: 'hard', description: 'Racket sport played by volleying a feathered shuttlecock.' },
  { word: 'gymnastics', category: 'Sports', difficulty: 'hard', description: 'Sport showcasing balance, strength, and acrobatic routines.' },

  // Education (12)
  { word: 'school', category: 'Education', difficulty: 'easy', description: 'Institution where students learn under the guidance of teachers.' },
  { word: 'pencil', category: 'Education', difficulty: 'easy', description: 'Graphite-core writing tool often tipped with an eraser.' },
  { word: 'thesis', category: 'Education', difficulty: 'easy', description: 'Central argument or major research paper for a degree.' },
  { word: 'campus', category: 'Education', difficulty: 'easy', description: 'Grounds and buildings of a university or college.' },
  { word: 'library', category: 'Education', difficulty: 'medium', description: 'Quiet repository housing books, archives, and study spaces.' },
  { word: 'history', category: 'Education', difficulty: 'medium', description: 'Academic study of past events and human civilizations.' },
  { word: 'algebra', category: 'Education', difficulty: 'medium', description: 'Branch of mathematics using symbols to represent numbers.' },
  { word: 'lecture', category: 'Education', difficulty: 'medium', description: 'Educational talk delivered to students by an instructor.' },
  { word: 'syllabus', category: 'Education', difficulty: 'hard', description: 'Outline summarizing topics, readings, and grading for a course.' },
  { word: 'geometry', category: 'Education', difficulty: 'hard', description: 'Mathematics of shapes, angles, sizes, and spatial properties.' },
  { word: 'scholarship', category: 'Education', difficulty: 'hard', description: 'Financial award granted to support a student education.' },
  { word: 'curriculum', category: 'Education', difficulty: 'hard', description: 'Complete set of courses and content offered by a school.' },

  // Movies (12)
  { word: 'cinema', category: 'Movies', difficulty: 'easy', description: 'Art form of motion pictures or the theater showing them.' },
  { word: 'actor', category: 'Movies', difficulty: 'easy', description: 'Performer who portrays a character in a film.' },
  { word: 'script', category: 'Movies', difficulty: 'easy', description: 'Written text containing dialogue and scene directions.' },
  { word: 'comedy', category: 'Movies', difficulty: 'easy', description: 'Film genre crafted primarily to entertain and make audiences laugh.' },
  { word: 'trailer', category: 'Movies', difficulty: 'medium', description: 'Short promotional preview showcasing scenes from an upcoming film.' },
  { word: 'sequel', category: 'Movies', difficulty: 'medium', description: 'Follow-up movie continuing the story of an earlier release.' },
  { word: 'director', category: 'Movies', difficulty: 'medium', description: 'Creative lead who oversees the artistic vision of a film.' },
  { word: 'thriller', category: 'Movies', difficulty: 'medium', description: 'Suspenseful film genre built around tension and mystery.' },
  { word: 'soundtrack', category: 'Movies', difficulty: 'hard', description: 'Recorded music and score accompanying a motion picture.' },
  { word: 'animation', category: 'Movies', difficulty: 'hard', description: 'Filmmaking technique bringing illustrated or digital frames to life.' },
  { word: 'boxoffice', category: 'Movies', difficulty: 'hard', description: 'Term measuring total ticket sales earned by a film release.' },
  { word: 'screenplay', category: 'Movies', difficulty: 'hard', description: 'Complete formatted blueprint written for film production.' },
];
