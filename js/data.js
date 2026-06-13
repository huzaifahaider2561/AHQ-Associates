/* ════════════════════════════════════════════════════════════
   AHQ ASSOCIATES — SITE DATA
   Service details (for modals) + FAQ database
════════════════════════════════════════════════════════════ */

const SERVICES_DATA = {

  /* ───────── TAX & COMPLIANCE DIVISION ───────── */
  "income-tax": {
    icon: "fa-file-invoice-dollar",
    title: "Income Tax & Sales Tax",
    subtitle: "Tax Consultancy Services",
    overview: "We provide end-to-end Income Tax and Sales Tax consultancy for individuals, freelancers, and businesses — covering registration, return filing, planning, audits, and FBR compliance, so you stay fully compliant while minimizing your tax burden.",
    features: ["NTN & Sales Tax Registration","Annual Income Tax Return Filing","Monthly/Quarterly Sales Tax Returns","Tax Planning & Advisory","Withholding Tax Management","FBR Notice Response & Audit Support","Wealth Statement Preparation","Tax Refund Claims"],
    benefits: ["Avoid penalties with timely filings","Optimize tax liability legally","Dedicated consultant for your case","Year-round support, not just tax season"],
    process: ["Initial consultation & document review","Tax position analysis","Filing preparation & verification","Submission to FBR portal","Ongoing compliance monitoring"],
    deliverables: ["Filed tax returns with acknowledgment","Tax planning report","Compliance calendar","Year-end summary statement"]
  },

  "fbr-invoicing": {
    icon: "fa-receipt",
    title: "Digital Invoicing (FBR Integration)",
    subtitle: "Tax Consultancy Services",
    overview: "We help businesses integrate with FBR's Digital Invoicing / e-Invoicing system, ensuring real-time invoice reporting, configuration of POS & accounting systems, and full compliance with Pakistan's digital tax transparency regime.",
    features: ["FBR e-Invoicing Portal Integration","POS & ERP/Accounting Software Configuration","API Setup & Testing","Staff Training on Digital Invoicing","Invoice Format Compliance Review","Ongoing Technical Support","Sandbox to Production Migration","Compliance Monitoring & Reporting"],
    benefits: ["Avoid fines for non-compliance","Smooth transition to digital invoicing","Reduced manual reporting errors","Real-time FBR sync"],
    process: ["System & workflow assessment","Integration plan & API setup","Sandbox testing","Go-live with FBR production environment","Training & ongoing support"],
    deliverables: ["Fully configured e-Invoicing system","Integration documentation","Staff training session","Post-launch support package"]
  },

  "customs-secp": {
    icon: "fa-stamp",
    title: "Customs & SECP Consultancy",
    subtitle: "Corporate Compliance Services",
    overview: "From SECP company incorporation to customs clearance for imports and exports, our team manages the legal documentation and regulatory filings that keep your business compliant and your trade operations running smoothly.",
    features: ["SECP Company Incorporation","Annual SECP Filings & Returns","Import/Export Documentation","Customs Tariff Classification (HS Codes)","WeBOC & PSW Registration","Corporate Restructuring Filings","Director/Shareholder Changes","Regulatory Compliance Audits"],
    benefits: ["Hassle-free company registration","Avoid customs delays and penalties","Stay compliant with SECP deadlines","Single point of contact for all filings"],
    process: ["Document collection & verification","Application drafting & submission","Liaison with SECP / Customs authorities","Approval & certificate issuance","Ongoing annual compliance support"],
    deliverables: ["Incorporation certificate / filings receipt","Compliance checklist","Customs clearance documentation","Annual filing calendar"]
  },

  "business-consultancy": {
    icon: "fa-chart-line",
    title: "Business Consultancy",
    subtitle: "Business Advisory Services",
    overview: "Strategic advisory for startups and growing businesses — covering business structuring, financial planning, regulatory setup, and growth strategy, so you can make confident decisions backed by experienced consultants.",
    features: ["Business Structuring & Registration Advisory","Financial Planning & Budgeting","Feasibility Studies","Regulatory & Licensing Guidance","Process Improvement Consulting","Growth & Expansion Strategy","Risk Assessment","Vendor & Partnership Advisory"],
    benefits: ["Make informed strategic decisions","Reduce regulatory risk","Improve operational efficiency","Access to a multi-disciplinary advisory team"],
    process: ["Discovery & business assessment","Strategy development","Implementation roadmap","Execution support","Periodic reviews"],
    deliverables: ["Business assessment report","Strategic roadmap document","Implementation support","Quarterly review sessions"]
  },

  /* ───────── STUDY & TRAVEL ABROAD ───────── */
  "study-abroad": {
    icon: "fa-graduation-cap",
    title: "Study & Travel Abroad",
    subtitle: "Study & Travel Abroad (S&T) Division",
    overview: "Comprehensive guidance for students and travelers heading to the USA, Canada, UK, Europe, and Turkey — from university and course selection to visa applications, document preparation, and travel arrangements.",
    features: ["University & Course Selection","Admission Application Support","Student Visa Processing","Travel/Visit Visa Applications","Scholarship Guidance","IELTS/PTE Preparation Guidance","Document Attestation Support","Pre-Departure Briefing"],
    benefits: ["Personalized counseling for every student","Higher visa approval success rate","End-to-end support — no need for multiple agents","Trusted by hundreds of successful applicants"],
    process: ["Profile evaluation & country/university shortlisting","Application & document preparation","Visa application & interview preparation","Visa submission & tracking","Pre-departure orientation"],
    deliverables: ["University admission offer support","Completed visa application file","Document checklist & attestation guidance","Pre-departure briefing pack"]
  },

  /* ───────── SOFTWARE HOUSE DIVISION ───────── */
  "web-development": {
    icon: "fa-laptop-code",
    title: "Web Design & Development",
    subtitle: "Software House & Technology Solutions",
    overview: "We design and build fast, modern, SEO-friendly websites for corporates, businesses, schools, and e-commerce brands — combining clean design with solid engineering for a site that performs.",
    features: ["Corporate & Business Websites","Educational Websites","E-Commerce Websites","Landing Pages & Microsites","Portfolio Websites","Custom Web Applications","CMS Integration","SEO-Optimized Architecture"],
    benefits: ["Modern, mobile-first design","Fast load times & SEO best practices","Scalable codebase for future growth","Ongoing maintenance available"],
    process: ["Discovery & requirements gathering","UI/UX wireframing & design","Development & integration","Testing across devices","Launch & post-launch support"],
    deliverables: ["Fully functional responsive website","Source code & documentation","Hosting/deployment assistance","30-day post-launch support"]
  },

  "web-apps": {
    icon: "fa-layer-group",
    title: "Web Application Development",
    subtitle: "Software House & Technology Solutions",
    overview: "Custom web applications tailored to your business processes — including CRMs, school management systems, inventory platforms, SaaS products, and client portals built for reliability and scale.",
    features: ["Custom Business Applications","CRM Solutions","School Management Systems","Inventory Management Systems","SaaS Applications","Customer / Client Portals","Internal Business Systems","Role-Based Access Control"],
    benefits: ["Tailored exactly to your workflow","Secure, scalable architecture","Cloud-ready deployment","Dedicated technical support"],
    process: ["Requirements & workflow analysis","System architecture design","Agile development sprints","QA & user acceptance testing","Deployment & training"],
    deliverables: ["Deployed web application","Admin & user documentation","Source code ownership","Training session for your team"]
  },

  "ai-solutions": {
    icon: "fa-robot",
    title: "Artificial Intelligence Solutions",
    subtitle: "AI & Automation Division",
    overview: "From AI chatbots and assistants to machine learning models and generative AI integrations, our AI team builds practical solutions that automate workflows and unlock insights from your data.",
    features: ["AI Chatbots & Virtual Assistants","AI Agents & Workflow Automation","Machine Learning Models","Predictive Analytics","Computer Vision Applications","Natural Language Processing (NLP)","Generative AI Integrations","Business Process Automation"],
    benefits: ["Automate repetitive tasks and cut costs","Make data-driven decisions with predictive models","24/7 customer engagement via AI assistants","Custom-trained on your business data"],
    process: ["Use-case discovery & feasibility study","Data preparation & model selection","Development & training/integration","Testing & accuracy evaluation","Deployment & monitoring"],
    deliverables: ["Deployed AI solution","Model/training documentation","Integration with existing systems","Ongoing monitoring & support"]
  },

  "mobile-apps": {
    icon: "fa-mobile-screen-button",
    title: "Mobile App Development",
    subtitle: "Software House & Technology Solutions",
    overview: "Native and cross-platform mobile applications for Android and iOS — designed for performance, usability, and a seamless user experience across devices.",
    features: ["Android App Development","iOS App Development","Cross-Platform Apps (Flutter/React Native)","UI/UX for Mobile","API Integration","Push Notifications","App Store & Play Store Deployment","Maintenance & Updates"],
    benefits: ["Single codebase for multiple platforms (cost-effective)","Polished, app-store-ready quality","Seamless backend integration","Post-launch maintenance available"],
    process: ["Concept & wireframing","UI/UX design","App development & API integration","Testing on real devices","Store submission & launch"],
    deliverables: ["Published or ready-to-publish mobile app","Source code","App store assets","Maintenance plan options"]
  },

  "data-analytics": {
    icon: "fa-chart-pie",
    title: "Data Analytics & Business Intelligence",
    subtitle: "Software House & Technology Solutions",
    overview: "Turn raw data into actionable insights with Power BI dashboards, KPI tracking, forecasting models, and custom reporting systems built for decision-makers.",
    features: ["Power BI Dashboards","KPI Dashboards","Forecasting & Trend Analysis","Automated Reporting Systems","Data Visualization","Data Cleaning & Pipeline Setup","Sales & Financial Analytics","Custom Business Intelligence Tools"],
    benefits: ["Make decisions backed by real-time data","Save hours on manual reporting","Spot trends before they become problems","Dashboards tailored to your KPIs"],
    process: ["Data source assessment","Data modeling & pipeline setup","Dashboard design & development","Validation with stakeholders","Training & handover"],
    deliverables: ["Interactive dashboards","Automated reporting pipeline","Documentation & training","Ongoing support options"]
  },

  "cloud-digital": {
    icon: "fa-cloud",
    title: "Cloud & Digital Solutions",
    subtitle: "Software House & Technology Solutions",
    overview: "API development, database design, system integrations, and automation that connect your tools and streamline operations — laying the technical foundation for digital transformation.",
    features: ["API Development & Integration","Database Design & Optimization","Third-Party System Integration","Workflow Automation","Cloud Hosting & Deployment","Digital Transformation Consulting","Legacy System Modernization","Security Best Practices"],
    benefits: ["Connect disparate tools into one workflow","Scalable, secure infrastructure","Reduced manual data entry","Future-proof technical foundation"],
    process: ["Technical audit & requirements","Architecture & integration design","Development & deployment","Testing & security review","Documentation & handover"],
    deliverables: ["Deployed APIs/integrations","Database schema & documentation","Automation workflows","Deployment & security report"]
  },

  "ui-ux": {
    icon: "fa-pen-ruler",
    title: "UI/UX Design",
    subtitle: "Software House & Technology Solutions",
    overview: "User-centered interface and experience design — from wireframes and prototypes to polished, production-ready UI kits for web and mobile products.",
    features: ["User Interface (UI) Design","User Experience (UX) Design","Wireframing","Interactive Prototyping","Design Systems & UI Kits","Usability Review","Responsive Design","Accessibility-Focused Design"],
    benefits: ["Higher user engagement and retention","Consistent, professional brand experience","Faster development with ready-to-use design systems","Reduced costly redesigns later"],
    process: ["User & competitor research","Wireframes & user flows","High-fidelity UI design","Interactive prototype","Developer handoff"],
    deliverables: ["Complete UI design files (Figma)","Interactive prototype","Design system / style guide","Developer handoff documentation"]
  },

  "game-development": {
    icon: "fa-gamepad",
    title: "Game Development",
    subtitle: "Software House & Technology Solutions",
    overview: "2D and 3D game development for educational, mobile, and PC platforms — including playable prototypes for concept validation before full production.",
    features: ["2D Games","3D Games","Educational Games","Mobile Games","PC Games","Game Prototypes","Game UI/UX Design","Cross-Platform Builds"],
    benefits: ["Engaging, gamified learning or marketing tools","Rapid prototyping for concept testing","Custom mechanics built around your goals","Multi-platform delivery"],
    process: ["Concept & game design document","Prototype development","Art, sound & mechanics integration","Playtesting & refinement","Build & deployment"],
    deliverables: ["Playable game build","Source files & assets","Playtesting report","Deployment to chosen platform(s)"]
  },

  "blender-simulations": {
    icon: "fa-cube",
    title: "Blender & 3D Simulations",
    subtitle: "Software House & Technology Solutions",
    overview: "High-quality 3D modeling, product visualization, architectural walkthroughs, and interactive simulations created in Blender for marketing, education, and industrial use.",
    features: ["Blender 3D Modeling","Product Visualization","Architectural Visualization","Industrial Simulations","Educational Simulations","Interactive 3D Experiences","Rendering & Animation","3D Asset Optimization"],
    benefits: ["Showcase products/spaces before they exist","Engaging visuals for marketing and training","Custom simulations for technical training","High-quality renders for presentations"],
    process: ["Concept & reference gathering","3D modeling & texturing","Lighting, rendering & animation","Review & revisions","Final delivery in required format"],
    deliverables: ["3D models / renders / animations","Source Blender files","Optimized assets for web/app use","Revision rounds as agreed"]
  },

  "erp-coming-soon": {
    icon: "fa-cogs",
    title: "ERP Solutions",
    subtitle: "Coming Soon — Future Expansion",
    overview: "ERP development is part of our planned future expansion. We are building dedicated capability to deliver enterprise resource planning solutions covering finance, HR, inventory, and operations modules. Get in touch to register your interest and be notified at launch.",
    features: ["Finance & Accounting Module (Planned)","HR & Payroll Module (Planned)","Inventory & Procurement (Planned)","Sales & CRM Integration (Planned)","Custom Module Development (Planned)","Multi-Branch Support (Planned)"],
    benefits: ["Be among the first to access our ERP offering","Early consultation for your future requirements","Integration-ready with our existing Web App services"],
    process: ["Register your interest","Initial requirements discussion (when ready)","Early access notification","Pilot program invitation (selected clients)"],
    deliverables: ["Interest registration confirmation","Priority notification at launch","Free initial consultation when available"]
  }
};

