const employees = [
  {
    id: 1,
    name: "Aarav",
    email: "e1@e.com",
    password: "123",
    tasks: [
      {
        title: "Design Homepage",
        description: "Create a responsive homepage design in Figma",
        date: "2025-08-25",
        category: "design",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Fix Navbar Bug",
        description: "Resolve alignment issue in navigation bar",
        date: "2025-08-26",
        category: "development",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Market Research",
        description: "Analyze competitor websites for new features",
        date: "2025-08-20",
        category: "analysis",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Market Research",
        description: "Analyze competitor websites for new features",
        date: "2025-08-20",
        category: "analysis",
        active: false,
        newTask: true,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 2,
    name: "Ishaan",
    email: "e2@e.com",
    password: "123",
    tasks: [
      {
        title: "Login API",
        description: "Develop REST API for user login authentication",
        date: "2025-08-27",
        category: "development",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Database Schema",
        description: "Design schema for task management module",
        date: "2025-08-21",
        category: "analysis",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Unit Testing",
        description: "Write Jest tests for task module",
        date: "2025-08-23",
        category: "development",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 3,
    name: "Vivaan",
    email: "e3@e.com",
    password: "123",
    tasks: [
      {
        title: "Wireframe Dashboard",
        description: "Prepare low-fidelity wireframes for admin dashboard",
        date: "2025-08-24",
        category: "design",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Code Review",
        description: "Review pull requests for bug fixes",
        date: "2025-08-22",
        category: "development",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Customer Survey",
        description: "Collect feedback from 20 customers",
        date: "2025-08-19",
        category: "analysis",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 4,
    name: "Advait",
    email: "e4@e.com",
    password: "123",
    tasks: [
      {
        title: "Logo Design",
        description: "Redesign company logo for new branding",
        date: "2025-08-28",
        category: "design",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Performance Testing",
        description: "Run load tests on task API",
        date: "2025-08-20",
        category: "development",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      },
      {
        title: "Competitor Benchmarking",
        description: "Benchmark app performance vs competitors",
        date: "2025-08-21",
        category: "analysis",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      }
    ]
  },
  {
    id: 5,
    name: "Krishna",
    email: "e5@e.com",
    password: "123",
    tasks: [
      {
        title: "UI Color Palette",
        description: "Choose color palette for dark mode",
        date: "2025-08-26",
        category: "design",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Bug Fixing Sprint",
        description: "Resolve all high-priority frontend bugs",
        date: "2025-08-22",
        category: "development",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Data Analysis",
        description: "Analyze usage data from last quarter",
        date: "2025-08-19",
        category: "analysis",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  }
];

const admin = [
  {
    id: 1,
    name: "Admin",
    email: "admin@e.com",
    password: "123"
  }
];


 

export const setLocalStorage = () => {
  localStorage.setItem("employees", JSON.stringify(employees));
  localStorage.setItem("admin", JSON.stringify(admin));
};

export const getLocalStorage = () => {
  const employeesData = JSON.parse(localStorage.getItem("employees"));
  const adminData = JSON.parse(localStorage.getItem("admin"));

  return {
    employees: employeesData || employees,  // fallback to default
    admin: adminData || admin               // fallback to default
  };
};
 