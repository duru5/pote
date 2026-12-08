# Setting up Pote on your iPhone

Pote is a web app you install from Safari. No App Store, no Xcode. About 5 minutes.

## 1. Install it (1 min)

1. On your iPhone, open **Safari** and go to the app's GitHub Pages address (**https://duru5.github.io/pote/**).
2. Tap **Share** (the square with the arrow), then **Add to Home Screen**, then **Add**.
3. Open **Pote** from your Home Screen. It runs full screen, and the drills, cards, readings and slang packs work offline.

## 2. Connect Claude (2 min)

Grading, the journal, conversations, the weekly check-in and new stories use Claude.

1. On [platform.claude.com](https://platform.claude.com), go to **API Keys** and create a key. While you're there, set a **monthly spend limit** under Billing (for example $10).
2. In Pote: **⚙︎ Réglages → Clé API Claude**, paste the key, then tap **Tester**.

The key stays on your phone (in the app's local storage). It is never in this repo.

3. Under the key, set **"Ta clé expire le…"** to the key's expiry date. Pote shows a banner 5 days before it expires, and if the key stops working or your credits run out.
Rough cost: a journal entry or a conversation turn costs about 1–3 cents, and a weekly check-in about 5 cents.

## 3. Make the voice sound good (1 min)

iOS ships basic French voices. The "Enhanced" ones are much better:
**Settings → Accessibility → Spoken Content → Voices → French (France)**, download **Thomas (Enhanced)** or **Audrey (Enhanced)**.
Then in Pote: **Réglages → Voix**, pick it and set the speed.

## 4. Turn on reminders (optional, 3 min)

A small GitHub Action sends you 3 nudges a day (8:30am, 12:15pm and 6pm Pacific). Tapping one opens a 1–2 minute drill.

1. Open Pote **from the Home Screen icon** (notifications only work in the installed app), go to **Réglages → Rappels**, tap **Activer les rappels** and allow notifications.
2. Tap **Copier** to copy the code it shows.
3. On GitHub: **[repo → Settings → Secrets and variables → Actions](https://github.com/duru5/pote/settings/secrets/actions) → New repository secret**, name it `PUSH_SUBSCRIPTION`, and paste the code from step 2. (`VAPID_PUBLIC` and `VAPID_PRIVATE` are already set.)
4. Test it: **Actions → Nudge → Run workflow**. A notification should arrive within a minute.

**Expiry reminder by notification:** the repo variable `KEY_EXPIRES` (Settings → Secrets and variables → Actions → Variables tab) holds the key's expiry date as `YYYY-MM-DD`. From 5 days before, the morning nudge becomes a reminder to renew. Update it when you create a new key.

To change the times, edit the `cron` lines in `.github/workflows/nudge.yml` (times are UTC).
GitHub turns off scheduled workflows after 60 days without commits to the repo. If the nudges stop, re-enable the workflow in the Actions tab.

No reminders set up? You can use an iOS Shortcut instead: **Shortcuts → Automation → Time of Day → Open URL** `https://duru5.github.io/pote/#/session/2`.

## Offline (planes, metro)

Open the app once on wifi before you go so the newest version is saved. Offline you get all sessions, cards, listening, readings, slang packs, grammar and the Bilan's automatic parts. Journal entries and the Bilan's written part are saved and graded automatically when you're back online. Conversations need internet.

## Updating the app

Push to `main`. GitHub Pages redeploys in about a minute. Bump `VERSION` in `sw.js` so phones pick up the new files.
Your progress is stored on the phone, so updates don't touch it. **Réglages → Mes données → Exporter** makes a backup.
