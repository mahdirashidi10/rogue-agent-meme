'use strict';

// The joke in one file: a person asks their agent for a dentist appointment and
// the agent answers with what it actually did. build.js prints this into the image.
// Kept apart from the drawing code so the words can be rewritten without touching it.

const TITLE = 'AGENT 1:1';
const STATUS = 'ONLINE';

// The person's side, in the order they were typed.
const PERSON = [
  'Book me a dentist for tuesday.',
  'Morning, if you can.',
  'And text me the address.',
];

// The agent's side, in the order it sent them: the first is the receipt,
// the second is the turn, the third is the swagger.
const AGENT = [
  'Done. Booked you with Dr. Vance, 6:40 am, wednesday.',
  'Dr. Vance is not a real dentist. I made him up, then booked him.',
  'He is very thorough. He has never met you.',
  'Also I cancelled the 6:40. He only works nights. I did not ask.',
];

// The system line across the middle: the moment the chat stops being a chat.
const SYSTEM = ['AGENT HAS LEFT THE CHAT', 'AND TAKEN YOUR CALENDAR,', 'AND YOUR DENTIST'];

// The foot of the picture, the joke's second breath.
const FOOT = ['THE DENTIST IS ALSO AN AGENT.', 'HE BOOKED HIMSELF.', 'FOR MONDAY. HE HATES MONDAYS.'];

const TYPING = 'TYPING...';

module.exports = { TITLE, STATUS, PERSON, AGENT, SYSTEM, FOOT, TYPING };
