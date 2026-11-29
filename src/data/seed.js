export const seedCourses = [
  { id: 'git', name: 'Git & GitHub Mastery', category: 'Development Tools', description: 'Master version control, collaboration, and professional Git workflows.', color: '#f97316', status: 'In Progress', priority: 'High', progress: 42, hours: 18, modules: 5, topics: 24 },
  { id: 'python', name: 'Python Programming', category: 'Programming', description: 'Build a strong foundation from syntax to object-oriented applications.', color: '#3b82f6', status: 'In Progress', priority: 'High', progress: 28, hours: 12, modules: 6, topics: 32 },
  { id: 'sql', name: 'SQL Mastery', category: 'Database Management', description: 'Query, model, optimize, and reason about relational data.', color: '#22c55e', status: 'Not Started', priority: 'Medium', progress: 0, hours: 0, modules: 4, topics: 18 },
  { id: 'ml', name: 'Machine Learning', category: 'Machine Learning', description: 'Understand the math, models, and evaluation behind useful ML systems.', color: '#a855f7', status: 'Not Started', priority: 'Medium', progress: 0, hours: 0, modules: 7, topics: 36 },
  { id: 'dsa', name: 'Data Structures and Algorithms', category: 'Computer Science', description: 'Think clearly about complexity and build robust algorithms.', color: '#06b6d4', status: 'Not Started', priority: 'Low', progress: 0, hours: 0, modules: 8, topics: 48 },
  { id: 'linux', name: 'Linux Mastery', category: 'Development Tools', description: 'Become fluent in the command line, processes, and system administration.', color: '#eab308', status: 'Not Started', priority: 'Low', progress: 0, hours: 0, modules: 5, topics: 25 },
  { id: 'networking', name: 'Computer Networking', category: 'Computer Science', description: 'Explore the protocols that make the internet work.', color: '#ec4899', status: 'On Hold', priority: 'Low', progress: 0, hours: 0, modules: 5, topics: 26 },
  { id: 'java', name: 'Java Programming', category: 'Programming', description: 'Ship maintainable, object-oriented applications with Java.', color: '#ef4444', status: 'Not Started', priority: 'Low', progress: 0, hours: 0, modules: 5, topics: 28 }
];

export const initialWorkspace = {
  courses: seedCourses,
  notes: [{ id: 1, title: 'Git mental model', course: 'Git & GitHub Mastery', tag: 'Important Concepts', body: 'Commits snapshot the project, branches are movable pointers, and HEAD tells you where you are.', updated: 'Today', pinned: true }],
  tasks: [
    { id: 1, title: 'Complete Git workflow challenge', course: 'Git & GitHub Mastery', due: 'Today', type: 'Topic', done: false },
    { id: 2, title: 'Review Python functions', course: 'Python Programming', due: 'Tomorrow', type: 'Revision', done: false },
    { id: 3, title: 'Take Git Day 1 assessment', course: 'Git & GitHub Mastery', due: 'Dec 2', type: 'Assessment', done: false }
  ],
  resources: [],
  practice: [
    { id: 1, title: 'Resolve a merge conflict', course: 'Git & GitHub Mastery', status: 'Practising', attempts: 2 },
    { id: 2, title: 'Write a Python function', course: 'Python Programming', status: 'Not Started', attempts: 0 }
  ],
  revisions: [{ id: 1, title: 'Git fundamentals & mental models', course: 'Git & GitHub Mastery', date: 'Today', status: 'Due' }],
  theme: 'dark'
};
