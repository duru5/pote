# Pote: 15 ideas, most useful first

**Built so far:** 5 (natural-speed ladder), 7 (Écoute du jour), 8 (verb gym), 10 (mistake cards), 12 (situation kits), 13 (offline dialogues), 14 (weekly backup), 15 (progress & cost dashboard).

**Tried and removed:** 1 (voice + call mode) and other in-app microphone exercises: speech recognition froze the installed app on iPhone. The keyboard's own dictation still works in any text box.

Ranked by how much each would help you go from "I understand 20%" to "I can hold a conversation", weighed against effort.

## Speaking (the real bottleneck)

1. **Talk instead of type in conversations.** A mic button in every role-play: iOS dictation turns your voice into text, Pote answers out loud. A "phone call" mode where replies auto-play and you can only answer by voice. This is the closest thing to real conversation practice. *Effort: small.*
2. **Shadowing drills.** Pote plays a natural-speed sentence and you speak along with it, then alone, at 0.7× → 1×. It's the fastest proven way to fix rhythm, liaisons and the French "r". Fits in 2 minutes. *Small.*
3. **Real pronunciation scoring (v2 audio).** Record a voice note and get a sound-by-sound score from a pronunciation-assessment service (e.g. Azure Pronunciation Assessment), focused on the classic English/Spanish-speaker traps (u/ou, nasals, r, silent endings). Claude then turns the scores into 2–3 plain-English tips. *Medium, needs a second API key.*
4. **"Explique-moi ce message".** Paste a text from a French friend, a tweet or a menu. Pote explains it line by line (slang included) and suggests 3 replies at your level. Turns real life into lessons. *Small.*

## Listening (your strength, so push it further)

5. **Natural-speed ladder.** The same sentence three ways: clear ("je ne sais pas"), normal ("j'sais pas"), real ("chépa"). Trains your ear for how people actually talk, which is why 80% of conversations still lose you. *Small.*
6. **Better voices, pre-recorded.** Generate high-quality neural audio for all built-in content once and ship it with the app, so it works offline and sounds human, not like iOS. *Medium.*
7. **Écoute du jour from real media.** A daily 60–90 s clip from French YouTube or podcasts (e.g. street interviews), with a transcript, slang notes and 3 questions. Real accents, real speed. *Medium (licensing means linking out rather than copying).*

## Making it stick

8. **Verb gym.** 20 verbs cover most conversations (être, avoir, aller, faire, pouvoir, vouloir, dire, venir, prendre, savoir…). 60-second drills on present, passé composé and "aller + verb" only. Directly attacks "grammar is non-existent in my head". *Small.*
9. **Smarter notifications.** Put the actual content in the notification ("Comment on dit « I'm down » ? → tap"), skip days you've already practised, and learn which times you actually respond to. *Medium.*
10. **Auto-cards from your mistakes.** Every correction from the journal and conversations becomes a review card automatically (right now that's manual with ＋), so your own errors come back until they're fixed. *Small.*

## Content that stays current

11. **Monthly slang refresh.** A scheduled job asks Claude (with web search) what's new, rising or now cringe in French slang and adds a "Nouveau ce mois-ci" pack. Keeps the "modern French" promise without you doing anything. *Medium.*
12. **Situation kits on demand.** "Dinner with French friends Saturday" or "Trip to Paris in March": Pote builds a 10-minute kit of phrases, a mini role-play and likely questions you'll get. *Small.*
13. **Offline conversations.** Pre-written branching dialogues (you pick from 3 answers, then write your own and compare) so you can practise conversations on a plane too. *Medium.*

## Peace of mind

14. **Automatic backup.** Your progress lives only on the phone. A weekly automatic backup (to a private GitHub gist or iCloud Drive through the share sheet) means a lost phone doesn't lose your history. *Small.*
15. **Progress & cost dashboard.** Trend charts for your level, words learned, minutes per week and which mistake types are shrinking, plus how much the API cost this month. Small drills could use a cheaper Claude model to cut cost further. *Small.*
