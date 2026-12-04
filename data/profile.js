/**
 * Central Portfolio Configuration for Sreedivya R S
 * -------------------------------------------------
 * Edit this file to update any text, publications, courses,
 * experience, or links without touching the HTML or layout code.
 */

window.PORTFOLIO_DATA = {
  meta: {
    title: "Sreedivya R S — Assistant Professor in Information Technology",
    description:
      "Academic portfolio of Sreedivya R S, Assistant Professor in Information Technology at Government Engineering College, Barton Hill. Teaching, research in Computer Vision, Deep Learning, Networks, and Cloud Security.",
    url: "https://sreedivyars-bh.github.io/",
    author: "Sreedivya R S",
  },

  profile: {
    name: "Sreedivya R S",
    shortName: "Sreedivya R S",
    role: "Assistant Professor in Information Technology",
    department: "Department of Information Technology",
    institution: "Government Engineering College, Barton Hill",
    location: "Thiruvananthapuram, Kerala, India",
    photo: "assets/photo.jpg",
    photoAlt: "Portrait of Sreedivya R S, Assistant Professor in Information Technology",
    email: "sreedivya.rs@gecbh.ac.in",
    membership: "ISTE (Indian Society for Technical Education)",
    experienceYears: "19+ Years",
    serviceStart: "August 2005",
    headline: "Making complex computing clear, practical, and engaging.",
    subheadline:
      "Assistant Professor in Information Technology at Government Engineering College, Barton Hill—bridging foundational computer science, hands-on mentorship, and applied research in Computer Vision and Network Security.",
    introduction: [
      "Hello, I am an Assistant Professor in the Department of Information Technology at Government Engineering College, Barton Hill. I am passionate about teaching and helping students understand technical concepts through simple and practical examples.",
      "With over 19 years in technical education, I focus on making learning interactive and engaging—guiding students from core programming and theory of computation to modern applications in machine learning, data analytics, and secure networked systems.",
    ],
    interests: [
      "Reading",
      "Cooking",
      "Traveling",
      "Watching Performing Arts",
      "Cricket",
    ],
  },

  links: [
    {
      label: "Google Scholar",
      url: "https://scholar.google.com/citations?user=cymg8jEAAAAJ&hl=en",
      handle: "Citations & Papers",
      icon: "scholar",
    },
    {
      label: "ResearchGate",
      url: "https://www.researchgate.net/profile/Sreedivya-R-S",
      handle: "Sreedivya-R-S",
      icon: "researchgate",
    },
    {
      label: "GitHub",
      url: "https://github.com/sreedivyars-bh",
      handle: "@sreedivyars-bh",
      icon: "github",
    },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/sree-divya-7861b021b",
      handle: "Sree Divya",
      icon: "linkedin",
    },
  ],

  skillGroups: [
    {
      category: "Pedagogy & Academic Leadership",
      description:
        "Designing student-centered learning experiences that turn abstract theory into intuitive, practical understanding.",
      items: [
        "Teaching & Student Mentoring",
        "Curriculum Planning",
        "Effective Student Coordination",
        "Interactive Teaching Methods",
        "Academic Writing & Research Guidance",
      ],
    },
    {
      category: "AI, Vision & Data Science",
      description:
        "Exploring intelligent systems, affective computing, and pattern recognition across visual and physiological signals.",
      items: [
        "Computer Vision",
        "Machine Learning",
        "Deep Learning",
        "Data Analytics",
        "Facial Expression & Multimodal AI",
      ],
    },
    {
      category: "Systems, Networks & Theory",
      description:
        "Core computer science foundations spanning secure communication protocols, cloud infrastructure, and formal computation.",
      items: [
        "Computer Networks & Security",
        "Cloud Computing",
        "Cryptography & Steganography",
        "Programming (C, OOP)",
        "Theory of Computation",
      ],
    },
  ],

  coursesTaught: [
    "Theory of Computation",
    "Computer Networks",
    "Database Designing",
    "Object Oriented Techniques",
    "C Programming",
    "Computer Graphics",
    "Computer Hardware Design",
    "Computer Organisation",
    "Internet Technology",
    "Software Project Management",
    "Cryptography",
    "Internetworking",
  ],

  featuredResearch: [
    {
      year: "2025",
      venue: "4th Int. Conf. on Advances in Computing, Communication, Embedded & Secure Systems (ACCESS)",
      title: "Multimodal Emotion Classification in Virtual Reality",
      subtitle: "An RMS-Optimized RNN Approach using ECG, GSR, and Eye-Tracking Signals",
      problem:
        "Single-modality emotion recognition often struggles with noise and limited context inside immersive Virtual Reality environments.",
      approach:
        "Evaluated a Recurrent Neural Network optimized with RMSprop over synchronized physiological signals—ECG, Galvanic Skin Response (GSR), and eye-tracking data.",
      contribution:
        "Co-authored and presented the multimodal classification framework for affective computing in VR.",
      tags: ["Deep Learning", "RNN", "Affective Computing", "VR"],
      link: "https://scholar.google.com/citations?user=cymg8jEAAAAJ&hl=en",
      linkLabel: "View on Google Scholar",
    },
    {
      year: "2025",
      venue: "Emerging Technologies for Intelligent Systems (ETIS)",
      title: "FER-Based Emotion-Informed Gender Classification",
      subtitle: "Integrating Facial Expression Recognition into Demographic Feature Learning",
      problem:
        "Facial expression variations can distort standard visual feature extractors used in automated gender classification.",
      approach:
        "Investigated an emotion-informed pipeline that leverages Facial Expression Recognition (FER) representations to stabilize and inform gender classification.",
      contribution:
        "Co-authored and presented the methodology and experimental findings at ETIS 2025.",
      tags: ["Computer Vision", "FER", "Deep Learning"],
      link: "https://scholar.google.com/citations?user=cymg8jEAAAAJ&hl=en",
      linkLabel: "View on Google Scholar",
    },
    {
      year: "2023",
      venue: "9th IEEE Int. Conf. on Smart Computing & Communications (ICSCC), Kochi",
      title: "A Glance on Various Image Denoising Techniques",
      subtitle: "Comparative Analysis of Noise Reduction Pipelines for Visual Computing",
      problem:
        "Sensor and transmission noise degrade downstream computer vision tasks such as segmentation, feature extraction, and recognition.",
      approach:
        "Conducted a structured comparative survey of classical filtering and modern learning-based image denoising methods.",
      contribution:
        "Co-authored and published in IEEE ICSCC 2023 (pp. 30–35) as a reference for selecting denoising strategies.",
      tags: ["Image Processing", "Computer Vision", "IEEE"],
      link: "https://doi.org/10.1109/ICSCC59169.2023.10335073",
      linkLabel: "DOI: 10.1109/ICSCC59169.2023.10335073",
    },
    {
      year: "2022",
      venue: "ACM ICVGIP '22 · IIIT Gandhinagar",
      title: "FERA-Net: Emotion Classifier Using Attention Mechanism",
      subtitle: "Attention-Guided Facial Expression Recognition",
      problem:
        "Subtle facial muscle cues carry decisive emotional information that uniform convolutional pooling can overlook.",
      approach:
        "Designed and evaluated FERA-Net, augmenting a facial expression network with an attention mechanism to focus on salient facial regions.",
      contribution:
        "Co-authored and published in the Proceedings of the 13th Indian Conference on Computer Vision, Graphics and Image Processing (Article 15, pp. 1–7).",
      tags: ["Attention Mechanism", "Computer Vision", "ACM"],
      link: "https://doi.org/10.1145/3571600.3571616",
      linkLabel: "DOI: 10.1145/3571600.3571616",
    },
  ],

  publications: [
    // Journal Publications
    {
      type: "journal",
      year: "2018",
      title: "Message And File Transferring Using Key Exchange Protocol Over Secure Network Communication",
      venue: "International Journal of Computer Sciences and Engineering (NGIST '18, NSS College of Engineering, Palakkad)",
      url: "https://www.researchgate.net/profile/Sreedivya-R-S",
    },
    {
      type: "journal",
      year: "2017",
      title: "A survey on data access control mechanisms in cloud",
      venue: "International Journal of Advanced Research Trends in Engineering and Technology, Vol. 4, Special Issue 6",
      url: "https://www.researchgate.net/profile/Sreedivya-R-S",
    },
    {
      type: "journal",
      year: "2017",
      title: "A survey – various methods of data leak detection in network",
      venue: "International Journal of Advanced Research Trends in Engineering and Technology, Vol. 4, Special Issue 6",
      url: "https://www.researchgate.net/profile/Sreedivya-R-S",
    },
    // Conference Papers
    {
      type: "conference",
      year: "2025",
      title: "Multimodal Emotion Classification in Virtual Reality: An RMS-Optimized RNN Approach using ECG, GSR, and Eye-Tracking Signals",
      venue: "2025 4th International Conference on Advances in Computing, Communication, Embedded and Secure Systems (ACCESS)",
      url: "https://scholar.google.com/citations?user=cymg8jEAAAAJ&hl=en",
    },
    {
      type: "conference",
      year: "2025",
      title: "FER-Based Emotion-Informed Gender Classification",
      venue: "2025 Emerging Technologies for Intelligent Systems (ETIS)",
      url: "https://scholar.google.com/citations?user=cymg8jEAAAAJ&hl=en",
    },
    {
      type: "conference",
      year: "2023",
      title: "A Glance On Various Image Denoising Techniques",
      venue: "2023 9th International Conference on Smart Computing and Communications (ICSCC), Kochi, pp. 30–35",
      url: "https://doi.org/10.1109/ICSCC59169.2023.10335073",
    },
    {
      type: "conference",
      year: "2022",
      title: "FERA-Net: An emotion classifier from facial expressions using FER-net with attention mechanism",
      venue: "Proceedings of the 13th Indian Conference on Computer Vision, Graphics and Image Processing (ICVGIP '22), ACM, Article 15, 1–7",
      url: "https://doi.org/10.1145/3571600.3571616",
    },
    {
      type: "conference",
      year: "2018",
      title: "Survey on detection and prevention of worm hole attack in wireless mobile ad-hoc networks",
      venue: "National Conference on Recent Trends in Computing and Communication, Adi Shankara Institute of Engineering and Technology",
      url: "https://www.researchgate.net/profile/Sreedivya-R-S",
    },
    {
      type: "conference",
      year: "2018",
      title: "A survey on authenticated key and file exchange protocol for secure network communication",
      venue: "National Conference on Recent Advancements in Computing and Information Science, NSS College of Engineering, Palakkad",
      url: "https://www.researchgate.net/profile/Sreedivya-R-S",
    },
    {
      type: "conference",
      year: "2017",
      title: "Cryptography- steganography network communication",
      venue: "IEEE International Conference on Power, Control, Signals and Instrumentation Engineering, Saveetha Engineering College, Chennai",
      url: "https://www.researchgate.net/profile/Sreedivya-R-S",
    },
    {
      type: "conference",
      year: "2013",
      title: "Online Intrusion Alert Aggregation Using Genetic Algorithm in HIDS",
      venue: "International Conference on Communication and Computing Technologies (ICCCT '13), Immanuel Arasar J J College of Engineering, Nattalam",
      url: "https://www.researchgate.net/profile/Sreedivya-R-S",
    },
  ],

  experience: [
    {
      period: "2015 – Present",
      role: "Assistant Professor in Information Technology",
      organization: "Technical Education Department, Govt. of Kerala (GEC Barton Hill)",
      summary:
        "Teaching undergraduate and postgraduate IT courses, mentoring student projects, coordinating academic activities, and conducting research in Computer Vision, Machine Learning, and Network Security.",
    },
    {
      period: "3.5 Years",
      role: "Lab Faculty",
      organization: "Govt. Engineering College Idukki & Govt. Engineering College Barton Hill, Kerala",
      summary:
        "Guided hands-on laboratory sessions, practical programming exercises, and hardware/networking experiments for engineering students.",
    },
    {
      period: "6 Years",
      role: "Senior Lecturer in Information Technology",
      organization: "Muslim Association College of Engineering, Trivandrum",
      summary:
        "Delivered core Information Technology coursework, supervised student seminars and mini-projects, and supported department curriculum delivery.",
    },
  ],

  education: [
    {
      degree: "Ph.D. (Pursuing)",
      field: "Information Technology / Computer Vision & AI",
      institution: "Doctoral Research in Progress",
      year: "Ongoing",
    },
    {
      degree: "M.Tech in Computer Science / IT (CIT)",
      field: "Computer & Information Technology",
      institution: "M.S. University, Tirunelveli",
      year: "2010 – 2012",
    },
    {
      degree: "B.Tech in Information Technology",
      field: "Information Technology",
      institution: "LBS Institute of Technology for Women, Poojapura (Kerala University)",
      year: "2001 – 2005",
    },
  ],

  workshops: [
    "Orientation Program for Technical Teachers — NITTTR, Chennai",
    "Effective Teaching and Classroom Management",
    "Communication Skill Development",
    "Online Workshop on Research Methodologies",
    "Project Management",
    "Secure IT User Training",
    "Advanced Linux Server Administration",
    "Research Directions in Cryptography",
    "Web Application Development using Java Technology",
    "Faculty Development Program (FDP)",
    "Data Acquisition and Processing",
    "Cloud Computing and Big Data Analytics",
    "High Intensive Training on Preparation of IDP",
    "Timeless Leadership — Ignite the Spark in Your Heart",
    "Image Processing Using LabVIEW",
    "e-Procurement",
    "Ethical Hacking",
    "Linux Network Administration",
    "Research Paper Publication in Computer Networks and Wireless Communication",
    "Network Security",
    "Math for CS",
    "Capability Enhancement Program for Staff Advisors and HRD Cell Coordinators",
    "Mathematical Foundation on Logic and Combinatorics",
    "Open Source Tools for Research",
    "Recent Trends in Communication and Networking",
  ],
};
