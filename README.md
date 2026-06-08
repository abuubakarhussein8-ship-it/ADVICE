# Lab 5 API Assignment

Student: Abuubakar Hussein Ali  
Registration Number: 24BITO25

## Project Description

This repository contains the Lab 5 Web Technologies assignment work. The completed task is
Question 4, which uses the Advice Slip API to fetch random advice and display it in the
browser without reloading the page.

## Completed Tasks

- Question 4: Random advice page using the Advice Slip API.
- A button fetches a new piece of advice.
- The advice text is displayed from the path `data.slip.advice`.
- The slip ID is displayed from `data.slip.id`.
- The URL uses `?t=${Date.now()}` to help request fresh advice on every click.
- A friendly error message is shown if the request fails.

## Files

- `index.html` - the project homepage.
- `styles.css` - styling for the pages.
- `q4.html` - the Question 4 page.
- `q4.js` - JavaScript for fetching and displaying advice.

## How To Run

Open a terminal inside the project folder, then run:

```bash
python -m http.server
```

After that, open a browser and visit:

```text
http://localhost:8000/
```

Open Question 4 and click the button to get random advice.
