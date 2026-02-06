const todoAppRoadmap = [
    {
      version: 1,
      name: "Basic CRUD (Foundation)",
      features: [
        "Create, Read, Update, Delete (CRUD) todos",
        "Mark todos as complete/incomplete",
        "Basic UI with React components",
        "Connect frontend → backend → MongoDB",
        "Simple API routes: /todos (GET, POST, PUT, DELETE)",
        "Error handling in backend"
      ],
      skills: [
        "Express routes and controllers",
        "MongoDB basic queries (find, findById, save, delete)",
        "React state and props",
        "Axios/fetch for API calls",
        "Async/Await + try/catch"
      ]
    },
    {
        version: 2,
        name: "Advanced Todo Features",
        features: [
          "Due dates + priority levels",
          "Tags / categories for todos",
          "Search & filter todos (by status, tags, or priority)",
          "Sorting (by date, priority, or alphabetically)",
          "Mark important/favorite todos",
          "Bulk actions (delete multiple, mark complete multiple)"
        ],
        skills: [
          "Query parameters for filtering/sorting",
          "Mongoose schema design (nested objects, enums, references)",
          "React controlled components + dynamic rendering",
          "Performance optimization for lists"
        ]
      },
    {
      version: 3
      ,
      name: "User Accounts & Authentication",
      features: [
        "User registration & login (email + password)",
        "JWT-based authentication",
        "Protect routes (only logged-in users can manage their todos)",
        "Each user sees only their todos"
      ],
      skills: [
        "JWT tokens, cookies, or localStorage for auth",
        "Password hashing with bcryptjs",
        "Middleware for route protection",
        "React forms + validation"
      ]
    },
    
    {
      version: 4,
      name: "Real-Time Collaboration",
      features: [
        "Multiple users can share a todo list",
        "Real-time updates with Socket.IO",
        "Notifications when someone adds/updates a todo"
      ],
      skills: [
        "Socket.IO server & client setup",
        "Emitting and listening for events",
        "Real-time state updates in React"
      ]
    },
    {
      version: 5,
      name: "Cloud & File Storage",
      features: [
        "Attach files to todos (docs, images)",
        "Upload files to AWS S3 or Cloudinary",
        "Display uploaded files in the UI"
      ],
      skills: [
        "File upload handling in Express (multer)",
        "Cloud storage APIs",
        "Securing file uploads (validation + authentication)"
      ]
    },
    {
      version: 6,
      name: "Advanced UI & UX",
      features: [
        "Drag & drop todos to reorder",
        "Dark mode toggle",
        "Animations for add/update/delete",
        "Responsive design for mobile + desktop",
        "Custom themes (optional: allow user to choose)"
      ],
      skills: [
        "React DnD or react-beautiful-dnd",
        "CSS animations + transitions",
        "TailwindCSS or CSS Modules",
        "Local storage or user preferences"
      ]
    },
    {
      version: 7,
      name: "Analytics & Stats",
      features: [
        "Show number of completed vs pending todos",
        "Graphs for todos over time",
        "Filter stats by tags, priority, or user"
      ],
      skills: [
        "Charting libraries (Recharts, Chart.js)",
        "Aggregation queries in MongoDB",
        "Dynamic dashboards in React"
      ]
    },
    {
      version: 8,
      name: "Deployment & CI/CD",
      features: [
        "Deploy backend on Render / Heroku / Railway",
        "Deploy frontend on Vercel / Netlify",
        "Environment variables (for API keys, DB URL)",
        "CI/CD pipeline with GitHub Actions"
      ],
      skills: [
        "Deployment workflows",
        "Environment configuration",
        "Continuous Integration + GitHub Actions basics"
      ]
    },
    {
      version: 9,
      name: "Optional Pro Features",
      features: [
        "Notifications via email (e.g., nodemailer)",
        "Progressive Web App (offline support)",
        "Mobile app version with React Native",
        "AI-powered todo suggestions (optional: integrate OpenAI API)"
      ],
      skills: [
        "Email notifications",
        "PWA concepts",
        "React Native basics",
        "API integration with AI services"
      ]
    }
  ];
  
  // Example usage:
  console.log(todoAppRoadmap[0].features); // Shows features of version 1
  