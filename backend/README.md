# UAES Student Voice: Backend

FastAPI backend for the anonymous SUG feedback survey. Students submit answers without logging in; a single admin logs in with a password to read and delete responses.

## Tech stack

- FastAPI with Uvicorn
- SQLAlchemy 2.x (`Mapped` / `mapped_column` style) with PostgreSQL
- Pydantic v2 and pydantic-settings
- python-jose (JWT) and passlib with argon2 (admin password hashing)
- python-multipart (needed for the login form)

## Project structure

```
backend/
├── app/
│   ├── core/
│   │   ├── config.py        settings read from .env
│   │   ├── database.py      engine, session, Base, get_db
│   │   ├── security.py      admin login, token creation and checking
│   │   └── rate_limit.py    in-memory rate limiter
│   ├── crud/feedback.py     database functions
│   ├── models/feedback.py   SQLAlchemy model and answer enums
│   ├── routers/feedback.py  public and admin routes
│   ├── schemas/feedback.py  Pydantic request and response schemas
│   └── main.py              app, CORS, router registration, table creation
├── requirements.txt
└── .env
```

## Setup

You need a recent Python 3 (3.10 or newer is recommended) and a PostgreSQL database.

```
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

`requirements.txt`:

```
fastapi==0.143.0
uvicorn==0.52.4
SQLAlchemy==2.1.4
pydantic-settings==2.15.0
python-jose==3.5.0
passlib==1.7.4
argon2-cffi==25.1.0
python-multipart==0.0.32
```

PostgreSQL also needs a driver. If it is not installed yet, run `pip install psycopg2-binary`, then add its pinned line (from `pip freeze`) to `requirements.txt`.

## Environment variables

Create `backend/.env`:

```
DATABASE_URL=postgresql://user:password@localhost:5432/your_db
SECRET_KEY=put-a-long-random-string-here
ADMIN_USERNAME=your-admin-name
ADMIN_PASSWORD_HASH='paste-the-hash-here'
```

Two more settings have defaults in `app/core/config.py`: `ALGORITHM` (`HS256`) and `ACCESS_TOKEN_EXPIRE_MINUTES` (`30`). Add them to `.env` to change them.

**Generate the secret key:**

```
python -c "import secrets; print(secrets.token_urlsafe(32))"
```

**Generate the admin password hash** (run once, with your chosen password):

```
python -c "from passlib.context import CryptContext; print(CryptContext(schemes=['argon2']).hash('your-chosen-password'))"
```

Keep the single quotes around the hash in `.env`, because it contains `$` characters. On a hosting platform, paste the hash as it is, without quotes.

## Running

Development:

```
uvicorn app.main:app --reload
```

- API: http://localhost:8000
- Interactive docs (Swagger): http://localhost:8000/docs

Production:

```
uvicorn app.main:app --host 0.0.0.0 --port $PORT --proxy-headers --forwarded-allow-ips="*"
```

`--proxy-headers` and `--forwarded-allow-ips` make the app see each visitor's real IP behind a hosting proxy. Without them, everyone shares one rate limit.

The `sug_feedback` table is created automatically at startup.

## API endpoints

| Method | Path | Access | Description |
| --- | --- | --- | --- |
| POST | `/feedback/` | Public, rate limited | Submit a survey response. Returns `201` and a thank-you message |
| POST | `/admin/login` | Public | Log in with form fields `username` and `password`. Returns a bearer token |
| GET | `/admin/feedback/?skip=0&limit=100` | Admin | List responses, newest first |
| GET | `/admin/feedback/{id}` | Admin | Read one response |
| DELETE | `/admin/feedback/{id}` | Admin | Delete one response. Returns `204` |

Admin routes need the header `Authorization: Bearer <token>`. In Swagger, use the **Authorize** button and log in with the admin username and password.

Possible error responses:

- `401`: wrong login, or a missing, invalid or expired token
- `404`: response not found
- `422`: invalid data, for example a rating outside 1 to 10, or a submission with no answers
- `429`: too many submissions from one IP

### Example submission

`POST /feedback/` with this JSON body:

```json
{
  "rating_overall": 4,
  "meets_expectations": "partially",
  "falling_short_area": "communication",
  "falling_short_executive": "president",
  "update_frequency": "rarely",
  "biggest_failure": "Poor communication"
}
```

Questions left out count as skipped.

## Data model

Table `sug_feedback`: one row per submission, with `id`, `created_at`, and one column for each of the 20 questions. Every answer is optional, and a submission must contain at least one.

**Ratings** (whole numbers from 1 to 10)

| Field | Question |
| --- | --- |
| `rating_overall` | Overall performance of the SUG administration |
| `rating_promises` | Fulfilment of campaign promises |
| `rating_accessibility` | Accessibility of SUG executives |
| `rating_responsiveness` | Responsiveness to complaints |
| `rating_transparency` | Transparency and accountability |
| `rating_welfare` | Efforts towards student welfare |
| `rating_communication` | Effectiveness of communication |
| `rating_service_delivery` | Project execution and service delivery |

**Multiple choice** (one allowed value each)

| Field | Allowed values |
| --- | --- |
| `meets_expectations` | `yes`, `partially`, `no`, `not_sure` |
| `falling_short_area` | `student_welfare`, `academic_advocacy`, `communication`, `project_execution`, `transparency_accountability`, `student_representation`, `other` |
| `falling_short_executive` | `president`, `vice_president`, `secretary_general`, `assistant_secretary_general`, `pro_director_of_information`, `director_of_treasury`, `director_of_finance`, `director_of_welfare`, `director_of_sports`, `director_of_socials`, `director_of_transport`, `director_of_academics` |
| `publicity_over_service` | `yes`, `no`, `to_some_extent`, `not_sure` |
| `update_frequency` | `very_often`, `occasionally`, `rarely`, `never` |

**Written answers** (free text)

`failed_to_deliver`, `biggest_failure`, `ignored_concerns`, `disagreed_decisions`, `stop_start_continue`, `pressing_issues`, `question_for_president`

## Authentication

There is one admin account, defined by `ADMIN_USERNAME` and `ADMIN_PASSWORD_HASH`. `POST /admin/login` checks the password against the hash and returns a JWT signed with `SECRET_KEY`. The token expires after `ACCESS_TOKEN_EXPIRE_MINUTES` (30 by default). Every admin route is protected by the `verify_admin` dependency.

## Rate limiting

`POST /feedback/` allows 20 submissions per IP per hour. Change the numbers in `app/routers/feedback.py`:

```python
submit_limiter = RateLimiter(max_requests=20, window_seconds=3600)
```

The limiter keeps counts in memory, so it resets when the app restarts and works per process. Students on the same campus network often share one IP, so avoid setting the limit too low.

## CORS

Browsers only let the frontend call the API if its address is allowed. In `app/main.py`, add every frontend address (local and deployed) to `allow_origins`:

```python
allow_origins=["http://localhost:3000", "https://your-frontend-address"],
```

## Anonymity

The table stores only the answers and the submission time. Names, emails, student IDs and IP addresses are never saved. IPs are used in memory for rate limiting only.

## Changing the questions

1. Edit the model in `app/models/feedback.py` (and the enums, if the change is to a multiple-choice question).
2. Edit the schema in `app/schemas/feedback.py` to match.
3. Update the frontend (`lib/surveyConfig.ts` and `lib/questions.ts`) so the allowed values still match.
4. Drop the `sug_feedback` table (`DROP TABLE sug_feedback;`) and restart, so it is recreated. There are no migrations, and existing responses are lost.

## Not included yet

- Database migrations
- Idempotency keys to prevent duplicate submissions on retry
- Multiple admin accounts