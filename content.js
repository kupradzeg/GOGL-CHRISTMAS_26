/* EDIT THIS FILE to add or change surprises. All fields are optional except a block's type.
   Add a new numbered entry, or add more blocks to an existing day.
   Keep commas between entries and blocks. Save, then upload/commit the changed file. */
const CALENDAR = {
  year: 2026,
  timeZone: 'Europe/Berlin',
  name: '24 Little Gifts from Gogl',
  transliteration: 'შენთვის · Shentvis',
  meaning: 'For you',
  firstDate: '2026-10-06',
  greeting: 'A little December surprise for you. Solve a tiny riddle, open a gift and discover what Gogl has prepared today.',
  signature: 'A little bit of Georgia, a little bit of Gogl. ♡',
  // Set to a number 0–24 to test locally. Set back to null before publishing.
  previewDay: null,
  specialDays: [6, 10, 16, 24]
};

// All questions below are editable. Answers must be integers.
// These are starter riddles; replace them with your own memories whenever you like.
const QUESTIONS = {
  1: { text: 'On which day of October did we go on our first date?', answer: 6, hint: 'Think back to the beginning of October.' },
  2: { text: 'On which day of November did we officially become a couple?', answer: 10, hint: 'A nice round number.' },
  3: { text: 'How many sides does a triangle have?', answer: 3, hint: 'Three corners.' },
  4: { text: 'How many letters are in your nickname for me?', answer: 4, hint: 'Gogl!' },
  5: { text: 'How many fingers are on one hand, including the thumb?', answer: 5, hint: 'Give me a high five.' },
  6: { text: 'How many full months passed between October 6 and December 6?', answer: 2, hint: 'October to December.' },
  7: { text: 'How many days are in a week?', answer: 7, hint: 'Monday through Sunday.' },
  8: { text: 'What number looks like infinity when turned sideways?', answer: 8, hint: 'Two loops.' },
  9: { text: 'How many lives is a cat said to have?', answer: 9, hint: 'A very lucky cat.' },
  10: { text: 'How many full months passed between November 10 and December 10?', answer: 1, hint: 'November 10 to December 10.' },
  11: { text: 'What is 5 + 6?', answer: 11, hint: 'Add them together.' },
  12: { text: 'How many months are in one year?', answer: 12, hint: 'January to December.' },
  13: { text: 'Which number is traditionally considered unlucky when it falls on a Friday?', answer: 13, hint: 'Between 12 and 14.' },
  14: { text: 'How many days make two weeks?', answer: 14, hint: '7 times 2.' },
  15: { text: 'What is 3 times 5?', answer: 15, hint: 'Three groups of five.' },
  16: { text: 'On which day of December does Gogl leave for Georgia?', answer: 16, hint: 'Six days after our one-month anniversary.' },
  17: { text: 'How many letters are in the modern Georgian alphabet?', answer: 33, hint: 'Three more than thirty.' },
  18: { text: 'How many minutes are in half an hour?', answer: 30, hint: 'Half of sixty.' },
  19: { text: 'What is the next prime number after 17?', answer: 19, hint: 'Skip the even number.' },
  20: { text: 'How many fingers and toes does a person typically have in total?', answer: 20, hint: 'Ten plus ten.' },
  21: { text: 'How many days make three weeks?', answer: 21, hint: '3 times 7.' },
  22: { text: 'What is 11 + 11?', answer: 22, hint: 'Double eleven.' },
  23: { text: 'How many gifts come before the final gift in this calendar?', answer: 23, hint: '24 minus one.' },
  24: { text: 'How many full calendar days have passed from October 6 to December 24?', answer: 79, hint: 'The date counter at the top tells you on Christmas Eve.' }
};

const DAYS = {
  1: {
    title: 'A slightly late beginning',
    blocks: [
      { type: 'note', text: 'You made me an Advent calendar, so I wanted to make a little something for you too. My timing might not be perfect, but I hope this makes December a bit more fun.' },
      { type: 'georgian', word: 'გამარჯობა', pronunciation: 'gamarjoba', meaning: 'Hello', text: 'A little Georgian word to start our December.' }
    ]
  },
  2: {
    title: 'Good things come in twos',
    blocks: [
      { type: 'fact', text: 'Two is the only even prime number.' },
      { type: 'song', title: 'Better Together', artist: 'Jack Johnson', url: 'https://open.spotify.com/search/Better%20Together%20Jack%20Johnson', text: 'A little something to listen to today.' },
      { type: 'note', text: 'Two months since our first date, almost. I’m really glad we met.' }
    ]
  },
  // Add day 3 and later here. Example: copy the commented template below.
  /*
  3: {
    title: 'A little memory',
    blocks: [
      { type: 'memory', text: 'Write something you remember from a date.' },
      { type: 'photo', src: 'photos/our-date.jpg', alt: 'A photo from our date', caption: 'A little moment worth keeping.' },
      { type: 'quote', text: 'Write your own quote or a short quote you like.', author: 'Optional author' },
      { type: 'song', title: 'Song title', artist: 'Artist', url: 'https://open.spotify.com/', text: 'Why I chose it.' },
      { type: 'fact', text: 'An interesting fact related to three.' },
      { type: 'georgian', word: 'მადლობა', pronunciation: 'madloba', meaning: 'Thank you', text: 'Try saying it today!' },
      { type: 'question', text: 'Where should we go on our next date?' },
      { type: 'voucher', text: 'One homemade Georgian dinner.' },
      { type: 'note', text: 'Anything you want to say.' },
      { type: 'link', title: 'A little video for you', url: 'https://www.youtube.com/', text: 'Something to watch.' }
    ]
  },
  */
};
