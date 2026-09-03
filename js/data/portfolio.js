export const siteConfig = {
  email: "sebastiangiannini95@gmail.com",
  cvUrl: "./Giannini-Sebastian.pdf"
};

export const projects = [
  {
    title: "Gestión de reservas",
    description: "CRUD de salas y reservas con autenticación, JPA/Hibernate y MySQL. Despliegue con Docker y Tomcat.",
    tags: ["Full stack", "Spring Boot", "Java"],
    url: "https://github.com/KingMomoGiannini/Proyecto-Java-Web-DOMI-Nation---FINAL-PrograII-INSPT",
    image: "./assets/domination.png"
  },
  {
    title: "Indoor Automation",
    description: "Control de luz con fotoperiodo, temperatura y humedad vía DHT, LCD con menú y reloj.",
    tags: ["ESP32", "Arduino", "C"],
    url: "https://github.com/KingMomoGiannini/Indoor-Responsive"
  },
  {
    title: "Notas Full Stack Challenge",
    description: "Aplicación CRUD de notas con inicialización de base mediante script SQL y despliegue en Docker Compose.",
    tags: ["Full stack", "Spring Boot", "Java", "React"],
    url: "https://github.com/KingMomoGiannini/Hilrelens-Challenge_-Aplicacion-notas"
  },
  {
    title: "API de Login",
    description: "API de registro y login con JWT y OAuth2, preparada para integrarse en una arquitectura de microservicios.",
    tags: ["OAuth2", "JWT", "Spring Security", "PostgreSQL", "Java", "React"],
    url: "https://github.com/KingMomoGiannini/login-api",
    image: "./assets/registro-login-app.png"
  },
  {
    title: "DOMI-Nation Microservices",
    description: "Migración de un gestor de salas de ensayo a microservicios, con pruebas unitarias y observabilidad mediante Grafana y Prometheus.",
    tags: ["Microservicios", "Java", "JUnit", "Full stack", "Spring Security", "React"],
    url: "https://github.com/KingMomoGiannini/DOMINation-full-stack-app",
    image: "./assets/DOMicroservice.png"
  }
];
