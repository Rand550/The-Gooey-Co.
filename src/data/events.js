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
// TODO: the design shows "Birthday cake" with the same details on all three — replace with the real packages.
export const partyPackages = [
  {
    id: 'package-party',
    title: 'Birthday cake',
    details: '8-15 guests , Custom sprinkle & frosting session',
    icon: '/images/events/icon-party-hat.webp',
  },
  {
    id: 'package-chef',
    title: 'Birthday cake',
    details: '8-15 guests , Custom sprinkle & frosting session',
    icon: '/images/events/icon-chef-hat.webp',
  },
  {
    id: 'package-friends',
    title: 'Birthday cake',
    details: '8-15 guests , Custom sprinkle & frosting session',
    icon: '/images/events/icon-friends.webp',
  },
];
