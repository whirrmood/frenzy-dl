# Frenzy

**Alpha 1.0.** A fan-made stats dashboard for Valve's Deadlock. Put in a friend code or Steam ID to see someone's rank progress, win rates and best heroes. It also has a build maker with real item stats, tips for beating each hero, tier lists by rank, simple combos and box routes on the map. It runs in your browser.

**Made by whirrmood with assistance from Claude Opus 5.6.**

![Screenshot with demo data](docs/screenshot.png)

Not affiliated with or endorsed by Valve.

## Start it

You need [Python](https://www.python.org/downloads/). In this folder, run:

    python -m http.server 8000

Then open http://localhost:8000. Double-clicking `index.html` does not work, because browsers block the data files that way. It also works on GitHub Pages.

## See someone's stats

1. On the Home page, find **"Want to see someone's stats?"**
2. Put in a friend code or Steam ID and press **Show stats**.
3. If it is you, press **"This is me, keep it"**. From then on, the round arrow button at the top loads your new matches.

Until you do this, the page shows made-up demo matches. The `?` next to the box explains where to find your number.

## FAQ

**Where is my friend code?**
In Steam, open Friends, then Add a Friend. It is the number shown there.

**Where is my Steam ID?**
In Steam, click your name at the top right, then Account details. It is the 17-digit number under your name.

**What else can I type in?**
A Steam profile link, a SteamID like `[U:1:12345]`, or a Steam name. A name shows a list to pick from.

**It says no matches were found.**
Check the number first. If it is right, the stats site has not collected that player's matches. It can only show what deadlock-api.com has stored.

**My newest match is missing.**
Matches can take a while to reach deadlock-api.com. Wait, then press the round arrow button.

**The stats site did not answer. Can I still use this?**
Yes. Open `https://api.deadlock-api.com/v1/players/FRIEND_CODE/match-history` in your browser and save it as a `.json` file. Then press "Add matches" and pick the file. You can also copy that whole page and paste it onto the dashboard. For teammates, do the same with `mate-stats` in place of `match-history`.

**I added a .json file and something looks old.**
Press the round arrow button at the top.

**Does looking someone up save or change anything?**
No. It is only shown to you, and "Back to my stats" closes it.

**Why does the rank say it is an estimate?**
The match data has the rank after each match and the points won or lost, but not the exact total. The page works the total out from those.

**How do I move my data to another browser?**
Settings, then "Back up everything". Drop that file into "Add matches" in the other browser.

## Where the data comes from

**Live, only when you ask for it.** The page calls [deadlock-api.com](https://deadlock-api.com/), a community site that is not run by Valve:

| Address | What it gives | When |
|---|---|---|
| `/v1/players/{id}/match-history` | Every stored match: hero, result, kills, deaths, assists, souls, last hits, denies, length, rank and rank points | Looking someone up, or the round arrow button |
| `/v1/players/{id}/mate-stats` | Teammates, with wins and matches together | Looking someone up |
| `/v1/players/steam` | The player's Steam name | Looking someone up |
| `/v1/players/steam-search` | Players that match a name | Typing a name instead of a number |

Everything on Home, Ranked and My stats is worked out in your browser from those matches.

**Saved in this folder.** These are snapshots from December 25 to 31, 2026. They do not update themselves.

| Files in `data/` | What they are | From |
|---|---|---|
| `herostats`, `abils`, `shopitems`, `itemmeta`, `itemvalue` | Hero stats, abilities, item stats, prices and what an item can save | Deadlock game files, December 25 |
| `invest` | The bonus for souls spent on one item type | HiddenKing, mgn.gg and BUILDLOCK |
| `kitinfo`, `roster` | What each kit does and its weak spots, starting tips | Ability text in the game files, Deadlock Handbook |
| `metarank` | Win, pick and ban rate by rank | Phantom and up: DeadlockTierList (166,011 ranked matches). Pros: tracklock.gg. Every other group: ReconLock (7 days to December 31). MetaBot and Deadlock Tiers are used as a second check |
| `meta` | Hero tiers on the hero pages | DeadlockTierList, ReconLock |
| `matchups`, `counteritems` | Hero against hero, and items against each hero | Deadlock Handbook, all ranks, November 30 to December 17 |
| `items` | What Oracle to Eternus players buy, and how each item does | Deadlock Handbook, November 30 to December 17 |
| `counters` | Which item answers which problem | dlockpedia, Guides Factory |
| `ascend` | What Ascendant 2 and up buy, and when | BuildLocker, December 14 |
| `mains` | Eternus 6 players and their heroes | tracklock.gg |
| `skills` | Skill orders, all ranks | SeeMeta |
| `propicks` | What tracked pros pick | tracklock.gg, last 30 days |
| `prometa` | Pro match picks | deadlock.tv, deadlocktv.org |
| `c9buys`, `c9games`, `c9players`, `c9results` | Cloud9 builds and results | BUILDLOCK, Liquipedia, deadlocktv.org |
| `combos` | Basic combos | Ability text in the game files, plus the guide linked on each combo |
| `beat` | How to beat each hero | Written for this page from the game files |
| `boxmap`, `clock` | Box positions and match timings | Deadlock game files, Deadlock Wiki |
| `notes` | The text in the info bubbles | Written for this page |
| `demo_matches`, `demo_unlocked` | The demo player | Made up |

Links and licence notes for each source are in `CREDITS.md`.

## Rank groups

- **Low:** Initiate, Seeker, Acolyte, Sentinel
- **Mid:** Mystic, Ritualist, Emissary, Oracle
- **High:** Phantom, Ascendant, Eternus
- **Pros:** Eternus 6 and the top 500

## Handy things

- Press `/` to search heroes, items and pages. Keys `1` to `8` switch tabs.
- Eight themes are under Settings. Their names only describe the colours. None of those companies or projects is involved.
- "Copy build" in the build maker turns a build into text you can send to a friend.
- `src/config.js` has two settings: your starting rank points and your deaths goal.

## Privacy

- Looking someone up sends that number or name to deadlock-api.com. Nothing else is sent there.
- Matches you keep are stored only in your browser. Clearing your browser data deletes them, so make a backup.
- Nothing else loads from other sites. Links you press do open them.

## Licence and art

The code is MIT (see `LICENSE`). Hero, item, ability and rank art belongs to Valve and is not covered. The third-party numbers are not covered either. They are here for this fan page only and will be removed if an owner asks. See `CREDITS.md`.
