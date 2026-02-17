// Portfolio constants - All portfolio data in one place

export interface Author {
  _id: string;
  name: string;
  initials: string;
  avatar?: {
    asset?: {
      url?: string;
    };
  };
  description?: any[];
  summary?: any[];
  location?: string;
  skills?: string[];
  social?: {
    github?: string;
    linkedin?: string;
    twitter?: string;
    youtube?: string;
    email?: string;
  };
}

export interface WorkExperience {
  _id: string;
  company: string;
  title: string;
  logo?: {
    asset?: {
      url?: string;
    };
  };
  location?: string;
  startDate: string;
  endDate?: string;
  description?: any[];
  url?: string;
}

export interface Education {
  _id: string;
  school: string;
  degree: string;
  logo?: {
    asset?: {
      url?: string;
    };
  };
  startDate: string;
  endDate: string;
  url?: string;
}

export interface Project {
  _id: string;
  title: string;
  description: any[];
  startDate?: string;
  endDate?: string;
  technologies?: string[];
  image?: {
    asset?: {
      url?: string;
    };
  };
  video?: string;
  links?: {
    title: string | null;
    url: string | null;
    type: string | null;
  }[];
}

// Portfolio data
export const AUTHOR: Author = {
  _id: "author-1",
  name: "Anvit Naik",
  initials: "AN",
  avatar: {
    asset: {
      url: "/Anvit-Naik-Profile-Photo.jpeg",
    },
  },
  description: [
    {
      _type: "block",
      children: [
        {
          _type: "span",
          text: "I build web that builds brands.",
        },
      ],
    },
  ],
  summary: [
    {
      _type: "block",
      children: [
        {
          _type: "span",
          text: "Aspiring software developer with interest in full stack and Python development. Focused on building simple, user friendly applications and exploring how frontend and backend technologies work together. Motivated to learn new tools and work on projects that help develop real-world skills.",
        },
      ],
    },
  ],
  location: "India",
  skills: [
    "C",
    "Python",
    "JavaScript",
    "SQL",
    "HTML",
    "CSS",
    "React",
    "Node.js",
    "VS Code",
    "Git",
    "GitHub",
    "Postman",
    "MySQL",
    "MongoDB",
    "Full Stack Web Development",
    "Frontend & Backend",
    "Basic Networking",
  ],
  social: {
    github: "https://github.com/anvitnaik",
    linkedin: "https://www.linkedin.com/in/anvitnaik18/",
    email: "anvitnaik18@gmail.com",
  },
};

export const WORK_EXPERIENCE: WorkExperience[] = [
  {
    _id: "work-1",
    company: "SelectSkillSet",
    title: "Frontend Developer",
    location: "Remote",
    startDate: "2024",
    endDate: "Present",
    description: [
      {
        _type: "block",
        children: [
          {
            _type: "span",
            text: "Developing modern, responsive frontend applications with focus on user experience and performance. Working with cutting-edge technologies to build scalable web solutions.",
          },
        ],
      },
      {
        _type: "block",
        children: [
          {
            _type: "span",
            text: "Key responsibilities include building responsive and interactive user interfaces using React and Next.js, implementing modern UI/UX designs with TailwindCSS and Framer Motion, optimizing application performance and ensuring cross-browser compatibility, and collaborating with design and backend teams to deliver high-quality features.",
          },
        ],
      },
    ],
  },
  {
    _id: "work-2",
    company: "Tekisky",
    title: "Full Stack Developer",
    location: "Remote",
    startDate: "2023",
    endDate: "2024",
    description: [
      {
        _type: "block",
        children: [
          {
            _type: "span",
            text: "Developed and maintained full-stack web applications, working on both frontend and backend systems. Collaborated with cross-functional teams to deliver robust software solutions.",
          },
        ],
      },
      {
        _type: "block",
        children: [
          {
            _type: "span",
            text: "Key responsibilities included developing and maintaining full-stack web applications using React, Node.js, and MongoDB, implementing RESTful APIs and integrating third-party services, building responsive user interfaces and optimizing application performance, and working on database design and backend architecture.",
          },
        ],
      },
    ],
  },
];

