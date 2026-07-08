/* ============================================================
   Liv 1 Healthcare — shared content & site config
   ============================================================ */

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://liv1healthcare.com";
export const SITE_NAME = "Liv 1 Healthcare";

/* Design tokens (identical to prototype) */
export const T = {
  paper: "#F7F9FA",
  surface: "#FFFFFF",
  navy: "#0F2E4C",
  ink: "#12233A",
  slate: "#55677A",
  border: "#E3EAF0",
  teal: "#147D6F",
  tealTint: "#E7F3F0",
  amber: "#B45309",
  amberTint: "#FBF1E1",
  red: "#B3261E",
  redTint: "#FBEAE8",
};

/* Internal id → real route mapping (legacy prototype ids kept in data) */
export const ROUTES = {
  home: "/",
  how: "/how-it-works",
  categories: "/care-categories",
  quiz: "/eligibility",
  intake: "/intake",
  schedule: "/schedule",
  pricing: "/pricing",
  safety: "/safety",
  pharmacy: "/pharmacy-process",
  faq: "/faq",
  contact: "/contact",
  privacy: "/privacy",
  terms: "/terms",
  editorial: "/editorial-standards",
  education: "/education",
  texas: "/texas",
  "tx-weight": "/texas/weight-management",
  "tx-metabolic": "/texas/metabolic-health",
  "tx-longevity": "/texas/longevity",
  "tx-peptide": "/texas/peptide-therapy-evaluation",
  patient: "/app/patient",
  provider: "/app/provider",
  admin: "/app/admin",
};
export const href = (id) => id.startsWith("a:") ? `/education/${id.slice(2)}` : (ROUTES[id] || "/");

/* Texas service slug ↔ data key */
export const SERVICE_SLUGS = {
  "weight-management": "tx-weight",
  "metabolic-health": "tx-metabolic",
  "longevity": "tx-longevity",
  "peptide-therapy-evaluation": "tx-peptide",
};



export const CATEGORIES = [
  { id: "weight", name: "Weight management", desc: "Provider-guided evaluation of metabolic weight-management options, including lifestyle planning and — only when medically appropriate — prescription therapy.", tag: "Most requested" },
  { id: "metabolic", name: "Metabolic health", desc: "Support for insulin sensitivity, energy, and cardiometabolic risk factors, grounded in labs and clinical review.", tag: "Lab-informed" },
  { id: "recovery", name: "Recovery support", desc: "Clinician-evaluated approaches to tissue recovery and training load, with realistic expectations and clear safety screening.", tag: "Screening required" },
  { id: "aging", name: "Healthy aging", desc: "Evidence-aware longevity and vitality care focused on sleep, body composition, and metabolic markers over time.", tag: "Long-term focus" },
  { id: "performance", name: "Performance optimization", desc: "Structured evaluation for adults seeking performance support — never automatic protocols, always individualized review.", tag: "Individualized" },
];

export const FAQ_ITEMS = [
  { q: "Will I definitely receive a prescription?", a: "No. Prescription treatments are available only if a licensed provider determines they are medically appropriate for you after reviewing your intake and completing a telehealth visit. Some patients receive a lifestyle-only plan, a request for labs, or a recommendation to see their primary care provider instead." },
  { q: "Are compounded medications FDA-approved?", a: "No. Compounded medications are prepared by licensed pharmacies for individual patients under a valid prescription, but they are not FDA-approved and may not be appropriate for every patient. Your provider will discuss risks, benefits, and alternatives before any decision." },
  { q: "Do you take insurance?", a: "No. Liv 1 Healthcare is a cash-pay platform. Visit fees and any pharmacy charges are paid directly, with transparent pricing shown before you commit to anything." },
  { q: "Who decides my treatment plan?", a: "An independent, state-licensed clinician. Liv 1 Healthcare coordinates education, scheduling, intake, and follow-up — it does not make medical decisions and never guarantees any outcome." },
  { q: "What happens if a treatment isn't right for me?", a: "Your provider will explain why, document it in your plan, and may suggest alternatives such as lifestyle changes, additional labs, or care from another specialist. You are never charged for medication that was not prescribed." },
  { q: "Can I stop treatment once it starts?", a: "Yes. You may choose whether to proceed with any prescribed therapy, and you can pause or stop at any time. We encourage you to discuss changes with your provider first." },
  { q: "Is this a replacement for my primary care doctor?", a: "No. This platform does not replace emergency care or primary care. If you are experiencing a medical emergency, call 911." },
  { q: "Which states do you serve?", a: "Availability depends on state law and provider licensure. The eligibility check confirms whether visits are currently offered in your state before you pay anything." },
];

export const PATH_STEPS = ["Intake", "Televisit", "Provider decision", "Pharmacy fulfillment", "Follow-up"];

export const COMPLIANCE_LINES = [
  "Prescription treatments are available only if a licensed provider determines they are medically appropriate.",
  "Compounded medications are not FDA-approved and may not be appropriate for every patient.",
  "This platform does not replace emergency care or primary care.",
  "Patients must complete a medical intake and provider consultation before any prescription decision.",
  "Medication availability depends on federal law, state law, provider judgment, and pharmacy requirements.",
  "The patient may choose whether to proceed with any prescribed therapy.",
];

export const QUIZ_STEPS = [
  { key: "state", label: "State of residence", type: "select", options: ["Select your state", "Alabama", "Arizona", "California", "Colorado", "Florida", "Georgia", "Illinois", "Michigan", "New York", "North Carolina", "Ohio", "Pennsylvania", "Tennessee", "Texas", "Virginia", "Other"] , help: "Visit availability depends on state law and provider licensure." },
  { key: "age", label: "Are you 18 years of age or older?", type: "radio", options: ["Yes", "No"], help: "Care is available to adults only." },
  { key: "goal", label: "What is your primary goal?", type: "radio", options: ["Weight management", "Metabolic health", "Recovery support", "Healthy aging", "Performance optimization", "General wellness / not sure"] },
  { key: "meds", label: "Current medications", type: "text", placeholder: "e.g., lisinopril 10 mg daily — or 'none'", help: "List everything, including supplements. (Prototype: placeholder text only.)" },
  { key: "allergies", label: "Allergies", type: "text", placeholder: "e.g., penicillin — or 'no known allergies'" },
  { key: "pregnancy", label: "Are you currently pregnant, breastfeeding, or planning pregnancy?", type: "radio", options: ["Yes", "No", "Not applicable"] },
  { key: "history", label: "Have you ever been diagnosed with any of the following?", type: "multi", options: ["Cancer (any type)", "Thyroid or other endocrine disorder", "Pancreatitis", "Gallbladder disease", "Severe GI disease", "Kidney disease", "Liver disease", "Psychiatric condition", "Eating disorder", "None of the above"], help: "A 'yes' does not automatically disqualify you — it tells your provider what to review carefully." },
  { key: "hw", label: "Height and weight (weight-management category)", type: "hw", help: "Only required if weight management is your goal." },
  { key: "labs", label: "Do you have recent labs available (within 12 months)?", type: "radio", options: ["Yes, I can upload them", "No", "Not sure"] },
  { key: "time", label: "Preferred appointment time", type: "radio", options: ["Weekday mornings", "Weekday afternoons", "Weekday evenings", "Weekends"] },
  { key: "consent", label: "Consent to telehealth evaluation", type: "consent" },
];

