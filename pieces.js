// ALL PIECES. Each one has an id (e.g. "debussy-faune") that moods.js refers to.
//
// To add a piece: copy a block, give it a new id, change the texts,
// then add the id to a mood in moods.js.
//
// Use `backticks` around story and listenFor, so quotes and apostrophes are safe.

const pieces = {

  // ==================== DREAMING & LONGING ====================

  "debussy-faune": {
    composer: "Debussy",
    title: "Prélude à l'après-midi d'un faune",
    performers: "Berlin Philharmonic, Emmanuel Pahud, Sir Simon Rattle",
    length: "10:24",
    story: `Inspired by a Mallarmé poem about a faun, half man and half goat, who wakes on a hot afternoon unsure whether he met two nymphs or dreamt them. Debussy wanted the mood of the poem, not its plot. This quiet piece from 1894 is often named as a starting point of modern music.`,
    listenFor: `The flute, completely alone at the start. Its lazy melody keeps coming back, each time with different colours underneath, like the same memory seen in changing light.`
  },

  "ravel-daybreak": {
    composer: "Ravel",
    title: "Daphnis et Chloé, Suite No. 2: Lever du jour",
    performers: "London Symphony Orchestra, Sir Simon Rattle",
    length: "6:57",
    story: `A sunrise, written for Diaghilev's Ballets Russes in 1912. In the ballet, the shepherd Daphnis lies asleep in front of a grotto as the day begins, and is about to be reunited with Chloé.`,
    listenFor: `Rippling woodwinds like running water, then birdsong on top, while a broad melody slowly rises from the depths. When the sun finally clears the horizon, you'll know.`
  },

  "yoshimatsu-birds": {
    composer: "Takashi Yoshimatsu",
    title: "And Birds Are Still…, Op. 72",
    performers: "Manchester Camerata, Sachio Fujioka",
    length: "7:44",
    story: `The newest piece here, from 1998. Yoshimatsu is a largely self-taught Japanese composer who loves birds as much as prog rock. He called this a short elegy and said it grew from an image of birds gathered around a dead companion.`,
    listenFor: `Only strings, split into many small parts like a flock. Small calls and sighs flutter above long held chords.`
  },

  "brahms-3-3": {
    composer: "Brahms",
    title: "Symphony No. 3: III. Poco allegretto",
    performers: "Berlin Philharmonic, Sir Simon Rattle",
    length: "6:44",
    story: `In 1883 listeners would have expected something lively at this point in a symphony. Brahms wrote an autumnal waltz instead. The tune was too good to stay put: it has since turned up in films and pop songs, including ones by Serge Gainsbourg and Santana.`,
    listenFor: `The cellos sing the melody first. When it returns later, a solo horn has it, and it suddenly sounds much lonelier.`
  },

  "mahler-5-4": {
    composer: "Mahler",
    title: "Symphony No. 5: IV. Adagietto",
    performers: "Vienna Philharmonic, Leonard Bernstein",
    length: "11:18",
    story: `According to the conductor Willem Mengelberg, a friend of Mahler's, this was a wordless love letter to Alma, whom Mahler married in 1902. It later became linked with mourning, through the film <em>Death in Venice</em> and Bernstein's performance at Robert Kennedy's funeral. Love letter or farewell? Conductors still disagree, and their timings vary by several minutes.`,
    listenFor: `Just strings and a harp: the rest of the orchestra sits silent. Notes hang on a moment too long before they resolve, especially just before the end.`
  },

  "rachmaninoff-2-3": {
    composer: "Rachmaninoff",
    title: "Symphony No. 2: III. Adagio",
    performers: "Budapest Festival Orchestra, Iván Fischer",
    length: "14:05",
    story: `The premiere of Rachmaninoff's First Symphony in 1897 was such a disaster that he barely composed for years. About a decade later he dared to try again, and this was the answer. Eric Carmen borrowed the tune for his 1976 hit “Never Gonna Fall in Love Again”.`,
    listenFor: `The long clarinet solo near the start. It winds on and on, as if the player never needed to breathe.`
  },

  "dvorak-8-3": {
    composer: "Dvořák",
    title: "Symphony No. 8: III. Allegretto grazioso",
    performers: "Royal Concertgebouw Orchestra, Nikolaus Harnoncourt",
    length: "6:09",
    story: `Dvořák wrote this in 1889 at his summer house in the Bohemian countryside, where he kept pigeons and walked in the woods. It is a waltz with a smile and a slight ache.`,
    listenFor: `The violins' sliding, sighing tune. Then stay for the very end, where the waltz abruptly turns into a cheeky little village dance.`
  },

  "dvorak-cello": {
    composer: "Dvořák",
    title: "Cello Concerto: I. Allegro",
    performers: "Mstislav Rostropovich, Berlin Philharmonic, Herbert von Karajan",
    length: "15:43",
    story: `Written in New York in 1894–95, when Dvořák was homesick for Bohemia. He had long doubted that the cello worked as a solo instrument. Brahms is said to have remarked that if he'd known such a cello concerto was possible, he would have written one himself.`,
    listenFor: `The horn solo a few minutes in, one of the great horn tunes. The cello makes you wait for its entrance, then storms in like an actor who knows it.`
  },


  // ==================== GRIEF & COMFORT ====================

  "grieg-aase": {
    composer: "Grieg",
    title: "Peer Gynt Suite No. 1: Åse's Death",
    performers: "Berlin Philharmonic, Herbert von Karajan",
    length: "4:33",
    story: `From the music for Ibsen's play <em>Peer Gynt</em>. Peer, a hopeless liar, sits with his dying mother and tells her one last tall tale: they are riding a sleigh to the gates of heaven.`,
    listenFor: `One simple rhythm, strings only. In the first half the music climbs and swells. In the second it sinks, step by step, until it stops.`
  },

  "beethoven-7-2": {
    composer: "Beethoven",
    title: "Symphony No. 7: II. Allegretto",
    performers: "Vienna Philharmonic, Carlos Kleiber",
    length: "8:07",
    story: `A hit from day one. At the 1813 premiere, a benefit concert for wounded soldiers, the audience demanded to hear this movement again. You may know it from <em>The King's Speech</em>. Beethoven never called it a funeral march, though it is often heard as one.`,
    listenFor: `The rhythm: long, short-short, long, long. It hardly ever stops. Over it, layer after layer joins in, from the lowest strings up to the full orchestra.`
  },

  "beethoven-3-2": {
    composer: "Beethoven",
    title: "Symphony No. 3 “Eroica”: II. Marcia funebre",
    performers: "Pittsburgh Symphony Orchestra, Manfred Honeck",
    length: "15:12",
    story: `Beethoven planned to name this symphony after Napoleon, then furiously scratched out the name when Napoleon made himself emperor. At its centre stands a hero's funeral. Placing a march this vast and this raw inside a symphony was something new.`,
    listenFor: `The double basses growling like muffled drums. At the very end the main theme falls to pieces, with gaps between the notes, as if someone were too choked up to speak.`
  },

  "schubert-unfinished": {
    composer: "Schubert",
    title: "Symphony No. 8 “Unfinished”: I. Allegro moderato",
    performers: "Vienna Philharmonic, Carlos Kleiber",
    length: "13:56",
    story: `Schubert completed two movements in 1822, sketched a third and stopped. Nobody knows exactly why. He lived six more years but never heard it: the premiere came in 1865, long after his death.`,
    listenFor: `The whispered opening in cellos and basses. Then one of the world's most famous cello tunes, which simply breaks off mid-phrase. Silence, then a blow from the full orchestra.`
  },

  "rachmaninoff-isle": {
    composer: "Rachmaninoff",
    title: "The Isle of the Dead, Op. 29",
    performers: "Berlin Philharmonic, Lorin Maazel",
    length: "19:38",
    story: `Based on Arnold Böcklin's painting of a small boat carrying a coffin towards a rocky island. Rachmaninoff first saw it as a black-and-white reproduction, and later said that he might not have written the piece had he seen the colour original first.`,
    listenFor: `The rowing. The rhythm is in five, an uneven 2+3, so the oars never feel quite regular. Later, fragments of the medieval death chant <em>Dies irae</em> surface, a tune Rachmaninoff returned to all his life.`
  },

  "mahler-2-4": {
    composer: "Mahler",
    title: "Symphony No. 2 “Resurrection”: IV. Urlicht",
    performers: "Christa Ludwig, New York Philharmonic, Leonard Bernstein",
    length: "6:19",
    story: `After three movements of turmoil, a single human voice. The text, “Primal Light”, is a folk poem: a soul on its way to heaven meets an angel who tries to turn it back, and refuses to be sent away.`,
    listenFor: `The soft brass chorale after the singer's first line, like a hymn from another room. It is the calm before the symphony's enormous finale, which you'll find under Triumph.`
  },

  "mahler-4-3": {
    composer: "Mahler",
    title: "Symphony No. 4: III. Ruhevoll",
    performers: "Budapest Festival Orchestra, Iván Fischer",
    length: "21:51",
    story: `The title means “peaceful”. Mahler connected this music with the memory of his mother's face, smiling through sadness. It is more comfort than grief, though sorrow keeps passing through.`,
    listenFor: `Plucked basses, gently rocking like slow breathing. Close to the end, after all that quiet, the gates of heaven are flung open without warning. Mind your volume.`
  },

  "schubert-quintet": {
    composer: "Schubert",
    title: "String Quintet in C, D. 956: II. Adagio",
    performers: "Emerson String Quartet, Mstislav Rostropovich",
    length: "14:50",
    story: `Written in 1828, about two months before Schubert died at 31. It was not published until 1853. Many musicians name this slow movement as the most beautiful they know.`,
    listenFor: `Time nearly stops: three inner voices hold long notes while the first violin whispers above and the second cello plucks below. Then the middle section erupts in anguish. When the calm returns, it isn't quite the same.`
  },

  "mahler-9-1": {
    composer: "Mahler",
    title: "Symphony No. 9: I. Andante comodo",
    performers: "Royal Concertgebouw Orchestra, Riccardo Chailly",
    length: "30:33",
    story: `In 1907 Mahler lost his four-year-old daughter and learned that he had a heart condition. Two years later he began this symphony. He died in 1911 without hearing it.`,
    listenFor: `The halting rhythm in the first bars. Bernstein heard Mahler's own irregular heartbeat in it. It returns at the movement's most violent climax, hammered out by the brass.`
  },

  "mahler-9-4": {
    composer: "Mahler",
    title: "Symphony No. 9: IV. Adagio",
    performers: "Royal Concertgebouw Orchestra, Riccardo Chailly",
    length: "28:27",
    story: `The last movement of the last symphony Mahler finished. It is often heard as a farewell to life, though he went straight on to start a Tenth.`,
    listenFor: `The final page. The music thins to a few strands of strings with longer and longer silences, and over the last notes Mahler wrote <em>ersterbend</em>, “dying away”. You'll catch yourself holding your breath.`
  },


  // ==================== DRAMA & ADRENALINE ====================

  "debussy-mer": {
    composer: "Debussy",
    title: "La mer: III. Dialogue du vent et de la mer",
    performers: "Berlin Philharmonic, Sir Simon Rattle",
    length: "8:26",
    story: `“Dialogue of the Wind and the Sea.” Debussy said he had once been meant for a sailor's life. For the cover of the 1905 score he chose a version of Hokusai's <em>Great Wave</em>.`,
    listenFor: `The rumble in the low strings and drums as the weather turns. Then a long, calling melody in the woodwinds: the wind's voice over the swell.`
  },

  "sibelius-violin": {
    composer: "Sibelius",
    title: "Violin Concerto: I. Allegro moderato",
    performers: "Anne-Sophie Mutter, Staatskapelle Dresden, André Previn",
    length: "15:57",
    story: `Sibelius dreamed of becoming a great violinist but started too late, and once failed an audition for the Vienna Philharmonic. In his only concerto he wrote the part he could never have played himself.`,
    listenFor: `The opening: shimmering, icy strings and a lone violin above them. In the middle the orchestra drops out and the soloist carries the drama alone, where you'd normally expect the whole orchestra to develop the themes.`
  },

  "ravel-valse": {
    composer: "Ravel",
    title: "La Valse",
    performers: "Rotterdam Philharmonic Orchestra, Yannick Nézet-Séguin",
    length: "12:28",
    story: `Ravel planned a glittering tribute to the Viennese waltz. By the time he finished it in 1920, after serving in the First World War, it had turned into something darker. Many hear old Europe dancing itself to death. Ravel himself rejected that reading.`,
    listenFor: `Murky rumbling at first, with scraps of waltz glimpsed through fog. The ballroom lights come up, everything glitters, then the dance spins faster and faster until it smashes.`
  },

  "brahms-4-4": {
    composer: "Brahms",
    title: "Symphony No. 4: IV. Allegro energico e passionato",
    performers: "Vienna Philharmonic, Carlos Kleiber",
    length: "9:11",
    story: `Brahms took a short bass line inspired by a Bach cantata and repeated it some thirty times, each time with new music around it. In 1885 this was an old-fashioned technique. He used it to build a tragedy without a happy ending.`,
    listenFor: `The eight big chords at the start: that's the theme. Try counting to eight bars over and over. Halfway through, a lonely flute solo, then quiet trombones, before the storm breaks again.`
  },

  "brahms-3-4": {
    composer: "Brahms",
    title: "Symphony No. 3: IV. Allegro",
    performers: "Berlin Philharmonic, Sir Simon Rattle",
    length: "9:29",
    story: `A finale that fights hard and then does something rare: it lets go. Instead of a loud victory, Brahms ends in stillness.`,
    listenFor: `The hushed, sneaking start before everything explodes. In the last moments the stormy theme from the very beginning of the symphony floats down softly in the strings, finally at peace.`
  },

  "mahler-2-3": {
    composer: "Mahler",
    title: "Symphony No. 2 “Resurrection”: III. Scherzo (closing part)",
    performers: "New York Philharmonic, Leonard Bernstein",
    length: "4:56",
    story: `Based on Mahler's own song about St Anthony, who preaches to the fishes. They listen politely, then carry on exactly as before. Mahler compared the feeling to watching dancers through a window without hearing the music: life looks like senseless motion.`,
    listenFor: `The slippery, never-ending swirl. Out of nowhere the orchestra lets out a huge cry of despair, and then the swirling just goes on.`
  },

  "mahler-5-2": {
    composer: "Mahler",
    title: "Symphony No. 5: II. Stürmisch bewegt",
    performers: "Vienna Philharmonic, Leonard Bernstein",
    length: "15:01",
    story: `The marking reads: stormy, “with the greatest vehemence”. The symphony has just begun with a funeral march. This is the rage that follows.`,
    listenFor: `Late in the movement a radiant brass hymn breaks through, and it seems the battle is won. Then it collapses. Mahler saves the real victory for the symphony's finale.`
  },


  // ==================== TRIUMPH & GOOSEBUMPS ====================

  "sibelius-5-3": {
    composer: "Sibelius",
    title: "Symphony No. 5: III. Allegro molto",
    performers: "New York Philharmonic, Leonard Bernstein",
    length: "9:38",
    story: `On 21 April 1915 Sibelius saw sixteen swans circling above him. He noted in his diary that it was one of the great experiences of his life, and sketched a theme that became the heart of this finale.`,
    listenFor: `The swan take-off. After a rush of scurrying strings, the horns start to swing back and forth in big, slow wingbeats. And the ending: six huge chords with silence in between. Don't clap too early!`
  },

  "dvorak-9-4": {
    composer: "Dvořák",
    title: "Symphony No. 9 “From the New World”: IV. Allegro con fuoco",
    performers: "Berlin Philharmonic, Rafael Kubelík",
    length: "11:48",
    story: `Dvořák came to New York in 1892 to run a conservatory, and urged Americans to build their own music on African American and Native American traditions. This symphony, premiered at Carnegie Hall in 1893, is his postcard home.`,
    listenFor: `The opening sounds like a steam engine getting going (Dvořák adored trains) or, if you prefer, like <em>Jaws</em>. The cymbal player has just one soft stroke in the whole symphony, and it's in this movement. The final chord fades instead of ending with a bang.`
  },

  "mozart-41-4": {
    composer: "Mozart",
    title: "Symphony No. 41 “Jupiter”: IV. Molto allegro",
    performers: "Boston Symphony Orchestra, Eugen Jochum",
    length: "8:42",
    story: `Mozart wrote his last three symphonies in one summer, 1788, while short of money. This is the finale of the last one. The nickname “Jupiter” isn't his, but it fits.`,
    listenFor: `The four long notes at the very start. Mozart then introduces more little tunes, and near the end he stacks five of them on top of each other at once. It should be chaos. It sounds effortless.`
  },

  "beethoven-3-1": {
    composer: "Beethoven",
    title: "Symphony No. 3 “Eroica”: I. Allegro con brio",
    performers: "Pittsburgh Symphony Orchestra, Manfred Honeck",
    length: "16:15",
    story: `In 1802 Beethoven confessed in an unsent letter that his growing deafness had brought him close to despair, and that art had held him back. Soon after came this: longer, louder and bolder than any symphony before it.`,
    listenFor: `Two chords like slammed doors, then off. Around the middle, harsh chords hammer against the beat. Shortly before the main theme returns, a horn seems to come in too early. It's a joke, and it's deliberate.`
  },

  "bruckner-7-1": {
    composer: "Bruckner",
    title: "Symphony No. 7: I. Allegro moderato",
    performers: "Vienna Philharmonic, Herbert von Karajan",
    length: "19:40",
    story: `Bruckner was a devout, insecure church organist who was mocked for years by Vienna's critics. This symphony finally made him famous, at 60. He claimed that the opening melody came to him in a dream.`,
    listenFor: `A shimmer in the violins, and from beneath it a long cello melody climbing like the sun. Bruckner builds in huge blocks, like a cathedral, so don't rush him. The last two minutes are one single glowing crescendo.`
  },

  "sibelius-7": {
    composer: "Sibelius",
    title: "Symphony No. 7",
    performers: "New York Philharmonic, Leonard Bernstein",
    length: "22:47",
    story: `A whole symphony in one unbroken movement, from 1924. It was his last. He lived another 33 years, worked on an Eighth, and most likely burned it.`,
    listenFor: `A noble trombone melody that rises out of the orchestra three times, like a mountain you keep seeing from new angles. The speed changes so smoothly that you only notice afterwards.`
  },

  "mahler-2-5a": {
    composer: "Mahler",
    title: "Symphony No. 2: V. Finale, “O glaube, mein Herz”",
    performers: "Barbara Hendricks, Christa Ludwig, Westminster Choir, New York Philharmonic, Leonard Bernstein",
    length: "3:34",
    story: `Mahler was stuck on his ending until he attended a colleague's funeral in 1894 and heard a choir sing a hymn about resurrection. It struck him like lightning. He used the hymn and then added words of his own, beginning here: “O believe, my heart”.`,
    listenFor: `The alto's plea, full of doubt, and how the soprano and then the choir answer it. It's a conversation between fear and trust.`
  },

  "mahler-2-5b": {
    composer: "Mahler",
    title: "Symphony No. 2: V. Finale, closing section",
    performers: "Barbara Hendricks, Christa Ludwig, Westminster Choir, New York Philharmonic, Leonard Bernstein",
    length: "5:10",
    story: `The goal of an 80-minute-plus journey that began with a funeral. The message in Mahler's own words: I shall die in order to live.`,
    listenFor: `The choir starting low and building wave upon wave, until organ, bells and everyone else join in. It works best if you've listened to the track before it, and loud.`
  },


  // ==================== UNDER STALIN'S SHADOW ====================

  "shostakovich-5-1": {
    composer: "Shostakovich",
    title: "Symphony No. 5: I. Moderato",
    performers: "Berlin Philharmonic, Semyon Bychkov",
    length: "14:47",
    story: `The symphony that may have saved him. In 1937, in the middle of the Great Terror, Shostakovich had to prove himself after Pravda's attack. He wrote in a clearer, more traditional style, and the press called it an artist's reply to just criticism. At the premiere people wept, and the ovation is said to have lasted over half an hour.`,
    listenFor: `The jagged opening, low and high strings snapping at each other. Later, a brutal march stamps in with the piano. At the end, only a ghostly celesta is left.`
  },

  "shostakovich-5-4": {
    composer: "Shostakovich",
    title: "Symphony No. 5: IV. Allegro non troppo",
    performers: "Berlin Philharmonic, Semyon Bychkov",
    length: "12:10",
    story: `Officially, a happy ending. But is it? In the disputed memoir <em>Testimony</em>, the rejoicing is described as forced, as if someone were beating you and ordering you to celebrate. Conductors take sides through their tempo: fast sounds victorious, slow sounds crushing.`,
    listenFor: `The last minutes. The brass blazes in a major key while the strings saw away at one single note, again and again and again. Triumph or threat? You decide.`
  },

  "shostakovich-8-3": {
    composer: "Shostakovich",
    title: "Symphony No. 8: III. Allegro non troppo",
    performers: "Royal Concertgebouw Orchestra, Bernard Haitink",
    length: "5:57",
    story: `Written in the summer of 1943, after the Battle of Stalingrad, when officials hoped for a victory symphony. They got this. In 1948 Shostakovich was publicly condemned again, and the Eighth vanished from Soviet concert halls for years.`,
    listenFor: `The machine. The violas start a motor of even notes that never stops, with shrieks cutting across it. In the middle, a trumpet plays a grotesque circus gallop.`
  },

  "shostakovich-8-4": {
    composer: "Shostakovich",
    title: "Symphony No. 8: IV. Largo",
    performers: "Royal Concertgebouw Orchestra, Bernard Haitink",
    length: "8:49",
    story: `The landscape after the machine has passed. It follows the previous track without a break, so play the two together.`,
    listenFor: `The crash that opens it, then numbness. A slow bass line repeats over and over while solo instruments wander above it like survivors.`
  },

  "shostakovich-10-1": {
    composer: "Shostakovich",
    title: "Symphony No. 10: I. Moderato",
    performers: "Berlin Philharmonic, Herbert von Karajan",
    length: "22:35",
    story: `Stalin died in March 1953. That December, Shostakovich presented his first symphony in eight years. He gave no programme and told people to listen and guess for themselves.`,
    listenFor: `One immense arch: it creeps out of the dark in the low strings, builds to a long, screaming climax, and sinks back. At the end, two piccolos are left alone in the cold.`
  },

  "shostakovich-10-2": {
    composer: "Shostakovich",
    title: "Symphony No. 10: II. Allegro",
    performers: "Berlin Philharmonic, Herbert von Karajan",
    length: "4:16",
    story: `Four minutes of fury. <em>Testimony</em> calls it a musical portrait of Stalin. There is no solid proof, and scholars argue about it, but once you've heard the idea it's hard to forget.`,
    listenFor: `It starts loud and almost never lets up. The snare drum whips everything forward. The scariest bit is when it suddenly goes quiet and keeps running.`
  },


  // ==================== PIANO: QUIET ====================

  "debussy-clair": {
    composer: "Debussy",
    title: "Suite bergamasque: Clair de lune",
    performers: "Seong-Jin Cho",
    length: "5:31",
    story: `“Moonlight”, named after a poem by Verlaine in which masked dancers seem a little sad beneath their costumes. Debussy wrote it around 1890 as a young man and only published it, revised, in 1905.`,
    listenFor: `At first the beat is so blurred that you could hardly tap along. Then the middle section begins to ripple, and the moonlight starts to move.`
  },

  "debussy-reflets": {
    composer: "Debussy",
    title: "Images I: Reflets dans l'eau",
    performers: "Seong-Jin Cho",
    length: "5:44",
    story: `“Reflections in the Water.” Debussy told his publisher that he had based it on his newest discoveries in “harmonic chemistry”.`,
    listenFor: `Three notes in the middle, like a pebble dropped into a pond, with chords rippling around them. The circles widen, catch the light, and settle again.`
  },

  "liszt-liebestraum": {
    composer: "Liszt",
    title: "Liebestraum No. 3",
    performers: "Lang Lang",
    length: "4:53",
    story: `“Dream of Love.” It started life as a song on a poem with a sting: love as long as you can, because one day you will stand at a grave and regret your harsh words.`,
    listenFor: `The melody sits in the middle of the keyboard, passed between the hands, while the rest of the fingers spin harp sounds around it. It sounds like three hands. It's two.`
  },

  "schubert-impromptu": {
    composer: "Schubert",
    title: "Impromptu in G-flat major, D. 899 No. 3",
    performers: "Vladimir Horowitz",
    length: "5:44",
    story: `A song without words from 1827, the year before Schubert died. His publisher left it out, and when it finally appeared in 1857 it had been moved to an easier key with fewer black notes.`,
    listenFor: `One endless melody on top, a murmuring stream in the middle, and now and then a dark rumble in the bass, like distant weather.`
  },

  "chopin-nocturne": {
    composer: "Chopin",
    title: "Nocturne in C minor, Op. 48 No. 1",
    performers: "Seong-Jin Cho (live, Chopin Competition 2015)",
    length: "6:07",
    story: `A nocturne is a night piece, usually dreamy. This one from 1841 is closer to a tragedy on a grand stage. Seong-Jin Cho won the Chopin Competition with the programme it comes from.`,
    listenFor: `Three scenes: a slow lament, a quiet hymn that gets swept up in thundering octaves, and then the lament again, now breathless and urgent. The same tune, but something has happened to it.`
  },

  "schubert-wanderer": {
    composer: "Schubert",
    title: "Wanderer Fantasy, D. 760: II. Adagio",
    performers: "Sviatoslav Richter",
    length: "6:51",
    story: `Built on Schubert's own song about a wanderer who feels like a stranger everywhere. The outer parts of the Fantasy are so hard that Schubert, so the story goes, gave up playing it and said the devil could play the stuff.`,
    listenFor: `The plain, heavy song tune at the start. Then follow how it dissolves into finer and finer ripples without ever disappearing.`
  },

  "beethoven-109": {
    composer: "Beethoven",
    title: "Piano Sonata No. 30, Op. 109: III. Gesangvoll, mit innigster Empfindung",
    performers: "Igor Levit",
    length: "12:27",
    story: `“Songful, with the most heartfelt feeling.” Beethoven wrote this in 1820, when he was almost completely deaf. It is a simple theme followed by six variations.`,
    listenFor: `The last variation: the notes get shorter and shorter until they melt into long trills, as if the piano were glowing. Then the theme returns, almost as it was. You're the one who has changed.`
  },

  "schubert-960": {
    composer: "Schubert",
    title: "Piano Sonata No. 21, D. 960: I. Molto moderato",
    performers: "Maria João Pires",
    length: "20:32",
    story: `Schubert's last sonata, finished in September 1828. He died that November, aged 31.`,
    listenFor: `A serene, hymn-like melody, and then, very quietly, a low trill deep in the bass. What is it doing there? It returns throughout the movement like a thought you can't quite shake off.`
  },


  // ==================== PIANO: VIRTUOSIC ====================

  "chopin-ballade": {
    composer: "Chopin",
    title: "Ballade No. 1 in G minor, Op. 23",
    performers: "Krystian Zimerman",
    length: "9:35",
    story: `Chopin was the first major composer to call a piano piece a “ballade”: a story without words. He never said which story. It plays an important part in the film <em>The Pianist</em>.`,
    listenFor: `The opening, like a narrator clearing his throat. The tender second theme comes back each time in a different light. And the coda, marked “fast with fire”, is feared by pianists everywhere.`
  },

  "chopin-polonaise": {
    composer: "Chopin",
    title: "Polonaise in A-flat major, Op. 53 “Heroic”",
    performers: "Seong-Jin Cho (live, Chopin Competition 2015)",
    length: "7:24",
    story: `Chopin left Poland at 20, shortly before an uprising against Russian rule was crushed, and never returned. The polonaise is a proud Polish court dance. In his hands it became a statement.`,
    listenFor: `The middle section, where the left hand gallops in relentless octaves like approaching cavalry. Pianists' forearms burn here.`
  },

  "beethoven-appassionata": {
    composer: "Beethoven",
    title: "Piano Sonata No. 23 “Appassionata”: III. Allegro ma non troppo",
    performers: "Daniel Barenboim",
    length: "8:14",
    story: `Beethoven's pupil Ries recalled a long walk on which the composer hummed and howled to himself the whole way, then rushed to the piano without taking off his hat. It was this finale. The nickname came from a publisher after his death.`,
    listenFor: `A restless whirl of notes that hardly pauses for breath. When you think it can't go faster, a wild stamping dance breaks out and drives it over the edge.`
  },

  "chopin-sonata-1": {
    composer: "Chopin",
    title: "Piano Sonata No. 2, Op. 35: I. Grave – Doppio movimento",
    performers: "Rafał Blechacz",
    length: "7:16",
    story: `Schumann joked that Chopin had bound together four of his wildest children here. The four movements really don't behave like a family, which is what makes the sonata so gripping. Best heard in one go.`,
    listenFor: `Four slow, ominous bars, then a panting, breathless theme. The second theme is a broad, warm song, and it feels like opening a window.`
  },

  "chopin-sonata-2": {
    composer: "Chopin",
    title: "Piano Sonata No. 2, Op. 35: II. Scherzo",
    performers: "Rafał Blechacz",
    length: "6:14",
    story: `“Scherzo” means joke. Chopin's scherzos are rarely funny.`,
    listenFor: `Hammering repeated notes, then a lullaby-like waltz in the middle. At the end, the lullaby quietly has the last word.`
  },

  "chopin-sonata-3": {
    composer: "Chopin",
    title: "Piano Sonata No. 2, Op. 35: III. Marche funèbre",
    performers: "Rafał Blechacz",
    length: "8:34",
    story: `Yes, that funeral march. Chopin wrote it first, around 1837, and built the rest of the sonata around it. It was played at his own funeral in Paris in 1849, arranged for orchestra.`,
    listenFor: `Two chords swinging back and forth like heavy bells. In the middle comes a simple, almost naive melody. Then the procession returns and walks away.`
  },

  "chopin-sonata-4": {
    composer: "Chopin",
    title: "Piano Sonata No. 2, Op. 35: IV. Finale. Presto",
    performers: "Rafał Blechacz",
    length: "1:34",
    story: `One of the strangest pieces of the 19th century. After the funeral, ninety seconds of whispering. It has been described as wind sweeping over graves. Chopin himself just said that the two hands were gossiping after the march.`,
    listenFor: `No melody and no chords until the very end: both hands race in parallel, an octave apart. It's over before you understand it.`
  },

  "prokofiev-sonata-7": {
    composer: "Prokofiev",
    title: "Piano Sonata No. 7: III. Precipitato",
    performers: "Alexei Sultanov",
    length: "4:00",
    story: `One of Prokofiev's three “War Sonatas”, finished in 1942. Sviatoslav Richter learned it in a matter of days and gave the premiere in Moscow in 1943. The regime gave it a Stalin Prize.`,
    listenFor: `The groove: seven beats to the bar (2+3+2), with a stubborn three-note figure in the bass. It's closer to rock than to Romanticism.`
  },


  // ==================== PIANO: WITH ORCHESTRA ====================

  "beethoven-concerto-4-2": {
    composer: "Beethoven",
    title: "Piano Concerto No. 4: II. Andante con moto",
    performers: "Lang Lang, Orchestre de Paris, Christoph Eschenbach",
    length: "5:45",
    story: `Beethoven premiered it himself in 1808, in a freezing hall, in one of his last appearances as a concerto soloist. Later listeners compared this movement to Orpheus taming the Furies with his song.`,
    listenFor: `A confrontation. The strings bark, the piano answers softly. Bit by bit, without ever raising its voice, the piano wins.`
  },

  "beethoven-concerto-4-3": {
    composer: "Beethoven",
    title: "Piano Concerto No. 4: III. Rondo. Vivace",
    performers: "Lang Lang, Orchestre de Paris, Christoph Eschenbach",
    length: "10:19",
    story: `The release after the tension of the slow movement. Try to play them back to back: the finale sneaks in directly out of the silence.`,
    listenFor: `It begins on tiptoe, and in the “wrong” key. Trumpets and drums have been silent for the whole concerto until now, so their entrance really lands.`
  },

  "rachmaninoff-concerto-2": {
    composer: "Rachmaninoff",
    title: "Piano Concerto No. 2: I. Moderato",
    performers: "Daniil Trifonov, The Philadelphia Orchestra, Yannick Nézet-Séguin",
    length: "11:14",
    story: `After his First Symphony flopped, Rachmaninoff fell into a depression and couldn't compose. He was treated by Dr Nikolai Dahl with hypnosis and long conversations. This concerto brought him back, and he dedicated it to his doctor.`,
    listenFor: `The opening: the piano alone, tolling like great bells, louder with every stroke. When the big tune arrives, it belongs to the orchestra. The soloist is “only” accompanying, with an absurd number of notes.`
  },

  "rachmaninoff-concerto-3": {
    composer: "Rachmaninoff",
    title: "Piano Concerto No. 3: I. Allegro ma non tanto",
    performers: "Marc-André Hamelin, London Philharmonic Orchestra, Vladimir Jurowski",
    length: "17:27",
    story: `Written for his first American tour in 1909. Short of time, Rachmaninoff practised it on a silent keyboard during the crossing. It has a reputation as one of the hardest concertos of all, which the film <em>Shine</em>, about the Australian pianist David Helfgott, made famous.`,
    listenFor: `How modestly it starts: a plain tune, one note in each hand. Compare that with the huge solo passage later on, where the piano sounds like an orchestra of its own.`
  },

  "prokofiev-concerto-2": {
    composer: "Prokofiev",
    title: "Piano Concerto No. 2: I. Andantino",
    performers: "Yuja Wang, Simón Bolívar Symphony Orchestra, Gustavo Dudamel",
    length: "11:02",
    story: `Dedicated to a close friend who had taken his own life in 1913. The premiere that year caused a scandal. The score was later lost in a fire, and Prokofiev reconstructed it in the 1920s.`,
    listenFor: `The solo cadenza, which takes up a huge share of the movement. It starts thoughtfully and grows into an avalanche. When you think the piano can't get any bigger, the brass crashes in on top.`
  },

  "prokofiev-concerto-3": {
    composer: "Prokofiev",
    title: "Piano Concerto No. 3: III. Allegro ma non troppo",
    performers: "Lang Lang, Berlin Philharmonic, Sir Simon Rattle",
    length: "10:22",
    story: `Premiered in Chicago in 1921 with Prokofiev at the piano. Where the Second Concerto broods, this one grins. He called the finale an argument between soloist and orchestra.`,
    listenFor: `Grumpy bassoons and plucked strings start, and the piano barges in with its own opinion. A dreamy middle section follows, then a race to the finish with glittering runs, each finger covering two keys at once.`
  },
  "tchaikovsky-5": {
    composer: "Tchaikovsky",
    title: "Symphony No. 5: II. Andante cantabile, con alcuna licenza",
    performers: "Orchestre Philharmonique de Strasbourg, Aziz Shokhakimov",
    length: "13:14",
    story: `Written in 1888. In his sketches Tchaikovsky wrote of a symphony about fate and “complete resignation”, yet this movement is one of his most openly loving. After the premiere he told his patroness, Nadezhda von Meck, that he feared it was a failure. Audiences disagreed.`,
    listenFor: `The famous horn solo after a few dark chords in the low strings, marked “with some freedom”, so every horn player shapes it differently. Then wait for the interruption: the grim fate theme from the first movement crashes in twice, and the love song has to survive it.`
  },

  "tchaikovsky-violin-1": {
    composer: "Tchaikovsky",
    title: "Violin Concerto: I. Allegro moderato",
    performers: "Janine Jansen",
    length: "18:22",
    story: `Written in a few weeks in 1878 by Lake Geneva, where Tchaikovsky was recovering from a disastrous marriage. The violinist it was meant for called it unplayable, and when it was finally premiered in Vienna in 1881, the feared critic Eduard Hanslick wrote that it “stinks to the ear”. It is now one of the most loved violin concertos of all.`,
    listenFor: `The violin's entrance: a few hesitant, searching notes before the big melody. Halfway through, the orchestra stops for the soloist's cadenza. When it ends, a flute softly takes the theme back while the violin decorates around it.`
  },

  "bruch-violin": {
    composer: "Bruch",
    title: "Violin Concerto No. 1: I. Vorspiel. Allegro moderato",
    performers: "Joshua Bell, Academy of St Martin in the Fields, Sir Neville Marriner",
    length: "8:42",
    story: `Bruch wrote many works, but this concerto from 1866, revised with help from the great violinist Joseph Joachim, eclipsed them all, which annoyed him for the rest of his life. He had sold the rights for a one-off fee, so he saw little of the money it went on to earn.`,
    listenFor: `A soft drum roll and a woodwind call, and the violin answers alone, like someone improvising out loud. “Vorspiel” means prelude: this movement doesn't really end, it flows straight into the slow movement, so let the next track run.`
  },

  "scriabin-f": {
    composer: "Scriabin",
    title: "Piano Concerto in F-sharp minor, Op. 20: I. Allegro",
    performers: "Daniil Trifonov, Mariinsky Orchestra, Valery Gergiev",
    length: "7:20",
    story: `Scriabin's only concerto, written in his mid-twenties. He studied at the Moscow Conservatory at the same time as Rachmaninoff, and as a student he damaged his right hand from over-practising. Later he became a mystic who saw colours in chords and planned a final work to transform humanity. Here he still sounds like a Russian Chopin.`,
    listenFor: `The piano enters almost straight away with a melancholy, sighing theme. Unlike Rachmaninoff, Scriabin doesn't pit piano against orchestra: the soloist mostly weaves through the orchestral sound, like a voice thinking aloud.`
  },

  "wagner-parsifal": {
    composer: "Wagner",
    title: "Parsifal, Act 3: “Höchsten Heiles Wunder!”",
    performers: "Berlin Philharmonic, Herbert von Karajan",
    length: "4:46",
    story: `The very end of Wagner's last opera, premiered at his own festival theatre in Bayreuth in 1882, months before his death. Parsifal, the “pure fool”, has found his way back to the knights of the Holy Grail and heals their wounded community. The final words are a riddle: “Redemption to the Redeemer!”`,
    listenFor: `Voices from high above, as if from a dome, and a rising six-note figure known as the “Dresden Amen”. The music never hurries: it just keeps glowing until it seems to dissolve into light.`
  },

  "handel-zadok": {
    composer: "Handel",
    title: "Zadok the Priest, HWV 258",
    performers: "The English Concert, Trevor Pinnock, Simon Preston",
    length: "5:16",
    story: `Written for the coronation of King George II in 1727 and sung at every British coronation since, most recently for Charles III in 2023. If it sounds familiar, the UEFA Champions League anthem is closely modelled on it.`,
    listenFor: `The build-up: well over a minute of rippling strings growing steadily louder, until the choir bursts in with “Zadok the priest!” Then wait for the shouts of “God save the King!”`
  },
    "ravel-quartet": {
    composer: "Ravel",
    title: "String Quartet in F major: II. Assez vif. Très rythmé",
    performers: "Mandelring Quartett",
    length: "6:26",
    story: `Ravel wrote his only string quartet in 1903, aged 28, while still a student. He dedicated it to his teacher Fauré, who didn't like the finale. Debussy, so the story goes, told him not to change a single note.`,
    listenFor: `It starts with all four players plucking instead of bowing, like a giant guitar. Listen for the rhythm tipping between groups of two and three, so the beat keeps shifting under your feet. The slow, misty middle section is pure Impressionism.`
  },

  "bartok-concerto": {
    composer: "Bartók",
    title: "Concerto for Orchestra: II. Giuoco delle coppie",
    performers: "Chicago Symphony Orchestra, Sir Georg Solti",
    length: "6:11",
    story: `Bartók fled Hungary for New York in 1940 and was poor, homesick and seriously ill when the Boston Symphony commissioned this piece in 1943. It became his greatest success, and he died two years later. Solti, Hungarian like Bartók, made it a speciality.`,
    listenFor: `The title means “game of pairs”. A lone side drum starts, then the instruments enter two by two: bassoons, oboes, clarinets, flutes and muted trumpets, each pair playing in its own fixed interval. In the middle comes a solemn brass hymn, then the pairs return, more tangled than before.`
  },

  "gershwin-rhapsody": {
    composer: "Gershwin",
    title: "Rhapsody in Blue",
    performers: "Leonard Bernstein, Columbia Symphony Orchestra",
    length: "16:27",
    story: `Gershwin was 25 when he read in a newspaper that he was writing a “jazz concerto” for bandleader Paul Whiteman's concert in February 1924. He hadn't started. He wrote it in a few weeks and played the piano part at the premiere, partly improvised. Here Bernstein plays and conducts at the same time.`,
    listenFor: `The opening clarinet slide. It began as a clarinettist's joke in rehearsal, and Gershwin kept it. Then wait for the big, slow love theme about two-thirds of the way through.`
  },

  "stravinsky-petrushka-1": {
    composer: "Stravinsky",
    title: "Petrushka, Part 1: The Shrovetide Fair – Introduction",
    performers: "City of Birmingham Symphony Orchestra, Sir Simon Rattle",
    length: "7:20",
    story: `A ballet for Diaghilev's Ballets Russes, premiered in Paris in 1911 with Nijinsky as Petrushka: a straw puppet who has a soul and falls hopelessly in love. It opens at a winter fair in St Petersburg, full of crowds, drunks, dancers and street musicians.`,
    listenFor: `Several tunes playing at once, like walking through a crowd. One of them is a street organ playing a French music-hall song. Stravinsky borrowed it thinking it was a folk tune, and had to pay royalties to its composer. Also listen for a tinkling music box competing with the organ from the other side of the square.`
  },

  "stravinsky-petrushka-2": {
    composer: "Stravinsky",
    title: "Petrushka, Part 1: The Charlatan's Trick",
    performers: "City of Birmingham Symphony Orchestra, Sir Simon Rattle",
    length: "2:32",
    story: `Drum rolls silence the fair. A mysterious showman, the Charlatan, opens the curtain of his little puppet theatre: Petrushka, the Ballerina and the Moor hang there lifeless. Then he plays his flute and brings them to life.`,
    listenFor: `The eerie, low hush after the drums, then the Charlatan's long, winding flute solo, played freely like a spell. Three sharp chords, and the puppets twitch awake. Petrushka began as a concert piece for piano and orchestra, so listen for how the piano starts to take over as they begin to move.`
  }

};
