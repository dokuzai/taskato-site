import { AI_PRICE } from '../lib/price.ts';
import type { Dict } from './es.ts';
const P = `€${AI_PRICE}`;

export const en: Dict = {
  mail: {
    subject: 'I’d like to know more about Taskato', help: 'Help with Taskato', ai: 'I’d like the AI in Taskato', iphone: 'I’d like the iPhone app',
    body: 'Hello,\n\nI’d like to see Taskato with my team.\n\nName:\nAgency:\nCity and country:\nPeople on the team:\n\nThank you.',
  },
  money: '€{n}',
  image: 'A miniature town in the morning, with the words “No sooner said than done.”',
  pages: {
    home: { title: 'Taskato: voice tasks for real estate agencies', desc: 'The manager says it, each agent gets their task and Taskato follows it until it’s done. For estate agencies and property networks. Free forever.' },
    product: { title: 'Task management for real estate agencies', name: 'Product', desc: 'Dictated tasks, viewings with directions, reminders, action plans, contacts and completion by office: everything Taskato does for an estate agency.' },
    pricing: { title: `Pricing: free forever, AI at ${P} a month`, name: 'Pricing', desc: `Taskato is free forever for your whole estate agency team. The artificial intelligence features cost ${P} a month per person.` },
    faq: { title: 'Frequently asked questions', name: 'Questions', desc: 'How to get started, what’s free, what the artificial intelligence does, where Taskato works and what happens to your agency’s data.' },
    security: { title: 'Security and privacy of your data', name: 'Security', desc: 'Who sees each task, where your agency’s data is kept, how long a voice note lasts and which providers are involved.' },
    contact: { title: 'Talk to us and ask for a demo', name: 'Contact', desc: 'Tell us how your estate agency works and we’ll show you Taskato with a team like yours.' },
    about: { title: 'About us', name: 'About us', desc: 'Why Taskato exists: in an estate agency, jobs are handed out by talking. Who we are and who we make it for.' },
    help: { title: 'Help: sign in, install the app and dictate', name: 'Help', desc: 'How to sign in to Taskato, install the app, try the demo, dictate tasks, get notifications and delete your account.' },
    remove: { title: 'Delete your account', name: 'Delete your account', desc: 'How to ask us to delete your Taskato account, what data is erased and what your agency keeps.' },
    notice: { title: 'Legal notice (draft)', name: 'Legal notice', desc: 'Draft legal notice. Needs legal review.' },
    privacy: { title: 'Privacy policy (draft)', name: 'Privacy', desc: 'Draft privacy policy. Needs legal review.' },
    cookies: { title: 'Cookie policy (draft)', name: 'Cookies', desc: 'Draft cookie policy. Needs legal review.' },
    terms: { title: 'Terms and conditions (draft)', name: 'Terms', desc: 'Draft terms and conditions. Needs legal review.' },
    app: { title: 'App privacy (draft)', name: 'App privacy', desc: 'What data the Taskato apps for iPhone and Android use, what for and with whom. Needs legal review.' },
    thanks: { title: 'Message received', name: 'Message received', desc: 'We’ve received your message.' },
    error: { title: 'Message not sent', name: 'Message not sent', desc: 'Your message could not be sent.' },
    notfound: { title: 'Page not found', name: 'Page not found', desc: 'The page you’re looking for doesn’t exist.' },
  },
  chrome: {
    skip: 'Skip to content', home: 'home', main: 'Main', foot: 'Footer', menu: 'Menu', language: 'Language',
    login: 'Sign in', access: 'Ask for access', accessFree: 'Ask for free access', talk: 'Talk to us', android: 'Android app', cookies: 'Cookie settings',
    offer: 'Taskato is also in English', close: 'Close',
  },
  cta: { title: 'Try it with your team', lead: 'You ask for access, we set you up and you start handing out tasks. Free forever.' },

  home: {
    h1: ['No sooner said', 'than done.'],
    lead: 'Taskato turns what you say into tasks for each agent in your estate agency, and follows them until they’re done.',
    day: 'Watch a day',
    pins: { office: 'James, at the office', goya: '14 Mill Lane', carlos: 'Charlie', wait: 'Not accepted', head: 'Martha, director', initials: ['JO', 'CR', 'AM', 'MG'] },
    say: {
      label: 'Give your team something to do', who: 'For', when: 'When', place: 'Where', ask: 'Who is it for?',
      examples: [
        ['A viewing', 'Ask Charlie to show the penthouse at 14 Mill Lane to the Taylor family tomorrow at eleven'],
        ['A call', 'Josie, call Mr Perry today at five to confirm the offer'],
        ['Some photos', 'Get Lucy to take the photos of the shop on Station Road on Friday'],
      ],
    },
    live: {
      say: 'Create the task', check: 'Confirm and send', sent: 'Give another task', noWho: 'Still to choose', noWhen: 'No date', noPlace: 'No address', knows: '{who} already knows',
      done: '{who} has the task. This is a trial: nothing is actually sent.',
      mic: 'Move the town with your voice', micOn: 'Speak: the town can hear you. Nothing is recorded. Stop', micOff: 'The microphone isn’t available in this browser',
    },
    accept: { h2: 'Charlie accepts it with one tap', p: 'It reaches him on his phone or on Telegram. If he can’t make it, he suggests another time. James sees it right away.', now: 'now', task: 'Show the penthouse at 14 Mill Lane to the Taylor family', from: 'From James Owen. Today, 11:00', no: 'Reject', yes: 'Accept' },
    remind: { h2: 'Half an hour before, a reminder', p: 'With the address, the directions and the client’s number. There’s nothing to look up.', task: '14 Mill Lane, penthouse', from: 'The Taylor family, in 30 minutes', no: 'Call', yes: 'Directions' },
    tell: { h2: '“How did the viewing go?”', p: 'Charlie says it on the way to the car and Taskato notes it.', quote: '“They loved it. They want to come back on Saturday morning with their parents.”', done: 'Viewing done', next: 'What’s next', then: 'Second viewing, Saturday morning' },
    stuck: { h2: 'If something gets stuck, you know', p: 'Andrew hasn’t answered in half an hour. James gets a single notification and gives the task to someone else without calling anyone.', task: 'Order the title register for 120 High Street', wait: 'Andrew hasn’t accepted it yet', no: 'Remind him', yes: 'Reassign' },
    network: { h2: 'Martha sees the whole network at a glance', p: 'What’s been done and what’s running late, by office and by person. No reports to ask for.', title: 'Tasks done on time', offices: ['Bristol Harbour', 'Leeds City', 'London North', 'London Central'], note: 'Invented people and figures.' },
    phones: {
      h2: 'An app nobody has to learn', label: 'Screens of the app',
      now: 'Try it now on an Android phone, no account needed: <a android>download it</a> and tap <strong>“Try the demo”</strong>.',
      items: [
        ['Whoever runs an office', 'dictates and sees how the team is doing.', 'The app’s dictation screen: “Listening…” and the wave of the voice.'],
        ['Each agent', 'opens the app and sees the day in order.', 'An agent’s screen: overdue tasks, today’s and upcoming ones.'],
        ['Management', 'knows which offices need help.', 'The management screen: completion for the whole network and for each office.'],
      ],
    },
    where: 'On <strong>iPhone</strong>, on <strong>Android</strong> and on the <strong>web</strong>. With notifications on <strong>Telegram</strong> and by <strong>email</strong>, and viewings in <strong>your calendar</strong>. <strong>Claude</strong> understands it too, if you’d rather ask your assistant.',
    all: 'Everything Taskato does',
    price: { h2: 'Free forever. AI only for those who use it.', free: 'Forever. Tasks, appointments, notifications, apps and completion by office.', ai: 'With artificial intelligence', aiText: 'A month per person, VAT not included. Dictate tasks, close them by talking, and a bot that understands you.', more: 'What each one includes', offer: 'Taskato with AI', per: 'Per month, per person' },
    faq: { h2: 'Before you start', all: 'All the questions' },
    dawn: 'Tomorrow at eight, everyone knows what to do.',
  },

  building: { label: 'People using the AI in a team of {n}', month: 'a month', none: 'Nobody uses the AI. The whole team, free.', all: 'The whole team with AI.', one: '1 person with AI. The other {rest}, free.', some: '{n} people with AI. The other {rest}, free.', butOne: '{n} people with AI. The other one, free.', value: '{n} with AI, {sum} euros a month' },

  product: {
    h1: 'From “could you” to “done”', lead: `Everything Taskato does, in the order you need it. What’s marked with AI costs ${P} a month per person; the rest is free.`, ai: 'With AI',
    give: {
      title: 'Ask', lead: 'One sentence is enough. Typing works too.',
      items: [
        ['Dictate', 'Say who, what and when, as you would on the phone. Taskato knows your team, nicknames included, and prepares the task.'],
        ['Check before sending', 'You see what it understood and fix whatever needs fixing. Nobody gets anything until you confirm.'],
        ['Several people on one viewing', 'One shows the flat and another brings the keys. Each sees their part and how the others are doing.'],
        ['Templates and repeats', 'What you ask for every week is created with one tap, or by itself.'],
        ['Action plans', 'A property comes in, a buyer signs up or a viewing takes place, and the sequence of tasks you chose begins.'],
      ],
    },
    work: {
      title: 'Do', lead: 'Each agent sees their own, in order.',
      items: [
        ['Today, overdue and upcoming', 'Open the app and there it is. On iPhone and Android there’s also a widget with the day.'],
        ['Accept, reject or postpone', 'If they can’t, they give a reason or suggest another day, and the manager decides with one tap.'],
        ['Call, write or go', 'The contact, the address and the directions are inside the task.'],
        ['Comments and files', 'The title register, the photos or the contract, next to the task they belong to.'],
        ['Say how it went', 'When it’s over, just say it out loud. The result is saved and, if needed, so is the next task.'],
      ],
    },
    follow: {
      title: 'Follow', lead: 'Without chasing anyone. Move the day along and see who Taskato notifies, and when.',
      items: [
        ['Half an hour before', 'A notification on the phone before every appointment.'],
        ['If something gets stuck', 'A task that isn’t accepted or is past its time reaches the manager, just once and in working hours.'],
        ['The morning summary', 'At eight, what’s for today and what’s overdue. On Mondays, the week by email.'],
        ['Completion by office', 'Management sees what’s going well and what’s running late, by office and by person, week by week.'],
        ['Rate the work', 'The manager can leave a few stars and a sentence on finished tasks.'],
      ],
    },
    link: {
      title: 'Connect', lead: 'It joins what you already use.',
      items: [
        ['Telegram', 'Tasks arrive in the chat with their buttons, and from there you accept them, close them and hand them out.'],
        ['Your calendar', 'Appointments are added to Apple, Google or Outlook.'],
        ['CSV and API', 'Bring in tasks from another program with a file, or connect it directly.'],
        ['Claude and other assistants', 'Ask your assistant to look up, create or close tasks in Taskato, with your same permissions.'],
        ['WhatsApp', 'We’re working on it. It isn’t available yet.'],
      ],
    },
    plan: {
      title: 'And sometimes, not even that. Choose what happened at the agency and see what gets going.', label: 'What happened',
      items: [
        { when: 'A property comes in', steps: [['Today', 'Take the photos', 'Lucy'], ['Tomorrow', 'Order the title register', 'Andrew'], ['In 2 days', 'Publish the listing', 'Lucy'], ['In 7 days', 'Tell the owner how it’s going', 'Charlie']] },
        { when: 'A buyer signs up', steps: [['Today', 'Call and find out what they want', 'Charlie'], ['Tomorrow', 'Send three flats that fit', 'Charlie'], ['In 3 days', 'Suggest the first viewing', 'Josephine']] },
        { when: 'A viewing takes place', steps: [['Today', 'Ask what they thought', 'Charlie'], ['Tomorrow', 'Tell the owner', 'Charlie'], ['In 4 days', 'Suggest a second viewing', 'Josephine']] },
      ],
    },
    today: ['Pick up the keys to 120 High Street', 'Show the penthouse at 14 Mill Lane', 'Call Mr Perry about the offer', 'Take the contract to the solicitor'],
    left: { all: 'Josephine’s day: {n} tasks', some: '{n} left', one: 'One left', none: 'All done.' },
    hour: 'Time of day',
    news: [
      ['It’s still early', 'Nothing until eight.'],
      ['To Josephine', 'You have 4 tasks today. The first is at 9:30.'],
      ['To James', 'Charlie has accepted: show the penthouse at 14 Mill Lane.'],
      ['To Charlie', '14 Mill Lane in half an hour. Here are the directions.'],
      ['To Charlie', 'How did the viewing go?'],
      ['To James', 'Andrew still hasn’t accepted the title register. Give it to someone else?'],
      ['To nobody', 'Notifications about delays wait until tomorrow.'],
    ],
    chat: {
      title: 'This is how a task arrives on Telegram. Answer for Charlie.', task: 'Show the penthouse at 14 Mill Lane', info: ['To the Taylor family. Tomorrow at 11:00.', 'From James.'],
      keys: [['Accept', 'Done. I’ll remind you half an hour before, with the directions.'], ['Reject', 'OK. What’s the reason? I’ll tell James so he can find someone else.'], ['Another day', 'Which day suits you? I’ll suggest it to James.']],
    },
    end: 'Tomorrow, your first task',
  },

  pricing: {
    h1: 'Free forever', lead: 'Taskato costs nothing. If someone wants to use the artificial intelligence, you pay only for that person.',
    month: 'a month', slider: 'How many people will use the AI? Light up the town.',
    live: { none: 'Nobody uses the AI. The whole team, free.', one: 'One person with AI. The rest of the team, free.', some: '{n} people with AI. The rest of the team, free.', value: 'People: {n}. {sum} euros a month' },
    freeTitle: 'All of this costs €0', freeLead: 'For the whole team, with no end date and no card.',
    free: ['Tasks and appointments for the whole team', 'Apps for iPhone and Android, and the web', 'Notifications on the phone, on Telegram and by email', 'A word to the manager if something gets stuck', 'Action plans, templates and repeating tasks', 'Portfolio of contacts and properties', 'Completion by office and by person', 'Import by CSV and API'],
    aiTitle: `With AI, ${P} a month per person`, aiLead: 'Someone who hands out many tasks a day notices at once. Someone who only receives them doesn’t need it. You decide who gets it. Everyone’s first 10 uses each month are free.', without: 'Free', with: 'With AI',
    pairs: [
      ['Give a task', 'You fill in a short form.', 'You say it. The task writes itself.'],
      ['Close it', 'You mark it as done.', 'You say how it went and the result is saved, along with whatever comes next.'],
      ['On Telegram', 'You answer with the buttons.', 'You write or talk, as you would to a person.'],
    ],
    write: 'Write to us to turn it on', small: 'It can’t be bought online yet. Prices don’t include VAT.', about: 'About the price', end: 'Start with the free part',
  },

  faq: {
    h1: 'Ask away', lead: 'There are people asking on the rooftops already. Tap a question or write your own.', label: 'Your question', placeholder: 'How much is it?', ask: 'Ask',
    all: 'All the answers', missing: 'Is yours missing? <a contact>Write to us</a> and a person will answer.', none: 'We haven’t written that one down', noneText: '<a contact>Ask us</a> and a person will answer.',
    topics: { start: 'Getting started', price: 'Price', day: 'Day to day', data: 'Your data' },
    items: {
      free: { k: 'price cost much pay pricing fee trial', q: 'Is it really free forever?', a: 'Yes. Tasks, appointments, notifications, apps, portfolio and completion by office are free, with no end date. You only pay for the artificial intelligence, and only for those who use it.' },
      ai: { k: 'ai dictation price 20 euros included', q: 'What does the artificial intelligence part include?', a: `Dictating tasks, closing them by saying how it went, and talking to the bot in your own words. It costs ${P} a month per person, VAT not included. Everyone’s first 10 uses each month are free. Without it, tasks are written in a short form and everything else works the same.` },
      buy: { k: 'ai buy subscribe activate purchase', q: 'How do I turn on the artificial intelligence?', a: 'Write to us and we’ll sort it out with you. It can’t be bought online yet.' },
      start: { k: 'sign up register access create account login try demo begin', q: 'How do I get started?', a: 'Ask for access with your agency’s name and your email. We review the request and you get an email to sign in as a manager. From there you invite your team.' },
      wrong: { k: 'error mistake wrong correct dictation fail', q: 'What if it misunderstands me?', a: 'Before sending you see the task with the person, the date and the place, and you fix whatever needs fixing. If something is missing, it asks. Nobody gets anything until you confirm.' },
      install: { k: 'download application installation telegram', q: 'Do my agents have to install anything?', a: 'They don’t have to. They can use the app, the web, or receive and close their tasks from Telegram.' },
      phones: { k: 'ios apple mobile phone download tablet ipad computer', q: 'Does it work on iPhone and Android?', a: 'Yes, and on the web too. The Android app can be downloaded from this site. The iPhone one is in testing: we’ll invite you when we give you access.' },
      whatsapp: { k: 'whatsapp messages', q: 'And WhatsApp?', a: 'We’re working on it. Today notifications arrive on the phone, on Telegram and by email.' },
      crm: { k: 'salesforce hubspot reapit import excel integrate software', q: 'Does it replace my CRM?', a: 'No. Taskato hands out and follows the team’s work. You can bring in tasks from other programs with a CSV file or through the API.' },
      who: { k: 'privacy permissions boss see security', q: 'Who can see my tasks?', a: 'You, whoever gave them to you and the managers above in the organisation chart. A manager sees their own offices; an agent, only their own tasks and the appointments they share.' },
      voice: { k: 'audio recording voice privacy erase delete keep stored', q: 'What happens to voice notes?', a: 'The audio deletes itself after 30 days. It is transcribed, and the text goes to a language model that prepares the task; the audio never reaches that model.' },
      langs: { k: 'language spanish english italian', q: 'Which languages is it in?', a: 'The app is in Spanish, English and Italian, and each person chooses their own.' },
      us: { k: 'company contact support dokuz phone talk', q: 'Who is behind it?', a: 'DOKUZ AI FZCO. Write to gert@dokuz.ai and a person will answer.' },
    },
  },

  security: {
    h1: 'Everyone sees their own', lead: 'Your clients’ names, phone numbers and addresses are sensitive. The database only gives each person what concerns them.', as: 'See the town as',
    roles: [['Agent', 'Charlie sees his tasks and the appointments he shares. Not anyone else’s.'], ['Manager', 'James sees what’s in his office. Not what happens in another.'], ['Management', 'Martha sees every office in the network.']],
    tasks: ['Show the penthouse', 'Pick up the keys', 'Photos of the shop', 'Call an owner', 'Prepare the contract', 'Title register', 'Publish a listing', 'Signing day', 'First viewing'],
    audio: { h2: 'Audio is deleted after 30 days', lead: 'By itself, without anyone asking. The transcript stays with the task.', label: 'The voice note fades over 30 days; the text remains.', days: ['Today', 'Day 15', 'Day 30'] },
    way: {
      h2: 'The journey of a voice note', lead: 'If nobody dictates or talks to the bot, no model is involved.',
      items: [
        ['Your voice', 'It goes from your phone to a transcription service, in the United States.'],
        ['Only the text', 'A language model reads it: Claude by Anthropic or Gemini by Google, whichever your agency chooses. Also in the United States. The audio never gets there.'],
        ['Your approval', 'You check the task. Until you confirm, nobody receives anything.'],
        ['Frankfurt', 'The database, the sign-in and the files are in Europe.'],
      ],
    },
    also: { h2: 'Also', items: [['Everything is on record', 'Who created, changed, accepted or closed each task, and at what time.'], ['No passwords', 'You sign in with a code sent to your work email, and only if the agency has invited you.']] },
    lack: { h2: 'What we don’t have yet', items: [['Certifications', 'Today we have neither ISO 27001 nor SOC 2.'], ['Final legal texts', 'They are drafts awaiting legal review. DOKUZ AI FZCO is a company in the United Arab Emirates, and that is being reviewed too.']] },
    more: 'The list of providers and retention periods is in the <a app>app privacy page</a>. If your agency needs anything else, <a contact>ask us</a>.',
  },

  about: {
    h1: 'In an agency, jobs are handed out by talking', lead: 'That’s where Taskato comes from: the tool should adapt to the habit, not the other way round.',
    heard: ['“Who has the keys to Mill Lane?”', '“Josie, can you call Mr Perry?”', '“Someone take those photos tomorrow”', '“Did we order the title register?”'],
    big: ['A viewing, a set of keys, a <strong>title register</strong>. In an estate agency almost everything is asked for <strong>in passing</strong>, on the way to something else. And what’s asked for in passing <strong>gets forgotten</strong>.', 'So Taskato listens, writes it down, gives it to the right person and <strong>doesn’t let go until it’s done</strong>.'],
    whom: ['Who it’s for', 'Estate agencies in Spain, Italy, Latin America and beyond, with several offices and people who are hardly ever at a computer.'],
    we: ['Who we are', 'DOKUZ AI FZCO, a company registered in the IFZA free zone in Dubai (United Arab Emirates). We make software with artificial intelligence.', 'The company details are in the <a notice>legal notice</a>.'],
    end: ['You’ll hear from us in person', 'We give agencies access one by one. Ask for it, or tell us how you work.'],
  },

  contact: {
    h1: 'Give us a task', lead: 'Tell us how your agency works and we’ll show you Taskato with a team like yours.', direct: 'Already sure? <a access>Ask for free access</a>', card: 'Our next task',
    live: { answer: 'Reply to you', answerTo: 'Reply to {name}', from: ', from {company}', team: '{n} people', crm: 'they use {crm}', soon: 'In one or two working days', quote: '“{text}”' },
  },
  form: {
    name: 'Full name', email: 'Email', company: 'Agency', country: 'Country', choose: 'Choose…', team: 'People on the team', levels: 'Levels in the organisation', crm: 'CRM you use', crmHint: 'e.g. HubSpot, Reapit, Salesforce…', channel: 'Preferred channel', more: 'Add more details (optional)', message: 'Anything else we should know?',
    waitlist: 'I’d like to receive news about Taskato by email. It’s optional and I can unsubscribe whenever I want.',
    privacy: 'I have read the <a privacy>privacy policy</a> and I agree to DOKUZ AI FZCO processing my data to answer this request.',
    send: 'Send message', mail: 'Prefer email? <a mail>Write to gert@dokuz.ai</a>.',
    live: {
      sending: 'Sending…', rate: 'You’ve sent several messages in a row. Wait a few minutes or write to us by email.', send: 'We couldn’t send your message just now. Try again in a few minutes or write to us by email.', invalid: 'Check the marked fields.', net: 'No connection. Check your network and try again.',
    },
  },
  thanks: { title: 'We’ve got it', lead: 'We’ve sent you a confirmation by email. We’ll reply in one or two working days.', pin: 'Your message', back: 'Back to the home page' },
  error: { title: 'Your message wasn’t sent', lead: 'The name, email, country or privacy box may be missing. It also happens when you send several times in a row.', back: 'Back to the form', write: 'Write to gert@dokuz.ai' },
  notfound: { title: 'Nobody lives at this address', lead: 'The link may be wrong, or the page may have moved.', pin: 'Not here either', back: 'Back to the home page', ask: 'Ask a question' },

  help: {
    h1: 'Need a hand?', lead: 'The essentials to get started. If something doesn’t work, <a mail>write to us</a>.', label: 'Help topics',
    topics: [
      { id: 'sign-in', short: 'Sign in', title: 'Sign in', text: ['You need an invitation from your agency. Enter your work email in the app or on <a login>the web</a>: you’ll get an email with a <strong>6-digit code</strong> and a link. The code expires in an hour.', 'Didn’t get it? Look in your spam folder and check that it’s the same email you were invited with. If it still doesn’t arrive, ask your manager to invite you again.', 'Your agency doesn’t use Taskato yet? <a access>Ask for access</a>.'] },
      { id: 'install', short: 'Install the app', title: 'Install the app', text: ['<strong>Android:</strong> <a android>download the app</a> and open it. Your phone will ask for permission to install it from the browser.', '<strong>iPhone:</strong> the app is in testing. <a iphone>Write to us</a> and we’ll send you the invitation.'] },
      { id: 'demo', short: 'Try without an account', title: 'Try without an account', text: ['On the app’s first screen tap <strong>“Try the demo”</strong> and choose a sample person. The data is invented and nothing leaves your phone.'] },
      { id: 'dictate', short: 'Dictate a task', title: 'Dictate a task', text: ['If you lead a team, tap <strong>“Dictate a task”</strong>, say who, what and when, check the card and tap <strong>“Confirm and send”</strong>. Nothing is sent until you confirm.'] },
      { id: 'notifications', short: 'Notifications', title: 'Notifications', text: ['They reach your phone if you have the app and allowed notifications. In <strong>Settings</strong> you can connect Telegram and choose whether you want them by email too.'] },
      { id: 'account', short: 'Delete your account', title: 'Delete your account', text: ['In the app, open <strong>Settings</strong> and tap <strong>Delete my account</strong>. Here’s <a remove>what is erased and what is kept</a>.'] },
    ],
    spokenLabel: 'Example: Josie, show the penthouse at 14 Mill Lane tomorrow at eleven',
    spoken: '“<b>Josie<small>who</small></b>, <b>show<small>what</small></b> <b>the penthouse at 14 Mill Lane<small>where</small></b> <b>tomorrow at eleven<small>when</small></b>”',
    still: 'Still not working?', write: 'Write to <a mail>gert@dokuz.ai</a>. We answer on working days.', app: 'App privacy',
  },

  cookies: {
    text: 'We use analytics cookies (Google Analytics) to know how many people visit the site and which pages interest them. They are only turned on if you accept. More in the <a cookies>cookie policy</a>.',
    technical: '<strong>Technical</strong> (always on): they remember your choice about cookies.', analytics: '<strong>Analytics</strong>: Google Analytics 4, anonymous and aggregated usage statistics.',
    reject: 'Reject', set: 'Settings', save: 'Save choice', accept: 'Accept',
  },
  draft: '<strong>DRAFT: template awaiting legal review.</strong> This text is a starting model, not legal advice or a binding document. The fields in brackets <code>[PENDING: …]</code> must be completed and all of it must be reviewed by a lawyer before the service is published. If the versions differ, the Spanish one is the reference.',
};
