# Fellowship tools

Two linked, unofficial tools for playing The One Ring (second edition) at the table.

- `index.html`: the front page, with a button for each
- `ring.html`: the hero sheet, for players' phones
- `map.html`: the players' map. It shows only what is printed, plus a route if the Loremaster sends one
- `loremaster.html`: rules reference, dice, combat, journeys and party, for the Loremaster

Everything is saved in the browser it was typed into. There is no server unless you set up the optional live link: see `LIVE-SETUP.md`.

With the live link on, the Loremaster can show chosen foes, ask for stances each round, and send effects, journey events, secret notes and session points to phones. Players can send damage, share a council and whisper to each other.

## Getting heroes to the Loremaster

1. Player: **Hero**, then **Company**, **Send hero to Loremaster**, then send the message.
2. Loremaster: **Party**, **Import heroes**, paste, **Import pasted heroes**.
3. Press **Send** on a hero to put them in combat with their real Endurance, Load, Hope and Parry.

Heroes are matched by name. Importing one again updates it. Several can be pasted at once, and backup files work too. This is a snapshot, so changes made by the Loremaster do not go back to the player's phone.

## Rules reminders

`quick-ref.js` holds the players' quick reference. The Loremaster picks what it shows during a session, on the **Guide** tab.

## Journeys

**Plan** is for the route, notes on hexes and who does what. **Travel** walks through the journey one step at a time and keeps count of days and Fatigue.

## Planning

The **Campaign** tab holds the big picture, a page per session, people, places, loose threads and ready-made fights. Players never see it, apart from a recap or secret you choose to send.

## Your campaign's safety

The Loremaster's campaign lives only in that browser. **Menu**, **Export campaign** saves a copy, and a red dot on Menu means it has been more than a week. **Menu**, **Move to another device** walks through carrying it over, live session included. Only one device runs a session at a time: the latest to take over wins.

## Rules used

Core rulebook, second edition, with the official errata applied. Foes marked “Home-made” and the weather table are not from the book. Hard terrain on the journey map is a guess read from the drawings; land types, Perilous Areas and roads are read from the map. All of it can be edited in the app.

`map-data.js` holds the map's hexes.

## Publishing on GitHub Pages

Upload the files, then Settings, Pages, Deploy from a branch, `main`, `/ (root)`.

After changing any file, raise the number in `CACHE` at the top of `sw.js` so phones fetch the new version.

## The Loremaster password

The Loremaster page asks for a password once per device. It is there to stop players wandering in; it is not real security, because the page is public. How to change it is explained in a comment near the top of `loremaster.html`.

## Changing the look of loremaster.html

`loremaster.css` holds only the Tailwind classes the page uses. After adding new classes, rebuild it:

    npx tailwindcss@3 -c build/tailwind.config.js -i build/loremaster.src.css -o loremaster.css --minify

## Credits and legal

Not affiliated with or endorsed by Free League Publishing, Sophisticated Games or the owners of Middle-earth. The One Ring and Middle-earth are trademarks of their respective owners. You need the official books to play. The quick reference was inspired by Rafamir's Unofficial Loremaster Charts. Fonts are under the SIL Open Font License: see `FONT-LICENSE.txt`.

Middle-earth hex map by Tayla Sommer "Creaperbox", shared for free use online.

Creating a hero has a **Help me choose** switch. Its hints and "Good fit" tags are this site's own suggestions, not rules.

## Moving a hero

**Hero**, **Company**, **Move to another device** shows a QR code to scan with the other device. The Loremaster has the same button on each hero. QR codes are drawn by `qrcode.js` (Kazuhiko Arase, MIT licence).
