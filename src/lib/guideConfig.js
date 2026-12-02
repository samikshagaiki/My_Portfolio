// Centralized Guide Configuration
// Modify GUIDE_DISPLAY_DURATION here to change how long the guide stays visible across all sections

export const GUIDE_DISPLAY_DURATION = 5000; // 5000 milliseconds = 5 seconds

export const GUIDE_POSES = {
  waveJoyful: '/guide/guide-wave-joyful.png',
  pointRight: '/guide/guide-point-right.png',
  coffee: '/guide/guide-coffee.png',
  laptop: '/guide/guide-laptop.png',
  thoughtful: '/guide/guide-thoughtful.png',
  catCompanion: '/guide/cat-companion.png',
  catSleeping: '/guide/guide-cat-sleeping.png',
  reading: '/guide/guide-reading.png',
};

export const SECTION_GUIDE_CONFIG = {
  hero: {
    id: 'hero',
    name: 'Hero',
    image: GUIDE_POSES.waveJoyful,
    dialogue: "Hey! I'm your interactive guide. Welcome to my creative universe! Let's explore together.",
    size: 'w-44 sm:w-52 md:w-60 lg:w-64',
    position: 'bottom-4 right-4 sm:bottom-6 sm:right-8 md:bottom-8 md:right-12',
    bubblePosition: 'top-left',
    accentColor: '#AFC4D8', // Dusty blue
  },
  about: {
    id: 'about',
    name: 'About',
    image: GUIDE_POSES.coffee,
    dialogue: "Here's the story behind the code: where design intuition meets software engineering.",
    size: 'w-36 sm:w-44 md:w-48',
    position: 'bottom-4 left-4 sm:bottom-6 sm:left-6 md:bottom-8 md:left-8',
    bubblePosition: 'top-right',
    accentColor: '#D7C9DF', // Soft lavender
  },
  skills: {
    id: 'skills',
    name: 'Skills',
    image: GUIDE_POSES.pointRight,
    dialogue: "These are the languages, frameworks, and tools I use to turn ideas into living products.",
    size: 'w-32 sm:w-36 md:w-40', // Intentionally smaller so skills remain the visual focus!
    position: 'bottom-4 right-4 sm:bottom-6 sm:right-6',
    bubblePosition: 'top-left',
    accentColor: '#C5D3C0', // Muted sage
  },
  projects: {
    id: 'projects',
    name: 'Projects',
    image: GUIDE_POSES.laptop,
    dialogue: "Here are some of my favorite builds! Click any project to dive deep into its full case study.",
    size: 'w-40 sm:w-48 md:w-52',
    position: 'bottom-4 left-4 sm:bottom-6 sm:left-8',
    bubblePosition: 'top-right',
    accentColor: '#E9BFAE', // Soft peach
  },
  playground: {
    id: 'playground',
    name: 'Playground',
    image: GUIDE_POSES.catCompanion,
    dialogue: "Welcome to my Design Playground! Try interacting with the color mixer and typography sandbox.",
    size: 'w-28 sm:w-32 md:w-36',
    position: 'bottom-4 right-4 sm:bottom-6 sm:right-8',
    bubblePosition: 'top-left',
    accentColor: '#E8D99A', // Soft butter
  },
  experience: {
    id: 'experience',
    name: 'Experience',
    image: GUIDE_POSES.thoughtful,
    dialogue: "Here is where I've applied these skills in real teams to build impactful software.",
    size: 'w-32 sm:w-40 md:w-44',
    position: 'bottom-4 left-4 sm:bottom-6 sm:left-6',
    bubblePosition: 'top-right',
    accentColor: '#AFC4D8', // Dusty blue
  },
  achievements: {
    id: 'achievements',
    name: 'Achievements',
    image: GUIDE_POSES.reading,
    dialogue: "Recognitions, hackathons, and certifications that pushed my engineering boundaries.",
    size: 'w-32 sm:w-36 md:w-40',
    position: 'bottom-4 right-4 sm:bottom-6 sm:right-6',
    bubblePosition: 'top-left',
    accentColor: '#D7C9DF', // Lavender
  },
  contact: {
    id: 'contact',
    name: 'Contact',
    image: GUIDE_POSES.waveJoyful,
    dialogue: "Made it all the way here? I'd love to hear from you. Let's make something amazing!",
    size: 'w-44 sm:w-52 md:w-60',
    position: 'bottom-4 right-4 sm:bottom-6 sm:right-8 md:bottom-8 md:right-10',
    bubblePosition: 'top-left',
    accentColor: '#E9BFAE', // Soft peach
  },
};
