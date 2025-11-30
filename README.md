# webcrawler
# Libraries 
    - eslint prettier --> formatting
    - eslint --> formatting
    - axios --> static scraping
    - Cheerio --> static scraping
    - Puppeteer/Playwright --> dynamic scraping
    - ZenRows --> handle anti-bot
    - express + cors + dotenv --> backend API
    - sqlite3 + sequelize --> database
    - nodemon --> auto-restart dev server

# 📚 Web Scraper & Quote API

A Node.js-based web scraping project that retrieves quotes from [quotes.toscrape.com](https://quotes.toscrape.com) and exposes them via a REST API. This project demonstrates backend development, web scraping, modular code structure, and JSON API design.  

---

## Features

- Scrapes quotes, authors, and tags from a live website.
- Filter quotes by author via query parameters.
- Modular backend with Express router and separate scraper logic.
- ES Module syntax with clean import/export.
- Returns data in JSON format, suitable for API consumption.
- Designed to be easily extendable for database storage or frontend integration.  

**Optional future enhancements:**

- Multi-page scraping with pagination.
- Database storage (SQLite or MongoDB) for persistent data.
- Frontend interface with React or Vue to display quotes.
- Automated testing with Jest/Supertest.
- Deployment on cloud platforms like Render or Vercel.

---

## Tech Stack

- **Node.js** – Backend runtime.
- **Express.js** – REST API framework.
- **Axios** – HTTP client for web requests.
- **Cheerio** – Lightweight DOM parser for scraping.
- **ES Modules** – Modern import/export syntax.
- Optional: SQLite or MongoDB for persistence.

---

## Project Structure

