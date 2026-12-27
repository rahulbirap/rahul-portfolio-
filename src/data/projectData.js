// Heading of the section
export const projectsIntro = {
  title: 'Selected projects',
  text: 'A few pieces of my work, chosen for Gen AI and backend roles.'
};

// PROJECTS, shown in this order.
//
// To add one: copy the block below, paste it into the list where you want it
// to appear, and change the text. Only id, title and summary are required.
// Delete any line you do not need.
//
//   {
//     id: 'my-project',                     // unique, small letters, no spaces
//     title: 'My Project',
//     kind: 'Personal project',             // or 'Built at Company'
//     summary: 'One or two sentences about what it does.',
//     tech: ['Python', 'FastAPI'],
//     built: ['What you did.', 'Another thing you did.'],
//     decisions: ['Why you chose something.'],
//     github: 'https://github.com/...',
//     live: 'https://...',
//     terms: 'extra words for the chat'     // words visitors may ask with
//   },
//
// Screenshot: save it as src/assets/projects/my-project.png (same name as the id).
// It appears by itself. With no screenshot, the card shows text only.
//
// "scene" is the small demo made for the first three projects. New projects do not need one.
// To show a screenshot instead of a demo, delete that project's scene line.
export const projects = [
  {
    id: 'pdf-rag',
    scene: 'rag',
    terms:
      'rag project rag system retrieval augmented generation llm chatbot genai ai ' +
      'built system pdf',
    title: 'Local AI PDF RAG Assistant',
    kind: 'Personal project',
    summary:
      'I built a full stack chatbot that answers questions about your PDFs and cites the ' +
      'file and page. Everything, including the model, runs on your own machine.',
    tech: [
      'Python',
      'FastAPI',
      'Ollama',
      'Llama 3.2',
      'Sentence Transformers',
      'ChromaDB',
      'React',
      'Server-Sent Events'
    ],
    built: [
      'Built the full product: React chat, FastAPI backend and RAG pipeline.',
      'Extracted PDF text page by page with pypdf, split it into overlapping chunks and ' +
      'embedded them locally.',
      'Stored vectors in ChromaDB with a chat ID, so answers only use the files uploaded ' +
      'to that chat.',
      'Grounded each prompt to Llama 3.2 in the four most similar chunks.',
      'Streamed answers token by token over Server-Sent Events, with file names and page ' +
      'numbers as citations.'
    ],
    decisions: [
      'Local models respond slowly, so answers stream as they are generated.',
      'Overlapping chunks cost some storage but stop sentences from losing their meaning ' +
      'at a boundary.'
    ]
  },
  {
    id: 'taxvantage',
    scene: 'extract',
    terms: 'ai llm production work job extraction classification document',
    title: 'TaxVantage.ai',
    kind: 'Built at Occams Advisory',
    summary:
      'A white-label SaaS platform for R&D tax credit work. I integrated AI document ' +
      'classification and data extraction into its Laravel batch pipeline.',
    tech: [
      'Laravel',
      'PHP',
      'AI model integration',
      'MySQL',
      'Queues',
      'React.js',
      'REST APIs'
    ],
    built: [
      'Built the Laravel batch workflows that call AI classification and extraction models ' +
      'and process their responses.',
      'Implemented tax calculation logic across multiple business entities.',
      'Exposed features through REST APIs with role and permission-based access control.',
      'Supported production releases by troubleshooting Laravel, MySQL and React issues.'
    ],
    decisions: [
      'Financial records must never be half saved, so related writes share one database ' +
      'transaction.',
      'Model calls are slow, so they run in queued jobs and not inside a web request.'
    ]
  },
  {
    id: 'cfoinsights',
    scene: 'portals',
    terms: 'dashboard finance work',
    title: 'CFOInsights.ai',
    kind: 'Built at Occams Advisory',
    summary:
      'A white-label financial insights platform with separate portals for administrators ' +
      'and clients, covering financial data and KPI reporting.',
    tech: ['Laravel', 'PHP', 'MySQL', 'React.js', 'REST APIs'],
    built: [
      'Contributed to automated KPI reporting across the administrator and client portals.',
      'Developed financial data processing and reporting features in Laravel and React.',
      'Built multi-entity workflows with MySQL transactions to keep reported figures ' +
      'consistent.'
    ]
  }
];
