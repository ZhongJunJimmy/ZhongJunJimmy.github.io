interface TimelineEntry {
  organization: string;
  role: string;
  program?: string;
  dates: string;
  location?: string;
}

const links = {
  github: { label: 'GitHub', href: 'https://github.com/ZhongJunJimmy' },
  linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/zhong-jun-wu-5524b3178' },
  gravatar: { label: 'Gravatar', href: 'https://jimmywu.link' },
  contact: { label: 'Contact', href: 'https://jimmywu.link/contact' },
};

export const profile = {
  language: 'en',
  name: 'Jimmy Wu',
  title: 'Software Engineer',
  location: 'Taipei, Taiwan',
  description: 'Jimmy Wu is a software engineer in Taipei, working at D-Link and studying Automation Technology at Taipei Tech.',
  slogan: ['Curious about how things work.', 'Passionate about making them better.'],
  introduction: "Currently working at D-Link and pursuing a master's degree in Automation Technology at Taipei Tech.",
  about: [
    "I'm Jimmy, a software engineer based in Taipei, Taiwan.",
    "My work primarily revolves around backend systems, networking, and software development. I'm also exploring embedded systems and artificial intelligence through my graduate studies and personal experiments.",
    "I've always enjoyed understanding how things work, taking things apart, and building something of my own.",
    'Outside of engineering, I enjoy photography, brewing coffee, playing guitar, and staying active.',
  ],
  experience: [
    { organization: 'D-Link Corporation', role: 'Senior Engineer', dates: 'Mar 2020 – Present', location: 'Taipei, Taiwan' },
    { organization: 'Cambridge Ltd.', role: 'Lead Developer', dates: 'Jun 2019 – Mar 2020', location: 'New Taipei City, Taiwan' },
    { organization: 'Cambridge Ltd.', role: 'Computer Vision Developer', dates: 'Jan 2018 – Jun 2019', location: 'New Taipei City, Taiwan' },
    { organization: 'Taiwan Travel Map', role: 'Web Developer Intern', dates: 'Jan 2017 – Jun 2017', location: 'Taipei, Taiwan' },
  ] satisfies TimelineEntry[],
  education: [
    { organization: 'National Taipei University of Technology', program: 'Graduate Institute of Automation Technology', role: "Master's Student", dates: 'Sep 2025 – Present' },
    { organization: 'Chinese Culture University', program: 'Computer Science and Information Engineering', role: "Bachelor's Degree", dates: 'Sep 2013 – Jun 2017' },
  ] satisfies TimelineEntry[],
  currently: [
    'Working on network management systems at D-Link.',
    "Pursuing a master's degree at Taipei Tech.",
    'Exploring edge AI and embedded systems.',
    'Learning Japanese.',
    'Experimenting with pour-over coffee recipes.',
  ],
  heroLinks: [links.github, links.linkedin, links.contact],
  footerLinks: [links.github, links.linkedin, links.gravatar, links.contact],
  sections: {
    about: 'About Me',
    experience: 'Experience',
    education: 'Education',
    currently: 'Currently',
    contact: 'Contact',
  },
  labels: {
    skip: 'Skip to content',
    navigation: 'Main navigation',
    darkMode: 'Dark mode',
  },
};