/* ════════════════════════════════════════════════════════════
   FAQ DATABASE — Categorized
════════════════════════════════════════════════════════════ */
const FAQ_DATA = [

  /* ── STUDY ABROAD ───────────────────────────── */
  { cat: "study", q: "What countries do you specialize in for Study & Travel Abroad?", a: "We specialize in the USA, Canada, UK, Europe (Schengen countries), and Turkey — covering university admissions, student visas, and travel/visit visas for each destination." },
  { cat: "study", q: "How do I apply for a student visa through your services?", a: "We guide you through the entire process — from university selection to document preparation, application submission, and interview preparation — ensuring you meet every requirement for a successful outcome." },
  { cat: "study", q: "Do you provide scholarship guidance?", a: "Yes, we help identify scholarships and funding opportunities relevant to your chosen country and program, and assist with scholarship application requirements." },
  { cat: "study", q: "Can you help with university and course selection?", a: "Absolutely. Our counselors evaluate your academic background, budget, and career goals to recommend suitable universities and programs across our supported destinations." },
  { cat: "study", q: "Do you offer help with IELTS or PTE preparation?", a: "We provide guidance on test requirements for your target universities and can refer you to recommended preparation resources and practice materials for IELTS and PTE." },
  { cat: "study", q: "Do you assist with accommodation arrangements abroad?", a: "Yes, as part of our pre-departure services, we provide guidance on accommodation options near your university, including university housing and private rentals." },
  { cat: "study", q: "Do you offer both undergraduate and postgraduate study assistance?", a: "Yes, we assist with both undergraduate and postgraduate applications — helping you choose the right programs and complete every step of the admission and visa process." },
  { cat: "study", q: "Can you help with travel/visit visas, not just student visas?", a: "Yes, we process travel and visit visa applications for the USA, Canada, UK, Europe, and Turkey, including documentation and interview preparation." },
  { cat: "study", q: "How long does the visa application process usually take?", a: "Processing times vary by country and visa type — typically a few weeks to a couple of months. We provide a realistic timeline during your initial consultation based on your specific case." },
  { cat: "study", q: "What documents do I need for a student visa application?", a: "Common documents include academic transcripts, admission letter, passport, proof of funds, and language test scores. We provide a personalized checklist based on your destination country's requirements." },

  /* ── TAX CONSULTANCY ────────────────────────── */
  { cat: "tax", q: "What tax consultancy services do you offer?", a: "We offer Income Tax and Sales Tax consultancy including registration, return filing, tax planning, withholding tax management, and FBR audit support for individuals and businesses." },
  { cat: "tax", q: "How can you help with my Sales Tax and Income Tax filings?", a: "Our team handles end-to-end filing — collecting your documents, calculating liabilities, preparing returns, and submitting them through the FBR portal, while ensuring full compliance with current regulations." },
  { cat: "tax", q: "What is the process for getting tax registration (NTN)?", a: "We collect your CNIC, business details, and required documents, then complete your NTN/Sales Tax registration on the FBR IRIS portal — typically completed within a few business days." },
  { cat: "tax", q: "Can you help if I receive an FBR notice or audit?", a: "Yes, our consultants review the notice, prepare the necessary responses and supporting documentation, and represent your case throughout the audit process." },
  { cat: "tax", q: "Do you provide year-round tax support or only during filing season?", a: "We provide year-round support — including tax planning, advisory, and compliance monitoring — not just during the annual filing season." },
  { cat: "tax", q: "What is the process for getting tax compliance advice?", a: "You can contact us via phone, email, or our contact form to schedule a consultation. We'll review your situation and provide tailored advice on filings, planning, and compliance." },
  { cat: "tax", q: "Do you help with withholding tax matters?", a: "Yes, we assist businesses with withholding tax calculations, deductions, deposits, and statement filings to ensure full compliance." },
  { cat: "tax", q: "Can freelancers and small businesses use your tax services?", a: "Yes, our tax services are designed for individuals, freelancers, and businesses of all sizes — from first-time filers to established companies." },

  /* ── FBR INTEGRATION ─────────────────────────── */
  { cat: "fbr", q: "What is FBR Digital Invoicing / e-Invoicing?", a: "FBR Digital Invoicing is Pakistan's e-invoicing initiative requiring businesses to report sales invoices to FBR in real time. We help businesses set up, integrate, and remain compliant with this system." },
  { cat: "fbr", q: "How do you help with FBR e-invoicing integration?", a: "We assess your current POS/accounting system, configure the required API integration with FBR's e-invoicing portal, run sandbox testing, and migrate you to production with full training." },
  { cat: "fbr", q: "Is FBR digital invoicing mandatory for my business?", a: "Requirements depend on your business category and FBR's notified timelines. We assess your specific situation and advise on your compliance obligations and deadlines." },
  { cat: "fbr", q: "Do you provide training for staff on the new invoicing system?", a: "Yes, our integration package includes hands-on staff training so your team can confidently operate the new digital invoicing workflow." },
  { cat: "fbr", q: "What happens if my business doesn't comply with e-invoicing rules?", a: "Non-compliance can result in penalties under FBR regulations. We help you avoid this by ensuring a smooth, fully compliant integration before any deadlines." },
  { cat: "fbr", q: "Can you support ongoing technical issues after integration?", a: "Yes, we offer ongoing technical support to resolve any issues with your e-invoicing integration after go-live." },

  /* ── CUSTOMS & SECP ───────────────────────────── */
  { cat: "secp", q: "Can you assist with Customs-related issues for international trade?", a: "Yes, we manage import/export documentation, tariff classification (HS codes), and WeBOC/PSW registration to ensure smooth customs clearance for your trade operations." },
  { cat: "secp", q: "Do you help with SECP company registration?", a: "Yes, we handle full SECP incorporation — name reservation, document preparation, online filing, and certificate issuance for private limited companies and other business structures." },
  { cat: "secp", q: "What ongoing SECP compliance do companies need?", a: "Companies must file annual returns, maintain statutory registers, and report changes such as new directors or shareholders. We manage these filings to keep your company in good standing." },
  { cat: "secp", q: "Can you help register my business for import/export operations?", a: "Yes, we assist with WeBOC registration, PSW (Pakistan Single Window) onboarding, and all documentation required to begin import/export operations legally." },
  { cat: "secp", q: "How long does SECP company registration take?", a: "With complete documentation, SECP incorporation typically takes a few business days to a couple of weeks, depending on the company structure and SECP processing times." },
  { cat: "secp", q: "Do you assist with changes to company directors or shareholders?", a: "Yes, we prepare and file the necessary SECP forms for changes in directorship, shareholding, registered address, and other corporate changes." },

  /* ── SOFTWARE HOUSE ──────────────────────────── */
  { cat: "software", q: "What kind of websites can your Software House build?", a: "We build corporate websites, business websites, educational platforms, e-commerce stores, landing pages, portfolios, and fully custom web applications — all responsive and SEO-optimized." },
  { cat: "software", q: "Do you build custom web applications like CRMs or school management systems?", a: "Yes, we develop custom business applications including CRMs, school management systems, inventory management platforms, SaaS products, and client portals tailored to your workflow." },
  { cat: "software", q: "What AI solutions do you offer?", a: "We build AI chatbots and assistants, machine learning models, predictive analytics tools, computer vision applications, NLP solutions, generative AI integrations, and business process automation." },
  { cat: "software", q: "Can you build an AI chatbot for my business like the one on this site?", a: "Yes — this chatbot is an example of what we build. We can design a custom AI assistant trained on your company's information, integrated into your website or app." },
  { cat: "software", q: "Do you develop mobile apps for both Android and iOS?", a: "Yes, we build native Android and iOS apps as well as cross-platform apps using frameworks like Flutter and React Native, covering UI/UX, development, and app store deployment." },
  { cat: "software", q: "What is included in your Power BI / data analytics services?", a: "We build interactive Power BI dashboards, KPI tracking systems, forecasting models, and automated reporting pipelines that turn your raw data into actionable business insights." },
  { cat: "software", q: "Do you offer game development services?", a: "Yes, we develop 2D and 3D games for educational, mobile, and PC platforms, including playable prototypes for concept validation." },
  { cat: "software", q: "What is included in your Blender / 3D simulation services?", a: "We provide 3D modeling, product and architectural visualization, industrial and educational simulations, and interactive 3D experiences using Blender." },
  { cat: "software", q: "Do you provide UI/UX design as a standalone service?", a: "Yes, we offer UI/UX design, wireframing, and prototyping as standalone services, delivering design systems and developer-ready files for your in-house or outsourced development team." },
  { cat: "software", q: "Will ERP development be available in the future?", a: "Yes, ERP development is part of our planned future expansion. You can register your interest with us now to be notified when this service becomes available." },
  { cat: "software", q: "How do I get a quote for a software project?", a: "Click on any Software House service card on this page to view details and use the inquiry button, or contact us directly through the Contact section — we'll schedule a free consultation to scope your project." },

  /* ── CAREERS ──────────────────────────────────── */
  { cat: "careers", q: "Are you currently hiring or accepting internship applications?", a: "Yes! We regularly hire for full-time roles such as Tax Consultant, Corporate Compliance Officer, AI Engineer, Web App Developer, IT Officer, Educational Consultant, and Educational Document & Application Officer — plus internships across these areas. Visit our Careers page to apply." },
  { cat: "careers", q: "Who is eligible for an internship at AHQ Associates?", a: "Internships are open to fresh graduates and students currently in their 4th through 8th semester, depending on the role and department." },
  { cat: "careers", q: "What do I need to upload when applying for an internship?", a: "Internship applicants must upload their current academic transcript (PDF, DOC, or DOCX) along with their resume." },
  { cat: "careers", q: "What experience is required for full-time positions?", a: "Full-time roles typically require either a minimum of 3 months of relevant internship experience or equivalent professional experience in the field." },
  { cat: "careers", q: "How long does the hiring process take?", a: "After you submit your application, our HR team reviews it and reaches out to shortlisted candidates for an interview, typically within 1–2 weeks." },

  /* ── COMPANY / GENERAL ───────────────────────── */
  { cat: "general", q: "Where is AHQ Associates located?", a: "Our office is at Suite No 202, Plot No. A-15, Gulshan-e-Iqbal, Block 13-A, Karachi, Pakistan." },
  { cat: "general", q: "What business divisions does AHQ Associates operate?", a: "We operate across five divisions: Study & Travel Abroad, Software House & Technology Solutions (including AI & Automation), Tax Consultancy, Corporate Compliance Services (Customs & SECP), and Business Consultancy." },
  { cat: "general", q: "How can I contact AHQ Associates?", a: "For Taxes, Customs & SECP matters call +92 321 2011183 or email mzhhuz@yahoo.com. For Study & Travel Abroad and Software House inquiries, call +92 334 6267740 or email huzaifahaider2561@gmail.com." },
  { cat: "general", q: "How long does it take to get a consultation?", a: "Consultations can typically be scheduled within 1–2 business days of your inquiry, whether for tax, study abroad, or software services." },
];
