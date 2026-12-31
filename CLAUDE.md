# Joy's 70th birthday website

A small invitation website for Joy Amarachi Aqua's 70th birthday: Sunday, October 31, 2027, at Sunscape Cancun Resort & Spa, Cancún, Mexico. It is live at https://joys70th.com.

It has four jobs: invite guests, tell them about the hotel, get them to book through the group link, and give them a way to ask questions. Keep it that simple.

## Who you're helping

Justice (Joy's son-in-law) and his wife Sharon. Justice is not a front-end developer. Explain things in plain words, and say which file changed and how to see it.

## Files

- `site/` is the whole website. Only this folder gets published.
- `site/settings.js` holds the details most likely to change: start time, contact name, phone, email, check-in and check-out dates.
- `site/index.html` is the wording and links.
- `site/style.css` is the look, including the envelope animation. The timings are listed in a comment.
- `site/script.js` fills in the settings and opens the envelope.
- `site/images/` is the artwork. `share.jpg` is the WhatsApp preview picture.

Plain HTML, CSS and JavaScript. There is nothing to install or build, so please don't add a framework. Opening `site/index.html` in a browser is enough to see it.

## Still missing

Don't invent any of these. Ask Justice.

1. Party start time (`startTime`). Justice said on December 30, 2026 that it is not decided yet.

## Decisions already made

- Check-in is Fri, Oct 29 (Justice changed it from Oct 28 on December 30, 2026). Check-out is Mon, Nov 1, the morning after the party. When checked on December 30, 2026, the Hyatt page opened on Oct 28 to Oct 31, so guests need to change the dates there.
- Yvonne is the person guests contact (not Aqua). The phone and email are in `site/settings.js`. Guests get a WhatsApp button and an Email button. There is no Call button, and the number and address are not written on the page.
- Design: gold and champagne, with the wax-sealed envelope first. Sharon chose it for the palm trees, so keep them.
- "70th", never "seventieth". No large gold "Joy" lettering.
- The welcome, "Book Your Stay" and "Can I stay longer?" wording was supplied by the family on December 31, 2026. Don't reword it without asking.
- The decorative 70 is kept small so Joy's name stands out. The booking deadline, June 15, 2027, keeps its own box.
- No photo of Joy for now.
- The venue is written as "Sunscape Cancun Resort & Spa". Don't add "Ocean Front Gazebo" back.
- Phones first: check every change at 390px wide, then on a computer. The trees should show on the first phone screen.
- RSVP and Book buttons always stay visible at the bottom.
- `noindex` stays, so the site doesn't appear in Google.
- Plain, warm wording. Never use em dashes.
- Keep the reduced motion rule, and keep the whole cover tappable, not only the seal.

## Links

- Hotel group booking: https://www.hyatt.com/events/en-US/group-booking/SUCUN/36167903/G-1BGE
- RSVP form: https://forms.gle/htdjqyXZV99yZAKE7

Known problems in the RSVP form, which Justice has to fix in Google Forms: "Names of accompanying guests" is required, so people coming alone get stuck, and it doesn't ask for a phone number or email.

## Publishing

The code is in a public GitHub repo, https://github.com/justaino/joys70th-website. Never commit anything private.

- `dev` is where changes are made and checked.
- `main` is the live version. Every push to `main` publishes the `site` folder to https://joys70th.com/ using `.github/workflows/publish.yml`. Work only on `dev`. Never merge into `main` until Justice says so.

The domain joys70th.com was bought from Cloudflare on December 31, 2026. Its DNS records there point to GitHub Pages and must stay on "DNS only" (grey cloud). The custom domain is set in the repo's Pages settings, not in a file. The old justaino.github.io/joys70th-website link redirects to it.

The old Netlify site (joys70th.netlify.app) is being shut down. If the address ever changes, update the `og:url` and `og:image` lines in `index.html`, or the WhatsApp preview will break.
