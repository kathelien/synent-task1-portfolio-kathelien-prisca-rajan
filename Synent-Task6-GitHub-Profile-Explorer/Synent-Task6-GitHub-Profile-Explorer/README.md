# DevExplorer – GitHub Profile Explorer

## Project Overview

DevExplorer is a web-based GitHub Profile Explorer that allows users to search for GitHub developers and explore their public profile information and repositories.

The application uses the GitHub REST API to fetch and display real-time data dynamically.

## Features

- Search GitHub profiles using a username.
- Display profile picture, name, bio and location.
- Show public repository count.
- Display followers and following statistics.
- Explore public repositories.
- View repository programming languages, stars and forks.
- Loading animation while fetching API data.
- Error handling for invalid usernames and API failures.
- Responsive design for desktop and mobile devices.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- JavaScript Fetch API
- GitHub REST API

## API Integration

The project uses the GitHub REST API.

**Profile API:**
`https://api.github.com/users/{username}`

**Repositories API:**
`https://api.github.com/users/{username}/repos`

No API key is required for basic public profile access.

## How to Run

1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` using Live Server.
4. Enter a GitHub username in the search box.
5. Click Search Profile to explore the developer information.

## Project Structure

```text
Synent-Task6-GitHub-Profile-Explorer/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## Testing

Use `octocat` as a sample GitHub username to test the application.

## Purpose

This project was developed as part of the Synent Technologies Web Development Internship Program to demonstrate API integration, asynchronous JavaScript, dynamic data rendering, loading states and error handling.

---

**Developed using HTML, CSS and JavaScript.**
