# AlgebraLab

**[Open the live demo →](https://gustavo-brian.github.io/AlgebraLab/)**

AlgebraLab helps Portuguese-speaking students practise algebra at their own pace. Each of eight lessons pairs worked examples with four multiple-choice questions. A student can close the page, return to the same question and see both their choice and the explanation.

GitHub Pages serves the HTML, CSS and JavaScript files directly.

[![AlgebraLab showing the first lesson, a linear equation and the table of possible solutions](docs/theory.png)](https://gustavo-brian.github.io/AlgebraLab/)

## Project Background

Gustavo Brian first uploaded these algebra lessons and exercises as a single HTML page in June 2026. For the December 2026 portfolio revision, he separated the lesson content from the practice logic, improved keyboard navigation and added tests to check that students could resume a question after reloading the page.

## Try a lesson

1. Open **Equações do 1º Grau** and switch from **Teoria** to **Prática**.
2. Choose **A** for `2x + 6 = 0`. The page records your choice and explains why **C** is correct. Subtracting 6 gives `2x = −6`, so `x = −3`.
3. Reload. The same answer and explanation should still be visible. Answer the remaining questions to see your score.
4. Choose **Tentar novamente** to clear just this lesson. A perfect score completes a lesson. Retrying it removes that completion until you earn it again.

Use Tab and Shift+Tab to move between controls, Enter or Space to activate a button, and Escape to close the narrow-screen menu.

![Practice after reloading, with the selected answer A, the correct answer C and the worked solution](docs/practice.png)

Both screenshots were captured in Chromium in December 2026 using a fresh browser profile.

## Run locally

Use Node.js 24 from the repository root. No package installation is needed to serve the checked-in site.

```sh
npm start
```

Open [127.0.0.1:4173](http://127.0.0.1:4173/) and stop the local server with Ctrl+C. Any static HTTP server that supports JavaScript modules can also serve `index.html`, `src/` and `vendor/`. Opening the HTML directly from the file system can block module loading.

## Verify changes

The [verification workflow](.github/workflows/verify.yml) uses Node 24.24.0 and npm 11. On a machine with the browser runtime libraries installed, run the following from the repository root.

```sh
npm ci --ignore-scripts
npm audit --audit-level=high
npm run vendor
git diff --exit-code --stat -- vendor
npm run lint
npm test
npx playwright install chromium firefox
npm run test:browser
```

Stop the development server before the browser tests. Playwright starts its own server. To run the same checks against the published site, use the following command in a POSIX shell.

```sh
DEMO_URL=https://gustavo-brian.github.io/AlgebraLab/ npm run test:browser
```

[Unit tests](tests/learning.test.js) compare each question with a reviewed solution, exercise every answer position and verify scoring and storage recovery. [Browser tests](tests/site.spec.js) cover completion, reload, retry, keyboard navigation, responsive layouts, formula rendering, blocked storage and automated accessibility checks with axe. Automated checks cover selected states. Manual testing with assistive technology remains useful.

## How progress works

[Lesson content](src/trails.js) defines the questions and a fixed order of choices. Each letter is correct eight times across the 32 questions. [Learning logic](src/progress.js) calculates scores from selected options. [The interface](src/app.js) renders each lesson and saves the active view, lesson and answers under `algebralab` in localStorage.

- Progress belongs to this browser profile and origin. There are no accounts, analytics or cross-device sync. Clearing site data removes progress.
- Earlier versions saved only right or wrong. Correct answers carry over. Previously incorrect questions reopen because the selected option was never saved.
- Invalid entries are discarded. Unknown schema versions are left untouched. If storage is blocked, the current session still works. Concurrent tabs can overwrite one another.
- The answer key is visible in the source. This is a study aid for self-assessment. Keep question identities and choice positions stable within a storage version.

## Credits and third-party assets

The [original upload](https://github.com/Gustavo-Brian/AlgebraLab/commit/1ffa4ac45df9daa70b32fb461ca4ea1a418bff35) by [Gustavo Brian](https://github.com/Gustavo-Brian) contains the lessons and exercises adapted here. No open-source license is granted for the project.

KaTeX 0.19.2 renders the bundled formulas as HTML and MathML. If rendering fails, the source notation remains readable. Runtime assets are served locally. `npm run vendor` copies the pinned distributions and keeps WOFF2 sources in the KaTeX stylesheet. Preserve the upstream notices when updating dependencies.

| Asset | Notice |
|---|---|
| [KaTeX](https://github.com/KaTeX/KaTeX) and [math fonts](https://github.com/KaTeX/katex-fonts) | [MIT](vendor/KATEX-LICENSE.txt) and [font notice](vendor/KATEX-FONTS-LICENSE.txt) |
| [Inter](https://github.com/rsms/inter) and [Space Grotesk](https://github.com/floriankarsten/space-grotesk) via Fontsource | [Inter OFL](vendor/inter-LICENSE.txt) and [Space Grotesk OFL](vendor/space-grotesk-LICENSE.txt) |
