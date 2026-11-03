# Vocabulary Battleship

A browser battleship game for vocabulary practice. Place your fleet, then click a word in enemy waters and translate it correctly to fire. A wrong translation means your cannon misfires and you lose the turn.

**Play:** https://fredpoole.github.io/battleship-vocabulary/

- Pick a language from the dropdown: Spanish, French, German, Chinese, Japanese, Korean, or Arabic. Each comes with a sample word list (target language → English) with two example sentences per word, and its own pirate dialogue.
- Chinese, Japanese, Korean, and Arabic words include pronunciation in parentheses, like `猫 (māo) = cat`. Students can type either the characters or the pronunciation.
- Edit the word list in the game or upload your own `.txt` / `.csv` (one `word = translation` pair per line, or two columns).
- **Share this game** copies a link that includes your word list, so students open the game with your words already loaded.
- Pirate commentary in the chosen language reacts to every hit, miss, and sunk ship, with an English button on each line for beginners.
- After each correct translation, two short example sentences (novice level, with English translations) show how the word is used.
- At the end of the game, a translation report shows accuracy, best streak, the words translated, and the words to review.
- Optional example sentences for your own words: `el perro = dog | Tengo un perro. = I have a dog. | El perro es grande. = The dog is big.` (or extra CSV columns).

The game is `index.html`; the language content (word lists, dialogue, ship names) is in `languages.js`. There is no build step.
