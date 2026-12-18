export const profile = {
  name: 'Alessandra Mangune',
  firstName: 'Alessandra',
  greeting: 'hello, my name is',
  tagline:
    'I am currently a student studyding Cloud Computing at Sheridan college. I love being able to build web and cloud applications.',
  role: 'Made w/ Vite + React',
  year: '2026',
  photo: 'assets/headshot.jpg',
  photoAlt: 'Portrait of Alessandra',
  email: 'alessandramangune@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/mangunea' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/alessandramangune' },
  ],
}

export const about = {
  greeting: 'Hi! I’m Alessandra',
  photos: [
    { image: 'assets/headshot.jpg', alt: 'Portrait of Alessandra', caption: 'Alessandra' },
    { image: 'assets/portfoliopicture.jpg', alt: 'Second portrait of Alessandra', caption: 'Alessandra' },
  ],
  paragraphs: [
    'I’m a third-year Bachelor of Computer Science student at Sheridan College, specializing in cloud computing, and I’m looking for a co-op placement. I like building things I can run and show people: serverless APIs on AWS, containerized apps deployed with Docker, Kubernetes and GitHub Actions, and games in Godot and libGDX. I also took part in the Sheridan Datathon, and I enjoy working with hardware like Arduinos.',
    'I like to stay organized, which helps in my roles as Registration Lead at Multisport Canada and VP and Treasurer of the Sheridan SFSA Club. Before that, I mentored elementary students with their homework through Big Brothers Big Sisters. This site is built with React and Vite and deployed with GitHub Actions.',
  ],

  facts: [
    'Available for co-op',
    'Cloud and web development',
    'Likes hardware, like Arduinos',
    'Shares work on GitHub',
  ],
}

export const skills = [
  { group: 'Languages', items: ['Python', 'Java', 'C++, C#', 'SQL', 'JS/HTML/CSS'] },
  {
    group: 'Frameworks & Libraries',
    items: [
      '.NET',
      'Flask',
      'React',
      'Node.js',
      'boto3',
      'pandas',
    ],
  },
  {
    group: 'Cloud (AWS)',
    items: ['Lambda', 'API Gateway', 'DynamoDB', 'CloudFormation', 'CloudWatch', 'EC2/S3/VPC'],
  },
  {
    group: 'Containers & Databases',
    items: ['Docker', 'Kubernetes', 'MySQL', 'VirtualBox'],
  },
  { group: 'Testing', items: ['NUnit', 'Unit Testing'] },
  {
    group: 'Version Control & CI/CD',
    items: ['Git, GitHub', 'GitHub Actions (CI/CD)', 'Jira', 'Agile (Scrum)'],
  },
  {
    group: 'Systems & Tools',
    items: ['Linux (Fedora)', 'Gradle', 'VS Code', 'Visual Studio', 'Arduino IDE'],
  },
  {
    group: 'Professional',
    items: ['Problem Solving', 'Communication', 'Team Collaboration', 'Time Management', 'Interpersonal Skills'],
  },
]

