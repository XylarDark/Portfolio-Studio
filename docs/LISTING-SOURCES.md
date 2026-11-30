# Listing sources catalog (Iteration 1)

**Brand:** For People, By People  
**Goal:** Know every viable way to fetch openings into the Find work swipe loop — without owning a job inventory database.  
**Related:** [`WEDGE.md`](./WEDGE.md) · [`ITERATION-0.md`](./ITERATION-0.md) · [`BUSINESS_DESIGN.md`](./BUSINESS_DESIGN.md)  
**Researched:** 2026-09-06 (live endpoint probes + public docs)

---

## 1. Purpose & constraints

FPBP aggregates openings for **creatives and entrepreneurs**, then deep-links apply to the source. We do **not** scrape as core IP and we do **not** store a jobs warehouse.

| Constraint | Rule |
|------------|------|
| Inventory | **Zero DB** — fetch → normalize → finite deck → discard |
| Apply | Always `applyUrl` deep-link to source |
| Secrets | API keys never ship in the browser client |
| Proxy | Add a thin proxy **only** when CORS blocks the browser or a key must stay server-side |
| Scrapers | Documented under **Reject** — not a product path |
| Attribution | Honor each source’s link-back / logo / credit rules |

```text
SwipeJobsPage → fetchJobs() → normalize → JobListing[] → buildDeck() → deep-link apply
                      ↑
              remote APIs (+ optional thin proxy)
```

Current code: mocks by default; live Spike-now fetch when `VITE_JOBS_LIVE=true` — see §4 and Iteration 2 status below.

---

## 2. Field mapping → `JobListing`

Target shape ([`src/lib/types.ts`](../src/lib/types.ts)):

| `JobListing` field | How to fill |
|--------------------|-------------|
| `id` | Prefer source id with prefix (`remotive:2091088`, `arbeitnow:…`) |
| `title` | Source title / position / name |
| `company` | Company name (or board slug when ATS-only) |
| `location` | Location string; use “Remote” / candidate_required_location when remote-only |
| `remote` | Map flags/text → `remote` \| `hybrid` \| `onsite` (default `onsite` if unknown) |
| `kind` | Heuristic from job_type / tags (`full_time`→`job`, contract/freelance→`gig`, project→`project`) |
| `craft` | Map category/tags → design/photo/film/writing/illustration/product/founding; drop or bucket “other” |
| `blurb` | Strip HTML from description; truncate (~280 chars) |
| `source` | Display name (“Remotive”, “Arbeitnow”, …) |
| `applyUrl` | Canonical listing / apply URL (required for ToS link-back) |
| `tags` | Source tags / categories (optional) |

**Craft bias:** Prefer sources/filters that return Design, Writing, Product, Illustration, Film/motion, Founding — not general warehouse/ops volume.

---

## 3. Source matrix

Verdicts: **Spike-now** · **Later** · **Partner-only** · **Reject**

CORS notes: `Yes*` = live probe 2026-09-06 returned `Access-Control-Allow-Origin: *` from this environment. Re-verify before shipping.

### 3.1 Keyless / easy (best for data-light spike)

