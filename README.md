# CodeAlpha_EventRegistration

An event registration system where users can view events, register for them, see their registrations and cancel them. Built for the CodeAlpha Backend Development internship (Task 2).

## Technologies used
- Node.js
- Express
- MySQL

## Database setup
```sql
CREATE DATABASE event_registration;
USE event_registration;

CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(200) UNIQUE NOT NULL
);

CREATE TABLE events (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(200) NOT NULL,
  description LONGTEXT,
  event_date DATETIME NOT NULL,
  location VARCHAR(200) NOT NULL
);

CREATE TABLE registrations (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  event_id INT NOT NULL,
  registered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (event_id) REFERENCES events(id),
  UNIQUE (user_id, event_id)
);

INSERT INTO events (title, event_date, location) VALUES
  ('Hackathon', '2027-01-20 10:00:00', 'Hyderabad'),
  ('Tech Talk', '2027-02-05 14:00:00', 'Vijayawada'),
  ('Web Workshop', '2027-02-18 09:30:00', 'Rajahmundry');
```

## How to run
1. Run `npm install`.
2. Create a `.env` file containing `DB_PASSWORD=your_password`.
3. Run `npm start`.
4. Open http://localhost:3000/api/events.

The app connects to MySQL on localhost as `root`. Change this in `server.js` if your setup is different.

## API routes
| Method | Route | What it does |
|---|---|---|
| GET | `/api/events` | Retrieves all events |
| GET | `/api/events/:id` | Retrieves one event by its id |
| POST | `/api/registrations` | Registers a user for an event |
| GET | `/api/users/:id/registrations` | Retrieves a user's registrations |
| DELETE | `/api/registrations/:id` | Cancels a registration |

## Example request
`POST /api/registrations`
```json
{ "name": "Ravi", "email": "ravi@example.com", "eventId": 1 }
```

## Limitations
There is no login, so anyone who knows an id can view or cancel registrations.
