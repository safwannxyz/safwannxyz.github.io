window.PORTFOLIO_DATA = {
  "profile": {
    "name": "Shaik Shah Ali Safwan",
    "displayName": "Safwan",
    "role": "MSc Artificial Intelligence student",
    "university": "Heriot-Watt University Dubai",
    "location": "Dubai, United Arab Emirates",
    "status": "Open to entry-level AI, ML and software roles in the UAE",
    "email": "safwannxyz@gmail.com",
    "linkedin": "https://www.linkedin.com/in/safwannxyz",
    "github": "https://github.com/safwannxyz",
    "siteUrl": "https://safwannxyz.github.io",
    "repoUrl": "https://github.com/safwannxyz/safwannxyz.github.io",
    "lastUpdated": "17 December 2026",
    "headline": "I build machine learning systems and check whether they work.",
    "summary": "MSc Artificial Intelligence student at Heriot-Watt University Dubai with a B.Tech in Computer Science and Engineering. I published a CNN-based text classification study in IJCRT and completed a multi-view computer vision project on embroidery defect detection. I am looking for an entry-level AI, machine learning or software role in the UAE where I can learn from a team and contribute to real products.",
    "approach": [
      "Baselines first: every model is compared with simpler models on the same split.",
      "Tests that can fail: paired McNemar tests and a leave-one-garment-out check showed the limits of my own results.",
      "One command: the pipeline regenerates features, metrics and report tables, so no number is copied by hand."
    ],
    "stats": [
      { "value": "1,080", "label": "images in my multi-view dataset" },
      { "value": "10", "label": "models compared on identical splits" },
      { "value": "1", "label": "IJCRT research publication" },
      { "value": "4", "label": "garments held out to test generalisation" }
    ]
  },
  "projects": [
    {
      "id": "embroidery",
      "title": "Multi-View Embroidery Defect Detection",
      "category": "Machine Learning",
      "period": "Sep 2026 to Dec 2026",
      "featured": true,
      "badge": "Heriot-Watt coursework, F21DL",
      "summary": "A pipeline that compares three camera views (0, 45 and 60 degrees) across 1,080 images of four embroidered garments, and benchmarks ten models on the same group-level split to test whether extra views actually help defect detection.",
      "bullets": [
        "Built the full pipeline: quality control on 1,080 images, feature extraction, group-level train, validation and test splits that keep each garment sample on one side, and a shortcut probe for lighting cues.",
        "Compared logistic regression, KNN, perceptron, naive Bayes, decision tree, random forest, gradient boosting, an MLP, a CNN and a VAE anomaly detector on identical splits.",
        "Adding the 45 degree view raised CNN accuracy from 0.642 to 0.896 on the same 67 test images (McNemar exact test, p = 0.002).",
        "A leave-one-garment-out check showed the models do not generalise to unseen garments yet. I report that as the main limitation."
      ],
      "stack": ["Python", "scikit-learn", "TensorFlow/Keras", "Computer Vision", "Statistical testing"],
      "links": [],
      "note": "Heriot-Watt coursework. Private repo; the full report and case study are available on request.",
      "resultsAnchor": true
    },
    {
      "id": "clientflow",
      "title": "ClientFlow AI",
      "category": "AI Automation",
      "period": "",
      "featured": false,
      "badge": "",
      "summary": "A group business automation and intelligence platform, built as an independent portfolio proof-of-concept: five approval-gated workflows for a group made of a law firm, a recruitment business, a marketing agency and e-commerce brands.",
      "bullets": [
        "Core in the Python standard library: SQLite schema with numbered migrations, a durable job queue with retries, backoff and a dead-letter path, an append-only audit log, redaction, roles and API tokens.",
        "Workflows: intake triage, KYC pack checker, contract clause review on the public CUAD corpus, CV triage with a rubric, a stalled-matter watchdog and campaign attribution.",
        "Every outbound artefact is an approval row and no send function exists anywhere in the codebase. Demo data is synthetic."
      ],
      "stack": ["Python", "SQLite", "scikit-learn", "Workflow automation", "Audit logging"],
      "links": [ { "label": "Repository", "url": "https://github.com/safwannxyz/clientflow-ai" } ],
      "note": ""
    },
    {
      "id": "crm",
      "title": "CRM Opportunity Tracker",
      "category": "Full Stack",
      "period": "",
      "featured": false,
      "badge": "",
      "summary": "A MERN stack application to manage sales opportunities, deployed live with JWT authentication and records owned per user.",
      "bullets": [
        "Users register, log in, and create, view, edit or delete their own opportunities.",
        "A dashboard lists all opportunities; only the creator can edit or delete a record.",
        "React front end on Vercel, API on Render, MongoDB Atlas for storage."
      ],
      "stack": ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "JWT"],
      "links": [
        { "label": "Live demo", "url": "https://crm-opportunity-tracker-five.vercel.app" },
        { "label": "Repository", "url": "https://github.com/safwannxyz/crm-opportunity-tracker" }
      ],
      "note": ""
    },
    {
      "id": "tripora",
      "title": "Tripora: Travel Planning Web Application",
      "category": "Full Stack",
      "period": "2025",
      "featured": false,
      "badge": "",
      "summary": "A full-stack travel planner built in a team during my Java internship: React front end, Spring Boot back end, JWT authentication and REST APIs on MySQL.",
      "bullets": [
        "Built REST APIs in Spring Boot and connected them to a React front end.",
        "Added JWT authentication for user accounts.",
        "Worked in a team using Git."
      ],
      "stack": ["Java", "Spring Boot", "React", "MySQL", "JWT", "REST APIs"],
      "links": [ { "label": "Repository", "url": "https://github.com/safwannxyz/Travel-Planner" } ],
      "note": ""
    },
    {
      "id": "fracture",
      "title": "Bone Fracture Recovery Prediction and Recommendation System",
      "category": "Machine Learning",
      "period": "2024",
      "featured": false,
      "badge": "",
      "summary": "A machine learning model that predicts fracture recovery time, with a MongoDB-backed web interface that shows the prediction and recovery recommendations.",
      "bullets": [
        "Trained a machine learning model to predict fracture recovery time.",
        "Built a MongoDB-backed web interface in JavaScript to show predictions and recommendations."
      ],
      "stack": ["Python", "Machine Learning", "MongoDB", "JavaScript"],
      "links": [ { "label": "Repository", "url": "https://github.com/safwannxyz/Bone-fracture-recovery-system" } ],
      "note": ""
    },
    {
      "id": "extractor",
      "title": "CV Email Extractor",
      "category": "Data Automation",
      "period": "Dec 2026",
      "featured": false,
      "badge": "",
      "summary": "A small, auditable Python script that reads application emails and pulls out four fields: name, phone, role and visa status.",
      "bullets": [
        "Rules-first design: every field records which rule produced it, and a missing value is written as NOT_FOUND instead of guessed.",
        "Five adversarial sample emails cover a missing phone number, two roles in one email, a negated visa statement and signature-only details.",
        "Standard library only, with a Markdown and a CSV output table."
      ],
      "stack": ["Python", "Regular expressions", "Data extraction", "Testing"],
      "links": [ { "label": "Repository", "url": "https://github.com/safwannxyz/missan-cv-email-extractor" } ],
      "note": "Built for a Missan Group internship application task, December 2026."
    }
  ],
  "results": {
    "eyebrow": "Research and results",
    "title": "What the embroidery project actually found",
    "lead": "Every number below comes from the project's generated results tables. The interesting part is not the best score. It is how much the score depends on which garment the model is tested against.",
    "cards": [
      { "value": "1,080", "label": "images across 3 views" },
      { "value": "4", "label": "embroidered garments" },
      { "value": "35", "label": "sample x defect-type groups" },
      { "value": "p = 0.002", "label": "McNemar test, straight only vs straight + 45 CNN" }
    ],
    "chartA": {
      "id": "chartAcc",
      "title": "CNN accuracy by camera view",
      "subtitle": "Same 67 test images, paired comparison. The 45 degree view lifts accuracy from 64.2% to 89.6%.",
      "labels": ["Straight only", "Straight + 45", "Straight + 60"],
      "values": [0.642, 0.896, 0.806],
      "highlight": [1],
      "baseline": 0
    },
    "chartB": {
      "id": "chartGen",
      "title": "Leave-one-garment-out accuracy",
      "subtitle": "Holding out a whole garment the model never saw, compared with the group split on the same four garments.",
      "labels": ["Group split", "Held-out sample 1", "Held-out sample 2", "Held-out sample 3", "Held-out sample 4"],
      "values": [0.778, 0.682, 0.979, 0.825, 0.500],
      "highlight": [0],
      "warn": [4]
    },
    "takeaway": "Extra views help on the paired test set, but accuracy swings from 0.50 to 0.98 when a whole garment is held out. The models do not generalise to unseen garments yet, so garment-independent validation is the next step.",
    "publication": {
      "title": "News Classification Using Convolutional Neural Networks (CNN)",
      "venue": "International Journal of Creative Research Thoughts (IJCRT), Vol. 11, Issue 12",
      "date": "December 2023",
      "summary": "Applied a CNN to classify news text and published the study.",
      "link": { "label": "Read the paper (PDF)", "url": "https://ijcrt.org/papers/IJCRT2312175.pdf" }
    }
  },
  "skills": {
    "groups": [
      { "name": "Languages", "items": ["Python", "Java", "JavaScript", "SQL"] },
      { "name": "ML and Data", "items": ["scikit-learn", "TensorFlow/Keras", "CNNs", "classification", "clustering", "model evaluation", "data preprocessing", "NLP"] },
      { "name": "Backend and Web", "items": ["Spring Boot", "REST APIs", "JWT authentication", "React.js", "HTML5", "CSS3", "Flask"] },
      { "name": "Databases and Tools", "items": ["MySQL", "MongoDB", "Git", "GitHub", "Postman", "Maven", "VS Code", "Jupyter Notebook"] }
    ],
    "note": "Matches my CV. Nothing added.",
    "learning": ["Deep learning with PyTorch", "NLP", "LLMs", "RAG pipelines", "AI agents"],
    "learningNote": "Studying now, not yet claimed as skills."
  },
  "experience": {
    "work": [
      {
        "title": "Full Stack Java Developer Intern",
        "org": "AI Variant, Hyderabad, India",
        "period": "Aug 2025 to Dec 2025",
        "bullets": [
          "Completed structured training in Java, Spring Boot, React.js, MySQL and MongoDB.",
          "Built a travel planner application in a team using REST APIs and Git."
        ]
      },
      {
        "title": "Python and IoT Intern",
        "org": "MakeSkilled, Hyderabad, India",
        "period": "Apr 2023 to Jun 2023",
        "bullets": [
          "Built a Python-based water level monitoring system with overflow alerts.",
          "Helped test and debug sensor-based applications."
        ]
      }
    ],
    "education": [
      { "title": "MSc Artificial Intelligence", "org": "Heriot-Watt University, Dubai", "period": "2026 to 2027", "note": "In progress" },
      { "title": "B.Tech, Computer Science and Engineering", "org": "Brindavan Institute of Technology and Science, India", "period": "2021 to 2024", "note": "CGPA 7.44/10" },
      { "title": "Diploma, Mechanical Engineering", "org": "Brindavan Institute of Technology and Science, India", "period": "2018 to 2021", "note": "65.02%" }
    ],
    "awards": [
      { "title": "Third place, Amazon Experience Hackathon 2026 (Amazon Weave)", "org": "Abu Dhabi, UAE", "period": "2026", "note": "" },
      { "title": "Full Stack Java Development Certification", "org": "ExcelR Solutions", "period": "", "note": "" },
      { "title": "AI and Machine Learning Mastery Workshop", "org": "BITS Pilani, Hyderabad", "period": "April 2025", "note": "" }
    ]
  }
};
