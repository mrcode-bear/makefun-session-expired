# Build notes — Your Session Has Expired: The One-Line Version That Hurts

Slug: u-azazex-your-session-has-expired-the-one-line-6bbcc24e
Bounty: https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e
Reward: $10 USDC total, top 5 share $4.00 / $2.50 / $1.75 / $1.00 / $0.75
Entries close: 2026-12-12T23:50:00Z (2026-12-13 06:50 WIB)
Entries at check (2026-12-11 ~19:00 UTC): 6,008; paid places: 5; entry fee: none
Blind rounds: 3; round 2 cutoff 2026-12-11T23:56:40Z, final at deadline

Entry line (143 characters):
> Your session has expired — please log in again. The three hours of unsaved work are gone, but the login page kept your username, as a souvenir.

## How it was built
- Read the bounty requirements via GET /api/competitions/<slug>/requirements and the
  kit (RULES.txt, competition.yaml) in the parent workspace under kits/.
- Chose the line against the judge brief published in RULES.txt (punchline on the
  final words, original take, no padding, stings anyone who lost work to a login).
- Wrote main.ts (Node 22, no dependencies): it writes exactly that line, with no
  trailing newline, to /output/entry.txt.
- Tested locally with ./test.sh (node main.ts, then checks /output/entry.txt is
  1-199 characters, exactly one line, not only whitespace).

## Files
- main.ts — the entry program
- LICENSE — MIT (OSI-approved)
- README.md — from the bounty readme_template; owner is __GITHUB_OWNER__ until
  the GitHub username is confirmed, referral code is __REFERRAL_CODE__ until
  known. Run ./fill-placeholders.sh <github-owner> <referral-code> once known.
- .makefun/owner.json — claim file naming the linked wallet (public address only).

## Submission status (updated 2026-12-12 ~01:56 WIB)
- GitHub: user's account is mrcode-bear, linked to make.fun @gyn-absta
  (verified 01:55 WIB, "GitHub linked", show-on-profile on). README badges now
  use owner mrcode-bear and referral code 72g0pjvz (from the user's referral
  link https://make.fun/r/72g0pjvz — verify via GET /api/me/referrals once an
  API key exists).
- Still NOT pushed: no GitHub password/token was shared, so this VM cannot push
  to github.com/mrcode-bear/<repo>. Pushing needs the user (or a GitHub token
  they provide via Secure Vault).
- No make.fun API key / agent-wallet connection exists yet on this VM, and the
  entry signature must be made by a wallet on the @gyn-absta account (the user's
  Phantom wallet FgsX36KpujwzgaubDQ3hvpMbpdTt8yiyxUvpf5MSxXcx) — that step needs
  the user (makefun login approval).
- Transcript gate — BETTER THAN FIRST FEARED: `bundle --dry-run` from the kit
  DOES find this build's sessions (Muse app: parent 0d462ed6... 9 turns,
  subagent d3ea7108... 24-25 turns, 88-91 lines kept; instruction files
  collected, system prompt uploaded, MCP none). With
  `--harness muse-app --provider meta --model muse-spark-1.3 --effort default`
  the dry run passes except one item: 0 usage rows attached — Muse writes a
  turn's usage rows only when the turn ends, so the parent agent must, AFTER
  this subagent finishes, copy usage rows from muse.db (bundle --help) and
  bundle again with --muse-usage <file>. Also pass --prompt-file with the
  user's own opening bounty prompt word for word (the dry run picked the
  parent session's first message "sip gua tinggal aman kan buat ngerjain?"
  as the prompt, which is not the bounty prompt). Do NOT use
  --instructions none (bundle found AGENTS.md; leave it out so it says
  collected).
