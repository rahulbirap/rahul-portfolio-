export const profile = {
  name: 'Rahul Birap',
  role: 'Backend and Gen AI developer',
  photo: './assets/photo.jpeg',
  photoTags: ['RAG and LLMs', 'Laravel and Python', 'WordPress'],
  fullName: 'Rahul Laxminarayan Birap',
  location: 'Pune, Maharashtra, India',
  email: 'rahulbirap@gmail.com',
  phone: '+91-9503942928',
  resumeUrl: './assets/rahul-birap-resume.pdf',
  linkedin: 'https://www.linkedin.com/in/rahul-birap-80441815a/',
  github: 'https://github.com/rahulbirap',

  // Typed out in the hero, one after another: "I build ..."
  builds: [
    'RAG assistants',
    'AI document extraction',
    'Laravel and Python APIs',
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
    'ChromaDB',
    'Embeddings',
    'Prompt engineering',
    'Laravel',
    'PHP',
    'WordPress plugins',
    'MySQL',
    'Queues',
    'REST APIs',
    'React.js'
  ],
  intro:
    'I have spent 5 years building SaaS and client applications with PHP, Laravel, ' +
    'WordPress, REST APIs and MySQL. My focus now is Gen AI: RAG, document extraction and ' +
    'LLM integration, with Python and FastAPI. I also build the React frontend when a ' +
    'feature needs it.',
  status: [
    'Immediate joiner',
    'Based in Pune, open to relocation',
    'Claude Certified Architect'
  ],

  contactHeadline: 'Hiring for a Gen AI or AI integration role?',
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
    'Calling a model is the easy part. The rest is backend work: [[getting the right context ' +
    'in]], running slow jobs in queues, [[keeping data consistent]] and controlling who can ' +
    'see what. I have done that work on financial software at Occams Advisory, including its ' +
    'AI document processing. Before that, I built custom WordPress plugins for clients at ' +
    'Techspawn.',
  focus: [
    {
      title: 'Gen AI integration',
      text: 'RAG, vector search and LLM features with OpenAI, Gemini, Claude and local models.'
    },
    {
      title: 'Backend engineering',
      text: 'REST APIs, queues, transactions and access control with Laravel, Python and MySQL.'
    },
    {
      title: 'WordPress development',
      text: 'Custom plugins, plugin customization and API integrations for client websites.'
    },
    {
      title: 'Frontend when needed',
      text: 'React and JavaScript interfaces that finish the feature end to end.'
    }
  ]
};

// First questions offered in the Ask Rahul chat
export const starterQuestions = [
  'Who are you?',
  'Tell me about your RAG project',
  'Which LLMs have you used?',
  'What AI work did you do at Occams?',
  'What is your Laravel experience?',
  'Do you know WordPress?',
  'When can you start?',
  'How can I contact you?'
];
