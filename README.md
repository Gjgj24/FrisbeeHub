# FrisbeeHub

A web platform for organizing frisbee training sessions, with an Arabic (right-to-left) interface. Captains publish sessions, players join them, and the data is stored in the cloud.

**Live demo:** https://gjgj24.github.io/FrisbeeHub/

> Demo project: please do not enter real personal data when testing it.

## Screenshots

| Login | Captain panel | Session cards |
|---|---|---|
| ![Login page](<img width="986" height="557" alt="login png" src="https://github.com/user-attachments/assets/b1576b0a-25ef-445c-9723-ecf58de9c2eb" />
) | ![Captain panel](<img width="622" height="571" alt="captain-panel png" src="https://github.com/user-attachments/assets/4857fa89-2dae-4a4e-83bd-bf9c8360666e" />
) | ![Training session cards](<img width="437" height="472" alt="session-card png" src="https://github.com/user-attachments/assets/dc054cda-e46f-4188-90d1-5599b84f792c" />
) |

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
# FrisbeeHub Registration & Attendance Dashboard

An interactive Power BI dashboard analyzing game activity, player registrations, attendance rates, and monthly trends using the FrisbeeHub sample dataset.

[dashboard.png.png]

## Key Metrics
| Metric | Value |
| --- | --- |
| Total Games | 161 |
| Total Registrations | 1,437 |
| Overall Attendance Rate | 83.28% |

## Key Insights
- **Riyadh Field** leads in total registrations across all locations.
- **Jeddah Field** achieves the highest attendance rate, while overall attendance stands at **83.28%** across **161** games.
- **Khobar Park** ranks lowest in both total registrations and attendance rate.
- Registrations peak in **May** and **July**, with noticeable dips in **June** and **September**.

## Tools & Workflow
- **Power BI Desktop**: Interactive dashboard design, KPI cards, column/line charts, and `location`/`country` slicers.
- **Power Query**: Data cleaning and standardization (trimming, capitalization, date/time conversion).
- **Data Modeling & DAX**: Connected relational tables (`games`, `registrations`, `team_players`, `teams`, `users`) and built custom measures (`Total Registration`, `Games Count`, `Attendance Rate`).

## Files
- `FrisbeeHub_Dashboard.pbix` — Power BI Desktop report file
- `dashboard.png.png` — Dashboard overview screenshot

