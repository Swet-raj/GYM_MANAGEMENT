# Gym Management System - MERN Stack

A modern, full-stack Gym Management System built with the MERN stack (MongoDB, Express, React, Node.js).

## Features

- **User Authentication**: JWT-based login and registration
- **Gym Management**: Create, read, update, and delete gym locations
- **Member Management**: Manage gym members with different membership types
- **Trainer Management**: Manage trainers and their specializations
- **Payment Management**: Track member payments and billing status
- **Search & Filter**: Quick search functionality for members, trainers, and payments

## Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **React Router** - Client-side routing
- **Axios** - HTTP client

## Project Structure

```
gym-management-mern/
├── server/
│   ├── models/              # MongoDB schema models
│   ├── routes/              # API routes
│   ├── controllers/         # Request handlers
│   ├── middleware/          # Authentication, error handling
│   ├── server.js            # Express app entry point
│   ├── .env                 # Environment variables
│   └── package.json
│
└── client/
    ├── src/
    │   ├── components/      # Reusable React components
    │   ├── pages/           # Page components
    │   ├── utils/           # API client setup
    │   ├── App.jsx          # Main App component
    │   └── main.jsx         # React entry point
    ├── public/              # Static files
    ├── index.html
    ├── vite.config.js
    └── package.json
```

## Getting Started

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

#### Backend Setup
```bash
cd server
npm install
```

Create a `.env` file in the server directory:
```
MONGODB_URI=mongodb://localhost:27017/gym-management
JWT_SECRET=your_secret_key_here
PORT=5000
NODE_ENV=development
```

Start the server:
```bash
npm run dev
```

#### Frontend Setup
```bash
cd client
npm install
```

Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## API Endpoints

### Users
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user

### Gyms
- `GET /api/gyms` - Get all gyms
- `GET /api/gyms/:id` - Get gym by ID
- `POST /api/gyms` - Create gym (auth required)
- `PUT /api/gyms/:id` - Update gym (auth required)
- `DELETE /api/gyms/:id` - Delete gym (auth required)

### Members
- `GET /api/members` - Get all members
- `GET /api/members/:id` - Get member by ID
- `GET /api/members?search=query` - Search members
- `POST /api/members` - Create member (auth required)
- `PUT /api/members/:id` - Update member (auth required)
- `DELETE /api/members/:id` - Delete member (auth required)

### Trainers
- `GET /api/trainers` - Get all trainers
- `GET /api/trainers/:id` - Get trainer by ID
- `GET /api/trainers?search=query` - Search trainers
- `POST /api/trainers` - Create trainer (auth required)
- `PUT /api/trainers/:id` - Update trainer (auth required)
- `DELETE /api/trainers/:id` - Delete trainer (auth required)

### Payments
- `GET /api/payments` - Get all payments
- `GET /api/payments/:id` - Get payment by ID
- `GET /api/payments?search=query` - Search payments
- `POST /api/payments` - Create payment (auth required)
- `PUT /api/payments/:id` - Update payment (auth required)
- `DELETE /api/payments/:id` - Delete payment (auth required)

## Usage

1. **Register**: Create a new user account
2. **Login**: Authenticate with your credentials
3. **Manage Gyms**: Add and manage gym locations
4. **Manage Members**: Add members and assign them to gyms
5. **Manage Trainers**: Add trainers with their specializations
6. **Track Payments**: Record and track member payments

## Features

- Responsive design that works on desktop and mobile
- Real-time form validation
- Search functionality for quick lookups
- Membership types: Basic, Premium, Platinum
- Payment status tracking: Pending, Paid
- Member status: Active, Inactive
- Trainer status: Active, Inactive

## Environment Variables

### Server (.env)
```
MONGODB_URI=mongodb://localhost:27017/gym-management
JWT_SECRET=your_secret_key_here
PORT=5000
NODE_ENV=development
```

## Scripts

### Backend
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon

### Frontend
- `npm run dev` - Start development server with Vite
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Database Models

### User
- Email
- Password (hashed)
- Role (admin/user)

### Gym
- Name
- Location
- Phone
- Email
- Address
- Manager

### Member
- First Name
- Last Name
- Email
- Phone
- Address
- Date of Birth
- Gym (reference)
- Membership Type
- Status (active/inactive)

### Trainer
- First Name
- Last Name
- Email
- Phone
- Specialization
- Gym (reference)
- Fee
- Status (active/inactive)

### Payment
- Member (reference)
- Gym (reference)
- Amount
- Month
- Year
- Payment Date
- Status (pending/paid)

## Security

- Passwords are hashed using bcryptjs
- JWT tokens are used for authentication
- Protected routes require valid tokens
- Input validation on both frontend and backend

## Future Enhancements

- Email notifications for payment reminders
- Membership expiration tracking
- Attendance tracking
- Dashboard with analytics
- Member reviews and ratings
- Package management and pricing tiers
- File uploads for member documents
- SMS/Email notifications

## License

This project is licensed under the MIT License.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

For support, please open an issue in the repository.
