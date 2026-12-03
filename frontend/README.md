# UAES Student Voice: Frontend

Next.js frontend for the anonymous SUG feedback survey. It has two parts: the public survey that students fill in, and a password-protected admin page for reading the responses.

## Tech stack

- Next.js (App Router) with TypeScript
- Tailwind CSS
- `next/image` for the logo and campus photo

## Project structure

```
frontend/
├── app/
│   ├── page.tsx                 survey page (header, hero, form, footer)
│   └── admin/
│       ├── login/page.tsx       admin login
│       └── page.tsx             admin dashboard
├── components/survey/
│   ├── SurveyForm.tsx           4-page form, progress bar, submit
│   ├── RatingScale.tsx          1 to 10 rating buttons
│   └── ChoiceGroup.tsx          single-choice buttons
├── lib/
│   ├── surveyConfig.ts          survey questions, options and page grouping
│   ├── surveyApi.ts             submits the survey to the backend
│   ├── adminApi.ts              admin login, list, delete, token handling
│   └── questions.ts             question labels and answer formatting for the admin page
├── types/feedback.ts            TypeScript types matching the backend response
└── public/images/
    ├── uaes-logo.jpg
    └── campus-gate.jpg
```

## Setup

You need Node.js and a running backend (see `backend/README.md`).

```
cd frontend
npm install
```

Create `frontend/.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Start the development server:

```
npm run dev
```

- Survey: http://localhost:3000
- Admin login: http://localhost:3000/admin/login

Production build:

```
npm run build
npm start
```

`NEXT_PUBLIC_API_URL` is read when the app is built, so rebuild after changing it.

## The survey page

- 20 questions across 4 pages (5 per page), with a progress bar and Previous / Next buttons.
- Question types: 1 to 10 rating, single-choice buttons, and written answers.
- All questions are optional. Clicking a selected rating or choice again clears it.
- All answers are kept in one place in the browser, and a single request is sent when the student presses Submit on the last page.
- At least one answer is needed to submit. Errors from the backend are shown in plain language, including the "too many submissions" limit.
- After a successful submission, a thank-you message replaces the form.

## The admin page

- `/admin/login` takes the admin username and password set up in the backend.
- `/admin` shows responses in a table (20 per page) with the submission time, overall rating, whether expectations were met, and the area falling short.
- **View** opens a response with every answer, grouped by section. Skipped questions show as "Skipped".
- **Delete this response** removes it permanently, after a confirmation.
- The login token is kept in `sessionStorage`, so it is cleared when the tab closes. If the token expires or is rejected, the admin is sent back to the login page.
- The admin pages are not linked from the survey page. Open `/admin/login` directly.

## Changing the questions

The survey and the admin page both read the question list, so keep them in step with the backend:

1. `lib/surveyConfig.ts`: the question text, type, options and which page each question is on. The `value` of every option must match the backend's allowed values exactly.
2. `lib/questions.ts`: the labels shown in the admin view, and display names for choice values.
3. `types/feedback.ts`: the field list, if you add or remove a question.
4. The backend model and schema (see `backend/README.md`).

## Images

Place the images in `public/images/` with these names:

- `uaes-logo.jpg`: the header logo
- `campus-gate.jpg`: the hero background photo

They are imported in `app/page.tsx`. If your project uses a `src` folder, change the import paths to `../../public/images/...`.

## Things to know

- Cache Components is enabled in this project, so random or time-based values (such as `crypto.randomUUID()` or `Date.now()`) cannot be created while a component renders. Create them inside an event handler or `useEffect` instead.
- The page title and description are set in the `metadata` object in `app/layout.tsx`.
- The backend must list this frontend's address in its CORS `allow_origins`, locally (`http://localhost:3000`) and when deployed.

## Deployment

1. Set `NEXT_PUBLIC_API_URL` on your host to the deployed backend address.
2. Build and deploy the frontend.
3. Add the deployed frontend address to `allow_origins` in the backend's `app/main.py`.
4. Test a survey submission and an admin login on the live site.