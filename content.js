/* EDIT THIS FILE to add or change surprises. All fields are optional except a block's type.
   Add a new numbered entry, or add more blocks to an existing day.
   Keep commas between entries and blocks. Save, then upload/commit the changed file. */
const CALENDAR = {
  year: 2026,
  timeZone: 'Europe/Berlin',
  name: 'Gogl’s 24 Little Surprises',
  transliteration: 'შენთვის · Shentvis',
  meaning: 'For you · Für dich',
  firstDate: '2026-10-06',
  greeting: 'A little Digital Adventskalender for Technically German Gogo, who has become very special to one Georgian Guy, well-known for promising Khinkalis.',
  signature: 'Because it is better late than never Momo ♡',
  // Set to a number 0–24 to test locally. Set back to null before publishing.
  previewDay: null,
  // Open the final gift at midnight in Georgia (three hours early in Germany).
  finalDayOpensAt: '2026-12-24T00:00:00+04:00',
  specialDays: [6, 10, 16, 24]
};

// All questions below are editable. Answers must be integers.
// These are starter riddles; replace them with your own memories whenever you like.
const QUESTIONS = {
  1: { text: 'On which day of October did we go on our first date?', answer: 6, hint: 'I do really hope you will not really need any hints here Momo.' },
  2: { text: 'On which day of November Chinese baker decide to turn us into a couple?', answer: 10, hint: 'I would rate you with the same number in a scale of 10 (CHEESE).' },
  3: { text: 'Time to learn something new about Gogl, Momo. Which of these is his favorite band?\n\n1. Green Day\n2. Foo Fighters\n3. Linkin Park\n4. System of a Down\n5. Evanescence', answer: 3, hint: 'Here’s a little hint to get you One Step Closer. 😉' },
  4: { text: 'How many Momos are on your cheer-up team now?', answer: 2, hint: 'One is fluffy, and one lives in this calendar.' },
  5: { text: 'Time for a little Georgian food exam, Momo. Which of these is Gogl’s favorite Khachapuri?\n\n1. Adjaruli\n2. Megruli\n3. Penovani\n4. Achma\n5. Imeruli', answer: 4, hint: 'Imagine a Georgian lasagna that has abandoned tomatoes in favor of an unreasonable amount of cheese. 🧀' },
  6: { text: 'How many full months passed between October 6 and December 6?', answer: 2, hint: 'October to December.' },
  7: { text: 'Which of these instruments would Gogl most like to learn besides the guitar?\n\n1. Piano\n2. Violin\n3. Saxophone\n4. Drums\n5. Panduri (a traditional Georgian instrument)', answer: 1, hint: '88 is a rather useful number here.' },
  8: {
    title: 'Which Gogl story is fake?',
    text: 'Two of these happened. One didn’t. Pick the story I made up.',
    choices: [
      {
        title: 'An eighteenth birthday in the air',
        text: 'I turned 18 during my flight home from my US exchange. Our Munich layover fell on the day visa-free travel began for Georgians, so my friends and I went into the city—my first time setting foot in an EU country.'
      },
      {
        title: 'A local newspaper appearance',
        text: 'During my exchange year in the US, I appeared in a local newspaper after giving a presentation about Georgia at school.'
      },
      {
        title: 'A September birthday',
        text: 'On September 4, I got people at Eleon in Erlangen to sing “Happy Birthday” to me. It wasn’t my birthday. My friends had given me a challenge, and I committed to the role.'
      }
    ],
    answer: 2,
    wrongAnswerText: 'That one really happened. Try another story.'
  },
  9: {
    "title": "A Georgian plot twist",
    "text": "A Georgian child is shouting “Mama!” Who are they calling?",
    "choices": [
      {
        "title": "Their mother",
        "text": ""
      },
      {
        "title": "Their father",
        "text": ""
      },
      {
        "title": "Their grandmother",
        "text": ""
      },
      {
        "title": "Whoever has the snacks",
        "text": ""
      }
    ],
    "answer": 2,
    "wrongAnswerText": "Not quite—try another answer."
  },
  10: {
    "title": "A question of authority",
    "text": "Who apparently had the authority to declare us a couple?",
    "choices": [
      {
        "title": "A Deutsche Bahn employee",
        "text": "",
        "wrongAnswerText": "Deutsche Bahn? We’d still be waiting for confirmation."
      },
      {
        "title": "A matcha barista",
        "text": "",
        "wrongAnswerText": "The barista’s jurisdiction ended at the matcha."
      },
      {
        "title": "A Chinese baker",
        "text": ""
      },
      {
        "title": "A bartender in Erlangen",
        "text": "",
        "wrongAnswerText": "That would have been a very unusual item on the drinks menu. Try again."
      }
    ],
    "answer": 3,
    "hint": "Their main job involved dough. The matchmaking department was a surprise.",
    "wrongAnswerText": "The relationship paperwork says otherwise. Try again."
  },
  11: {
    "title": "A little book question",
    "text": "What is my favourite book by a non-Georgian author?",
    "choices": [
      {
        "title": "The Master and Margarita",
        "text": "Mikhail Bulgakov",
        "wrongAnswerText": "The talking cat makes a strong case, but try another title."
      },
      {
        "title": "The Brothers Karamazov",
        "text": "Fyodor Dostoevsky"
      },
      {
        "title": "1984",
        "text": "George Orwell",
        "wrongAnswerText": "Big Brother is watching. He suggests another answer."
      },
      {
        "title": "Crime and Punishment",
        "text": "Fyodor Dostoevsky",
        "wrongAnswerText": "Right author, wrong existential crisis."
      },
      {
        "title": "The Little Prince",
        "text": "Antoine de Saint-Exupéry",
        "wrongAnswerText": "A lovely planet to visit. The answer is on a different shelf."
      }
    ],
    "answer": 2,
    "hint": "Think Dostoevsky, a complicated family, and a book that definitely wasn’t trying to be a light beach read.",
    "wrongAnswerText": "A good title, but a different favourite. Try again."
  },
  12: { text: 'How many months are in one year?', answer: 12, hint: 'January to December.' },
  13: {
    "title": "Before the first bite",
    "text": "How do you traditionally eat khinkali?",
    "choices": [
      {
        "title": "With a fork",
        "text": "",
        "wrongAnswerText": "Please don’t stab the soup."
      },
      {
        "title": "With your hands",
        "text": ""
      },
      {
        "title": "With chopsticks",
        "text": "",
        "wrongAnswerText": "An impressive way to make dinner unnecessarily difficult."
      },
      {
        "title": "With a spoon",
        "text": "",
        "wrongAnswerText": "The soup already has its own edible bowl. Try again."
      }
    ],
    "answer": 2,
    "hint": "The little dough knot makes a handy handle.",
    "wrongAnswerText": "The khinkali would like you to reconsider your equipment."
  },
  15: {
    "title": "A little anime question",
    "text": "Which anime is my favourite?",
    "choices": [
      {
        "title": "Death Note",
        "text": "",
        "wrongAnswerText": "Great stationery. Different favourite."
      },
      {
        "title": "Demon Slayer",
        "text": "",
        "wrongAnswerText": "Strong sword work. Wrong favourite."
      },
      {
        "title": "Attack on Titan",
        "text": ""
      },
      {
        "title": "Fullmetal Alchemist: Brotherhood",
        "text": "",
        "wrongAnswerText": "The alchemy hasn’t produced the right answer. Try again."
      },
      {
        "title": "Naruto",
        "text": "",
        "wrongAnswerText": "Excellent ramen connection. Still not my favourite."
      }
    ],
    "answer": 3,
    "hint": "Very big walls. Even bigger problems.",
    "wrongAnswerText": "A good guess, but a different favourite."
  },
  16: {
    "title": "A little backstory",
    "text": "When did I decide to study electrical engineering?",
    "choices": [
      {
        "title": "In primary school",
        "text": "",
        "wrongAnswerText": "An impressively early career plan. Unfortunately, not mine."
      },
      {
        "title": "During my exchange year in the US",
        "text": ""
      },
      {
        "title": "Just before applying to university",
        "text": "",
        "wrongAnswerText": "That would have been cutting it a little fine. I had decided earlier."
      },
      {
        "title": "After starting a different degree",
        "text": "",
        "wrongAnswerText": "A plot twist we didn’t actually have. Try again."
      }
    ],
    "answer": 2,
    "hint": "The decision involved a different time zone.",
    "wrongAnswerText": "Wrong chapter of the story. Try again."
  },
  17: {
    "title": "A little Georgian geography",
    "text": "Which region of Georgia am I from?",
    "choices": [
      {
        "title": "Imereti",
        "text": "",
        "wrongAnswerText": "A good guess. My family would like to request a correction."
      },
      {
        "title": "Kakheti",
        "text": "",
        "wrongAnswerText": "Excellent wine. Wrong address."
      },
      {
        "title": "Guria",
        "text": ""
      },
      {
        "title": "Samegrelo",
        "text": "",
        "wrongAnswerText": "Close on the map. Try one more stop."
      }
    ],
    "answer": 3,
    "hint": "Western Georgia. Five letters.",
    "wrongAnswerText": "Right country, wrong region. Try again."
  },
  18: {
    "title": "A little backstory",
    "text": "Which city was I born in?",
    "choices": [
      {
        "title": "Tbilisi",
        "text": "",
        "wrongAnswerText": "The capital can’t take credit for everything."
      },
      {
        "title": "Batumi",
        "text": ""
      },
      {
        "title": "Kutaisi",
        "text": "",
        "wrongAnswerText": "A perfectly good city. Wrong birth certificate."
      },
      {
        "title": "Ozurgeti",
        "text": "",
        "wrongAnswerText": "Yesterday’s geography is doing its best. Still the wrong city."
      }
    ],
    "answer": 2,
    "hint": "Think Black Sea coast.",
    "wrongAnswerText": "Right country, wrong birth certificate. Try again."
  },
  19: {
    "title": "A Georgian Christmas question",
    "text": "What is the traditional Georgian Christmas tree from Guria, made from hazelnut wood, called?",
    "choices": [
      {
        "title": "Churchkhela",
        "text": "",
        "wrongAnswerText": "Excellent snack. Unreliable tree."
      },
      {
        "title": "Chonguri",
        "text": "",
        "wrongAnswerText": "That one has strings. Much more useful for a song."
      },
      {
        "title": "Chichilaki",
        "text": ""
      },
      {
        "title": "Alilo",
        "text": "",
        "wrongAnswerText": "Festive, yes. Considerably harder to put in a tree stand."
      }
    ],
    "answer": 3,
    "hint": "The name begins with two matching syllables.",
    "wrongAnswerText": "A festive guess. Try another name."
  },
  20: {
    "title": "Today’s travel plans",
    "text": "Where am I travelling today?",
    "choices": [
      {
        "title": "Gudauri",
        "text": "",
        "wrongAnswerText": "Right idea, wrong mountain plans."
      },
      {
        "title": "Mestia",
        "text": "",
        "wrongAnswerText": "A strong snow guess. Different destination."
      },
      {
        "title": "Kazbegi",
        "text": "",
        "wrongAnswerText": "Excellent scenery. Different itinerary."
      },
      {
        "title": "Bakuriani",
        "text": ""
      }
    ],
    "answer": 4,
    "hint": "Nine letters. I’ll be needing warmer socks.",
    "wrongAnswerText": "Good destination. Different ticket. Try again."
  },
  21: {
    "title": "A Georgian New Year question",
    "text": "What do Georgians call the first guest to enter a home in the New Year, believed to bring good luck?",
    "choices": [
      {
        "title": "Tamada",
        "text": "",
        "wrongAnswerText": "Already planning the toasts? Different responsibility."
      },
      {
        "title": "Mekvle",
        "text": ""
      },
      {
        "title": "Mezobeli",
        "text": "",
        "wrongAnswerText": "That’s the neighbour. Living next door doesn’t automatically qualify them."
      },
      {
        "title": "Tovlis Babua",
        "text": "",
        "wrongAnswerText": "A very festive guess. He’s busy with the presents."
      }
    ],
    "answer": 2,
    "hint": "Six letters. Starts with M.",
    "wrongAnswerText": "A good guest. Different title. Try again."
  },
  22: {
    "title": "A little sporting history",
    "text": "Which of these have I never tried?",
    "choices": [
      {
        "title": "Georgian traditional dancing",
        "text": "",
        "wrongAnswerText": "That one’s real. There was actual choreography involved."
      },
      {
        "title": "Karate as a kid",
        "text": "",
        "wrongAnswerText": "Little me did, in fact, try karate."
      },
      {
        "title": "Baseball",
        "text": ""
      },
      {
        "title": "Rugby",
        "text": "",
        "wrongAnswerText": "Also real. A very different kind of choreography."
      }
    ],
    "answer": 3,
    "hint": "My US exchange year left at least one gap in my sporting CV.",
    "wrongAnswerText": "One of these is still missing from my sporting CV. Try again."
  },
  23: {
    "title": "A sweet Georgian question",
    "text": "What is the Georgian sweet made with grape juice and walnuts or hazelnuts, nicknamed “Georgian Snickers”?",
    "choices": [
      {
        "title": "Gozinaki",
        "text": "",
        "wrongAnswerText": "The nuts fit. The honey has led you down a different snack route."
      },
      {
        "title": "Churchkhela",
        "text": ""
      },
      {
        "title": "Pelamushi",
        "text": "",
        "wrongAnswerText": "Good grape instincts. Now add a string of nuts."
      },
      {
        "title": "Tklapi",
        "text": "",
        "wrongAnswerText": "A very flat guess. This snack has more dimensions."
      }
    ],
    "answer": 2,
    "hint": "Nuts on a string, wearing a grape-juice coat.",
    "wrongAnswerText": "A good snack. Different sweet. Try again."
  },
  24: {
    "title": "One last Georgian question",
    "text": "Which city is known as Georgia’s first capital?",
    "choices": [
      {
        "title": "Kutaisi",
        "text": "",
        "wrongAnswerText": "Plenty of royal history there, but a different capital."
      },
      {
        "title": "Mtskheta",
        "text": ""
      },
      {
        "title": "Tbilisi",
        "text": "",
        "wrongAnswerText": "Current capital: correct. First capital: try again."
      },
      {
        "title": "Batumi",
        "text": "",
        "wrongAnswerText": "My birthplace makes another appearance. Still the wrong city."
      }
    ],
    "answer": 2,
    "hint": "It’s near Tbilisi, and the name packs quite a few consonants into the beginning.",
    "wrongAnswerText": "Good guess. Think a little further back in Georgian history."
  }
};

