export const featuredProjects = [
  {
    title: "MERLIN",
    subtitle: "Medical Emergency Routing and Live Intelligence Network",
    category: "Healthcare AI / Emergency Response Simulation",
    status: "In progress / advanced prototype",
    why:
      "Emergency response in rural and remote areas needs faster, safer, and more informed dispatch decisions.",
    description:
      "MERLIN is a healthcare AI simulation project for emergency dispatch, severity prediction, routing, and resource decision support. It explores how rural and remote emergency response can be improved using simulation, ML-style logic, optimization, and safety rules.",
    tech: [
      "Python",
      "pandas",
      "NumPy",
      "ML-style logic",
      "PuLP",
      "Simulation",
      "Routing",
      "Optimization",
      "Matplotlib",
      "Seaborn",
    ],
    highlights: [
      "Built around rural/remote emergency response challenges in Canada.",
      "Includes severity modeling, travel-time prediction, dispatch logic, simulation, safety validation, and result visualizations.",
      "Presented responsibly as a simulation and research-support tool, not a live clinical system.",
    ],
    links: [{ label: "GitHub", href: "https://github.com/rajasatyavardhan/merlin-dispatch" }],
    evidence: ["GitHub repo", "Python modules", "Simulation results", "Result figures", "README"],
    roles: ["AI Developer", "ML Developer", "Python Developer", "Data/AI Analyst"],
    imageLabel: "Add MERLIN dashboard, route map, or result figure",
    accent: "from-sky-500 to-violet-500",
    visualType: "merlin",
    proofImages: [
      "/proof/merlin/response_time_comparison.png",
      "/proof/merlin/severity_heatmap.png",
      "/proof/merlin/survival_comparison.png",
    ],
  },
  {
    title: "AR Glasses AI Assistant",
    subtitle: "Humber Capstone",
    category: "Multimodal AI / Augmented Reality",
    status: "Advanced prototype / capstone project",
    why:
      "Hands-free AI can help users understand the world around them through voice, vision, and contextual responses.",
    description:
      "Designed an AI assistant concept for Brilliant Labs Frame AR glasses using voice input, image understanding, and LLM-generated responses. The system explores hands-free multimodal interaction for real-world awareness, accessibility, and smart assistance.",
    tech: [
      "Python",
      "Flutter",
      "Whisper",
      "OpenAI Vision",
      "ChatGPT",
      "Google Vision/Gemini",
      "Backend API design",
      "AR hardware",
    ],
    highlights: [
      "Combines speech, vision, and LLM workflows into one AR assistant architecture.",
      "Focused on real-time user interaction through audio, camera, and display feedback.",
      "Includes capstone report, presentation, architecture flow, and demo video assets.",
    ],
    links: [],
    evidence: ["Capstone report", "Presentation", "Architecture flow", "Demo video assets"],
    roles: ["AI Developer", "ML Developer", "Python Developer", "Software Developer"],
    imageLabel: "Add AR glasses demo frame or architecture screenshot",
    accent: "from-indigo-500 to-fuchsia-500",
    visualType: "ar",
    proofImages: [
      "/proof/ar-glasses/ar-glasses-architecture.jpg",
      "/proof/ar-glasses/ar-glasses-ui.jpg",
      "/proof/ar-glasses/ar-glasses-demo.jpg",
    ],
  },
  {
    title: "Predicting Flight Delays at Scale",
    subtitle: "Big-data ML pipeline",
    category: "Big Data ML / Cloud Analytics",
    status: "Completed academic project",
    why:
      "Flight delays affect passengers, airlines, airports, and business operations. Prediction can support better planning.",
    description:
      "Built a large-scale flight delay prediction pipeline using more than 60 million U.S. flight records. The project combines PySpark, cloud data processing, neural-network prediction, Elasticsearch, and Kibana dashboards for operational analytics.",
    tech: [
      "PySpark",
      "Random Forest",
      "Neural networks",
      "GCP VM",
      "Logstash",
      "Elasticsearch",
      "Kibana",
      "Python",
      "pandas",
      "matplotlib",
    ],
    highlights: [
      "Processed 60M+ records and demonstrated big-data volume, velocity, variety, veracity, and value.",
      "Reported academic project metrics: accuracy around 99.27%, F1 around 99.28%, and ROC-AUC around 99.79%.",
      "Created dashboards and reports for business decision-making.",
    ],
    links: [],
    note: "Reported academic project metrics, not production-level validation.",
    evidence: ["Notebook", "Report", "Dashboard screenshots", "Metrics output", "Presentation"],
    roles: ["Data/AI Analyst", "ML Developer", "Python Developer", "Software Developer"],
    imageLabel: "Add Kibana dashboard or pipeline architecture screenshot",
    accent: "from-cyan-500 to-blue-600",
    visualType: "flight",
    proofImages: ["/proof/flight-delay/KB1.png", "/proof/flight-delay/KB2.png", "/proof/flight-delay/KB3.png"],
  },
  {
    title: "Sign Language Recognition System",
    subtitle: "VIT B.Tech Capstone",
    category: "Computer Vision / Deep Learning / Accessibility AI",
    status: "Completed capstone / summary evidence",
    why:
      "Accessibility-focused AI can help translate visual gestures into more understandable communication signals.",
    description:
      "Developed a video-based sign language recognition prototype using CNN/RNN/LSTM concepts and InceptionV3 transfer-learning ideas for gesture interpretation. This project represents Raja's B.Tech capstone foundation in computer vision and deep learning.",
    tech: ["Python", "TensorFlow/Keras", "CNN", "RNN/LSTM", "InceptionV3 concepts", "Computer vision", "Gesture recognition"],
    highlights: [
      "Focused on sequential gesture patterns rather than only static image classification.",
      "Explored model architecture experimentation for accessibility-focused AI.",
      "Shown as a concise capstone summary until corrected public report/code evidence is added.",
    ],
    links: [],
    note: "Presented as summary evidence for now; no public PDF link is shown until corrected assets are ready.",
    evidence: ["Capstone summary", "Screenshots to add", "Report/code evidence to verify"],
    roles: ["AI Developer", "ML Developer", "Python Developer", "Software Developer"],
    imageLabel: "Add gesture recognition screenshots or corrected report evidence",
    accent: "from-violet-500 to-blue-500",
    visualType: "sign",
  },
  {
    title: "Visitor Monitoring & Smart Door System",
    subtitle: "Sheridan IoT Capstone",
    category: "IoT / Embedded Automation / Smart Access",
    status: "Completed Sheridan capstone",
    why:
      "Smart access systems connect software to real-world sensors, movement, monitoring, and simple automated decisions.",
    description:
      "Designed an IoT smart access prototype using ESP32 microcontrollers and ultrasonic sensors for visitor monitoring and gate-control functionality. The system connects sensor input, remote dashboard monitoring, threshold alerts, and simple physical automation.",
    tech: ["ESP32", "Ultrasonic sensors", "Servo motor", "Blynk IoT", "Arduino C/C++", "Wi-Fi", "IoT dashboard"],
    highlights: [
      "Counts visitors entering and leaving using paired ultrasonic sensor logic.",
      "Connects ESP32 data to Blynk for real-time remote monitoring and alerts.",
      "Links software, sensors, and physical-world automation in one working prototype.",
    ],
    links: [],
    evidence: ["Project report", "Arduino sketch", "Presentation", "Prototype screenshots", "Demo video"],
    roles: ["Software Developer", "Applied AI Developer", "Python Developer", "Data/AI Analyst"],
    imageLabel: "Add smart door prototype, Blynk dashboard, or gate animation",
    accent: "from-emerald-500 to-sky-500",
    visualType: "smartdoor",
  },
  {
    title: "The Dansvilla Studio",
    subtitle: "Website & Growth Automation",
    category: "Real Client Website / Business Automation / Lead Generation",
    status: "Live solo-built project",
    why:
      "Small businesses need websites that do more than look good: clear information, trust, mobile UX, and lead capture.",
    description:
      "Solo-built a live website and lead workflow for The Dansvilla Studio, an Ottawa dance studio, in about 15 focused hours across 15 days. The site handles class schedules, pricing, inquiry forms, studio rentals, WhatsApp handoff, SEO basics, and mobile-friendly business presentation.",
    tech: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript/React-style frontend",
      "Vercel",
      "GitHub",
      "WhatsApp integration",
      "Form workflow",
      "SEO basics",
    ],
    highlights: [
      "Built independently from business requirements and frequent feedback.",
      "Created class schedule, pricing, registration, rental, reviews, gallery, and contact sections.",
      "Form submits the enquiry and continues into WhatsApp for faster lead response.",
    ],
    links: [
      { label: "Live Site", href: "https://www.thedansvillastudio.com/" },
      { label: "GitHub", href: "https://github.com/rajasatyavardhan/thedansvillastudio" },
    ],
    evidence: ["Live site", "GitHub repo", "Form workflow", "Mobile UX", "SEO basics"],
    roles: ["Software Developer", "Applied AI Developer", "Python Developer", "Data/AI Analyst"],
    imageLabel: "Add live site home page, mobile view, or form flow screenshot",
    accent: "from-amber-400 to-fuchsia-500",
    visualType: "dansvilla",
    proofImages: [
      "/proof/dansvilla/preview.jpg",
      "/proof/dansvilla/hero-dance.jpg",
      "/proof/dansvilla/dansvilla-neon-sign.jpg",
    ],
  },
];

