<h1 align="center">🇩🇰 Danskly</h1>

<p align="center">
  <strong>Danskuddannelse 3 · Modul 4</strong><br>
  90 original activities in Danish, with explanations in English.
</p>

<h3 align="center">
  <a href="https://alketcecaj12.github.io/dp3_module4/">▶ Play Danskly online</a>
</h3>

<p align="center">
  <a href="https://alketcecaj12.github.io/dp3_module4/"><img src="dist/art/harbour.svg" width="600" alt="Open Danskly — sailboats in front of Copenhagen’s colourful waterfront"></a>
</p>

Ever had all the right Danish words, but no idea which one goes first? Try this one before you open the app.

## Hvilken sætning er rigtig?

**A.** Først spiser vi, og så vi går i skole.  
**B.** Først spiser vi, og så går vi i skole.

<details>
<summary><strong>Check your answer</strong></summary>

**B** is correct. *First we eat, and then we go to school.*

Here, **så** means *then*. It takes the first position in the second main clause, so the verb **går** comes before the subject **vi**.

Now compare that with *Jeg øver mig, så jeg kan tale dansk med naboerne.* Here, **så** means *so that*. It introduces a purpose clause, so **jeg** comes before **kan**.

[Try more word order challenges](https://alketcecaj12.github.io/dp3_module4/#topic/order)

</details>

## What would you like to practise?

For a quick warm-up, open [Danskly](https://alketcecaj12.github.io/dp3_module4/) and choose **Start mixed practice**. You'll get ten questions across vocabulary, sentence building and reading. Or jump straight to a skill.

| Skill | Activities | What you'll do |
| --- | ---: | --- |
| [Vocabulary](https://alketcecaj12.github.io/dp3_module4/#skill/vocab) | 36 | Pick the right small word in *De små dumme ord*, complete phrases like *have svært ved*, and talk about school and changing trends. |
| [Sentence building](https://alketcecaj12.github.io/dp3_module4/#skill/build) | 32 | Put words in order, turn active sentences into passive ones, and practise reflexive verbs, *hvorimod* and *derimod*. |
| [Reading](https://alketcecaj12.github.io/dp3_module4/#skill/read) | 16 | Read four short texts. Find the detail that changes the meaning of a school notice or work out which sentence is missing from a story. |
| [Timed writing](https://alketcecaj12.github.io/dp3_module4/#skill/write) | 6 | Write short bullet points or a complete email, then compare your draft with a sample answer. |

**Got one wrong?** Read the explanation, then come back to [Mistakes](https://alketcecaj12.github.io/dp3_module4/#mistakes). Each question stays there until you get it right. [Progress](https://alketcecaj12.github.io/dp3_module4/#progress) shows your accuracy, daily activity and reviewed writing.

## Practise the writing tasks

- **[Opgave 1 · En ny studiecafé](https://alketcecaj12.github.io/dp3_module4/#writing/w1a)** — Your class wants to open a study café. Give the student council three suggestions in bullet points, one per question.
- **[Opgave 2 · Karakterer i skolen](https://alketcecaj12.github.io/dp3_module4/#writing/w2a)** — Sofie wants your opinion on school grades. Reply in at least **90 words**. Greet her, answer all three questions and sign off.

The timer starts when you type or press **Start timer**. You can adjust the 10- and 25-minute defaults before you begin. The app checks the format and word count. Use **Review writing** to judge how clearly you answered each question and whether the tone fits.

*These are original practice exercises. The questions and time limits are unofficial.*

## Make it yours

Select the initials in the top corner to change the greeting and set your daily goal. No account is needed. Your drafts and progress stay in your browser. Clearing site data can erase them.

**Studying offline?** [Download the project ZIP](https://github.com/alketcecaj12/dp3_module4/archive/refs/heads/main.zip), extract it and open the top-level `index.html`. The online and offline editions keep separate progress records.

<details>
<summary><strong>For developers · Run the app or add exercises</strong></summary>

The app uses HTML, CSS and JavaScript. No npm dependencies are required.

| File | Purpose |
| --- | --- |
| [dist/course.js](dist/course.js) | Questions, prompts, answer keys and writing samples |
| [dist/logic.js](dist/logic.js) | Grading, mixed sessions, word counting and mistake tracking |
| [dist/app.js](dist/app.js) | Interface, timers and browser storage |
| [dist/main.css](dist/main.css) | Layout and styles |
| [dist/art](dist/art) and [dist/fonts](dist/fonts) | Illustrations, typefaces and font licences |
| [harbour.mjs](harbour.mjs) | Rebuilds the Copenhagen illustration |

To preview the editable version, run the following command from the project directory and open [localhost](http://127.0.0.1:8000).

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

For vocabulary and reading questions, put the correct answer first. The app shuffles the options for display. In sentence challenges, use `|` to separate the fixed opening from the movable chunks. Append new items to preserve the IDs used for saved progress.

After editing, run the tests and rebuild with Node.js 22.12 or newer.

```sh
node --test study.test.mjs
node build-offline.mjs
```

GitHub Pages serves the generated `index.html` at the root of `main`. Commit that file alongside your source changes so the public and offline editions stay in sync.

</details>
