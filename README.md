Project Management API

A RESTful API for managing projects with Node.js, Express, and MongoDB.

  Technologies

- Node.js
- Express
- MongoDB with Mongoose ODM
- Dotenv for environment variables

  Setup Instructions

 Prerequisites
- Node.js 18 or higher
- MongoDB installed locally or MongoDB Atlas account
- npm or yarn
 Installation

1. Clone the repository
```bash
git clone https://github.com/ademon04/project-management-api.git
cd project-management-api
Install dependencies

bash
npm install
Create environment variables file

bash
cp .env.example .env
Configure your .env file

env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/project-management
Start the server

bash
npm run dev
# or
npm start
The server will run on http://localhost:3000

API Documentation
Project Object Structure
json
{
  "id": "ObjectId (MongoDB)",
  "name": "string (required)",
  "clientName": "string (required)",
  "status": "active | on_hold | completed",
  "startDate": "ISO date (required)",
  "endDate": "ISO date (optional)",
  "priority": "low | medium | high (default: medium)",
  "createdAt": "ISO date (auto-generated)",
  "updatedAt": "ISO date (auto-generated)",
  "deletedAt": "ISO date or null (soft delete)"
}
Endpoints
Create Project
POST /projects

Request body:

json
{
  "name": "Project Name",
  "clientName": "Client Name",
  "startDate": "2024-01-15",
  "endDate": "2024-12-31",
  "status": "active",
  "priority": "high"
}
Validation rules:

name, clientName, startDate are required

status must be one of: active, on_hold, completed

endDate cannot be before startDate

priority must be one of: low, medium, high

Response: 201 Created with the created project

List Projects
GET /projects

Query parameters (all optional):

status: Filter by status (active, on_hold, completed)

search: Search in project name or client name (case insensitive)

sort: Sort by createdAt or startDate (use - for descending)

Examples:

text
GET /projects?status=active
GET /projects?search=client
GET /projects?sort=-createdAt
GET /projects?status=active&search=web&sort=startDate
Response: 200 OK with array of projects (excludes soft-deleted)

Get Project by ID
GET /projects/:id

Response:

200 OK with project if found

404 Not Found if project doesn't exist

Update Project Status
PATCH /projects/:id/status

Request body:

json
{
  "status": "on_hold"
}
Valid state transitions:

active → on_hold, completed

on_hold → active, completed

completed → no transitions allowed

Response:

200 OK with updated project

400 Bad Request if transition is invalid

Delete Project (Soft Delete)
DELETE /projects/:id

Response: 200 OK with the deleted project (deletedAt field set to current date)

Note: Soft-deleted projects are excluded from all list operations but remain in the database.

Data Model
javascript
const projectSchema = {
  name: { type: String, required: true },
  clientName: { type: String, required: true },
  status: { 
    type: String, 
    enum: ['active', 'on_hold', 'completed'],
    default: 'active'
  },
  startDate: { type: Date, required: true },
  endDate: { 
    type: Date,
    validate: {
      validator: function(value) {
        return !value || value >= this.startDate;
      },
      message: 'End date must be after start date'
    }
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium'
  },
  deletedAt: { type: Date, default: null }
}, {
  timestamps: true
};
Error Handling
All errors follow a consistent format:

json
{
  "success": false,
  "message": "Error description"
}
HTTP status codes used:

200: Success

201: Created

400: Bad Request (validation errors)

404: Not Found

409: Conflict (invalid state transition)

Assumptions and Trade-offs
MongoDB ObjectId is used as the project identifier instead of UUID for simplicity and better performance with MongoDB indexes.

Priority field was added as an extra field to demonstrate additional project categorization beyond the basic requirements.

Soft delete implemented with deletedAt flag rather than hard delete to maintain data integrity and enable potential recovery.

Case-insensitive search using regex for better user experience.

Indexes created on frequently queried fields (status, createdAt, deletedAt) for performance optimization.

AI Tools Disclosure
Tools used: ChatGPT

Purpose:

Code structure guidance and best practices

Debugging assistance for connection issues and errors

Implementation of filtering and sorting logic

Validation rules and state transition logic

Modifications: All AI suggestions were reviewed, adapted to the specific project context, and tested before implementation.

AI Tools Disclosure

- Tools used: ChatGPT,

-   What I used it for**:
  - Initial project structure guidance
  - Debugging help when I got stuck with MongoDB connection errors
  - Understanding how to implement filters and search
  - Reviewing my code for potential issues

-   What I modified/rejected**:
  - I wrote all the core logic myself and used AI to check if I was on the right track
  - Some AI suggestions were too complex, so I simplified them
  - I tested every piece of code before adding it to the project
  - The final code reflects my decisions, not just AI suggestions

-   What I fully understand**:
  - How the MVC structure works (routes, controllers, services)
  - The MongoDB schema and validations
  - State transition logic and why certain transitions are blocked
  - How soft delete works and why it's useful
  - The filtering and search implementation

-   What I partially understood at first**:
  - Some async/await patterns (now clear after practice)
  - MongoDB connection issues (learned through debugging)
  - Query parameter parsing (understood after implementation)

I can explain every line of code in this project. AI helped me learn faster and debug issues, but the final code is mine.
Project Structure
text
project-management-api/
├── src/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   └── project.controller.js
│   ├── models/
│   │   └── project.model.js
│   ├── routes/
│   │   └── project.routes.js
│   ├── services/
│   │   └── project.service.js
│   ├── app.js
│   └── server.js
├── .env
├── .env.example
├── .gitignore
├── package.json
└── README.md
Author
GitHub: ademon04
