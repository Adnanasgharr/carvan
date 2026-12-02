# New client playbook: caravan repair pitch sites

Save this file in the caravan project as `NEW-CLIENT.md`, and add this line to its `CLAUDE.md`:
**"New client from a link? Follow NEW-CLIENT.md."**

The website template already exists. This playbook is the workflow for turning a pasted client link
(website / Instagram / Facebook) into a new concept site built from that client's own content.

---

## 0. One-time setup (do this first, then never again)

1. Read the project: `CLAUDE.md`, `package.json`, the folder structure, and how content is stored.
2. Check the project can serve **many clients from one codebase**:
   - each client's content in its own config file (e.g. `src/sites/<slug>/index.ts`), typed by one `Site` type;
   - a registry of slugs, and a hostname → client rewrite (`<slug>.<domain>`, `<slug>.localhost:3000`);
   - images per client in `public/clients/<slug>/`;
   - optional fields hide their UI when empty (no phone → no call button; no reviews → no reviews section);
   - `noindex` for pitch sites.

   If anything is missing, **propose the smallest change** and wait for my approval. Don't redesign.
3. Write down in `CLAUDE.md` where each kind of content goes in THIS project: services, jobs/before &
   after, reviews, team, FAQ, contact and hours, service area, insurers and brands.
4. Create, and add to `.gitignore`: `PITCHES.md` (research and verified flaws per client) and
   `PITCH-EMAILS.md` (pitch messages). Add a **client log table** at the bottom of this file (section 9).

---

## 1. How a job starts

1. I paste a link, e.g. "next client https://…" (website, Instagram, Facebook or Google listing).
2. **Research only** (section 3). Don't build yet.
3. **Reply with a plan and wait.** Build only after I say "go".
4. Build, check, and show the result with the localhost link (sections 5 and 6). **Do not commit.**
5. When I say "commit and push": commit, push, and remind me of the domain steps (section 7).
6. When I ask: write the pitch (section 8).

---

## 2. Standing rules (every time)

- **Ask before executing.** Reply with a plan first, even for small things like scripts or doc edits.
- **Never change a client's text, colours, images or layout unless I ask.** Don't touch other clients
  when building a new one.
- **Commit and push only when I say so.** Always finish a build with `http://<slug>.localhost:3000/`
  and keep the server running.
- **Never state a flaw you haven't seen in a real browser.** Images that didn't load look like "empty"
  sections. Re-check flaws on the day you write the pitch.
- **Use the client's latest real work.** Instagram/Facebook often has newer jobs than their website.
- **Reviews:** at least 3, **word for word**, with name and source (their site, Google, Facebook, comments).
  If none exist, ask me. Placeholders only with my OK, labelled "Sample review".
- **No photo used twice on the same page.** Each job needs at least 4 photos. The home page shows 6 jobs.
- **Faces must be visible.** Crop owner/team photos around the face so wide (desktop) and tall
  (phone) frames both show it. From a video, pick a frame with the mouth closed or a smile.
- **Hero heading on 2 lines**, label pills on 1 line, no text overflow or sideways scroll on phone.
- **Don't invent facts:** prices, licences, insurer approvals, brands and years only if the client states them.
- **Save tokens:** for status questions, pitches and lead lists, read the `.md` notes first and
  don't re-open sites unless I ask (or right before a pitch).
- **I can't download images by hand.** Fetch everything yourself (section 4).

---

## 3. Research

From the website (real browser, desktop + phone) and their socials, collect:
- business name, owner/team names, phone, email, address, opening hours, ABN, service area;
- services (and which are the money-makers: insurance repairs, water damage, accident repairs,
  servicing, 12V/solar, chassis/suspension, annexes, upgrades, mobile repairs);
- jobs with photos (named by suburb/customer job/van model from their own captions), before & afters;
- reviews word for word, Google rating (score + count), insurers and brands they say they work with;
- owner/team photos (faces), their logo (only used if I ask).

**Verified flaws** (exact quotes + where): typos; placeholder/template text; broken links, 404s or
broken forms; old © year; "Not secure" (no https); newest content years old; no reviews on the site
despite a good Google rating; no service pages; no click-to-call on mobile; parked or dead domain;
Facebook-only or no website at all. Mark each ✅ with the date checked.

