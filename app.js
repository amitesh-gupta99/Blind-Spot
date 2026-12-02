/* BLINDSPOT – vanilla JS. Points are hidden: they only live in this file, never in the DOM. */
(() => {
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

/* ---------- DATA ---------- */
const TRAITS = ["SE", "CR", "DM", "RT", "EA"];                // 5 questions each, in order
const TRAIT_NAME = { SE: "Social Energy", CR: "Creativity", DM: "Decision Making", RT: "Risk Tolerance", EA: "Emotional Awareness" };
const PRIORITY = ["RT", "CR", "DM", "EA", "SE"];              // tie-breaker hierarchy

/* ---------- CAREER BENCHMARKS (Occupational Alignment Engine) ---------- */
// target = ideal 0-100 score per trait; tips = 3 growth habits per trait; {title} is filled in at render time
const CAREERS = [
  { id: "founder", title: "Tech Startup Founder", headline: "Your behavioral DNA is hardwired for: {title}",
    target: { SE: 70, CR: 85, DM: 65, RT: 90, EA: 60 },
    tips: {
      SE: ["Pitch your idea to three strangers this week and note what lands.", "Attend one startup meetup a month and follow up with two people.", "Practice a 30-second pitch out loud until it feels natural."],
      CR: ["Block 20 minutes daily to list ten unconventional product ideas.", "Combine two unrelated industries and sketch what the mashup could sell.", "Ask \"what if we did the opposite?\" about one assumption in your project."],
      DM: ["Cap reversible decisions at 10 minutes and commit when time is up.", "Keep a decision journal: choice, reason, outcome, reviewed monthly.", "Use a simple weighted scorecard for your next big choice."],
      RT: ["Run one small, cheap experiment each week that could fail publicly.", "Define your worst-case loss first, then take the bet if you can survive it.", "Ship an unfinished version and collect feedback within 48 hours."],
      EA: ["Ask a teammate each week what you did that helped or hurt morale.", "Name the feeling behind a stressful moment before you react.", "Paraphrase others' concerns before offering your own solution."] } },
  { id: "quant_analyst", title: "Quantitative Analyst", headline: "The numbers say you were built to be a: {title}",
    target: { SE: 25, CR: 45, DM: 95, RT: 50, EA: 35 },
    tips: {
      SE: ["Present one analysis to a non-technical colleague and invite questions.", "Join a study group or reading club on markets or statistics.", "Explain one model in plain language in under two minutes."],
      CR: ["Try a new modelling approach on a familiar dataset just to compare.", "Read a paper from an unrelated field and borrow one idea.", "Sketch three alternative hypotheses before touching the data."],
      DM: ["Write your decision criteria down before looking at the numbers.", "Backtest your own judgment calls and track your hit rate.", "Practice making a call with 70% of the information, then review it."],
      RT: ["Size a small side bet and hold it through the volatility.", "Study one famous tail-risk event and what protected the survivors.", "Make one forecast with explicit probabilities and revisit it later."],
      EA: ["Pause in meetings to read tone, not just content.", "Ask a colleague how a recent decision felt on their end.", "Jot one line daily on your stress level during volatile days."] } },
  { id: "keynote_speaker", title: "Keynote Speaker", headline: "You were born for the spotlight: {title}",
    target: { SE: 95, CR: 70, DM: 50, RT: 65, EA: 75 },
    tips: {
      SE: ["Speak up first in your next three meetings.", "Volunteer to host or MC a local event.", "Start one conversation with a new person every day."],
      CR: ["Collect one fresh story or analogy daily in a notes app.", "Rework a familiar talk with a surprising opening.", "Watch five talks outside your field and note their structure tricks."],
      DM: ["Outline each talk's single core message and cut everything else.", "Set a deadline for every topic or booking choice and stick to it.", "Use a three-bullet outline before you speak on any decision."],
      RT: ["Try an improvised segment in a low-stakes talk.", "Say yes to a stage slightly bigger than you feel ready for.", "Open with a bold claim, then back it with evidence."],
      EA: ["Watch the audience's faces for one minute and adjust on the spot.", "Ask listeners afterward what they felt, not what they remember.", "Decide which emotion you want the room to leave with."] } },
  { id: "ux_designer", title: "UX Designer", headline: "Your instincts map to one craft: {title}",
    target: { SE: 55, CR: 90, DM: 60, RT: 45, EA: 85 },
    tips: {
      SE: ["Run one user interview a week and let people do most of the talking.", "Share work-in-progress with peers every Friday.", "Join a design critique group and give one piece of feedback per session."],
      CR: ["Sketch five rough layouts for one screen before opening any tool.", "Redesign an everyday object's interface for fun once a week.", "Study one award-winning product and note why it surprises you."],
      DM: ["Pick a design direction inside a time-box and defend it with a reason.", "Define success metrics before you start designing.", "Practice saying \"we're going with option B\" and review what you learn."],
      RT: ["Test a bold concept with five users before polishing it.", "Propose one unconventional idea in the next design review.", "Drop a pet feature if testing shows it hurts the experience."],
      EA: ["Silently observe a real user's frustration for ten minutes.", "Write an empathy map for one persona on every project.", "Check your own mood before critique sessions."] } },
  { id: "clinical_psychologist", title: "Clinical Psychologist", headline: "Your inner wiring points to: {title}",
    target: { SE: 50, CR: 45, DM: 65, RT: 30, EA: 98 },
    tips: {
      SE: ["Schedule one low-pressure conversation with someone new each week.", "Practice active listening in groups, not only one-on-one.", "Join a peer discussion or supervision group."],
      CR: ["Learn one technique outside your usual toolkit.", "Explain a concept with a metaphor or a drawing.", "Read case studies from an approach you rarely use."],
      DM: ["Write your reasoning for each judgment call before checking it.", "Use a structured framework in ambiguous situations.", "Review one past decision weekly to sharpen your instincts."],
      RT: ["Say one hard but honest thing kindly in a low-stakes talk.", "Try an unfamiliar format, like a workshop or short talk.", "Take one slightly uncomfortable task each month."],
      EA: ["Name three emotions you felt today and what triggered each.", "Sit with silence in conversations for ten full seconds.", "Journal briefly after emotionally heavy moments."] } },
  { id: "surgeon", title: "Surgeon", headline: "Steady hands, sharp mind. You're wired for: {title}",
    target: { SE: 40, CR: 35, DM: 98, RT: 55, EA: 60 },
    tips: {
      SE: ["Brief your team aloud before every task so communication is a habit.", "Practice calm handoffs and ask for read-backs.", "Thank one teammate specifically each day."],
      CR: ["Visualise two alternative approaches before choosing the standard one.", "Study one technique from a different specialty.", "Improvise a workaround in a practice drill and note what you learn."],
      DM: ["Rehearse a decision checklist until it's automatic under pressure.", "Practice calling the next step within 10 seconds in simulations.", "Review one past case weekly: what did you know when you chose?"],
      RT: ["Run timed, high-pressure simulation drills.", "Learn the risk-benefit numbers of your common procedures cold.", "Take one calculated leap in a practice setting each month."],
      EA: ["Check your team's stress level with one question before starting.", "Practice delivering difficult news slowly in role-play.", "Debrief after tough days by naming what you felt."] } },
  { id: "data_scientist", title: "Data Scientist", headline: "Your patterns match the pros: {title}",
    target: { SE: 35, CR: 70, DM: 90, RT: 45, EA: 40 },
    tips: {
      SE: ["Present one finding to a non-technical audience each month.", "Pair with a colleague from another team on a small project.", "Ask a stakeholder which decision your analysis will change."],
      CR: ["Explore one dataset out of pure curiosity, with no deliverable.", "Try an unconventional feature idea on a stale model.", "Visualise a result in a way nobody on your team would expect."],
      DM: ["Define your stopping rule before comparing models.", "Write the decision a result supports before analysing it.", "Time-box exploration and ship the best answer at the deadline."],
      RT: ["Run a bold experiment with a clear exit criterion.", "Deploy a small model to a real audience and watch it.", "Share an early, imperfect analysis for feedback."],
      EA: ["Read the room in stakeholder meetings before presenting numbers.", "Ask teammates how a data request felt on their end.", "Note one emotion per day that affected your analysis choices."] } },
  { id: "film_director", title: "Film Director", headline: "Lights, camera, DNA match: {title}",
    target: { SE: 80, CR: 95, DM: 75, RT: 80, EA: 80 },
    tips: {
      SE: ["Lead a cast or crew warm-up to build group energy.", "Meet one new collaborator every week.", "Practice pitching your vision in under a minute."],
      CR: ["Storyboard one scene in three different visual styles.", "Make a 60-second film with one limitation, like a single location.", "Watch a film from a genre you avoid and borrow one technique."],
      DM: ["Lock your shot list the night before and stick to it.", "Write the film's one-sentence theme and test every scene against it.", "Set firm cut-off times for creative debates on set."],
      RT: ["Attempt one risky shot or idea in your next short.", "Make one unconventional casting or crew choice.", "Pitch the idea most likely to get rejected first."],
      EA: ["Check in privately with a performer after an intense take.", "Study actors' micro-expressions in your footage.", "Ask your crew what they need from you to do their best work."] } },
  { id: "investigative_journalist", title: "Investigative Journalist", headline: "Your instincts follow the story: {title}",
    target: { SE: 60, CR: 65, DM: 70, RT: 85, EA: 70 },
    tips: {
      SE: ["Contact two new sources a week to grow your network.", "Attend a public meeting and chat with three attendees.", "Practice open-ended interview openers with a friend."],
      CR: ["Reframe your current story from a source's viewpoint.", "Ask \"who benefits?\" three different ways to find a fresh angle.", "Try a new narrative format, like a timeline or audio piece."],
      DM: ["Set a clear rule for what evidence is enough to publish.", "Keep a verification checklist and use it every time.", "Time-box research before committing to a direction."],
      RT: ["File one records request that feels like a long shot.", "Approach a reluctant source with a respectful, direct ask.", "Pitch a story that will be hard to land."],
      EA: ["Listen to a source's tone and pauses, not just their words.", "Debrief after emotionally heavy interviews.", "Acknowledge a source's feelings before asking follow-ups."] } },
  { id: "software_architect", title: "Software Architect", headline: "Your blueprint reads like a: {title}",
    target: { SE: 35, CR: 75, DM: 90, RT: 40, EA: 45 },
    tips: {
      SE: ["Present your design in a review and invite objections.", "Mentor one junior engineer a week.", "Hold a short architecture office hour for the team."],
      CR: ["Sketch two radically different architectures before picking one.", "Prototype a new pattern in a throwaway project.", "Read a postmortem from an unfamiliar tech stack."],
      DM: ["Write an architecture decision record for every major choice.", "Put a time limit on comparing frameworks.", "Revisit past decisions each quarter and note what you'd change."],
      RT: ["Try a new technology in a low-stakes internal tool.", "Run a controlled failure test on a non-critical service.", "Propose a bold refactor together with a rollback plan."],
      EA: ["Ask the team how a design change affects their day.", "Notice frustration in code reviews and address it kindly.", "Spend five minutes after conflicts reflecting on how you came across."] } }
];

// Each question: [text, [option for +1, +2, +3, +4]]. Points = position + 1 (hidden, and options are shuffled on screen).
const QS = [
["You walk into a campus event or hall packed with people talking in groups. You don't see any close friends immediately. What is your move?",
 ["Find a quiet corner or seat near the back, pull out your phone, and observe.","Look for a small, open group of 2–3 people and quietly join the circle.","Walk up to the nearest lively group, smile, introduce yourself, and join in.","Work the room—greet multiple groups, initiate chats, and keep moving fluidly."]],
["A major project assignment is announced with total freedom in team setup. Which option do you choose?",
 ["Work completely solo to maintain full control over your focus and schedule.","Partner up with one trusted friend to keep communication low-key.","Join a group of 3–4 peers to share brainstorming and workload evenly.","Form a large team of 5+ members, taking charge of meetings and group discussions."]],
["You just finished a demanding week of tasks. It is Friday evening and your schedule is completely open. How do you recharge?",
 ["Stay in your room alone with noise-canceling headphones, a show, or a book.","Invite just one close friend over for a quiet, low-pressure evening at home.","Head out for dinner or coffee with a small group of friends to catch up.","Go to a crowded gathering or venue where high energy and lots of people keep you pumped."]],
["You are waiting at a lounge when a stranger nearby makes a casual observation. What do you do?",
 ["Give a polite nod or short reply, then return to your phone to signal you prefer space.","Answer politely with a short sentence to keep the exchange friendly but brief.","Engage in a warm 5-minute chat, asking a quick follow-up question.","Turn it into a full conversation, enjoying the spontaneous connection."]],
["During a workshop session, the speaker asks for an immediate volunteer to step up and share a perspective. How do you react?",
 ["Keep your eyes down and avoid eye contact to stay out of the spotlight.","Wait to see if anyone else steps up; you'll only speak if directly asked by name.","Raise your hand after a moment if nobody else jumps in quickly.","Raise your hand instantly—you enjoy speaking live in front of a group."]],

["You hit a total roadblock on a project and standard guidelines aren't working. What is your move?",
 ["Re-read instructions carefully and stick strictly to standard step-by-step methods.","Look up established documentation or past examples to see how others solved it.","Combine two different tools or methods to build a hybrid workaround.","Toss out the standard blueprint entirely and experiment with an unproven concept."]],
["You get an open assignment prompt: \"Build or present anything that shows your understanding.\" How do you respond?",
 ["Choose a classic, reliable template that cleanly satisfies every rubric criteria.","Take a standard project idea and add a couple of practical design tweaks.","Re-imagine a traditional problem by giving it a fresh, modern twist.","Pitch a bold, out-of-the-box interactive experience no one else would think of."]],
["You have a completely free afternoon to explore something new. What catches your attention?",
 ["A structured skill with a clear step-by-step tutorial and immediate utility.","A guide related to your main field that helps refine your current techniques.","An unfamiliar topic that piqued your curiosity, even without clear utility.","A wildly interdisciplinary topic blending logic, art, and abstract theory."]],
["Think about your ideal workflow environment and problem-solving space. Which describes you best?",
 ["High structure—consistent workspace, predictable rhythm, and clear steps.","Mostly structured, making small adjustments when things feel repetitive.","Dynamic—frequently changing spots, background audio, or task workflows.","Spontaneous—thriving on unexpected brainstorms and novel environments."]],
["You notice an established rule or process in a workflow that is inefficient and outdated. What do you do?",
 ["Follow the rule as written—maintaining system order and consistency comes first.","Submit a gentle suggestion to optimize the process slightly within bounds.","Draft a redesigned alternative workflow and present it to the team.","Bypass the outdated method entirely and prototype an alternative tool on the fly."]],

["You have 10 minutes before a submission deadline to choose one final strategy out of four paths. How do you pick?",
 ["Go with your immediate gut instinct on the spot without second-guessing.","Quickly eliminate the two worst choices and pick the better remaining one.","Spend 5 minutes listing top pros and cons of each path before locking in.","Quickly build a fast scoring grid on paper and pick the mathematical winner."]],
["Halfway through executing a plan, a sudden change invalidates your main assumption. What is your reaction?",
 ["Improvise completely on the fly without stopping to write a new plan.","Pause briefly to make a quick tactical adjustment, then keep moving.","Stop execution, regroup with notes, and outline a clear Plan B.","Halt everything, conduct a root-cause analysis, and map out a contingency matrix."]],
["You are deciding on a major equipment purchase or software tool for your setup. How do you evaluate?",
 ["Pick whatever looks coolest or feels right in the moment based on hype.","Watch a quick 5-minute video summary or ask one trusted friend.","Compare 3–4 top options by checking specs, reviews, and price-to-performance.","Build a detailed breakdown comparing technical specs, benchmarks, and warranty."]],
["Your team is locked in a 50/50 split over two completely different design directions. How do you resolve it?",
 ["Flip a coin or take a quick vote to move past the argument immediately.","Suggest blending key elements of both directions so everyone feels included.","Ask both sides to present top arguments and weigh alignment with the core goal.","Set up a small objective benchmark test to measure data before deciding."]],
["You just executed a major decision that turned out reasonably well, but not 100% perfect. How do you handle it?",
 ["Forget about it and move on to the next task—what's done is done.","Briefly note what worked and move forward without dwelling on minor gaps.","Take 10 minutes to review where gaps occurred to sharpen your choice next time.","Perform a full post-mortem review, documenting every variable and metric."]],

["A peer offers an unverified shortcut script that could finish your task instantly, but risks corrupting files. What do you do?",
 ["Stick strictly to the standard manual method—predictability comes first.","Duplicate your project folder first, then safely test the shortcut on the copy.","Take a quick backup snapshot and run the shortcut—time saved outweighs risk.","Run the shortcut immediately without overthinking—bold moves gain time."]],
["You can deliver a safe presentation topic that guarantees a solid passing mark, or a radical concept that could fail or win top honors. Which route do you take?",
 ["Deliver the safe, standard presentation—guaranteed results beat gambling.","Present the safe topic as main focus, but add a teaser of the bold idea at the end.","Pitch the radical concept, backed up with heavy structure and data to manage risk.","Go 100% all-in on the bold, radical concept—go big or go home!"]],
["You are offered a chance to lead a new initiative with no established playbook. High visibility if it wins, public flop if it fails. Your response?",
 ["Decline politely—you perform best when roles and structures are clearly defined.","Ask if you can co-lead with a partner so responsibility and risk are shared.","Accept the role, but immediately start building a risk-mitigation framework.","Jump at the opportunity instantly—unproven challenges excite you most."]],
["A major tech breakthrough drops overnight, rendering your current way of doing things outdated. How do you react?",
 ["Hesitant—stick to tested methods until the new tool is proven over time.","Cautious—wait for tutorials and peer reviews before slowly testing it.","Proactive—start learning the new system during free time to stay ahead.","Thrilled—immediately switch your workflow and dive headfirst into the new tool."]],
["You have a fixed budget or resource allowance for a team project. How do you split your resources?",
 ["Allocate 100% to basic, proven essentials—zero room for trial spending.","Put 80% into reliable essentials and reserve a small 20% buffer for trial items.","Split resources 50/50 between reliable core tools and bold experiments.","Put 80%+ into high-upside, cutting-edge tools to attempt a game-changing result."]],

["Two teammates get into a heated argument during a deadline crunch, stalling work completely. How do you intervene?",
 ["Tell them both to drop personal feelings immediately and focus strictly on work.","Suggest taking a quick 5-minute break so everyone can cool down separately.","Step in to address underlying frustrations on both sides and re-focus on points.","Speak to each privately to validate feelings before bringing them together calmly."]],
["You enter a meeting room and sense a heavy, awkward silence among teammates, though no one has spoken. Your move?",
 ["Ignore the mood completely—start reviewing the project agenda right away.","Notice the awkwardness, but stay quiet and wait for someone else to speak.","Ask an open question like \"Is everything alright?\" to give space to share.","Read subtle body language cues and offer supportive conversation tailored to the room."]],
["Someone delivers blunt, harsh criticism on a project you spent days building. How do you react under pressure?",
 ["Feel defensive immediately and reject their feedback as unfair or personal.","Keep a calm face and nod, but feel annoyed about it for the rest of the day.","Pause, separate self-worth from work, and ask questions to extract real points.","Thank them sincerely, reflect on your reaction, and use the advice for growth."]],
["A peer receives top praise for a submission where your entry wasn't selected. How do you respond?",
 ["Feel bitter or detached—avoid talking about it and focus strictly on your tasks.","Offer a quick, polite \"Congrats\" out of courtesy, but move on quickly.","Congratulate them warmly and feel happy for their success knowing their effort.","Celebrate enthusiastically with them and take inspiration to elevate your work."]],
["At the end of an intense day where plans went off course, how do you process your thoughts before sleeping?",
 ["Distract yourself with media until falling asleep—dwelling on stress is wasteful.","Briefly replay main events in your head before turning off the lights.","Think through what triggered stress, how you reacted, and how it affected others.","Write down thoughts, identify personal triggers, and set clear intentions for tomorrow."]]
].map(([t, o]) => ({ t, o: o.map((txt, i) => ({ txt, p: i + 1 })) }));

const DIM = {   // accent hex, particle rgb, icon, chapter line
  SE: ["#22d3ee", "34,211,238", "👥", "How you move through people"],
  CR: ["#f472b6", "244,114,182", "💡", "How you break the mold"],
  DM: ["#60a5fa", "96,165,250", "⚖️", "How you choose when it counts"],
  RT: ["#ff7a59", "255,122,89", "🎲", "How you handle the unknown"],
  EA: ["#34d399", "52,211,153", "💗", "How you read the room, and yourself"]
};
const FB = ["Locked in.", "Noted.", "Interesting choice.", "Got it.", "That says something.", "Logged."];
const FBL = ["Pressure logged.", "Instinct recorded.", "Noted under pressure.", "Saved."];

const MOODS = {
  Stressed:   { c: "255,93,122",  s: 1.9, j: .9, up: ["DM"],       down: ["EA", "CR"], note: "Stress usually narrows creativity and emotional awareness." },
  Motivated:  { c: "167,139,250", s: 1.5, j: 0,  up: ["RT", "SE"], down: ["DM"],       note: "Motivation tends to inflate risk-taking and social energy." },
  Calm:       { c: "45,212,191",  s: .6,  j: 0,  up: ["EA", "DM"], down: ["RT"],       note: "Calm tends to boost awareness and careful thinking, and to dampen risk-taking." },
  Reflective: { c: "96,165,250",  s: .8,  j: 0,  up: ["EA", "CR"], down: ["SE"],       note: "Reflection tends to deepen awareness and ideas, and to quiet social energy." }
};

const ARCH = {
  "Maverick":  { c: "#ff6b81", tag: "Rule-bender and risk-taker", d: "You treat the map as a suggestion. You thrive where others hesitate, and you invent the path while you walk it." },
  "Architect": { c: "#22d3ee", tag: "Builder of systems", d: "You turn imagination into structure. Original ideas meet disciplined execution, and things you design tend to last." },
  "Connector": { c: "#f472b6", tag: "Bridge between people", d: "You read rooms and build bridges. Energy and trust flow through you, and groups work better with you in them." },
  "Visionary": { c: "#a78bfa", tag: "Sketcher of futures", d: "You see what could exist before it does, and you have the presence to make other people see it too." },
  "Strategist":{ c: "#60a5fa", tag: "Calculated mover", d: "You pair ambition with analysis. Every bold move you make has a reason behind it." },
  "Empath":    { c: "#34d399", tag: "Heart-first creator", d: "You feel deeply and create from it. People open up around you, often without knowing why." },
  "Observer":  { c: "#94a3b8", tag: "Quiet analyst", d: "You notice what others miss, in data and in people. You speak less than you see." },
  "Lone Wolf": { c: "#e2e8f0", tag: "Independent force", d: "Self-driven and self-aware, you push forward on your own terms and your own timeline." }
};
// Top-two trait pair (alphabetical key) -> archetype
const PAIR = { "CR_RT":"Maverick","RT_SE":"Maverick","CR_DM":"Architect","EA_SE":"Connector","DM_SE":"Connector","CR_SE":"Visionary","DM_RT":"Strategist","CR_EA":"Empath","DM_EA":"Observer","EA_RT":"Lone Wolf" };

// Dual matrix: "High>Low" -> [name, warning]
const BS = {
  "CR>DM": ["The Unfinished Masterpiece", "You start brilliant things and stall before the finish line. Ideas multiply faster than decisions, so the world rarely sees the finished version."],
  "RT>DM": ["The Leap Without a Look", "Boldness keeps you moving fast, sometimes before you know where you'll land."],
  "SE>EA": ["The Loudest in the Room", "Your energy fills the space so fully that quieter feelings, including your own, go unheard."],
  "DM>CR": ["The Spreadsheet Cage", "Analysis keeps you safe, and it also keeps original ideas from getting a fair hearing."],
  "DM>RT": ["The Safe Bet Trap", "You research risk down to zero, and the best opportunities expire while you compare."],
  "EA>DM": ["The Heavy Heart", "You feel every side of a choice, so deciding hurts and gets postponed."],
  "RT>EA": ["The Bulldozer", "You move so fast that you can flatten feelings, yours and other people's, on the way through."],
  "CR>SE": ["The Solo Genius", "Your best ideas stay in your head because sharing them takes energy you'd rather spend elsewhere."],
  "SE>DM": ["The Social Sprinter", "Momentum from people fuels you, but crowds can end up deciding for you."],
  "EA>RT": ["The Gentle Guard", "You protect everyone's comfort, including your own, and growth waits just outside it."]
};
const HI = { SE: "constant connection", CR: "endless ideas", DM: "heavy analysis", RT: "bold moves", EA: "deep feeling" };
const LO = { SE: "your visible presence and outreach", CR: "fresh, unconventional options", DM: "clear, finished decisions", RT: "calculated leaps", EA: "reading how others feel" };
const CHAL = {
  SE: "Start one unplanned five-minute conversation with someone you don't know well. Then message two people you haven't spoken to in a while.",
  CR: "Set a 15-minute timer and sketch 10 wild solutions to a problem you're facing. No filtering until the timer ends.",
  DM: "Pick one pending choice. Give yourself 10 minutes to decide, commit, and spend the last 5 on the first action step.",
  RT: "Do one small thing that makes you slightly nervous: send the pitch, ask the question, try the unfamiliar tool. Finish within 15 minutes.",
  EA: "Spend 15 minutes naming three feelings you had today and what triggered each. Then check in with one person about theirs."
};

/* ---------- STATE & HELPERS ---------- */
let qi = 0, answers = [], mood = null, cur = [], locked = false, chart = null, formTimer;
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const wait = ms => new Promise(r => setTimeout(r, ms));

function show(id) {
  $$(".scr").forEach(s => s.classList.toggle("on", s.id === id));
  document.body.dataset.s = id;
  if (id !== "quiz") document.body.classList.remove("lab-on");
  scrollTo(0, 0);
}

/* ---------- SCORING ---------- */
function scoreAll(a) {
  const pts = { SE: 0, CR: 0, DM: 0, RT: 0, EA: 0 };
  a.forEach((p, i) => pts[TRAITS[Math.floor(i / 5)]] += p);
  const pct = {};
  TRAITS.forEach(t => pct[t] = Math.round(pts[t] / 20 * 100));   // (points / 20) x 100
  return pct;
}
const rankOf = pct => [...TRAITS].sort((a, b) => pct[b] - pct[a] || PRIORITY.indexOf(a) - PRIORITY.indexOf(b));

function analyse(pct) {
  const rank = rankOf(pct), [t1, t2] = rank;
  const archName = PAIR[[t1, t2].sort().join("_")];
  // Dual matrix: largest "high trait minus low trait" gap
  let best = null;
  rank.forEach(x => rank.forEach(y => {
    if (x === y) return;
    const gap = pct[x] - pct[y];
    if (!best || gap > best.gap) best = { x, y, gap };
  }));
  let bs;
  if (best.gap < 12) {
    best = { x: rank[0], y: rank[4], gap: best.gap };
    bs = ["The Comfort of Balance", "Your traits sit close together, so nothing dominates. The risk is staying in the middle and never testing your edges."];
  } else {
    bs = BS[best.x + ">" + best.y] || ["The Overdrive of " + TRAIT_NAME[best.x], `Leaning hard on ${HI[best.x]} can quietly starve ${LO[best.y]}.`];
  }
  return { rank, archName, arch: ARCH[archName], second: t2, bsName: bs[0], bsWarn: bs[1], bsHi: best.x, bsLo: best.y };
}

function compareMood(m, pct) {
  const M = MOODS[m], avg = k => k.reduce((s, t) => s + pct[t], 0) / k.length, all = avg(TRAITS);
  let verdict;
  if (avg(M.down) < all - 8) verdict = `Your ${M.down.map(t => TRAIT_NAME[t]).join(" and ")} scores look low, which may be your ${m.toLowerCase()} mood talking. Retake this when you're calmer for a cleaner baseline.`;
  else if (avg(M.up) > all + 8) verdict = `Your ${M.up.map(t => TRAIT_NAME[t]).join(" and ")} scores sit above your average, so your ${m.toLowerCase()} mood may be boosting them.`;
  else verdict = `Your baseline held steady against your ${m.toLowerCase()} mood. These results look like the real you.`;
  return { M, verdict, keys: [...M.up, ...M.down] };
}

/* ---------- HERO ---------- */
function scramble(el, text) {
  const chars = "█▓▒░<>/\\#@$%&01"; let f = 0;
  const id = setInterval(() => {
    el.textContent = text.split("").map((c, i) => i < f / 2 ? c : chars[Math.random() * chars.length | 0]).join("");
    if (++f > text.length * 2) { clearInterval(id); el.textContent = text; }
  }, 45);
}
const title = $("#title");
scramble(title, "BLINDSPOT");
setInterval(() => { if (document.body.dataset.s !== "hero") return; title.classList.add("g"); setTimeout(() => title.classList.remove("g"), 220); }, 3800);

const roles = Object.keys(ARCH); let ri = 0;
setInterval(() => {
  if (document.body.dataset.s !== "hero") return;
  const r = $("#role"); r.style.animation = "none"; void r.offsetWidth; r.style.animation = "";
  r.textContent = roles[++ri % roles.length]; r.style.color = ARCH[roles[ri % roles.length]].c;
}, 1700);

// Flashlight follows cursor; drifts by itself on touch devices / when idle
let mx = innerWidth / 2, my = innerHeight / 2, lastMove = 0;
addEventListener("pointermove", e => { mx = e.clientX; my = e.clientY; lastMove = performance.now(); mouse.x = mx; mouse.y = my; });
document.documentElement.addEventListener("mouseleave", () => { mouse.x = mouse.y = -999; });
(function light(t) {
  if (t - lastMove > 2500) { mx = innerWidth * (.5 + .35 * Math.sin(t / 1900)); my = innerHeight * (.5 + .3 * Math.cos(t / 1400)); }
  document.documentElement.style.setProperty("--mx", mx + "px");
  document.documentElement.style.setProperty("--my", my + "px");
  requestAnimationFrame(light);
})(0);

/* ---------- FLOW ---------- */
$("#go").onclick = () => show("mood");
$$(".mood").forEach(b => b.onclick = () => {
  mood = b.dataset.m; const M = MOODS[mood];
  particleMood.c = M.c; particleMood.s = M.s; particleMood.j = M.j;
  qi = 0; answers = []; show("quiz"); step();
});

let tw, chapT;
// Each dimension opens with a short chapter screen, then recolors the quiz (and the particles)
function step() {
  const t = TRAITS[Math.floor(qi / 5)], d = DIM[t], lab = qi >= 20;
  document.body.style.setProperty("--dim", lab ? "#ffb020" : d[0]);
  document.body.classList.toggle("lab-on", lab);
  particleMood.c = lab ? "255,176,32" : d[1];
  if (qi % 5 !== 0) return renderQ();
  locked = true;
  $(".qwrap").classList.add("hide");
  $("#chapIc").textContent = lab ? "🚨" : d[2];
  $("#chapPart").textContent = lab ? "Part 5 of 5, in the Decision Lab" : `Part ${qi / 5 + 1} of 5`;
  $("#chapName").textContent = lab ? "Decision Lab" : TRAIT_NAME[t];
  $("#chapLine").textContent = lab ? "Pressure scenarios. Go with your instinct." : d[3];
  const c = $("#chap");
  c.classList.remove("on"); void c.offsetWidth; c.classList.add("on");
  const go = () => { if (!c.classList.contains("on")) return; c.classList.remove("on"); $(".qwrap").classList.remove("hide"); renderQ(); };
  clearTimeout(chapT); chapT = setTimeout(go, 1700);
  c.onclick = () => { clearTimeout(chapT); go(); };
}

function renderQ() {
  const q = QS[qi], t = TRAITS[Math.floor(qi / 5)]; locked = false;
  $("#qcount").textContent = `Question ${qi + 1} of 25`;
  $("#qtrait").textContent = `${DIM[t][2]} ${TRAIT_NAME[t]}`;
  $("#fb").classList.remove("on");
  $("#prog").innerHTML = [0, 1, 2, 3, 4].map(k => `<div><i style="width:${Math.min(5, Math.max(0, qi - k * 5)) / 5 * 100}%"></i></div>`).join("");
  // typewriter question (the unseen part keeps the layout from jumping)
  clearInterval(tw);
  $("#qtext").innerHTML = "<span></span><span style='opacity:0'></span>";
  const [vis, rest] = $("#qtext").children; let n = 0;
  rest.textContent = q.t;
  tw = setInterval(() => { n += 3; vis.textContent = q.t.slice(0, n); rest.textContent = q.t.slice(n); if (n >= q.t.length) clearInterval(tw); }, 18);
  cur = shuffle(q.o);                                      // shuffled so order never hints at scoring
  $("#opts").innerHTML = "";
  cur.forEach((o, i) => {
    const b = document.createElement("button");
    b.className = "opt"; b.style.animationDelay = 250 + i * 110 + "ms";
    b.innerHTML = `<kbd>${i + 1}</kbd><span></span>`;
    b.lastChild.textContent = o.txt;                       // no points are ever rendered
    b.onclick = ev => pick(i, b, ev);
    $("#opts").appendChild(b);
  });
  const card = $("#qcard");
  card.classList.remove("out"); card.style.animation = "none"; void card.offsetWidth; card.style.animation = "scrIn .5s ease both";
  card.onanimationend = ev => { if (ev.target === card) card.style.animation = ""; };
}
function pick(i, btn, ev) {
  if (locked) return; locked = true;
  btn.style.setProperty("--bx", (ev && ev.offsetX || 60) + "px");
  btn.classList.add("sel"); answers[qi] = cur[i].p;
  const f = qi >= 20 ? FBL : FB;
  $("#fb").textContent = f[Math.random() * f.length | 0]; $("#fb").classList.add("on");
  setTimeout(() => $("#qcard").classList.add("out"), 330);
  setTimeout(() => { if (++qi < 25) step(); else finish(); }, 640);
}
$("#qcard").addEventListener("pointermove", e => {
  const b = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--cx", e.clientX - b.left + "px"); e.currentTarget.style.setProperty("--cy", e.clientY - b.top + "px");
});
addEventListener("keydown", e => {
  if (document.body.dataset.s !== "quiz") return;
  const ok = e.key === "Enter" || e.key === " " || (e.key >= "1" && e.key <= "4");
  if ($("#chap").classList.contains("on")) { if (ok) { e.preventDefault(); $("#chap").click(); } return; }
  if (e.key >= "1" && e.key <= "4") { const b = $$(".opt")[+e.key - 1]; if (b) b.click(); }
});

async function finish() {
  document.body.classList.remove("lab-on");
  show("scan");
  const lines = ["Reading your answers...", "Cross-referencing five traits...", "Detecting overused strengths...", "Locating your blindspot..."];
  for (const l of lines) { $("#scanLine").textContent = l; await wait(950); }
  const res = { mood, pct: scoreAll(answers), date: new Date().toISOString() };
  try { localStorage.setItem("blindspot_last", JSON.stringify(res)); } catch (e) {}
  renderResults(res);
}

/* ---------- RESULTS ---------- */
async function renderResults(r) {
  const pct = r.pct, A = analyse(pct), cmp = compareMood(r.mood, pct);
  const date = new Date(r.date).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
  document.documentElement.style.setProperty("--ac", A.arch.c);
  particleMood.c = hexToRgb(A.arch.c);
  Object.assign(particleMood, { s: 1, j: 0 });

  $("#rName").textContent = "The " + A.archName;
  $("#rTag").textContent = A.arch.tag;
  $("#rDesc").textContent = A.arch.d;
  $("#rSecond").textContent = `Dominant trait: ${TRAIT_NAME[A.rank[0]]}. Secondary trait: ${TRAIT_NAME[A.second]}.`;
  $("#pills").innerHTML = TRAITS.map(t => `<span class="pill">${TRAIT_NAME[t]}<b>${pct[t]}%</b></span>`).join("");

  $("#cmpHead").textContent = `You started feeling ${r.mood.toLowerCase()}. ${cmp.M.note}`;
  $("#cmpBars").innerHTML = cmp.keys.map(t => `<div class="bar"><label><span>${TRAIT_NAME[t]}</span><span>${pct[t]}%</span></label><div><i data-w="${pct[t]}"></i></div></div>`).join("");
  $("#cmpVerdict").textContent = cmp.verdict;

  $("#bsName").textContent = A.bsName;
  $("#bsWarn").textContent = A.bsWarn;
  $("#bsChal").textContent = CHAL[A.bsLo];
  $("#flip").classList.remove("on"); $("#flip").dataset.auto = "";

  $("#pDate").textContent = date;
  $("#pMood").textContent = r.mood;
  $("#pArch").textContent = "The " + A.archName;
  $("#pStr").textContent = `${TRAIT_NAME[A.rank[0]]} (${pct[A.rank[0]]}%)`;
  $("#pBs").textContent = A.bsName;
  $("#pId").textContent = "ID BSP-" + (Math.abs(hash(r.date)) % 9000 + 1000);
  $("#pMini").innerHTML = TRAITS.map(t => `<span>${t}<b>${pct[t]}%</b></span>`).join("");
  renderCareerUI(pct);
  window.__summary = `BLINDSPOT Digital Passport\nIssued: ${date}\nStarting mood: ${r.mood}\nArchetype: The ${A.archName}\nDominant strength: ${TRAIT_NAME[A.rank[0]]} (${pct[A.rank[0]]}%)\nKey blindspot: ${A.bsName}\nScores: ${TRAITS.map(t => t + " " + pct[t] + "%").join(", ")}`;

  $$(".rv").forEach(e => e.classList.remove("show"));
  show("results");
  formShape(pct);
  const rvs = $$(".rv");
  for (let i = 0; i < rvs.length; i++) {
    await wait(i === 0 ? 150 : 650);
    rvs[i].classList.add("show");
    if (i === 1) drawChart(pct, A.arch.c);
    if (rvs[i].id === "careerCard") playCareerAnim();
    if (i === 2) $$("#cmpBars i").forEach(b => b.style.width = b.dataset.w + "%");
  }
}
/* ---------- OCCUPATIONAL ALIGNMENT ENGINE ---------- */
let careerData = null;

function calculateCareerAlignment(pct) {
  // Mean Absolute Trait Distance against every benchmark; the smallest wins
  let best = null;
  CAREERS.forEach(c => {
    const diff = TRAITS.reduce((s, t) => s + Math.abs(pct[t] - c.target[t]), 0) / TRAITS.length;
    if (!best || diff < best.diff) best = { career: c, diff };
  });
  const c = best.career, match = Math.max(0, Math.round(100 - best.diff));
  // Primary deficit = largest positive (target - user) gap
  let dt = TRAITS[0], gap = -Infinity;
  TRAITS.forEach(t => { const g = c.target[t] - pct[t]; if (g > gap) { gap = g; dt = t; } });
  const text = gap > 0
    ? `Your ${TRAIT_NAME[dt]} is ${gap} points below the ${c.title} benchmark (you: ${pct[dt]}%, target: ${c.target[dt]}%). Closing this gap is the fastest way to raise your match.`
    : `You already meet or beat every ${c.title} benchmark. Your thinnest margin is ${TRAIT_NAME[dt]} (you: ${pct[dt]}%, target: ${c.target[dt]}%), so these habits keep it sharp.`;
  return { career: c, match, diff: best.diff, deficit: dt, gap, text, tips: c.tips[dt] };
}

function renderCareerUI(pct) {
  const d = careerData = calculateCareerAlignment(pct), card = $("#careerCard");
  card.classList.remove("go", "done");
  $("#career-headline").textContent = d.career.headline.replace("{title}", d.career.title);
  $("#career-match-pct").textContent = "0%";
  $("#career-progress-fill").style.width = "0%";
  $("#career-deficit-text").textContent = d.text;
  $("#career-vs").innerHTML = TRAITS.map(t => {
    const tg = d.career.target[t], hot = t === d.deficit && d.gap > 0;
    return `<div class="vs-row${hot ? " gap" : ""}"><label><span>${TRAIT_NAME[t]}</span><span>You ${pct[t]}% · Target ${tg}%</span></label>` +
      `<div class="vs-track"><i data-w="${pct[t]}"></i><u style="left:${tg}%"></u></div></div>`;
  }).join("");
  const ul = $("#career-tips-list"); ul.innerHTML = "";
  d.tips.forEach((tip, i) => { const li = document.createElement("li"); li.textContent = tip; li.style.setProperty("--i", i); ul.appendChild(li); });
}

// Runs when the card scrolls into the reveal sequence, so the bar glides up at the right moment
function playCareerAnim() {
  const d = careerData; if (!d) return;
  const card = $("#careerCard"), badge = $("#career-match-pct");
  setTimeout(() => {
    $("#career-progress-fill").style.width = d.match + "%";
    $$("#career-vs .vs-track i").forEach(b => b.style.width = b.dataset.w + "%");
    card.classList.add("go");
    const t0 = performance.now(), dur = 1500;
    (function tick(now) {
      const p = Math.min(1, (now - t0) / dur);
      badge.textContent = Math.round(d.match * (1 - Math.pow(1 - p, 3))) + "%";
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  }, 250);
  setTimeout(() => card.classList.add("done"), 1900);
}

function hash(s) { let h = 0; for (const c of s) h = (h << 5) - h + c.charCodeAt(0) | 0; return h; }
function hexToRgb(h) { return [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)).join(","); }

function drawChart(pct, color) {
  if (typeof Chart === "undefined") return;
  if (chart) chart.destroy();
  chart = new Chart($("#radarChart"), {
    type: "radar",
    data: { labels: TRAITS.map(t => TRAIT_NAME[t]), datasets: [{ data: TRAITS.map(t => pct[t]), backgroundColor: color + "55", borderColor: color, borderWidth: 2.5, pointBackgroundColor: "#fff", pointBorderColor: color, pointRadius: 4 }] },
    options: {
      maintainAspectRatio: false, animation: { duration: 1700, easing: "easeOutQuart" },
      plugins: { legend: { display: false } },
      scales: { r: { min: 0, max: 100, ticks: { stepSize: 25, display: false, backdropColor: "transparent" }, grid: { color: "rgba(255,255,255,.14)" }, angleLines: { color: "rgba(255,255,255,.14)" }, pointLabels: { color: "#dfe3ff", font: { size: 12, family: "Sora" } } } }
    }
  });
}

// Blindspot card: flips on click, or by itself when scrolled into view
const flip = $("#flip");
flip.onclick = () => { flip.dataset.auto = "1"; flip.classList.toggle("on"); };
flip.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip.click(); } };
new IntersectionObserver(en => en.forEach(e => {
  if (!e.isIntersecting || flip.dataset.auto) return;
  const go = () => {
    if (document.body.dataset.s !== "results" || flip.dataset.auto) return;
    if (e.target.closest(".rv.show")) { flip.dataset.auto = "1"; setTimeout(() => flip.classList.add("on"), 1400); }
    else setTimeout(go, 400);
  };
  go();
}), { threshold: .7 }).observe(flip);

// Passport: 3D tilt + shine
const pass = $("#pass");
pass.addEventListener("pointermove", e => {
  const b = pass.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5;
  pass.style.transform = `rotateY(${x * 18}deg) rotateX(${-y * 18}deg)`; pass.style.setProperty("--sx", (100 - (x + .5) * 100) + "%");
});
pass.addEventListener("pointerleave", () => { pass.style.transform = ""; });

$("#copy").onclick = async () => {
  const t = window.__summary || "";
  try { await navigator.clipboard.writeText(t); }
  catch (e) { const ta = document.createElement("textarea"); ta.value = t; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); }
  $("#toast").textContent = "Summary copied to your clipboard.";
  setTimeout(() => $("#toast").textContent = "", 2500);
};
$("#retake").onclick = () => { form = false; particleMood.c = "139,92,246"; particleMood.s = 1; particleMood.j = 0; document.documentElement.style.setProperty("--ac", "#8b5cf6"); show("mood"); };