const DAYS = {
  1: {
    title: 'The season begins with you',
    blocks: [
      { type: 'note', text: '**Gamarjoba, Momo.**Consider today your lucky day: the very same Georgian guy who robbed you of a full 8 hours of sleep last night also happens to be the guy dropping two digital "gifts" in your lap today. Yes, I’m starting a day or two late-but every door behind this was built with you in mind, and aside from helping with the front-end, I made sure zero AI slop touched anything inside.\n\nFifty-seven days have already passed since we started getting to know each other ^_^. Yet my overthinking brain is convinced that getting to know someone never actually finishes-because we’ll keep growing together, evolving as individuals, inspiring each other, and becoming slightly new people from time to time. And honestly, isn’t that the whole beauty of this *RelationSheep* thing? (Or is it *ship*? 🐑🚢)\n\nThink of this little corner of the internet as proof of that. For the next 24 days, my overthinking thoughts and random ideas won’t just live in our WhatsApp chats, IG DMs, or Live talks-they’ll live right here, immortalized forever in my GitHub repository (IKR, so cuuuuuteeeee).' },
      { type: 'georgian', word: 'გამარჯობა', pronunciation: 'gamarjoba', meaning: 'Hello · Hallo', text: 'A little Georgian greeting for the beginning of our December.' },
      { type: 'song', title: 'Today’s soundtrack', artist: 'One song for two heads overthinking', url: 'https://open.spotify.com/intl-de/track/31L9yLXSj6LpCFupyMV6CR?si=a959b8b85e6a4213', text: 'First song for a good reason that made it to the first day of Calendar during selection process.' },
      { type: 'quote', text: 'One Tiny corner of the internet and 24 days of questionable ideas that somehow felt worth saving.', author: 'Gogl, from the overthinking department' }
    ]
  },
  2: {
    title: 'It Takes Two',
    blocks: [
      { type: 'fact', text: 'Almost all modern PCs function in base 2 (Binary).' },
      { type: 'song', title: 'The One That You Call', artist: 'Mackenzy Mackay', url: 'https://open.spotify.com/track/1PFuaoILEU4zpI0yWQs2A9', text: 'She was the one that shared this song with me.' },
      { type: 'georgian', word: 'საქართველო', pronunciation: 'Sakartvelo', meaning: 'Georgia', text: 'The name Georgia uses for itself-pronounced “Sakartvelo.”' },
      { type: 'note', text: '**Buongiorno, Principessa!** It’s no secret that these notes are going to include a fair amount of cheesy text-but if my sources are right, you handle lactose pretty well, so that shouldn’t be an issue. Plus, you love to read, and I love putting my thoughts into writing, so as a great French philosopher would say: *Voilà.*\n\n2 isn’t a bad number, right? After all, it’s the exact number of people it took to bring us to where we are today. Of course, we should still give credit to the supporting cast: the weather man who timed the rain on just the right day and gave us clear skies on our first date, the Chinese Baker, the random DB staff handing out flowers, and everyone else who played a cameo.\n\nIt’s honestly every time giving me feeling of excitement how, even with full-time jobs, busy schedules, and life constantly happening in the background, when you genuinely want to make someone happy, you always find a way to show up. And the best part is that it doesn’t even have to be something huge. How could I ever forget Momo showing up at my place with surprise ingredients just to cook the quesadillas I had randomly mentioned a few days earlier? Or the girl willing to sacrifice her precious sleep just to spend a little extra time together-or the one who put together an entire *Adventskalender* for a guy she’s barely known for two months? (As my friend from Nuremberg Hbf would say: *“Das crazy, Digga.”*)\n\nFrom my point of view, life is simply too short to keep all of this locked inside my head. It’s too short to meet someone like you and hold back just because it’s only been two months, and too short not to give whatever we’re building a real chance to grow. Time flies, and human nature has a sneaky way of making us take good things for granted. Maybe one of us-or both of us-will fall into that trap every now and then, and that’s okay, as long as we always find our way back to noticing the little things.\n\nHonestly, I’m just really glad our paths crossed when they did-and I’m proud of the effort we’re both quietly putting into this, even between shift schedules, tired eyes, and upcoming plans. Whether it’s surprise quesadillas in the kitchen or little digital doors like these,I have a very good feeling about where this story is heading. Gaumarjos to the next chapter Principessa.' }
    ]
  },
  3: {
    title: 'Two Tickets, One Photo Strip',
    blocks: [
      {
        type: 'note',
        text: '**Dila Mshvidobisa, Momo.** I was going to write you another essay, but the London Philharmonic has agreed to do most of the talking today. So, instead of a long note to read, there’s a little voucher for you below. ♡'
      },
      {
        type: 'voucher',
        text: 'A Christmas Market photo strip from the photo booth at Erlangen Christmas Market, on Gogl. Pick pose(s) in advance.'
      },
      {
        type: 'georgian',
        word: 'ერთად',
        pronunciation: 'ertad',
        meaning: 'Together · Zusammen',
        text: 'A little Georgian word for how I’d like to spend today.'
      },
      {
        type: 'song',
        title: 'Photograph',
        url: 'https://open.spotify.com/intl-de/track/0ch8PUB8JRTMJqmdmfY46U?si=14272248b44f403b',
        text: 'Maybe this can be the soundtrack to our next little memory.'
      },
      {
        type: 'photo',
        src: 'photos/3.jpg',
        alt: 'A meme about Gogl getting excited when Momo asks to take a photo together.',
        caption: 'Based on real facts.'
      }
    ]
  },
  4: {
    title: 'Enjoy Your Friday',
    blocks: [
      {
        type: 'note',
        text: '**Hope You we had good time yesterday and there were no technical difficulties with redeeming your voucher. Pretty sure you wake up again earlier than me, so have fun with your digital companion until I am in a bed potato mode.**'
      },
      {
        type: 'song',
        title: 'Today’s Georgian soundtrack',
        url: 'https://open.spotify.com/intl-de/track/2J6UMhZNuwnPBP8lmU9Pz3?si=d8b470c1c43940c8',
        text: 'Hope U Like It'
      },
      {
        type: 'georgian',
        word: 'შემომეჭამა',
        pronunciation: 'shemomechama',
        meaning: '“I accidentally ate it” · “I ended up eating it all”',
        text: ' Georgian word for when something was so tasty that you somehow ate it all before you even meant to.'
      },
      {
        type: 'note',
        text: '**A little Momo note ♡** You can always find this digital Momo here whenever you feel like you need a tiny cheer-up. Now you have your fluffy Momo and your digital Momo, too.'
      },
      {
        type: 'pet',
        label: 'Momo’s little Highland corner',
        text: 'She also dances pretty well ;)'
      }
    ]
  },
  5: {
    title: 'Yesterday Was Not in the Script',
    blocks: [
      {
        type: 'note',
        text: '**Dila Mshvidobisa, Momo!** Today’s gift is surprisingly non-digital. It looks like an envelope, but has absolutely nothing to do with one. And no, it does not contain another essay from your overthinking Georgian guy.'
      },
      {
        type: 'delivery',
        title: 'Gogl Express',
        subtitle: 'Internationally questionable delivery service',
        details: [
          { label: 'Recipient', value: 'Momo' },
          { label: 'Package contents', value: 'Classified' },
          { label: 'Tracking number', value: 'GOGL-051226' }
        ],
        steps: [
          { text: 'Order received', state: 'done' },
          { text: 'Mystery gift selected', state: 'done' },
          { text: 'Preparation', state: 'current' },
          { text: 'Personal delivery to Momo', state: 'pending' }
        ],
        estimate: 'Estimated delivery: Today. German punctuality not guaranteed.',
        text: 'Gogl Express accepts no responsibility for delays caused by excessive sleeping or Deutsche Bahn.'
      },
      {
        type: 'georgian',
        word: 'მე მქვია მონიკა',
        pronunciation: 'Me mkvia Monika',
        meaning: 'My name is Monika · Ich heiße Monika',
        text: 'Everyone should at least know how to introduce themselves in Georgian, right? Now you can, Momo. ;)'
      },
      {
        type: 'song',
        title: 'Los Angeles',
        artist: 'The Midnight',
        url: 'https://open.spotify.com/track/5MPLeS9KdZlA04OOCUb5Bt',
        text: 'One of the most underrated bands out there, if you ask Gogl. Hope U like it.'
      }
    ]
  },
  6: {
    title: 'To Be Continued…',
    blocks: [
      {
        type: 'note',
        text: 'Today’s gift has one very specific job: making sure you always know where to continue your story. Hopefully, it will accompany you through some pretty good ones.'
      }
    ]
  },
  7: {
    title: 'Good Things Take Time',
    blocks: [
      {
        type: 'note',
        text: 'One thing Gogl is slowly learning is that having good intentions and doing things right are not necessarily the same thing.\n\nToday’s little gift is somewhat related to that thought. Further information is classified until evening.'
      },
      {
        type: 'song',
        title: 'Fix You',
        artist: 'Coldplay',
        url: 'https://open.spotify.com/track/7LVHVU3tWfcxj5aiPFEW4Q',
        text: 'A song about the very human experience of getting things wrong and still wanting to do better.'
      },
      {
        "type": "fortune",
        "title": "Momo’s Fortune Cookie",
        "text": "A little peek into the future. Crack a cookie to discover your fortune.",
        "fortunes": [
          "Your curiosity will lead to a rather good discovery."
        ]
      }
    ]
  },
  8: {
    title: 'A Very Specific Holiday',
    blocks: [
      {
        type: 'note',
        text: 'Today is National Wish Your Girlfriend Good Luck With Her Experiments Day. Founded this morning. By me.\n\nGood luck with the experiments, Momo. ♡'
      },
      {
        type: 'georgian',
        word: 'წარმატებები',
        pronunciation: 'tsarmatebebi',
        meaning: 'Good luck · Viel Erfolg',
        text: 'Today’s wish, in Georgian.'
      },
      {
        type: 'song',
        title: 'Actions of Directions',
        artist: 'Killages',
        url: 'https://open.spotify.com/track/5bNdfJmlzBnLJXtFEfBGnn'
      },
      {
        type: 'memory',
        label: 'The answer to today’s question',
        text: 'Story 2—the newspaper appearance—was made up. The eighteenth birthday in the air and the September birthday at Eleon both really happened.'
      }
    ]
  },
  9: {
    "title": "A Little Crêpe Treat",
    "blocks": [
      {
        "type": "note",
        "text": "A small treat, whenever you feel like one. This one comes with crêpes."
      },
      {
        "type": "voucher",
        "title": "Homemade Crêpes",
        "text": "Whenever you feel like crêpes, send me a message.\n\nSame-day delivery is available for orders placed before 11:59 AM that day."
      },
      {
        "type": "georgian",
        "word": "გემრიელი",
        "pronunciation": "gemrieli",
        "meaning": "Delicious · Lecker",
        "text": "For something that tastes good."
      },
      {
        "type": "song",
        "title": "Красиво",
        "artist": "Valery Meladze",
        "url": "https://open.spotify.com/track/2MyudvgW2G1c8zlpzPvpZl"
      }
    ]
  },
  10: {
    "title": "An Abstract Approach",
    "blocks": [
      {
        "type": "note",
        "text": "Your wrapping skills remain really, really good. Meanwhile, mine have taken a more abstract direction. As for the box, please treat its advertising as fiction."
      },
      {
        "type": "georgian",
        "word": "საჩუქარი",
        "pronunciation": "sachukari",
        "meaning": "A gift · Ein Geschenk",
        "text": "A useful word for December."
      },
      {
        "type": "song",
        "title": "World in My Eyes",
        "artist": "LOUDspeakers",
        "url": "https://open.spotify.com/track/76o25bqUXa2FxgYjyxwWDG"
      }
    ]
  },
  11: {
    "title": "Fri-nally, Dinner",
    "blocks": [
      {
        "type": "note",
        "text": "Happy Friday! A little something to help you unwind, and dinner at mine tonight. The cooking should be better than the wrapping."
      },
      {
        "type": "georgian",
        "word": "მყუდრო",
        "pronunciation": "mqudro",
        "meaning": "Cosy · Gemütlich",
        "text": "For a cosy place or a comfortable atmosphere."
      },
      {
        "type": "song",
        "title": "Meama Collect (Sea of Emotions)",
        "artist": "Nini Nutsubidze, Janngo, Giorgi Gigashvili",
        "url": "https://open.spotify.com/track/1K8bPXZYeoax6YknuXztv1"
      }
    ]
  },
  12: {
    "title": "Flour Power",
    "blocks": [
      {
        "type": "note",
        "text": "Have fun with your friends today! Today’s gifts are fully physical and hopefully useful whenever you next feel like baking something."
      }
    ]
  },
  13: {
    "title": "Khinkali Sunday",
    "blocks": [
      {
        "type": "note",
        "text": "Today, the khinkali promises finally become edible."
      },
      {
        "type": "georgian",
        "word": "ცომი",
        "pronunciation": "tsomi",
        "meaning": "Dough · Teig"
      },
      {
        "type": "song",
        "title": "Let Me Take You to the Sun",
        "artist": "Delegation",
        "url": "https://open.spotify.com/track/7n5r9bQEgdXpsGKvqq98sV"
      }
    ]
  },
  14: {
    "title": "Something New",
    "skipQuestion": true,
    "blocks": [
      {
        "type": "note",
        "text": "Hope you like the tea! Time to try something new—because why not?"
      }
    ]
  },
  15: {
    "title": "Ramen Ready",
    "blocks": [
      {
        "type": "note",
        "text": "Enjoy your ramen tonight! I thought I’d stick to the theme. Twice."
      },
      {
        "type": "georgian",
        "word": "კიდევ",
        "pronunciation": "kidev",
        "meaning": "More / again · Mehr / nochmal",
        "text": "For when you’d happily have another helping."
      },
      {
        "type": "song",
        "title": "Mirage",
        "artist": "Creepy Nuts",
        "url": "https://open.spotify.com/track/3GVNp2UgIp2TN3ra67cxdg"
      }
    ]
  },
  16: {
    "title": "A Little Company",
    "blocks": [
      {
        "type": "note",
        "text": "I’m not in Germany anymore, but at least I left you a cute potato."
      },
      {
        "type": "georgian",
        "word": "კარგი",
        "pronunciation": "kargi",
        "meaning": "Good / okay · Gut / okay"
      },
      {
        "type": "song",
        "title": "I'm On My Way",
        "artist": "Soft Eject",
        "url": "https://open.spotify.com/track/6Fm4rtJdRmgCXz7SgRREfC"
      }
    ]
  },
  17: {
    "title": "Room for One More",
    "blocks": [
      {
        "type": "note",
        "text": "I figured your room could always use one more of these."
      },
      {
        "type": "georgian",
        "word": "დილა",
        "pronunciation": "dila",
        "meaning": "Morning · Morgen"
      },
      {
        "type": "song",
        "label": "A playlist for today",
        "title": "Breakfast soundtrack",
        "text": "The one I usually put on while we make and eat breakfast.",
        "url": "https://open.spotify.com/playlist/7DoAZG4tMzxg5X1Sd6RnYL"
      }
    ]
  },
  18: {
    "title": "An Unusual Menu",
    "blocks": [
      {
        "type": "note",
        "text": "Is it pizza? A taco? Cheese? Maybe all at once? Who knows."
      },
      {
        "type": "georgian",
        "word": "თამაში",
        "pronunciation": "tamashi",
        "meaning": "Game / play · Spiel / Spielen"
      },
      {
        "type": "song",
        "title": "Paradise (Sarajishvili)",
        "artist": "Nini Nutsubidze, Giorgi Gigashvili, Janngo",
        "url": "https://open.spotify.com/track/313CFtjNZdT2M59UKOCBCo"
      }
    ]
  },
  19: {
    "title": "A Very Subtle Reminder",
    "blocks": [
      {
        "type": "note",
        "text": "Hydration is key."
      },
      {
        "type": "georgian",
        "word": "დალიე",
        "pronunciation": "dalie",
        "meaning": "Drink! · Trink!"
      },
      {
        "type": "song",
        "title": "Menatreba",
        "artist": "Irakli Charkviani",
        "text": "The first song I sang to you on guitar. Time to give the original a fair audition.",
        "url": "https://open.spotify.com/track/1LazNHRhzZUL7NoSEMcckj"
      }
    ]
  },
  20: {
    "title": "A Little Christmas",
    "blocks": [
      {
        "type": "note",
        "text": "A little Christmas spirit from me to you."
      },
      {
        "type": "georgian",
        "word": "მთა",
        "pronunciation": "mta",
        "meaning": "Mountain · Berg"
      },
      {
        "type": "song",
        "title": "Mountain at My Gates",
        "artist": "Foals",
        "url": "https://open.spotify.com/track/3f7OyfSoDbQC0LRDQiytPp"
      }
    ]
  },
  21: {
    "title": "One More for the Collection",
    "blocks": [
      {
        "type": "note",
        "text": "+1"
      },
      {
        "type": "georgian",
        "word": "ბიჭი",
        "pronunciation": "bichi",
        "meaning": "Boy / guy · Junge / Typ",
        "text": "**Bichi** means “a boy / a guy.” **Bicho** (ბიჭო) is the form you use when speaking directly to him.\n\n**Momenatre, bicho!** (მომენატრე, ბიჭო!) — “I’ve missed you!”\n\nJust like **Momenatre, gogo**, but addressed to a guy."
      },
      {
        "type": "song",
        "title": "Yours & Mine",
        "artist": "Zimmer90",
        "url": "https://open.spotify.com/track/2nRra8cH1734aiodtOWWzF"
      }
    ]
  },
  22: {
    "title": "An Unlikely Pair",
    "blocks": [
      {
        "type": "note",
        "text": "One for tomorrow. One for the approximately infinite khinkali we’ll make in the future."
      },
      {
        "type": "georgian",
        "word": "გემო",
        "pronunciation": "gemo",
        "meaning": "Taste / flavour · Geschmack"
      },
      {
        "type": "song",
        "title": "გვიანი სერენადა · Gviani Serenada",
        "artist": "Jgufi Kvela, Zura Javakhia",
        "url": "https://open.spotify.com/track/2W4Aoh68IgotB1HKiXL4F5"
      }
    ]
  },
  23: {
    "title": "Pengi Peng!",
    "blocks": [
      {
        "type": "note",
        "text": "Pengi peng! Any spelling mistakes in the letter are regional dialect."
      },
      {
        "type": "georgian",
        "word": "თოვლი",
        "pronunciation": "tovli",
        "meaning": "Snow · Schnee"
      },
      {
        "type": "song",
        "title": "Снег идет · Sneg Idyot",
        "artist": "Глюк'oZa · Glukoza",
        "text": "One of my childhood favourites. If Glukoza is new to you, have a look at her music videos on YouTube too.",
        "url": "https://open.spotify.com/track/0BNaeTJj7AsI3zenCGSVqI"
      }
    ]
  },
  24: {
    "title": "Merry Christmas!",
    "blocks": [
      {
        "type": "sticker",
        "src": "photos/christmas-kiss.gif",
        "alt": "A little animated sticker of a couple sharing a kiss."
      },
      {
        "type": "note",
        "text": "A little Christmas kiss for now. Our main gift exchange is on January 7th, as agreed."
      },
      {
        "type": "georgian",
        "word": "შობა",
        "pronunciation": "shoba",
        "meaning": "Christmas · Weihnachten"
      },
      {
        "type": "song",
        "title": "ტექნომაგია · Kung Fu Junkie \"Sci Fi\" Remix",
        "artist": "Underskyz, Vinda Folio, Kung Fu Junkie",
        "url": "https://open.spotify.com/track/2ROp8i8tpxtJ6BlYbcxGhA"
      }
    ]
  }
};

