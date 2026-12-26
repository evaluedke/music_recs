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
    id: "christmas",
    icon: "christmas-tree",
    special: false,          // shows it as a wide banner
    title: "Christmas",
    teaser: "",
    spotify: "https://open.spotify.com/album/3uNrkskVhnEnKsup3Cv7wP?si=ux6DUV7YSIChqDg9IoE3YQ",
    startWith: "",
    text: [
      // "Write your first paragraph here."
    ],
    sections: [
      { heading: "Christmas Playlist", pieces: [""] }
    ]
  },

  // ------------------------------------------------------------
  {
    id: "piano",
    icon: "piano",
    title: "Piano Highlights",
    teaser: "",
    spotify: "https://open.spotify.com/playlist/3aTBCKBb2uDQfVA5FoDKYA?si=d8b77d2a8995447d",
    startWith: "debussy-clair",
    text: [
      // "Write your first paragraph here.",
      // "And a second one here."
    ],
    sections: [
      { heading: "Pieces", pieces: ["debussy-clair","liszt-liebestraum", "schubert-impromptu", "debussy-reflets","chopin-nocturne", "chopin-ballade","chopin-polonaise","beethoven-appassionata", "chopin-sonata-1", "chopin-sonata-2", "chopin-sonata-3","beethoven-109", "schubert-960","prokofiev-sonata-7","rachmaninoff-concerto-2", "rachmaninoff-concerto-3"] }]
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
      { heading: "Pieces", pieces: ["ravel-daybreak","ravel-valse","debussy-mer","debussy-faune","ravel-quartet","bartok-concerto","gershwin-rhapsody","stravinsky-petrushka-1","stravinsky-petrushka-2","debussy-clair", "debussy-reflets"] }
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
      { heading: "Pieces", pieces: ["tchaikovsky-5","rachmaninoff-2-3", "rachmaninoff-concerto-3", "rachmaninoff-concerto-2","tchaikovsky-violin-1"] }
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
      { heading: "Pieces", pieces: ["grieg-aase", "beethoven-3-2", "beethoven-7-2", "mahler-2-4","mahler-4-3",  "mahler-9-1", "mahler-9-4", "schubert-unfinished","schubert-quintet","rachmaninoff-isle"] }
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
      { heading: "Pieces", pieces: ["yoshimatsu-birds", "dvorak-8-3", "debussy-mer","debussy-faune", "mahler-5-4", "rachmaninoff-concerto-2","brahms-3-3","sibelius-violin","ravel-daybreak"] }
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
      { heading: "Pieces", pieces: ["brahms-3-4","brahms-4-4","mahler-2-3","mahler-5-2","ravel-valse","beethoven-appassionata","rachmaninoff-concerto-2","rachmaninoff-concerto-3"] }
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
      { heading: "Pieces", pieces: ["mozart-41-4", "beethoven-3-1", "beethoven-3-2", "brahms-3-3", "bruckner-7-1","mahler-2-3", "mahler-2-4", "mahler-2-5a", "mahler-2-5b","mahler-9-1", "mahler-9-4","mahler-5-4"] }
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
      { heading: "Pieces", pieces: ["dvorak-cello","sibelius-violin", "bruch-violin","rachmaninoff-concerto-2", "rachmaninoff-concerto-3","scriabin-f"] }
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
      { heading: "Pieces", pieces: ["sibelius-5-3", "dvorak-9-4", "mozart-41-4", "beethoven-3-1","bruckner-7-1","mahler-2-5a", "mahler-2-5b","wagner-parsifal","handel-zadok","sibelius-7"] }
    ]
  }

];
