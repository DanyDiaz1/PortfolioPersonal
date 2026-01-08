
export interface Skill {
    name: string;
    iconName: string; // Identifier to map to actual icon component
}

export const skills: Skill[] = [
    { name: "Java", iconName: "java" },
    { name: "Spring Boot", iconName: "springboot" },
    { name: "Spring Security", iconName: "springsecurity" },
    { name: "Hibernate", iconName: "hibernate" },
    { name: "PostgreSQL", iconName: "postgresql" },
    { name: "MySQL", iconName: "mysql" },
    { name: "Docker", iconName: "docker" },
    { name: "Git", iconName: "git" },
    { name: "GitHub", iconName: "github" },
    { name: "REST APIs", iconName: "restapi" },
    { name: "Microservices", iconName: "microservices" },
];
