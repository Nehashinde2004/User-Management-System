User Management System
A full-stack User Management System built with Spring Boot microservices and React. The application supports user registration, secure login, JWT-based authentication, and viewing profile details.

Features
- User registration
- Login with username and password
- Password verification using BCrypt
- JWT-based authentication
- Authenticated profile endpoint
- User profile details: name, date of birth, phone number, and address
- React frontend with React Router
- REST API communication between frontend and backend services
Technology Stack
Backend
- Java
- Spring Boot
- Spring Security
- REST APIs
- JWT
- BCrypt
- Maven
- MySQL
Frontend
- React
- Vite
- React Router
- Axios
- CSS


Architecture
React + Vite Frontend
        |
        | HTTP / REST
        v
Auth Service (Spring Boot)
        |
        | Internal REST API
        v
User Auth Service (Spring Boot)
        |
        v
      MySQL

      
Project Structure
User-Management-System/
├── Backend/
│   ├── auth-service/
│   │   └── auth-service/
│   └── user-auth-service/
│       └── user-auth-service/
└── fronted/
    ├── package.json
    └── user-management-frontend/
        ├── package.json
        └── src/


        
Prerequisites
Install the following before running the project:
- Java (version compatible with the Maven projects)
- Maven, or use the included Maven Wrapper
- Node.js and npm
- MySQL
- Git
Configuration
Configure each Spring Boot service's database connection and service settings in its application.properties.

Security note: Never commit real database passwords, JWT signing secrets, or other credentials. Use environment variables or an untracked local configuration file for secrets.

Configure the database name and credentials to match your local MySQL setup.
Run the Backend
Open a terminal in each Spring Boot project directory and run the services separately.
Auth Service
cd Backend/auth-service/auth-service
./mvnw spring-boot:run
On Windows CMD:
mvnw.cmd spring-boot:run
User Auth Service
cd Backend/user-auth-service/user-auth-service
./mvnw spring-boot:run
On Windows CMD:
mvnw.cmd spring-boot:run
Make sure the configured ports and internal service URL match your local configuration.
Run the Frontend
cd fronted/user-management-frontend
npm install
npm run dev
Vite will display the local development URL in the terminal (typically http://localhost:5173).
API Endpoints
Method	Endpoint	Description
POST	/api/auth/login	Authenticate a user and return a JWT
GET	/api/auth/me	Return the authenticated user's profile
POST	/api/users/register	Register a user (confirm the configured User Service route)
GET	/api/users/internal/{username}	Internal user lookup used by the Auth Service


The exact registration route and service ports depend on the current backend controller and configuration.
Authentication
After login, the client receives a JWT. For authenticated requests, send it in the HTTP Authorization header:
Authorization: Bearer <your-jwt-token>
Database
The application uses MySQL. Create/configure the database and ensure the table/entity mapping matches the User Auth Service configuration.
Future Improvements
- Add automated unit and integration tests
- Add centralized exception handling and validation feedback
- Add profile editing
- Add deployment configuration
- Add API documentation with Swagger/OpenAPI
Author
Neha Shinde

GitHub: Nehashinde2004