export const SERVICE_PAGES = {
  texas: {
    route: "/texas",
    seoTitle: "Texas Telehealth Metabolic Wellness Evaluation",
    meta: "Provider-guided telehealth evaluations for Texas adults: metabolic health, weight management, longevity, and peptide therapy review. Cash-pay, no guarantees.",
    keyword: "Texas metabolic health telehealth",
    h1: "Texas telehealth metabolic wellness evaluation",
    intro: "Liv 1 Healthcare connects Texas adults with independent, Texas-licensed clinicians for metabolic wellness evaluations — covering weight management, metabolic health, healthy aging, and provider-guided peptide therapy review. Every plan begins with a medical intake and a real consultation, and treatment is considered only if a licensed provider determines it is medically appropriate.",
    covers: ["Full medical intake: history, medications, allergies, goals", "Review of existing labs, or new lab orders when needed", "A 20–30 minute secure video visit with a Texas-licensed clinician", "An individualized plan — lifestyle-only, labs-first, or, if appropriate, prescription therapy", "Follow-up visits, secure messaging, and plan adjustments"],
    faqs: [
      { q: "Is this available everywhere in Texas?", a: "Yes — telehealth visits are available to adults physically located in Texas at the time of the visit, subject to provider availability and clinical appropriateness." },
      { q: "Will I be guaranteed a prescription?", a: "No. Prescription treatments are available only if a licensed provider determines they are medically appropriate. Some evaluations result in lifestyle-only plans or referrals." },
      { q: "Do you take Texas insurance plans?", a: "No — Liv 1 Healthcare is cash-pay. Visit fees are shown up front, and any pharmacy charges are priced separately and disclosed before you decide to proceed." },
      { q: "Do I need labs before my visit?", a: "Not always. If you have labs from the past 12 months you can upload them; otherwise your clinician will tell you whether baseline labs are needed." },
    ],
    related: [["tx-weight", "Weight management in Texas"], ["tx-metabolic", "Metabolic health in Texas"], ["tx-longevity", "Longevity care in Texas"], ["tx-peptide", "Peptide therapy evaluation"], ["education", "Education hub"], ["how", "How it works"], ["pricing", "Pricing"]],
  },
  "tx-weight": {
    route: "/texas/weight-management",
    seoTitle: "Texas Medical Weight Management Telehealth Evaluation",
    meta: "Medical weight management evaluations for Texas adults by licensed clinicians. Intake, televisit, and an individualized plan — medication only if appropriate.",
    keyword: "Texas medical weight loss telehealth",
    h1: "Medical weight management evaluation for Texas adults",
    intro: "Weight is medical, not moral — and effective care starts with understanding your history, metabolism, medications, and goals. Texas-licensed clinicians review your full intake, discuss all options including lifestyle foundations, and consider prescription therapy only when it is medically appropriate for you.",
    covers: ["Weight and health history, including prior attempts and regain patterns", "Screening for contraindications, including eating-disorder history and pregnancy status", "Height, weight, and body-composition context", "Lab review: glucose, A1c, lipids, liver and kidney function as indicated", "Realistic discussion of lifestyle foundations, monitoring, and — if appropriate — medication options"],
    faqs: [
      { q: "Can I choose a specific weight-loss medication?", a: "You can share preferences and questions, but medication selection — including whether medication is appropriate at all — is your clinician's independent decision." },
      { q: "What if medication isn't right for me?", a: "Your clinician will explain why and build a lifestyle-first plan, order labs, or refer you to more appropriate care. You keep the plan either way." },
      { q: "Is the visit fee refunded if I'm not prescribed anything?", a: "No — the fee covers the medical evaluation itself. This keeps clinical judgment independent from medication sales." },
      { q: "How is progress followed?", a: "Through follow-up visits, check-in surveys, and secure messaging, with lab rechecks when your clinician recommends them." },
    ],
    related: [["texas", "Texas care overview"], ["a:why-weight-regain-happens", "Why weight regain happens"], ["a:glp-1-questions-to-ask-provider", "GLP-1 questions to ask"], ["a:medical-weight-loss-telehealth-texas", "How Texas telehealth weight care works"], ["how", "How it works"], ["pricing", "Pricing"], ["safety", "Safety & review"]],
  },
  "tx-metabolic": {
    route: "/texas/metabolic-health",
    seoTitle: "Texas Metabolic Health Telehealth Evaluation",
    meta: "Lab-informed metabolic health evaluations for Texas adults. Licensed clinicians review glucose, lipids, and metabolic risk — treatment only if appropriate.",
    keyword: "metabolic health clinic Texas",
    h1: "Metabolic health evaluation for Texas adults",
    intro: "Blood sugar, blood pressure, lipids, waist circumference, and insulin resistance tell a story long before a diagnosis appears. A Texas-licensed clinician reviews your labs and history, explains where you stand, and builds a plan focused on the fundamentals — with prescription options considered only when medically appropriate.",
    covers: ["Review of metabolic labs: fasting glucose, A1c, lipid panel, liver enzymes", "Discussion of insulin resistance and cardiometabolic risk in plain language", "Sleep, activity, nutrition, and stress as clinical inputs — not afterthoughts", "New lab orders when your history warrants them", "A follow-up cadence for tracking markers over time"],
    faqs: [
      { q: "Do I need existing labs to book?", a: "No. Bring what you have; your clinician will order what's missing if a workup is appropriate." },
      { q: "Is this a replacement for my primary care doctor?", a: "No. This platform does not replace emergency care or primary care — it complements it, and your clinician may recommend you loop in your PCP." },
      { q: "What conditions can be evaluated?", a: "Clinicians evaluate metabolic risk factors and wellness goals. Complex or acute conditions are referred to appropriate in-person care." },
      { q: "How often are labs rechecked?", a: "That's individualized — your clinician sets a recheck schedule based on your baseline results and plan." },
    ],
    related: [["texas", "Texas care overview"], ["a:what-is-metabolic-health", "What is metabolic health?"], ["a:labs-for-metabolic-health", "Labs that matter"], ["a:insulin-resistance-explained", "Insulin resistance explained"], ["how", "How it works"], ["pricing", "Pricing"]],
  },
  "tx-longevity": {
    route: "/texas/longevity",
    seoTitle: "Texas Longevity & Healthy Aging Telehealth Evaluation",
    meta: "Evidence-aware longevity and healthy aging evaluations for Texas adults. Strength, sleep, metabolic markers, and honest medicine — no anti-aging promises.",
    keyword: "longevity clinic Texas",
    h1: "Longevity and healthy aging evaluation for Texas adults",
    intro: "Real longevity medicine is unglamorous: cardiovascular risk, muscle mass, sleep, metabolic markers, and habits sustained over decades. Texas-licensed clinicians help you understand your risks and build a durable plan — without anti-aging hype, miracle claims, or protocols sold to everyone.",
    covers: ["Cardiometabolic risk review grounded in your labs and history", "Muscle, strength, and body-composition context for healthy aging", "Sleep and stress as measurable inputs to metabolic health", "Honest discussion of what longevity care can and cannot promise", "Long-horizon follow-up: markers tracked over years, not weeks"],
    faqs: [
      { q: "Do you offer anti-aging treatments?", a: "We offer medical evaluations. If any therapy is discussed, it's because your clinician judged it potentially appropriate for you — never as a standard 'longevity protocol.'" },
      { q: "What results can I expect?", a: "No outcomes are guaranteed. The goal is understanding and reducing your individual risks with your clinician over time." },
      { q: "Is hormone or peptide therapy part of this?", a: "Only if a licensed provider determines a specific therapy is medically appropriate after full intake, consultation, and any needed labs." },
      { q: "How is this different from an executive physical?", a: "It's telehealth-first, cash-pay, longitudinal, and focused on metabolic and functional health rather than one-time imaging batteries." },
    ],
    related: [["texas", "Texas care overview"], ["a:what-is-longevity-medicine", "What is longevity medicine?"], ["a:muscle-metabolism-aging", "Muscle, metabolism & aging"], ["how", "How it works"], ["pricing", "Pricing"], ["safety", "Safety & review"]],
  },
  "tx-peptide": {
    route: "/texas/peptide-therapy-evaluation",
    seoTitle: "Texas Peptide Therapy Evaluation | Provider-Guided",
    meta: "Provider-guided peptide therapy evaluations for Texas adults. Medical intake, licensed clinician review, licensed pharmacy fulfillment — never guaranteed.",
    keyword: "peptide therapy evaluation Texas",
    h1: "Peptide therapy evaluation for Texas adults",
    intro: "Interest in peptide therapy has outpaced good information about it. This is an evaluation, not a storefront: a Texas-licensed clinician reviews your history, goals, and labs, explains what the evidence does and does not support, and decides whether any prescription therapy is medically appropriate — including deciding that it is not.",
    covers: ["Education on what peptides are and where evidence is limited", "Screening for contraindications and relevant medical history", "Honest review of compounded-medication limitations", "A provider decision: lifestyle plan, labs first, therapy considered, or not eligible", "If prescribed, fulfillment only through a licensed compounding pharmacy"],
    faqs: [
      { q: "Can I pick which peptide I want?", a: "No. You choose an area of care to discuss; your clinician independently decides whether any specific therapy is appropriate. This is not a product catalog." },
      { q: "Are these medications FDA-approved?", a: "Compounded medications are not FDA-approved and may not be appropriate for every patient. Your clinician will explain risks, benefits, and alternatives." },
      { q: "What about 'research peptides' I see online?", a: "Research-use-only products are not intended for human use and carry quality, sterility, and dosing risks. See our education article on the differences." },
      { q: "What if the provider says no?", a: "That's a legitimate and common outcome. You'll get a clear explanation and alternatives — declining care when it isn't appropriate is the system working." },
    ],
    related: [["texas", "Texas care overview"], ["a:what-are-peptides", "What are peptides?"], ["a:what-to-know-before-peptide-therapy", "Before considering peptide therapy"], ["a:research-peptides-risks", "Research peptides vs provider-guided care"], ["a:compounded-medications-safety", "Compounded medication safety"], ["pharmacy", "Pharmacy process"], ["safety", "Safety & review"]],
  },
};

