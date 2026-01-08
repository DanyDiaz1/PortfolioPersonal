
export interface Project {
    id: string;
    title: string;
    description: string;
    technologies: string[];
    githubUrl: string;
    liveUrl?: string;
    features: string[];
}

export const projects: Project[] = [
    {
        id: "microservices",
        title: "Microservices Home Sales System",
        description: "A scalable backend system for property management and sales, built using a microservices architecture to ensure modularity and performance.",
        technologies: ["Java", "Spring Boot", "Microservices", "Spring Security"],
        features: [
            "Modular microservices architecture",
            "Secure authentication with Spring Security",
            "Scalable backend design",
            "RESTful communication between services"
        ],
        githubUrl: "https://github.com/DanyDiaz1/microservices-based-home-sales-system",
    },
    {
        id: "shift-manager",
        title: "Shift Manager",
        description: "Comprehensive appointment scheduling system with robust user authentication and role-based security.",
        technologies: ["Java", "Spring Boot", "Spring Security", "JWT", "MySQL", "Spring Data JPA"],
        features: [
            "Role-based access control (RBAC)",
            "JWT Authentication implementation",
            "Persistent storage with MySQL",
            "Complex scheduling logic"
        ],
        githubUrl: "https://github.com/DanyDiaz1/ShiftManager",
    },
    {
        id: "movies-api",
        title: "Movies CRUD API",
        description: "RESTful API for managing a movie database, featuring full CRUD operations and integration with MySQL for persistent storage.",
        technologies: ["Java", "Spring Boot", "REST APIs", "MySQL", "Spring Data JPA", "Hibernate"],
        features: [
            "Full CRUD functionality",
            "Database integration with MySQL",
            "ORM with Hibernate",
            "Clean API design"
        ],
        githubUrl: "https://github.com/DanyDiaz1/MoviesCRUD-APIrestful",
    },
    {
        id: "file-manager",
        title: "File Manager API",
        description: "Backend service designed for efficient file management operations, showcasing file stream handling and storage logic.",
        technologies: ["Java", "Spring Boot", "Maven", "REST APIs"],
        features: [
            "File upload and download handling",
            "Stream processing",
            "Maven project structure",
            "API endpoint design"
        ],
        githubUrl: "https://github.com/DanyDiaz1/file-manager-api",
    },
    {
        id: "diploma-projects",
        title: "Java Diploma Integration",
        description: "Collection of advanced educational projects demonstrating GUI development with JavaFX and modern API integration techniques.",
        technologies: ["Java", "JavaFX", "JSON", "REST APIs"],
        features: [
            "Desktop GUI with JavaFX",
            "JSON data parsing and handling",
            "External API integration",
            "Object-Oriented Design patterns"
        ],
        githubUrl: "https://github.com/DanyDiaz1/Diplomatura_Java_EspacioDev_UTN",
    }
];

export const allTags = [
    "Java",
    "Spring Boot",
    "Spring Security",
    "Spring Data JPA",
    "Hibernate",
    "REST APIs",
    "Microservices",
    "MySQL",
    "JWT",
    "Maven",
    "JavaFX"
];
