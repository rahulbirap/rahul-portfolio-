// Gen AI comes first and says where each skill was used.
export const aiSkills = [
  {
    name: 'Retrieval-augmented generation (RAG)',
    use: 'Built end to end in the PDF assistant, from upload to cited answer.'
  },
  { name: 'OpenAI', use: 'Hands-on with the OpenAI API for LLM features.' },
  { name: 'Google Gemini', use: 'Hands-on with the Gemini API for LLM features.' },
  { name: 'Anthropic Claude', use: 'Claude Certified Architect – Foundations, 2026.' },
  { name: 'Local LLMs', use: 'Llama 3.2 served through Ollama, with no cloud dependency.' },
  {
    name: 'Embeddings and vector search',
    use: 'Sentence Transformers vectors, stored and queried in ChromaDB.'
  },
  {
    name: 'Document AI',
    use: 'Classification and data extraction built into Laravel batches at Occams.'
  },
  { name: 'Prompt engineering', use: 'Grounded prompts that answer from retrieved text.' },
  {
    name: 'LLM integration',
    use: 'Model calls behind REST APIs and queues, with answers streamed to the page.'
  }
];

// General terms recruiters search for, shown as tags under the cards
export const aiKeywords = [
  'Generative AI',
  'Large language models (LLMs)',
  'AI integration',
  'Conversational AI',
  'AI chatbots',
  'Semantic search',
  'Vector databases',
  'Knowledge retrieval',
  'Structured data extraction',
  'Intelligent document processing',
  'Token streaming',
  'AI-powered SaaS'
];

export const skillGroups = [
  {
    title: 'Python and APIs',
    items: ['Python', 'FastAPI', 'REST API design', 'Server-Sent Events', 'pypdf']
  },
  {
    title: 'Backend',
    items: [
      'Laravel',
      'PHP',
      'Queues and background jobs',
      'Task scheduling',
      'Role-based access control',
      'CodeIgniter'
    ]
  },
  {
    title: 'Data',
    items: [
      'MySQL',
      'Schema design',
      'Query optimization and indexing',
      'Transactions',
      'ChromaDB'
    ]
  },
  {
    title: 'WordPress',
    items: [
      'Custom plugin development',
      'Plugin customization',
      'Actions and filters (hooks)',
      'REST API integrations'
    ]
  },
  {
    title: 'Frontend',
    items: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap', 'jQuery and AJAX']
  },
  {
    title: 'Integrations and tools',
    items: [
      'OneDrive API',
      'Payment gateways',
      'Social login',
      'Guzzle HTTP',
      'Git',
      'GitHub',
      'Postman'
    ]
  }
];