/* Each article may optionally define:
     sources: [ { label: "Source name", url: "https://..." } ]
   When present, a Sources card renders on the article; when absent, the
   section is hidden entirely (no placeholder text). */
export const ARTICLES = [
  {
    slug: "what-is-metabolic-health", cluster: "Metabolic Health",
    h1: "What is metabolic health?",
    seoTitle: "What Is Metabolic Health? A Plain-Language Guide",
    meta: "Metabolic health explained in plain language: blood sugar, blood pressure, body composition, lipids, insulin resistance, sleep, and what clinicians look at.",
    keyword: "what is metabolic health", texas: false,
    intro: "Metabolic health describes how well your body produces, stores, and uses energy. It shows up in a handful of measurable markers — and in daily life as energy, appetite, sleep quality, and how your body responds to food and activity.",
    sections: [
      { h: "A working definition", p: ["A common clinical shorthand: you are metabolically healthy when your blood sugar, blood pressure, waist circumference, triglycerides, and HDL cholesterol are all in healthy ranges without medication. By that measure, a large share of U.S. adults fall short on at least one marker — often without symptoms."] },
      { h: "The five markers clinicians watch", p: ["Each marker reflects a different part of the energy system:"], list: ["Fasting blood sugar — how well insulin is managing glucose", "Blood pressure — vascular load and cardiovascular strain", "Waist circumference and body composition — where energy is being stored", "Triglycerides — circulating fat, often elevated with insulin resistance", "HDL cholesterol — one piece of lipid transport and cardiovascular risk"] },
      { h: "Beyond the numbers", p: ["Markers are outputs. The inputs are insulin sensitivity, liver fat, muscle mass, sleep, stress, activity, and nutrition. Two people with the same weight can have very different metabolic health depending on these inputs — which is why body composition and habits matter as much as the scale."] },
      { h: "How metabolic health is assessed", p: ["A clinician combines your history, medications, family history, and labs with the basics above. No single number defines you; the pattern and the trend over time matter more than any one result."] },
    ],
    faqs: [
      { q: "Can I be a normal weight and still have poor metabolic health?", a: "Yes. Insulin resistance, elevated triglycerides, or fatty liver can occur at normal body weight, which is why labs and waist circumference matter alongside the scale." },
      { q: "Is metabolic health the same as metabolism speed?", a: "No. It refers to how well your body regulates energy — blood sugar, lipids, blood pressure — not how many calories you burn at rest." },
      { q: "How often should markers be checked?", a: "That depends on your baseline and risk factors; your clinician sets an individualized recheck schedule." },
      { q: "Can metabolic health improve?", a: "Markers often respond to changes in activity, nutrition, sleep, and, when appropriate, medical treatment — but responses vary by person and nothing is guaranteed." },
    ],
    related: [["a:labs-for-metabolic-health", "Labs that matter"], ["a:insulin-resistance-explained", "Insulin resistance explained"], ["tx-metabolic", "Texas metabolic health evaluation"]],
  },
  {
    slug: "labs-for-metabolic-health", cluster: "Metabolic Health",
    h1: "What labs matter for metabolic health?",
    seoTitle: "Metabolic Health Labs: What Clinicians Actually Review",
    meta: "A cautious guide to metabolic health labs — fasting glucose, A1c, lipids, liver enzymes, and when insulin, thyroid, or inflammatory markers are appropriate.",
    keyword: "metabolic health labs", texas: false,
    intro: "Labs are context, not verdicts. A single result rarely tells the story; the pattern across several markers — interpreted against your history — is what a clinician actually uses.",
    sections: [
      { h: "Commonly reviewed labs", p: ["Depending on your history and goals, a clinician may review:"], list: ["Fasting glucose and hemoglobin A1c — short- and long-term glucose control", "Fasting insulin — sometimes used as an early insulin-resistance signal", "Lipid panel — triglycerides, HDL, LDL, and ratios", "Liver enzymes (ALT/AST) — can reflect liver fat among other causes", "Kidney function (creatinine/eGFR) — baseline safety before some therapies", "Thyroid labs — when symptoms or history make them appropriate", "Inflammatory markers — selectively, when they would change decisions"] },
      { h: "Not everyone needs every lab", p: ["More testing is not better care. Panels are chosen based on what would actually change your plan — ordering everything for everyone generates noise, cost, and false alarms. If a clinic sells the same mega-panel to every customer, that is a marketing decision, not a medical one."] },
      { h: "Body composition is part of the picture", p: ["Weight alone can mislead. Muscle mass, waist circumference, and fat distribution change how the same lab values are interpreted, which is why intake questions about training, weight history, and body composition matter."] },
      { h: "Preparing for a lab review", p: ["Bring results from the last 12 months if you have them, note whether tests were fasting, and list current medications and supplements — several can shift glucose, lipids, or liver enzymes and change interpretation."] },
    ],
    faqs: [
      { q: "Do I need to fast before metabolic labs?", a: "Glucose, insulin, and triglycerides are usually most informative fasting. Follow the instructions given with your specific lab order." },
      { q: "My labs are 'normal' — am I in the clear?", a: "Normal ranges are broad. A clinician looks at trends and combinations; values can be technically normal while moving in a concerning direction." },
      { q: "Can I just order my own labs?", a: "Direct-to-consumer labs exist, but interpretation without clinical context is where most errors happen. Reviewing results with a clinician is the useful step." },
      { q: "Which labs are needed before treatment?", a: "That is a provider decision based on your history and the therapy being considered — there is no universal pre-treatment panel." },
    ],
    related: [["a:what-is-metabolic-health", "What is metabolic health?"], ["a:insulin-resistance-explained", "Insulin resistance explained"], ["tx-metabolic", "Texas metabolic health evaluation"]],
  },
  {
    slug: "insulin-resistance-explained", cluster: "Metabolic Health",
    h1: "Insulin resistance, explained simply",
    seoTitle: "Insulin Resistance Explained in Plain Language",
    meta: "What insulin resistance is, why it matters for weight and energy, what contributes to it, and what a clinician may evaluate — explained without jargon.",
    keyword: "insulin resistance explained", texas: false,
    intro: "Insulin is the hormone that tells your cells to take up glucose from the blood. Insulin resistance means cells respond to that signal sluggishly — so the body compensates by producing more insulin, often for years before blood sugar itself looks abnormal.",
    sections: [
      { h: "Why it matters", p: ["Chronically elevated insulin is linked to weight gain that resists effort, energy crashes, elevated triglycerides, fatty liver, and — over time — progression toward prediabetes and type 2 diabetes. It is one of the most common threads running through poor metabolic health."] },
      { h: "What contributes to it", p: ["Genetics load the gun; environment pulls the trigger. Contributors commonly include excess visceral fat, low muscle mass, physical inactivity, chronically poor sleep, high stress, certain medications, and dietary patterns high in refined carbohydrate — usually in combination rather than any single villain."] },
      { h: "How it shows up before diagnosis", p: ["Many people notice mid-afternoon energy crashes, strong cravings after carbohydrate-heavy meals, weight accumulating around the waist, or skin changes like darkened patches at the neck. None of these are diagnostic on their own — they are reasons to look closer."] },
      { h: "What a provider may evaluate", p: ["A clinician may combine fasting glucose, A1c, sometimes fasting insulin, triglyceride/HDL patterns, liver enzymes, waist circumference, and your history. Muscle is a major site of glucose disposal, so strength and activity history are clinically relevant questions, not small talk."] },
      { h: "Can it improve?", p: ["Insulin sensitivity often responds to increased activity — resistance training in particular — improved sleep, and dietary changes, and clinicians may consider medical therapy when appropriate. Responses are individual, improvement takes months, and no outcome can be promised."] },
    ],
    faqs: [
      { q: "Is insulin resistance the same as diabetes?", a: "No. It often precedes type 2 diabetes by years, which is exactly why identifying it early is useful." },
      { q: "Can thin people be insulin resistant?", a: "Yes — particularly with low muscle mass, high visceral fat, or genetic predisposition." },
      { q: "Is there a single test for it?", a: "No single routine test is definitive. Clinicians infer it from patterns across glucose, insulin, lipids, and body composition." },
      { q: "Does insulin resistance always cause symptoms?", a: "No — it is frequently silent, which is why labs and history matter even when you feel fine." },
    ],
    related: [["a:what-is-metabolic-health", "What is metabolic health?"], ["a:labs-for-metabolic-health", "Labs that matter"], ["a:muscle-metabolism-aging", "Muscle, metabolism & aging"]],
  },
  {
    slug: "medical-weight-loss-telehealth-texas", cluster: "Weight Management",
    h1: "How medical weight loss telehealth works in Texas",
    seoTitle: "Medical Weight Loss Telehealth in Texas: How It Works",
    meta: "How Texas adults complete an eligibility check, medical intake, and licensed provider visit for weight management — and why medication is never guaranteed.",
    keyword: "medical weight loss telehealth Texas", texas: true,
    intro: "Telehealth has made medical weight management far more accessible for Texas adults — and also made it easier for low-quality operators to sell medication first and ask questions later. Here is what a legitimate process looks like, step by step.",
    sections: [
      { h: "Step 1: Eligibility check and intake", p: ["A short screening confirms you're a Texas adult and captures your goal. Then a full medical intake covers your weight history, current medications, allergies, pregnancy status where applicable, and screening for conditions that change the risk picture — including eating-disorder history, pancreatitis, gallbladder disease, and thyroid conditions."] },
      { h: "Step 2: The televisit", p: ["You meet a Texas-licensed clinician by secure video for 20–30 minutes. They review your intake with you, discuss what has and hasn't worked before, and go through options honestly — including lifestyle-first plans and lab work before any medication conversation."] },
      { h: "Step 3: The provider's decision", p: ["The clinician independently decides among several outcomes: not eligible, more information or labs needed, lifestyle plan only, or prescription therapy considered. A platform that skips this step — or where everyone gets the same answer — is not practicing medicine."] },
      { h: "Step 4: Pharmacy and follow-up", p: ["If a prescription is issued, it goes to a licensed pharmacy that independently verifies it and quotes the price before you pay. Follow-up visits track response, side effects, and labs, and you may pause or stop therapy at any time."] },
      { h: "What this process is not", p: ["It is not a menu of medications to pick from, it never promises a prescription, and it is not a subscription that hides medication costs inside a bundle. Visit fees pay for medical judgment — which sometimes means being told medication isn't the right tool for you."] },
    ],
    faqs: [
      { q: "How fast can I be seen?", a: "Often within days, depending on clinician availability in Texas. Speed never changes the requirement for a full intake and consultation." },
      { q: "Will I get medication at my first visit?", a: "Only if your clinician determines it is medically appropriate. Labs or a lifestyle-first phase are common and legitimate first steps." },
      { q: "What does it cost?", a: "The initial televisit is a flat cash-pay fee shown before booking. Medication, if prescribed and if you choose to proceed, is priced separately by the pharmacy." },
      { q: "Do I need to live in Texas?", a: "You need to be physically located in Texas at the time of your visit, per state telehealth rules." },
    ],
    related: [["tx-weight", "Texas weight management evaluation"], ["a:why-weight-regain-happens", "Why weight regain happens"], ["a:glp-1-questions-to-ask-provider", "GLP-1 questions to ask"]],
  },
  {
    slug: "why-weight-regain-happens", cluster: "Weight Management",
    h1: "Why weight regain happens — and what long-term care looks like",
    seoTitle: "Why Weight Regain Happens: The Biology, Explained",
    meta: "Appetite regulation, metabolic adaptation, muscle loss, sleep, and stress — why weight returns after loss, and what realistic long-term care involves.",
    keyword: "why weight regain happens", texas: false,
    intro: "Most people who lose significant weight regain much of it within a few years — not because they are undisciplined, but because the body actively defends against weight loss. Understanding that biology changes how you plan.",
    sections: [
      { h: "Appetite is regulated, not chosen", p: ["Hormones including leptin and ghrelin shift after weight loss in ways that increase hunger and reduce satiety — and those shifts can persist for a year or more. Willpower is being asked to out-argue biology at every meal, which is why 'just eat less' fails as a long-term strategy."] },
      { h: "Metabolic adaptation", p: ["As weight drops, the body burns somewhat fewer calories than its new size alone would predict. The effect is real, though usually more modest than internet claims of a 'wrecked metabolism' — and it is one more reason maintenance requires a deliberate plan rather than a finish line."] },
      { h: "Muscle loss makes it worse", p: ["Rapid weight loss without resistance training and adequate protein costs muscle along with fat. Less muscle means lower energy expenditure and worse glucose handling — setting up regain that returns disproportionately as fat."] },
      { h: "Sleep, stress, and medications", p: ["Short sleep and chronic stress shift appetite hormones and food choices measurably. Several common medications — some antidepressants, steroids, certain diabetes drugs — can promote weight gain, which is why an honest medication review belongs in every weight evaluation."] },
      { h: "What realistic long-term care looks like", p: ["Maintenance is a phase of care, not the absence of it: continued follow-up, strength training and protein to protect muscle, sleep as a clinical priority, and honest check-ins when weight trends up. Where medication is part of a plan, duration and off-ramps should be discussed with your clinician from the start."] },
    ],
    faqs: [
      { q: "Is regain a sign of failure?", a: "No — it is the statistically expected outcome of biology meeting an unsupported plan. That is an argument for better long-term care, not self-blame." },
      { q: "Does regain mean my metabolism is broken?", a: "Metabolic adaptation is real but usually moderate. 'Broken metabolism' framing overstates it and obscures more fixable factors like muscle loss and sleep." },
      { q: "Can regain be prevented?", a: "Risk can be substantially reduced with muscle preservation, ongoing follow-up, and realistic maintenance planning — but no approach can guarantee it." },
      { q: "Should medication continue after weight loss?", a: "That is an individualized clinical decision about risks, benefits, and your goals — discuss duration expectations with your provider early." },
    ],
    related: [["a:medical-weight-loss-telehealth-texas", "Weight loss telehealth in Texas"], ["a:muscle-metabolism-aging", "Muscle, metabolism & aging"], ["tx-weight", "Texas weight management evaluation"]],
  },
  {
    slug: "glp-1-questions-to-ask-provider", cluster: "Weight Management",
    h1: "GLP-1 medications: questions to ask your provider",
    seoTitle: "GLP-1 Medications: Questions to Ask Your Doctor First",
    meta: "A neutral guide to the questions worth asking before GLP-1 therapy: history, contraindications, side effects, cost, duration, nutrition, and follow-up.",
    keyword: "GLP-1 questions to ask doctor", texas: false,
    intro: "GLP-1 receptor agonists are genuinely effective medications for many patients — and genuinely wrong for others. The quality of the conversation before a prescription matters more than the prescription itself. These are the questions worth bringing.",
    sections: [
      { h: "About your history", p: ["Good screening is protective, not bureaucratic. Worth asking:"], list: ["Given my personal and family history, are there contraindications I should know about?", "How do my other medications interact with this class?", "Does my history of GI, gallbladder, pancreas, kidney, or thyroid issues change the picture?", "Should anything be checked with labs before starting?"] },
      { h: "About side effects and monitoring", p: ["Ask what side effects are common versus concerning, what warning signs warrant contact or urgent care, and how you'll be monitored over time. A provider who can't describe their follow-up plan doesn't have one."] },
      { h: "About cost and duration", p: ["Ask what the medication will cost you monthly, what happens to that cost over time, how long therapy is expected to last, and what the plan is if you stop — including what is known about weight regain after discontinuation."] },
      { h: "About nutrition and muscle", p: ["Appetite suppression makes it easy to under-eat protein and lose muscle along with fat. Ask how protein intake and resistance training fit your plan, and whether body composition — not just scale weight — will be tracked."] },
      { h: "About the decision itself", p: ["Finally: ask what alternatives exist, and what would make your provider recommend against this medication for you. A clinician comfortable answering that question is one whose 'yes' means something."] },
    ],
    faqs: [
      { q: "Are GLP-1 medications right for everyone seeking weight loss?", a: "No. Contraindications, history, goals, and cost all matter — a licensed provider must evaluate whether they are appropriate for you specifically." },
      { q: "What about compounded GLP-1 products?", a: "Compounded medications are not FDA-approved and may not be appropriate for every patient. Ask your provider and pharmacy direct questions about sourcing and oversight." },
      { q: "Will I regain weight if I stop?", a: "Studies show many patients regain a substantial portion after stopping, which is why duration and maintenance planning belong in the first conversation." },
      { q: "Does this article recommend a specific medication?", a: "No. It is educational only — medication decisions belong to you and your licensed provider." },
    ],
    related: [["tx-weight", "Texas weight management evaluation"], ["a:why-weight-regain-happens", "Why weight regain happens"], ["a:compounded-medications-safety", "Compounded medication safety"]],
  },
  {
    slug: "what-is-longevity-medicine", cluster: "Longevity & Healthy Aging",
    h1: "What is longevity medicine — and what is it not?",
    seoTitle: "What Is Longevity Medicine? An Honest Overview",
    meta: "Longevity medicine without the hype: risk reduction, metabolic health, strength, sleep, and labs — plus what legitimate longevity care should never promise.",
    keyword: "what is longevity medicine", texas: false,
    intro: "Longevity medicine, at its honest core, is preventive medicine with a longer time horizon: identifying and reducing the risks most likely to shorten or degrade your life, decades before they become diagnoses. The hype around it is a separate product.",
    sections: [
      { h: "What it actually focuses on", p: ["The unglamorous fundamentals carry nearly all of the weight:"], list: ["Cardiovascular risk — still the leading cause of death, and the most modifiable", "Metabolic health — glucose control, lipids, liver fat, insulin sensitivity", "Muscle and strength — a leading predictor of independence in later decades", "Sleep — an input to nearly every marker above", "Nutrition and activity patterns sustainable for decades", "Labs and biomarkers tracked over years to catch drift early"] },
      { h: "What it is not", p: ["Legitimate longevity care does not promise to reverse aging, extend maximum lifespan, or 'optimize' everyone with the same protocol. No therapy currently available is proven to extend human lifespan, and any clinic implying otherwise is selling past the evidence."] },
      { h: "Where treatments fit", p: ["Medical therapies can play a role for specific patients with specific findings — decided by a licensed provider after history, examination of the data, and labs. Treatment is a possible output of longevity care, never its starting point."] },
      { h: "Questions to ask any longevity clinic", p: ["What outcomes do you track and over what horizon? What would make you recommend against a therapy? What does your follow-up look like? Clinics with good answers are practicing medicine; clinics without them are practicing marketing."] },
    ],
    faqs: [
      { q: "Can anything actually extend lifespan?", a: "No available therapy is proven to extend human lifespan. The evidence supports reducing the risks that shorten it — which is where honest longevity care operates." },
      { q: "Is longevity medicine just for older adults?", a: "No — the risks it targets accumulate over decades, so the highest-leverage window is often midlife or earlier." },
      { q: "How is this different from an annual physical?", a: "Longer horizon, more attention to metabolic and functional markers, and a continuous relationship rather than a yearly snapshot." },
      { q: "Are supplements or peptides part of longevity medicine?", a: "Only when a licensed provider determines a specific therapy is appropriate for a specific patient. Standard 'longevity stacks' sold to everyone are a red flag." },
    ],
    related: [["tx-longevity", "Texas longevity evaluation"], ["a:muscle-metabolism-aging", "Muscle, metabolism & aging"], ["a:what-is-metabolic-health", "What is metabolic health?"]],
  },
  {
    slug: "muscle-metabolism-aging", cluster: "Longevity & Healthy Aging",
    h1: "Muscle, metabolism, and aging: why strength is a health metric",
    seoTitle: "Muscle, Metabolism & Aging: Why Strength Matters",
    meta: "Why muscle mass matters for glucose control, independence, and healthy aging — and how protein and resistance training fit into medical care.",
    keyword: "muscle and metabolism aging", texas: false,
    intro: "Muscle is not just for athletes. It is the body's largest site of glucose disposal, a reserve that determines recovery from illness, and one of the strongest predictors of independence in later life. Adults lose it steadily from midlife onward unless they actively push back.",
    sections: [
      { h: "Muscle as a metabolic organ", p: ["Skeletal muscle clears a large share of the glucose from your meals. More muscle — and muscle that is regularly contracted — means better insulin sensitivity, steadier energy, and a wider margin against metabolic disease. Low muscle mass quietly worsens the same labs clinicians track for metabolic health."] },
      { h: "Sarcopenia: the slow leak", p: ["Age-related muscle loss begins earlier than most people expect and accelerates with inactivity, illness, low protein intake, and aggressive dieting. It is largely invisible on a bathroom scale, which can stay flat while composition worsens underneath it."] },
      { h: "Strength and independence", p: ["Grip strength and leg strength predict fall risk, hospitalization recovery, and the ability to live independently. Preserving strength is one of the few interventions with benefits across nearly every system that aging threatens."] },
      { h: "Protein and resistance training", p: ["The general prescription is unglamorous: adequate daily protein spread across meals and progressive resistance training most weeks. Individual targets depend on age, kidney function, medications, and goals — which is exactly the kind of thing to calibrate with a clinician rather than a forum."] },
      { h: "Where medical care fits", p: ["A clinician can evaluate whether muscle loss reflects normal aging, under-fueling, an endocrine issue, or a medication effect — and whether labs or treatment changes are appropriate. Muscle questions in a metabolic intake are diagnostic questions."] },
    ],
    faqs: [
      { q: "Is it too late to build muscle after 50?", a: "No. Adults respond to resistance training at every age studied; the gains are relative to your starting point, and the functional payoff is often largest in later decades." },
      { q: "Does losing weight always mean losing muscle?", a: "Some loss is common with significant weight reduction, but adequate protein and resistance training substantially protect against it — which is why they belong in weight-management plans." },
      { q: "Can labs measure muscle?", a: "Not directly in routine panels. Clinicians use strength history, body composition tools, and functional context alongside labs like creatinine that require interpretation." },
      { q: "Are there medications that build muscle safely?", a: "No medication is a substitute for training, and any therapy conversation belongs with a licensed provider evaluating your individual situation." },
    ],
    related: [["a:why-weight-regain-happens", "Why weight regain happens"], ["a:what-is-longevity-medicine", "What is longevity medicine?"], ["tx-longevity", "Texas longevity evaluation"]],
  },
  {
    slug: "what-are-peptides", cluster: "Peptides & Compounded Medications",
    h1: "What are peptides? A careful explainer",
    seoTitle: "What Are Peptides? A Careful, Hype-Free Explainer",
    meta: "Peptides explained carefully: what they are, which FDA-approved medicines are peptides, and why much of the wellness peptide market sits in a gray zone.",
    keyword: "what are peptides", texas: false,
    intro: "A peptide is simply a short chain of amino acids — the same building blocks as proteins, in smaller sequences. Your body makes thousands of them; insulin was the first to be turned into medicine a century ago. The word itself tells you nothing about whether a given product is safe, effective, or legal.",
    sections: [
      { h: "Peptides in approved medicine", p: ["Many rigorously tested, FDA-approved medications are peptides — insulin and GLP-1 receptor agonists among them. These went through clinical trials, manufacturing controls, and ongoing safety monitoring. When peptide therapy has strong evidence behind it, this is usually the category it lives in."] },
      { h: "The wellness-market gray zone", p: ["A much larger universe of peptides is marketed for recovery, aging, fat loss, or performance with limited human data, no FDA approval, and — for several — active regulatory concern. Impressive mechanisms in cell or animal studies are routinely presented as if they were proven human outcomes. They are not the same thing."] },
      { h: "Compounded vs. research-grade vs. approved", p: ["The same peptide name can refer to an FDA-approved product, a compounded preparation made by a licensed pharmacy under a valid prescription, or a 'research use only' powder from an unregulated website. These differ enormously in oversight, quality control, and legal status — the name on the label is the least informative part."] },
      { h: "Why medical oversight matters", p: ["Because the category spans everything from proven medicines to unstudied chemicals, the useful question is never 'are peptides good?' but 'is this specific therapy appropriate for this specific patient?' — which is a licensed provider's question to answer, with your history and labs in front of them."] },
    ],
    faqs: [
      { q: "Are peptides legal?", a: "It depends entirely on the specific substance and how it is obtained. FDA-approved peptides prescribed by a provider are legal medicine; many products sold online occupy far murkier territory." },
      { q: "Are peptides safe?", a: "Some are well-studied medicines; many are not. Safety is a property of a specific compound, source, and patient — not of the category." },
      { q: "Do peptides burn fat or build muscle?", a: "No peptide is a shortcut around physiology, and this article makes no efficacy claims. Any therapeutic discussion belongs with a licensed provider." },
      { q: "Why do some clinics list dozens of peptides?", a: "Long menus suggest a catalog business rather than individualized medicine. Legitimate care starts with your evaluation, not a product list." },
    ],
    related: [["a:what-to-know-before-peptide-therapy", "Before considering peptide therapy"], ["a:research-peptides-risks", "Research peptides vs provider-guided care"], ["tx-peptide", "Texas peptide therapy evaluation"]],
  },
  {
    slug: "what-to-know-before-peptide-therapy", cluster: "Peptides & Compounded Medications",
    h1: "What to know before considering peptide therapy",
    seoTitle: "Before Peptide Therapy: What to Know and Ask",
    meta: "Medical review, contraindications, labs, compounded-medication limits, and why legitimate peptide therapy is never guaranteed — what to know before starting.",
    keyword: "peptide therapy risks", texas: false,
    intro: "If you're considering peptide therapy, the most important decisions happen before any prescription: who evaluates you, what they screen for, and whether they're willing to tell you no. Here is what a legitimate process involves.",
    sections: [
      { h: "It starts with a medical review, not a menu", p: ["A licensed provider should review your full history before any therapy is discussed as an option for you — goals, medical conditions, all medications and supplements, allergies, and relevant risk factors. If the process starts with picking a product, it is retail wearing a lab coat."] },
      { h: "What your clinician will want to know", p: ["Expect direct questions about cancer history, endocrine disorders, pancreatitis, gallbladder disease, kidney and liver function, psychiatric history, pregnancy or breastfeeding, and prior reactions to injectable medications. These are not obstacles — they are the screening that protects you."] },
      { h: "The compounded-medication reality", p: ["Most peptide prescriptions, when issued, are filled as compounded preparations. Compounded medications are not FDA-approved and may not be appropriate for every patient; quality depends on the pharmacy, and long-term safety data is often limited. A good provider says this plainly rather than burying it."] },
      { h: "Why prescriptions should never be guaranteed", p: ["When a prescription is promised in advance, the medical evaluation is theater. Legitimate outcomes include needs-more-information, labs first, lifestyle plan only, and no — and hearing no from a careful clinician is worth more than yes from a careless one."] },
      { h: "Red flags to walk away from", p: ["Menus of peptides to add to a cart; guaranteed approvals; 'no consultation needed'; pressure to bundle multiple therapies; no discussion of risks, monitoring, or off-ramps; and any claim that a compounded product is FDA-approved."] },
    ],
    faqs: [
      { q: "How long does a legitimate evaluation take?", a: "Typically a full intake plus a 20–30 minute consultation, with labs added when your history warrants them. Instant approvals are the opposite of a good sign." },
      { q: "Will I need labs first?", a: "Often, depending on your history and the therapy under consideration — that is your provider's call, not a fixed rule." },
      { q: "What if I'm told no?", a: "You should receive a clear explanation and alternatives, which may include lifestyle plans, further workup, or referral. No is a complete, legitimate medical answer." },
      { q: "Can I use my own research to pick a therapy?", a: "Bring your research and questions to the visit — but selection and appropriateness are your licensed provider's independent decision." },
    ],
    related: [["a:what-are-peptides", "What are peptides?"], ["a:compounded-medications-safety", "Compounded medication safety"], ["tx-peptide", "Texas peptide therapy evaluation"]],
  },
  {
    slug: "research-peptides-risks", cluster: "Peptides & Compounded Medications",
    h1: "Research peptides vs provider-guided care",
    seoTitle: "Research Peptides: Risks vs Provider-Guided Care",
    meta: "Why 'research use only' peptides are not medicine: quality, sterility, purity, dosing, and supervision gaps — and what a safer path looks like.",
    keyword: "research peptides risks", texas: false,
    intro: "'Research use only' is not a quality tier — it is a legal disclaimer meaning the product is not intended, manufactured, or verified for human use. The gap between that label and injecting something into your body is the entire subject of this article.",
    sections: [
      { h: "What 'research use only' actually means", p: ["RUO products are sold for laboratory experimentation and carry no requirement to meet pharmaceutical standards for identity, purity, sterility, or dose accuracy. Websites selling them for human use rely on everyone pretending not to know what's happening — a pretense that offers you no protection when something goes wrong."] },
      { h: "Quality, sterility, and purity", p: ["Independent analyses of gray-market peptide products have repeatedly found inaccurate dosing, contamination, and in some cases entirely different substances than labeled. For an injected product, sterility failures alone can cause serious infections — before any question of the peptide itself."] },
      { h: "No dosing, no monitoring, no exit plan", p: ["Even a pure product used without medical supervision means guessed doses, no screening for your contraindications, no lab monitoring, no one watching for interactions with your medications, and no clinician to call when something feels wrong. The supervision is not paperwork — it is the safety system."] },
      { h: "The legal and practical exposure", p: ["Buying injectable substances from unregulated sources carries legal ambiguity, zero recourse for harm, and products that can disappear or change formulation without notice. None of that risk is priced into the discount."] },
      { h: "What a safer path looks like", p: ["A licensed provider evaluates whether any therapy is appropriate for you; if one is prescribed, a licensed pharmacy prepares it under regulatory oversight and independent verification. It is slower and sometimes ends in 'no' — both of which are features."] },
    ],
    faqs: [
      { q: "Aren't research peptides the same molecules as prescribed ones?", a: "Sometimes in theory — but identity, purity, sterility, and dose accuracy are exactly what RUO products don't verify, so the label tells you little about the vial." },
      { q: "Is it illegal to buy research peptides?", a: "The legal picture varies by substance and use and is genuinely murky — which is itself part of the risk. Nothing here is legal advice." },
      { q: "What are the biggest health risks?", a: "Contaminated or mislabeled product, infection from non-sterile injectables, unknown dosing, and unmonitored interactions with your health conditions and medications." },
      { q: "What should I do instead?", a: "Start with a licensed provider evaluation. If therapy is appropriate for you, it can be prescribed and filled through regulated channels; if not, you'll learn why." },
    ],
    related: [["a:what-are-peptides", "What are peptides?"], ["a:what-to-know-before-peptide-therapy", "Before considering peptide therapy"], ["tx-peptide", "Texas peptide therapy evaluation"]],
  },
  {
    slug: "compounded-medications-safety", cluster: "Peptides & Compounded Medications",
    h1: "Compounded medications: what patients should know",
    seoTitle: "Compounded Medications Safety: A Patient's Guide",
    meta: "What compounded medications are, why they're used, how they differ from FDA-approved drugs, and why licensed provider and pharmacy oversight matters.",
    keyword: "compounded medications safety", texas: false,
    intro: "Compounding is a legitimate, regulated part of pharmacy practice — and also a term that gets stretched to cover products and practices it shouldn't. Knowing the difference protects you.",
    sections: [
      { h: "What compounding actually is", p: ["A compounded medication is prepared by a licensed pharmacist for an individual patient under a valid prescription — adjusting a dose, removing an allergen, changing a dosage form, or preparing a medication not commercially available. It exists because manufactured drugs cannot fit every patient."] },
      { h: "How compounded drugs differ from FDA-approved drugs", p: ["Compounded medications are not FDA-approved: they do not go through clinical trials for safety and efficacy, and they are not manufactured under the same batch-level controls as approved drugs. Oversight comes instead from state pharmacy boards and federal compounding rules — meaningful, but different, and it makes pharmacy quality matter enormously."] },
      { h: "Why they may still be appropriate", p: ["For the right patient — an allergy to an inactive ingredient, a needed dose that isn't manufactured, a drug in shortage — compounding can be the correct clinical answer. The key phrase is 'the right patient': appropriateness is an individual medical judgment, not a default."] },
      { h: "The role of the licensed pharmacy", p: ["A legitimate compounding pharmacy verifies every prescription independently, sources pharmaceutical-grade ingredients, follows sterile-preparation standards where applicable, and answers to state licensure. Patients can and should ask a pharmacy about its licensure and quality practices."] },
      { h: "Questions worth asking", p: ["Ask your provider why a compounded product is being considered instead of an approved one; ask the pharmacy about licensure, ingredient sourcing, and beyond-use dating; and ask both what monitoring your plan includes. Good actors welcome these questions."] },
    ],
    faqs: [
      { q: "Are compounded medications safe?", a: "They can be appropriate for specific patients when prepared by a licensed pharmacy under a valid prescription — but they are not FDA-approved, and quality depends on the pharmacy. Individual appropriateness is a provider decision." },
      { q: "Why are compounded versions often cheaper?", a: "Different manufacturing, regulatory, and development costs. Price alone says nothing about whether a compounded product is right for you." },
      { q: "Can a compounded drug be identical to a brand drug?", a: "It may contain the same active ingredient, but it has not been through the same approval, testing, and manufacturing controls — 'same molecule' is not 'same product.'" },
      { q: "How do I verify a compounding pharmacy?", a: "Check its license with the state board of pharmacy and ask directly about accreditation, sourcing, and quality testing." },
    ],
    related: [["a:what-to-know-before-peptide-therapy", "Before considering peptide therapy"], ["a:research-peptides-risks", "Research peptides vs provider-guided care"], ["pharmacy", "Our pharmacy fulfillment process"]],
  },
];

