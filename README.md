# Ninja Turtles Bookstore

An online bookstore web application with a customer storefront and a back office for managing books, categories and discounts.

## Features

### Storefront
- Home page and book catalogue, browsable by category
- Search and sorting by name, price or publication date
- Book detail pages with softcover and hardcover, new and used prices
- Discounted prices on selected books
- Sign up, and log in with email or username
- Shopping cart with quantity control and item selection
- Checkout page, including direct "buy now" for a single book
- Profile management and password change
- Contact form and store location maps

### Back office (`/adminLogin`)
- Create, edit and delete books, including cover image upload
- Manage categories and discounts
- Bulk deletion

Checkout is a demonstration: no payment is processed and no order is recorded.

## Tech Stack

| Layer | Technology |
|---|---|
| Server | Node.js, Express |
| Views | EJS with express-ejs-layouts |
| Database | MySQL |
| Authentication | express-session (stored in MySQL), bcrypt |
| Other | Multer (uploads), Nodemailer (contact form) |
| Containers | Docker, Docker Compose |

## Getting Started

### Prerequisites
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)

### Configuration
Copy `.env.example` to `.env` and fill in the values:

| Variable | Description |
|---|---|
| `SESSION_SECRET` | A long random string used to sign session cookies |
| `EMAIL_USER` | Gmail address used to send contact form messages |
| `EMAIL_PASS` | Google app password for that address |

### Run

```bash
docker compose up -d --build
```

Then open http://localhost:3000.

The database is created and filled with sample data on the first start.

### Demo Accounts

| Role | Login page | Username or email | Password |
|---|---|---|---|
| Customer | `/login` | `robin` | `demo1234` |
| Admin | `/adminLogin` | `admin@gmail.com` | `password123` |

These are for local demonstration only. Change them before deploying anywhere public.

### Common Commands

| Task | Command |
|---|---|
| Start | `docker compose up -d` |
| Rebuild after code changes | `docker compose up -d --build` |
| View application logs | `docker compose logs -f bookstore` |
| Stop, keeping data | `docker compose down` |
| Reset the database (deletes all data) | `docker compose down -v` |

Changes to `initBookstoredb.sql` take effect only after the database is reset.

## Project Structure

```
controllers/          Request handling
middleware/           Admin access checks
models/               Database access
views/                EJS templates
public/               Stylesheets, scripts and images
server.js             Application entry point and routes
initBookstoredb.sql   Database schema and sample data
docker-compose.yml    Application and MySQL services
```

## Credits

This project began as a team project by:

- Min Thant Ko ([minthantko17](https://github.com/minthantko17))
- Phone Myat Ko Ko ([PhoneMyatKo-cmu](https://github.com/PhoneMyatKo-cmu))
- Saw Rory Yin ([sawroryyin](https://github.com/sawroryyin))
- Wai Yan Moe Lwin ([WaiYanMoeLwin](https://github.com/WaiYanMoeLwin))

Original team version: [demo video](https://youtu.be/C2mFNdNEbUM) · [project report](https://drive.google.com/file/d/1pareUNrRrti1pcyYmzTPmDVjQOrVnAGI/view?usp=sharing)
