<div align="center">

<a href="https://whirrmood.github.io/frenzy-dl/"><img src="docs/images/banner.webp" alt="Open Frenzy, a Deadlock stats dashboard" width="100%"></a>

# 🩸 Frenzy

**Your Deadlock rank, heroes, builds and counters in one place.**

## [▶️ Open Frenzy](https://whirrmood.github.io/frenzy-dl/)

Nothing to install. It runs in your browser.

![Status](https://img.shields.io/badge/status-alpha%201.0-d9a6f0?style=flat-square)
![Code](https://img.shields.io/badge/code-MIT-7a2a6a?style=flat-square)
![Runs in](https://img.shields.io/badge/runs%20in-your%20browser-4b2a86?style=flat-square)

[Features](#-features) · [Get started](#-get-started) · [FAQ](#-faq) · [Privacy](#-privacy) · [Data](#-where-the-data-comes-from) · [Credits](CREDITS.md)

</div>

> Fan-made. Not affiliated with or endorsed by Valve. The pictures show a made-up demo player.

## ✨ Features

| | |
|---|---|
| 🔎 **Look anyone up** | Type a friend code, Steam ID or Steam name |
| 🏆 **Follow your climb** | Rank points, win rates, streaks and your best heroes |
| ⚔️ **Beat their team** | Pick up to six enemies and see what to play and buy |
| 🛠️ **Plan builds** | Real item stats, pro builds and builds you can share |
| 📊 **See who is strong** | Tier lists for every rank group, up to the pros |
| 🗺️ **Farm faster** | Box routes for each lane, with match timings |

## 📸 See the pages

Press a picture to open that page.

<table>
<tr>
<td width="50%"><a href="https://whirrmood.github.io/frenzy-dl/#ranked-tab"><img src="docs/images/ranked.webp" alt="Ranked page with hero cards and a climb chart"></a><br><b>🏆 Ranked:</b> your heroes and your climb</td>
<td width="50%"><a href="https://whirrmood.github.io/frenzy-dl/#cnt-tab"><img src="docs/images/counters.webp" alt="Counters page with six enemies picked"></a><br><b>⚔️ Counters:</b> how you do against their team</td>
</tr>
<tr>
<td><a href="https://whirrmood.github.io/frenzy-dl/#builds"><img src="docs/images/builds.webp" alt="Build browser showing a pro build by game stage"></a><br><b>🛠️ Builds:</b> what to buy, and when</td>
<td><a href="https://whirrmood.github.io/frenzy-dl/#meta-tab"><img src="docs/images/meta.webp" alt="Hero tier list with a rank slider"></a><br><b>📊 Meta:</b> tier lists by rank</td>
</tr>
<tr>
<td colspan="2"><a href="https://whirrmood.github.io/frenzy-dl/#settings"><img src="docs/images/themes.webp" alt="The home page in three of the eight colour themes"></a><br><b>🎨 Themes:</b> three of the eight looks you can pick in Settings</td>
</tr>
</table>

<details>
<summary><b>🗺️ See the map page</b></summary>
<br>
<a href="https://whirrmood.github.io/frenzy-dl/#map-tab"><img src="docs/images/map.webp" alt="Map page with a numbered box route"></a>
</details>

## 🚀 Get started

**[Open Frenzy](https://whirrmood.github.io/frenzy-dl/)**, then:

1. On Home, find **Want to see someone's stats?**
2. Put in your friend code and press **Show stats**.
3. Press **This is me, keep it**. After that, the round arrow button loads your new matches.

Until then you see a made-up demo player. Stuck? Press **Help** in the top corner of any page.

### Handy keys

| Key | What it does |
|---|---|
| `/` | Search heroes, items and pages |
| `1` to `8` | Switch tabs |
| `?` | Open help |

## ❓ FAQ

<details>
<summary><b>Why does it show someone else's stats?</b></summary>

That is the demo player. Load your own matches and it goes away.
</details>

<details>
<summary><b>Why is a hero missing from my list?</b></summary>

The Heroes list only shows heroes with 5 or more matches. Also check whether Ranked, Unranked or All is picked at the top.
</details>

<details>
<summary><b>Where do I find my friend code or Steam ID?</b></summary>

- **Friend code:** in Steam, open Friends, then Add a Friend. It is the number shown there.
- **Steam ID:** in Steam, click your name at the top right, then Account details. It is the 17-digit number under your name.
- **Also works:** a Steam profile link, a SteamID like `[U:1:12345]`, or a Steam name.
</details>

<details>
<summary><b>It says no matches were found</b></summary>

Check the number first. If it is right, the stats site has not collected that player's matches. Frenzy can only show what deadlock-api.com has stored.
</details>

<details>
<summary><b>My newest match is missing</b></summary>

Matches can take a while to reach deadlock-api.com. Wait, then press the round arrow button.
</details>

<details>
<summary><b>Pictures are missing</b></summary>

Refresh the page. If you run your own copy, see [Run it on your PC](docs/run-on-your-pc.md).
</details>

<details>
<summary><b>Why are my rank points an estimate?</b></summary>

The match data has your rank after each match and the points you won or lost, but not your exact total. Frenzy works it out from those. A step is 1,000 points, and the last step of a rank (VI) is 1,500. Eternus steps have no set size, so no points are shown there.
</details>

<details>
<summary><b>Frenzy can't reach the stats site. Can I still use this?</b></summary>

Often, yes. Open `https://api.deadlock-api.com/v1/players/FRIEND_CODE/match-history` in your browser and save it as a `.json` file. Then press **Add matches** and pick the file. You can also copy that whole page and paste it onto the dashboard. For teammates, use `mate-stats` in place of `match-history`.
</details>

<details>
<summary><b>Can I use my own match file?</b></summary>

Yes. Press **Add matches** and pick your `.json` file, or drop it on the page. Match files from deadlock-api.com work, and the file stays in your browser.

It has the same details as a friend code lookup, so you don't need both. If your file only covers part of your matches, the round arrow button gets the rest. You can add a newer file later: new matches are added and saved ones are updated.
</details>

<details>
<summary><b>How do I move my data to another browser?</b></summary>

Open Settings and press **Back up everything**. In the other browser, drop that file into **Add matches**.
</details>

## 🔒 Privacy

- ✅ Matches you keep are saved **only in your browser**.
- ✅ Looking someone up does not save or change anything.
- 📡 The number or name you look up is sent to deadlock-api.com. Nothing else is.
- 🧹 Clearing your browser data deletes your saved matches, so make a backup.

## 📚 Where the data comes from

Player matches are live, from [deadlock-api.com](https://deadlock-api.com/), a community site not run by Valve. Everything else is a **snapshot from December 25 to 31, 2026** and does not update itself.

<details>
<summary><b>Live data</b></summary>

| Address | What it gives | When |
|---|---|---|
| `/v1/players/{id}/match-history` | Every stored match: hero, result, kills, deaths, assists, souls, last hits, denies, length, rank and rank points | Looking someone up, or the round arrow button |
| `/v1/players/{id}/mate-stats` | Teammates, with wins and matches together | Looking someone up |
| `/v1/players/steam` | The player's Steam name | Looking someone up |
| `/v1/players/steam-search` | Players that match a name | Typing a name instead of a number |
</details>

<details>
<summary><b>Saved data, file by file</b></summary>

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
</details>

<details>
<summary><b>Rank groups</b></summary>

| Group | Ranks |
|---|---|
| Low | Initiate, Seeker, Acolyte, Sentinel |
| Mid | Mystic, Ritualist, Emissary, Oracle |
| High | Phantom, Ascendant, Eternus |
| Pros | Eternus 6 and the top 500 |
</details>

Links and licence notes for every source are in [CREDITS.md](CREDITS.md).

## 💻 Want your own copy?

Most people don't need one. If you do, see [Run Frenzy on your own PC](docs/run-on-your-pc.md).

## ⚖️ Licence

The code is [MIT](LICENSE). Hero, item, ability and rank art belongs to Valve and is not covered. The numbers from other sites are not covered either, and will be removed if an owner asks. Theme names only describe the colours. None of those companies or projects is involved.

<div align="center">

**Made by whirrmood with assistance from Claude Opus 5.6.**

</div>
