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
Rough cost: a conversation turn costs about 1–2 cents, a journal entry about 4–5 cents, and a weekly check-in about 5 cents.

## 3. Make the voice sound good (1 min)

iOS ships basic French voices. The "Enhanced" ones are much better:
**Settings → Accessibility → Spoken Content → Voices → French (France)**, download **Thomas (Enhanced)** or **Audrey (Enhanced)**.
Then in Pote: **Réglages → Voix**, pick it and set the speed.

## 4. Turn on reminders (optional, 3 min)

A small GitHub Action checks every hour and sends **at most 2 reminders a day** (8h and 18h by default), plus one in the evening if a streak of 2+ days is about to end. Tapping one opens a 1–2 minute drill. Half the time the reminder is a real question from a card you're learning.

1. Open Pote **from the Home Screen icon** (notifications only work in the installed app), go to **Réglages → Rappels**, tap **Activer les rappels** and allow notifications.
2. Tap **Copier** to copy the code it shows.
3. On GitHub: **[repo → Settings → Secrets and variables → Actions](https://github.com/duru5/pote/settings/secrets/actions) → New repository secret**, name it `PUSH_SUBSCRIPTION`, and paste the code from step 2. (`VAPID_PUBLIC` and `VAPID_PRIVATE` are already set.)
4. Test it: **Actions → Nudge → Run workflow**. A notification should arrive within a minute.

**Expiry reminder by notification:** the repo variable `KEY_EXPIRES` (Settings → Secrets and variables → Actions → Variables tab) holds the key's expiry date as `YYYY-MM-DD`. From 5 days before, the first reminder of the day becomes a reminder to renew. Update it when you create a new key.

### 4b. Smart reminders (optional, 3 min)

With this, reminders **skip days you've already practised** and **move to the hours you actually respond to** (a tap, or practising within 90 minutes). About one day in four, one reminder tries a new hour so it keeps learning. Without it, you get 8h and 18h every day.

The phone needs a way to tell the reminder job what it knows. It uses a secret GitHub gist holding a tiny status file: the dates you practised, how many cards are due, and reminders received/answered per hour. Nothing you wrote, no words, no keys.

1. Create a token that can only touch gists: **[github.com/settings/personal-access-tokens/new](https://github.com/settings/personal-access-tokens/new)** → any name, expiration 1 year → **Account permissions → Gists → Read and write** → Generate. (Leave everything else at "No access".)
2. In Pote: **Réglages → Rappels intelligents**, paste the token, tap **Synchroniser**. It creates the gist and shows its ID.
3. On GitHub: **Settings → Secrets and variables → Actions → Variables → New repository variable**, name `POTE_GIST`, value = that ID. (Or send the ID to Claude to set it.)

You can see what it decided each hour in **Actions → Nudge** (the log shows today's reminder hours and why it stayed quiet). On vacation? Tick **Pause** in the same Réglages section.
GitHub turns off scheduled workflows after 60 days without commits to the repo. If the nudges stop, re-enable the workflow in the Actions tab.

### 4c. Hourly timer (makes the Mot de l'heure and reminders arrive on time)

GitHub's own schedule skips many runs (often only 3–5 a day get through). Reminders catch up with the next run, but the hourly word only arrives when a run happens. A free outside timer starts the job every hour.

1. Token that can only start this repo's jobs: **[github.com/settings/personal-access-tokens/new](https://github.com/settings/personal-access-tokens/new)** → name `pote-timer`, expiration 1 year → **Repository access → Only select repositories → pote** → **Repository permissions → Actions → Read and write** → Generate. Copy it.
2. **[cron-job.org](https://cron-job.org)** → free account → **Create cronjob**:
   - URL: `https://api.github.com/repos/<you>/pote/actions/workflows/nudge.yml/dispatches`
   - Schedule: every hour, at minute 1.
   - **Advanced**: method **POST**; headers `Authorization: Bearer <the token>`, `Accept: application/vnd.github+json`, `Content-Type: application/json`; body `{"ref":"main","inputs":{"source":"timer"}}`.
   - Save, then **Test run**: GitHub answers **204** and a run appears in **Actions → Nudge**.

The token expires after a year: make a new one and paste it into the cronjob's header.

No reminders set up? You can use an iOS Shortcut instead: **Shortcuts → Automation → Time of Day → Open URL** `https://duru5.github.io/pote/#/session/2`.

## Offline (planes, metro)

Open the app once on wifi before you go so the newest version is saved. Offline you get all sessions, cards, listening, readings, slang packs, grammar and the Bilan's automatic parts. Journal entries and the Bilan's written part are saved and graded automatically when you're back online. Conversations need internet.

## Updating the app

Push to `main`. GitHub Pages redeploys in about a minute. Bump `VERSION` in `sw.js` so phones pick up the new files.
Your progress is stored on the phone, so updates don't touch it. **Réglages → Mes données → Exporter** makes a backup.
