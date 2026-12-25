export type CaseStudy = {
    slug: string;
    title: string;
    // date of the first commit (YYYY-MM-DD), drives the listing order
    started: string;
    role: string;
    summary: string;
    tech: string[];
    // cover / images: Cloudinary public ID (e.g. 'fink-dev/shot1') or a file in
    // public/, written with a leading slash (e.g. '/projects/docket/board.webp').
    // videos: Cloudinary public IDs only
    cover?: string;
    live?: string;
    repo?: string;
    featured?: boolean;
    // compact row on the start page; without it the row shows title, summary and tech
    teaser?: { name: string; icon: string; line: string; tech: string[] };
    sections: { heading: string; body: string }[];
    images?: string[];
    videos?: string[];
};

const studies: CaseStudy[] = [
    {
        slug: 'cms',
        title: 'Client Management System for Social Work',
        started: '2026-05-20',
        role: 'Full-Stack Developer',
        summary:
            'Dashboards for specialists and coordinators in the field of social work: reports, ' +
            'documentation, workload, vacation/ sick leave, working hours, and appointment ' +
            'management. Shared and RBAC protected file storage per client, notification and ' +
            'invitation system for appointments.',
        tech: [
            'React',
            'TypeScript',
            'Tailwind v4',
            'Node.js',
            'Express.js',
            'AWS S3',
            'MongoDB',
        ],
        repo: 'https://github.com/jonas-fink/cms-spfh',
        featured: false,
        sections: [
            {
                heading: 'Situation',
                body:
                    'In social family support (SPFH), specialists work directly with families in ' +
                    'often complex life situations. Before this CMS, documenting appointments, reports ' +
                    'and support plans was heavily fragmented. Working hours, appointments and travel ' +
                    'time were captured by hand, and reconciling delivered hours against each family’s ' +
                    'approved weekly quota relied on error-prone spreadsheets. Admins had no real-time ' +
                    'view of actual team workload, vacation overlaps or who was currently on duty. ' +
                    'Sensitive case documents were sometimes shared locally or over insecure channels, ' +
                    'and there was no strict, system-level separation between administrative rights and ' +
                    'the write access specialists had to case files.',
            },
            {
                heading: 'Task',
                body:
                    'The goal was a GDPR-compliant, performant and intuitive full-stack platform that ' +
                    'minimizes administrative load and guarantees data security. Functionally it needed ' +
                    'full client management including tandem support (two specialists sharing a case), ' +
                    'complete tamper-proof time tracking with overtime calculation, and automated ' +
                    'per-family quota utilization with fair distribution of cancelled time. Technically ' +
                    'the hard parts were secure authentication for sensitive case files, scalable file ' +
                    'handling that avoids server overhead on large documents, and end-to-end type safety ' +
                    'so that API requests match the backend types at runtime and those types are mirrored ' +
                    'one-to-one in the React frontend.',
            },
            {
                heading: 'Action',
                body:
                    'Authentication uses stateful JWTs: short-lived access tokens (15 min, kept in ' +
                    'frontend memory) and 7-day refresh tokens sent as httpOnly cookies, with only the ' +
                    'SHA-256 hash stored in MongoDB. Refresh-token rotation with reuse detection treats ' +
                    'any replay of an old token as theft and immediately revokes the whole token family. ' +
                    'Express middlewares (protect, adminOnly) enforce not just route access but ' +
                    'field-level write guards — a specialist may edit their family’s contact data but ' +
                    'not its status, hours quota or assignment. The MongoDB layer is a referenced model ' +
                    '(User, Client, Appointment) with sub-documents for tightly coupled data like ' +
                    'calendar-event RSVPs. Business logic runs on aggregations: utilization is ' +
                    'progressPercent = round((totalMinutes / (weeklyHoursQuota × 60)) × 100); cancelled ' +
                    'appointments are credited at a flat 90 minutes (capped at 2 per family/month) and ' +
                    'split fairly across tandem specialists at 45 minutes each with a 1.3 overhead ' +
                    'factor; overtime is recomputed on every clock-out from the ISO-week session total ' +
                    'against the user’s weekly target. The React 19 / Tailwind v4 frontend gives ' +
                    'specialists personalized KPI strips and ring charts, and admins a live dashboard of ' +
                    'who is clocked in plus team-workload tables. Documents upload directly to S3 via a ' +
                    'presigned PUT URL, so the API never proxies the file; metadata is persisted only ' +
                    'after the upload is confirmed. A single WeekView drives both personal and team ' +
                    'calendars via a colorMode prop, and every frontend type mirrors the backend’s Zod ' +
                    'shapes to rule out inconsistent payloads.',
            },
            {
                heading: 'Result',
                body:
                    'Automated appointment totalling plus integrated time tracking removes several hours ' +
                    'of manual transcription and cross-checking per specialist each week. Admins see ' +
                    'bottlenecks and quota overruns instantly through visual indicators — filling hour ' +
                    'rings instead of overflowing bars — and vacation requests are validated with a live ' +
                    'preview of the working days consumed, cutting planning mistakes. The combination of ' +
                    'Zod runtime validation, hashed token storage, restrictive S3 access (download links ' +
                    'expire after one hour) and a complete audit trail on retroactive time-entry edits ' +
                    'delivers strong data security and auditability for the provider.',
            },
            {
                heading: 'Key Takeaways',
                body:
                    'Leaning on the native Node ecosystem paid off: native package.json#imports for path ' +
                    'aliases and Node 22 features (--watch, --env-file) improved developer experience and ' +
                    'cut dependencies. A small custom fetch wrapper that transparently refreshes the token ' +
                    'on a 401 and retries the request proved more maintainable than Axios and kept the ' +
                    'bundle small. For much higher case loads, the next step would be moving the current ' +
                    'time-driven MongoDB aggregations toward an event-driven architecture (e.g. Change ' +
                    'Streams) to compute overtime and utilization metrics asynchronously in the background.',
            },
        ],
        images: [
            'admindashboard_r06kau',
            'socialworkerdashboard_p8ujau',
            'einsatzplaner_koiaev',
            'zeiterfassung_x8sw5e',
        ],
    },
    {
        slug: 'lightme',
        title: 'lightMe - Holistic Health App',
        started: '2026-04-11',
        role: 'Full-Stack Developer',
        summary:
            'Nutrition-, Mood- and Movement-Tracking mit API-Kaskade (FatSecret, USDA, OpenFoodFacts), ' +
            'barcode scanner, full auth and stripe subscriptions. ' +
            'Admin dashboard with data insights.',
        tech: [
            'React',
            'TypeScript',
            'Tailwind v4',
            'Node.js',
            'Express.js',
            'MongoDB',
        ],
        live: 'https://lightme-client.onrender.com/',
        repo: 'https://github.com/jonas-fink/lightme-client',
        featured: false,
        sections: [
            {
                heading: 'Situation',
                body:
                    'The fitness and nutrition app market is heavily fragmented — users juggle calorie ' +
                    'counters, activity trackers, sleep diaries and paid coaching programs separately. ' +
                    'For LightMe’s 12-week program, three core problems stood out. Nutrition data was ' +
                    'fragmented and full of gaps: no single API reliably covers all foods, barcodes and ' +
                    'custom creations, so searches failed or returned incomplete macros. Admins and ' +
                    'coaches had no way to evaluate user progress (e.g. percentage weight loss, adherence) ' +
                    'on a cohort basis. And the payment flows across Free, Trial, Basic and Premium tiers ' +
                    'demanded a tamper-proof system that controls trials and survives cancelled payments ' +
                    'without data loss.',
            },
            {
                heading: 'Task',
                body:
                    'The MVP goal (deadline 16 May 2026) was a seamlessly integrated, high-performance ' +
                    'full-stack web app. Functionally it needed an interactive food diary with live ' +
                    'nutrient scaling and camera barcode lookup, a visual dashboard for weight, ' +
                    'measurements, sleep and activity over freely chosen time ranges, and a 14-day, ' +
                    'card-free Premium trial that is strictly once per user. The technical challenges: ' +
                    'in Express 5, req.query is a read-only getter, so type coercions from validation ' +
                    'libraries are lost by default and crash database aggregations; Stripe webhooks ' +
                    'needed hardening against race conditions and duplicate deliveries; and the powerful ' +
                    'admin dashboard could not be allowed to slow the initial load of the regular app.',
            },
            {
                heading: 'Action',
                body:
                    'The frontend keeps the access token in volatile memory only; when it expires (15 min) ' +
                    'an Axios interceptor catches the 401, silently refreshes via the httpOnly cookie ' +
                    '(/auth/refresh) and retries the original request unnoticed. Changing a password ' +
                    'clears the entire refreshTokens[] array in MongoDB, instantly invalidating every ' +
                    'other session platform-wide. Food search runs through a cascading facade in ' +
                    'nutritionService.ts — OpenFoodFacts → FatSecret (OAuth 1.0) → USDA FDC → custom ' +
                    'ingredients — until it gets hits. The Stripe webhook is strict and ack-first: verify ' +
                    'the signature on the raw body, write an idempotency marker (a unique eventId index; ' +
                    'a duplicate-key error short-circuits with 200 OK), return received:true within ~100ms ' +
                    'to avoid retries, and only then process the event asynchronously, deleting the marker ' +
                    'on failure so Stripe’s retry can fire. On the frontend the whole admin dashboard is ' +
                    'React.lazy-loaded so regular users never download it, monolithic pages were split ' +
                    'into focused hooks and panels (the Food Diary page shrank from 991 to 278 lines), and ' +
                    'nutrient scaling (scaleFood) is centralized so scanner, favorites and search all share ' +
                    'one implementation.',
            },
            {
                heading: 'Result',
                body:
                    'The cascading API approach plus a snapshot pattern for recipes (nutrient values are ' +
                    'frozen when an item is added to a recipe) keeps the food diary consistent even if the ' +
                    'underlying food is later edited or deleted. The card-free trial lowers the entry ' +
                    'barrier massively — no payment details for 14 days of Premium — while a persistent ' +
                    'hasUsedTrial flag on the user model blocks repeat abuse. The admin panel computes ' +
                    'demographic and progress-based metrics (e.g. avgWeightLossPct, cohort nutrition ' +
                    'averages), letting the operator tune the 12-week program from real data.',
            },
            {
                heading: 'Key Takeaways',
                body:
                    'A few Express/Mongo pitfalls shaped the build. Because req.query is a getter in ' +
                    'Express 5, delete and Object.assign silently fail and coerced Zod values never reach ' +
                    'the controllers — solved by hard-redefining the whole query object with ' +
                    'Object.defineProperty in a validateQuery middleware. Mongoose auto-casts string IDs ' +
                    'to ObjectIds in normal queries but not inside aggregation $match, so pipelines ' +
                    'returned empty arrays until IDs were cast explicitly with new ' +
                    'mongoose.Types.ObjectId(userId). Missing optional values (steps, distance) turned ' +
                    'whole weekly sums to null until $ifNull was applied consistently. And Express matched ' +
                    '/recipes/:id before /recipes/range, reading "range" as an id — fixed by always ' +
                    'registering static routes before dynamic ones.',
            },
        ],
        images: [
            '03-home_wka7ms',
            '06-mood-pal_lb6lga',
            '08-activity_mtoiiu',
            '07-body-compass_d8ml18',
            '04-dashboard_aiqnog',
            '02-pricing_gwm0cm',
            '05-food-diary_hzkrgi',
        ],
    },
    {
        slug: 'redukt',
        title: 'Redukt – Recipes from Reels and Websites',
        started: '2026-06-21',
        role: 'Full-Stack Developer',
        summary:
            'Paste a cooking reel or recipe website link and get back a clean, editable ' +
            'recipe you own. Plan it into your week, send it to a shopping list sorted by ' +
            'aisle and cook it step by step. Gemini does the parsing behind Zod ' +
            'validation, nothing is saved until you confirm, and a chat assistant can ' +
            'work in your library over MCP.',
        tech: [
            'React',
            'TypeScript',
            'Tailwind v4',
            'Node.js',
            'Express.js',
            'MongoDB',
            'Gemini API',
            'MCP',
            'Cloudinary',
            'Docker',
        ],
        live: 'https://redukt.tail2593e2.ts.net',
        repo: 'https://github.com/jonas-fink/redukt',
        featured: true,
        teaser: {
            name: 'Redukt',
            icon: '/projects/icons/redukt.svg',
            line: 'Turn cooking reels into recipes you can actually cook.',
            tech: ['Gemini', 'Express.js', 'MongoDB'],
        },
        sections: [
            {
                heading: 'Situation',
                body:
                    'Recipe content lives in social-media reels, but the actual recipe is trapped ' +
                    'in a caption you have to scroll, screenshot and retype by hand. And a saved ' +
                    'recipe is only the start: planning the week, shopping and cooking then ' +
                    'happen in other apps or on paper. The goal was one URL in, one structured ' +
                    'recipe out, kept in your own library and usable all the way to the stove.',
            },
            {
                heading: 'Task',
                body:
                    'Build a full-stack app that takes an Instagram, TikTok, Facebook or YouTube ' +
                    'link, or any recipe website, and produces a clean, editable, persisted ' +
                    'recipe with user accounts, images and optional community sharing. The core ' +
                    'design constraint: extraction must not persist. Parsing returns an ephemeral ' +
                    'draft the user edits and only then saves, so the database never fills with ' +
                    'AI guesses. What began as the recipe scraper Reciply grew into a kitchen ' +
                    'tool with a planner, shopping list and cook mode, and was rebranded to ' +
                    'Redukt.',
            },
            {
                heading: 'Action',
                body:
                    'The pipeline is URL → scraper → AI parser → editable preview → save. The ' +
                    'scraper has two paths: video hosts go through yt-dlp (--dump-json, no ' +
                    'browser), every other site is read through its schema.org Recipe JSON-LD, ' +
                    'with an SSRF guard that rejects private and loopback hosts. Whisper ' +
                    'transcription and headless-browser fallbacks are documented but deliberately ' +
                    'not built. The text goes to Gemini with a responseSchema, every result is ' +
                    'Zod-validated before it reaches the client, and a daily cap limits ' +
                    'extractions across all users. Recipes can also be entered by hand and sorted ' +
                    'into private lists. The planner has week and month views with servings per ' +
                    'entry; the shopping list scales and merges quantities and groups them by ' +
                    'supermarket aisle using a multilingual keyword heuristic. Cook mode shows ' +
                    'one step at a time with only the ingredients that step uses, supports ' +
                    'swiping and keeps the screen on via the Wake Lock API. Auth is JWT with ' +
                    'short-lived access tokens (15 min) plus rotating refresh tokens (7 days, ' +
                    'stored as a SHA-256 hash, delivered as an httpOnly cookie) with reuse ' +
                    'detection, bcrypt (cost 12), and ownership scoping on every read, write and ' +
                    'delete. In the community feed users copy recipes as independent snapshots ' +
                    'and rate them on taste, difficulty and nutrition. Recipe identity is the ' +
                    'sourceUrl: duplicates return a 409, backed by unique indexes so concurrent ' +
                    'requests cannot slip through. An MCP endpoint with a personal, revocable ' +
                    'token lets Claude or another assistant list, read, create and update ' +
                    'recipes, scoped to one user. One Docker image serves the API and the client ' +
                    'from a single origin; GitHub Actions builds it on every push and rebuilds it ' +
                    'weekly, because yt-dlp goes stale quickly.',
            },
            {
                heading: 'Result',
                body:
                    'Redukt runs end-to-end, from the link through the editable preview to the ' +
                    'plan, the shopping list and cook mode, as an installable, mobile-first PWA. ' +
                    'On Android it appears in the share sheet, so a reel can be shared straight ' +
                    'into it. A self-hosted instance is private by default: sign-ups are closed, ' +
                    'and extraction and the community feed sit behind the login. Tests on Node’s ' +
                    'built-in runner cover the recipe schema, the scraper, quantity merging and ' +
                    'the API, including ownership, ratings and the MCP tools. Extraction ' +
                    'deliberately stays limited to captions and structured page data, so a reel ' +
                    'that never writes its recipe down still has to be entered by hand.',
            },
            {
                heading: 'Key Takeaways',
                body:
                    'Keeping extract and save separate turned out to be the key architectural ' +
                    'call: the database only holds recipes a person confirmed. Writing down the ' +
                    'Whisper and headless fallbacks instead of building them kept the first ' +
                    'version shippable, and JSON-LD later opened up recipe websites without a ' +
                    'browser. Duplicate protection started as app-level checks only; once ' +
                    'concurrent requests mattered, unique indexes had to back them. Express 5’s ' +
                    'async forwarding removed around 16 redundant try/catch blocks. The obvious ' +
                    'next step is swapping the in-memory caches for Redis, already marked at the ' +
                    'call site.',
            },
        ],
        images: [
            '/projects/redukt/landing.webp',
            '/projects/redukt/extract-preview.webp',
            '/projects/redukt/library.webp',
            '/projects/redukt/planner.webp',
            '/projects/redukt/cart-aisles.webp',
            '/projects/redukt/cook-mode.webp',
        ],
    },
    {
        slug: 'docket',
        title: 'Docket – Shared Project Boards',
        started: '2026-09-15',
        role: 'Full-Stack Developer',
        summary:
            'A shared project board for a small team: tasks, an archive, files and ' +
            'invites in one place that people and agents (Cursor, Claude, ChatGPT) ' +
            'read and write alike. Membership stays the boundary — an agent acts as ' +
            'the signed-in user and only sees that user’s projects.',
        tech: [
            'Next.js',
            'React',
            'TypeScript',
            'Tailwind v4',
            'Postgres',
            'Auth.js',
            'MCP',
            'Cloudflare R2',
            'Docker',
        ],
        live: 'https://docket.tail2593e2.ts.net',
        repo: 'https://github.com/jonas-fink/docket',
        featured: true,
        teaser: {
            name: 'Docket',
            icon: '/projects/icons/docket.svg',
            line: 'Shared project boards for small teams and their AI agents.',
            tech: ['Next.js', 'Postgres', 'MCP'],
        },
        sections: [
            {
                heading: 'Situation',
                body:
                    'On a small team, work on a project is split across the board, the ' +
                    'chat, and an assistant’s session. Status, assignment, checklists and ' +
                    'files live in one place, the next instruction to Cursor, Claude or ' +
                    'ChatGPT in another, and none of it knows who is actually a member of ' +
                    'the project. An agent that is supposed to create a task needs either ' +
                    'a second source of truth or an access path that reaches further than ' +
                    'the account of the person who asked. There was no single surface on ' +
                    'which a person and an agent read and write the same projects, with ' +
                    'the agent limited to the projects of the signed-in user.',
            },
            {
                heading: 'Task',
                body:
                    'The goal was a board for a small team: projects with the statuses ' +
                    'open, in progress and done, an archive, priority, assignees, ' +
                    'subtasks, invite links and files. The non-goals defined the task ' +
                    'almost as much as the goals: no second Jira with sprints, estimates ' +
                    'and custom workflows, and no general agent platform that connects ' +
                    'arbitrary tools. Technically, the task was to design one write path ' +
                    'that the interface and the agent tools share, that checks membership ' +
                    'in that path rather than in every caller, and to provide an agent ' +
                    'sign-in that connectors can finish. Connectors cannot reach localhost ' +
                    'or any port other than 443, so reachability was part of the task ' +
                    'rather than a deploy step that comes afterwards.',
            },
            {
                heading: 'Action',
                body:
                    'The application is a Next.js 16 app (App Router, React 19, TypeScript, ' +
                    'Tailwind v4) with Postgres via the postgres driver on Supabase, no ORM, Zod ' +
                    'at the write boundaries, and Auth.js credentials whose passwords are hashed ' +
                    'with bcrypt. Task writes go through a single module, task-writes: a ' +
                    'transaction checks project_members first and only then inserts or updates. ' +
                    'Server Actions in the UI and the six MCP tools (docket_list_projects, ' +
                    'docket_list_tasks, docket_create_task, docket_create_subtask, ' +
                    'docket_update_task, docket_update_subtask) call that same module, so a task ' +
                    'created by an agent passes the same rules as one from the form. Agent ' +
                    'authentication deliberately has a single verifier. A bearer key with the ' +
                    'dkt_ prefix is stored as a SHA-256 hash, shown to the user only once, and ' +
                    'capped at ten keys per account. Claude and ChatGPT arrive via OAuth with an ' +
                    'authorization code and PKCE S256; only claude.ai and chatgpt.com are ' +
                    'accepted as clients, the authorization code is deleted on exchange, and the ' +
                    'access token is itself a row in api_keys. The MCP handler therefore never ' +
                    'grows a second auth path. Invite links store only the hash of the token, ' +
                    'with expiry and revocation. Files live in a private R2 bucket; the upload ' +
                    'uses a short-lived presigned PUT URL, the row stays pending until the ' +
                    'object’s size and type are confirmed, at 50 MB and an allowlist of file ' +
                    'types. The archive is a status rather than a second table: the board shows ' +
                    'only open, in progress and done, while the summary route still counts ' +
                    'archived tasks, so completed history does not disappear when it leaves the ' +
                    'board. An optional Gemini narration only rephrases that deterministic ' +
                    'summary and runs only when a key is set. Login and sign-up are rate-limited. ' +
                    'The app ships as a Docker Compose stack: GitHub ' +
                    'Actions builds the image on every push to main, and the server pulls it from ' +
                    'a cron job, so no self-hosted runner executes code from a public repository. ' +
                    'The app container binds only 127.0.0.1:3000; a Tailscale sidecar serves it ' +
                    'through Funnel on port 443, because 443 on the host is already taken by ' +
                    'another application and connectors cannot reach a different port.',
            },
            {
                heading: 'Result',
                body:
                    'The application works for this scope and is running: signed-in members see ' +
                    'their boards, search the title and description of their own projects, invite ' +
                    'people by link, remove members — their assignments are cleared and the last ' +
                    'owner stays — create tasks with priority, due date and a checklist, move ' +
                    'finished work into the archive, and attach files to a project or a task, ' +
                    'sorted into folders. A calendar shows due dates across all boards, in-app ' +
                    'notifications report invites and assignments, and an owner can hand a ' +
                    'project over. The same person can connect an agent under their account; the ' +
                    'agent lists and writes only where they are a member. Open and deliberately ' +
                    'not hidden: only the rate limiter has automated tests; the schema is applied ' +
                    'by hand in the Supabase SQL editor and not by the container; the app role ' +
                    'bypasses row-level security, yet RLS is on and there are no policies for ' +
                    'anon, so a leaked anon key cannot read the tables, including password hashes ' +
                    'and invite tokens; OAuth access tokens last seven days; a Gemini briefing ' +
                    'sends task text to Google and runs only when GEMINI_API_KEY is set.',
            },
            {
                heading: 'Key Takeaways',
                body:
                    'One shared write module mattered more than a second API. The ' +
                    'interface and the agent pass through the same transaction, the same ' +
                    'membership check and the same Zod boundaries, so the two entrances ' +
                    'cannot drift apart. Reusing the OAuth access token as a row in ' +
                    'api_keys kept MCP authentication to a single function: the handler ' +
                    'checks a hash and receives a user id, whether the key was created ' +
                    'by hand or exchanged by Claude. The biggest lesson was in the ' +
                    'deploy. Funnel on port 443 was a product requirement, not an ' +
                    'afterthought, because a connector that cannot reach localhost or an ' +
                    'occupied host port effectively does not have the feature. For the ' +
                    'step beyond a personal tailnet, the next steps would be a test ' +
                    'suite exactly where a silent regression would be expensive — ' +
                    'membership and token exchange — an env check at startup that ' +
                    'reports missing R2 or Gemini credentials instead of at the first ' +
                    'upload, and access tokens shorter than today’s seven days.',
            },
        ],
        images: [
            '/projects/docket/board.webp',
            '/projects/docket/projects.webp',
            '/projects/docket/task.webp',
            '/projects/docket/calendar.webp',
        ],
    },
    {
        slug: 'zugute',
        title: 'Zugute – Benefits Check for Households',
        started: '2026-09-09',
        role: 'Full-Stack Developer',
        summary:
            'Nine German social benefits, one short questionnaire: Zugute estimates ' +
            'whether an application is worth making, roughly how much to expect, and ' +
            'where to apply. The check is anonymous and stores nothing. Every rule is ' +
            'implemented from the law, and where the data is not enough the app says so ' +
            'instead of guessing.',
        tech: [
            'React',
            'TypeScript',
            'Tailwind v4',
            'Node.js',
            'Express.js',
            'MongoDB',
            'Zod',
            'Vitest',
            'Docker',
        ],
        repo: 'https://github.com/jonas-fink/zugute',
        featured: true,
        teaser: {
            name: 'Zugute',
            icon: '/projects/icons/zugute.svg',
            line: 'Check which German social benefits are worth applying for.',
            tech: ['Express.js', 'MongoDB', 'Zod'],
        },
        sections: [
            {
                heading: 'Situation',
                body:
                    'In Germany, support for low-income households is spread across many laws and ' +
                    'offices: housing benefit, child supplement, advance child maintenance, ' +
                    'parental allowance, student aid, basic income support. The benefits also ' +
                    'affect each other. One can exclude another, count as income for it, or take ' +
                    'priority over it. Finding out what you are entitled to usually takes an ' +
                    'appointment at an advice centre or prior knowledge that people under ' +
                    'financial pressure rarely have. In more than ten years of social work I saw ' +
                    'how often money goes unclaimed for exactly this reason.',
            },
            {
                heading: 'Task',
                body:
                    'Build a web app that lets people check on their own whether an application ' +
                    'is worthwhile and what order of magnitude to expect. It had to cover nine ' +
                    'benefits and the interactions between them. Three constraints shaped the ' +
                    'design. A silently wrong amount is worse than an honest “we cannot check ' +
                    'this”. The anonymous check must not store anything, because income, rent and ' +
                    'family details are sensitive. And because rates and allowances change every ' +
                    'year, the app has to know when its own figures are out of date.',
            },
            {
                heading: 'Action',
                body:
                    'Zugute is an npm-workspaces monorepo with a React app, an Express 5 API, ' +
                    'shared Zod schemas and a framework-free package that holds all the benefit ' +
                    'rules. That package may not import Express, Mongoose or the file system, ' +
                    'which an ESLint rule enforces, so each calculation can be tested without a ' +
                    'server or database. Each benefit is a pure module that knows only the ' +
                    'household. A single orchestrator knows how benefits relate: declarative ' +
                    'rules cover exclusions and income offsets, and a separate step tests whether ' +
                    'child supplement and housing benefit together avoid the need for basic ' +
                    'income support. The rule modules were written test-first, from researched ' +
                    'specifications with legal references and worked examples. Rates live in ' +
                    'versioned sets with an expiry date; CI fails when a value that is still ' +
                    'awaiting confirmation reaches its review date. Rent levels for 10,712 ' +
                    'municipalities ship with the repository, so a result can be reproduced from ' +
                    'code and input alone. For local offices the API queries the ' +
                    'public-administration directory PVOG from the server, so the operator never ' +
                    'sees users’ IP addresses, and if several offices are equally plausible it ' +
                    'shows none rather than guessing. Accounts are optional: saved households are ' +
                    'encrypted with AES-256-GCM, passwords use Argon2id, refresh tokens rotate ' +
                    'with reuse detection, saving requires explicit consent, and inactive ' +
                    'accounts are deleted after a warning. The interface targets WCAG 2.1 AA, ' +
                    'with contrast pairs covered by tests.',
            },
            {
                heading: 'Result',
                body:
                    'All nine benefits calculate, including their effects on each other. The ' +
                    'report shows a likely entitlement, a monthly amount, the reasons, the ' +
                    'documents needed, the way to apply and follow-up benefits such as school ' +
                    'supplies. More than 800 automated tests cover the rules, the API and the ' +
                    'interface. The app runs in Docker on my own server but is not public yet. ' +
                    'Still open before launch: the legal texts, an e-mail provider for accounts, ' +
                    'a rehearsed backup restore, and a comparison of the parental allowance ' +
                    'figures with the official calculator. Zugute gives a non-binding estimate, ' +
                    'not legal advice.',
            },
            {
                heading: 'Key Takeaways',
                body:
                    'The hard part was not the individual formulas but the way they interact. ' +
                    'Keeping every module pure and putting all relationships into one ' +
                    'orchestrator made those interactions visible and testable. “Cannot be ' +
                    'checked” is a full result in its own right, not an error, and that made the ' +
                    'app more trustworthy rather than less complete. Treating the legal status as ' +
                    'versioned data with an expiry date turns a forgotten yearly update into a ' +
                    'failing build instead of a wrong answer. And data minimisation is most ' +
                    'reliable as architecture: the anonymous check cannot leak what it has no ' +
                    'path to store.',
            },
        ],
        images: [
            '/projects/zugute/start.webp',
            '/projects/zugute/selection.webp',
            '/projects/zugute/housing.webp',
            '/projects/zugute/report.webp',
        ],
    },
    {
        slug: 'pixelboard',
        title: 'Pixelboard – Live Scoreboard for Gaming Events',
        started: '2026-08-22',
        role: 'Full-Stack Developer',
        summary:
            'A live scoreboard for gaming tournaments and workshops, built for Future ' +
            'Space Kassel. Results are entered on a tablet and appear on the big screen ' +
            'without a refresh. Lap times, goals and points are combined into one fair ' +
            'overall ranking, and the award ceremony can be revealed step by step.',
        tech: [
            'React',
            'TypeScript',
            'Tailwind v4',
            'Node.js',
            'Express.js',
            'MongoDB',
            'Socket.IO',
            'Docker',
        ],
        live: 'https://pixelboard.dev',
        repo: 'https://github.com/jonas-fink/leaderboard',
        featured: false,
        sections: [
            {
                heading: 'Situation',
                body:
                    'Future Space Kassel is a social club that runs gaming-related educational ' +
                    'events, mostly for children and teenagers: tournaments, workshops and event ' +
                    'nights. Several disciplines run in parallel, for example a racing game ' +
                    'against the clock, a sports game played head-to-head and an arcade game for ' +
                    'points. There was no shared, visible ranking. The audience cannot see ' +
                    'results kept on paper or in a spreadsheet, and lap times, goals and points ' +
                    'cannot simply be added up to find an overall winner.',
            },
            {
                heading: 'Task',
                body:
                    'Build a scoreboard that works on a cinema screen in front of a large group ' +
                    'of children and can be reused for later workshops. Input and display had to ' +
                    'be separate devices with no manual refresh in between. The overall ranking ' +
                    'had to be fair across completely different metrics, including ties. The ' +
                    'board had to be readable from a distance, usable by staff who are running an ' +
                    'event at the same time, and flexible enough for solo and team tournaments, ' +
                    'any game and several organisers with their own accounts.',
            },
            {
                heading: 'Action',
                body:
                    'The board, the award ceremony and the control panel are three views of one ' +
                    'React app, backed by Express 5, MongoDB and Socket.IO. REST writes, the ' +
                    'socket only distributes: after every score the server recalculates the ' +
                    'complete board state and sends all of it rather than a delta, so a screen ' +
                    'that was briefly offline is correct again with the next event. Polling every ' +
                    '30 seconds acts as a safety net. Only the placement counts towards the ' +
                    'overall ranking, never the raw value, which makes milliseconds and goals ' +
                    'comparable without conversion. Tied entrants share the average of the points ' +
                    'for the places they occupy, so the total number of points stays constant, ' +
                    'and ties in the overall ranking are resolved the Olympic way, by number of ' +
                    'first places, then second places. Head-to-head games use a league table with ' +
                    'goal difference. Ranking, points, standings and announcements are pure ' +
                    'functions on plain objects, written test-first and free of database access. ' +
                    'Zod schemas in a shared folder form a single contract for client and server. ' +
                    'The layout scales from one canvas unit, because the screen’s resolution was ' +
                    'not known in advance. Accounts use scrypt hashes, httpOnly session cookies, ' +
                    'e-mail verification and quotas; requests for another organiser’s data return ' +
                    'a 404. Everything ships as one Docker container on my own server, reachable ' +
                    'through a Cloudflare Tunnel.',
            },
            {
                heading: 'Result',
                body:
                    'The board ran live on the big screen at an event night in a cinema. The ' +
                    'children followed their placements and overtakes in real time while results ' +
                    'were entered on a tablet at the side, and the screen did not have to be ' +
                    'touched all evening. A one-off event tool became a reusable product: ' +
                    'organisers create their own tournaments, games and teams, and Future Space ' +
                    'has used it both for events on the cinema screen and in its workshops. More ' +
                    'than 100 automated tests cover the scoring logic, authentication and ' +
                    'e-mails.',
            },
            {
                heading: 'Key Takeaways',
                body:
                    'Sending the full state instead of deltas was the simplest decision with the ' +
                    'biggest effect: the payload is only a few kilobytes, and client and server ' +
                    'cannot drift apart. Ranking by placement settled the fairness question ' +
                    'before any code was written, and writing the scoring rules test-first paid ' +
                    'off with ties, where intuition is often wrong. Separating input and display ' +
                    'also shaped the design: a screen without a single control cannot be operated ' +
                    'incorrectly in the middle of an event.',
            },
        ],
        images: [
            '/projects/pixelboard/board.webp',
            '/projects/pixelboard/award-ceremony.webp',
            '/projects/pixelboard/control-panel.webp',
        ],
    },
];

// newest first, wherever an entry sits in the array above
export const caseStudies = studies.sort((a, b) =>
    b.started.localeCompare(a.started),
);

import type { Locale } from '../i18n/config';
import { caseStudyTranslations } from './case-studies.i18n';

// Merge DE/ES overrides over the English base. Omitted fields fall back to English.
const localize = (c: CaseStudy, lang: Locale): CaseStudy => {
    if (lang === 'en') return c;
    const t = caseStudyTranslations[c.slug]?.[lang];
    if (!t) return c;
    return {
        ...c,
        title: t.title ?? c.title,
        summary: t.summary ?? c.summary,
        teaser: c.teaser && {
            ...c.teaser,
            line: t.teaserLine ?? c.teaser.line,
        },
        sections: t.sections ?? c.sections,
    };
};

export const getLocalizedStudies = (lang: Locale): CaseStudy[] =>
    caseStudies.map((c) => localize(c, lang));

export const getCaseStudy = (slug: string, lang: Locale) => {
    const c = caseStudies.find((s) => s.slug === slug);
    return c ? localize(c, lang) : undefined;
};
