---
title: Sant Pushpanjali (सन्त पुष्पाञ्जली)
year: 2026
summary: An Android app for a 295-bhajan Hindi devotional book. It finds the bhajan being sung at kirtan by number, by a few words in Hindi or English letters, or by speaking a line, and reading and text search work without internet.
highlights:
  - Digitised the whole printed book, about 310 phone photos, into a validated, proofread text source
  - Spelling-tolerant phonetic search, so राम, raam and ram all match. The rules are written once in Python, ported to Dart, and both are tested against the same cases
  - Voice search through the phone's own Hindi recognizer, which keeps working offline when the phone has the Hindi pack
  - Built for older users on cheap phones. Large text, high-contrast themes, no ads and no login
  - In Play Store closed testing
tags: [Mobile, Side project]
stack: [Flutter, Dart, Python, Android speech recognition, PostHog]
links:
  - label: Privacy policy
    url: https://22shubh22.github.io/sant-pushpanjali-privacy/
cover: ./sant-pushpanjali/cover.jpg
featured: true
order: 1
---

## The problem

At satsang, the bhajans come from one printed book, *Sant Pushpanjali*, with 295 bhajans. When a bhajan starts, people flip through the index trying to work out which one it is. Many of them are older, the venues often have no network, and the book's language is Haryanvi-flavoured Hindi that general search tools handle badly.

I wanted an app that finds the bhajan in seconds, even with no internet: tap the number, type a few words, or just say the line being sung.

## Getting the book out of print

The only source was the physical book. I photographed every page, about 310 photos, many of them sideways or with the edge of the next page in shot. Each photo was transcribed into structured JSON: bhajan headers, refrains, stanzas, couplets (दोहा) and stories (वार्ता). Faded or uncertain words were marked `[?…?]` instead of guessed.

A merge step (`merge_pages.py`) puts the pages back in book order. It removes duplicate shots, matches every bhajan against the book's own index, and writes a report of gaps and uncertain spots to proofread. The result is one plain text file that's easy to edit by hand:

```
### 12 | शीर्षक
पहली पंक्ति
दूसरी पंक्ति

अगला अंतरा
```

`build_data.py` validates that file before every build. Duplicate or missing numbers, empty bhajans and malformed headers stop the build. Stray English letters and odd symbols, both typical scanning mistakes, show up as warnings with line numbers.

## Search that forgives spelling

People type the same word many ways: राम, रामा, raam, ram. The search reduces every word to a phonetic key, so all of these match. It works on Devanagari and on Roman letters.

The matching rules are written once in Python (`phonetic.py`) and ported to Dart for the app. Both versions run against the same file of test cases, so the build tools and the phone can't quietly drift apart.

![Text search](./sant-pushpanjali/3-search.png)

## Voice search

Tap 🎤 and say any line, and the app finds the bhajan. It uses the phone's own Hindi recognizer, the same one the keyboard mic uses. When there's no internet, it falls back to on-device recognition on phones that have Google's offline Hindi pack. The recognized text then goes through the same phonetic search, so a misheard spelling still lands on the right bhajan.

The hard part was failing politely. The app tells "nothing heard" apart from "this phone needs the Hindi offline pack", "no Hindi recognition on this phone" and "microphone permission denied". Each case gets its own message in Hindi.

![Voice search](./sant-pushpanjali/2-voice.png)

## Built for the people who use it

- **Readable:** large text you can scale up, plus white, yellow or black themes for night reading.
- **Complete:** every bhajan with its tune (तर्ज), couplets and stories, along with the biography, introduction, Sant Chalisa, prayers and aarti.
- **Light:** fast on old, low-cost phones. Favourites and recent searches are saved on the phone, and the screen stays awake while reading.
- **Respectful:** no ads, no account and no login. Usage analytics are anonymous and can be turned off: no names, no search text, and the app never touches the audio.

![Reader](./sant-pushpanjali/1-reader.png)

## Shipping it

The app is signed with an upload key under Play App Signing. Play's rules for new personal accounts mean a closed test with at least 12 testers for 14 days, which is where it is now. Because the app uses the microphone, it also needed a public privacy policy and a Data safety form that matches what the app really does.

## What I learned

- **Content is the product.** The Flutter app took far less time than getting 295 bhajans out of print accurately. Investing in validation and a proofreading report paid off.
- **Write tricky logic once and test it everywhere.** Shared test cases kept the Python tools and the Dart app in agreement.
- **Accessibility isn't a feature list.** Large text, plain Hindi error messages and working without a network mattered more to the real users than anything clever.