export const CLUSTERS = [
  { name: "Cluster A · Metabolic Health", items: [
    ["a:what-is-metabolic-health", "What is metabolic health?"],
    ["a:insulin-resistance-explained", "Insulin resistance explained"],
    [null, "Metabolic syndrome explained"],
    ["a:labs-for-metabolic-health", "Labs that matter for metabolic health"],
    [null, "Why body composition matters"],
  ]},
  { name: "Cluster B · Weight Management", items: [
    ["a:medical-weight-loss-telehealth-texas", "Medical weight loss telehealth in Texas"],
    ["a:why-weight-regain-happens", "Why weight regain happens"],
    ["a:glp-1-questions-to-ask-provider", "GLP-1 medications: questions to ask your provider"],
    [null, "What labs may be reviewed before weight loss therapy"],
    [null, "Lifestyle foundations before medication"],
  ]},
  { name: "Cluster C · Longevity & Healthy Aging", items: [
    ["a:what-is-longevity-medicine", "What is longevity medicine?"],
    ["a:muscle-metabolism-aging", "Muscle, metabolism, and aging"],
    [null, "Sleep, stress, and metabolic health"],
    [null, "Labs and biomarkers in longevity care"],
    [null, "What longevity clinics should and should not promise"],
  ]},
  { name: "Cluster D · Peptide & Compounded Medication Education", items: [
    ["a:what-are-peptides", "What are peptides?"],
    ["a:what-to-know-before-peptide-therapy", "What to know before considering peptide therapy"],
    ["a:research-peptides-risks", "Research peptides vs prescribed medications"],
    ["a:compounded-medications-safety", "Compounded medications: benefits, risks, and limitations"],
    [null, "Why prescriptions should never be guaranteed"],
    [null, "Red flags when evaluating peptide clinics"],
  ]},
];

