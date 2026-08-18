import type { InsightPost } from "@/types/insight";

const L = (en: string, uk: string) => ({ en, uk });
const T = (en: string[], uk: string[]) => ({ en, uk });

export const insightPostsB: InsightPost[] = [
  {
    slug: "how-long-does-it-take-to-build-a-web-app",
    date: "2024-09-18",
    readMinutes: 6,
    image: "/img/blog/gray_black_gradient.webp",
    imageWidth: 1423,
    imageHeight: 800,
    title: L(
      "How Long Does It Take to Build a Web App",
      "Скільки часу займає розробка вебзастосунку",
    ),
    excerpt: L(
      "Timelines that survive contact with real scope — from a focused tool to a multi-role product.",
      "Таймлайни, які витримують реальний скоуп: від вузького інструмента до продукту з кількома ролями.",
    ),
    tags: T(["Web", "Timeline", "Delivery"], ["Веб", "Таймлайн", "Поставка"]),
    quote: {
      text: L(
        "A date without a cut of v1 is a wish. A date with a cut is a plan.",
        "Дата без зрізу v1 — це бажання. Дата зі зрізом — це план.",
      ),
      cite: L("/ Dimitriy Caliber", "/ Dimitriy Caliber"),
    },
    chapters: [
      {
        title: L("The ranges that are honest", "Чесні діапазони"),
        paragraphs: [
          L(
            "A focused internal tool with one user type can ship in 6–10 weeks. A customer-facing app with auth, payments, and an admin usually takes 3–5 months for a first useful release. Marketplaces, multi-tenant SaaS, and anything with heavy integrations sit closer to 5–8 months. Anyone promising a full product in two weeks is selling a prototype.",
            "Сфокусований внутрішній інструмент з одним типом користувача можна випустити за 6–10 тижнів. Клієнтський застосунок з логіном, платежами й адмінкою зазвичай займає 3–5 місяців до першого корисного релізу. Маркетплейси, multi-tenant SaaS і важкі інтеграції ближче до 5–8 місяців. Хто обіцяє повний продукт за два тижні — продає прототип.",
          ),
        ],
      },
      {
        title: L("What actually eats the calendar", "Що насправді з’їдає календар"),
        paragraphs: [
          L(
            "Code is rarely the slowest part. Waiting on copy, legal, API access, and founder decisions is. So is changing the primary user after sprint two. If you want speed, freeze v1, answer questions within 48 hours, and keep one product owner. Parallel design and engineering only works when the flow is already agreed.",
            "Код рідко найповільніший. Очікування текстів, юристів, доступу до API і рішень фаундера — так. Як і зміна основного користувача після другого спринту. Якщо потрібна швидкість: заморозьте v1, відповідайте за 48 годин і тримайте одного власника продукту. Паралельний дизайн і інженерія працюють лише коли флоу вже узгоджений.",
          ),
        ],
        list: [
          L("Unclear roles and permissions", "Неясні ролі й права"),
          L("Third-party APIs without sandbox access", "Сторонні API без пісочниці"),
          L("Design still moving while engineering is staffed", "Дизайн ще рухається, а інженерія вже в роботі"),
        ],
      },
      {
        title: L("How we sequence the work", "Як ми складаємо чергу робіт"),
        paragraphs: [
          L(
            "First the spine: auth, the main object, the core screen. Then the money path or the operational path — whichever proves the product. Polish, extra roles, and nice-to-haves come after a demo that a real user can complete. That order is how you get a date you can defend.",
            "Спочатку хребет: логін, головна сутність, ключовий екран. Потім грошовий або операційний шлях — що доводить продукт. Полірування, зайві ролі й nice-to-have — після демо, яке може пройти реальний користувач. Такий порядок дає дату, яку можна захистити.",
          ),
        ],
      },
      {
        title: L("Protect the date", "Захистіть дату"),
        paragraphs: [
          L(
            "When something new appears, it either replaces an item in v1 or it waits. Adding without cutting is how a 12-week plan becomes 20. Write that rule down on day one. It is more useful than a Gantt chart nobody updates.",
            "Коли з’являється щось нове, воно або замінює пункт у v1, або чекає. Додавати без вирізання — так 12-тижневий план стає 20. Запишіть це правило в перший день. Воно корисніше за Gantt, який ніхто не оновлює.",
          ),
        ],
      },
    ],
  },
  {
    slug: "how-to-brief-a-dev-team",
    date: "2024-06-05",
    readMinutes: 6,
    image: "/img/blog/cube.png",
    imageWidth: 1024,
    imageHeight: 1024,
    title: L(
      "How to Brief a Dev Team So You Don’t Waste a Sprint",
      "Як брифувати команду розробки, щоб не злити спринт",
    ),
    excerpt: L(
      "A brief is not a novel. It is a decision pack: user, outcome, constraints, and what is explicitly out.",
      "Бриф — не роман. Це пакет рішень: користувач, результат, обмеження і що явно поза скоупом.",
    ),
    tags: T(["Process", "Brief", "Delivery"], ["Процес", "Бриф", "Поставка"]),
    quote: {
      text: L(
        "If the team has to guess the user, they will guess the product. That guess is what you pay for twice.",
        "Якщо команда здогадується, хто користувач, вона здогадується і продукт. Ця здогадка — те, за що ви платите двічі.",
      ),
      cite: L("/ Dimitriy Caliber", "/ Dimitriy Caliber"),
    },
    chapters: [
      {
        title: L("What belongs in a brief", "Що має бути в брифі"),
        paragraphs: [
          L(
            "Name the user in one sentence. Name the job they need to finish. Name the constraint: date, budget, compliance, or a legacy system you cannot touch. Then list three things that will not ship. A brief without a “not now” list is an invitation to invent scope.",
            "Назвіть користувача одним реченням. Назвіть задачу, яку він має закінчити. Назвіть обмеження: дата, бюджет, комплаєнс або легасі, якого не чіпаємо. Потім три речі, які не їдуть у реліз. Бриф без списку «не зараз» — запрошення вигадати скоуп.",
          ),
        ],
        list: [
          L("Primary user and the job to be done", "Основний користувач і job to be done"),
          L("Success metric for this slice", "Метрика успіху для цього зрізу"),
          L("Links, accounts, and sample data the team will need", "Посилання, доступи й тестові дані"),
        ],
      },
      {
        title: L("What does not belong", "Чого там не має бути"),
        paragraphs: [
          L(
            "Do not specify the database. Do not paste a 40-page competitor teardown. Do not write “make it like Uber but for X” without saying which part of Uber. The team needs outcomes and edges, not a second product strategy. If you have screens, share them as a starting point, not as law.",
            "Не призначайте базу даних. Не вставляйте 40-сторінковий розбір конкурентів. Не пишіть «зробіть як Uber, але для X» без того, яка саме частина Uber. Команді потрібні результат і краї, не друга продуктова стратегія. Якщо є екрани — як старт, не як закон.",
          ),
        ],
      },
      {
        title: L("How to run the first week", "Як провести перший тиждень"),
        paragraphs: [
          L(
            "Walk through the brief live. Let the team repeat it back. Capture open questions with owners and dates. If a question sits unanswered for more than two days, the sprint is already slipping. Silence is not agreement.",
            "Пройдіть бриф наживо. Нехай команда перекаже його своїми словами. Відкриті питання — з відповідальними і датами. Якщо питання висить без відповіді понад два дні, спринт уже їде. Мовчання — не згода.",
          ),
        ],
      },
      {
        title: L("A one-page template", "Шаблон на одну сторінку"),
        paragraphs: [
          L(
            "User. Job. Constraint. In / out. Links. Open questions. That is enough to start. Everything else can live in the backlog. Teams waste sprints when the brief is either empty or infinite. Aim for one page you would actually read out loud.",
            "Користувач. Задача. Обмеження. В скоупі / поза. Посилання. Відкриті питання. Цього досить, щоб стартувати. Решта — у беклозі. Спринти згорають, коли бриф порожній або нескінченний. Ціліться в одну сторінку, яку реально прочитати вголос.",
          ),
        ],
      },
    ],
  },
  {
    slug: "scaling-after-mvp-architecture-decisions",
    date: "2024-03-21",
    readMinutes: 7,
    image: "/img/blog/mystical_glacier.jpg",
    imageWidth: 1200,
    imageHeight: 800,
    title: L(
      "Scaling After MVP: Architecture Decisions That Matter",
      "Масштабування після MVP: архітектурні рішення, які мають значення",
    ),
    excerpt: L(
      "You do not need a platform on day one. You do need a few decisions that will not trap you at month six.",
      "Платформа в перший день не потрібна. Потрібні кілька рішень, які не заженуть вас у пастку на шостому місяці.",
    ),
    tags: T(
      ["Architecture", "Scale", "MVP"],
      ["Архітектура", "Масштаб", "MVP"],
    ),
    quote: {
      text: L(
        "Rewrite panic is usually a data-model problem that was postponed, not a framework problem.",
        "Паніка «треба все переписати» зазвичай про відкладену модель даних, а не про фреймворк.",
      ),
      cite: L("/ Dimitriy Caliber", "/ Dimitriy Caliber"),
    },
    chapters: [
      {
        title: L("Keep the MVP boring on purpose", "Нехай MVP буде навмисно нудним"),
        paragraphs: [
          L(
            "A monolith with clear modules, one database, and a boring host will carry most products further than a microservices diagram. Split services when a team or a scaling bottleneck forces it — not because a blog post said so. Premature distribution is just distributed confusion.",
            "Моноліт з ясними модулями, одна база і нудний хостинг пронесуть більшість продуктів далі за діаграму мікросервісів. Діліть сервіси, коли команда або вузьке місце змушують — не тому що так написали в блозі. Передчасний розподіл — це розподілена плутанина.",
          ),
        ],
      },
      {
        title: L("Decisions that do matter early", "Рішення, які важливі рано"),
        paragraphs: [
          L(
            "Name your core entities and IDs as if they will last. Separate auth from business data. Log enough to debug a failed payment. Put file uploads and secrets in the right place. These are cheap on week two and expensive after you have real customers.",
            "Назвіть ключові сутності й ID так, ніби вони залишаться. Відділіть auth від бізнес-даних. Логуйте достатньо, щоб розібрати невдалий платіж. Файли й секрети — у правильному місці. На другому тижні це дешево, після реальних клієнтів — дорого.",
          ),
        ],
        list: [
          L("A single source of truth for users and roles", "Одне джерело правди для користувачів і ролей"),
          L("Migrations you can run, not tribal knowledge", "Міграції, які можна запустити, а не усні знання"),
          L("Environments: local, staging, production", "Середовища: local, staging, production"),
        ],
      },
      {
        title: L("When to actually scale", "Коли справді масштабувати"),
        paragraphs: [
          L(
            "Scale when a metric hurts: slow queries, queue backups, a deploy that scares the team. Then profile. Often the fix is an index, a cache, or moving one heavy job off the request path. Kubernetes is not a substitute for that conversation.",
            "Масштабуйте, коли болить метрика: повільні запити, черга, деплой, якого всі бояться. Потім профілюйте. Часто ліки — індекс, кеш або винести важку роботу з запиту. Kubernetes цю розмову не замінює.",
          ),
        ],
      },
      {
        title: L("Leave a door open", "Залиште двері відчиненими"),
        paragraphs: [
          L(
            "Use interfaces around payments, email, and the one vendor you might replace. Do not abstract everything. Abstract the two or three places where a swap would otherwise mean a rewrite. That is architecture as insurance, not as decoration.",
            "Зробіть інтерфейси навколо платежів, пошти й одного вендора, якого можете замінити. Не абстрагуйте все. Абстрагуйте два-три місця, де заміна інакше означала б перепис. Це архітектура як страховка, не як декор.",
          ),
        ],
      },
    ],
  },
  {
    slug: "fixed-price-vs-time-and-materials",
    date: "2023-11-09",
    readMinutes: 6,
    image: "/img/blog/pink_girl.webp",
    imageWidth: 1200,
    imageHeight: 1200,
    title: L(
      "Fixed Price vs Time & Materials: Which Contract Fits",
      "Fixed Price vs Time & Materials: який контракт пасує",
    ),
    excerpt: L(
      "The contract should match how much you already know. Wrong wrapper, and both sides start playing defense.",
      "Контракт має відповідати тому, скільки ви вже знаєте. Неправильна обгортка — і обидві сторони грають у захист.",
    ),
    tags: T(
      ["Contracts", "Budget", "Partnership"],
      ["Контракти", "Бюджет", "Партнерство"],
    ),
    quote: {
      text: L(
        "Fixed price on an unclear product is not cheaper. It is a dispute scheduled in advance.",
        "Фікс на неясному продукті — не дешевше. Це заздалегідь запланований спір.",
      ),
      cite: L("/ Dimitriy Caliber", "/ Dimitriy Caliber"),
    },
    chapters: [
      {
        title: L("When fixed price is fair", "Коли фікс чесний"),
        paragraphs: [
          L(
            "Use fixed price when the slice is small, the inputs exist, and “done” can be demoed in a sentence. A landing page with a known CMS. A well-specified integration. A contained MVP after discovery. If you cannot write acceptance criteria, you cannot honestly fix the price.",
            "Фікс доречний, коли зріз малий, входи є, а «готово» можна показати одним реченням. Лендинг з відомим CMS. Добре описана інтеграція. Обмежений MVP після discovery. Якщо не можете написати критерії приймання — чесно зафіксувати ціну не вийде.",
          ),
        ],
      },
      {
        title: L("When T&M is the adult choice", "Коли T&M — доросле рішення"),
        paragraphs: [
          L(
            "Time and materials fits discovery, R&D, and products that will change after the first user interviews. You buy a team and a cadence, not a frozen scope. The control is not a lump sum. It is a weekly demo, a cap, and the right to stop. That is more honest than a fake fixed bid padded with risk.",
            "Time & materials пасує discovery, R&D і продуктам, які зміняться після перших інтерв’ю. Ви купуєте команду і ритм, не заморожений скоуп. Контроль — не паушальна сума. Це щотижневе демо, стеля бюджету і право зупинитись. Чесніше за фейковий фікс із накрученим ризиком.",
          ),
        ],
      },
      {
        title: L("Hybrid that actually works", "Гібрид, який працює"),
        paragraphs: [
          L(
            "Paid discovery, then a fixed first release, then T&M for iteration. Or a monthly retainer with a named backlog. Founders like the certainty of a number. Teams like the honesty of hours. The hybrid gives both — as long as change requests are written, not whispered in Slack.",
            "Оплачений discovery, потім фіксований перший реліз, далі T&M на ітерації. Або місячний ретейнер з іменованим беклогом. Фаундерам подобається певність цифри. Командам — чесність годин. Гібрид дає обидва — якщо чендж-реквести пишуть, а не шепочуть у Slack.",
          ),
        ],
        list: [
          L("Fixed: clear slice, clear done", "Фікс: ясний зріз, ясне «готово»"),
          L("T&M: learning, change, research", "T&M: навчання, зміни, дослідження"),
          L("Hybrid: discover, lock v1, then iterate", "Гібрид: discover, зафіксувати v1, далі ітерації"),
        ],
      },
      {
        title: L("What to put in writing", "Що варто записати"),
        paragraphs: [
          L(
            "Who approves work. How unused hours roll. What happens if a third party is late. Who owns the code and the accounts. A contract that is silent on those points will be loud later. Keep it short. Keep it specific.",
            "Хто апрувить роботу. Як переносяться невикористані години. Що якщо третя сторона запізнилась. Кому належить код і акаунти. Контракт, який про це мовчить, потім буде голосним. Коротко. Конкретно.",
          ),
        ],
      },
    ],
  },
  {
    slug: "security-checklist-for-a-new-digital-product",
    date: "2023-07-26",
    readMinutes: 7,
    image: "/img/blog/robot_ground.webp",
    imageWidth: 1920,
    imageHeight: 1280,
    title: L(
      "Security Checklist for a New Digital Product",
      "Чекліст безпеки для нового цифрового продукту",
    ),
    excerpt: L(
      "You do not need a security department on day one. You do need a short list you will not skip.",
      "Відділ безпеки в перший день не потрібен. Потрібен короткий список, який ви не пропустите.",
    ),
    tags: T(
      ["Security", "Product", "Checklist"],
      ["Безпека", "Продукт", "Чекліст"],
    ),
    quote: {
      text: L(
        "Most leaks are not Hollywood hacks. They are a leftover admin account, a public bucket, or a secret in the repo.",
        "Більшість витоків — не голлівудський хак. Це забутий адмін, публічний бакет або секрет у репозиторії.",
      ),
      cite: L("/ Dimitriy Caliber", "/ Dimitriy Caliber"),
    },
    chapters: [
      {
        title: L("Identity first", "Спочатку ідентичність"),
        paragraphs: [
          L(
            "Use a proven auth provider or a well-tested library. Hash passwords correctly. Turn on MFA for admins. Expire sessions. Do not roll your own crypto. If users can reset access by email, treat that inbox flow as part of the security surface, not a marketing detail.",
            "Беріть перевірений auth або добре тестовану бібліотеку. Хешуйте паролі правильно. MFA для адмінів. Сесії з терміном. Не пишіть власну крипту. Якщо доступ скидається через пошту — цей флоу частина поверхні безпеки, не маркетингова дрібниця.",
          ),
        ],
      },
      {
        title: L("Data and secrets", "Дані й секрети"),
        paragraphs: [
          L(
            "Secrets live in the environment or a vault, never in git. Backups exist and you have restored one at least once. Customer files are not on a public URL. If you handle health or payment data, know which fields are sensitive and who can see them. Logging should not print tokens or personal data into Slack.",
            "Секрети — в оточенні або сховищі, ніколи в git. Бекапи є, і ви хоча б раз відновлювали. Файли клієнтів не на публічному URL. Якщо є health чи платіжні дані — знайте, які поля чутливі і хто їх бачить. Логи не повинні друкувати токени чи персональні дані в Slack.",
          ),
        ],
        list: [
          L("HTTPS everywhere, including admin", "HTTPS скрізь, включно з адмінкою"),
          L("Least-privilege roles, not one god user", "Ролі з мінімумом прав, не один бог-юзер"),
          L("Dependency updates on a calendar, not a mood", "Оновлення залежностей за календарем, не за настроєм"),
        ],
      },
      {
        title: L("The product surface", "Поверхня продукту"),
        paragraphs: [
          L(
            "Validate on the server. Rate-limit login and public forms. Hide detailed errors from strangers. If you have file upload, restrict type and size. If you have a public API, authenticate it. These are not “enterprise” extras. They are how you avoid becoming a headline for a boring reason.",
            "Валідуйте на сервері. Лімітуйте логін і публічні форми. Ховайте детальні помилки від чужих. Завантаження файлів — з типом і розміром. Публічне API — з автентифікацією. Це не «ентерпрайз»-добавки. Так ви не станете заголовком з нудної причини.",
          ),
        ],
      },
      {
        title: L("A launch-week pass", "Прохід на тижні запуску"),
        paragraphs: [
          L(
            "Before go-live: rotate keys, check who still has production access, confirm backups, and walk through an account-deletion path if you collect personal data. After go-live: watch auth logs for a week. Security is a habit attached to delivery, not a PDF in a drawer.",
            "Перед релізом: ротація ключів, хто ще має прод, бекапи, шлях видалення акаунта якщо збираєте персональні дані. Після релізу: тиждень дивіться логи автентифікації. Безпека — звичка поруч із поставкою, не PDF у шухляді.",
          ),
        ],
      },
    ],
  },
  {
    slug: "what-a-good-technical-partner-does-in-the-first-30-days",
    date: "2023-03-15",
    readMinutes: 6,
    image: "/img/blog/palm.webp",
    imageWidth: 853,
    imageHeight: 1280,
    title: L(
      "What a Good Technical Partner Does in the First 30 Days",
      "Що робить хороший технічний партнер у перші 30 днів",
    ),
    excerpt: L(
      "The first month is not “setup.” It is the proof that this team can turn talk into a product you can see.",
      "Перший місяць — не «сетап». Це доказ, що команда вміє перетворити розмови на продукт, який видно.",
    ),
    tags: T(
      ["Partnership", "Kickoff", "Delivery"],
      ["Партнерство", "Кікоф", "Поставка"],
    ),
    quote: {
      text: L(
        "If nothing is demoable on day 30, you do not have a slow start. You have a process problem.",
        "Якщо на 30-й день нічого не можна показати — це не повільний старт. Це проблема процесу.",
      ),
      cite: L("/ Dimitriy Caliber", "/ Dimitriy Caliber"),
    },
    chapters: [
      {
        title: L("Week one: make the work real", "Тиждень один: зробити роботу реальною"),
        paragraphs: [
          L(
            "Access, environments, a shared board, and a written v1 cut. Introduce the people who will actually do the work, not only the salesperson. Agree how you talk: one channel, one weekly demo, one owner on each side. Chaos in week one becomes folklore by week eight.",
            "Доступи, середовища, спільна дошка і записаний зріз v1. Познайомте з тими, хто реально робить роботу, не лише з сейлом. Домовтесь, як спілкуєтесь: один канал, одне щотижневе демо, по одному власнику з кожного боку. Хаос першого тижня до восьмого стає фольклором.",
          ),
        ],
      },
      {
        title: L("Week two and three: a spine on screen", "Тижні два і три: хребет на екрані"),
        paragraphs: [
          L(
            "You should see the main flow, even if it is ugly. Auth in, core object created, a list that is not fake. Design can still move. Engineering should not be waiting on a perfect file. The point is a shared artifact you can argue about with your finger on the glass.",
            "Маєте побачити головний флоу, навіть якщо він негарний. Логін, створення ключової сутності, список не з моків. Дизайн ще може рухатись. Інженерія не повинна чекати ідеальний файл. Суть — спільний артефакт, про який можна сперечатись, тицяючи в екран.",
          ),
        ],
        list: [
          L("Staging URL the founder can open", "Staging URL, який фаундер відкриває сам"),
          L("Open questions with dates, not vibes", "Відкриті питання з датами, не з вайбом"),
          L("A backlog that matches what is on screen", "Беклог, який збігається з тим, що на екрані"),
        ],
      },
      {
        title: L("Week four: a demo with a decision", "Тиждень чотири: демо з рішенням"),
        paragraphs: [
          L(
            "The month should end with a walkthrough and a choice: stay the course, cut scope, or stop. A good partner will tell you if the original v1 is lying. That conversation is the product. Polite status emails are not.",
            "Місяць має закінчитись проходом по продукту і вибором: тримаємо курс, ріжемо скоуп або стоп. Хороший партнер скаже, якщо початковий v1 бреше. Ця розмова і є продукт. Ввічливі статус-листи — ні.",
          ),
        ],
      },
      {
        title: L("What you should feel as a client", "Що ви маєте відчувати як клієнт"),
        paragraphs: [
          L(
            "You know who to ping. You have seen the thing. You are not surprised by the invoice. If the first 30 days are only kickoff decks and “we are ramping,” ask why. Momentum is a delivery habit. It shows up early or it does not show up at all.",
            "Ви знаєте, кому писати. Ви бачили річ. Інвойс вас не дивує. Якщо перші 30 днів — лише кікоф-деки і «ми розганяємось», запитайте чому. Імпульс — це звичка поставки. Він з’являється рано або не з’являється взагалі.",
          ),
        ],
      },
    ],
  },
];
