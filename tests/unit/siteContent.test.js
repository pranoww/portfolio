import * as siteContent from '@/content/siteContent';

test('lists the three personal projects in order, RepForge featured', () => {
  expect(siteContent.projectList.map(project => project.slug)).toEqual(['repforge', 'jobscout', 'skin-care-ai']);
  expect(siteContent.projectList[1].githubUrl).toBe('https://github.com/pranoww/jobscout');
  expect(siteContent.projectList.filter(project => project.isFeatured).map(project => project.slug)).toEqual(['repforge']);
});

test('the cat name only appears in the rare name lines and his own chat', () => {
  // Besides his own chat, only the journey (which he narrates) names him
  const { grayCatLines, simbhaChat, journey, ...everythingElse } = siteContent;
  expect(simbhaChat.title).toMatch(/Simbha/);
  const { name: nameLines, ...otherLines } = grayCatLines;
  expect(JSON.stringify(everythingElse)).not.toMatch(/Simbha/);
  expect(JSON.stringify(otherLines)).not.toMatch(/Simbha/);
  expect(nameLines.join(' ')).toMatch(/Simbha/);
});

test('contact details and links', () => {
  expect(siteContent.profile.email).toBe('pranavlande555@gmail.com');
  expect(siteContent.profile.githubUrl).toBe('https://github.com/pranoww');
  expect(siteContent.profile.linkedinUrl).toBe('https://www.linkedin.com/in/pranavlande');
  expect(siteContent.profile.resumePath).toBe('/resume/Pranav_Kishor_Lande_Resume.pdf');
});

test('skills live in the "What I build" stack lines instead of a separate grid', () => {
  const allStackLines = siteContent.buildItemList.map(buildItem => buildItem.stackLine).join(' · ');
  ['Next.js', 'React', 'Tailwind CSS', 'Node.js', 'Python', 'FastAPI', 'Flask', 'SQLAlchemy', 'Pydantic', 'PostgreSQL', 'MySQL', 'MongoDB', 'Docker', 'RAG', 'LangChain', 'LangGraph', 'Vector databases', 'Lighthouse', 'Core Web Vitals', 'SEO', 'Datadog']
    .forEach(skill => expect(allStackLines).toContain(skill));
  expect(siteContent.skillGroupList).toBeUndefined();
});
