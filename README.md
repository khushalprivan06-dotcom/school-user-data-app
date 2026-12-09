# Sunrise Academy — School User Data Portal

A responsive React and Vite application for managing and viewing Sunrise Academy demo student records. It uses a static JSON dataset and client-side role-based routing; no backend server or database is required.

## Run locally

```sh
npm install
npm run dev
```

Run the production build with:

```sh
npm run build
```

The GitHub Actions workflow deploys to GitHub Pages after pushes to `main` once the repository's Pages source is set to GitHub Actions.

## Application routes

- `/` — Sign in
- `/admin` — Admin overview and enrollment breakdown
- `/admin/students` — Searchable, filterable, paginated student directory with CSV export
- `/student` — Signed-in student's profile and academic information

## Demo data

`src/data/users.json` contains fictional demo records and bcrypt password hashes. Do not add real student records, production credentials, or other sensitive information to this frontend-only project. Demo passwords are intentionally not documented in this public README.

## Security limitation

This is a frontend-only demonstration. The JSON file and hashes are shipped to browsers, and client-side route guards do not protect private information. Do not use this implementation for real student data or production authentication; that requires trusted server-side identity and authorization.
