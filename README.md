# CampusFlow LMS
A starter Learning Management System built with HTML, CSS, vanilla JavaScript and Node.js/Express.

## Included modules
Student, faculty and admin demo login; course enrollment; course materials; assignment creation and deadline-based submission; scheduled objective exam scoring; attendance; marks and grades; SGPA/CGPA calculation; notifications; notices; academic calendar; project links; feedback; fee records; role-based API access.

## Run locally
1. Install Node.js 20 or later.
2. Extract this ZIP and open a terminal in the project folder.
3. Run `npm install`.
4. Run `npm test` to execute validation tests.
5. Run `npm start`.
6. Visit `http://localhost:3000`.

## Demo accounts
- Student: `student@lms.demo` / `Student@123`
- Faculty: `faculty@lms.demo` / `Faculty@123`
- Admin: `admin@lms.demo` / `Admin@123`

## Render deployment
Push to GitHub, create a Render Web Service, use build command `npm install` and start command `npm start`.

## Important limitations before public/real-college deployment
This is an academic prototype. It persists data in `data/db.json`; cloud filesystems can be ephemeral, so configure persistent storage or migrate to PostgreSQL before relying on stored records. Demo passwords are plain text and must be replaced with password hashing and secure sessions. Add HTTPS, CSRF protection, rate limiting, backups, audit logs, stricter data ownership checks, real file uploads/storage and institutional grade rules before production. Assignment submission currently accepts text/URL, not binary file uploads. Payment status is displayed but no payment gateway is connected. SGPA/CGPA helper uses credit-weighted grade points; confirm the exact formula and grade scale with your institution.
