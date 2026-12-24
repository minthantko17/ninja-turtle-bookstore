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

## Demo Video

<p align="center">
  <a href="https://www.youtube.com/watch?v=C2mFNdNEbUM">
    <img src="https://img.youtube.com/vi/C2mFNdNEbUM/maxresdefault.jpg" alt="Watch Video Demo" width="500">
  </a>
</p>

<p align="center">
  <a href="https://www.youtube.com/watch?v=C2mFNdNEbUM">
    Watch Full Video Demo
  </a>
</p>

## Project Screenshots

<table>
  <tr>
    <td align="center">
      <img src="https://github.com/user-attachments/assets/40f168c3-628e-4344-a406-638a11d70f18" width="100%">
      <b>Home Page 1</b>
    </td>
    <td align="center">
      <img src="https://github.com/user-attachments/assets/88ec0d85-7170-4cb8-88aa-baeb0cbbc881" width="100%">
      <b>Home Page 2</b>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="https://github.com/user-attachments/assets/e019947d-92a5-4b71-b551-9a52550f72f4" width="100%">
      <b>Category</b>
    </td>
    <td align="center">
      <img src="https://github.com/user-attachments/assets/74ad4819-07b2-4f4e-bf1c-850b3c1f7b25" width="100%">
      <b>Book Detail</b>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="https://github.com/user-attachments/assets/3741c7c9-5507-4f89-9262-aac639cea6ea" width="100%">
      <b>Shopping Cart</b>
    </td>
    <td align="center">
      <img src="https://github.com/user-attachments/assets/98fb1e5a-58a9-427e-9183-f6ff774d0005" width="100%">
      <b>Checkout</b>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="https://github.com/user-attachments/assets/4ccde4b7-6b8f-4ad4-9148-5ef7534f5c57" width="100%">
      <b>Admin Dashboard 1</b>
    </td>
    <td align="center">
      <img src="https://github.com/user-attachments/assets/1a1caef4-25c0-4317-9e52-56015f7ed4d3" width="100%">
      <b>Admin Dashboard 2</b>
    </td>
  </tr>
</table>

<!-- <img width="1841" height="1017" alt="checkout" src="https://github.com/user-attachments/assets/98fb1e5a-58a9-427e-9183-f6ff774d0005" />
<img width="1838" height="1016" alt="home2" src="https://github.com/user-attachments/assets/88ec0d85-7170-4cb8-88aa-baeb0cbbc881" />
<img width="1837" height="1018" alt="home1" src="https://github.com/user-attachments/assets/40f168c3-628e-4344-a406-638a11d70f18" />
<img width="1832" height="1017" alt="category" src="https://github.com/user-attachments/assets/e019947d-92a5-4b71-b551-9a52550f72f4" />
<img width="1838" height="1022" alt="cart" src="https://github.com/user-attachments/assets/3741c7c9-5507-4f89-9262-aac639cea6ea" />
<img width="1837" height="1021" alt="book_detail" src="https://github.com/user-attachments/assets/74ad4819-07b2-4f4e-bf1c-850b3c1f7b25" />
<img width="1840" height="1021" alt="admin_dashboard2" src="https://github.com/user-attachments/assets/1a1caef4-25c0-4317-9e52-56015f7ed4d3" />
<img width="1832" height="1022" alt="admin_dashboard1" src="https://github.com/user-attachments/assets/4ccde4b7-6b8f-4ad4-9148-5ef7534f5c57" /> -->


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
