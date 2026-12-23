// Everything you'll want to edit often lives in src/data/ and src/content/.

export const site = {
  name: 'Siddhant Tiwary',
  // Where the contact page sends messages.
  email: 'siddhanttiwary25@gmail.com',
  description: 'Siddhant Tiwary studies finance and economics at UT Austin and builds in payments and AI. Ideas, work, projects, reading and music.',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/siddhant-tiwary' },
    { label: 'Twitter', href: 'https://x.com/kemosabesid' },
    { label: 'Contact', href: '/contact' },
    { label: 'GitHub', href: 'https://github.com/siddhanttiwary25-eng' },
  ],
  maskNote: 'The monkeys are cut out of hand-coloured plates in old natural-history books, 1774 to 1913.',
};

// "Where I am right now" on the About page. Update it when you move; set it to null to hide the section.
export const whereabouts: { place: string; until: string } | null = { place: 'San Francisco', until: 'January 8th' };

// The "Lately" sentence on the home page. Each { text, href } part becomes an underlined link.
export const lately: (string | { text: string; href: string })[] = [
  'I’m in San Francisco, trying to have ',
  { text: 'lunch with every life I didn’t pick', href: '/ideas/lunch-with-every-life-i-didnt-pick' },
  '. I’ve just finished reading ',
  { text: 'East of Eden', href: '/articles#east-of-eden' },
  ', I keep wondering ',
  { text: 'why my first DJ set was a flop', href: '/ideas/why-my-first-dj-set-flopped' },
  ', and I’m trying to understand information structures and ',
  { text: 'how I lost 22 million imaginary points to a robot', href: '/ideas/how-i-lost-22-million-points-to-a-robot' },
  '.',
];

// The six heads on the home page, left to right.
export const sections = [
  { label: 'About me', href: '/about', head: '/heads/common-marmoset.webp' },
  { label: 'Ideas', href: '/ideas', head: '/heads/golden-lion-tamarin.webp' },
  { label: 'Work', href: '/work', head: '/heads/orangutan.webp' },
  { label: 'Creative projects', href: '/creative', head: '/heads/red-bellied-guenon.webp' },
  { label: 'Articles', href: '/articles', head: '/heads/lion-tailed-macaque.webp' },
  { label: 'Songs & albums', href: '/music', head: '/heads/red-tailed-monkey.webp' },
];

// Heads are whole monkeys from old natural-history plates (see src/data/credits.ts).
export const h = (name: string) => `/heads/${name}.webp`;
