// ALL PLAYLISTS, in the order they appear on the start page.
//
// id         short name used in the address (no spaces)
// icon       file name of a picture in the "icons" folder (without .png)
// title      headline
// teaser     one line on the start page ("" = no line)
// spotify    paste the playlist link between the quotes ("" = "coming soon")
// startWith  id of the piece we recommend to beginners (must be in this playlist)
// text       intro paragraphs, one per line in quotes. Remove the // to use them
// sections   groups of pieces. The names in "pieces" are the ids from pieces.js
//
// To move a piece to another playlist, just move its id.
// A piece may appear in more than one playlist.

const moods = [

  // ------------------------------------------------------------
  {
    id: "piano",
    icon: "piano",
    title: "Piano Highlights",
    teaser: "",
    spotify: "https://open.spotify.com/playlist/3aTBCKBb2uDQfVA5FoDKYA?si=7608fdf8d3cc4425",
    startWith: "debussy-clair",
    text: [
      // "Write your first paragraph here.",
      // "And a second one here."
    ],
    sections: [
      { heading: "Quiet", pieces: ["debussy-clair", "debussy-reflets", "liszt-liebestraum", "schubert-impromptu", "chopin-nocturne", "schubert-wanderer", "beethoven-109", "schubert-960"] },
      { heading: "Virtuosic", pieces: ["chopin-ballade", "chopin-polonaise", "beethoven-appassionata", "chopin-sonata-1", "chopin-sonata-2", "chopin-sonata-3", "chopin-sonata-4", "prokofiev-sonata-7"] }
    ]
  },

  // ------------------------------------------------------------
  {
    id: "impressionistic",
    icon: "impressionistic",
    title: "Impressionistic",
    teaser: "",
    spotify: "https://open.spotify.com/playlist/0DsxE2PKrv1NAlbGOPj3PH?si=e4a309dce9fd4f70",
    startWith: "debussy-clair",
    text: [
      // "Write your first paragraph here.",
      // "And a second one here."
    ],
    sections: [
      { heading: "Piano", pieces: ["debussy-clair", "debussy-reflets"] },
      { heading: "Orchestra", pieces: ["debussy-faune", "ravel-daybreak", "debussy-mer", "yoshimatsu-birds"] }
    ]
  },

  // ------------------------------------------------------------
  {
    id: "romantic-russians",
    icon: "heart",
    title: "Romantic Russians",
    teaser: "",
    spotify: "https://open.spotify.com/playlist/0vnWheXimAQ7vJPVvgpWEc?si=47a60abde00e4794",
    startWith: "rachmaninoff-concerto-2",
    text: [
      // "Write your first paragraph here.",
      // "And a second one here."
    ],
    sections: [
      { heading: "Rachmaninoff", pieces: ["rachmaninoff-concerto-2", "rachmaninoff-2-3", "rachmaninoff-concerto-3", "rachmaninoff-isle"] },
      { heading: "Young Prokofiev", pieces: ["prokofiev-concerto-2", "prokofiev-concerto-3"] }
    ]
  },

  // ------------------------------------------------------------
  {
    id: "oppressed-russians",
    icon: "oppressed",
    title: "Oppressed Russians",
    teaser: "",
    spotify: "https://open.spotify.com/playlist/3glZiwOnD0OuUVaffjtqgm?si=b19a396272c14f25",
    startWith: "shostakovich-10-2",
    text: [
      // "Write your first paragraph here.",
      // "And a second one here."
    ],
    sections: [
      { heading: "1937: the comeback", pieces: ["shostakovich-5-1", "shostakovich-5-4"] },
      { heading: "1942–43: war", pieces: ["shostakovich-8-3", "shostakovich-8-4", "prokofiev-sonata-7"] },
      { heading: "1953: Stalin is dead", pieces: ["shostakovich-10-1", "shostakovich-10-2"] }
    ]
  },

  // ------------------------------------------------------------
  {
    id: "emotional",
    icon: "emotional",
    title: "Emotional",
    teaser: "",
    spotify: "https://open.spotify.com/playlist/0oxBez8nQkDTHv1SHXfUzL?si=6047088b16594400",
    startWith: "beethoven-7-2",
    text: [
      // "Write your first paragraph here.",
      // "And a second one here."
    ],
    sections: [
      { heading: "Grief", pieces: ["grieg-aase", "beethoven-7-2", "beethoven-3-2", "chopin-sonata-3", "schubert-unfinished", "rachmaninoff-isle"] },
      { heading: "Comfort and farewell", pieces: ["mahler-2-4", "schubert-quintet", "mahler-9-1", "mahler-9-4"] }
    ]
  },
  
 // ------------------------------------------------------------
  {
    id: "dreaming",
    icon: "dreaming",
    title: "Wistful",
    teaser: "",
    spotify: "https://open.spotify.com/playlist/4kUEayYHWgloLNdEb3rGP7?si=edb2593dbcd242ec",
    startWith: "brahms-3-3",
    text: [
      // "Write your first paragraph here.",
      // "And a second one here."
    ],
    sections: [
      { heading: "Daydreams", pieces: ["debussy-faune", "yoshimatsu-birds", "dvorak-8-3", "liszt-liebestraum", "schubert-impromptu"] },
      { heading: "Longing", pieces: ["brahms-3-3", "mahler-5-4", "mahler-4-3"] }
    ]
  },
  // ------------------------------------------------------------
  {
    id: "dramatic",
    icon: "dramatic",
    title: "Dramatic",
    teaser: "",
    spotify: "https://open.spotify.com/playlist/3uH1vgedmphM0CH210CRCj?si=6cff46477cc64ee7",
    startWith: "ravel-valse",
    text: [
      // "Write your first paragraph here.",
      // "And a second one here."
    ],
    sections: [
      { heading: "Orchestra", pieces: ["ravel-valse", "debussy-mer", "brahms-4-4", "brahms-3-4", "mahler-2-3", "mahler-5-2"] },
      { heading: "Piano", pieces: ["chopin-ballade", "beethoven-appassionata"] }
    ]
  },

  // ------------------------------------------------------------
  {
    id: "germanic",
    icon: "horn",
    title: "Germanic Symphonic",
    teaser: "",
    spotify: "https://open.spotify.com/playlist/5Wxk8wEAOrgKrooFg5ZtNy?si=35679b828b79494f",
    startWith: "beethoven-7-2",
    text: [
      // "Write your first paragraph here.",
      // "And a second one here."
    ],
    sections: [
      { heading: "The Viennese classics", pieces: ["mozart-41-4", "beethoven-3-1", "beethoven-3-2", "beethoven-7-2", "schubert-unfinished"] },
      { heading: "Brahms and Bruckner", pieces: ["brahms-3-3", "brahms-3-4", "brahms-4-4", "bruckner-7-1"] },
      { heading: "Mahler", pieces: ["mahler-5-4", "mahler-4-3", "mahler-5-2", "mahler-2-3", "mahler-2-4", "mahler-2-5a", "mahler-2-5b", "mahler-9-1", "mahler-9-4"] }
    ]
  },

  // ------------------------------------------------------------
  {
    id: "concerti",
    icon: "concerti",
    title: "Concerti",
    teaser: "",
    spotify: "https://open.spotify.com/playlist/2RaDUd4zKPVdwdwCL0FY8n?si=2f10e240c5934f65",
    startWith: "rachmaninoff-concerto-2",
    text: [
      // "Write your first paragraph here.",
      // "And a second one here."
    ],
    sections: [
      { heading: "Strings", pieces: ["sibelius-violin", "dvorak-cello"] },
      { heading: "Piano", pieces: ["beethoven-concerto-4-2", "beethoven-concerto-4-3", "rachmaninoff-concerto-2", "rachmaninoff-concerto-3", "prokofiev-concerto-2", "prokofiev-concerto-3"] }
    ]
  },

  // ------------------------------------------------------------
  {
    id: "triumphant",
    icon: "triumphant",
    title: "Triumphant",
    teaser: "",
    spotify: "https://open.spotify.com/playlist/5uXlM5bTZdqDcTLXDZ0zkZ?si=7b58938812b64dc3",
    startWith: "sibelius-5-3",
    text: [
      // "Write your first paragraph here.",
      // "And a second one here."
    ],
    sections: [
      { heading: "Straight to the goosebumps", pieces: ["sibelius-5-3", "dvorak-9-4", "mozart-41-4", "beethoven-3-1", "chopin-polonaise"] },
      { heading: "The long climb", pieces: ["sibelius-7", "mahler-2-5a", "mahler-2-5b"] }
    ]
  }

];
