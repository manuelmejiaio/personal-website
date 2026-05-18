export type RelatedPost = {
  href: string
  label: string
}

export type WorkRole = {
  id: string
  title: string
  company: string
  companyUrl?: string
  location?: string
  start: string
  end: string | 'Present'
  narrative: string[]
  relatedPosts?: RelatedPost[]
  featured?: boolean
}

export type SpeakingEntry = {
  title: string
  event: string
  year: string
  href?: string
}

export const workIntro: string[] = [
  'I have spent the last decade building web applications across healthcare, government, startups, and property management—usually on both sides of the stack. I care about code quality, the right tools for the job, and teams that can ship without burning out.',
  'Today I lead frontend modernization at BuildingLink, where we are replacing a legacy monolith with Vue.js, .NET Core, and a micro-frontend platform used by millions of residents and staff in dozens of countries. Before that, I worked on national health insurance systems in the Dominican Republic, an AI epidemiology project in California, and government intranet platforms. I studied Computer Engineering at PUCMM in Santo Domingo.',
]

export const featuredRoles: WorkRole[] = [
  {
    id: 'buildinglink',
    title: 'Tech Lead',
    company: 'BuildingLink',
    companyUrl: 'https://www.buildinglink.com/',
    location: 'New York, NY · Remote',
    start: 'Feb 2019',
    end: 'Present',
    featured: true,
    narrative: [
      'I joined BuildingLink as a frontend consultant when the company was ready to modernize its management portal but still running on a large legacy stack. My first job was to prove that Vue.js could work for real product modules—not just a demo—and to ship the first module on the new architecture. That proof of concept became the foundation for everything that followed.',
      'What started as a single-team experiment grew into a platform-wide transformation. I now lead teams modernizing BuildingLink for 2M+ users across 27 countries: Vue.js and .NET Core on the stack, single-spa for micro-frontends, TypeScript and Tailwind for consistency, and a testing strategy that spans unit and E2E coverage. We set code standards and patterns so new modules do not reinvent the wheel.',
      'A big part of the work is making delivery predictable. We streamlined CI/CD with TeamCity and GitHub Actions and cut pipeline completion time by more than 65%, which means faster, safer releases for a product that property managers rely on every day.',
    ],
    relatedPosts: [
      {
        href: '/blog/2024/07/the-micro-frontend-orchestrator-single',
        label: 'The Micro Frontend Orchestrator: single-spa',
      },
      {
        href: '/blog/2018/06/my-experience-adopting-vuejs-with-my',
        label: 'My experience adopting Vue.js with my coworkers',
      },
      {
        href: '/blog/2021/06/a-closer-look-at-pair-programming',
        label: 'A closer look at pair programming',
      },
    ],
  },
  {
    id: 'ars-senasa',
    title: 'Web Developer',
    company: 'ARS SeNaSa',
    companyUrl: 'https://www.linkedin.com/company/arssenasa',
    location: 'Santo Domingo, DR',
    start: 'Jun 2016',
    end: 'Oct 2018',
    featured: true,
    narrative: [
      'SeNaSa is the Dominican national health insurance system—millions of affiliates depend on its digital services. I built and maintained web applications that improved the experience for those users while also shipping internal tools for operations teams.',
      'I led RESTful API work for the company’s mobile app and CRM, migrated core legacy applications to ASP.NET MVC 5, and stood up the first CI/CD pipelines with Azure Pipelines. The reliability gains from that migration and automation work were measurable; the team recognized it with the 2016 Employee of the Year award in IT.',
    ],
  },
  {
    id: 'aime',
    title: 'Software Engineer (Part-Time Contract)',
    company: 'AIME',
    companyUrl: 'https://www.linkedin.com/company/aime---artificial-intelligence-in-medical-epidemiology',
    location: 'Moffett Field, CA · Remote',
    start: 'Jun 2016',
    end: 'Feb 2017',
    featured: true,
    narrative: [
      'AIME builds AI tools for public health. On a part-time contract I designed and developed a web application to analyze and predict Dengue outbreaks in developing countries, reaching about 86% predictive accuracy so healthcare organizations could prepare ahead of epidemics.',
      'I modeled data with Entity Framework Code First, optimized schemas for large training datasets, and integrated AWS S3 for secure storage of mobile app files—my first deep exposure to shipping ML-backed products end to end.',
    ],
  },
  {
    id: 'mapre',
    title: 'Software Developer',
    company: 'Ministerio Administrativo de la Presidencia (MAPRE)',
    companyUrl: 'https://www.linkedin.com/company/ministerio-administrativo-de-la-presidencia-mapre-',
    location: 'Santo Domingo, DR',
    start: 'Sep 2014',
    end: 'Jun 2016',
    featured: true,
    narrative: [
      'At MAPRE I built internal web applications for multiple government departments, replacing manual workflows with software people actually used. I also implemented the institution’s intranet on SharePoint and ASP.NET, centralizing processes and making collaboration across departments easier.',
      'It was early-career work, but it taught me how to translate vague requirements from non-technical stakeholders into maintainable systems—and how much impact good internal tools can have.',
    ],
  },
]

