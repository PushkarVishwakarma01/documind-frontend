// Placeholder data. Once the Spring Boot backend is live, everything here
// should be fetched through src/services/api.js instead.

export const chatHistory = {
  Today: [
    { id: 't1', title: 'Resume Review' },
    { id: 't2', title: 'AI Research' },
    { id: 't3', title: 'Spring Boot Notes' },
  ],
  Yesterday: [
    { id: 'y1', title: 'Java Interview' },
    { id: 'y2', title: 'Machine Learning' },
  ],
  'Last Week': [{ id: 'l1', title: 'Research Paper' }],
}

export const collections = [
  { id: 'c1', name: 'College' },
  { id: 'c2', name: 'Work' },
  { id: 'c3', name: 'Personal' },
]

export const documents = [
  { id: 'd1', name: 'Resume.pdf', collection: 'Work' },
  { id: 'd2', name: 'AI Research.pdf', collection: 'College' },
  { id: 'd3', name: 'Java Notes.pdf', collection: 'College' },
  { id: 'd4', name: 'Spring Boot.pdf', collection: 'Work' },
  { id: 'd5', name: 'Cover Letter.pdf', collection: 'Personal' },
]

export const promptChips = [
  'Summarize this resume',
  'Explain this chapter',
  'Generate interview questions',
  'Find important topics',
]

export const initialMessages = [
  {
    id: 'm1',
    role: 'assistant',
    content: `### Beautiful markdown

I can format responses with headings, lists, tables, code, and citations.



**Headings** carry structure. Bullet lists break down ideas:

- Grounded in the documents you select
- Cited back to their source
- Easy to scan at a glance

\`\`\`json
{
  "title": "Resume Review",
  "collection": "Work",
  "status": "ready"
}
\`\`\`

Sources are cited inline, like this [1].`,
  },
]
