# Pote

A pocket French tutor that talks like a friend. Mini-lessons of 2–10 minutes, built for real conversations in modern Paris French: slang, verlan and swear words included.

**Install on your phone:** see [SETUP.md](SETUP.md).

**Base language: Spanish** (since v2.0). Translations, explanations and the subtitles under the app's French are in Spanish; the French you learn is unchanged. In code, translation fields are still named `en` / `*_en` (they hold Spanish). Multiple-choice questions have near-miss wrong answers and a "Je sais pas" button, so a lucky guess never counts as learning. Every session includes multiple-choice verb rounds in mixed tenses, and the deck is reread regularly so its sentences sound like real conversation and the Spanish says who it's about.

## What's inside

| | |
|---|---|
| **Aujourd'hui** | Pick 2, 5 or 10 minutes and get a mixed set of micro-drills: new expressions, spaced-repetition cards, listening dictation, "comment on dit ?", fixing your own past mistakes, 60-second grammar, verb rounds (6 tenses), answers said out loud (compared by sound; falls back to the keyboard's dictation), little words (y, en, lui, dont…), the same sentence from textbook to street speed, and "répète" (speech recognition, where the browser supports it). Plus a word of the day. |
| **Brouillon** | Write in broken French, English or Spanish. Claude returns what you meant, three versions (correct, natural spoken, texting), line-by-line fixes and vocab to keep. "Aide-moi à réfléchir" mode asks guiding questions first. Quick "ask Pote" box for any language question. |
| **Leçons** | 7 role-play conversations (café, house party, first date, roommate, PSG at the bar, pharmacy, work small talk) with live corrections and a debrief. 5 readings with tap-to-translate glossaries and quizzes, plus AI-generated stories on demand. Packs: essential phrases, slang and verlan, swear words with register labels. 10 pocket grammar cards. |
| **Moi** | Weekly check-in (*Le Bilan*): adaptive listening, vocab, reading, translation and free writing, scored by area with a CEFR estimate, top 3 issues and focus for the week. Your recurring mistake types and deck stats. |

Works offline: sessions, cards, listening, readings, slang packs and grammar run with no connection; journal entries and the weekly check-in's written part are queued and graded when you're back online. The app warns you before your API key expires and if your credits run out. An in-app guide (Réglages → Le guide) explains how to get the most out of it. Ideas for what's next: [ROADMAP.md](ROADMAP.md).

Every mistake you make (journal, drills, conversations, check-ins) goes into a local error profile. It feeds the "Corrige-toi" drills and is sent to Claude so feedback is personalised.

## Tech

- Plain HTML, CSS and JavaScript modules. No build step. Installable PWA with an offline cache (`sw.js`).
- Claude API (`claude-opus-5-5`) through the official Anthropic TypeScript SDK, bundled in `vendor/` (rebuilt with esbuild from `@anthropic-ai/sdk`). Structured JSON outputs for grading. The API key is entered in the app and stored only on the device.
- iOS text-to-speech for audio. Web Speech recognition for the "Répète" drill when available.
- Push reminders: Web Push from a scheduled GitHub Action (`.github/workflows/nudge.yml`).
- All progress lives in `localStorage` on the phone. Export and import are in Réglages.

## Files

```
index.html, styles.css, sw.js, manifest.webmanifest
js/app.js        screens and routing
js/guide.js      the in-app guide
js/content.js    phrases, slang, grammar, readings, scenarios, prompts
js/ai.js         Claude prompts and JSON schemas
js/store.js      local state, spaced repetition, error profile
js/speech.js     text-to-speech, speech recognition, answer similarity
js/config.js     public push key
scripts/         icon generator, push sender
```

Run locally: `python3 -m http.server 8777`, then open http://localhost:8777.
