# Notes — Real-Time Collaborative Notes Application

Notes is a full-stack real-time note-taking application that enables users to create, edit, and collaborate on notes instantly. The system is designed with a modern architecture focused on performance, scalability, and clean user experience.

This project demonstrates a collaborative editing environment similar to Google Docs, where multiple users can interact with the same note in real time.

## Features

- JWT-based authentication (Register / Login)
- Full Notes CRUD (Create, Read, Update, Delete)
- Real-time editing using Socket.IO
- Multi-user collaboration
- Cursor position tracking
- Online users presence indicator
- Comment system per note
- Debounced updates for performance optimization
- Clean, modern and responsive UI

## Technology Stack

Frontend:
- Next.js (App Router)
- React
- Tailwind CSS
- Axios

Backend:
- Node.js
- Express.js
- MongoDB
- Mongoose
- Socket.IO
- JSON Web Token (JWT)

## Architecture

The project follows a layered architecture:

- Controllers — handle incoming HTTP requests
- Services — contain business logic
- Models — define database schemas
- Routes — define API endpoints
- Sockets — manage real-time communication

## Project Structure

realtime-notes-app/
│
├── client/
│   ├── app/
│   ├── components/
│   └── lib/
│
├── server/
│   ├── controllers/
│   ├── services/
│   ├── routes/
│   ├── sockets/
│   └── models/
│
└── README.md

## Installation

Clone the repository:

git clone https://github.com/20040608/realtime-notes-app.git
cd realtime-notes-app

Backend setup:

cd server
npm install

Create a .env file:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

Run backend:

npm run dev

Frontend setup:

cd client
npm install
npm run dev

Frontend runs on:
http://localhost:3000

Backend runs on:
http://localhost:5000

## API Endpoints

Authentication:
POST /api/auth/register
POST /api/auth/login

Notes:
GET    /api/notes
POST   /api/notes
GET    /api/notes/:id
PUT    /api/notes/:id
DELETE /api/notes/:id

Comments:
GET  /api/notes/:id/comments
POST /api/notes/:id/comments

## Real-Time Events

Socket.IO events used in the system:

note:join
note:leave
note:update
note:cursor
note:presence
comment:create

## Authentication

- JWT-based authentication
- Protected API routes via middleware
- Token stored on client side
- User identity propagated to socket connections

## Performance Considerations

- Debounced updates to reduce server load
- Efficient WebSocket communication
- Optimized React rendering
- Separation of concerns across layers

## UI/UX

- Light modern design
- Clean and minimal layout
- Focus on readability and usability
- Responsive interface

## Future Improvements

- Dark mode
- User avatars
- Note sharing with permissions
- Markdown support
- File attachments
- Production deployment

## Deployment

Suggested stack:

Frontend: Vercel  
Backend: Render or Railway  
Database: MongoDB Atlas  

## Author

Sherkhon

## License

MIT License