export const EDUCATION: Education[] = [
  {
    _id: "edu-1",
    school: "M.H.P.S Kujalli",
    degree: "Primary Education",
    startDate: "",
    endDate: "",
  },
  {
    _id: "edu-2",
    school: "Pragati Vidyalaya Muroor",
    degree: "High School",
    startDate: "",
    endDate: "",
  },
  {
    _id: "edu-3",
    school: "H.B.P.U Nellikeri",
    degree: "Pre-University / College",
    startDate: "",
    endDate: "",
  },
  {
    _id: "edu-4",
    school: "Alvas Institute of Engineering and Technology",
    degree: "B.E. Electronics and Communication",
    startDate: "",
    endDate: "",
  },
];

export const PROJECTS: Project[] = [
  {
    _id: "project-1",
    title: "Plant Disease Detection and Pesticide Spraying Robot using IoT",
    description: [
      {
        _type: "block",
        children: [
          {
            _type: "span",
            text: "Developed a CNN-based model with transfer learning for accurate plant disease detection from leaf images. Integrated IoT sensors (temperature, humidity, soil moisture) via ESP32 for real-time monitoring and automated irrigation. Created a mobile-controlled robot for targeted pesticide spraying, improving efficiency and sustainability.",
          },
        ],
      },
    ],
    startDate: "2025",
    endDate: "Present",
    technologies: ["Python", "TensorFlow", "CNN", "OpenCV", "ESP32", "IoT"],
    image: {
      asset: {
        url: "/projects/project-1.webp",
      },
    },
    links: [
      {
        title: "Source Code",
        url: "https://github.com/anvitnaik/Plant-Disease-Detection",
        type: "code",
      },
      {
        title: "Live Demo",
        url: "#",
        type: "demo",
      },
    ],
  },
  {
    _id: "project-2",
    title: "Attendance Management System 2025",
    description: [
      {
        _type: "block",
        children: [
          {
            _type: "span",
            text: "Built a full-stack Attendance Management System using Node.js, Express.js, MongoDB, HTML, and CSS. Implemented student management and daily attendance tracking features. Designed RESTful APIs and tested backend functionality using Postman.",
          },
        ],
      },
    ],
    startDate: "2024",
    endDate: "2024",
    technologies: ["Node.js", "Express.js", "MongoDB", "HTML", "CSS", "Postman"],
    image: {
      asset: {
        url: "/projects/project-2.webp",
      },
    },
    links: [
      {
        title: "Source Code",
        url: "https://github.com/anvitnaik/Attendance-Management-System",
        type: "code",
      },
      {
        title: "Live Demo",
        url: "https://attendancemanagementproject.vercel.app",
        type: "demo",
      },
    ],
  },
  {
    _id: "project-3",
    title: "Todo List Application",
    description: [
      {
        _type: "block",
        children: [
          {
            _type: "span",
            text: "A full-featured todo list application with add, edit, delete, and mark complete functionality. Built with React for a smooth user experience and local storage for data persistence. Features include task filtering, priority levels, and a clean, intuitive interface.",
          },
        ],
      },
    ],
    startDate: "2024",
    endDate: "2024",
    technologies: ["React", "JavaScript", "HTML", "CSS", "Local Storage"],
    image: {
      asset: {
        url: "/projects/project-3.webp",
      },
    },
    links: [
      {
        title: "Source Code",
        url: "https://github.com/anvitnaik/gupio-todo-list",
        type: "code",
      },
      {
        title: "Live Demo",
        url: "https://anvit-to-do-list.netlify.app",
        type: "demo",
      },
    ],
  },
  {
    _id: "project-4",
    title: "Netflix Clone",
    description: [
      {
        _type: "block",
        children: [
          {
            _type: "span",
            text: "A responsive Netflix clone application built with HTML, CSS, and JavaScript, featuring a modern UI and user-friendly interface. Includes smooth animations, carousel components, and a design similar to the original Netflix platform.",
          },
        ],
      },
    ],
    startDate: "2024",
    endDate: "2024",
    technologies: ["HTML", "CSS", "JavaScript"],
    image: {
      asset: {
        url: "/projects/project-4.webp",
      },
    },
    links: [
      {
        title: "Source Code",
        url: "https://github.com/anvitnaik/Netflix-Clone",
        type: "code",
      },
      {
        title: "Live Demo",
        url: "https://netflix-clone-self-omega.vercel.app",
        type: "demo",
      },
    ],
  },
];

