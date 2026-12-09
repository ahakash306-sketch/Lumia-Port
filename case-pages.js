const kriyamHeroImage = "assets/images/kriyam-hero.webp";

const buseitHeroImage = "assets/images/buseit-hero.png";

window.originalCasePages = {
  workspace: {
    title: "WorkSpace",
    body: '<div class="case-opening-media"><img alt="WorkSpace setup screen" src="assets/images/case-cover-25fa2169.webp"/></div>\n<div class="workspace-intro-line"><p>Letting every client run cases their own way</p><span class="status-pill">Shipped</span></div>\n<div>\n</div>\n<p>Disclaimer: The interfaces presented in this case study are representative mockups and may not exactly reflect the production application. Certain elements have been modified or recreated to comply with confidentiality and NDA obligations.</p>\n<p>I led product and design on Kriyam Workspace, a feature on Kriyam\'s field investigation platform that lets clients reshape the app around how they already work, instead of learning to work the way the app expects. Kriyam runs three different kinds of investigations — Pre &amp; Post, Claims and Financial Services. All three come down to the same basic act: send someone out to verify something on the ground. Almost nothing else about them lines up. Workspace exists to close that gap.</p>\n<div>\n<a href="https://medium.com/@ahakash306/same-bricks-different-castles-06182ce8b112?sharedUserId=ahakash306" rel="noopener noreferrer" target="_blank">Read Blog <span>↗</span></a>\n<span>5-6 Minutes read</span>\n</div>\n<div>\n</div>\n<img alt="Every client had already built a language around their work. We decided not to replace it." src="assets/images/quote.webp"/>\n<h2>Problem: Every Client Was Speaking Their Own Language</h2>\n<p>It usually showed up in the first ten minutes of a demo. Someone on the client\'s side would land on a column labelled "Case ID" and pause — not confused, exactly, just unconvinced. Their team had been calling it something else for years, long before Kriyam existed. And Case ID was the easy one. The same thing happened with the second person tied to a case, with the individual checks that made up a bigger investigation, with half the vocabulary on the screen.</p>\n<p>That\'s the part that\'s easy to miss unless you\'ve sat through it yourself — this was never really a complaint about labels. Pre &amp; Post, Claims, and Financial Services aren\'t the same workflow in different outfits. They run under different logic, answer to different people, and care about entirely different fields. But for a long time, Kriyam pushed all three through one fixed case list — same columns, same section names, same structure, no matter who you were or which format you were running. Every client had to learn Kriyam\'s language before they could get on with speaking their own.</p>\n<p>You could see the cost in small, recurring moments rather than one dramatic failure. A new hire taking a little longer than they should to feel at home in the tool. Support fielding the same "can you just rename this for us" request every few weeks. A client spending their first month on the platform translating our screen into their own paperwork instead of just using it. None of it looked like a crisis. All of it added up.</p>\n<h2>What Gave It Away</h2>\n<p>We didn\'t need a formal study to see this one — it was in every client conversation we had, all the time. And it wasn\'t limited to what showed up on screen, either. This was baked into how teams already talked to each other on the ground, on calls, in their own internal paperwork, long before Kriyam ever entered the picture.</p>\n<p><strong>The case number was the easiest one to spot</strong>. Customer ID to one client, Case ID to another, Investigation ID to a third — the same field wearing three different names depending on whose office you walked into.</p>\n<p><strong>The second name on a case wasn\'t safe either.</strong> Co-applicant to one client, Joint applicant to another — same person, different word, depending entirely on whose paperwork you were reading.</p>\n<p><strong>Even the smallest unit of work had multiple names floating around.</strong> Subcase to one, verification to another, a point to a third — three words for the exact same piece of work.</p>\n<p>None of these clients were wrong. Each had simply settled on their own vocabulary years before we showed up, and every time they used Kriyam, we were quietly asking them to unlearn it.</p>\n<h2>Solution: A Workspace of Your Own</h2>\n<p>So instead of asking clients to adopt Kriyam\'s language, we let them keep their own. Workspace gives every client a version of Kriyam that\'s genuinely theirs from the first day — the naming, the layout, the structure — something they shape themselves instead of something they request through a support ticket.</p>\n<p>It starts the moment a new account is created, before anyone on the team has even logged in. The admin sets things up section by section: name one, add the case fields that belong to it, then move to the next — until the whole structure matches how this client actually organises a case, and setup is done.</p>\n<div>\n<video controls="" poster="assets/images/1.webp" preload="metadata" src="assets/videos/1.mp4"></video>\n</div>\n<p>None of it has to be right on the first pass. A preview button shows the case list exactly as the team will see it — the same sections, the same fields, laid out for real rather than described in a form. This is also where visibility and order get settled before anyone else logs in: hide a field nobody needs, move a column up if it matters more than the rest.</p>\n<div>\n<video controls="" poster="assets/images/2.webp" preload="metadata" src="assets/videos/2.mp4"></video>\n</div>\n<p>A client rarely stops at one workspace. One account can run several at once — a Claims workspace next to a separate Financial Services one, however the business actually splits its work — and all of them get created and managed from the same settings screen. Moving between workspaces was never meant to feel like switching accounts: the side navigation lets a team jump from one to another inside a single session, no logout and no fresh login required, with users and vendor agencies carrying over automatically so nobody\'s set up twice.</p>\n<div>\n<video controls="" poster="assets/images/3.webp" preload="metadata" src="assets/videos/3.mp4"></video>\n</div>\n<p>And it doesn\'t stop once a case goes live. Open an actual case, and the same sections an admin built during setup are right there on the case details page — labelled the way this client already talks, arranged the way this client decided. Because no client gets everything right on day one, none of it is locked in: order and visibility can still be changed from the case details page itself, long after the workspace first launched.</p>\n<p>Worth saying plainly — Workspace doesn\'t touch what stage a case moves through next. That\'s a different feature, Workflow, and it deserves its own write-up rather than a passing mention here.</p>\n<h3>Same people, different rules.</h3>\n<p>A client running Pre &amp; Post and Claims side by side usually isn\'t running two separate businesses — more often, it\'s the same field executives and the same vendor agencies doing the work, just under two different rulesets. So while every workspace keeps its own database and its own case data, users and agencies can be pulled in from a client\'s other workspaces rather than set up from zero each time. The one thing that doesn\'t cross over is the configuration itself — forms and case structures stay fully separate, on purpose, because that\'s exactly what each workspace exists to control.</p>\n<h3>Nothing about this was meant to be permanent.</h3>\n<p>The easy way to build an admin setting is to treat it as something configured once, carefully, and left alone. We didn\'t want that here. Client processes shift, teams reorganise, and someone always ends up wanting to rename a column six months after go-live. So every decision made at first setup — every label, every hidden section — stays just as editable a year in as it was on day one.</p>\n<h2>Impact: Less Time Teaching the App</h2>\n<div class="source-grid workspace-impact">\n<div>\n<div>30%</div>\n<p>Less time to<br/>onboard a new team</p>\n</div>\n<div>\n<div>85%</div>\n<p>Fewer support tickets<br/>to rename a field</p>\n</div>\n<div>\n<div>60%</div>\n<p>Less time to a client\'s<br/>first live case</p>\n</div>\n</div>\n<p>The clearest signal so far is time. Onboarding a new team onto Kriyam now takes roughly 30% less time than it did before Workspace existed. When the app already speaks a client\'s own language from day one, there\'s simply less to explain, and less for a new hire to quietly translate in their head before they can get to work.</p>\n<p>Two more numbers back that up. Support tickets asking us to rename a field or add a column are down 85-90% since Workspace launched — probably the most direct read we have on whether the translation tax actually went away. And the time from account creation to a client\'s first live case has dropped by around 60%, so clients are getting up and running without needing us in the loop nearly as much as they used to.</p>\n<p>Adoption tells its own story, too. From the very first clients onto Workspace, people started spinning up multiple workspaces on their own, unprompted — exactly the signal we wanted, that this was solving something real rather than sitting there as an option nobody touches.</p>\n<p>It\'s still early, and we don\'t have years of data behind this the way an older product might. But every workspace a client sets up on their own terms is one less thing our team configures by hand on their behalf, and one less reason someone\'s first week on Kriyam feels like learning a foreign system instead of just doing their job.</p>\n',
    facts: [
      ["Product", "Kriyam — Field Service"],
      ["Timeline", "6 weeks, start to ship"],
      ["My role", "Product Designer"],
    ],
    team: [
      {
        name: "Soumik Maity",
        role: "Developer",
      },
      {
        name: "Sulanga Giri",
        role: "Developer",
      },
      {
        name: "Suman Mandal",
        role: "Quality Analyst",
      },
    ],
  },
  kriyam: {
    title: "Kriyam.ai",
    heroImage: kriyamHeroImage,
    body: `<div class="case-opening-media"><img alt="Kriyam field verification interfaces on two laptops" src="${kriyamHeroImage}"></div>
<div class="kriyam-intro">
  <div class="kriyam-intro-copy">
    <h2>3X faster verifications with zero data leaks.</h2>
    <p>End-to-end field investigation — dispatch, track, collect, verify. Now backed by a research programme mapping where the platform grows next.</p>
    <div class="kriyam-actions">
      <a href="https://kriyam.ai/" rel="noopener noreferrer" target="_blank">View live product</a>
      <button type="button" data-kriyam-research>Jump to the research</button>
    </div>
  </div>
</div>
<div class="kriyam-section-heading"><h2>the Impact</h2></div>
<div class="source-grid kriyam-impact">
  <div><h3>30% Faster turnaround</h3><p>Phone, WhatsApp and email dispatches replaced by structured digital workflows — case assignment became instant.</p></div>
  <div><h3>80% Fewer report errors</h3><p>Standardised forms and guided inputs removed manual data entry and the time spent on corrections.</p></div>
  <div><h3>0% Data leakage</h3><p>Customer data stays in a secure, encrypted environment — no untracked sharing through intermediaries.</p></div>
  <div><h3>100% Auditable decisions</h3><p>Every action is logged automatically, so teams are audit-ready without manual record-keeping.</p></div>
</div>
<div class="kriyam-section-heading"><h2>Project Overview</h2></div>
<div class="kriyam-prose">
  <p>Insurance FCUs, TPAs and investigation agencies work where every manual error, undetected fraud or data leak carries financial and regulatory cost. With crores lost to insurance fraud every year and data-protection rules tightening, a structured, compliant verification process was critical.</p>
  <p>Before Kriyam.ai, field verification was ad-hoc. Cases went out over phone calls, WhatsApp and email — no traceability, no SLA control, no audit trail. Customer PII reached agencies through unencrypted channels, and tampered IDs, deepfake photos and fabricated certificates slipped past manual review.</p>
  <p>I led the design of Kriyam.ai, a web and mobile field verification platform with location-traced assignments, end-to-end encrypted data handling and full auditability, in line with India's DPDP Act. AI case summaries now save clients 12 hours a week, and field team productivity has tripled.</p>
</div>
<div class="kriyam-section-heading"><h2>Role &amp; Team</h2></div>
<div class="kriyam-prose">
  <p>As Senior UI/UX Designer I shaped Kriyam.ai from concept to launch with a PM, a dev lead, a UI designer, three developers and a QA engineer.</p>
  <p>The PM set the features; I owned research and discovery — user context, workflow mapping and the simplest path through each problem. I stayed in the build with developers, reviewing and iterating as implementation surfaced new constraints, and refined design and code with QA when edge cases broke.</p>
  <p>In late 2026 I extended that role into a dedicated research phase, covered below.</p>
</div>
<section class="kriyam-research" aria-labelledby="kriyam-research">
  <div class="kriyam-section-heading">
    <p class="kriyam-eyebrow">Phase 2 · Nov–Dec 2026</p>
    <h2 id="kriyam-research" tabindex="-1">the Research</h2>
  </div>
  <div class="kriyam-prose">
    <p><strong>The product shipped and worked. The next question was harder: who else should it serve, and where does it win?</strong></p>
    <p>Kriyam had grown from a field app into three capabilities — investigate, verify documents, detect patterns across cases. I ran a research programme to map the users, competitors and gaps behind that growth and turn them into a prioritised roadmap.</p>
  </div>
  <div class="source-grid kriyam-research-grid">
    <div><strong>11</strong> proto-personas across 7 stakeholder groups</div>
    <div><strong>14</strong> competitors mapped, including motor specialists</div>
    <div><strong>3</strong> verticals — Life, Health, Motor</div>
    <div><strong>12</strong> growth paths across now, next, later</div>
  </div>
  <h3>Why now</h3>
  <p>Regulation has turned fraud control from a choice into something insurers must document and prove. I traced each rule to the specific user it changes.</p>
  <div class="source-grid kriyam-research-grid">
    <div><h4>IRDAI Fraud Monitoring Framework 2025</h4><p>Compliance heads must prove every control ran; FCU heads now report to the board.</p></div>
    <div><h4>Health Master Circular 2024</h4><p>Cashless decisions in 1 hour, discharge in 3. Investigations must fit the clock.</p></div>
    <div><h4>DPDP Act 2023</h4><p>Evidence forwarded on WhatsApp is a liability. The CISO/DPO often triggers the deal.</p></div>
    <div><h4>Insurance Act, Section 45</h4><p>A 3-year window to contest life policies makes onboarding red flags matter at claim time.</p></div>
  </div>
  <h3>Who we design for</h3>
  <p>I built 11 proto-personas from product documents, regulation and public research, tagging every claim as sourced or hypothesis so interviews could confirm or kill it. The FCU Head buys, the CISO unlocks — but daily users decide whether the product is used or bypassed for WhatsApp.</p>
  <div class="source-grid kriyam-research-grid">
    <div><h4>Sponsors &amp; gatekeepers</h4><p>FCU / RCU Head<br>Compliance / FMU Head<br>CISO / DPO</p></div>
    <div><h4>Case controllers</h4><p>FCU Manager<br>Reviewer / QC Analyst<br>Client Admin</p></div>
    <div><h4>Investigation doers</h4><p>Field Executive<br>Calling &amp; Video Verifier</p></div>
    <div><h4>Analysts &amp; deciders</h4><p>Document Analyst<br>Fraud Analyst<br>Underwriter</p></div>
  </div>
  <div class="source-grid kriyam-research-grid">
    <div><blockquote>“Is this evidence complete and genuine, or does it go back?”</blockquote><p>Reviewer / QC Analyst</p></div>
    <div><blockquote>“If IRDAI inspects us tomorrow, can I prove every control ran?”</blockquote><p>Compliance / FMU Head</p></div>
  </div>
  <figure class="kriyam-figure"><img src="assets/images/kriyam-claim-journey.webp" alt="Claim journey from onboarding KYC through referral, investigation, verification, review and reporting, with the roles involved at each step." loading="lazy"><figcaption>Mapping personas onto the claim journey showed every decision rests on evidence the investigation stage collects — and exposed the reviewer's send-back loop as the hidden bottleneck.</figcaption></figure>
  <h3>The competitive landscape</h3>
  <p>I deep-dived six direct rivals and eight motor specialists, feature by feature. Each covers one slice — identity at onboarding, health claim scoring, field tracking, or document forensics.</p>
  <p>None connects onboarding red flags, field evidence, document forensics and cross-case patterns in one audit trail. That corner is where Kriyam has room to itself.</p>
  <figure class="kriyam-figure"><img src="assets/images/kriyam-policy-landscape.webp" alt="Competitive positioning matrix comparing lifecycle coverage and connections across investigation, verification and detection." loading="lazy"><figcaption>Across the policy lifecycle, only Kriyam aims to span onboarding to claims.</figcaption></figure>
  <figure class="kriyam-figure"><img src="assets/images/kriyam-motor-landscape.webp" alt="Motor competitor map comparing damage estimation and fraud investigation, from point checks to connected workflows." loading="lazy"><figcaption>In motor, specialists estimate damage; none runs the investigation.</figcaption></figure>
  <h3>The insight: two open seats</h3>
  <p>Setting personas against competitors showed which users every rival already courts, and which nobody does. Kriyam is the only product designing for the whole claim investigation team.</p>
  <div class="source-grid kriyam-research-grid">
    <div><p class="kriyam-eyebrow">Open seat</p><h4>The Reviewer</h4><p>No rival serves the QC step. Evidence that passes mandatory checks but is weak or wrong only surfaces here.</p></div>
    <div><p class="kriyam-eyebrow">Open seat</p><h4>The Compliance Head</h4><p>None of the competitors lead with fraud-framework evidence. Reports still take days of manual reconstruction.</p></div>
    <div><p class="kriyam-eyebrow">Crowded</p><h4>Analysts &amp; underwriters</h4><p>Won on trust, not features — every flag needs a visible reason, not just a score.</p></div>
  </div>
  <figure class="kriyam-figure"><img src="assets/images/kriyam-health-journey.webp" alt="Health claims journey from intake to outcome, highlighting Kriyam’s investigation step." loading="lazy"><figcaption>Health: sit between the fraud flag and the committee decision, alongside TPA engines — not against them.</figcaption></figure>
  <figure class="kriyam-figure"><img src="assets/images/kriyam-motor-journey.webp" alt="Separate motor claims workflows for own damage, third-party claims and theft." loading="lazy"><figcaption>Motor: in third-party and theft claims, an investigation decides the outcome — that's the entry point.</figcaption></figure>
  <h3>From gaps to a roadmap</h3>
  <p>I sorted every gap into proof, product, UX and positioning, then ordered 12 growth paths by three rules: start where no competitor sits, fix what blocks trust before adding scope, and enter contested ground only with proof in hand.</p>
  <div class="source-grid kriyam-research-grid">
    <div><h4>Proof</h4><p>Forgery accuracy unpublished; new verticals still modeled</p></div>
    <div><h4>Product</h4><p>Compliance reporting and structured review not complete</p></div>
    <div><h4>UX</h4><p>“Custom build” perception; flags shown without reasons</p></div>
    <div><h4>Positioning</h4><p>Product names and claims inconsistent across materials</p></div>
  </div>
  <figure class="kriyam-figure"><img src="assets/images/kriyam-roadmap.webp" alt="Twelve growth paths grouped across now, next and later, with compliance evidence and faster review highlighted." loading="lazy"><figcaption>The two highlighted paths — an evidence pack for compliance and a faster review screen — serve the open seats first.</figcaption></figure>
  <h3>What not to build</h3>
  <div class="kriyam-priorities">
    <h4>Identity models head-to-head with specialists</h4>
    <p>Treat face match and liveness as supporting checks, or plug in a provider.</p>
    <h4>A claims-processing platform</h4>
    <p>Sit next to insurer and TPA systems as the investigation layer.</p>
    <h4>Motor depth before a paying motor client</h4>
    <p>Keep motor on templates and document checks until a pilot proves demand.</p>
  </div>
  <h3>What's next</h3>
  <p>Every hypothesis goes to interviews: 2–3 per persona across at least two clients and two verticals, starting with the daily users — reviewers, managers, field and video executives — because they decide whether the product sticks.</p>
</section>
<div class="kriyam-section-heading"><h2>the Outcome</h2></div>
<div class="kriyam-outcome"><img alt="Kriyam mobile application screens" src="assets/images/app.webp" loading="lazy"></div>
<h3>Clients we worked for</h3>
<div class="kriyam-clients">
  <div><img alt="PNB MetLife" src="assets/images/pnb.webp" loading="lazy"></div>
  <div><img alt="Kotak Life" src="assets/images/kotak.webp" loading="lazy"></div>
  <div><img alt="Toyota Financial Services" src="assets/images/toyota.webp" loading="lazy"></div>
  <div><img alt="Edelweiss Life Insurance" src="assets/images/edel.webp" loading="lazy"></div>
</div>
<div class="kriyam-closing">
  <h3>And that's all I can reveal here!</h3>
  <p>The full story — and the complete research — is under NDA. Let's connect and I'll share what I can behind the scenes.</p>
  <div>
    <a href="#connect">Connect</a>
    <a href="https://kriyam.ai/" rel="noopener noreferrer" target="_blank">Visit application</a>
  </div>
</div>
`,
    facts: [
      ["Industry", "BFSI — Banking, Financial Services &amp; Insurance"],
      ["Timeline", "2023–2026<br>Research phase, Nov–Dec 2026"],
      ["Platform", "Web<br>Desktop app<br>Mobile app (iOS &amp; Android)"],
      ["My Role", "Product Designer"],
      ["Stakeholders", "BFSI &amp; NBFCs<br>Operations &amp; Compliance<br>Verification agencies"],
    ],
    team: [
      {
        name: "Shreyas R",
        role: "Product Manager",
      },
      {
        name: "Anusha Kundu",
        role: "Junior UI Designer",
      },
      {
        name: "Subhodip Bandopadhyay",
        role: "Lead Developer",
      },
      {
        name: "Asif Islam",
        role: "Senior Developer",
      },
      {
        name: "Soumik Maity",
        role: "Developer",
      },
      {
        name: "Sulagna Giri",
        role: "Developer",
      },
      {
        name: "Suman Mondal",
        role: "Quality Assurance Engineer",
      },
    ],
  },
  buseit: {
    heroImage: buseitHeroImage,
    title: "BUSEit.",
    body: '<div class="case-opening-media"><img alt="BUSEit app screens for AI search, store setup, and pricing" src="' + buseitHeroImage + '"/></div>\n<div class="buseit-intro">\n<div>\n<p>MVP · Zero to One</p>\n<p>Buy it. Use it. Sell it. — A trust-first resale marketplace designed to remove fraud, friction, and fear from second-hand commerce in India.</p>\n<a aria-disabled="true" href="#" tabindex="-1">View MVP Prototype <span>↗</span></a>\n</div>\n<div></div>\n</div>\n<div>\n</div>\n<section class="buseit-section">\n<p class="buseit-eyebrow">the problem</p>\n<h2>Resale in India has a trust crisis.</h2>\n<p>Platforms like OLX, Quikr, and Facebook Marketplace have unlocked a massive market for second-hand goods in India. But they\'ve also created a breeding ground for fraud. Fake listings. Stolen photos. Payment scams. Robbery during physical meetups.</p>\n<p>The process hasn\'t changed in years. A seller lists something. A buyer wants it. They either ship it blindly and hope for the best — or they physically meet up in a parking lot and hope nobody gets robbed. Neither option inspires confidence.</p>\n<p>What should be simple — "I have something I don\'t need, you want it" — becomes complicated, risky, and often abandoned altogether.</p>\n<div class="source-grid buseit-stats">\n<div>\n<div>4%+</div>\n<p>of marketplace revenue is lost to seller fraud and fraudulent listings on peer-to-peer platforms globally</p>\n<p>Source: Payoneer Marketplace Report</p>\n</div>\n<div>\n<div>750+</div>\n<p>crimes traced to a single OLX fraud network in India over just 18 months, exposing how organised the scams have become</p>\n<p>Source: The420.In, 2022</p>\n</div>\n<div>\n<div>3M+</div>\n<p>daily active users on OLX India — a scale that makes fraud prevention not optional, but existential</p>\n<p>Source: OLX India Engineering Blog</p>\n</div>\n</div>\n<p>Common fraud patterns on existing platforms</p>\n<div class="source-grid buseit-fraud">\n<div>\n<h3>Fake Listings with Stolen Photos</h3>\n<p>Fraudsters steal product images from real listings, post them at attractive prices, collect a "reservation deposit," and vanish. Buyers lose money before they\'ve even seen the product.</p>\n</div>\n<div>\n<h3>Courier &amp; Advance Payment Scams</h3>\n<p>Scammers use fake courier receipts to pressure buyers into paying delivery fees upfront. No product ever ships. The courier company doesn\'t exist.</p>\n</div>\n<div>\n<h3>Physical Meetup Robbery</h3>\n<p>OLX\'s own workaround — meet in person — created its own danger. Buyers carrying cash to inspect high-value items like phones or bikes became targets for robbery and assault.</p>\n</div>\n<div>\n<h3>Fake Payment Confirmations</h3>\n<p>Fraudulent buyers send forged payment screenshots to sellers, pressure them to ship first, then disappear. Sellers hand over the product and never see the money.</p>\n</div>\n</div>\n</section>\n<section class="buseit-section">\n<p class="buseit-eyebrow">the brief</p>\n<h2>Build the trust layer that resale was missing</h2>\n<p>The ask was clear: design a resale marketplace where neither buyers nor sellers have to trust a stranger — because the platform does the trusting for them. No physical meetups. No payment anxiety. No fake listings.</p>\n<p>The constraints were tight. Four weeks. One person handling both design and project management. No time for long iteration cycles — but no shortcuts on the thinking.</p>\n</section>\n<section class="buseit-section">\n<p class="buseit-eyebrow">research &amp; thinking</p>\n<h2>Every step mapped. Every edge case considered.</h2>\n<p>We started where all good design starts — with people. Not assumptions about people. Actual people. Two distinct types of personas, two entirely different relationships with resale.</p>\n<div class="buseit-research-step">\n<span>01</span>\n<div>\n<h3>User Personas — Buyer &amp; Seller</h3>\n<p>Sellers here aren\'t mass merchants. They\'re someone whose baby has outgrown a toy, someone upgrading their phone, someone clearing out a room. They\'re listing one product, maybe two. The flow needed to feel as simple as sending a WhatsApp message. Buyers, on the other hand, want assurance — they\'re looking for a deal, but not a gamble. Both personas shaped every design decision that followed.</p>\n<div aria-label="User personas — scroll horizontally" class="source-grid buseit-research-images" id="buseit-personas" tabindex="0">\n<div><img alt="Rohan Mehta – Seller Persona" src="assets/images/seller-11.webp"/></div>\n<div><img alt="Karan Singh – Buyer Persona" src="assets/images/buyer-2.webp"/></div>\n<div><img alt="Neha Sharma – Seller Persona" src="assets/images/seller-2.webp"/></div>\n<div><img alt="Ritu Malhotra – Buyer Persona" src="assets/images/buyer-3.webp"/></div>\n<div><img alt="Arjun Kapoor – Seller Persona" src="assets/images/seller-3.webp"/></div>\n<div><img alt="Meera Jain – Buyer Persona" src="assets/images/buyer-1.webp"/></div>\n</div><nav aria-label="Persona navigation" class="persona-controls"><button aria-controls="buseit-personas" aria-label="Previous persona" data-persona-step="-1" type="button"><img alt="" class="icon" src="assets/images/arrow-left.svg"/></button><button aria-controls="buseit-personas" aria-label="Next persona" data-persona-step="1" type="button"><img alt="" class="icon" src="assets/images/arrow-right.svg"/></button></nav>\n<div>\n</div>\n</div>\n</div>\n<div class="buseit-research-step">\n<span>02</span>\n<div>\n<h3>Full User Flow Mapping</h3>\n<p>We mapped every journey — seller onboarding, product listing, buyer search, purchase, internal verification, logistics handoff, post-delivery inspection, returns, refunds, edge cases. What happens if a seller cancels after verification? What if a buyer raises a dispute at hour 47? We designed for the exceptions before we designed for the happy path.</p>\n</div>\n</div>\n<div class="buseit-research-step">\n<span>03</span>\n<div>\n<h3>Hand Sketches &amp; Rough Wireframes</h3>\n<p>No low-fidelity digital wireframes. The time constraint was real, and the flow clarity was already there. We hand-sketched the critical screens, mapped the interactions, and moved fast into high-fidelity. Pragmatic — not lazy. The thinking happened on paper. The execution happened in Figma.</p>\n</div>\n</div>\n<div class="buseit-research-step">\n<span>04</span>\n<div>\n<h3>Brand Foundation — Colour, Type, Logo</h3>\n<p>Before touching product screens, we established the visual language. Colour palette, typography, logo — enough to make the product feel coherent and trustworthy without spending weeks on brand strategy. For a resale marketplace, visual trust signals matter. The brand needed to communicate reliability, not just aesthetics.</p>\n</div>\n</div>\n<div class="buseit-research-step">\n<span>05</span>\n<div>\n<h3>High-Fidelity Execution</h3>\n<p>Straight from brand foundation to high-fidelity screens. 70+ screens covering every user journey, every state, every edge case. Built to be handed off, not just presented.</p>\n</div>\n</div>\n<div class="buseit-research-step">\n<p>DigiLocker integration wasn\'t just a feature decision — it was the single move that solved the biggest design problem in the product: how do you trust a stranger on the internet?</p>\n<p>DigiLocker holds verified government documents for Indian citizens. By requiring seller verification through DigiLocker, we established real identity and real accountability — without building complex verification logic from scratch.</p>\n</div>\n</section>\n<section class="buseit-section">\n<p class="buseit-eyebrow">the design</p>\n<h2>The trust layer, designed screen by screen.</h2>\n<p>Every screen had one job: remove a reason to distrust. For sellers, that meant a listing flow that felt guided, not overwhelming. For buyers, it meant surfacing the safety mechanisms — verification badge, escrow status, inspection window — at every decision point.</p>\n<div>\n<div>70+</div>\n<div>Screens designed across all user journeys</div>\n<p>From seller onboarding to post-delivery resolution — every flow, every state, every edge case. Built to be shipped, not just demonstrated.</p>\n</div>\n<div class="source-grid buseit-flows">\n<div>\n<h3>Seller Onboarding &amp; DigiLocker Verification</h3>\n<p>Identity verification via government-issued documents. No fake sellers. No fake products. Real accountability from the first screen.</p>\n</div>\n<div>\n<h3>Product Listing Flow</h3>\n<p>Guided listing for non-technical sellers. Photos, condition, price range. Simple enough for someone listing their first and only product.</p>\n</div>\n<div>\n<h3>Buyer Search &amp; Discovery</h3>\n<p>Browse, filter, and find verified products. Every seller carries the BUSEit verification badge — proof someone from our team has seen it.</p>\n</div>\n<div>\n<h3>Purchase &amp; Escrow Flow</h3>\n<p>Buyer pays. Money holds in escrow. Nobody gets paid until the buyer confirms the product is what was promised. Trust built into the transaction itself.</p>\n</div>\n<div>\n<h3>Physical Verification (Internal)</h3>\n<p>Our team visits the seller, verifies the product against the listing. Condition check. Authenticity check. Only then does it move to the buyer.</p>\n</div>\n<div>\n<h3>48-Hour Inspection Window</h3>\n<p>Buyer gets 48 hours to inspect the product. If it doesn\'t match the listing — return it. Money goes back. Seller keeps accountability.</p>\n</div>\n<div>\n<h3>Returns &amp; Refund Flow</h3>\n<p>Structured return process. We collect, we refund, we close the loop. No he-said-she-said. No ghosting. Just a clear resolution path.</p>\n</div>\n<div>\n<h3>Logistics &amp; Order Tracking</h3>\n<p>Full visibility from pickup to delivery. Buyers always know where their product is. Sellers know when their money is coming.</p>\n</div>\n<div>\n<h3>Edge Cases &amp; Error States</h3>\n<p>Seller cancellations, failed verifications, payment disputes, late inspections. Every scenario designed — because real users don\'t always follow the happy path.</p>\n</div>\n</div>\n</section>\n<section class="buseit-section">\n<p class="buseit-eyebrow">features</p>\n<h2>What shipped. What\'s next. And why.</h2>\n<p>A good MVP isn\'t about building less. It\'s about building the right thing first. <strong>Version 1</strong> focused entirely on getting the trust mechanics right. Everything else was designed, thought through, and deliberately deferred.</p>\n<div class="source-grid buseit-features">\n<div>\n<h3>Version 1 — Shipped</h3>\n<ul>\n<li><span>▸</span><span>Seller onboarding with DigiLocker identity verification</span></li>\n<li><span>▸</span><span>Guided product listing (photos, condition, price range)</span></li>\n<li><span>▸</span><span>Buyer search, filtering, and discovery</span></li>\n<li><span>▸</span><span>Purchase flow with escrow payment protection</span></li>\n<li><span>▸</span><span>Physical product verification (internal team workflow)</span></li>\n<li><span>▸</span><span>48-hour buyer inspection window</span></li>\n<li><span>▸</span><span>Returns and structured refund process</span></li>\n<li><span>▸</span><span>Full logistics and order tracking</span></li>\n<li><span>▸</span><span>Edge cases, error states, and exception flows</span></li>\n</ul>\n</div>\n<div>\n<h3>Version 2 — Designed, Deferred</h3>\n<div>\n<p><strong>AI Image Verification</strong> — Reverse image search on every uploaded product photo to detect stolen images, recycled listings, and counterfeit products.</p>\n<p><strong>Multi-Platform Listing Sync</strong> — Sellers list once on BUSEit and push to other resale platforms simultaneously with a single toggle. Same caption, same photos, zero extra effort.</p>\n<p><strong>AI Predictive Pricing</strong> — Sellers set a price range and a time-to-sell deadline. The system reads market trends, suggests optimal pricing, and dynamically adjusts offers.</p>\n<p><strong>Community &amp; Bidding</strong> — Buyer and seller profiles, social discovery, and a bidding system for high-demand products where the highest bid in a set window wins.</p>\n</div>\n</div>\n</div>\n</section>\n<section class="buseit-section">\n<p class="buseit-eyebrow">key design decisions</p>\n<h2>The thinking behind the choices.</h2>\n<div>\n<div>\n<h3>Why skip low-fidelity wireframes?</h3>\n<p>With four weeks and one person handling design and project management, low-fidelity wireframes would have been a third iteration of the same thinking. The user flows were mapped. The sketches were done. The value wasn\'t in more lo-fi artifacts — it was in getting to high-fidelity fast enough to catch real visual and interaction problems. Speed was the constraint. Clarity was already there.</p>\n</div>\n<div>\n<h3>Why DigiLocker for seller verification?</h3>\n<p>Building a custom identity verification system would have taken time we didn\'t have and trust we hadn\'t yet earned. DigiLocker is a government-backed platform that Indian citizens already use and trust. By integrating it, we borrowed credibility from an established system rather than asking users to trust a new one. One integration solved the biggest trust bottleneck in the product.</p>\n</div>\n<div>\n<h3>Why make the escrow so explicit in the UI?</h3>\n<p>Most platforms bury their payment protection in terms and conditions nobody reads. We made the escrow status a visible, persistent UI element throughout the buyer\'s journey — because if users don\'t know their money is protected, the protection doesn\'t build trust. Visible safety mechanisms change behavior. They give buyers the confidence to complete a purchase they\'d otherwise abandon.</p>\n</div>\n<div>\n<h3>Why design V2 features in the MVP phase?</h3>\n<p>Features like AI image verification and predictive pricing weren\'t designed to ship in V1 — they were designed to stress-test the product architecture. If you only design for what you\'re shipping today, you paint yourself into corners that make V2 expensive to build. Thinking through the bidding system and multi-platform sync in advance meant the V1 information architecture could accommodate them without a full redesign later.</p>\n</div>\n</div>\n</section>\n<section class="buseit-section">\n<p class="buseit-eyebrow">learnings</p>\n<h2>What the process taught us.</h2>\n<p>BUSEit is currently in QC testing — not yet live with real users. The learnings here come from the design and internal testing phase. The most valuable insights didn\'t come from user data. They came from the moments where the design broke under its own logic.</p>\n<div class="source-grid buseit-learnings">\n<div>\n<div>01</div>\n<h3>Constraint is a design tool.</h3>\n<p>We could have added more seller options, more filter types, more customisation at every step. We didn\'t. The strongest decision we made repeatedly was choosing what to leave out. A listing flow with fewer fields isn\'t less capable — it\'s more usable for someone who\'s never sold anything online before.</p>\n</div>\n<div>\n<div>02</div>\n<h3>DigiLocker was the right call.</h3>\n<p>During design review, it became clear that building our own verification system would have introduced new trust problems while trying to solve existing ones. Leaning on an established, government-backed system meant users didn\'t have to trust BUSEit\'s verification process — they trusted something they already knew.</p>\n</div>\n<div>\n<div>03</div>\n<h3>Edge cases are the real product.</h3>\n<p>The 70+ screens didn\'t all feel essential at first. But mapping scenarios like "seller cancels after physical verification" or "buyer raises dispute at hour 47" revealed friction points that would have been catastrophic in the live product. The happy path is 20% of the design work. The other 80% is everything that can go wrong.</p>\n</div>\n<div>\n<div>04</div>\n<h3>48-hour window psychology.</h3>\n<p>In traditional resale, there\'s ambiguity around when a buyer actually commits. Making the inspection window explicit — visible, time-stamped, clearly communicated — changes the psychological contract between buyer and seller. The buyer gets to inspect before the seller gets paid. That\'s a fundamentally different transaction, not a feature.</p>\n</div>\n</div>\n</section>\n<div class="buseit-closing">\n<h3>This is the end...</h3>\n<p>See a little more? click the first button. Wanna know really really more, click the second one.</p>\n<div>\n<a href="https://www.behance.net/gallery/244488615/BUSEit-Reseller-Buyer-Marketplace" rel="noopener noreferrer" target="_blank">Behance Project</a>\n<a href="mailto:akashh306@outlook.com">Connect</a>\n</div>\n</div>\n',
    facts: [
      ["Industry", "C2C Marketplace / Resale Commerce"],
      ["Core constraint", "Speed with zero compromise on trust design"],
      ["Platform", "iOS &amp; Android (Mobile-first)"],
      ["Timeline", "4 Weeks"],
      ["Stage", "Zero to One MVP"],
      ["My role", "UI/UX Designer &amp; PM"],
    ],
  },
};
