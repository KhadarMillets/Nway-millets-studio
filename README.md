# Sanity Studio for Nway Millets

Steps to install & connect the Studio (quick):

1. Create a new GitHub repository (name suggestion: `nway-millets-studio`).
2. Upload these files preserving the folder structure.
3. In `sanity.config.js` replace `YOUR_PROJECT_ID` with the project id shown in your Sanity dashboard (Settings → Project ID).
4. Commit & push.
5. In Sanity dashboard → Studios → Add Studio → Connect to GitHub repo (point to this repo). Sanity will then build & host the Studio for you.
6. Open the Studio URL (Sanity provides a link after connecting). Log in with the same account.
7. In the Studio, create entries for Products, Recipes, Testimonials, Site Info.

Notes:
- You do NOT need to add the read token to the Studio files. The Studio is for editing.
- After creating content, we'll update your website's `site.js` to fetch from Sanity's public API using the `projectId` and a read token.
