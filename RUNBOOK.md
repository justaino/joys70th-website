# Runbook: Joy's 70th birthday website

How to look after the website, in plain English. The easiest way to do any of this is to open the project in Claude Code and ask. The steps are here in case you want to do it yourself.

This file is public, like everything in the GitHub repo. Don't write passwords, phone numbers or guest details in it.

## Where everything is

| What | Where |
|---|---|
| Live website (the link for guests) | https://joys70th.com |
| Project folder | `Claude Project/joys70th-website` on Justice's Mac |
| Code on GitHub | https://github.com/justaino/joys70th-website |
| Publishing jobs | https://github.com/justaino/joys70th-website/actions |
| Domain name and its settings | https://dash.cloudflare.com |
| RSVP form | https://forms.gle/htdjqyXZV99yZAKE7 (edit it and see replies in Google Forms) |
| Hotel group booking | https://www.hyatt.com/events/en-US/group-booking/SUCUN/36167903/G-1BGE |

## How a change goes live

1. Change a file in the `site` folder and save it. Only your computer has the change so far.
2. Double-click `site/index.html` to check it. Look at it in a narrow window too, because most guests use a phone.
3. Save it to `dev`, the working copy on GitHub. Guests don't see `dev`.
4. Merge `dev` into `main`. This is what makes it live. GitHub publishes it within a few minutes.
5. Open https://joys70th.com and refresh. The old version can stay in a browser for about 10 minutes.

With Claude Code, say "push this to dev", then "merge to main" when you're happy.

To do it yourself in the Terminal, from the project folder:

```
git switch dev
git add -A
git commit -m "Say what you changed"
git push
```

Then, to make it live:

```
git switch main
git merge --ff-only dev
git push
git switch dev
```

## Common changes

| To change | Do this |
|---|---|
| Party start time | In `site/settings.js`, fill in `startTime`, for example `"Starts at 4:00 PM"`. |
| Contact person, phone or email | In `site/settings.js`. Include the + and country code in the phone number. |
| Suggested stay dates | In `site/settings.js`, `checkIn` and `checkOut`. Change the same dates in `site/index.html` too. They are a backup if the settings don't load. |
| Booking deadline | In `site/index.html`, search for `June 15, 2027`. It is also written in the RSVP form. |
| Any other wording | In `site/index.html`. |
| RSVP form questions | In Google Forms. Nothing on the website needs to change. |
| A completely new RSVP form | In `site/index.html`, replace the old form link. It appears twice. |
| Hotel booking link | In `site/index.html`. It appears twice. |
| Party date or place | In `site/index.html`, near the top and on the invitation. The WhatsApp picture, `site/images/share.jpg`, also shows the date and place, so it would need to be remade. |

## Seeing how many people visit

Log in to https://dash.cloudflare.com, open Web Analytics and choose joys70th.com. It shows visits, page views, countries, and phone or computer. It doesn't show who visited, and it counts visits, not people.

The counting code is near the bottom of `site/index.html`. In Cloudflare, keep the setting on "Enable with JS Snippet installation". The automatic options don't work while the domain is on "DNS only".

## If something goes wrong

**My change isn't showing.** Refresh, or try a private window. If it's still missing after 10 minutes, open the publishing jobs page. A green tick means it published. Yellow means it's waiting or running. Red means it failed.

**A publishing job is stuck.** Check https://www.githubstatus.com. On December 30, 2026, a GitHub fault kept our job waiting for about two hours. Leave the job alone, because cancelling and restarting sends it to the back of the queue. The live site keeps working while you wait.

**The whole site shows "404 not found".** In the GitHub repo, open Settings, then Pages. Check that:
- Source is **GitHub Actions**, not "Deploy from a branch"
- Custom domain is **joys70th.com**
- Enforce HTTPS is ticked

**The address doesn't open, or there's a security warning.** In Cloudflare, open joys70th.com, then DNS, then Records. There should be these five, all set to **DNS only** (grey cloud):

| Type | Name | Content |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `justaino.github.io` |

GitHub renews the security certificate by itself. If the clouds are orange, that renewal can fail.

**A change was a mistake.** Ask Claude to undo it. To do it yourself, run `git log --oneline` to find the change's short code, then on `dev` run `git revert --no-edit CODE` and `git push`, and merge into `main` as above.

**The WhatsApp preview looks old.** WhatsApp remembers previews for a while. Add `?v=2` to the end of the link and send it to yourself to see the current one.

## Dates to remember

| When | What |
|---|---|
| Before invitations go out | Fix the RSVP form (see the list below) and send yourself the link on WhatsApp |
| A few weeks before June 15, 2027 | Remind anyone who hasn't booked a room |
| June 15, 2027 | Booking deadline. Unbooked rooms are released before the hotel's own cutoff |
| October 29 to November 1, 2027 | Suggested stay |
| October 31, 2027 | The party |
| December 31, 2027 | joys70th.com renews. Switch off auto-renew in Cloudflare before then if you don't want to keep it |

## Still to do

As of December 31, 2026:

- [ ] RSVP form: make "Names of accompanying guests" optional, so people coming alone don't get stuck
- [ ] RSVP form: ask for a phone number or email
- [ ] RSVP form: add a way to say "Sorry, we can't make it"
- [ ] Decide the party start time and add it
- [ ] Delete the old Netlify site, joys70th.netlify.app. It still shows the old design