export const FEATURED = [
  ["a:what-is-metabolic-health", "What is metabolic health?", "The five markers and the inputs behind them, in plain language."],
  ["a:labs-for-metabolic-health", "What labs matter for metabolic health?", "Which labs clinicians actually review — and why more isn't better."],
  ["a:medical-weight-loss-telehealth-texas", "Medical weight loss telehealth in Texas", "The legitimate process, step by step, and what it is not."],
  ["a:what-is-longevity-medicine", "Longevity medicine: what it is and what it is not", "Risk reduction without anti-aging hype."],
  ["a:what-to-know-before-peptide-therapy", "Before considering peptide therapy", "Screening, compounded-medication limits, and red flags."],
  ["a:research-peptides-risks", "Research peptides vs provider-guided care", "Why 'research use only' is a warning, not a category."],
  ["a:compounded-medications-safety", "Compounded medications: what patients should know", "How compounded drugs differ from FDA-approved ones."],
  [null, "Questions to ask before starting any injectable medication", "Planned — publishing soon."],
];

export const PROVIDER_QUEUE = [
  { name: "Jordan M.", cat: "Weight management", flags: ["Gallbladder disease (2021)"], meds: "Lisinopril 10 mg · Vitamin D", allergies: "NKDA", labs: 2, visit: "Visit complete", decision: "" },
  { name: "Priya S.", cat: "Metabolic health", flags: [], meds: "None reported", allergies: "Penicillin", labs: 1, visit: "Scheduled Jul 9", decision: "" },
  { name: "Marcus T.", cat: "Recovery support", flags: ["Kidney disease — stage 2", "Psychiatric history"], meds: "Sertraline 50 mg", allergies: "NKDA", labs: 0, visit: "Intake review", decision: "" },
];

export const DECISIONS = ["Not eligible", "Needs more information", "Lifestyle plan only", "Prescription considered", "Follow-up required"];
