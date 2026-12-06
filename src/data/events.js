// Upcoming workshops and events (Events page). Copy and prices come from the Figma design.
// TODO: the design uses the same placeholder description, date, time and "7.5$" price on every
// card — replace them with the real details.
// `type` drives the All / Workshops / Events filter.

const placeholderDescription =
  'A soft, gooey cookie topped with crunchy Lotus Biscoff biscuits and rich caramelized cookie butter.';

export const events = [
  {
    id: 'stuffed-cookie-workshop',
    title: 'Stuffed Cookie Workshop',
    type: 'workshops',
    description: placeholderDescription,
    date: 'Sat, May 18',
    time: '3:00 - 6:00 pm',
    price: 7.5,
    image: '/images/events/workshop-stuffed.webp',
  },
  {
    id: 'build-your-own-cookie-box',
    title: 'Build Your Own Cookie Box',
    type: 'workshops',
    description: placeholderDescription,
    date: 'Sat, May 18',
    time: '3:00 - 6:00 pm',
    price: 7.5,
    image: '/images/events/workshop-box.webp',
  },
  {
    id: 'kids-mini-bakers-club',
    title: 'Kids Mini Bakers Club',
    type: 'events',
    description: placeholderDescription,
    date: 'Sat, May 18',
    time: '3:00 - 6:00 pm',
    price: 7.5,
    image: '/images/events/workshop-kids.webp',
  },
];

// "Host a Cookie Party" packages.
// TODO: these descriptions are suggestions (the design repeated "Birthday cake" three times) —
// check the guest numbers and what's included with the shop before launch.
export const partyPackages = [
  {
    id: 'package-party',
    title: 'Birthday Bash',
    details: '8–15 guests · Decorate your own cookies at a sprinkle & frosting bar',
    icon: '/images/events/icon-party-hat.webp',
  },
  {
    id: 'package-chef',
    title: 'Little Chefs Class',
    details: '6–12 kids · Mix, scoop and bake with our team, chef hats to keep',
    icon: '/images/events/icon-chef-hat.webp',
  },
  {
    id: 'package-friends',
    title: 'Friends Get-Together',
    details: '4–10 guests · Cookie tasting, stuffing station and a box each to take home',
    icon: '/images/events/icon-friends.webp',
  },
];

// Sweet Moments reviews (Events page), about workshops and parties.
// TODO: sample text written for the mock-up, not real customers — replace with real reviews
// (and real names) before the site goes live.
export const eventReviews = [
  {
    id: 'nour',
    rating: 5,
    quote: 'My daughter’s birthday party was a hit. The kids decorated their own cookies and still talk about it!',
    name: 'Nour A.',
    detail: 'Booked: Birthday Bash',
  },
  {
    id: 'karim',
    rating: 5,
    quote: 'Small group, lots of tips, and we went home with a box of stuffed cookies we baked ourselves.',
    name: 'Karim D.',
    detail: 'Joined: Stuffed Cookie Workshop',
  },
  {
    id: 'yara',
    rating: 5,
    quote: 'Everything was set up when we arrived and the team was so lovely. Perfect girls’ afternoon.',
    name: 'Yara M.',
    detail: 'Booked: Friends Get-Together',
  },
];
