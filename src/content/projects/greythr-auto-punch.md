---
title: greytHR Punch
year: 2026
summary: A public Slack app that signs people in and out of greytHR every weekday. It started as my own script; now any workspace can install it, and each person gets their own schedule, leaves and history.
highlights:
  - Public Slack app with a landing page and Add to Slack. Each workspace gets its own OAuth install and each member their own folder
  - Self-serve setup from Slack. /punch connect checks the greytHR address and tests the login before storing anything (encrypted)
  - Syncs leaves and holidays from greytHR, handles half days, and asks with buttons about leave that's still pending
  - Consent and usage log, plus an admin funnel (visits → installs → connected → active) in the app's Home tab
  - Docker on a ~900 MB EC2 instance. Only the install pages are public over HTTPS; commands still arrive over Socket Mode
tags: [Automation, Backend]
stack: [Python, Playwright, Slack Bolt, Slack OAuth, Docker, supercronic, Caddy, AWS EC2]
links:
  - label: Live app
    url: https://greythr-punch.duckdns.org/
featured: true
order: 2
---

> An independent tool. It isn't made by or affiliated with greytHR or any employer, and checking that your employer allows automated punching is up to you.

## The problem

Our attendance system, greytHR, wants a Sign In click in the morning and a Sign Out click in the evening. Each one takes five seconds, and I kept forgetting the evening one.

The first version was a script for me alone: a headless browser, a saved Google session and a Slack command. Colleagues asked for it, so I rebuilt it as a Slack app anyone can install. Most of the work went into the parts a personal script never needs: onboarding, consent, keeping each person's data separate, and knowing whether anyone actually uses it.

## How a punch works

On weekdays, a headless Chromium opens the greytHR dashboard as that person and clicks the right button.

```
cron tick (every minute, IST)
  → for each connected member: is a punch due today?   schedule, skips, synced leaves
  → Playwright opens the dashboard with their saved session
    (session expired → log in again with their stored greytHR password)
  → clicks Sign In / Sign Out, or reports "already done"
  → result DM'd in Slack, line appended to their history, screenshot saved
```

The scheduler runs a `tick` every minute instead of firing at fixed times, and `tick` decides whether a punch is due. Because of that, changing the times doesn't need a cron edit or a restart: each person's schedule is a small JSON file the bot rewrites.

Runs are idempotent. If someone has already signed in by hand, the run sees that and exits without clicking again. A lock means a Slack-triggered run and a scheduled run never overlap.

## Signing in without a human

The first version had no password at all. I signed in to Google with 2FA on my Mac, exported the session to the server, and a launchd job refreshed it each weekday morning. That works for one person, but you can't ask strangers to do it.

The public app uses greytHR's own login form, which most companies still have behind Google SSO. `/punch connect` walks through it in two steps:

1. **Company address.** It's pre-filled when `<workspace>.greythr.com` exists. Only `*.greythr.com` addresses are accepted, so a password can only ever go to greytHR.
2. **Employee No and password**, with a direct link to that company's password page for people who have only ever used Google.

The bot tests the login against greytHR before saving anything. Passwords are encrypted with a server key (Fernet) and used only when a saved session has expired. `/punch forget` deletes everything except the consent log, and uninstalling the app from a workspace deletes the data of everyone in it.

## Controlling it from Slack

`/punch` opens a menu with today's times and buttons. Nobody has to remember commands:

| Command | What it does |
|---|---|
| `/punch` | today's times, with buttons for days off, schedule, report and punch in/out (punching asks first) |
| `/punch skips` | upcoming days off, both your own and the ones synced from greytHR, with **Add days off**, **Remove**, and **Skip it** / **Punch as normal** for leave that's still pending |
| `/punch time` | weekday times and one-day changes, edited with time pickers |
| `/punch report 14` | IN/OUT times and results per day, plus weekdays with no run |
| `/punch connect` / `forget` | join, change your password, or delete your data |

**Leaves and holidays** are synced from greytHR at midnight and 08:30. Approved leave and company holidays skip the day. A half-day leave moves the IN or OUT time to the other half. Pending leave gets a one-time DM with two buttons. Only the date, the type and the status are kept; the personal details in greytHR's responses are dropped.

## Running it publicly

Everything runs in Docker Compose on a small EC2 instance with about 900 MB of RAM. There are three services: the punch scheduler ([supercronic](https://github.com/aptible/supercronic)), the Slack bot, and Caddy.

- **Socket Mode for everything interactive.** Commands, buttons and events come over an outbound connection, so the bot has no open port.
- **Caddy only for the public parts:** the landing page and Slack's OAuth install and redirect, with a TLS certificate for the DuckDNS name that Caddy fetches itself.
- **A user cap** (`MAX_USERS`), because every person costs a headless browser run twice a day on a tiny box.
- **Consent first.** The connect form explains what the bot does before asking for anything. Each agreement is logged, and the log survives `/punch forget`.
- **A funnel for admins.** Caddy's access log and the bot's event log produce landing-page visits → Add to Slack → installed → tried `/punch` → agreed → connected → first successful punch → active this week. It's shown in the app's Home tab and in `/punch audit funnel`, so I can see where people drop off.

## What I learned

- **Going from "works for me" to "works for anyone" is mostly about trust.** Onboarding, consent, encryption, deleting data and per-person isolation took more code than the punching.
- **Measure the funnel before guessing.** Install counts alone hide whether people get stuck at connect or never finish a punch.
- **Design for failure first.** Every run saves a screenshot and the page HTML, so "it didn't work" always comes with "here's what the page looked like".
- **Pair programming with an AI changes the pace.** I built this with Claude Code. The single-user version took a weekend; the public app took a couple more.

## What I'd do differently

- The button lookup depends on greytHR's UI. A redesign will break it. The screenshots only make that quick to diagnose.
- Punches come from the server's IP, which greytHR records. That's worth knowing before you rely on it.
- Whoever runs the server can technically decrypt the stored passwords, and the consent text says so plainly. A version where each company self-hosts would remove that trust step.
