/* ==================================================================
   A NEW THING LONDON · PORTAL — CONTENT
   ------------------------------------------------------------------
   Everything people read on the portal lives in this one file.
   To change a link or some text: edit it here, save, and push to
   GitHub. You never need to touch the .html pages.

   HOW TO EDIT SAFELY
   • Only change the text inside the "quote marks".
   • Keep the commas, brackets { } [ ] and quote marks as they are.
   • A link left empty ("") still shows its button. Clicking it says
     "This link hasn't been added yet", so you can see what's missing.
   • Links can be full web addresses (https://...), another page in
     the portal ("serve.html"), or an email ("mailto:name@church.org").
   • In titles: *word* draws the coloured underline,
                **words** turns them purple.
   • Don't put anything private in this file. If the GitHub repository
     is public, anyone can read it there. Private things (prayer notes,
     forms' answers) stay in Google with their own sharing settings.
   ================================================================== */

window.PORTAL = {

  /* ---------------- SITE-WIDE ---------------- */
  site: {
    name: "A New Thing London",
    shortName: "A New Thing",
    portalName: "Portal",
    logo: "logo.png",
    about: "A church family in London helping people know Jesus, grow in faith and find a place to belong.",
    sunday: {
      text: "Sundays at Lumiere London, Old Street · doors 11:45am",
      url: "https://www.google.com/maps/search/?api=1&query=Lumiere+London+6-14+Underwood+St+London+N1+7JQ",
    },
    privateNote: "For our church team and family. Please don't share this link publicly.",
    // Shows the yellow "sample content" bar at the top. Set to false once the real content is in.
    sampleContent: true,
    sampleText: "Preview: this portal is showing sample content while we gather the real links.",
  },

  socials: [
    { name: "Instagram", url: "https://www.instagram.com/anewthingldn" },
    { name: "YouTube",   url: "https://www.youtube.com/@ANewThingLondon" },
    { name: "TikTok",    url: "https://www.tiktok.com/@anewthingldn" },
  ],

  /* ---------------- HOME PAGE ---------------- */
  home: {
    badge: "For the A New Thing team & family",
    title: "Everything for *church life*, **in one place.**",
    intro: "Book a 1:1, catch up on prayer notes, join a serve team, check a guide or find who to ask. It's all here.",
    searchPlaceholder: "Search: DBS, prayer notes…",
    searchExamples: ["DBS check", "Prayer notes", "Sunday setup", "Kids team"],
    quickTitle: "Do it now",
    stickers: ["👋 Welcome, team!", "🙏 Praying with you"],
    tilesEyebrow: "The portal",
    tilesTitle: "Where do you need to go?",
    tilesIntro: "Tap a card to open that part of the portal.",
  },

  // Short notices shown under the home page header. Delete one by removing its { ... }, line.
  notices: [
    { label: "This week", title: "Rise & Shine prayer", text: "Tuesday & Thursday, 7am on Zoom.", url: "prayer.html" },
    { label: "Reminder",  title: "Safeguarding training", text: "New to a team? Please do it before your first Sunday.", url: "safeguarding.html#training" },
  ],

  // The big colourful buttons on the home page. color: brand, sun, coral, mint, sky, pink or ink.
  quickActions: [
    { label: "Book a 1:1",                  desc: "Pick a time with a pastor or leader",   emoji: "☕", color: "sun",   url: "book.html",
      keywords: ["one to one", "one2one", "121", "1-1", "meeting", "appointment", "chat"] },
    { label: "Rise & Shine prayer notes",   desc: "Open the shared Google Drive folder",   emoji: "🌅", color: "brand", url: "",
      keywords: ["drive", "google", "notes", "prayer meeting", "folder"] },
    { label: "Join a serve team",           desc: "Tell us where you'd like to help",       emoji: "🙌", color: "coral", url: "serve.html",
      keywords: ["volunteer", "rota", "help", "get involved"] },
    { label: "Safeguarding form",           desc: "Report a concern to the safeguarding lead", emoji: "🛡️", color: "ink", url: "",
      keywords: ["concern", "report", "worried", "abuse", "child protection"] },
    { label: "Subscribe to the newsletter", desc: "Church news in your inbox",              emoji: "💌", color: "sky",   url: "",
      keywords: ["email", "news", "updates", "mailing list"] },
  ],

  newsletter: {
    eyebrow: "Stay connected",
    title: "Never miss what's happening.",
    text: "Church news, dates for the diary and stories of what God's doing, straight to your inbox.",
    button: "Subscribe to the newsletter",
    url: "",   // ← your Mailchimp / sign-up form link
  },

  /* ---------------- PAGES ----------------
     Each page has:
       nav      – short name used in menus
       color    – the page's colour (brand, sun, coral, mint, sky, pink, ink)
       title    – big heading (*underline*, **purple**)
       intro    – the line under the heading
       tile     – the description on the home page card
       keywords – extra words that help search find this page
  */
  pages: {

    /* ===== DIRECTORY ===== */
    directory: {
      nav: "Directory",
      color: "mint",
      icon: "users",
      title: "Who's *who*",
      intro: "Find the right person for the right thing: leaders, teams and who to ask about what.",
      tile: "Leaders, teams and who to contact for what.",
      keywords: ["contacts", "people", "leaders", "staff", "team", "email", "who"],
      privacy: {
        title: "Kept simple on purpose",
        text: "We only list first names and church email addresses. Personal phone numbers stay off the portal.",
      },
      // team: used for the filter buttons. book: true adds a "Book a 1:1" button.
      // photo is optional, e.g. "daniel.jpg" (upload the photo alongside the other files)
      people: [
        { name: "Daniel", role: "Lead Pastor",          team: "Leadership",   email: "", about: "Vision, preaching and pastoral care.", book: true },
        { name: "Grace",  role: "Associate Pastor",     team: "Leadership",   email: "", about: "Discipleship and small groups.", book: true },
        { name: "Hannah", role: "Safeguarding Lead",    team: "Pastoral",     email: "", about: "First contact for any safeguarding concern." },
        { name: "Kemi",   role: "Prayer Coordinator",   team: "Pastoral",     email: "", about: "Runs Rise & Shine and the prayer team." },
        { name: "Josh",   role: "Worship Leader",       team: "Worship",      email: "", about: "Sunday worship team and rehearsals." },
        { name: "Ben",    role: "Production Lead",      team: "Worship",      email: "", about: "Sound, visuals and the livestream." },
        { name: "Priya",  role: "Kids Lead",            team: "Kids & Youth", email: "", about: "Sunday kids' sessions and the kids team." },
        { name: "Tomi",   role: "Operations Lead",      team: "Operations",   email: "", about: "Venue, rotas, money and admin." },
        { name: "Ruth",   role: "Evangelism Lead",      team: "Outreach",     email: "", about: "Outreach and following up people new to faith." },
      ],
      ask: {
        eyebrow: "Quick answers",
        title: "Who do I ask about…?",
        intro: "The quickest route to the right person.",
        // Each one links to a page, a form, or an email (mailto:...)
        items: [
          { question: "Baptism or becoming a member",      who: "Pastoral team",            url: "" },
          { question: "A safeguarding concern",            who: "Hannah, Safeguarding Lead", url: "safeguarding.html" },
          { question: "Rotas or swapping a Sunday",        who: "Your serve team lead",     url: "serve.html" },
          { question: "Keys, rooms and the venue",         who: "Tomi, Operations",         url: "" },
          { question: "Expenses and reimbursements",       who: "Tomi, Operations",         url: "guides.html#expenses" },
          { question: "Something for the newsletter",      who: "Comms team",               url: "" },
          { question: "Someone who's new to faith",        who: "Ruth, Evangelism",         url: "https://new2faith.anewthing.london/" },
          { question: "Prayer for something specific",     who: "Prayer team",              url: "prayer.html#request" },
        ],
      },
    },

    /* ===== PRAYER ===== */
    prayer: {
      nav: "Prayer",
      color: "brand",
      icon: "sunrise",
      title: "Rise & *Shine*",
      intro: "Our morning prayer meeting. Join the call, catch up on the notes and send in a prayer request.",
      tile: "Rise & Shine notes, meeting times and prayer requests.",
      sticker: "Updated weekly",
      keywords: ["rise and shine", "rise & shine", "prayer meeting", "notes", "intercession", "zoom", "drive"],
      meeting: {
        title: "Pray with us",
        details: [
          { icon: "calendar", text: "Every Tuesday & Thursday" },
          { icon: "clock",    text: "7:00 – 7:45am" },
          { icon: "video",    text: "Online, on Zoom" },
        ],
        button: "Join the call",
        url: "",   // ← Zoom / Meet link
      },
      folder: {
        title: "All Rise & Shine notes",
        text: "Every set of notes from every meeting, in one shared Google Drive folder.",
        button: "Open the folder",
        url: "",   // ← Google Drive folder link
        lockNote: "Private folder: sign in with the Google account it was shared with.",
      },
      request: {
        title: "Need prayer?",
        text: "Send a request to the prayer team. Only they see it, and you can stay anonymous.",
        button: "Send a prayer request",
        url: "",   // ← Google Form link
      },
      notesEyebrow: "Catch up",
      notesTitle: "Latest notes",
      // Optional: link the most recent few. Older ones live in the folder.
      // Write dates as YEAR-MONTH-DAY, e.g. "2026-12-08".
      notes: [
        { date: "2026-12-08", title: "Advent: waiting with hope",  summary: "Isaiah 9 · our city, our families, the Christmas services.", url: "" },
        { date: "2026-12-03", title: "Praying for new faces",      summary: "Everyone who's taken a New to Faith card this term.",         url: "" },
        { date: "2026-12-01", title: "Kids & youth",               summary: "Leaders, the Christmas show and families in the church.",     url: "" },
        { date: "2026-11-26", title: "Giving thanks",              summary: "Answered prayers from this term. Read them and give thanks.",  url: "" },
      ],
      focus: {
        label: "This week's focus",
        verse: "They are new every morning: great is thy faithfulness.",
        ref: "Lamentations 3:23 (KJV)",
      },
    },

    /* ===== GUIDES ===== */
    guides: {
      nav: "Guides",
      color: "sky",
      icon: "book",
      title: "Guides & *handbooks*",
      intro: "How we do things round here: step-by-step guides for Sundays, serve teams and church life.",
      tile: "How-tos and handbooks for Sundays and serve teams.",
      keywords: ["manual", "handbook", "how to", "instructions", "training", "process"],
      missing: { title: "Can't find a guide?", text: "Tell us what's missing and we'll write it up.", button: "Ask the operations team", url: "" },
      // id: a short unique name (used for links like guides.html#sunday-setup)
      // url: optional link to the full guide (Google Doc / PDF)
      items: [
        { id: "sunday-setup", emoji: "🪑", category: "Sundays", title: "Sunday setup checklist",
          summary: "Everything that needs to happen before doors open.", time: "3 min", owner: "Operations",
          steps: [
            "Arrive by 10:30 and collect the keys from the venue desk.",
            "Set out chairs, the welcome table and the kids' area.",
            "Sound check with the production team by 11:00.",
            "Team huddle and prayer at 11:15.",
            "Doors open at 11:45. Session starts at 12.",
          ], url: "" },
        { id: "welcome-team", emoji: "👋", category: "Serve teams", title: "Welcome team handbook",
          summary: "Greeting, seating and looking after first-time guests.", time: "5 min", owner: "Welcome team",
          steps: [
            "Be in position 15 minutes before doors open.",
            "Say hello to everyone. Introduce yourself by name.",
            "Spot first-time guests and offer them a New to Faith card and a seat.",
            "After the session, introduce guests to one other person.",
          ], url: "" },
        { id: "guest-follow-up", emoji: "💬", category: "Pastoral", title: "Following up a first-time guest",
          summary: "What to do in the week after someone visits.", time: "3 min", owner: "Pastoral team",
          steps: [
            "Send a short, friendly message within 48 hours.",
            "Invite them back for next Sunday. Offer to meet them at the door.",
            "If they're new to faith, connect them with the evangelism team.",
            "Add a note to the follow-up sheet so nobody's missed.",
          ], url: "" },
        { id: "livestream", emoji: "🎥", category: "Serve teams", title: "Running the livestream",
          summary: "Cameras, sound and going live on YouTube.", time: "8 min", owner: "Production",
          steps: [
            "Power on the cameras and the streaming laptop by 11:00.",
            "Check the audio feed from the desk is coming through.",
            "Schedule the stream on YouTube with this week's title.",
            "Go live at 11:58 with the countdown slide.",
          ], url: "" },
        { id: "small-groups", emoji: "🏡", category: "Pastoral", title: "Leading a small group",
          summary: "Hosting, leading discussion and caring for your group.", time: "6 min", owner: "Grace",
          steps: [
            "Plan the evening: welcome, Bible, discussion, prayer.",
            "Keep discussion open. Ask questions rather than giving answers.",
            "Check in with anyone who's missed two weeks in a row.",
            "Pass any pastoral concerns to a pastor (and safeguarding ones to the safeguarding lead).",
          ], url: "" },
        { id: "offering", emoji: "💷", category: "Admin", title: "Counting the offering",
          summary: "How cash and card giving is counted and recorded.", time: "3 min", owner: "Operations",
          steps: [
            "Two people count together. They shouldn't be related.",
            "Record the totals on the count sheet and both sign it.",
            "Seal the cash in a bag and hand it to the operations lead.",
          ], url: "" },
        { id: "expenses", emoji: "🧾", category: "Admin", title: "Claiming expenses",
          summary: "Getting paid back for something you bought for church.", time: "2 min", owner: "Operations",
          steps: [
            "Check with your team lead before you spend.",
            "Keep the receipt. Take a clear photo of it.",
            "Fill in the expenses form within 30 days.",
          ], url: "" },
        { id: "data", emoji: "🔐", category: "Policies", title: "Looking after people's data",
          summary: "GDPR basics for anyone who handles names, numbers or emails.", time: "4 min", owner: "Operations",
          steps: [
            "Only collect what you need, and say what it's for.",
            "Keep lists in church Google accounts, not personal phones.",
            "Never share someone's details without their OK.",
            "Delete what you no longer need.",
          ], url: "" },
      ],
    },

    /* ===== SERVE ===== */
    serve: {
      nav: "Serve",
      color: "coral",
      icon: "star",
      title: "Join a *serve team*",
      intro: "Church runs on people giving a little time. Find a team that fits you and we'll help you get started.",
      tile: "Find a team, see what's involved and sign up.",
      keywords: ["volunteer", "rota", "help", "team", "get involved", "serving"],
      formUrl: "",   // ← one sign-up form for every team (a team can also have its own url)
      howTitle: "How it works",
      steps: [
        { title: "Pick a team",       text: "Have a look below. You can choose more than one." },
        { title: "Fill in the form",  text: "It takes two minutes and goes straight to the team lead." },
        { title: "Come and try it",   text: "Shadow someone on a Sunday before you join the rota." },
      ],
      teamsTitle: "Our teams",
      // dbs: true shows a "DBS check needed" label. link: optional extra link.
      teams: [
        { id: "welcome",    emoji: "👋", color: "sun",   name: "Welcome & Hosting",  text: "Be the first smile people see. Greet, seat and help guests feel at home.",   when: "Sundays",            commitment: "1–2 Sundays a month", lead: "Tomi",  dbs: false, url: "" },
        { id: "worship",    emoji: "🎶", color: "brand", name: "Worship",            text: "Singers and musicians leading us in worship.",                                when: "Sundays + rehearsal", commitment: "Audition first",       lead: "Josh",  dbs: false, url: "" },
        { id: "kids",       emoji: "🧸", color: "mint",  name: "Kids",               text: "Fun, safe, Jesus-centred sessions for our children.",                         when: "Sundays",            commitment: "1 Sunday a month",     lead: "Priya", dbs: true,  url: "" },
        { id: "production", emoji: "🎛️", color: "sky",   name: "Production",         text: "Sound, lyrics, lighting and the livestream. Full training given.",            when: "Sundays",            commitment: "1–2 Sundays a month", lead: "Ben",   dbs: false, url: "" },
        { id: "prayer",     emoji: "🙏", color: "brand", name: "Prayer team",        text: "Pray with people after the session and join Rise & Shine.",                   when: "Sundays + midweek",  commitment: "Flexible",             lead: "Kemi",  dbs: false, url: "" },
        { id: "evangelism", emoji: "📣", color: "coral", name: "Evangelism",         text: "Share Jesus on the streets and walk with people who are new to faith.",       when: "Monthly outreach",   commitment: "Flexible",             lead: "Ruth",  dbs: false, url: "",
          link: { label: "See our New to Faith page", url: "https://new2faith.anewthing.london/" } },
        { id: "setup",      emoji: "🪑", color: "sun",   name: "Setup & Pack-down",  text: "Turn the venue into church, and back again.",                                when: "Sundays",            commitment: "1 Sunday a month",     lead: "Tomi",  dbs: false, url: "" },
        { id: "creative",   emoji: "📸", color: "pink",  name: "Creative & Socials", text: "Photos, video and posts that tell our story.",                                when: "Flexible",           commitment: "Flexible",             lead: "Comms team", dbs: false, url: "" },
      ],
      notSure: { title: "Not sure where you fit?", text: "Book a quick chat and we'll help you find the right team.", button: "Book a chat", url: "book.html#serve-chat" },
    },

    /* ===== BOOK A 1:1 ===== */
    book: {
      nav: "Book a 1:1",
      color: "sun",
      icon: "coffee",
      title: "Book a *1:1*",
      intro: "Grab some time with a pastor or leader, for prayer, a catch-up, a big question or a next step.",
      tile: "Pick a time with a pastor or leader.",
      keywords: ["one to one", "one2one", "121", "1-1", "meeting", "appointment", "chat", "pastor", "calendly"],
      steps: [
        { title: "Choose who to meet",   text: "Pick the kind of chat that fits." },
        { title: "Pick a time",          text: "You'll see the times that are free." },
        { title: "Get a confirmation",   text: "With the details, and a link to change it." },
      ],
      optionsTitle: "Who would you like to meet?",
      // url: the booking page for that option (Calendly, Google Calendar booking page, etc.)
      options: [
        { id: "pastoral",     emoji: "☕", color: "sun",   title: "Pastoral chat",          with: "Daniel or Grace",       length: "45 mins", where: "In person or video call", text: "Life, faith, a hard season or a big decision. Whatever's on your mind.", url: "" },
        { id: "discipleship", emoji: "📖", color: "sky",   title: "Discipleship catch-up",  with: "Your small group leader", length: "30 mins", where: "Video call",            text: "Regular time to read the Bible, pray and grow together.",                url: "" },
        { id: "new-to-faith", emoji: "🌱", color: "mint",  title: "New to faith",           with: "Ruth & the evangelism team", length: "30 mins", where: "In person or video call", text: "For anyone who's just started following Jesus and wants to talk next steps.", url: "" },
        { id: "serve-chat",   emoji: "🙌", color: "coral", title: "Serve team chat",        with: "Tomi",                  length: "20 mins", where: "Phone or video call",     text: "Not sure which team to join? Let's find the right fit.",                url: "" },
      ],
      faqTitle: "Good to know",
      faqs: [
        { q: "Is it confidential?", a: "Yes. What you share stays between you and the person you meet, unless someone is at risk of harm. Then we follow our safeguarding policy." },
        { q: "None of the times work for me", a: "Email the person directly (you'll find them in the Directory) and they'll find another time." },
        { q: "Can I bring someone with me?", a: "Of course. Just mention it in the booking notes." },
        { q: "How do I cancel or move my booking?", a: "Use the link in your confirmation email." },
      ],
      urgent: { text: "Worried about someone's safety? Don't wait for a 1:1.", button: "Go to Safeguarding", url: "safeguarding.html" },
    },

    /* ===== SAFEGUARDING ===== */
    safeguarding: {
      nav: "Safeguarding",
      color: "ink",
      icon: "shield",
      title: "Keeping *everyone* safe",
      intro: "Safeguarding is everyone's responsibility. If you're worried about a child or an adult, here's what to do.",
      tile: "Raise a concern, read the policy and see who to contact.",
      keywords: ["dbs", "child protection", "concern", "report", "abuse", "vulnerable", "policy", "training", "safety", "worried"],
      emergency: { text: "If someone is in immediate danger, call 999.", button: "Call 999", phone: "999" },
      leadsTitle: "Your safeguarding team",
      leads: [
        { name: "Hannah", role: "Safeguarding Lead",        email: "", phone: "" },
        { name: "Daniel", role: "Deputy Safeguarding Lead", email: "", phone: "" },
      ],
      actions: [
        { id: "report",   label: "Report a concern",           text: "Goes straight to the safeguarding lead.",                              emoji: "🛡️", color: "coral", url: "" },
        { id: "policy",   label: "Read our policy",            text: "The full safeguarding policy.",                                      emoji: "📄", color: "sky",   url: "" },
        { id: "training", label: "Do the training",            text: "Needed before you serve with children or vulnerable adults.",        emoji: "🎓", color: "sun",   url: "" },
      ],
      stepsEyebrow: "If you're worried",
      stepsTitle: "Recognise, respond, record, refer",
      steps: [
        { word: "Recognise", text: "Notice the signs: something said, something seen, or a change in someone's behaviour." },
        { word: "Respond",   text: "Listen calmly. Don't promise to keep it secret, and don't investigate it yourself." },
        { word: "Record",    text: "Write down what was said and seen, in their words, as soon as you can. Date and sign it." },
        { word: "Refer",     text: "Tell the safeguarding lead the same day. If there's immediate danger, call 999 first." },
      ],
      stepsNote: "This is a summary. Always follow the full policy.",
      dbs: {
        title: "DBS checks",
        intro: "A DBS check is usually needed for:",
        items: [
          "Kids and youth team members",
          "Anyone regularly working with vulnerable adults",
          "Safeguarding leads",
        ],
        text: "Your safeguarding lead will confirm whether your role needs one and set it up.",
        button: "Ask about a DBS check",
        url: "",
      },
      helplinesTitle: "Other help",
      helplines: [
        { name: "Emergency services", text: "Someone in immediate danger",   phone: "999" },
        { name: "NSPCC Helpline",     text: "Adults worried about a child",  phone: "0808 800 5000" },
        { name: "Childline",          text: "For children and young people", phone: "0800 1111" },
        { name: "thirtyone:eight",    text: "Christian safeguarding charity", phone: "0303 003 1111" },
      ],
    },
  },
};
