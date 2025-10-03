# Skill Connect

Skill Connect is a web application that connects professionals based on their skills and interests. It allows users to create profiles, find matches based on complementary skills, connect with other professionals, and communicate through a messaging system.

## Features

- **User Authentication**: Register and login functionality with secure local storage
- **Profile Management**: Create and edit user profiles with personal information, skills, and interests
- **Skill Matching**: Find other professionals based on complementary skills
- **Connections**: Manage your professional network with connection requests
- **Messaging**: Communicate with your connections through a real-time messaging interface
- **Responsive Design**: Fully responsive interface that works on desktop, tablet, and mobile devices

## Technologies Used

- HTML5
- CSS3 (with CSS variables for theming)
- JavaScript (ES6+)
- Local Storage for data persistence
- FontAwesome for icons
- Google Fonts (Poppins)

## Project Structure

```
skill-connect/
├── css/
│   └── styles.css          # Main stylesheet
├── js/
│   └── main.js             # Main JavaScript file
├── images/                 # Image assets
├── index.html             # Home page
├── login.html             # Login page
├── register.html          # Registration page
├── profile.html           # User profile page
├── skill-matching.html    # Skill matching page
├── connections.html       # Connections management page
├── messages.html          # Messaging interface
├── 404.html               # Not found page
└── README.md              # Project documentation
```

## Setup and Installation

1. Clone or download the repository
2. Open the project folder in your code editor
3. Launch the application by opening `index.html` in a web browser

## Usage

### Authentication

- Register a new account with your email, password, and personal information
- Login with your email and password
- Your session will be maintained until you log out

### Profile

- View and edit your profile information
- Add or remove skills and interests
- Update your personal details

### Skill Matching

- Browse potential connections based on complementary skills
- Filter matches by skill categories
- Send connection requests to users you'd like to connect with

### Connections

- View your established connections
- Manage incoming connection requests
- Remove connections from your network

### Messaging

- Chat with your connections
- View conversation history
- Send and receive messages in real-time

## Demo Data

The application includes demo data for testing purposes. This includes:

- Sample user profiles
- Pre-populated skill matches
- Example connections
- Sample message conversations

## Future Enhancements

- Backend integration with a real database
- User authentication with JWT
- Real-time messaging with WebSockets
- Email notifications
- Advanced skill matching algorithms
- Profile recommendations
- Public API for third-party integrations

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Contact

For questions or feedback, please contact info@skillconnect.com
