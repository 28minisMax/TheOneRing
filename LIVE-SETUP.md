# Setting up the live link

Once this is done, players' heroes update on the Loremaster's page as they change, and foes' hits pop up on players' phones. You only do it once. Allow about 15 minutes. Google moves these menus around now and then, so the names may differ slightly.

## 1. Make the database

1. Go to https://console.firebase.google.com and sign in with a Google account.
2. **Create a project** (or **Add project**). Call it anything. Turn Google Analytics **off**: you don't need it.
3. In the menu on the left, find **Realtime Database**, often under **Build** or **Databases**. Not Firestore: that's a different thing.
4. **Create Database**. Pick the location nearest you, then **Start in locked mode**.

Stay on the free plan (called **Spark**). You should not need to enter a card.

## 2. Add the rules

1. In Realtime Database, open the **Rules** tab.
2. Delete everything there, and paste in everything from `live-rules.json`.
3. Press **Publish**.

## 3. Tell the site where it is

1. Open the **Data** tab. Copy the address at the top. It looks like `https://something-default-rtdb.europe-west1.firebasedatabase.app`.
2. In your GitHub repository, open `live-config.js` and press the pencil to edit it.
3. Paste the address between the quotes, then **Commit changes**.

Wait a couple of minutes, then refresh the site twice.

## 4. Try it

1. On the Loremaster page: **Party & Notes**, then **Start live session**.
2. Send the invite link to a player, or read them the code.
3. They open the link, or type the code under **Hero**, then **Company**.

## Good to know

- **When you upload a new version of the site later, leave out `live-config.js`.** Otherwise the empty one replaces yours and the live link turns off.
- The database address is not a secret, and it is fine for it to be public. The rules only let someone in if they know a session's code, and nobody can list the codes.
- Anyone with the code can see and change that session's heroes, so only share it with your group.
- Heroes sent to the live link leave out photos and session notes. The Loremaster's notes, hex names and foes are never sent.
- **End session** deletes everything from the database. Heroes stay on the players' phones.
- If the internet drops, everyone can carry on. It catches up when it comes back.
