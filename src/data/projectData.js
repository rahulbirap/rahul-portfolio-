// Heading of the section
export const projectsIntro = {
  title: 'Selected projects',
  text: 'A few pieces of my work across full stack and Gen AI development.'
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
// "scene" is the small demo made for these three projects. New projects do not need one.
// To show a screenshot instead of a demo, delete that project's scene line.
export const projects = [
  {
    id: 'taxvantage',
    scene: 'extract',
    terms:
      'ai llm genai production work job extraction classification document agents gpt ' +
      'structured outputs',
    title: 'TaxVantage.ai',
    kind: 'Built at Occams Advisory',
    summary:
      'A white-label SaaS platform for R&D tax credit work. I integrated AI document ' +
      'classification and data extraction into its Laravel backend.',
    tech: [
      'Python',
      'FastAPI',
      'OpenAI API',
      'Pydantic',
      'Laravel',
      'PHP',
      'MySQL',
      'React.js'
    ],
    built: [
      'Integrated AI extraction into the Laravel backend and mapped its output into payroll, ' +
      'contractor, supply and tax data.',
      'Contributed to a Python pipeline that uses OpenAI Structured Outputs to turn client ' +
      'files into five upload-ready CSV templates.',
      'Contributed to AI project prefill with source-quote verification, and to multi-agent ' +
      'R&D report generation with GPT-4o.',
      'Implemented multi-entity tax calculation logic with MySQL transactions, exposed ' +
      'through REST APIs with role-based access control.'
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
    terms: 'ai llm genai agents mcp dashboard finance kpi report work job',
    title: 'CFOInsights.ai',
    kind: 'Built at Occams Advisory',
    summary:
      'A white-label financial insights platform with admin and client portals. I contributed ' +
      'to its AI-written CFO reports and MCP server, and developed KPI reporting features.',
    tech: [
      'Python',
      'FastAPI',
      'OpenAI Agents SDK',
      'MCP',
      'pandas',
      'Laravel',
      'PHP',
      'MySQL',
      'React.js'
    ],
    built: [
      'Contributed to a FastAPI service where Python calculates the metrics and AI agents ' +
      'write the CFO report.',
      'Contributed to an MCP server that exposes financial analysis tools to AI agents.',
      'Developed KPI reporting and multi-entity financial features across Laravel and ' +
      'React.js for the admin and client portals.'
    ],
    decisions: [
      'Python calculates the metrics and the AI agents only write the report, so the figures ' +
      'do not come from the model.',
      'Multi-entity updates use MySQL transactions, so reported figures stay consistent.'
    ]
  },
  {
    id: 'pdf-rag',
    scene: 'rag',
    github: 'https://github.com/rahulbirap/ai-chatbot',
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
      'LangChain',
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
  }
];
