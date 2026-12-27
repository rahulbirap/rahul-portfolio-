// Cuts the site's own data into small passages. The ask panel
// searches them. "terms" are extra words visitors
// may type that the passage itself does not contain.
import { profile } from './portfolioData';
import { projects } from './projectData';
import { aiKeywords, aiSkills, skillGroups } from './skillsData';
import { experience } from './experienceData';
import { certification, education } from './credentialsData';

const list = [];
const add = (title, text, href, terms = '') =>
  list.push({ id: list.length, title, text, href, terms });

add(
  'Availability',
  `I can join immediately. I live in ${profile.location} and I am open to relocation.`,
  '#contact',
  'available availability start notice period joining when relocate live based location ' +
  'city hire'
);
add(
  'Contact',
  `You can reach me at ${profile.email} or ${profile.phone}.`,
  '#contact',
  'contact email phone call reach mobile number linkedin github hire'
);
add(
  'Profile',
  `I am ${profile.name}, a ${profile.role.replace('Backend', 'backend')}. ${profile.intro}`,
  '#top',
  'who about yourself introduce summary background years experience role looking job'
);

add(
  'Gen AI experience',
  profile.genAiExperience,
  '#experience',
  'how much many long years year experience genai gen ai llm generative artificial intelligence'
);

projects.forEach((p) => {
  add(p.title, p.summary, '#' + p.id, `project ${p.terms || ''} ${(p.tech || []).join(' ')}`);
  [...(p.built || []), ...(p.decisions || [])].forEach((b) =>
    add(`${p.title}: what I built`, b, '#' + p.id)
  );
});

add(
  'LLMs I have used',
  'I have worked with the OpenAI, Anthropic Claude and Google Gemini APIs, and with local ' +
    'models (Llama 3.2 with Ollama). ' +
    `I also hold the ${certification.name} certification.`,
  '#skills',
  'llm model models gpt chatgpt openai gemini claude anthropic llama provider'
);
aiSkills.forEach((s) =>
  add(
    s.name,
    `${s.name}: ${s.use}`,
    '#skills',
    'genai skill'
  )
);
add(
  'Gen AI keywords',
  `Gen AI areas I work in: ${aiKeywords.join(', ')}.`,
  '#skills',
  'genai skill'
);
const groupTerms = {
  'Python and APIs': 'python fastapi language',
  Backend: 'laravel php backend framework',
  Data: 'database sql vector',
  Frontend: 'frontend ui react',
  WordPress: 'wordpress wp plugin cms',
  'Integrations and tools': 'api integration third party git version control tools'
};
skillGroups.forEach((g) =>
  add(
    `Skills: ${g.title}`,
    `${g.title}: ${g.items.join(', ')}.`,
    '#skills',
    'skill stack ' + groupTerms[g.title]
  )
);

experience.forEach((j) => {
  add(
    j.company.replace(' Pvt. Ltd.', ''),
    `${j.role} at ${j.company}, ${j.period}.`,
    '#experience',
    'company companies employer career job worked history experience'
  );
  if (j.ai?.length)
    add(
      'AI work at Occams',
      j.ai.join(' '),
      '#experience',
      'ai llm work production job used genai professional'
    );
  j.points.forEach((t) =>
    add(
      `${j.company.split(' ')[0]}: ${j.role.toLowerCase()}`,
      t,
      '#experience',
      t.includes('WordPress') ? 'wordpress plugin' : ''
    )
  );
});

add(
  'Certification',
  `I hold the ${certification.name} certification ` +
    `from ${certification.issuer}, ${certification.year}.`,
  '#credentials',
  'certificate certified certification credential claude anthropic'
);
education.forEach((e) =>
  add(
    `Education: ${e.degree}`,
    `${e.degree}, ${e.place}, ${e.year}, ${e.score}.`,
    '#credentials',
    'education degree university college study studied qualification master bachelor'
  )
);

export const chunks = list;
