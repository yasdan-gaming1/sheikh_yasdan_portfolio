// Skills Section Logo's - using skillicons.dev for a cleaner look as requested
const getSkillIcon = (skill, theme) => `https://skillicons.dev/icons?i=${skill}&theme=${theme}`;

// Experience Section Logo's
import webverseLogo from './assets/company_logo/webverse_logo.png'; // Placeholder for Apps Studio

// Education Section Logo's
import glaLogo from './assets/education_logo/gla_logo.png'; // Placeholder for College

// Project Section Logo's
import githubdetLogo from './assets/work_logo/github_det.png';
import csprepLogo from './assets/work_logo/cs_prep.png';
import movierecLogo from './assets/work_logo/movie_rec.png';
import taskremLogo from './assets/work_logo/task_rem.png';
import npmLogo from './assets/work_logo/npm.png';
import cmLogo from './assets/work_logo/cm.png';
import imagesearchLogo from './assets/work_logo/image_search.png';
import removebgLogo from './assets/work_logo/remove_bg.png';


export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: getSkillIcon('html', 'dark') },
      { name: 'CSS', logo: getSkillIcon('css', 'dark') },
      { name: 'JavaScript', logo: getSkillIcon('js', 'dark') },
      { name: 'React JS', logo: getSkillIcon('react', 'dark') },
      { name: 'Redux', logo: getSkillIcon('redux', 'dark') },
      { name: 'Tailwind CSS', logo: getSkillIcon('tailwind', 'dark') },
      { name: 'Material UI', logo: getSkillIcon('materialui', 'dark') },
      { name: 'Bootstrap', logo: getSkillIcon('bootstrap', 'dark') },
    ],
  },
  {
    title: 'Backend & Tools',
    skills: [
      { name: 'Python', logo: getSkillIcon('python', 'dark') },
      { name: 'Node JS', logo: getSkillIcon('nodejs', 'dark') },
      { name: 'Express JS', logo: getSkillIcon('express', 'dark') },
      { name: 'Git', logo: getSkillIcon('git', 'dark') },
      { name: 'GitHub', logo: getSkillIcon('github', 'dark') },
      { name: 'VS Code', logo: getSkillIcon('vscode', 'dark') },
      { name: 'Android Studio', logo: getSkillIcon('androidstudio', 'dark') },
      { name: 'Firebase', logo: getSkillIcon('firebase', 'dark') },
      { name: 'MongoDB', logo: getSkillIcon('mongodb', 'dark') },
    ],
  },
];

export const experiences = [
  {
    id: 0,
    img: webverseLogo, // Using placeholder
    role: "Android & Web Development Intern",
    company: "Apps Studio",
    date: "June 2024– August 2024",
    desc: "Worked on Android and web development tasks using Android Studio and modern frontend technologies. Implemented multiple UI features and handled end-to-end UI workflows across applications. Collaborated on multiple frontend repositories, following clean code and version control best practices. Improved application performance by implementing lazy loading and optimizing component rendering. Actively participated in UI discussions and implemented user experience improvements based on feedback.",
    skills: [
      "Android Studio",
      "Web Development",
      "Frontend",
      "Lazy Loading",
    ],
  },
];

export const education = [
  {
    id: 0,
    img: glaLogo, // Using placeholder
    school: "Dr. S. C. Gulhane Prerna College of Commerce, Science & Art",
    date: "2022 – 2025",
    grade: "7.48 CGPA",
    desc: "Completed Bachelor of Computer Application (BCCA).",
    degree: "BCCA",
  },
];

export const projects = [
  {
    id: 0,
    title: "Portfolio Website",
    description:
      "Developed a fully responsive personal portfolio using HTML5, CSS3, and React. Designed clean UI layouts with focus on accessibility and cross-device compatibility. Implemented component-based architecture for better maintainability. Optimized page load performance and smooth navigation transitions.",
    image: githubdetLogo, // Placeholder
    tags: ["HTML5", "CSS3", "React"],
    github: "https://github.com/yasdan-gaming1",
    webapp: "#",
  },
  {
    id: 1,
    title: "Task Management App",
    description:
      "Built a task management application using JavaScript and React. Implemented full CRUD operations with reusable components. Managed application state efficiently for seamless user interactions. Focused on performance optimization and clean UI rendering.",
    image: csprepLogo, // Placeholder
    tags: ["JavaScript", "React", "CRUD"],
    github: "https://github.com/yasdan-gaming1",
    webapp: "#",
  },
  {
    id: 2,
    title: "Android Utility App",
    description:
      "Developed an Android utility application using Android Studio. Worked on activity lifecycle handling and UI layout optimization.",
    image: movierecLogo, // Placeholder
    tags: ["Android Studio", "Java", "Android"],
    github: "https://github.com/yasdan-gaming1",
    webapp: "#",
  },
  // Keeping some original projects for UI fullness
  {
    id: 3,
    title: "Email Validator",
    description:
      "An efficient and customizable NPM package for validating email addresses. Built using React.js and Node.js.",
    image: npmLogo,
    tags: ["React JS", "Node.js", "NPM"],
    github: "https://github.com/yasdan-gaming1",
    webapp: "#",
  },
  {
    id: 4,
    title: "Task Reminder Tool",
    description:
      "A productivity-boosting Chrome extension designed to help users manage and remember their daily tasks.",
    image: taskremLogo,
    tags: ["JavaScript", "Chrome Extension"],
    github: "https://github.com/yasdan-gaming1",
    webapp: "#",
  },
  {
    id: 5,
    title: "Image Search App",
    description:
      "A React.js-based image search application that allows users to search and download high-quality images from the web.",
    image: imagesearchLogo,
    tags: ["React JS", "API"],
    github: "https://github.com/yasdan-gaming1",
    webapp: "#",
  },
];  