# User API
This is a simple backend project I built using Node.js and Express. It performs basic CRUD operations (Create, Read, Update, Delete) on user data stored in a JSON file.

I made this project while learning backend development to understand how REST APIs actually work and how data can be handled on the server side

## What it can do
* Get all users
* Get a specific user by ID
* Add a new user
* Update user details
* Delete a user

## Tech used
* Node.js
* Express.js
* File System (fs module)

## How to run it
1. Clone this repo
2. Open the folder in terminal
3. Run:
   npm install
4. Start the server:
   node index.js
5. Open in browser or Postman:
   http://localhost:8000

## API routes
* GET `/api/users` → get all users
* GET `/users/:id` → get user by id
* POST `/api/users` → add new user
* PATCH `/api/users/:id` → update user
* DELETE `/api/user/:id` → delete user

## Notes
* Data is stored in a JSON file, not a database
* Every change rewrites the file
* This is just for learning, not production use


## What I learned
* How REST APIs work
* How to use Express routes
* Difference between GET, POST, PATCH, DELETE
* Basic file handling using fs

## Next steps
I plan to:
* Connect this to MongoDB
* Add better validation
* Improve structure using routers


Made by Aanchal
