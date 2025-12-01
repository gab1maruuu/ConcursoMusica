export const songs = [
  {
    id: 1,
    title: "All Eyez On Me",
    artist: "2Pac",
    file: "2Pac - All Eyez On Me.mp3"
  },
  {
    id: 2,
    title: "In Da Club",
    artist: "50 Cent",
    file: "50 Cent - In Da Club (Official Music Video).mp3"
  },
  {
    id: 3,
    title: "Hace Mucho Tiempo",
    artist: "Arcángel",
    file: "Arcángel - Hace Mucho Tiempo.mp3"
  },
  {
    id: 4,
    title: "La Romana",
    artist: "Bad Bunny ft. El Alfa",
    file: "BAD BUNNY FT. EL ALFA - LA ROMANA _ X100PRE (Official Video).mp3"
  },
  {
    id: 5,
    title: "Mía",
    artist: "Bad Bunny x Drake",
    file: "BAD BUNNY x DRAKE - MÍA (Official Video).mp3"
  },
  {
    id: 6,
    title: "Pensando en Tí",
    artist: "Canserbero",
    file: "Canserbero - Pensando en Tí [Vida].mp3"
  },
  {
    id: 7,
    title: "Love Sosa",
    artist: "Chief Keef",
    file: "Chief Keef - Love Sosa.mp3"
  },
  {
    id: 8,
    title: "The Real Slim Shady",
    artist: "Eminem",
    file: "Eminem - The Real Slim Shady (Official Video - Clean Version).mp3"
  },
  {
    id: 9,
    title: "Trap Queen",
    artist: "Fetty Wap",
    file: "Fetty Wap  - Trap Queen (Official Video) Prod. By Tony Fadd.mp3"
  },
  {
    id: 10,
    title: "Flashing Lights",
    artist: "Kanye West",
    file: "Flashing Lights.mp3"
  },
  {
    id: 11,
    title: "Suchito Mission",
    artist: "Gloosito",
    file: "Gloosito - Suchito Mission _ GALLERY SESSION.mp3"
  },
  {
    id: 12,
    title: "Blueberry Faygo",
    artist: "Lil Mosey",
    file: "Lil Mosey - Blueberry Faygo (Official Music Video).mp3"
  },
  {
    id: 13,
    title: "Ransom",
    artist: "Lil Tecca",
    file: "Lil Tecca - Ransom (Official Music Video).mp3"
  },
  {
    id: 14,
    title: "XO Tour Llif3",
    artist: "Lil Uzi Vert",
    file: "Lil Uzi Vert - XO Tour Llif3 (Official Music Video).mp3"
  },
  {
    id: 15,
    title: "Miner",
    artist: "ElRubiusOMG",
    file: "Minecraft - _Miner_ ft StarkinDJ (_Torero - Chayanne_ Parody).mp3"
  },
  {
    id: 16,
    title: "Money Trees",
    artist: "Kendrick Lamar ft. Jay Rock",
    file: "Money Trees.mp3"
  },
  {
    id: 17,
    title: "The Box",
    artist: "Roddy Ricch",
    file: "Roddy Ricch - The Box [Official Music Video].mp3"
  },
  {
    id: 18,
    title: "Runaway",
    artist: "Kanye West",
    file: "Runaway.mp3"
  },
  {
    id: 19,
    title: "Goosebumps",
    artist: "Travis Scott ft. Kendrick Lamar",
    file: "Travis Scott - goosebumps (Official Video) ft. Kendrick Lamar.mp3"
  },
  {
    id: 20,
    title: "Moonlight",
    artist: "XXXTENTACION",
    file: "XXXTENTACION - MOONLIGHT (OFFICIAL MUSIC VIDEO).mp3"
  },
  {
    id:21,
    title: "Cuando No Era Cantante",
    artist : "El Bogueto ft. Yung Beef",
    file: "El Bogueto , Yung Beef , Cuando No Era Cantante.mp3"
  }
];

export function getRandomSongs(count = 4) {
  const shuffled = [...songs].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

export function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}