export const labs = [
  {
    title: "Synthetic Chest X-ray Augmentation with GANs",
    category: "Medical AI Research / Generative AI",
    status: "Completed research project",
    description:
      "Trained a GAN-based pipeline to generate synthetic chest X-ray images for imbalanced medical datasets. The project explores dataset augmentation for diagnostic AI while clearly requiring clinical validation before real-world use.",
    tech: ["Python", "PyTorch", "torchvision", "DCGAN/cDCGAN", "COVIDx CXR-2", "SSIM", "PSNR", "FID-lite"],
    highlights: [
      "Strong medical AI and generative AI research theme.",
      "Evaluated generated images using SSIM, PSNR, and FID-style metrics.",
      "Useful supporting project for healthcare AI conversations.",
    ],
    evidence: ["Notebook", "Report", "Generated image grid", "Metric charts"],
    roles: ["AI Developer", "ML Developer", "Data/AI Analyst"],
    imageLabel: "Add real-vs-synthetic X-ray comparison",
  },
  {
    title: "Telugu-English Hate Speech Detection",
    category: "NLP / Social Media Safety",
    status: "Completed report; code evidence still needed",
    description:
      "Developed an NLP project for detecting hate or abusive speech in Telugu-English code-mixed social media text. The project focuses on multilingual preprocessing, feature extraction, and supervised classification for online safety.",
    tech: ["NLP", "n-grams", "ML classifiers", "Manual dataset", "CSV dataset"],
    highlights: [
      "Distinctive regional-language NLP project.",
      "Focused on code-mixed Telugu-English social media content.",
      "Relevant to trust, safety, moderation, and responsible AI.",
    ],
    evidence: ["Report", "Slides", "Dataset sample", "Code needed"],
    roles: ["AI Developer", "ML Developer", "Python Developer", "Data/AI Analyst"],
    imageLabel: "Add preprocessing flow or model result screenshot",
  },
  {
    title: "Food Delivery Offer Prediction",
    category: "Data Analytics / Classification",
    status: "Completed academic project",
    description:
      "Built a classification workflow to predict promotional offer categories for food delivery items. The project demonstrates data cleaning, EDA, feature preprocessing, and comparison of classification models.",
    tech: ["Python", "pandas", "NumPy", "scikit-learn", "Logistic Regression", "SVM", "seaborn", "matplotlib"],
    highlights: [
      "Business analytics framing with classification workflows.",
      "Includes EDA, preprocessing, and model comparison.",
      "Best as supporting proof for data analyst and Python roles.",
    ],
    evidence: ["Notebook", "Report", "EDA charts", "Confusion matrix"],
    roles: ["Data/AI Analyst", "Python Developer", "ML Developer"],
    imageLabel: "Add EDA or confusion matrix screenshot",
  },
  {
    title: "Wine Quality / Cultivar ML Lab",
    category: "ML Lab / Classification",
    status: "Completed lab",
    description:
      "Built machine learning models to classify or evaluate wine quality using physicochemical features. The project demonstrates standard ML preprocessing, model training, evaluation, and hyperparameter tuning.",
    tech: ["Python", "pandas", "NumPy", "TensorFlow/Keras", "scikit-learn", "Random Forest", "GridSearchCV", "seaborn"],
    highlights: [
      "Core ML workflow: data prep, training, evaluation, tuning.",
      "Useful lab evidence for fundamentals.",
      "Positioned as breadth, not a headline project.",
    ],
    evidence: ["Notebook", "Dataset citation", "Metrics", "Tuning output"],
    roles: ["ML Developer", "Python Developer", "Data/AI Analyst"],
    imageLabel: "Add model evaluation or feature chart",
  },
  {
    title: "Yelp Sentiment Analysis",
    category: "NLP / Deep Learning",
    status: "Completed academic project",
    description:
      "Compared LSTM and DistilBERT models for classifying Yelp reviews into positive, neutral, and negative sentiment. The project demonstrates text preprocessing, sequence modeling, transformer fine-tuning, and classification evaluation.",
    tech: ["Python", "TensorFlow/Keras", "PyTorch", "Hugging Face", "DistilBERT", "LSTM", "pandas", "scikit-learn"],
    highlights: [
      "Benchmarked an LSTM baseline against a transformer-based DistilBERT model.",
      "DistilBERT showed stronger reported project performance at about 73.4% accuracy and 73.6% F1.",
      "Includes confusion matrices, classification reports, training outputs, report, and slides.",
    ],
    evidence: ["Notebook", "Report", "Model comparison", "Confusion matrix", "Slides"],
    roles: ["AI Developer", "ML Developer", "Python Developer", "Data/AI Analyst"],
    imageLabel: "Add confusion matrix or model comparison chart",
    visualType: "nlp",
  },
  {
    title: "Smart Attendance with Face Recognition + Blink Liveness",
    category: "Computer Vision / Biometrics",
    status: "Completed prototype",
    description:
      "Built a computer vision attendance prototype that combines face recognition with blink-based liveness detection. The system is designed to reduce simple photo-spoofing risk by checking whether a recognized face appears live.",
    tech: ["Python", "OpenCV", "DeepFace", "MediaPipe", "dlib", "Kaggle LFW", "CSV logging"],
    highlights: [
      "Combines identity recognition and anti-spoofing logic.",
      "Uses facial landmarks and eye aspect ratio for blink detection.",
      "Demonstrates applied computer vision for attendance and access-control workflows.",
    ],
    evidence: ["Notebook", "Report", "Recognition output", "Liveness logic", "Dataset workflow"],
    roles: ["AI Developer", "ML Developer", "Python Developer", "Software Developer"],
    imageLabel: "Add face recognition or blink detection screenshot",
    visualType: "vision",
  },
];

