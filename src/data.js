export const profile = {
  name: 'Alessandra Mangune',
  firstName: 'Alessandra',
  greeting: 'hello, my name is',
  tagline:
    'I am currently a student studyding Cloud Computing at Sheridan college. I love being able to build web and cloud applications.',
  status: 'Available for co-op',  
  role: 'Cloud computing student',
  year: '2026',
  photo: 'assets/portfoliopicture.jpg',
  photoAlt: 'Portrait of Alessandra',
  email: 'alessandramangune@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/mangunea' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/alessandramangune' },
  ],
}

export const about = {
  greeting: 'Hi! I’m Alessandra',
  paragraphs: [
    'I’m a Bachelor of Computer Science student at Sheridan College, studying cloud computing, and I’m looking for a co-op placement. I like building things I can run and show people: a cat game in Godot and C#, my own version of Snake in Java, and this site, made with React and Vite. I’ve also taken part in a datathon, and I enjoy working with hardware like Arduinos.',
    'I like to stay organized, which helps in my roles as Registration Lead at Multisport Canada and VP and Treasurer of the Sheridan SFSA Club. Before that, I mentored elementary students with their homework through Big Brothers Big Sisters. Right now I’m studying AWS, Docker and GitHub Actions, and I already use GitHub Actions to deploy this site.',
    'I am currently a student at Sheridan College purusing a Bachelor of Computer Science in Cloud Computing. I enjoy building things I can run and show people, like web applications, mini games and cloud solutions. I have also taken part in a datathon, and plan to do more! Working with hardware like Arduinos are also something I enjoy, and I am always looking for new opportunities to learn and grow as a developer. One main thing about me is that everything I touch must be organized!',
  ],

  facts: [
    'Available for co-op',
    'Cloud and web development',
    'Likes hardware, like Arduinos',
    'Shares work on GitHub',
  ],
}

export const skills = [
  { group: 'Languages', items: ['JavaScript', 'C#', 'Python', 'Java', 'SQL'] },
  { group: 'Frontend & Mobile', items: ['React', 'Vite', 'HTML and CSS', 'Tailwind CSS'] },
  { group: 'Cloud & Infrastructure', items: ['AWS', 'Docker', 'Linux', 'Git and GitHub Actions'] },
  { group: 'Backend & Storage', items: ['Node.js', 'Spring Boot', 'SQLite'] },
  { group: 'Hardware', items: ['Arduino'] },
]

// to show a screenshot: put the file in public/assets/projects/ and set image and imageAlt.
export const projects = [
  {
    category: 'Game Development',
    title: 'Cat Game',
    description: 'A demo cat game with simple mechanics using Godot and C#.',
    stack: ['Godot', 'C#', 'Krita'],
    href: 'https://github.com/mangunea/kitty-game-project',
    linkLabel: 'GitHub',
    image: '',
    imageAlt: '',
  },
  {
    category: 'Game Development',
    title: 'Snake Apple Game',
    description: 'My own version of the classic snake apple game.',
    stack: ['libGDX', 'Java', 'Gradle'],
    href: 'https://github.com/mangunea/SnakeGame',
    linkLabel: 'GitHub',
    image: '',
    imageAlt: '',
  },
]

export const timeline = [
  {
    type: 'Education',
    title: 'Bachelor of Computer Science - Cloud Computing',
    place: 'Sheridan College',
    dates: 'Sept 2024 – April 2028',
    image: '', 
    text: 'Relevant courses: Internet of Things, Information Systems and Security, OO Programming, Enterprise Software Systems',
  },
  {
    type: 'Work',
    title: 'Registration Lead',
    place: 'Multisport Canada',
    dates: 'April 2026 – Current',
    image: '', 
    text: 'Applied organizational, problem-solving, and critical thinking skills in a fast-paced environment while balancing multiple responsibilities.',
  },
  {
    type: 'Leadership',
    title: 'VP & Treasurer',
    place: 'Sheridan College SFSA Club',
    dates: 'April 2025 – Current',
    image: '', 
    text: 'Engaged with students during club events and recruitment activities, answering questions and encouraging participation.',
  },
  {
    type: 'Volunteering',
    title: 'Student Mentor',
    place: 'Big Brothers & Big Sisters of Halton and Hamilton',
    dates: 'Nov 2022 – May 2023',
    image: '', 
    text: 'Supported elementary students with homework and academic projects, strengthening communication and problem-solving skills in regards to all school subjects.',
  },
]

//put photos in public/assets/playground/ and set image and imageAlt.
export const playground = [
  { title: 'Datathon', note: 'Event', image: '', imageAlt: '' },
  { title: 'Arduino bench', note: 'Hardware', image: '', imageAlt: '' },
  { title: 'Cat game sprites', note: 'Art', image: '', imageAlt: '' },
  { title: 'Snake in libGDX', note: 'Game', image: '', imageAlt: '' },
]

export const contact = {
  title: 'Let’s connect!',
  text: 'I am open to co-op, and open source collaboration. The fastest way to reach me is email.',
}