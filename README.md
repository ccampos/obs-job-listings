# Job Details (Observables Version)

An Angular standalone demo application that fetches job IDs and details from the [Hacker News API](https://github.com/HackerNews/API) using **Observables** and `HttpClient`.
It displays a list of job posts with **title**, **author (by)**, and **posting date**, demonstrating reactive programming with Angular’s modern standalone setup.

---

## Features
- Fetches job IDs from the Hacker News `/jobstories` endpoint
- Retrieves details for each job from the `/item/{id}` endpoint
- Uses Angular **HttpClient** with **RxJS Observables**
- Displays title, poster username, and formatted date
- Supports loading more jobs incrementally
- Built with Angular standalone configuration (no `NgModule`)
- Deployed on Firebase Hosting

---

## Tech Stack
- Angular (standalone APIs)
- TypeScript
- RxJS Observables
- Angular HttpClient
- Firebase Hosting

---

## Live Demo
👉 [View the app here](https://job-details-8f524.web.app)

---

## Related Repository
- Promise-based version: [Job Details (Promises)](https://github.com/ccampos/job-details)

---

## Credits
Completed by **Claudio Campos** — [claudiocampos.com](https://claudiocampos.com)
