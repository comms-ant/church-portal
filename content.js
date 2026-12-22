/* ==================================================================
   A NEW THING LONDON · PORTAL — CONTENT
   ------------------------------------------------------------------
   Everything people read on the portal lives in this one file.
   The one-page site (the one-page folder) has its own separate copy.

   HOW TO EDIT SAFELY
   • Only change the text inside the "quote marks".
   • Keep the commas, brackets { } [ ] and quote marks as they are.
   • A link left empty ("") still shows its button. Clicking it says
     "This link hasn't been added yet", so you can see what's missing.
   • Links can be full web addresses (https://...), another page in
     the portal ("serve.html"), or an email ("mailto:name@church.org").
   • color: "energy", "atlantic", "teal", "mist" or "frost"
     (the church palette; used for small colour markers and page headers).
   • Don't put anything private in this file. If the GitHub repository
     is public, anyone can read it there. Private things (prayer notes,
     forms' answers) stay in Google with their own sharing settings.
   ================================================================== */

window.PORTAL = {

  /* ---------------- SITE-WIDE ---------------- */
  site: {
    name: "A New Thing London",
    portalName: "Community Portal",
    logo: "logo.png",
    about: "A church family in London helping people know Jesus, grow in faith and find a place to belong.",
    sunday: {
      text: "Sundays at Lumiere London, Old Street · doors 11:45am",
      url: "https://www.google.com/maps/search/?api=1&query=Lumiere+London+6-14+Underwood+St+London+N1+7JQ",
    },
    privateNote: "For our church team and family. Please don't share this link publicly.",
    // Shows the "sample content" bar at the top. Set to false once the real content is in.
    sampleContent: true,
    sampleText: "Preview: sample content while we gather the real links",
  },

  socials: [
    { name: "Facebook",  url: "https://www.facebook.com/anewthingldn" },
    { name: "Instagram", url: "https://www.instagram.com/anewthingldn" },
    { name: "X",         url: "https://x.com/anewthingldn" },
    { name: "YouTube",   url: "https://www.youtube.com/@ANewThingLondon" },
    { name: "TikTok",    url: "https://www.tiktok.com/@anewthingldn" },
  ],

  /* ---------------- HOME PAGE ---------------- */
  home: {
    eyebrow: "A New Thing London · Community Portal",
    title: "One house,\nMany parts.",   // \n starts a new line
    intro: "From prayer notes and personal appointments to serving opportunities and community resources. Access it all right here.",
    searchPlaceholder: "Search: DBS, prayer notes…",   // used by the Search button in the header
    // The four boxes under the heading. They work best as an even number (2, 4 or 6).
    // They're also listed in the footer. keywords are only used by search.
    cards: [
      { label: "Rise & Shine notes", color: "teal", url: "prayer.html#folder",
        desc: "Notes from our morning prayer meetings.", keywords: ["drive", "google", "prayer meeting", "prayer notes", "folder"] },
      { label: "Join serve team", color: "energy", url: "https://anewthing.churchsuite.com/-/forms/euip88ao",
        desc: "Tell us where you'd like to help.", keywords: ["volunteer", "rota", "help", "get involved"] },
      { label: "Media", color: "energy", url: "media.html",
        desc: "Our videos, photos and playlist." },
      { label: "Join ANT", color: "teal", url: "https://anewthing.churchsuite.com/-/forms/bawnjzrp",
        desc: "Make A New Thing your church home.", keywords: ["member", "membership", "join a new thing", "church", "belong", "new here"] },
    ],
    quickEyebrow: "Quick actions",
    tilesEyebrow: "The portal",
    tilesTitle: "Where do you need to go?",
    tilesIntro: "Every part of church life, one tap away.",
  },

  // The "This week" strip under the home page heading. It fills itself in from the
  // ChurchSuite calendar below (Monday to Sunday). You only edit the wording here.
  thisWeek: {
    label: "This week",
    emptyTitle: "Nothing on this week, just yet.",
    emptyText: "",                      // optional extra line after it
    nextLabel: "Next up",               // sits above the next event in the calendar
    errorText: "See what's coming up in the calendar.",   // if ChurchSuite can't be reached
  },

  // The ChurchSuite calendar on the home page, below "This week".
  // Events are managed in ChurchSuite and update here by themselves.
  // url: the src="..." address from ChurchSuite's embed code. Set it to "" to hide the calendar.
  calendar: {
    eyebrow: "Calendar",
    title: "What's on.",
    url: "https://anewthing.churchsuite.com/-/calendar/6e83579a-e31b-43d0-959e-0885ad54d2d7",
    height: 800,
    linkText: "Open the calendar in a new tab",
  },

  // The quick-action links on the home page (the four boxes at the top have their own list, above).
  quickActions: [
    { label: "Book a 1:1",                  desc: "Pick a time with a pastor or leader",       color: "teal", url: "https://calendly.com/anewthingldn",
      keywords: ["one to one", "one2one", "121", "1-1", "meeting", "appointment", "chat"] },
    { label: "Giving",                      desc: "Give to A New Thing through Stewardship",   color: "teal", url: "https://www.stewardship.org.uk/partners/20461896",
      keywords: ["give", "donate", "donation", "tithe", "offering", "money", "stewardship"] },
    { label: "Safeguarding form",           desc: "Report a concern to the safeguarding lead", color: "atlantic", url: "",
      keywords: ["concern", "report", "worried", "abuse", "child protection"] },
    { label: "Subscribe to the newsletter", desc: "Church news in your inbox",                 color: "energy",  url: "",
      keywords: ["email", "news", "updates", "mailing list"] },
  ],

  // "Giving" in the menus and on the home page. It has no page of its own:
  // it goes straight to Stewardship.
  giving: {
    nav: "Giving",
    color: "teal",
    tile: "Give to A New Thing through Stewardship.",
    url: "https://www.stewardship.org.uk/partners/20461896",
  },

  newsletter: {
    eyebrow: "Stay connected",
    title: "Never miss what's happening.",
    text: "Church news, dates for the diary and info on what God's doing, straight to your inbox.",
    button: "Subscribe to the newsletter",
    url: "",   // ← your Mailchimp / sign-up form link
  },

  /* ---------------- PAGES ----------------
     Each page has:
       nav      – short name used in menus
       color    – its colour (energy, atlantic, teal, mist or frost)
       title    – big heading
       intro    – the line under the heading
       tile     – the description on the home page
       keywords – extra words that help search find this page
  */
  pages: {

    /* ===== DIRECTORY ===== */
    directory: {
      nav: "Directory",
      color: "teal",
      title: "Who's who.",
      intro: "Find the right person for the right thing: our teams, and who to ask about what.",
      tile: "Our teams, and who to contact for what.",
      keywords: ["contacts", "people", "leaders", "staff", "team", "email", "who"],
      groupsEyebrow: "Our teams",
      groupsTitle: "Find your people.",
      emptyGroup: "Names coming soon.",   // shown until a team has people in it
      // The teams from the ChurchSuite "Join A NEW THING!" form, plus A New Kidz and Evangelism.
      // This page is public: first names and church emails only, no personal phone numbers.
      // To add someone, put a line like this between that team's [ and ] brackets:
      //   { name: "Sam", role: "Team lead", email: "" },
      // role and email are optional. Someone in two teams can be listed in both.
      groups: [
        { id: "admin", color: "atlantic", name: "Admin Team", people: [
        ] },
        { id: "drivers", color: "teal", name: "Drivers Team", people: [
        ] },
        { id: "hands-feet", color: "energy", name: "Hands & Feet", people: [
        ] },
        { id: "host-hospitality", color: "atlantic", name: "Host & Hospitality Team", people: [
        ] },
        { id: "media", color: "teal", name: "Media Team", people: [
        ] },
        { id: "operations-events", color: "energy", name: "Operations & Events Team", people: [
        ] },
        { id: "prayer", color: "atlantic", name: "Prayer Team", people: [
        ] },
        { id: "presenters", color: "teal", name: "Presenters Team", people: [
        ] },
        { id: "safeguarding", color: "energy", name: "Safeguarding Team", people: [
        ] },
        { id: "social-media", color: "atlantic", name: "Social Media Team", people: [
        ] },
        { id: "ss-lead", color: "teal", name: "SS Lead Team", people: [
        ] },
        { id: "worship", color: "energy", name: "Worship Team / A NEW Sound Team", people: [
        ] },
        { id: "a-new-kidz", color: "atlantic", name: "A New Kidz", keywords: ["kids", "children", "sunday school"], people: [
        ] },
        { id: "evangelism", color: "teal", name: "Evangelism Team", keywords: ["outreach", "evangelise"], people: [
        ] },
      ],
      ask: {
        eyebrow: "Quick answers",
        title: "Who do I ask about…?",
        intro: "The quickest route to the right person.",
        // Each one links to a page, a form, or an email (mailto:...)
        items: [
          { question: "Baptism or becoming a member",  who: "Pastoral team",             url: "" },
          { question: "A safeguarding concern",        who: "Safeguarding Team",         url: "safeguarding.html" },
          { question: "Rotas or swapping a Sunday",    who: "Your serve team lead",      url: "serve.html" },
          { question: "Keys, rooms and the venue",     who: "Operations & Events Team",  url: "directory.html#group-operations-events" },
          { question: "Expenses and reimbursements",   who: "Operations & Events Team",  url: "guides.html#expenses" },
          { question: "Something for the newsletter",  who: "Comms team",                url: "" },
          { question: "Someone who's new to faith",    who: "Hands & Feet",              url: "https://new2faith.anewthing.london/" },
          { question: "Prayer for something specific", who: "Prayer Team",               url: "directory.html#group-prayer" },
        ],
      },
    },

    /* ===== PRAYER ===== */
    prayer: {
      nav: "Prayer",
      color: "energy",
      title: "Rise & Shine.",
      intro: "Our morning prayer meeting. Join the call and catch up on the notes.",
      tile: "Rise & Shine meeting times, Zoom link and notes.",
      sticker: "Updated weekly",
      keywords: ["rise and shine", "rise & shine", "prayer meeting", "notes", "intercession", "zoom", "drive"],
      meeting: {
        title: "Pray with us.",
        details: [
          { label: "When",  text: "Tuesdays & Thursdays" },
          { label: "Time",  text: "6am" },
          { label: "Where", text: "Online, on Zoom" },
        ],
        button: "Join the call",
        url: "https://us02web.zoom.us/j/84582312836?pwd=eTFOV0lxTm85aTlXY0tPT1EyWjBvZz09",   // ← Zoom link
      },
      folder: {
        title: "All Rise & Shine notes",
        text: "Every set of notes from every meeting, in one shared Google Drive folder.",
        button: "Open the folder",
        url: "",   // ← Google Drive folder link
        lockNote: "Private folder: sign in with the Google account it was shared with.",
      },
      notesEyebrow: "Catch up",
      notesTitle: "Latest notes.",
      // Optional: link the most recent few. Older ones live in the folder.
      // Write dates as YEAR-MONTH-DAY, e.g. "2026-12-08".
      notes: [
        { date: "2026-12-08", title: "Advent: waiting with hope", summary: "Isaiah 9 · our city, our families, the Christmas services.", url: "" },
        { date: "2026-12-03", title: "Praying for new faces",     summary: "Everyone who's taken a New to Faith card this term.",         url: "" },
        { date: "2026-12-01", title: "Kids & youth",              summary: "Leaders, the Christmas show and families in the church.",     url: "" },
        { date: "2026-11-26", title: "Giving thanks",             summary: "Answered prayers from this term. Read them and give thanks.",  url: "" },
      ],
      focus: {
        verse: "They are new every morning: great is thy faithfulness.",
        ref: "Lamentations 3:23 (KJV)",
      },
    },

    /* ===== GUIDES ===== */
    guides: {
      nav: "Guides",
      color: "teal",
      title: "Guides & handbooks.",
      intro: "How we do things round here: step-by-step guides for Sundays, serve teams and church life.",
      tile: "How-tos and handbooks for Sundays and serve teams.",
      keywords: ["manual", "handbook", "how to", "instructions", "training", "process"],
      missing: { title: "Can't find a guide?", text: "Tell us what's missing and we'll write it up.", button: "Ask the operations team", url: "" },
      // id: a short unique name (used for links like guides.html#sunday-setup)
      // url: optional link to the full guide (Google Doc / PDF)
      items: [
        { id: "sunday-setup", category: "Sundays", title: "Sunday setup checklist",
          summary: "Everything that needs to happen before doors open.", time: "3 min", owner: "Operations",
          steps: [
            "Arrive by 10:30 and collect the keys from the venue desk.",
            "Set out chairs, the welcome table and the kids' area.",
            "Sound check with the production team by 11:00.",
            "Team huddle and prayer at 11:15.",
            "Doors open at 11:45. Session starts at 12.",
          ], url: "" },
        { id: "welcome-team", category: "Serve teams", title: "Welcome team handbook",
          summary: "Greeting, seating and looking after first-time guests.", time: "5 min", owner: "Welcome team",
          steps: [
            "Be in position 15 minutes before doors open.",
            "Say hello to everyone. Introduce yourself by name.",
            "Spot first-time guests and offer them a New to Faith card and a seat.",
            "After the session, introduce guests to one other person.",
          ], url: "" },
        { id: "guest-follow-up", category: "Pastoral", title: "Following up a first-time guest",
          summary: "What to do in the week after someone visits.", time: "3 min", owner: "Pastoral team",
          steps: [
            "Send a short, friendly message within 48 hours.",
            "Invite them back for next Sunday. Offer to meet them at the door.",
            "If they're new to faith, connect them with the evangelism team.",
            "Add a note to the follow-up sheet so nobody's missed.",
          ], url: "" },
        { id: "livestream", category: "Serve teams", title: "Running the livestream",
          summary: "Cameras, sound and going live on YouTube.", time: "8 min", owner: "Production",
          steps: [
            "Power on the cameras and the streaming laptop by 11:00.",
            "Check the audio feed from the desk is coming through.",
            "Schedule the stream on YouTube with this week's title.",
            "Go live at 11:58 with the countdown slide.",
          ], url: "" },
        { id: "small-groups", category: "Pastoral", title: "Leading a small group",
          summary: "Hosting, leading discussion and caring for your group.", time: "6 min", owner: "Grace",
          steps: [
            "Plan the evening: welcome, Bible, discussion, prayer.",
            "Keep discussion open. Ask questions rather than giving answers.",
            "Check in with anyone who's missed two weeks in a row.",
            "Pass any pastoral concerns to a pastor (and safeguarding ones to the safeguarding lead).",
          ], url: "" },
        { id: "offering", category: "Admin", title: "Counting the offering",
          summary: "How cash and card giving is counted and recorded.", time: "3 min", owner: "Operations",
          steps: [
            "Two people count together. They shouldn't be related.",
            "Record the totals on the count sheet and both sign it.",
            "Seal the cash in a bag and hand it to the operations lead.",
          ], url: "" },
        { id: "expenses", category: "Admin", title: "Claiming expenses",
          summary: "Getting paid back for something you bought for church.", time: "2 min", owner: "Operations",
          steps: [
            "Check with your team lead before you spend.",
            "Keep the receipt. Take a clear photo of it.",
            "Fill in the expenses form within 30 days.",
          ], url: "" },
        { id: "data", category: "Policies", title: "Looking after people's data",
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
      color: "energy",
      title: "Join a serve team.",
      intro: "Church runs on people giving a little time. Find a team that fits you and we'll help you get started.",
      tile: "Find a team, see what's involved and sign up.",
      keywords: ["volunteer", "rota", "help", "team", "get involved", "serving"],
      formUrl: "https://anewthing.churchsuite.com/-/forms/euip88ao",   // ← one sign-up form for every team (a team can also have its own url)
      howTitle: "How it works",
      steps: [
        { title: "Pick a team",      text: "Have a look below. You can choose more than one." },
        { title: "Fill in the form", text: "Tell us which teams you're interested in." },
        { title: "Meet the team leader", text: "We'll connect you with them to explore more." },
      ],
      teamsEyebrow: "Find your place",
      teamsTitle: "Our teams.",
      // These match the teams on the ChurchSuite "Join Serve Team" form.
      // dbs: true shows a "DBS check" label. Optional extras: when, commitment, lead, and
      // link: { label: "...", url: "..." }
      teams: [
        { id: "admin", color: "atlantic", name: "Admin", text: "Admin, protocol, logistics and events co-ordination.", dbs: false, url: "" },
        { id: "drivers", color: "teal", name: "Drivers", text: "Transporting equipment for Sunday Sessions and events.", dbs: false, url: "" },
        { id: "hands-feet", color: "energy", name: "Hands & Feet", text: "Our community outreach arm.", dbs: false, url: "" },
        { id: "host", color: "teal", name: "Host", text: "Hospitality for our Sunday Sessions and events.", dbs: false, url: "" },
        { id: "camera-op", color: "atlantic", name: "Camera Op", text: "Part of A NEW Media: the camera crew filming Sunday Sessions and other media productions.", dbs: false, url: "" },
        { id: "av", color: "energy", name: "A/V Team", text: "Audio looks after the sound on Sunday Sessions. Visuals presents what's on screen.", dbs: false, url: "" },
        { id: "ss-coordinator", color: "teal", name: "SS Co-Ordinator", text: "Co-ordinating the Sunday Sessions.", dbs: false, url: "" },
        { id: "presenter", color: "energy", name: "Presenter", text: "Moderating the Sunday Session.", dbs: false, url: "" },
        { id: "social-media", color: "atlantic", name: "Social Media", text: "Looking after our social media.", dbs: false, url: "" },
        { id: "a-new-sound", color: "energy", name: "A NEW Sound", text: "For all singers and instrumentalists.", dbs: false, url: "" },
        { id: "photography", color: "teal", name: "Photography", text: "Photographing the Sunday Sessions and projects.", dbs: false, url: "" },
        { id: "a-new-kidz", color: "energy", name: "A New Kidz", text: "Teachers and facilitators for our Sunday school.", keywords: ["kids", "children"], dbs: true, url: "" },
      ],
      notSure: { title: "Not sure where you fit?", text: "Book a 1:1 and we'll help you find the right team.", button: "Book a 1:1", url: "https://calendly.com/anewthingldn" },
    },

    /* ===== BOOK A 1:1 ===== */
    book: {
      nav: "Book a 1:1",
      url: "https://calendly.com/anewthingldn",   // ← the booking link used by every "Book a 1:1" button
      color: "teal",
      title: "Book a 1:1.",
      intro: "Grab some time with a pastor or leader, for prayer, a catch-up, a big question or a next step.",
      tile: "Pick a time with a pastor or leader.",
      keywords: ["one to one", "one2one", "121", "1-1", "meeting", "appointment", "chat", "pastor", "calendly"],
      steps: [
        { title: "Choose who to meet", text: "PA or PS." },
        { title: "Pick a time",        text: "You'll see the times that are free." },
        { title: "Get a confirmation", text: "With the details, and a link to change it." },
      ],
      optionsEyebrow: "Book a time",
      optionsTitle: "Who would you like to meet?",
      // url: leave as "" to use the main booking link above, or give an option its own link
      options: [
        { id: "pa", color: "energy", title: "One 2 One with PA", length: "1 hour", where: "Zoom (the link is in your booking)",
          text: "When you book, briefly share what you'd like to discuss. If you can't make it any more, please let PA know or reschedule as soon as you can.",
          url: "https://calendly.com/anewthingldn/checkin-pastor-ayo" },
        { id: "ps", color: "atlantic", title: "One 2 One with PS", length: "45 mins", where: "Phone call",
          text: "When you book, briefly share what you'd like to discuss in your check-in.",
          url: "https://calendly.com/anewthingldn/60min" },
      ],
      faqTitle: "Good to know.",
      faqs: [
        { q: "Is it confidential?", a: "Yes. What you share stays between you and the person you meet, unless someone is at risk of harm. Then we follow our safeguarding policy." },
        { q: "None of the times work for me", a: "Email the person directly (you'll find them in the Directory) and they'll find another time." },
        { q: "Can I bring someone with me?", a: "Of course. Just mention it in the booking notes." },
        { q: "How do I cancel or move my booking?", a: "Use the link in your confirmation email." },
      ],
      urgent: { text: "Worried about someone's safety? Don't wait for a 1:1.", button: "Go to Safeguarding", url: "safeguarding.html" },
    },

    /* ===== MEDIA ===== */
    media: {
      nav: "Media",
      color: "energy",
      title: "Watch, look, listen.",
      intro: "Catch up on our videos, look back at our photos and play our playlist.",
      tile: "Our YouTube channel, photo album and Spotify playlist.",
      keywords: ["youtube", "videos", "watch", "photos", "pictures", "album", "playbook", "spotify", "playlist", "music", "songs"],
      // Each one is a pill-shaped button
      links: [
        { id: "youtube", color: "energy",   title: "YouTube channel 🎥",     text: "Watch our videos",      url: "https://www.youtube.com/@ANewThingLondon/videos" },
        { id: "photos",  color: "atlantic", title: "Playbook Photos 📸", text: "Look back at our photos", url: "https://www.playbook.com/s/a-new-thing-ldn/ajfBsfisrAcpf8jAPWej4W7d/bamybJwgihRXhBbcB9gW4j5X" },
        { id: "spotify", color: "teal",     title: "Spotify playlist 🎧",    text: "Listen to our playlist", url: "https://open.spotify.com/playlist/1L2Im4pGxVeA9vXKGlq3ol?si=75fe0fe6ed754603" },
      ],
    },

    /* ===== SAFEGUARDING ===== */
    safeguarding: {
      nav: "Safeguarding",
      color: "atlantic",
      title: "Keeping everyone safe.",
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
        { id: "report",   label: "Report a concern", text: "Goes straight to the safeguarding lead.",                       color: "energy",  url: "" },
        { id: "policy",   label: "Read our policy",  text: "The full safeguarding policy.",                                color: "teal", url: "" },
        { id: "training", label: "Do the training",  text: "Needed before you serve with children or vulnerable adults.", color: "atlantic", url: "" },
      ],
      stepsEyebrow: "If you're worried",
      stepsTitle: "Recognise, respond, record, refer.",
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
        { name: "Emergency services", text: "Someone in immediate danger",    phone: "999" },
        { name: "NSPCC Helpline",     text: "Adults worried about a child",   phone: "0808 800 5000" },
        { name: "Childline",          text: "For children and young people",  phone: "0800 1111" },
        { name: "thirtyone:eight",    text: "Christian safeguarding charity", phone: "0303 003 1111" },
      ],
    },
  },
};