export const earlierRoles: WorkRole[] = [
  {
    id: 'bitstudio',
    title: 'Web Developer & Co-founder',
    company: 'Bitstudio SRL',
    location: 'Dominican Republic',
    start: 'Jun 2014',
    end: 'May 2016',
    featured: false,
    narrative: [
      'Co-founded a small studio and built Deliveriando, a web app connecting restaurants and customers through an intermediary delivery flow. Defined architecture and stack choices per client projects.',
    ],
  },
  {
    id: 'grupo-ramos',
    title: 'Business Intelligence Analyst (Intern)',
    company: 'Grupo Ramos',
    location: 'Santo Domingo, DR',
    start: 'Feb 2014',
    end: 'Sep 2014',
    featured: false,
    narrative: [
      'Automated reporting with SharePoint, MS Access, and Excel; normalized database tables to speed up queries; wrote VBA scripts to reduce manual spreadsheet work.',
    ],
  },
  {
    id: 'simetrica',
    title: 'Network Administrator',
    company: 'Simétrica Consulting',
    location: 'Santo Domingo, DR',
    start: 'Sep 2012',
    end: 'Jun 2013',
    featured: false,
    narrative: [
      'Maintained and improved the office LAN, tightened network security, documented topology and changes, and handled day-to-day support.',
    ],
  },
  {
    id: 'br-exportadora',
    title: 'Web Master',
    company: 'B&R exportadora',
    location: 'Santo Domingo, DR',
    start: 'Apr 2011',
    end: 'Sep 2012',
    featured: false,
    narrative: [
      'Built and iterated on the company website for international clients with HTML, CSS, and JavaScript; managed email communication with overseas partners.',
    ],
  },
]

export const speakingEntries: SpeakingEntry[] = [
  {
    title: 'Performance Mastery: Optimizing Web Apps with Data',
    event: 'JavaScript Global Summit',
    year: '2024',
    href: 'https://www.linkedin.com/feed/update/urn:li:activity:7242584505297813505/',
  },
  {
    title: 'A closer look at pair programming',
    event: 'TechFAIR LIVE',
    year: '2021',
    href: 'https://www.linkedin.com/feed/update/urn:li:activity:6793716217787117568/',
  },
  {
    title: 'From legacy to Vue.js',
    event: 'Vue.js Global Summit',
    year: '2021',
    href: 'https://www.linkedin.com/feed/update/urn:li:activity:6807780173669261312/',
  },
]

export const recognition = {
  title: '2016 Employee of the Year (IT Department)',
  organization: 'ARS SeNaSa',
  year: '2017',
}

export const linkedInUrl = 'https://www.linkedin.com/in/manuelmejiaio/'
