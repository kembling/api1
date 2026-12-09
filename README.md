# Find Something For You

A small web app that suggests an activity when you're bored. Pick a type of activity and a number of people, and it finds a matching idea.

**Live demo:** _add your link here_

## How it works

- **Node.js + Express** run the server and handle the form submission.
- **Axios** calls the [Bored API](https://bored-api.appbrewery.com) from the server: `/random` for a random idea, `/filter` when you choose a type or number of people.
- **EJS** renders the result into the page on the server.
- Plain **CSS** styling, with a dark/light mode toggle that remembers your choice.

## Run it locally

```bash
npm install
npm start
```

Then open http://localhost:3000.
