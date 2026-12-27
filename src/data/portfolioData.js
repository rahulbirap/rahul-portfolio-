export const profile = {
  name: 'Rahul Birap',
  role: 'Gen AI and full stack developer',
  // Your photo: save it as public/assets/photo.jpg, then set this to './assets/photo.jpg'.
  // Portrait shape (4:5) fits best. '' shows your initials.
  photo: './assets/photo.jpeg',
  photoTags: ['Gen AI and RAG', 'Python and FastAPI', 'Laravel and React'],
  fullName: 'Rahul Laxminarayan Birap',
  location: 'Pune, Maharashtra, India',
  email: 'rahulbirap@gmail.com',
  phone: '+91-9503942928',
  resumeUrl: './assets/rahul-birap-resume.pdf',
  linkedin: 'https://www.linkedin.com/in/rahul-birap-80441815a/',
  github: 'https://github.com/rahulbirap',

  // Typed out in the hero, one after another: "I build ..."
  builds: [
    'AI document extraction',
    'RAG assistants',
    'LLM features for SaaS products',
    'FastAPI and Laravel APIs',
    'custom WordPress plugins'
  ],
  // The moving strip under the hero
  strip: [
    'Generative AI',
    'RAG',
    'Python',
    'FastAPI',
    'OpenAI',
    'Google Gemini',
    'Anthropic Claude',
    'Ollama',
    'LangChain',
    'ChromaDB',
    'Embeddings',
    'Prompt engineering',
    'AI agents',
    'MCP',
    'Laravel',
    'PHP',
    'WordPress plugins',
    'MySQL',
    'REST APIs',
    'React.js'
  ],
  intro:
    'I have 5 years of development experience across Laravel, React, MySQL and WordPress, ' +
    'including around 1 year in Gen AI development. I have worked on AI document extraction, ' +
    'AI agents and reporting for two financial SaaS products, and built a RAG assistant with ' +
    'Python and FastAPI.',
  // Used by the Ask Rahul chat
  genAiExperience:
    'I have around 1 year of Gen AI development experience, within 5 years of development ' +
    'overall. It covers AI document classification and extraction, AI agents, MCP and RAG, ' +
    'using Python, FastAPI, Laravel and the OpenAI, Claude and Gemini APIs.',
  status: [
    'Immediate joiner',
    'Based in Pune, open to relocation',
    'Claude Certified Architect'
  ],

  contactHeadline: 'Hiring for a full stack or Gen AI role?',
  contactText:
    'I can join immediately, and I am open to relocating. Email is the quickest way to ' +
    'reach me.'
};

export const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#work' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' }
];

// Text inside [[ ]] gets the highlighter.
export const about = {
  title: 'About me',
  text:
    'Calling a model is the easy part. The rest is engineering: [[getting the right context ' +
    'in]], checking what comes out, [[keeping data consistent]] and controlling who can ' +
    'see what. I have around 1 year of Gen AI development experience, including work on AI document ' +
    'extraction and AI-written financial reports at Occams Advisory. Before that, I built custom ' +
    'WordPress plugins for clients at Techspawn.',
  focus: [
    {
      title: 'Gen AI integration',
      text:
        'Document extraction, RAG, AI agents and LLM features with OpenAI, Claude, Gemini and ' +
        'local models.'
    },
    {
      title: 'Backend engineering',
      text: 'REST APIs, transactions, scheduling and access control with Laravel, Python and MySQL.'
    },
    {
      title: 'WordPress development',
      text: 'Custom plugins, plugin customization and API integrations for client websites.'
    },
    {
      title: 'React frontend',
      text: 'React and JavaScript interfaces that finish the feature end to end.'
    }
  ]
};

// First questions offered in the Ask Rahul chat
export const starterQuestions = [
  'Who are you?',
  'How much Gen AI experience do you have?',
  'Tell me about your RAG project',
  'Which LLMs have you used?',
  'What AI work did you do at Occams?',
  'What is your Laravel experience?',
  'Do you know WordPress?',
  'When can you start?',
  'How can I contact you?'
];