export const prototype = {
  title: "FrontMate AI",
  subtitle: "Restaurant AI Call Assistant",
  category: "Conversational AI / Business Automation",
  status: "Prototype / in progress",
  description:
    "FrontMate AI is a prototype AI assistant concept for restaurant pickup calls. It is designed to capture customer details, understand order items, suggest menu options, confirm pickup orders, and hand off to staff when needed.",
  tech: [
    "AI assistant design",
    "Lovable",
    "Workflow automation",
    "Restaurant operations",
    "Order-taking logic",
    "Customer service automation",
  ],
  highlights: [
    "Based on real restaurant operations and missed-call/order-capture problems.",
    "Demonstrates conversational AI product thinking.",
    "Presented clearly as a prototype, not a finished production system.",
  ],
  links: [{ label: "Prototype", href: "https://flavor-front-ai.lovable.app" }],
  evidence: ["Lovable prototype screenshot", "Call-flow concept", "Conversation script needed"],
  roles: ["Applied AI Developer", "AI Developer", "Software Developer", "Python Developer"],
  imageLabel: "Add call flow, prototype screen, or sample conversation",
  visualType: "frontmate",
  proofImages: ["/proof/frontmate/frontmate-home.png"],
};


export const clientProjects = [
  { ...featuredProjects.find(project => project.title === "The Dansvilla Studio"), subtitle: "Dance studio website & enquiry workflow", publication: "Live website", description: "Built the live Dansvilla Studio website, bringing class schedules, pricing, rentals, event information, and guided enquiries together in a mobile-friendly experience. Visitors can continue their enquiry through WhatsApp.", note: "Live website and enquiry workflow. Enquiry and revenue improvements have not been measured." },
  ...[
  {
    "title": "Telodynamic Solutions",
    "subtitle": "Nuclear medicine business website",
    "category": "Client Website / Healthcare Technology",
    "status": "Live website",
    "publication": "Live website",
    "why": "Specialized engineering services need to be easy for prospective clients to understand and enquire about.",
    "description": "Developed the public website for Telodynamic Solutions, presenting nuclear medicine engineering support, remote handling, hot cell services, shielding, and products through clear service pages and enquiry routes.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript",
      "Responsive design",
      "Service-page structure"
    ],
    "highlights": [
      "Organized specialized services and products into a clear business website.",
      "Provided visible phone, email, and enquiry routes for prospective clients.",
      "Connected the site to a consistent creator identity without distracting from the client's brand."
    ],
    "links": [
      {
        "label": "Visit live website",
        "href": "https://telodynamic.com/"
      }
    ],
    "evidence": [
      "Live public website",
      "Service and product pages",
      "Contact page"
    ],
    "roles": [
      "Web Developer",
      "Software Developer",
      "Healthcare Technology"
    ],
    "note": "Website and business presentation work. No clinical software or measured lead-growth claims.",
    "visualType": "business"
  },
  {
    "title": "AI Driving School",
    "subtitle": "Hamilton & Burlington driving lessons website",
    "category": "Client Website / Local Business",
    "status": "Live website",
    "publication": "Live website",
    "why": "Learners need to understand lesson options, service areas, and how to contact an instructor quickly.",
    "description": "Built a responsive driving school website to organise lesson options, local service information, and enquiry calls to action.",
    "tech": [
      "Responsive web development",
      "Content structure",
      "Local SEO",
      "Website deployment"
    ],
    "highlights": [
      "Created local service pages for Hamilton and Burlington.",
      "Made package information and contact actions easier to find.",
      "Configured website ownership and search visibility tools; refinements continue."
    ],
    "links": [
      {
        "label": "Visit live website",
        "href": "https://www.ai-driving-school.com/"
      }
    ],
    "evidence": [
      "Live public website",
      "Responsive service pages",
      "Contact and enquiry routes"
    ],
    "roles": [
      "Web Developer",
      "Frontend Developer",
      "Digital Services"
    ],
    "note": "Live website; lead and conversion results have not been measured.",
    "visualType": "driving"
  },
  {
    "title": "G1 G2 Driving School",
    "subtitle": "Existing website maintenance & migration preparation",
    "category": "Client Website / Website Operations",
    "status": "Live website · maintenance",
    "publication": "Live website",
    "why": "A driving school needs reliable course, location and registration information, especially when its hosting is changing.",
    "description": "Contributed ongoing website maintenance, course and registration information updates, and hosting migration preparation for an existing driving school website.",
    "tech": [
      "Website maintenance",
      "Content management",
      "PHP hosting",
      "Database backup",
      "DNS planning"
    ],
    "highlights": [
      "Updated seasonal course and registration information.",
      "Worked with existing website and business workflows.",
      "Prepared hosting and database migration materials without claiming the live migration is complete."
    ],
    "links": [
      {
        "label": "Visit live website",
        "href": "https://g1-g2.com/"
      }
    ],
    "evidence": [
      "Live public website",
      "Course and registration pages"
    ],
    "roles": [
      "Web Developer",
      "Technical Support",
      "Website Operations"
    ],
    "note": "Maintenance and migration preparation for an existing site, not a claim of original development or completed live migration.",
    "visualType": "driving"
  },
  {
    "title": "The Cinema Costumes",
    "subtitle": "Costume rental website & catalogue",
    "category": "Client Website / Retail Catalogue",
    "status": "Deployed website · ongoing refinement",
    "publication": "Deployed website",
    "why": "A costume rental business needs an engaging way for families and event organisers to explore costume choices.",
    "description": "Developed a responsive, cinematic costume catalogue website with group and individual browsing, movement-driven presentation, and a WhatsApp enquiry route.",
    "tech": [
      "Responsive web development",
      "Catalogue navigation",
      "GitHub",
      "Cloudflare Pages",
      "WhatsApp integration"
    ],
    "highlights": [
      "Organised costume categories and individual catalogue views.",
      "Designed a theatrical visual experience for the retail catalogue.",
      "Deployed the website; design refinement and client feedback continue."
    ],
    "links": [
      {
        "label": "Visit deployed website",
        "href": "https://thecinema.pages.dev/"
      }
    ],
    "evidence": [
      "Deployed catalogue website",
      "Category navigation",
      "Enquiry route"
    ],
    "roles": [
      "Web Developer",
      "Frontend Developer",
      "Digital Services"
    ],
    "note": "Deployed project undergoing refinement; no claim of final client approval or measured commercial results.",
    "visualType": "cinema"
  }
]
];
