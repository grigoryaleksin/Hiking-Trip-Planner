# Hike planner

Static site: `index.html` + `images/`. No build step.

## Publish on GitHub Pages
1. Create a repo and upload everything in this folder.
2. Settings > Pages > Deploy from branch > `main` / root.
3. Your site appears at `https://<username>.github.io/<repo>/`.

## Collect submissions in a Google Sheet (admin view)
1. Create a new Google Sheet.
2. Extensions > Apps Script. Paste in `apps-script.gs`.
3. Deploy > New deployment > type Web app > Execute as **Me**, access **Anyone**. Authorise when asked.
4. Copy the Web app URL into `const ENDPOINT = "..."` near the top of the script in `index.html`.
5. Commit. Each submission adds a row: time, name, trip types, hours, theme ranking, selected trips, top match.

If you change the Apps Script later, use Deploy > Manage deployments > Edit > New version.

## Editing trips
Trip data is the `TRIPS` array in `index.html`. Photos live in `images/`.
