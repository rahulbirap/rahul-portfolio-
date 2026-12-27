# Rahul Birap portfolio

A one-page React site. No backend, no database, no API keys.

## Commands

```bash
npm install        # first time only
npm run dev        # work on it at http://localhost:5173
npm run build      # make the final site in dist/
npm run preview    # check the final site
```

## Change the content

Everything is in `src/data/`:

- `portfolioData.js`: intro, typing line, moving strip, About, contact, chat questions
- `projectData.js`: projects, shown in the order they are listed
- `skillsData.js`: Gen AI skills and keywords, then the other groups
- `experienceData.js`, `credentialsData.js`: jobs, certificate, education
- `chunks.js`: builds what the Ask Rahul chat searches, from the files above

## Add a project

1. Open `src/data/projectData.js`. The top of the file has a block to copy.
2. Paste it above the final `];` and change the text.
3. Optional: save a screenshot in `src/assets/projects/`, named after the project's id,
   like `my-project.png`.
4. Commit and push.

## Other changes

- Photo: save it as `public/assets/photo.jpg` and set `photo` in `portfolioData.js`
  to `'./assets/photo.jpg'`.
- Resume: replace `public/assets/rahul-birap-resume.pdf` and keep the name.
- Colours: both themes are at the top of `src/styles/global.css`.
