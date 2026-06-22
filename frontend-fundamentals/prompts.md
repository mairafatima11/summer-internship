# Frontend Fundamentals Assignment - Prompts Log

## Overview

This document records the major prompts used during the development of the Frontend Fundamentals assignment, including project setup, routing, form validation, code quality configuration, and testing.

---

## Project Setup

### Prompt

Set up a React application using Vite and organize the project structure.

### Outcome

* Created React + Vite project
* Organized folders into `components`, `pages`, `layouts`, and `utils`
* Installed required dependencies

---

## Layout and Navigation

### Prompt

Create a shared layout containing a Navbar, main content area, and Footer.

### Outcome

* Created `Layout.jsx`
* Added `Navbar.jsx` and `Footer.jsx`
* Used React Router `Outlet` for page rendering

### Prompt

Create a navigation bar using React Router.

### Outcome

* Added navigation links for Home, About, and Contact
* Implemented active link styling with `NavLink`
* Added accessibility attributes

### Prompt

Create a footer component with a dynamic copyright year.

### Outcome

* Created reusable footer component
* Displays current year dynamically
* Includes project attribution text

---

## Routing

### Prompt

Configure React Router for a single page application.

### Outcome

* Added routes:

  * `/`
  * `/about`
  * `/contact`
* Wrapped routes with shared layout
* Configured `BrowserRouter`

---

## Pages

### Prompt

Create Home, About, and Contact pages.

### Outcome

* Implemented `Home.jsx`
* Implemented `About.jsx`
* Implemented `Contact.jsx`
* Connected all pages through routing

---

## Contact Form

### Prompt

Build a contact form with client-side validation.

### Outcome

* Added fields for name, email, and message
* Implemented validation rules
* Displayed validation errors
* Added success message after valid submission
* Reset form after successful submission

### Validation Rules

* Name: required
* Email: required and valid format
* Message: required

---

## ESLint and Prettier

### Prompt

Configure ESLint and Prettier for code quality and formatting.

### Outcome

* Configured ESLint
* Configured Prettier
* Added formatting and linting scripts to `package.json`
* Verified project passes lint checks

---

## Unit Testing

### Prompt

Configure Vitest and React Testing Library.

### Outcome

* Created `vitest.config.js`
* Configured jsdom environment
* Added testing dependencies

### Prompt

Write unit tests for ContactForm.

### Outcome

* Created `ContactForm.test.jsx`
* Added 8 test cases covering rendering, validation, accessibility, and submission behavior

### Prompt

Write unit tests for Navbar.

### Outcome

* Created `Navbar.test.jsx`
* Added 7 test cases covering navigation links, accessibility, and structure

### Prompt

Write unit tests for Footer.

### Outcome

* Created `Footer.test.jsx`
* Added 7 test cases covering rendering, content, styling, and dynamic year display

---

## Final Verification

### Prompt

Run project checks and verify functionality.

### Outcome

* Verified routing works correctly
* Verified form validation works correctly
* Verified ESLint passes
* Verified Prettier formatting
* Verified all tests pass

### Test Summary

* ContactForm: 8 tests
* Navbar: 7 tests
* Footer: 7 tests
* Total: 22 passing tests

---

## Project Structure

```text
src/
├── components/
│   ├── ContactForm.jsx
│   ├── Footer.jsx
│   ├── Navbar.jsx
│   └── __tests__/
│       ├── ContactForm.test.jsx
│       ├── Footer.test.jsx
│       └── Navbar.test.jsx
├── layouts/
│   └── Layout.jsx
├── pages/
│   ├── Home.jsx
│   ├── About.jsx
│   └── Contact.jsx
├── utils/
│   └── validateContactForm.js
├── App.jsx
└── main.jsx
```

---

## Commands Used

```bash
npm run dev
npm run build
npm run lint
npm run lint:fix
npm run format
npm run format:check
npm test
npm run test:coverage
```
Submission prepared for Week 1.