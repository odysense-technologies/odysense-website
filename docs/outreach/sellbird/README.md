# Sellbird for Odysense: research-only prospecting

[Sellbird](https://github.com/ethanplusai/sellbird) (open source, AGPL-3.0) finds businesses, reads their
websites for signs they need what we sell, finds who decides, and drafts a short personal opener. This
folder sets it up for Odysense in **research-only mode**: it finds and qualifies prospects in Doha and never
sends anything. You make contact yourself, by phone, visit, introduction or LinkedIn.

| File | Goes to | What it is |
|---|---|---|
| `sellbird.local.yaml` | `sellbird\sellbird.local.yaml` | Who we are, prices, proof, who to find (Doha), do-not-contact list, sending switched off |
| `email_rules.md` | `sellbird\skills\email_rules.md` | How openers are written: one real observation, our real facts only, English or Arabic |

Prepared and checked on 2026-12-15 against Sellbird 0.5.0: both files load through Sellbird's own config
loader, and `sellbird discover --estimate` plans five free Doha searches at $0.

## Why research-only

Qatar's personal data law (Law No. 13 of 2016, Article 22) prohibits electronic direct marketing to an
individual without their prior consent, and the 2021 guidelines say opt-out alone isn't enough. Fines run
from QAR 1 million to QAR 5 million. Sellbird's sending is built around US and EU rules, so email
(`channels.email.enabled: false`) and LinkedIn are off, and no mailbox is connected. This is not legal
advice: ask a Qatari lawyer before any electronic outreach at scale.

Also: never send cold email from `odysense.com`. That domain now delivers the website's lead emails, and
spam complaints would put it at risk.

## Set it up on Windows (about 30 minutes)

You need a Claude Pro or Max plan (Sellbird thinks through it, so there's no extra AI bill).

1. Install **Python 3.13** from python.org. In the installer, tick **Add python.exe to PATH**.
2. Install **Git for Windows** from git-scm.com, if you don't have it.
3. Install **Claude Code** and sign in, following claude.com/product/claude-code (Windows: run the
   PowerShell install command shown there, then run `claude` once and log in).
4. Open **PowerShell** and run these one at a time:

```powershell
cd $HOME
git clone https://github.com/ethanplusai/sellbird.git
cd sellbird
py -3.13 -m venv .venv
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
.\.venv\Scripts\Activate.ps1
pip install -e .
Copy-Item .env.example .env
```

5. Put the two files from this folder in place: save `sellbird.local.yaml` into the `sellbird` folder and
   `email_rules.md` into `sellbird\skills\`. On GitHub, open each file and use **Download raw file**.
6. Open the config and replace `YOUR_NAME`, `YOUR_OUTREACH_EMAIL` and `YOUR_LINKEDIN_URL`. Add every
   client's website domain under `do_not_contact`, so Sellbird never researches them as prospects.

```powershell
notepad sellbird.local.yaml
```

7. Optional keys, in `.env` (`notepad .env`). Leave every mailbox line (Gmail, SMTP, IMAP, Instantly)
   empty.
   - `REOON_API_KEY`: free tier, 600 address checks a month. Sellbird only drafts openers for people with a
     verified address, so add it if you want drafts. Checking an address doesn't contact anyone.
   - `SERPER_API_KEY`: 2,500 free searches. Needed for shops, salons, clinics, real estate and event
     companies, which the free map search doesn't cover (step 2 in the config).

## Run it

```powershell
cd $HOME\sellbird
.\.venv\Scripts\Activate.ps1
sellbird signals --confirm free
sellbird discover
sellbird dashboard
```

`sellbird dashboard` prints a private link to open in your browser. To draft openers too (needs the
Reoon key), run `sellbird run` and stop it with Ctrl+C when the drafts are in. With email off it never
sends.

For shops, beauty, clinics and events: add `SERPER_API_KEY`, move the step 2 lines in the config up into
`industries`, then run:

```powershell
sellbird discover --provider serper
```

Export what it found:

```powershell
sellbird companies
sellbird export
```

`companies` lists every business with its fit and the signals found; `export` lists the people with checked
addresses. Open both in Excel.

## Which signal means which offer

| Signal Sellbird finds | What to offer | Our proof |
|---|---|---|
| `NO_WEBSITE` | A website, from QAR 2,000 | Free 15-minute review |
| Shop with no online store or checkout (`TECH_STACK`) | Online store, QAR 8,000–10,000 incl. a year of domain and hosting | Eleganza +60% conversion; Rafea Line live in 10 days |
| `NO_ONLINE_BOOKING` (clinics, dentists, salons) | Booking on the website, or an app | QSeat on the App Store |
| Restaurant or cafe with no own ordering | QFlow: QR ordering, one screen for Talabat, Snoonu, Rafeeq and Keeta | QFlow demo |
| `NO_SCHEMA_MARKUP`, `BLOG_STALE`, ranked 11–30 | SEO (price on a call, never in writing) | Our own Search Console results |
| `RUNNING_GOOGLE_ADS` / `RUNNING_META_ADS` | Faster landing pages that convert the ads they pay for | Eleganza 2.1 s mobile load |
| `HIRING_ROLE` for e-commerce or marketing | They're investing now: store, app or site | Case studies |
| Event management companies | Interactive games and live audience engagement | MoPH Medical Waste Challenge |

## A weekly routine

1. Monday: run `sellbird discover` and look at the new companies in the dashboard.
2. Pick 15–20 with a clear signal and a named decision-maker.
3. Make contact the consent-friendly way: call the business line, visit, ask a mutual contact for an
   introduction, or meet them at events. Use the drafted opener as talking points.
4. If they ask for details, send them by email or WhatsApp. Once they've asked, it's no longer cold.
5. Log the outcome on the person's page in the Sellbird dashboard (stage and notes).

Website enquiries keep arriving at contact@odysense.com and at `/tools/leads/`.

## Rules that still apply

- Openers may only use real facts: published prices, the confirmed Qatar gateways, the Eleganza and Rafea
  Line figures, QFlow, the MoPH project. No invented claims, and the founder isn't named (`email_rules.md`).
- Check every website finding before you mention it: Sellbird's checks read one page and can be wrong.
- Keep Sellbird separate from the website code. Its AGPL licence is fine for internal use on your PC, but
  its code must not be copied into this repository.
