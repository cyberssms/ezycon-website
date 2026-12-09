# EZYCON website — ezycon.co.au

A static website for EZYCON pushfit steel conduit fittings. It is plain HTML, CSS and JS: no build step and no server needed. It's ready for **GitHub Pages**.

## What's inside

| File / folder | Purpose |
|---|---|
| `index.html` | Home page: hero banner, key numbers, why EZYCON, popular fittings, how it works |
| `products.html` | All 13 fittings with filter buttons by family |
| `specifications.html` | All 38 item codes, sizes and carton quantities |
| `contact.html` | Contact details and quote request form |
| `404.html` | "Page not found" page |
| `assets/css/style.css` | All styling (light and dark mode, mobile-friendly) |
| `assets/js/main.js` | Mobile menu and product filter |
| `assets/img/` | Logo, favicon, hero image, social share image, product photos |
| `CNAME` | Tells GitHub Pages the site lives at `ezycon.co.au` |
| `robots.txt`, `sitemap.xml` | For Google indexing |
| `.nojekyll` | Tells GitHub to serve the files as-is |

## Before you go live: replace the placeholders

Search the files for `[` and `YOUR_FORM_ID`:

1. **contact.html**: replace `[Your company name]`, `[+61 X XXXX XXXX]` and `[Street, City, State, Postcode]`. Check that the `sales@ezycon.co.au` address exists, or change it.
2. **contact.html**: the quote form posts to Formspree (free tier available). Sign up at https://formspree.io, create a form, and replace `YOUR_FORM_ID` in the form's `action` with your form ID. Enquiries will then arrive in your inbox.

---

## Step-by-step: put it live on ezycon.co.au

### Step 1: Register the domain (if you have not already)
Buy `ezycon.co.au` from an Australian registrar (e.g. VentraIP, Crazy Domains, GoDaddy AU, Netregistry). A `.com.au` / `.co.au` domain needs an Australian business presence such as an ABN or ACN.

### Step 2: Create the GitHub repository
1. Sign in at https://github.com (create a free account if needed).
2. Click **+ > New repository**.
3. Name it `ezycon-website` and set it to **Public** (GitHub Pages is free for public repositories).
4. Click **Create repository**.

### Step 3: Upload the files
1. In the new repository, click **uploading an existing file** (or **Add file > Upload files**).
2. Unzip the pack and drag in **everything inside** the `ezycon-website` folder, not the folder itself. `index.html` must sit at the top level of the repository.
3. Click **Commit changes**.
> Tip: some computers hide files starting with a dot (`.nojekyll`). The site works without it. If you want it, use **Add file > Create new file**, name it `.nojekyll`, leave it empty and commit.

### Step 4: Switch on GitHub Pages
1. Go to the repository **Settings > Pages** (left sidebar, "Code and automation").
2. Under **Build and deployment > Source**, choose **Deploy from a branch**.
3. Branch: **main**, folder: **/ (root)**, then click **Save**.
4. After 1–2 minutes the site is live at `https://<your-username>.github.io/ezycon-website/`.

### Step 5: Verify your domain with GitHub (recommended, prevents takeover)
1. Click your profile picture > **Settings > Pages > Add a domain**, then enter `ezycon.co.au`.
2. GitHub shows a **TXT record**. Add it at your registrar's DNS settings and click **Verify**.

### Step 6: Point the domain at GitHub (at your registrar's DNS settings)
First delete any existing "parking" or default A/CNAME records for `@` and `www`, then add:

| Type | Host / Name | Value |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA *(optional, IPv6)* | `@` | `2606:50c0:8000::153` |
| AAAA *(optional)* | `@` | `2606:50c0:8001::153` |
| AAAA *(optional)* | `@` | `2606:50c0:8002::153` |
| AAAA *(optional)* | `@` | `2606:50c0:8003::153` |
| CNAME | `www` | `<your-github-username>.github.io` |

Do **not** add a wildcard (`*`) record.

### Step 7: Connect the custom domain in the repository
1. Go back to the repository's **Settings > Pages**.
2. Under **Custom domain**, enter `ezycon.co.au` and click **Save**. The `CNAME` file in this pack already contains it.
3. Wait for the DNS check to go green. DNS changes can take up to 24 hours.
4. Tick **Enforce HTTPS** once it becomes available (can also take up to 24 hours).

`www.ezycon.co.au` will automatically redirect to `ezycon.co.au`.

### Step 8: Check it
- Visit https://ezycon.co.au and click through every page.
- Submit a test enquiry on the Contact page.
- Optional: add the site to Google Search Console and submit `https://ezycon.co.au/sitemap.xml`.

## Making changes later
Edit any file directly on GitHub (click the file, then the pencil icon), or upload a replacement with the same name. The site updates in about a minute.
