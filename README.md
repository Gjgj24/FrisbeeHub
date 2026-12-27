# FrisbeeHub

A web platform for organizing frisbee training sessions, with an Arabic (right-to-left) interface. Captains publish sessions, players join them, and the data is stored in the cloud.

**Live demo:** https://gjgj24.github.io/FrisbeeHub/

> Demo project: please do not enter real personal data when testing it.

## Screenshots

| Login | Captain panel | Session cards |
|---|---|---|
| ![Login page](screenshots/login.png) | ![Captain panel](screenshots/captain-panel.png) | ![Training session cards](screenshots/session-card.png) |

## Features

- Sign up and log in with email and password
- Captain panel for publishing a training session: day, field name, time and captain name
- A confirmation message after a session is published
- Session cards with a Join button for players
- A cancel button on each session card
- Data stored in Cloud Firestore

## Built with

- HTML, CSS and JavaScript
- Firebase Cloud Firestore
- GitHub Pages

## Data

The database has three collections: `users`, `teams` and `games`.

## Analytics (in progress)

A Power BI dashboard on a synthetic dataset that mirrors the structure above, using Power Query, a star-schema model and DAX measures.

## Author

**Ghadeer Ahmed**
Information Technology and Computing student, Arab Open University (expected graduation 2027)
GitHub: [@gjgj24](https://github.com/gjgj24)
