# Realtime Chat Application using Angular and Supabase

Student Name: Putri Nursyazwani binti Mohd Amrun
Student ID: 2024236172
Group: T5CDCS2703B
Course: ICT602  
Lecturer: Sir Muhammad Atif bin Ramlan

---

## Project Overview
This project is a Realtime Chat Application developed using Angular as the frontend framework and Supabase as the backend service. The application allows users to authenticate using Google Sign-In and send chat messages that are displayed immediately on the user interface. All messages are stored in the Supabase database for persistence and backend verification.

The project was developed as part of an individual lab assignment to demonstrate understanding of frontend development, backend-as-a-service integration, authentication mechanisms, and realtime-style message handling.

---

## Objectives
The objectives of this project are:
- To develop a functional chat application using Angular.
- To implement Google authentication for secure user login.
- To store chat messages in a backend database using Supabase.
- To demonstrate understanding of frontend and backend integration.
- To document the project clearly using GitHub and README documentation.

---

## System Architecture
The system consists of two main components:
1. Frontend Application  
   - Built using Angular.
   - Provides the user interface for login and chat interaction.
   - Handles user input and displays messages on the screen.

2. Backend Services  
   - Supabase is used as the backend-as-a-service platform.
   - Supabase Authentication manages Google OAuth login.
   - Supabase Database (PostgreSQL) stores chat messages.

The frontend communicates with Supabase using the Supabase JavaScript client library.

---

## Features Implemented
- Google Sign-In Authentication using Supabase Auth.
- Chat interface with message input and send button.
- Immediate display of messages on the user interface after sending.
- Persistent storage of messages in Supabase database.
- Secure use of public anon API key for frontend access.

---

## Technologies Used
- Angular  
- Supabase  
- TypeScript  
- HTML  
- CSS  
- Node.js  
- npm  

---

## Installation and Running the Project
To run this project locally, follow these steps:

Clone the GitHub repository to your local machine.  
Install the required dependencies using npm.  
Start the Angular development server.  
Open the application in a web browser.

Commands used:
- npm install  
- ng serve  

The application can be accessed at:
http://localhost:4200

---

## Supabase Configuration
Supabase is used to handle authentication and database services.

- Google OAuth authentication is enabled using Supabase Auth.
- User login details are stored in the Supabase authentication system.
- Chat messages are stored in the messages table in the Supabase database.
- The public anon key is used for frontend integration, following Supabase security guidelines.

---

## Challenges and Learning Outcome
During the development of this project, several challenges were encountered, particularly in configuring Angular standalone components, resolving module import errors, and setting up Google authentication using Supabase. Debugging these issues required careful understanding of Angular component structure and Supabase configuration.

Through this project, valuable learning outcomes were achieved, including improved understanding of frontend-backend communication, authentication flow, asynchronous API handling, and proper project documentation using GitHub. The project strengthened practical skills in building modern web applications.

---

## GitHub Repository
https://github.com/pnursyazwani/realtime-chat-app-angular-supabase

---

## Conclusion
In conclusion, this project successfully demonstrates the development of a realtime chat application using Angular and Supabase. The application meets all lab requirements by implementing authentication, chat functionality, and database storage. This project provides a solid foundation for understanding full-stack web application development.

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

git add README.md
git commit -m "Add complete README documentation"
git push



For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
