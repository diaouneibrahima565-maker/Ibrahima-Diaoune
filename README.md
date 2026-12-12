# In Orbit

Ibrahima Diaoune’s portfolio of Python desktop applications and C++ developer tools.

![In Orbit on desktop](preview.jpg)

## Local preview

Download the repository, extract the ZIP and open `index.html` in a modern browser. The portfolio works offline. Only the links to GitHub require a connection.

Choose **Grid** or **List** to browse the four projects. Open **Labex** and search for `Ninja`, `vector` or `Build Systems`. Use **Next project** to move through the collection or press Escape to close a project.

## Updating the site

- Edit the introduction, biography and project descriptions in `index.html`. Each project has a short summary, a repository link and a template with its full description.
- Adjust typography, spacing, colors and breakpoints in `style.css`.
- The view switch, project dialogs and case-insensitive search are in `portfolio.js`.
- The browser demo searches a local snapshot of the 37 entries in [Labex’s library](https://github.com/diaouneibrahima565-maker/Labex/blob/6cf6a89641b69051204e383dbadf76d57bf63f6e/library.txt). Update `concepts.js` to reflect new entries. The preview reads the name, language, category, definition and example from each record.

## Design

The opening illustration pairs a halftone astronaut with a vermilion sun. The project covers are original illustrations with sample content. Inter is hosted locally under the [SIL Open Font License](assets/inter-LICENSE.txt).

This repository contains a static site with no build step or deployment workflow.