| Source | Auth | Cost / limits | CORS / browser | Inventory | Creative fit | Attribution / ToS | Verdict |
|--------|------|---------------|----------------|-----------|--------------|-------------------|---------|
| **Remotive** | None | Free public feed; advise ≤4 calls/day; block if >2/min; **24h delay** | Yes* | Remote jobs; categories include design-adjacent | Medium–High (filter `category` / `search`) | Must link to Remotive URL + credit Remotive; no republish to other boards | **Spike-now** |
| **Arbeitnow** | None | Free paginated API; private custom API = paid | Yes* | EU (+ UK host); ATS-backed; `remote`, visa flags | Medium (filter client-side for craft) | Link to listing URL; link-back requested in ecosystem notes | **Spike-now** |
| **The Muse** | Optional `api_key` | 500 req/h anonymous; 3,600/h with key | Yes* (GET) | Curated employers; filter by `category` (e.g. Design) | Medium–High with Design category | [API Terms](https://www.themuse.com/developers/api/v2/terms): link back; no cloning; no scraping | **Spike-now** |
| **RemoteOK** | None | Free JSON feed (`/api`) | Yes* | Remote-heavy tech/crypto mix | Medium (noisy; filter hard) | Check current site terms; credit RemoteOK; polite caching | **Later** |

**Endpoints (samples):**

- Remotive: `GET https://remotive.com/api/remote-jobs?limit=10&category=…&search=…` — docs: [GitHub](https://github.com/remotive-com/remote-jobs-api), [terms page](https://remotive.com/remote-jobs/api)
- Arbeitnow EU: `GET https://www.arbeitnow.com/api/job-board-api?page=1` — [blog/docs](https://www.arbeitnow.com/blog/job-board-api); UK: `https://www.arbeitnow.co.uk/api/job-board-api`
- The Muse: `GET https://www.themuse.com/api/public/jobs?page=0&category=Design` — [developers](https://www.themuse.com/developers/api/v2)
- RemoteOK: `GET https://remoteok.com/api`

**Remotive field map (live sample):** `id`, `url`→`applyUrl`, `title`, `company_name`→`company`, `candidate_required_location`→`location` + `remote`, `category`/`tags`→`craft`/`tags`, `description`→`blurb`, `source`=`Remotive`.

**Arbeitnow field map:** `slug`→`id`, `url`→`applyUrl`, `title`, `company_name`, `location`, `remote` bool, `tags`/`job_types`, `description` HTML→`blurb`.

**Muse field map:** `id`, `name`→`title`, `company.name`, `locations[].name`, `categories`→`craft`, `contents` HTML→`blurb`, `refs.landing_page`→`applyUrl`.

### 3.2 Free developer key (thin proxy required)

| Source | Auth | Cost / limits | CORS / browser | Inventory | Creative fit | Attribution / ToS | Verdict |
|--------|------|---------------|----------------|-----------|--------------|-------------------|---------|
| **Adzuna** | `app_id` + `app_key` | Default: 25/min, 250/day, 1000/week, 2500/month ([ToS](https://developer.adzuna.com/docs/terms_of_service)); commercial orgs: 14-day trial then licence | Do **not** put keys in browser → **proxy** | Multi-country aggregator | Medium (keyword bias to creative roles) | Required **“Jobs by Adzuna”** label ≥116×23px with logo links | **Later** |
| **USAJOBS** | API key + `User-Agent` email header | Free federal inventory; page ≤500; query caps documented | Proxy (headers + key) | US federal only | **Low** for creatives | Official public data; follow [developer portal](https://developer.usajobs.gov/) | **Later** (only if user opts into government) |
| **Reed** | Basic auth (key as username) | Free self-serve UK Jobseeker API; daily caps apply | Proxy | UK board | Medium (UK creatives) | Follow Reed developer terms; register at reed.co.uk/developers | **Later** |
| **Jooble** | Form-gated API key | Limits/pricing not fully public | Proxy | Broad aggregator | Medium | Sales/form access; unclear indie terms | **Later** / verify before build |

Adzuna root: `https://api.adzuna.com/v1/api` — [overview](https://developer.adzuna.com/overview).  
USAJOBS search: `https://data.usajobs.gov/api/search` — [auth](https://developer.usajobs.gov/guides/authentication).  
Reed: `https://www.reed.co.uk/api/1.0/search` — Basic auth with API key.

### 3.3 Aggregator free tiers

| Source | Auth | Cost / limits | CORS / browser | Inventory | Creative fit | Attribution / ToS | Verdict |
|--------|------|---------------|----------------|-----------|--------------|-------------------|---------|
| **JobsPipe** | API key; sandbox no key | Free tier ~100–1000 jobs/mo depending on published page; paid from ~$49/mo | Proxy | 30+ ATS/boards, normalized | Medium–High (filter titles) | Commercial ToS; per-source attribution in schema | **Later** (breadth after spike) |
| **JSearch** (RapidAPI / OpenWeb Ninja) | RapidAPI / portal key | Free BASIC ~200 req/mo; paid after | Proxy | Google-for-Jobs style aggregate (Indeed/LinkedIn mirrors) | Medium | SERP-downstream / scrape-adjacent risk vs licensed feeds | **Later** with legal caution — prefer official/ATS first |

JobsPipe: [jobs API](https://jobspipe.dev/jobs-api), [pricing](https://jobspipe.dev/pricing), sandbox `POST https://api.jobspipe.dev/v1/sandbox/jobs/search`.  
JSearch: [RapidAPI](https://rapidapi.com/letscrape-6bRBa3QguO5/api/jsearch).

### 3.4 Per-employer ATS (partner studios later)

Unauthenticated board JSON — **one company slug per call**. Great for “show openings from studios that use Greenhouse,” not a general feed.

| ATS | Sample endpoint | Auth | Verdict |
|-----|-----------------|------|---------|
| Greenhouse | `GET https://boards-api.greenhouse.io/v1/boards/{slug}/jobs?content=true` | None | **Later** (partner list of slugs) |
| Lever | `GET https://api.lever.co/v0/postings/{slug}?mode=json` | None | **Later** |
| Ashby | `GET https://api.ashbyhq.com/posting-api/job-board/{slug}` | None | **Later** |
| SmartRecruiters | `GET https://api.smartrecruiters.com/v1/companies/{slug}/postings` | None | **Later** |

Reference: [ATS Job API Reference](https://conorscode.github.io/ats-api-reference/).

### 3.5 Creative-adjacent platforms

| Source | What exists | Fit for swipe jobs | Verdict |
|--------|-------------|--------------------|---------|
| **Contra** | Public API: programs + **experts** (`X-API-Key`); not a general jobs search feed | Talent discovery, not seeker job cards | **Later** (different product loop) |
| **Wellfound** | No public REST jobs API; OAuth MCP for recruiters | Startup jobs desirable but not self-serve | **Partner-only** |
| **Dribbble** | OAuth API; `/jobs` is mainly **post/update** for partners, not open inventory dump | High craft affinity if partner access | **Partner-only** |
| **Behance** | Job list is web UI; scrapers on Apify etc. | High craft affinity but no official jobs API | **Reject** scrapers |

Contra: [apis.io](https://apis.io/providers/contra/), [SDK](https://github.com/contra/contra-sdk).  
Wellfound: [apis.io](https://apis.io/providers/wellfound/).  
Dribbble jobs API: [developer.dribbble.com/v2/jobs](https://developer.dribbble.com/v2/jobs/).

### 3.6 Big boards (volume we refuse to scrape)

| Source | Official read API for indie aggregators? | Verdict |
|--------|------------------------------------------|---------|
| **Indeed** | Publisher/search read API retired (~2023); current partner APIs are **employer/ATS inbound**, not search-out | **Partner-only** |
| **LinkedIn** | Talent/partner gated; no self-serve jobs dump | **Partner-only** |
| **ZipRecruiter** | Partner API / publisher feed for approved partners | **Partner-only** |
| **Glassdoor** | Not a self-serve jobs inventory API for indie apps | **Partner-only** |

Indeed context: [JobsPipe Indeed API guide](https://jobspipe.dev/blog/indeed-api-guide).  
ZipRecruiter: [JobsPipe ZipRecruiter source notes](https://jobspipe.dev/sources/ziprecruiter).

---

## 4. Recommended spike order (Iteration 2 — **implemented**)

Ship **no inventory DB**. Keep mocks as fallback.

| Priority | Source | Why first | Status |
|----------|--------|-----------|--------|
| 1 | **Remotive** | Keyless, CORS-friendly, clear attribution, remote creatives via category | Wired |
| 2 | **The Muse** | Keyless Design/Writing/Product/UX categories | Wired |
| 3 | **Arbeitnow** | Keyless, CORS-friendly, ATS-backed EU/remote; craft filter client-side | Wired |

**Env:** `VITE_JOBS_LIVE=true` (optional `VITE_JOBS_SOURCES=remotive,muse,arbeitnow`).  
**Code:** `src/lib/jobSources/*` → `fetchJobs()` in `src/lib/jobs.ts`.  
**Cache:** `sessionStorage` ~6h (Remotive ≤4 calls/day).  
**Fallback:** mocks if live off, empty, or all sources fail.

**After spike proves UX:** Adzuna or Reed behind one thin proxy (keys + attribution UI).  
**Still later:** JobsPipe for multi-source breadth; Greenhouse/Lever/Ashby for named studio partners.

**Explicitly not Iteration 2:** JSearch-as-core, Indeed/LinkedIn scrape, Behance/Dribbble scrapers, storing listings in Supabase.

### Iteration 2 shape (shipped)

1. `fetchJobs()` tries env-gated live adapters → merge → `buildDeck()`.
2. On failure / empty → `MOCK_JOBS`.
3. No keyed sources yet → **no proxy**.
4. Session cache only — not a DB.

---

## 5. Explicit rejects

| Approach | Why rejected |
|----------|--------------|
| Scrape Indeed / LinkedIn / Glassdoor / ZipRecruiter HTML | ToS + brittle; business non-goal |
| Apify / third-party Behance or Dribbble “jobs scrapers” | Not official APIs; legal/ops risk |
| Republish Remotive (or similar) onto other job boards | Violates Remotive ToS |
| Store all fetched jobs in Supabase “forever” | Violates data-light constraint; freshness/ToS headaches |
| Ship Adzuna/Reed/JobsPipe keys in Vite `VITE_*` | Secrets leak; always proxy |
| Auto-apply bots using scraped apply forms | Out of wedge; reputation risk |

---

## 6. Fit notes for creatives & entrepreneurs

| Need | Best starting sources |
|------|------------------------|
| Design / product craft roles | Muse `category=Design`; Remotive search/category; later Adzuna keywords |
| Remote gigs | Remotive, RemoteOK (noisy), Arbeitnow `remote=true` |
| EU visa / relocation signal | Arbeitnow `visa_sponsorship` |
| Studio-specific openings | Greenhouse / Lever / Ashby with partner slug list |
| Startup / founding flavor | Wellfound (partner); Remotive + Muse until then |
| Freelance marketplace | Contra experts API is **not** job listings — separate feature |

---

## 7. Research sources

- [Remotive Remote Jobs API (GitHub)](https://github.com/remotive-com/remote-jobs-api)
- [Remotive API terms page](https://remotive.com/remote-jobs/api)
- [Arbeitnow Job Board API blog](https://www.arbeitnow.com/blog/job-board-api)
- [The Muse API v2](https://www.themuse.com/developers/api/v2) · [Terms](https://www.themuse.com/developers/api/v2/terms)
- [Adzuna developer overview](https://developer.adzuna.com/overview) · [ToS / rate limits](https://developer.adzuna.com/docs/terms_of_service)
- [USAJOBS authentication](https://developer.usajobs.gov/guides/authentication) · [API reference](https://developer.usajobs.gov/api-reference/)
- [JobsPipe free jobs comparison](https://jobspipe.dev/free-jobs-api) · [pricing](https://jobspipe.dev/pricing)
- [JSearch on RapidAPI](https://rapidapi.com/letscrape-6bRBa3QguO5/api/jsearch)
- [ATS board endpoints reference](https://conorscode.github.io/ats-api-reference/)
- [Indeed partner / no search-out API notes](https://jobspipe.dev/blog/indeed-api-guide)
- [Contra provider](https://apis.io/providers/contra/) · [Wellfound provider](https://apis.io/providers/wellfound/)
- [Dribbble Jobs API](https://developer.dribbble.com/v2/jobs/)

Live CORS probes (2026-09-06): Remotive, Arbeitnow, RemoteOK, The Muse (GET) returned `Access-Control-Allow-Origin: *`.

---

## 8. Success check for Iteration 1

After reading this page you can answer:

1. Which APIs can we call **tomorrow without a backend**? → Remotive, Arbeitnow, The Muse (and RemoteOK with caution).  
2. Which need a **thin proxy**? → Adzuna, Reed, USAJOBS, JobsPipe, JSearch, anything with a secret key.  
3. Which fit **creatives** best for a first live deck? → Muse Design + Remotive filtered + Arbeitnow filtered.  
4. What is **off-limits**? → Board scrapers, Behance scrapers, Indeed/LinkedIn read-via-scrape, permanent jobs DB.
