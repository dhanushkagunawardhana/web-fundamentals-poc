# Web Fundamentals

Work through HTML, CSS, Tailwind, then JavaScript. HTML, CSS, and Tailwind each have 10 lessons, with activities after lessons 5 and 10. JavaScript has 11 lessons, with activities after lessons 6 and 11. CSS also has an optional group activity. Open any lesson `index.html` or activity `task/index.html` directly in a browser, except Coin Maze, which needs a local web server to load its level JSON files. Tailwind examples need an internet connection for the CDN.

For each lesson: read its README, open `index.html`, change one thing, and refresh. Complete the activities at the points noted above. Give students the `task` folder; use the `solution` folder to explain one completed implementation. The Tesla project is a reference.

Keep a syntax guide open while working: [HTML](cheatsheet/html/index.html), [CSS](cheatsheet/css/index.html), [Tailwind CSS](cheatsheet/tailwindcss/index.html), or [JavaScript](cheatsheet/js/index.html). All four guides share one stylesheet and work as static pages.

The HTML lessons and activities are intentionally unstyled. Students learn CSS in the next subject.

## Publish with GitHub Pages

This repository is a static site. Its root `index.html` links to every lesson and activity; each lesson, task, and solution directory has its own `index.html`.

1. Push the curriculum to the `main` branch of `dhanushkagunawardhana/web-fundamentals-poc`.
2. In the GitHub repository, open **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**, choose **main** and **/(root)**, then save.
3. Visit `https://dhanushkagunawardhana.github.io/web-fundamentals-poc/`. A lesson URL follows its folder path, for example `html/lessons/01-page-skeleton/`. Activity URLs end in `task/` or `solution/`.

No build step is needed for the site. Tailwind examples still load the Tailwind CDN and need an internet connection.

## Formatting for maintainers

Open this folder in VS Code and install the recommended Prettier extension to format HTML, CSS, and JavaScript when saving. For the whole curriculum, install the formatter with `npm install`, then run `npm run format`. Use `npm run format:check` to check formatting without changing files. Students can open the lesson and activity pages without installing npm packages.

## Curriculum

### HTML

#### Lessons

01. [Page Skeleton](html/lessons/01-page-skeleton/README.md)
02. [Text And Headings](html/lessons/02-text-and-headings/README.md)
03. [Links And Navigation](html/lessons/03-links-and-navigation/README.md)
04. [Images And Alt Text](html/lessons/04-images-and-alt-text/README.md)
05. [Lists](html/lessons/05-lists/README.md)
06. [Semantic Landmarks](html/lessons/06-semantic-landmarks/README.md)
07. [Sections And Articles](html/lessons/07-sections-and-articles/README.md)
08. [Buttons And Basic Forms](html/lessons/08-buttons-and-basic-forms/README.md)
09. [Accessible Page Structure](html/lessons/09-accessible-page-structure/README.md)
10. [Tesla Page Outline](html/lessons/10-tesla-page-outline/README.md)

#### Activities

01. [Build a small Model 3 page](html/activities/01-build-a-model-page/README.md)
02. [Structure the Tesla page](html/activities/02-structure-the-tesla-page/README.md)

### CSS

#### Lessons

01. [CSS Basics](css/lessons/01-css-basics/README.md)
02. [Colors And Typography](css/lessons/02-colors-and-typography/README.md)
03. [Box Model](css/lessons/03-box-model/README.md)
04. [Sizing And Spacing](css/lessons/04-sizing-and-spacing/README.md)
05. [Flexbox](css/lessons/05-flexbox/README.md)
06. [Positioning And Layers](css/lessons/06-positioning-and-layers/README.md)
07. [Grid Basics](css/lessons/07-grid-basics/README.md)
08. [Grid Page Sections](css/lessons/08-grid-page-sections/README.md)
09. [Responsive Design](css/lessons/09-responsive-design/README.md)
10. [Media Queries](css/lessons/10-media-queries/README.md)

#### Activities

01. [Style a Model 3 card](css/activities/01-style-a-model-card/README.md)
02. [Build a responsive layout](css/activities/02-build-a-responsive-layout/README.md)
03. [Group activity: fix a search page](css/activities/03-group-activity-google/README.md)

### Tailwind CSS

#### Lessons

01. [Utility Classes](tailwindcss/lessons/01-utility-classes/README.md)
02. [Typography And Color](tailwindcss/lessons/02-typography-and-color/README.md)
03. [Spacing And Sizing](tailwindcss/lessons/03-spacing-and-sizing/README.md)
04. [Flex Utilities](tailwindcss/lessons/04-flex-utilities/README.md)
05. [Grid Utilities](tailwindcss/lessons/05-grid-utilities/README.md)
06. [Backgrounds And Borders](tailwindcss/lessons/06-backgrounds-and-borders/README.md)
07. [Hover And Focus States](tailwindcss/lessons/07-hover-and-focus-states/README.md)
08. [Group And Peer Variants](tailwindcss/lessons/08-group-and-peer-variants/README.md)
09. [Dark Mode](tailwindcss/lessons/09-dark-mode/README.md)
10. [Custom Theme Colors](tailwindcss/lessons/10-custom-theme-colors/README.md)

#### Activities

01. [Style a hero with Tailwind](tailwindcss/activities/01-style-a-hero/README.md)
02. [Style Tesla sections with Tailwind](tailwindcss/activities/02-style-tesla-sections/README.md)

### JavaScript

#### Lessons

01. [Hello JavaScript](js/lessons/01-hello-js/README.md)
02. [Name And Age Form](js/lessons/02-form/README.md)
03. [Variables And Simple Math](js/lessons/03-calculator/README.md)
04. [Sorting Visualizer](js/lessons/04-sorting-visualizer/README.md)
05. [Coin Maze](js/lessons/05-coin-maze/README.md)
06. [Functions](js/lessons/06-functions/README.md)
07. [Scope And Closures](js/lessons/07-scope-and-closures/README.md)
08. [Dom Selection And Updates](js/lessons/08-dom-selection-and-updates/README.md)
09. [Events And Interactive Tabs](js/lessons/09-events-and-interactive-tabs/README.md)
10. [Es6 And Functional Array Methods](js/lessons/10-es6-and-functional-array-methods/README.md)
11. [Local Storage](js/lessons/11-local-storage/README.md)

#### Activities

01. [Build a model data summary](js/activities/01-model-data-summary/README.md)
02. [Build an interactive model picker](js/activities/02-interactive-model-picker/README.md)

## Final Project

Build a small Model 3 page in a new folder. Use these references:

- [Tesla Model 3 page](https://www.tesla.com/model3) for the original design.
- [Finished classroom design](https://dhanushkagunawardhana.github.io/tesla-web-poc/) for the expected result.

1. Mark up a header, navigation, hero, features, charging, specs, and footer with semantic HTML.
2. Style the layout with CSS grid and spacing; use Tailwind utilities for the hero, buttons, and cards.
3. Store slide and feature data in JavaScript arrays or objects. Add click handlers that change the hero and feature panel.
4. Open the page in a browser. Check that links, images, and controls work. Resize it to see your responsive exercise in action.

The reference page is desktop-focused. Responsive rules and local storage are learning extensions; you do not need to add them to the reference project.