// Saved result
try {
  const saved = JSON.parse(localStorage.getItem("blindspot_last") || "null");
  if (saved && saved.pct && saved.mood && MOODS[saved.mood]) { $("#last").hidden = false; $("#last").onclick = () => renderResults(saved); }
} catch (e) {}

/* ---------- PARTICLE BACKGROUND ---------- */
const cv = $("#bg"), cx = cv.getContext("2d");
const particleMood = { c: "139,92,246", s: 1, j: 0 };
const mouse = { x: -999, y: -999 };
let W, H, P = [], form = false, targets = [];
function resize() {
  W = cv.width = innerWidth; H = cv.height = innerHeight;
  P = Array.from({ length: Math.min(120, Math.floor(W * H / 13000)) }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .5, vy: (Math.random() - .5) * .5, r: Math.random() * 1.6 + .6 }));
}
addEventListener("resize", resize); resize();

// On results, particles gather into the user's own radar polygon, then release
function formShape(pct) {
  const R = Math.min(W, H) * .36, cx0 = W / 2, cy0 = H / 2;
  const v = TRAITS.map((t, k) => { const a = -Math.PI / 2 + k * 2 * Math.PI / 5, r = R * (pct[t] / 100); return [cx0 + Math.cos(a) * r, cy0 + Math.sin(a) * r]; });
  targets = P.map((_, i) => { const t = i / P.length * 5, k = Math.floor(t), f = t - k, a = v[k % 5], b = v[(k + 1) % 5]; return { x: a[0] + (b[0] - a[0]) * f, y: a[1] + (b[1] - a[1]) * f }; });
  form = true; clearTimeout(formTimer); formTimer = setTimeout(() => form = false, 5500);
}
(function loop() {
  cx.clearRect(0, 0, W, H);
  const m = particleMood;
  P.forEach((p, i) => {
    if (form && targets[i]) { p.x += (targets[i].x - p.x) * .05; p.y += (targets[i].y - p.y) * .05; }
    else {
      p.x += p.vx * m.s + (Math.random() - .5) * m.j; p.y += p.vy * m.s + (Math.random() - .5) * m.j;
      const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
      if (d < 130 && d > 0) { p.x += dx / d * (130 - d) * .04; p.y += dy / d * (130 - d) * .04; }   // cursor repels
      if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
    }
    cx.fillStyle = `rgba(${m.c},.85)`; cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 7); cx.fill();
    for (let j = i + 1; j < P.length; j++) {
      const q = P[j], d = Math.hypot(p.x - q.x, p.y - q.y);
      if (d < 120) { cx.strokeStyle = `rgba(${m.c},${.2 * (1 - d / 120)})`; cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(q.x, q.y); cx.stroke(); }
    }
  });
  requestAnimationFrame(loop);
})();
})();
