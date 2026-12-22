# A New Thing London · Portal

A portal for the church team and family: directory, Rise & Shine prayer, guides, serve teams,
1:1 bookings and safeguarding. There are two separate sites:

- **Multi-page portal** (this main folder): one page per section. Lives in the `church-portal` repository.
- **One-page site** (the `one-page` folder): everything on a single scrolling page, kept minimal.
  It's a separate site with its own copies of the files and its own repository. See `one-page/README.md`.

The layout is inspired by creativeedge.live: bold capital headings, square corners and thin lines.
The colours are the church palette. **Energy** (purple `#AC41CB`) and **Atlantic** (navy `#344492`) lead,
with **Teal** `#7BCDDF`, **Mist** `#CEE3F7` and **Frost** `#ADB9C7` as supporting colours.
It uses the computer's built-in Helvetica/Arial, so no web fonts load.

Plain HTML, CSS and JavaScript. There's no build step, so the folder can be uploaded to GitHub Pages as it is.

```
index.html            Portal home (four boxes, This week, ChurchSuite calendar, quick actions, tiles)
directory.html        Teams and who's in them + "Who do I ask about…?"
prayer.html           Rise & Shine: meeting times, Zoom link, notes folder
guides.html           Handbooks and how-tos (searchable, fold-out)
serve.html            Serve teams + sign-up
book.html             Book a 1:1
media.html            YouTube, photo album and Spotify
safeguarding.html     Report a concern, policy, leads, DBS, helplines
one-page/             The separate one-page site (not part of this repository)
content.js            ← ALL the words and links. This is the file you edit.
styles.css            The look (colours and layout)
site.js               Builds every page from content.js
logo.png              Logo
robots.txt            Asks search engines not to crawl the site
.nojekyll             Tells GitHub Pages to serve the files as they are
```

---

## Editing content

Open **`content.js`**. Every page has its own section with comments.
The one-page site has its own, different copy in `one-page/content.js`. To make the same change on both
sites, edit both files. Don't copy the main `content.js` over the one-page copy: the two have different
sections now, and the one-page site would stop loading.

- **Change a link:** paste it between the quote marks, e.g. `url: "https://forms.gle/abc123"`.
- **Empty links** (`url: ""`) still show their button. Clicking one shows
  *"This link hasn't been added yet"*. To find every link that's still missing, search the file for `url: ""`.
- **Add someone to the Directory:** put `{ name: "Sam", role: "Team lead", email: "" },` between their team's `[` and `]`.
- **Add a guide, team or note:** copy an existing `{ … },` line, paste it below and change the text.
- **Remove one:** delete its `{ … },` line.
- **Colours:** `color: "energy"`, `"atlantic"`, `"teal"`, `"mist"` or `"frost"`.
- **Changing the colours everywhere:** edit the values at the top of `styles.css` (`--energy`, `--atlantic` and so on).
- **When the real content is in,** set `sampleContent: false` (near the top) to hide the dark preview bar.

If a page goes blank after an edit, the last change is probably missing a comma or a quote mark.

## Previewing on your Mac

In Terminal:

```bash
cd ~/Documents/"Church Portal"
python3 -m http.server 8000
```

Then open <http://localhost:8000> for the multi-page portal, or <http://localhost:8000/one-page/>
for the one-page site. Press `Ctrl+C` in Terminal to stop it.

---

## Putting it on GitHub Pages

### 1. Create the repository
1. Sign in at github.com and click **New repository**.
2. Name it something like `church-portal`.
3. On a free account it has to be **Public** for GitHub Pages to work (see *Privacy* below).
4. Click **Create repository**.

### 2. Upload the files
**Easiest (no command line):** on the repository page, click **Add file → Upload files**.
Open this folder in Finder, select everything **inside** it (`Cmd+A`), and **drag** the selection
into the upload box. Then click **Commit changes**.

- Drag the things *inside* the folder, not the folder itself. Dragging the folder puts everything
  in an extra sub-folder and the portal shows a blank page.
- Leave out the `one-page` folder: `Cmd`-click it to deselect it before you drag.
  It has its own repository.
- Hidden files like `.nojekyll` may not show in Finder. Press `Cmd+Shift+.` to show them.

**With git (Terminal):**
```bash
cd ~/Documents/"Church Portal"
git init -b main
git add .
git commit -m "Church portal"
git remote add origin https://github.com/YOUR-USERNAME/church-portal.git
git push -u origin main
```

### 3. Turn on GitHub Pages
Repository → **Settings → Pages** → Source: **Deploy from a branch** → Branch: **main**, folder **/ (root)** → **Save**.
After a minute or two it's live at `https://YOUR-USERNAME.github.io/church-portal/`.

### 4. Use your own domain (optional)
Where the domain was bought (its DNS settings):

- **A subdomain** (e.g. `portal.yourdomain.com`): add a **CNAME** record
  `portal` → `YOUR-USERNAME.github.io`
- **A whole domain** (e.g. `yourportal.org`): add four **A** records for `@`:
  `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`

Then in **Settings → Pages → Custom domain**, enter the domain, save, and tick **Enforce HTTPS**
once it's available (it can take up to an hour).

### Updating later
Edit `content.js`, then upload it again on GitHub (or `git add . && git commit -m "Update" && git push`).
Changes appear within a few minutes. Browsers can cache the old version for about 10 minutes.

---

## Privacy: please read

- **An unlisted site isn't a locked one.** Anyone with the link can open the portal. The pages ask
  search engines not to list it, but that's a request, not a lock.
- **On a free GitHub account the repository is public**, so anyone can read `content.js` on github.com.
  Never put anything private in it: no personal phone numbers or home addresses, and no prayer
  details.
- **Keep private things in Google**, where sign-in protects them. Share the Rise & Shine Drive folder
  only with named people or a church Google group, not "anyone with the link". Form responses stay in
  the form owner's account.
- **If you want a real login:** host the same files on Cloudflare (free). It can still deploy from
  your GitHub repository, which can then be private. Add **Cloudflare Access**, and visitors then enter
  their email and get a one-time code. It's free for up to 50 people and needs the domain's DNS to be
  managed by Cloudflare.
