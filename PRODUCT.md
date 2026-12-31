# Product

<!-- impeccable:product-schema 1 -->

Facts below come from the Perch app repository (README, scripts, LICENSE, the launch film
project) unless a line is marked *inferred*. Inferred lines were not confirmed by the owner.

## Platform

web

## Stack

delegated: Next.js (App Router) + TypeScript + Tailwind CSS v4, no animation library,
deployable to Vercel as is. Chosen because the owner asked for "UI and the components" like the reference sites,
two of the three references are Next.js sites, and the repository lives on GitHub. The stack
question was not put to the owner; they asked for the page to be built without check-ins.

## Users

Developers who run coding agents (Claude Code, Codex) on a MacBook. They are mid-task in an
editor, a terminal or a browser while an agent works somewhere else, and they want to see what
it is doing, answer it or approve a step without switching windows. On this site their job is
short: understand what Perch is, decide whether it fits their setup, and download it.

## Product Purpose

Perch puts coding agents in the MacBook notch. Hover the notch and it opens into a chat with
the agent you are using; approve what it does and follow every session on the Mac without
leaving the current app. The site succeeds when a visitor downloads the app and gets it open.

## Positioning

- It lives in the notch, the one piece of screen every app leaves alone.
- It drives the agents' own command-line tools with their own sign-in: no API keys, no account.
- It follows sessions started anywhere on the Mac (terminal, VS Code, the agents' apps) by
  reading the logs those agents already keep. Perch makes no network requests.

## Operating Context

A MacBook with a notch, an agent CLI installed, several windows open. The notch opens on hover
and closes when the pointer leaves. A side dock on the left or right screen edge holds everything
that is not the chat. A menu bar icon holds settings.

## Capabilities and Constraints

Capabilities (all in the app today):

- Chat with Claude Code or Codex from the notch; the answer streams in with each step
  (files read, commands run, edits with +/− counts).
- Approval cards (Allow, Deny, Allow for Session where Codex offers it); ⌘↩ allows; no answer
  in 5 minutes means deny. Auto-approve is an opt-in switch, off by default.
- Sessions started in other apps show up live; "Continue Here" moves one into the notch.
- Several conversations at once; the side dock lists them under "Working now".
- Side dock, on the left or right edge (a button in it, or Settings, moves it): agent switcher,
  model and effort, Chats by day, Folders that unfold to their chats, search, New chat, Settings.
  Sessions other tools ran in temporary folders are folded away at the end of Chats.
- Skydive: when a task of 30 seconds or more is done with the notch closed, the agent's pet
  parachutes out with "Done in 2m 14s". A click opens the chat. It stays in during calls and
  full-screen video, only fades in with reduced motion, and can be turned off in Settings › More.
- Voice: ⌃⌥V in any app; speech is recognised on the Mac.
- Calls: the phone button starts a spoken conversation. The user starts it, Perch never rings.
  The agent's questions are read out and answered aloud; approvals are announced but only
  given by hand; talking over it interrupts it.
- Attach by dropping files on the notch, +, or ⌘V.
- Each agent appears as its own pet, read at run time from software already installed.
  Perch bundles no artwork.
- Works on Macs without a notch: it draws its own at the top centre.
- No Accessibility permission needed.

Constraints:

- Requires macOS 26 or later. The current build is Apple silicon only (arm64).
- Version 0.4.0. Ad-hoc signed, not notarised: first launch needs Open Anyway in
  System Settings › Privacy & Security, or the quarantine flag removed.
- Chat works with Claude Code and Codex. Other agents are detected but not supported.
- Approvals cover sessions Perch starts, not sessions started elsewhere.
- Free, MIT licensed, source at github.com/NSTKrishna/perch. (the full stop is part of the name).

The DMG is bundled with the site and is the same file as the GitHub release's `Perch.dmg`,
which the Terminal install fetches.

## Brand Commitments

- Name: Perch (formerly NOTCHY).
- Lines the owner already uses: "Your notch has been waiting." (this repository's
  description) and "Your AI agents. Always within reach." (the launch film).
- Mark: a white orb perched on a line under a notch, black and white.
- The app's look: a black notch; colour follows the agent (terracotta and cream for Claude,
  indigo for Codex).
- Visual references the owner named for this site: voiceos.com, timmo.co.in,
  stickitupx.vercel.app. "Create UI and the components like in that site."
- *Inferred:* nothing personal on the page (no owner name or photo). The owner asked for this
  in the app's own interface.
- Perch is independent: not affiliated with Anthropic or OpenAI.

## Evidence on Hand

- Launch film: `NOTCHY/videos/perch-launch/renders/` (60 s, 30 s, vertical, thumbnail).
- 21 recordings of the app with transparent backgrounds, plus stills, in
  `NOTCHY/videos/perch-launch/assets/`, and five of calls in `NOTCHY/videos/perch-calls/assets/`. Every agent run in them is real, on sample projects, except `skydive`, whose jumps are
  samples: no task ran.
- App icon: `NOTCHY/Resources/Perch.png`.
- The installer: `Perch-0.4.0.dmg`.

Not on hand, and not to be invented: testimonials, user or download counts, press, awards,
benchmarks, pricing tiers.

## Product Principles

1. Stay in the flow: nothing on the page or in the app should ask for a window switch.
2. Show the real thing: recordings of the app, not drawings of it.
3. The agent's rules stay the agent's: Perch never widens permissions.
4. Private by construction: say plainly what is read and that nothing leaves the Mac.
5. Light on the machine: almost no CPU while agents work.

## Accessibility & Inclusion

Follow Reduce Motion (the app does). Keyboard-reachable controls and visible focus. Text
contrast at WCAG AA.
