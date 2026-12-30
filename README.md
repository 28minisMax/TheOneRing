# Fellowship tools

Two linked, unofficial tools for playing The One Ring (second edition) at the table.

- `index.html`: the front page, with a button for each
- `ring.html`: the hero sheet, for players' phones
- `loremaster.html`: rules reference, dice, combat, journeys and party, for the Loremaster

There is no server. Everything is saved in the browser it was typed into.

## Getting heroes to the Loremaster

1. Player: **Company** tab, **Send hero to Loremaster**, then send the message.
2. Loremaster: **Party & Notes**, **Import heroes**, paste, **Import pasted heroes**.
3. Press **Send** on a hero to put them in combat with their real Endurance, Load, Hope and Parry.

Heroes are matched by name. Importing one again updates it. Several can be pasted at once, and backup files work too. It is a snapshot, not a live link, so changes made by the Loremaster do not go back to the player's phone.

## Publishing on GitHub Pages

Upload the files, then Settings, Pages, Deploy from a branch, `main`, `/ (root)`.

After changing any file, raise the number in `CACHE` at the top of `sw.js` so phones fetch the new version.

## Changing the look of loremaster.html

`loremaster.css` holds only the Tailwind classes the page uses. After adding new classes, rebuild it:

    npx tailwindcss@3 -c build/tailwind.config.js -i build/loremaster.src.css -o loremaster.css --minify

## Credits and legal

Not affiliated with or endorsed by Free League Publishing, Sophisticated Games or the owners of Middle-earth. The One Ring and Middle-earth are trademarks of their respective owners. You need the official books to play. The quick reference was inspired by Rafamir's Unofficial Loremaster Charts. Fonts are under the SIL Open Font License: see `FONT-LICENSE.txt`.

Middle-earth hex map by Tayla Sommer "Creaperbox", shared for free use online.
