# WTWR (What to Wear?): Back End

The back-end project is focused on creating a server for the WTWR application. You’ll gain a deeper understanding of how to work with databases, set up security and testing, and deploy web applications on a remote machine. The eventual goal is to create a server with an API and user authorization.

## Backend GitHub Repository

This backend source code is publicly available at **[https://github.com/ivdah/se_project_express](https://github.com/ivdah/se_project_express)**.

## Project Links

- **Deployed application:** [https://wtwr-demost.jumpingcrab.com](https://wtwr-demost.jumpingcrab.com)
- **Frontend GitHub repository:** [https://github.com/ivdah/se_project_react](https://github.com/ivdah/se_project_react)
- **Sprint 15 project pitch video:** Add the shareable video URL here.

## Project Description

WTWR (What to Wear?) is a backend REST API for a weather-based clothing application. The server provides user authentication and profile management, and lets users browse, create, delete, like, and dislike clothing items. Data is stored in MongoDB.

### Functionality

- `POST /signup` creates a user account.
- `POST /signin` authenticates a user and returns a JWT.
- `GET /users/me` returns the authenticated user's profile.
- `PATCH /users/me` updates the authenticated user's profile.
- `GET /items` returns clothing items.
- `POST /items` creates a clothing item for the authenticated user.
- `DELETE /items/:itemId` deletes an item owned by the authenticated user.
- `PUT /items/:itemId/likes` and `DELETE /items/:itemId/likes` add or remove the authenticated user's like.
- Request bodies and item IDs are validated; errors are returned through centralized error handling.

## Technologies and Techniques

- **Node.js** provides the JavaScript runtime for the server.
- **Express** handles HTTP requests, JSON parsing, routing, and response status codes.
- **MongoDB** stores application data locally in the `wtwr_db` database.
- **Mongoose** defines schemas, validates user data, and provides database queries.
- **Validator** checks that avatar values are valid URLs.
- The project uses a **controller and router structure**: routes map URLs to controller functions, while controllers contain request and database logic.
- Database operations use **asynchronous Promise-based queries** with `.then()` and `.catch()`.
- **Nodemon** automatically restarts the server during development.
- **ESLint** checks the code for style and quality issues.

## Running the Project

`npm run start` — to launch the server

`npm run dev` — to launch the server with the hot reload feature

### Testing

Before committing your code, make sure you edit the file `sprint.txt` in the root folder. The file `sprint.txt` should contain the number of the sprint you're currently working on. For ex. 12
