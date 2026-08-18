import type { InsightPost } from "@/types/insight";

const L = (en: string, uk: string) => ({ en, uk });
const T = (en: string[], uk: string[]) => ({ en, uk });

export const insightPosts: InsightPost[] = [
  {
    slug: "how-to-choose-a-custom-software-partner",
    date: "2026-03-12",
    readMinutes: 8,
    image: "/img/blog/leaf.webp",
    imageWidth: 1170,
    imageHeight: 800,
    title: L(
      "How to Choose a Custom Software Partner in 2026",
      "Як обрати партнера з кастомної розробки у 2026",
    ),
    excerpt: L(
      "Price is the worst first filter. Here is what founders should check before signing with a development partner.",
      "Ціна — найгірший перший фільтр. На що дивитись фаундеру, перш ніж підписувати контракт із командою розробки.",
    ),
    tags: T(
      ["Software", "Agency", "Founders"],
      ["Софт", "Агенція", "Фаундери"],
    ),
    quote: {
      text: L(
        "A cheap team that ships the wrong product is the most expensive option in the room.",
        "Дешева команда, яка збирає не той продукт, — найдорожчий варіант за столом.",
      ),
      cite: L("/ Dimitriy Caliber", "/ Dimitriy Caliber"),
    },
    chapters: [
      {
        title: L("Start with the problem, not the stack", "Починайте з проблеми, не зі стеку"),
        paragraphs: [
          L(
            "Most RFPs open with a list of technologies. That is backwards. A partner should first prove they understand the business constraint: time to revenue, compliance, a messy legacy system, or a market that will not wait. If they jump to React, Flutter, or an AI layer before they can restate your problem in plain language, keep looking.",
            "Більшість брифів починаються зі списку технологій. Це навпаки. Партнер спершу має показати, що розуміє бізнес-обмеження: час до виручки, комплаєнс, застарілу систему чи ринок, який не чекає. Якщо одразу стрибають у React, Flutter чи шар AI, не переказавши задачу простими словами — шукайте далі.",
          ),
          L(
            "Ask them to describe a similar product they shipped, including what they would not do again. Specifics beat a polished case-study deck. You want a team that has already paid the tuition on a problem close to yours.",
            "Попросіть описати схожий продукт, який вони вже випустили, і що більше не повторили б. Конкретика сильніша за гарну презентацію. Вам потрібна команда, яка вже заплатила за навчання на задачі, близькій до вашої.",
          ),
        ],
      },
      {
        title: L("Look at how they run discovery", "Дивіться, як вони ведуть discovery"),
        paragraphs: [
          L(
            "A serious partner will not quote a full build from a one-page brief. They will want a short discovery: users, constraints, success metrics, and a cut of the first release. That is not upselling. That is how you avoid building a six-month roadmap for a two-month window.",
            "Серйозний партнер не оцінить увесь продукт з односторінкового брифу. Він запропонує короткий discovery: користувачі, обмеження, метрики успіху і зріз першого релізу. Це не апсейл. Так ви не будуєте піврічний роадмап під двомісячне вікно.",
          ),
        ],
        list: [
          L("Who owns product decisions week to week?", "Хто приймає продуктові рішення щотижня?"),
          L("How are scope changes written down and priced?", "Як фіксують і оцінюють зміну скоупу?"),
          L("What does the first demo actually include?", "Що реально входить у перше демо?"),
        ],
      },
      {
        title: L("Check delivery, not just design", "Перевіряйте поставку, не лише дизайн"),
        paragraphs: [
          L(
            "Ask for a walkthrough of their process after kickoff: branching, reviews, staging, QA, and how production incidents are handled. If the answer is “we are agile” with no cadence, you are buying a vibe, not a system. Also ask who stays after launch. A partner that disappears at go-live leaves you with a product you cannot operate.",
            "Попросіть пройти процес після старту: гілки, рев’ю, стейджинг, QA і як закривають інциденти в проді. Якщо відповідь «ми agile» без ритму — ви купуєте атмосферу, не систему. Запитайте, хто лишається після запуску. Партнер, який зникає в день релізу, лишає продукт, яким ви не можете керувати.",
          ),
        ],
      },
      {
        title: L("Price last, structure first", "Ціну — наостанок, структуру — спочатку"),
        paragraphs: [
          L(
            "Compare two or three partners on the same slice of work, not on a fantasy full-product number. Look at communication, senior involvement, and what is excluded. The right partner is the one who can say no to a feature that will delay revenue — and explain why in one paragraph.",
            "Порівнюйте двох-трьох партнерів на одному зрізі роботи, а не на фантазійній сумі «за весь продукт». Дивіться на комунікацію, участь сеньйорів і що виключено з оцінки. Правильний партнер — той, хто вміє сказати «ні» фічі, яка відкладе виручку, і пояснити це одним абзацом.",
          ),
        ],
      },
    ],
  },
  {
    slug: "how-much-does-it-cost-to-build-an-mvp",
    date: "2026-01-20",
    readMinutes: 7,
    image: "/img/blog/girl_video_img.png",
    imageWidth: 3456,
    imageHeight: 1944,
    video: "/img/blog/girl_video.mp4",
    title: L(
      "How Much Does It Cost to Build an MVP",
      "Скільки коштує зробити MVP",
    ),
    excerpt: L(
      "An honest range for a first release — what is included, what is not, and where budgets actually go.",
      "Чесний діапазон для першого релізу: що входить, що ні, і куди насправді йде бюджет.",
    ),
    tags: T(["MVP", "Budget", "Product"], ["MVP", "Бюджет", "Продукт"]),
    quote: {
      text: L(
        "An MVP is not a cheaper version of the full product. It is the smallest thing that can teach you something expensive.",
        "MVP — це не дешевша версія повного продукту. Це найменша річ, яка може навчити вас чогось дорогого.",
      ),
      cite: L("/ Dimitriy Caliber", "/ Dimitriy Caliber"),
    },
    chapters: [
      {
        title: L("What “MVP” should mean", "Що має означати MVP"),
        paragraphs: [
          L(
            "If the first version tries to please every stakeholder, it is not an MVP. It is a compressed v1. A useful MVP has one primary user, one core job, and a way to measure whether that job got done. Everything else is a backlog, not a launch requirement.",
            "Якщо перша версія намагається задовольнити всіх стейкхолдерів — це не MVP. Це стиснутий v1. Корисний MVP має одного основного користувача, одну ключову задачу і спосіб виміряти, чи її виконано. Решта — беклог, не вимога до запуску.",
          ),
        ],
      },
      {
        title: L("Where the money goes", "Куди йдуть гроші"),
        paragraphs: [
          L(
            "Budgets usually split across discovery, design, engineering, and a thin layer of infrastructure. Engineering takes most of it. What founders underestimate is integration work: auth, payments, email, admin, and the unglamorous glue that makes a demo feel like a product. That glue is often 30–40% of the first release.",
            "Бюджет зазвичай ділиться між discovery, дизайном, інженерією і тонким шаром інфраструктури. Інженерія забирає більшість. Фаундери недооцінюють інтеграції: логін, платежі, пошта, адмінка і «клей», через який демо стає продуктом. Цей клей часто 30–40% першого релізу.",
          ),
        ],
        list: [
          L("Discovery and scope: 10–15%", "Discovery і скоуп: 10–15%"),
          L("UI and product design: 15–25%", "UI і продакт-дизайн: 15–25%"),
          L("Engineering and QA: 50–65%", "Інженерія і QA: 50–65%"),
          L("Infra, analytics, launch support: 5–10%", "Інфра, аналітика, підтримка запуску: 5–10%"),
        ],
      },
      {
        title: L("A practical range", "Практичний діапазон"),
        paragraphs: [
          L(
            "For a focused web MVP with a small team, think in months, not a one-week prototype. A narrow tool can land in 6–10 weeks. A marketplace, health workflow, or anything with roles and payments usually needs 3–5 months for something you can put in front of real users. Quotes far below that either skip QA or skip the hard parts.",
            "Для сфокусованого веб-MVP з невеликою командою думайте місяцями, не тижневим прототипом. Вузький інструмент можна зібрати за 6–10 тижнів. Маркетплейс, health-флоу чи будь-що з ролями й платежами зазвичай потребує 3–5 місяців, щоб показати реальним користувачам. Оцінки значно нижчі або без QA, або без складних частин.",
          ),
        ],
      },
      {
        title: L("How to keep the first release honest", "Як не роздути перший реліз"),
        paragraphs: [
          L(
            "Write a “not in v1” list before you write the feature list. Protect one metric: sign-ups, paid conversions, or weekly active use. If a request does not move that metric, it waits. That discipline is cheaper than any discount a vendor can offer.",
            "Складіть список «не в v1» раніше за список фіч. Захистіть одну метрику: реєстрації, оплати чи щотижневе використання. Якщо запит її не рухає — він чекає. Ця дисципліна дешевша за будь-яку знижку вендора.",
          ),
        ],
      },
    ],
  },
  {
    slug: "build-vs-buy-when-custom-software-pays-off",
    date: "2025-10-08",
    readMinutes: 7,
    image: "/img/blog/multicolor_glASS.webp",
    imageWidth: 1200,
    imageHeight: 800,
    title: L(
      "Build vs Buy: When Custom Software Pays Off",
      "Build vs Buy: коли кастомний софт окупається",
    ),
    excerpt: L(
      "SaaS is faster until it is not. A simple test for when a custom product becomes the cheaper path.",
      "SaaS швидший — до певної межі. Простий тест, коли власний продукт стає дешевшим шляхом.",
    ),
    tags: T(
      ["Strategy", "SaaS", "Custom"],
      ["Стратегія", "SaaS", "Кастом"],
    ),
    quote: {
      text: L(
        "Buy the commodity. Build the advantage. Mixing those two up is how roadmaps stall.",
        "Купуйте commodity. Будуйте перевагу. Якщо їх переплутати — роадмап зупиняється.",
      ),
      cite: L("/ Dimitriy Caliber", "/ Dimitriy Caliber"),
    },
    chapters: [
      {
        title: L("Buy what does not differentiate you", "Купуйте те, що вас не відрізняє"),
        paragraphs: [
          L(
            "Payroll, email, basic CRM, and accounting should almost never be custom. Those markets are mature, and you will not win by rebuilding them. Custom work pays off when the workflow is the product: a specific operational process, a unique data model, or a customer experience you cannot get from a template.",
            "Зарплата, пошта, базовий CRM і бухгалтерія майже ніколи не мають бути кастомними. Ці ринки зрілі, і ви не виграєте, переписуючи їх. Кастом окупається, коли процес і є продуктом: унікальний операційний флоу, своя модель даних або досвід, якого немає в шаблоні.",
          ),
        ],
      },
      {
        title: L("The hidden cost of “just one more integration”", "Прихована ціна «ще однієї інтеграції»"),
        paragraphs: [
          L(
            "Teams often stitch five tools together and call it a platform. Each connector is a small cost until someone leaves, an API changes, or a customer needs a flow that none of the tools own. At that point you are paying SaaS fees plus a full-time person to babysit the glue. That is usually the moment custom software becomes cheaper over 18–24 months.",
            "Команди часто зшивають п’ять сервісів і називають це платформою. Кожен конектор коштує мало — доки хтось не звільниться, API не зміниться, або клієнту не знадобиться флоу, якого немає в жодному інструменті. Тоді ви платите за SaaS плюс людину, яка няньчить клей. Зазвичай саме тоді кастом стає дешевшим на горизонті 18–24 місяці.",
          ),
        ],
      },
      {
        title: L("A decision test", "Тест для рішення"),
        paragraphs: [
          L(
            "If two competitors can buy the same stack and look identical, you do not have an advantage. If your operators invent workarounds every week, the tool is fighting the business. If data has to live in one place for reporting, compliance, or AI features, owning the core system starts to matter.",
            "Якщо два конкуренти купують той самий стек і виглядають однаково — переваги немає. Якщо оператори щотижня вигадують обхідні шляхи — інструмент воює з бізнесом. Якщо дані мають жити в одному місці для звітності, комплаєнсу чи AI — власне ядро починає мати значення.",
          ),
        ],
        list: [
          L("Is this workflow unique to us?", "Цей процес унікальний саме для нас?"),
          L("Will we still need this in three years?", "Чи потрібен він нам за три роки?"),
          L("Can a vendor change pricing or kill the feature?", "Чи може вендор змінити ціну або прибрати фічу?"),
        ],
      },
      {
        title: L("Hybrid is usually the answer", "Часто відповідь — гібрид"),
        paragraphs: [
          L(
            "Build the core. Buy the edges. Use Stripe, not a homemade payments stack. Use a proven auth provider. Put your domain logic, customer data, and the screens that sell the product under your control. That mix is how most of our clients get speed without painting themselves into a corner.",
            "Будуйте ядро. Купуйте краї. Stripe, а не самописний білінг. Перевірений auth. Доменна логіка, клієнтські дані й екрани, які продають продукт, — під вашим контролем. Саме так більшість наших клієнтів отримують швидкість і не заганяють себе в кут.",
          ),
        ],
      },
    ],
  },
  {
    slug: "how-to-add-ai-to-your-product-without-wasting-budget",
    date: "2025-07-16",
    readMinutes: 8,
    image: "/img/blog/robot.png",
    imageWidth: 2048,
    imageHeight: 1152,
    title: L(
      "How to Add AI to Your Product Without Wasting Budget",
      "Як додати AI в продукт і не спалити бюджет",
    ),
    excerpt: L(
      "Treat AI as a feature with a job, not a slide. Where it pays off — and where it is theatre.",
      "AI — це фіча з роботою, не слайд. Де вона окупається, а де це театр.",
    ),
    tags: T(["AI", "Product", "Budget"], ["AI", "Продукт", "Бюджет"]),
    quote: {
      text: L(
        "If you cannot name the user, the input, and the decision the model helps with, you are not building AI. You are decorating a roadmap.",
        "Якщо не можете назвати користувача, вхід і рішення, з яким допомагає модель, ви не будуєте AI. Ви прикрашаєте роадмап.",
      ),
      cite: L("/ Dimitriy Caliber", "/ Dimitriy Caliber"),
    },
    chapters: [
      {
        title: L("Start with a boring job", "Почніть з нудної задачі"),
        paragraphs: [
          L(
            "The AI features that survive contact with users are rarely “chat with our brand.” They classify tickets, extract fields from documents, draft a first response, or rank what a human should look at next. Pick a repetitive, measurable task. Then wrap a model around it with a human in the loop.",
            "AI-фічі, які виживають після зустрічі з користувачами, рідко звучать як «поспілкуйся з брендом». Вони класифікують тікети, витягують поля з документів, пишуть чернетку відповіді або ранжують, на що людині дивитись далі. Оберіть повторювану, вимірювану задачу. Потім обгорніть модель навколо неї з людиною в контурі.",
          ),
        ],
      },
      {
        title: L("Budget the unsexy parts", "Бюджетуйте негламурне"),
        paragraphs: [
          L(
            "Model calls are not the expensive part. Prompt iteration, evaluation, fallbacks, logging, and the UI that lets a user correct a bad answer — that is the work. Plan for a thin slice in production, not a lab demo. If you cannot measure precision on real data in week two, pause the spend.",
            "Виклики моделі — не найдорожче. Ітерації промптів, оцінка якості, фолбеки, логи і UI, де користувач виправляє погану відповідь — ось робота. Плануйте тонкий зріз у проді, не лабораторне демо. Якщо за два тижні не можете виміряти точність на реальних даних — зупиніть витрати.",
          ),
        ],
      },
      {
        title: L("Keep the product honest", "Тримайте продукт чесним"),
        paragraphs: [
          L(
            "Do not ship medical, legal, or financial claims from a model without a review path. Users forgive a slow feature. They do not forgive confident nonsense. For health and regulated products, AI should assist a specialist, not impersonate one.",
            "Не випускайте медичні, юридичні чи фінансові твердження від моделі без шляху перевірки. Користувачі пробачать повільну фічу. Не пробачать впевнену нісенітницю. У health і регульованих продуктах AI має допомагати спеціалісту, а не зображати його.",
          ),
        ],
        list: [
          L("What happens when the model is wrong?", "Що відбувається, коли модель помиляється?"),
          L("Who can override the output?", "Хто може перевизначити результат?"),
          L("Where is user data stored and for how long?", "Де зберігаються дані користувача і як довго?"),
        ],
      },
      {
        title: L("Ship a wedge, then expand", "Запустіть клин, потім розширюйте"),
        paragraphs: [
          L(
            "One reliable copilot inside an existing workflow beats a new “AI product” with no users. Once the wedge works, you have data, prompts, and trust. That is when a broader assistant becomes rational — not before.",
            "Один надійний копілот у наявному процесі кращий за новий «AI-продукт» без користувачів. Коли клин спрацював, у вас є дані, промпти і довіра. Ось тоді ширший асистент стає раціональним — не раніше.",
          ),
        ],
      },
    ],
  },
  {
    slug: "product-discovery-before-we-write-code",
    date: "2025-04-02",
    readMinutes: 6,
    image: "/img/blog/forest.jpg",
    imageWidth: 1920,
    imageHeight: 2397,
    title: L(
      "What Happens Before We Write Code: Product Discovery",
      "Що відбувається до коду: product discovery",
    ),
    excerpt: L(
      "The cheapest week on a project is the one where you still have not opened the repo.",
      "Найдешевший тиждень проєкту — той, де репозиторій ще не відкривали.",
    ),
    tags: T(
      ["Discovery", "Process", "Scope"],
      ["Discovery", "Процес", "Скоуп"],
    ),
    quote: {
      text: L(
        "Most overruns are not engineering problems. They are unanswered product questions that showed up in sprint three.",
        "Більшість зривів — не інженерні проблеми. Це продуктові питання без відповіді, які вилізли в третьому спринті.",
      ),
      cite: L("/ Dimitriy Caliber", "/ Dimitriy Caliber"),
    },
    chapters: [
      {
        title: L("What discovery is for", "Навіщо потрібен discovery"),
        paragraphs: [
          L(
            "Discovery is not a workshop to make slides. It is a short, paid phase to name the user, the first release, and the risks. You leave with a scope you can estimate, not a vision deck. If everyone still disagrees on who the product is for, you are not ready to staff a team.",
            "Discovery — не воркшоп заради слайдів. Це короткий оплачений етап, щоб назвати користувача, перший реліз і ризики. На виході — скоуп, який можна оцінити, а не візійна презентація. Якщо досі немає згоди, для кого продукт, команду збирати рано.",
          ),
        ],
      },
      {
        title: L("What we actually do", "Що ми робимо насправді"),
        paragraphs: [
          L(
            "We map the current process, list the jobs to be done, and cut a v1 that can be demoed. We flag third-party dependencies, data you do not have yet, and decisions only the founder can make. The output is a backlog with priorities, a clickable or documented flow, and a delivery plan with assumptions written down.",
            "Ми мапимо поточний процес, збираємо jobs to be done і ріжемо v1, який можна показати. Позначаємо залежності від сервісів, дані, яких ще немає, і рішення, які може прийняти лише фаундер. На виході — беклог з пріоритетами, клікабельний або описаний флоу і план поставки із зафіксованими припущеннями.",
          ),
        ],
        list: [
          L("Primary user and success metric", "Основний користувач і метрика успіху"),
          L("In-scope / out-of-scope for v1", "В скоупі / поза скоупом для v1"),
          L("Open questions with owners", "Відкриті питання з відповідальними"),
        ],
      },
      {
        title: L("Why skipping it feels faster", "Чому його хочеться пропустити"),
        paragraphs: [
          L(
            "Skipping discovery feels like momentum. Then week four arrives and the “simple admin” needs five roles, the API you counted on is invite-only, and design is still arguing about the home screen. You will do discovery anyway. You can do it cheaply at the start, or expensively in production.",
            "Пропустити discovery здається імпульсом. Потім настає четвертий тиждень: «проста адмінка» потребує п’яти ролей, API лише за інвайтом, а дизайн досі сперечається про головний екран. Discovery ви все одно зробите. Або дешево на старті, або дорого в проді.",
          ),
        ],
      },
      {
        title: L("How long it should take", "Скільки це має тривати"),
        paragraphs: [
          L(
            "For most products, one to three weeks is enough. Longer than that usually means the brief is still a company strategy, not a product. Keep the room small: founder, one operator who knows the pain, and the delivery lead. Too many voices and you will design a compromise nobody wanted.",
            "Для більшості продуктів вистачає одного-трьох тижнів. Довше — зазвичай бриф досі стратегія компанії, а не продукт. Тримайте кімнату малою: фаундер, один оператор, який знає біль, і лід поставки. Забагато голосів — і ви спроектуєте компроміс, якого ніхто не хотів.",
          ),
        ],
      },
    ],
  },
  {
    slug: "hiring-an-agency-vs-building-an-in-house-team",
    date: "2025-01-14",
    readMinutes: 7,
    image: "/img/blog/dog.jpg",
    imageWidth: 1920,
    imageHeight: 1280,
    title: L(
      "Hiring an Agency vs Building an In-House Team",
      "Агенція чи in-house команда",
    ),
    excerpt: L(
      "Neither is always cheaper. Match the model to the stage of the product, not to a hiring slogan.",
      "Жоден варіант не завжди дешевший. Обирайте модель під стадію продукту, а не під слоган про найм.",
    ),
    tags: T(["Team", "Hiring", "Agency"], ["Команда", "Найм", "Агенція"]),
    quote: {
      text: L(
        "In-house is an asset once you know what to build. Before that, it is a standing cost attached to an unproven bet.",
        "In-house — актив, коли ви вже знаєте, що будувати. До того це постійні витрати на ще не доведену ставку.",
      ),
      cite: L("/ Dimitriy Caliber", "/ Dimitriy Caliber"),
    },
    chapters: [
      {
        title: L("When an agency wins", "Коли виграє агенція"),
        paragraphs: [
          L(
            "You need a first version in a quarter, not a department. You do not yet know the stack that will stick. You want senior people on the problem immediately, without six interviews and a three-month notice period. A good agency is a compressed team: product, design, and engineering already used to shipping together.",
            "Вам потрібна перша версія за квартал, не відділ. Ви ще не знаєте, який стек залишиться. Хочете сеньйорів на задачі одразу, без шести співбесід і трьох місяців нотісу. Хороша агенція — стиснута команда: продукт, дизайн і інженерія, які вже вміють поставляти разом.",
          ),
        ],
      },
      {
        title: L("When in-house wins", "Коли виграє in-house"),
        paragraphs: [
          L(
            "The product is live, the domain is deep, and the work is a stream of small bets, not a single launch. Then hiring people who live in the problem every day is rational. Just do not staff a ten-person team to discover product-market fit. That is how burn rate becomes the strategy.",
            "Продукт уже в проді, домен глибокий, а робота — потік малих ставок, не один запуск. Тоді наймати людей, які щодня живуть у проблемі, раціонально. Тільки не збирайте десятку, щоб шукати product-market fit. Так burn rate стає стратегією.",
          ),
        ],
      },
      {
        title: L("The hybrid most companies actually need", "Гібрид, який потрібен більшості"),
        paragraphs: [
          L(
            "Keep a small internal owner: a founder or product lead who can say yes and no. Pair them with an external delivery team for the build. After launch, peel off a maintainer in-house or keep a retainer for the partner. Ownership of the roadmap stays with you. Execution can be rented until the shape of the product is clear.",
            "Залиште внутрішнього власника: фаундера або продакт-ліда, який може сказати так і ні. Поруч — зовнішня команда на збірку. Після запуску заберіть мейнтейнера in-house або залиште партнера на ретейнері. Роадмап лишається ваш. Виконання можна орендувати, доки форма продукту не проясниться.",
          ),
        ],
        list: [
          L("Agency: speed, seniors, a defined milestone", "Агенція: швидкість, сеньйори, зрозумілий майлстоун"),
          L("In-house: domain depth, ongoing iteration", "In-house: глибина домену, постійні ітерації"),
          L("Hybrid: you own the product, they own the sprint", "Гібрид: ви володієте продуктом, вони — спринтом"),
        ],
      },
      {
        title: L("Do not outsource the decision", "Не аутсорсьте рішення"),
        paragraphs: [
          L(
            "The failure mode of agencies is a client who never decides. The failure mode of in-house is a team waiting for a spec that never arrives. In both models, someone inside the company has to be the product. If that person does not exist, neither hiring path will save the timeline.",
            "Провал агенції — клієнт, який ніколи не вирішує. Провал in-house — команда, що чекає на спеку, якої немає. В обох моделях хтось усередині компанії має бути продуктом. Якщо такої людини немає, жоден шлях найму не врятує дедлайн.",
          ),
        ],
      },
    ],
  },
];