// to show a screenshot: put the file in public/assets/projects/ and set image and imageAlt.
export const projects = [
  {
    category: 'Cloud & DevOps',
    title: 'Campus Service-Request Tracker',
    description:
      'A serverless CRUD API where students report IT issues, with input validation, server-generated IDs and error handling.',
    stack: ['Python', 'AWS Lambda', 'API Gateway', 'DynamoDB', 'CloudFormation'],
    featured: true,
    href: '',
    linkLabel: 'GitHub',
    image: '',
    imageAlt: '',
  },
  {
    category: 'Cloud & DevOps',
    title: 'VPC-Isolated Web Application',
    description:
      'A dynamic web application running on an EC2 instance in a public subnet, integrated with S3 storage.',
    stack: ['AWS VPC', 'EC2', 'S3'],
    featured: false,
    href: '',
    linkLabel: 'GitHub',
    image: '',
    imageAlt: '',
  },
  {
    category: 'Cloud & DevOps',
    title: 'CI/CD Pipeline',
    description:
      'A containerized Node.js app with a GitHub Actions workflow that builds and pushes the Docker image to Docker Hub on every push to main. Credentials are stored as GitHub Secrets.',
    stack: ['Node.js', 'Express', 'Docker', 'GitHub Actions'],
    featured: true,
    href: '',
    linkLabel: 'GitHub',
    image: '',
    imageAlt: '',
  },
  {
    category: 'Cloud & DevOps',
    title: 'Kubernetes Deployment',
    description:
      'A containerized Flask app deployed to a Kubernetes cluster with Deployments and Services. I scaled the replicas and tested self-healing.',
    stack: ['Python', 'Flask', 'Docker', 'Kubernetes'],
    featured: false,
    href: '',
    linkLabel: 'GitHub',
    image: '',
    imageAlt: '',
  },
  {
    category: 'Cloud & DevOps',
    title: 'Three-Tier Cloud Environment',
    description:
      'A three-tier architecture across three Linux VMs on a private network with static IPs, connecting a PHP application tier to a MySQL database tier.',
    stack: ['VirtualBox', 'Linux', 'Apache', 'PHP', 'MySQL'],
    featured: false,
    href: '',
    linkLabel: 'GitHub',
    image: '',
    imageAlt: '',
  },
  {
    category: 'Software & Data',
    title: 'Element Marketplace',
    description:
      'A team-built marketplace for buying and selling elements of the periodic table, split into an API, a web application and tests.',
    stack: ['C#', '.NET', 'Entity Framework', 'Web API', 'MVC', 'NUnit'],
    featured: true,
    href: 'https://github.com/mangunea/ElementMarketApp.git',
    linkLabel: 'GitHub',
    image: '',
    imageAlt: '',
  },
  {
    category: 'Software & Data',
    title: 'Starfate',
    description:
      'Built at the Sheridan Datathon: an interactive website that uses NASA astronomical datasets to investigate stars with characteristics similar to supernova progenitors.',
    stack: ['Python', 'pandas', 'Jupyter', 'Claude'],
    featured: true,
    href: 'https://devpost.com/software/possible-future-evolution-of-stars',
    linkLabel: 'Devpost',
    image: 'assets/projectpic/starfate.png',
    imageAlt: 'starfate image',
  },
  {
    category: 'Game Development',
    title: 'Snake Apple Game',
    description:
      'My own version of Snake, built from scratch with object-oriented design and a Gradle build.',
    stack: ['libGDX', 'Java', 'Gradle'],
    featured: false,
    href: 'https://github.com/mangunea/SnakeGame',
    linkLabel: 'GitHub',
    image: '',
    imageAlt: '',
  },
  {
    category: 'Game Development',
    title: 'Cat Game',
    description: 'A 2D cat game made in Godot with C#, where I learned a new engine to deliver a working game.',
    stack: ['Godot', 'C#', 'Krita'],
    featured: false,
    href: 'https://github.com/mangunea/kitty-game-project',
    linkLabel: 'GitHub',
    image: '',
    imageAlt: '',
  },
  {
    category: 'Hardware',
    title: 'Smart Trash Can',
    description:
      'An Arduino trash can programmed in C++ that opens automatically when someone approaches, a real-time sensing and response problem.',
    stack: ['C++', 'Arduino', 'IoT'],
    featured: true,
    href: 'https://drive.google.com/file/d/1Igr4CP2OL3Qj7gEap3q-V6C4B05eUJc2/view?usp=sharing',
    linkLabel: 'GoogleDrive',
    image: 'assets/projectpic/trashcan.png',
    imageAlt: 'distance sensing trashcan',
  },
]

export const timeline = [
  {
    type: 'Education',
    title: 'Bachelor of Computer Science - Cloud Computing',
    place: 'Sheridan College',
    dates: 'Sept 2024 – May 2028',
    image: 'assets/logos/sheridanlogo.jpg',
    text: 'Relevant courses: Algorithms and Data Structures, Object-Oriented Programming, Software Design, Microservices, REST APIs, Distributed Systems, Debugging, Machine Learning',
  },
  {
    type: 'Work',
    title: 'Registration Lead',
    place: 'Multisport Canada',
    dates: 'April 2026 – Current',
    image: 'assets/logos/multisportlogo.png',
    text: 'Managed end-to-end check-in for 200–500+ riders, keeping wait times low. Worked with staff and volunteers to resolve issues in real time while prioritizing competing tasks in a fast-paced environment.',
  },
  {
    type: 'Leadership',
    title: 'VP & Treasurer',
    place: 'Sheridan Filipino Student Association (SFSA)',
    dates: 'April 2025 – Current',
    image: 'assets/logos/sfsalogo.png',
    text: 'Managed the club budget and expense tracking, and coordinated daily operations with the executive team to deliver events smoothly. Engaged with students at events and recruitment activities to grow participation.',
  },
  {
    type: 'Volunteering',
    title: 'Student Mentor',
    place: 'Big Brothers Big Sisters of Halton and Hamilton',
    dates: 'Nov 2022 – May 2023',
    image: 'assets/logos/bbbslogo.png',
    text: 'Supported elementary students with homework and projects, breaking problems into steps to build problem-solving skills. Adapted explanations to different learning needs and acted on feedback from program coordinators.',
  },
]

//put photos in public/assets/playground/ and set image and imageAlt.
export const playground = [
  { title: 'Sheridan Datathon', note: 'Event', image: 'assets/playgroundpcs/datathon.jpg', imageAlt: 'datathon picture' },
  { title: 'Arduino LCD Display test', note: 'Hardware', image: 'assets/playgroundpcs/lcdscreen.png', imageAlt: 'lcd screen' },
  { title: 'SFSA Club collab', note: 'Club', image: 'assets/playgroundpcs/clubcollab.jpg', imageAlt: 'club collab' },
  { title: 'Sub 1hour 10km', note: 'Sport', image: 'assets/playgroundpcs/10km.jpg', imageAlt: '10km' },
  { title: 'Best club award', note: 'Club', image: 'assets/playgroundpcs/bestclub.jpg', imageAlt: 'best club award' },
]

export const contact = {
  title: 'Let’s connect!',
  text: 'I am open to co-op, and open source collaboration. The fastest way to reach me is by email.',
}