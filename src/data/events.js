// Workshops and party packages for the Events page.
// TODO: replace the placeholder descriptions, dates, times and prices (the Figma design repeats
// "Sat, May 18 · 3:00 - 6:00 pm · 7.5$" and the Lotus cookie text on every card).

export const eventFilters = [
  { id: 'all', label: 'All' },
  { id: 'workshops', label: 'Workshops' },
  { id: 'kids', label: 'Kids' },
];

export const upcomingEvents = [
  {
    id: 'stuffed-cookie-workshop',
    title: 'Stuffed Cookie Workshop',
    category: 'workshops',
    description: 'Learn how to fill, fold and bake our signature gooey stuffed cookies, then take your batch home.',
    date: 'Sat, May 18',
    time: '3:00 - 6:00 pm',
    price: 7.5,
    image: '/images/events/stuffed-cookie-workshop.png',
  },
  {
    id: 'cookie-box-workshop',
    title: 'Build Your Own Cookie Box',
    category: 'workshops',
    description: 'Bake, decorate and pack a box of your favourite flavours, perfect for gifting (or keeping!).',
    date: 'Sat, May 18',
    time: '3:00 - 6:00 pm',
    price: 7.5,
    image: '/images/events/cookie-box-workshop.png',
  },
  {
    id: 'kids-bakers-club',
    title: 'Kids Mini Bakers Club',
    category: 'kids',
    description: 'A colourful hands-on session for little bakers: rolling, cutting, frosting and lots of sprinkles.',
    date: 'Sat, May 18',
    time: '3:00 - 6:00 pm',
    price: 7.5,
    image: '/images/events/kids-bakers-club.png',
  },
];

// "Host a Cookie Party" packages. The design shows "Birthday cake / 8-15 guests, Custom sprinkle &
// frosting session" on all three, so the second and third are placeholders.
export const partyPackages = [
  {
    id: 'birthday',
    title: 'Birthday Party',
    details: '8-15 guests, custom sprinkle & frosting session',
    icon: '/images/events/party-hat.png',
  },
  {
    id: 'baking-class',
    title: 'Private Baking Class',
    details: 'Up to 10 guests, bake our signature cookies together',
    icon: '/images/events/chef-hat.png',
  },
  {
    id: 'get-together',
    title: 'Friends Get-Together',
    details: '6-12 guests, cookie decorating & a box to take home',
    icon: '/images/events/friends.png',
  },
];