If Instagram/Facebook details need my login, give me a **short prompt for my Chrome extension**
(post list with dates/locations/slide counts, review comments word for word, contact-button details,
posts that show the owner's face). Tell it not to open stories/highlights (the owner would see the view).

**Your plan reply:** what we have (photos, reviews, owner photo, contact), the flaws, proposed jobs and
services, what's missing, whether they're a good lead (skip chains, franchises, strong new sites,
inactive accounts), and the pitch hook. Then wait.

---

## 4. Fetching content: what works

- **Browser:** Playwright with `chromium.launch({ channel: "chrome" })`. **Images:** `sharp`.
  **Video frames:** `ffmpeg` (`@ffmpeg-installer/ffmpeg`).
- **Squarespace:** add `?format=2500w` to image URLs for full size. Squarespace upload timestamps in
  the image URL show when the site was last updated (useful flaw: "nothing new since 2020").
- **Wix:** direct downloads often fail. Capture images from the browser's own network responses while
  the page loads, and scroll first (galleries load late).
- **WordPress:** `/wp-json/wp/v2/pages` and `/wp-json/wp/v2/posts` give clean text and images.
- **Instagram (logged out):** the public embed page `https://www.instagram.com/p/<id>/embed/captioned/`
  gives the caption and the slides. Click "Next" through the carousel and save slides **by real position**
  (1, 2, 3…), recording video slides as videos so the numbers stay correct. Wait ~7 s on newer posts.
  The public profile page lists the 12 newest posts. Go slowly. Never use private API endpoints.
- **Instagram reels:** open `/reel/<id>/`, collect the `.mp4` network responses, remove the
  `bytestart`/`byteend` parameters, download, keep the largest video track, extract frames with ffmpeg.
- **Before/after slides with labels:** crop the photo out (cut the label strip, then `trim`).
- **Photos covered by text:** don't use them. Put the result (e.g. "sold in 7 days") in the text instead.
- Make a **labelled contact sheet** of everything downloaded and pick photos by what they show.
- Never skip certificate checks or push past captchas.

---

## 5. Build

1. Images: `public/clients/<slug>/work/<job>/<n>.jpg` (cover, 3 details, then gallery, with before photos
   last) and service-only images in `more/`. Resize to max 1800px, JPEG quality ~84 (mozjpeg). Keep the
   total around 10–15MB. Use new folder names if replacing images (browser and image caches).
2. Config: copy the most recent client's config and change only the content. Start it with a comment:
   sources, choices made, caveats (e.g. "reviews are Google, word for word", "no phone published").
3. Register the slug. Theme colours from their logo/brand, light theme unless told otherwise.
4. Owner photos: pre-crop around faces. Logo (only if I ask): make white background transparent, trim,
   test on the site background.
5. Journal/blog (if the template has one): 4 original sample posts using only facts from their
   own material. Note in PITCHES.md that they're samples.
6. `npm run build` must pass. Start the server with `npx next start -p 3000` (stop whatever is on that port first).

---

## 6. Checks before showing me

- Every page: no broken images, no photo repeated on the same page (a reviews photo repeating because
  the section renders several layouts is fine).
- Desktop 1440, tablet 1024, phone 390: hero on 2 lines, no sideways scroll, pills on 1 line, faces visible.
- Screenshots of home, a service page, a job page, about, contact. Look at them yourself.
- Fix what's wrong, then report: what's in it, what's sample/placeholder, what you fixed, and the link.
- Log the client: this file's table ("Built <date>, not pushed yet") and a `PITCHES.md` section.

---

## 7. Shipping (only when I say "commit and push")

- One commit per client: `Add <Business> client (<owner>, <city>)`. If images are large, push one commit
  per image folder with `[skip deploy]` in the message, and only the final code commit deploys.
- Update the log to "Pushed <date>, pitch not written yet".
- Remind me: in Vercel → this project → Settings → Domains add `<slug>.konvoystudio.com`, then add the DNS
  record Vercel shows for `<slug>` at the konvoystudio.com DNS provider. No separate `*.vercel.app` domain.

---

## 8. Pitch (only when I ask)

Re-check the main flaw live first. Then write, per client in `PITCH-EMAILS.md`:
- **Email:** subject from their own words or the flaw → a specific compliment about a real job →
  one main flaw + at most 2 small ones, worded kindly → the link (+ Loom) → what the concept fixes →
  "Worth a 15-minute chat? Just reply 'yes'." → P.S. "It's private and hidden from Google, built from
  your own photos and words. If it's not for you, I'll take it down the same day."
- **Instagram/Facebook DM** (~300 characters) and a **WhatsApp** version (link first, so its preview shows).
- **Follow-up 1** (day 4, short bump) and **follow-up 2** (day 8: "keep or remove?").
- Never claim speed or SEO gains you haven't measured. No-website leads: no flaw-shaming; "your work
  deserves a home".

---

## 9. Client log

| Slug | Business | Notes (sources, choices, caveats) | Status |
|---|---|---|---|
| mcr | Melbourne Caravan Repairs (Brett, Carrum Downs VIC) | FB photos 2015–17, Google+FB reviews word for word, no owner photo; see PITCHES.md | Pushed 2026-12-01, pitch not written yet |
| pmcs | Perth Mobile Caravan Service & Repair (Jamie, Baldivis WA) | FB photos 2020–23, Google+FB reviews word for word, owner photo = likely Jamie (confirm); see PITCHES.md | Pushed 2026-12-02, pitch not written yet |
