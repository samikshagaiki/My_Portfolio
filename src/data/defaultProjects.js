
export const defaultProjects = [
  {
    id: "connect-care",
    slug: "connect-care",
    title: "Connect Care",
    tagline:
      "A role-based mental-health support platform for more structured access to counselling.",
    shortDescription:
      "A platform for colleges and workplaces that brings together patient registration, counsellor assignment, mood tracking, assessments, journaling, and AI-assisted assessment reports.",
    category: "Full-Stack Application",
    role: "Full-Stack Developer",
    timeline: "Personal Project",
    status: "In Development",
    technologies: [
      "Next.js",
      "React",
      "Node.js",
      "MongoDB",
      "Mongoose",
      "NextAuth",
      "OpenAI API",
    ],
    image: "/projects/care-connect.jpg",
    liveUrl: null,
    githubUrl: null,
    featured: true,
    accentColor: "#AFC4D8",

    overview:
      "Connect Care is a mental-health support platform designed around the interaction between patients, counsellors, and administrators. Instead of treating counselling, mood tracking, and assessments as separate activities, the platform brings these workflows into one application.",

    motivation:
      "The project was motivated by the need for a more organized way for students and employees to access mental-health support. It explores how a digital platform can make it easier to connect with counsellors while providing tools for ongoing self-reflection and assessment.",

    problem:
      "Accessing counselling, maintaining personal mood records, and completing assessments can involve disconnected processes. A platform needs to support different user responsibilities while keeping each person's information and interactions appropriately scoped.",

    solution:
      "Build a role-based application with separate patient, counsellor, and administrator workflows. Patients can register, record moods, maintain journal entries, and complete assigned assessments. Counsellors can work with assigned patients and review their assessment responses. Administrative workflows support platform-level management.",

    workflow: [
      {
        title: "Account registration and access",
        description:
          "A patient can create an account and enter the platform. Counsellor and administrator access follows separate role-based workflows.",
      },
      {
        title: "Counsellor assignment",
        description:
          "The platform supports counsellor assignment so patient-counsellor interactions can be organized around an assigned relationship.",
      },
      {
        title: "Patient activity",
        description:
          "Patients can record moods, write journal entries, and complete assessments made available to them.",
      },
      {
        title: "Assessment review",
        description:
          "Submitted assessment responses are stored and made available to the assigned counsellor for review.",
      },
      {
        title: "AI-assisted reporting",
        description:
          "Assessment information can be used in an AI-assisted reporting workflow to help present the responses in a more structured form.",
      },
    ],

    features: [
      {
        title: "Role-Based Workflows",
        description:
          "Separate patient, counsellor, and administrator experiences with access based on user roles.",
      },
      {
        title: "Counsellor Assignment",
        description:
          "Supports the assignment of counsellors to patients to organize counselling-related interactions.",
      },
      {
        title: "Mood Tracking",
        description:
          "Allows patients to record moods and revisit their entries over time.",
      },
      {
        title: "Assessment Management",
        description:
          "Supports assessment assignments, patient responses, and counsellor review.",
      },
      {
        title: "AI-Assisted Reports",
        description:
          "Integrates the OpenAI API into the assessment-reporting workflow.",
      },
      {
        title: "Personal Journaling",
        description:
          "Provides patients with a space to write and maintain personal journal entries.",
      },
    ],

    implementation: {
      architecture:
        "The application uses the Next.js application structure for its frontend and server-side API functionality. Authentication is handled through NextAuth, while application records are stored in MongoDB Atlas and managed through Mongoose models.",
      components: [
        {
          name: "Frontend and application layer",
          detail:
            "Next.js and React provide the application interface and organize the patient, counsellor, and administrator experiences.",
        },
        {
          name: "API layer",
          detail:
            "Next.js API routes handle application operations and communication between the interface and the data layer.",
        },
        {
          name: "Authentication",
          detail:
            "NextAuth is used to manage authentication and support access to the application.",
        },
        {
          name: "Data layer",
          detail:
            "MongoDB Atlas stores application data, with Mongoose used to define and work with data models.",
        },
        {
          name: "AI integration",
          detail:
            "The OpenAI API is integrated into the assessment-reporting workflow.",
        },
      ],
      technologyDecisions: [
        {
          technology: "Next.js",
          reason:
            "Provides the React-based application structure and supports both interface development and API routes.",
        },
        {
          technology: "MongoDB with Mongoose",
          reason:
            "Provides document-oriented data storage and a model-based way to work with application records.",
        },
        {
          technology: "NextAuth",
          reason:
            "Provides an authentication layer for the application.",
        },
        {
          technology: "OpenAI API",
          reason:
            "Supports the AI-assisted assessment-reporting functionality.",
        },
      ],
    },

    results: [
      "Developed the core authentication and role-based application workflows.",
      "Implemented mood tracking and supporting patient activities.",
      "Built assessment assignment, response submission, and counsellor review functionality.",
      "Integrated an AI-assisted reporting workflow.",
    ],

    challenges: [],

    learnings:
      "This project has helped me understand how to organize a multi-role application, connect frontend workflows with API routes, structure MongoDB models, manage authentication, and integrate an external AI service. It has also highlighted the importance of designing application workflows around different user responsibilities.",

    futureScope: [
      "Continue improving the assessment and reporting workflow.",
      "Refine the counsellor and patient experience as the platform develops.",
      "Expand testing and validation across the different user roles.",
    ],
  },

  {
    id: "emotion-drift",
    slug: "emotion-drift",
    title: "Emotion Drift Detection",
    tagline:
      "Exploring temporal patterns in eye-related visual features for emotion classification.",
    shortDescription:
      "A computer-vision and deep-learning project that extracts eye-related features from visual data and processes frame sequences using a BiGRU-Transformer model for multi-class emotion classification.",
    category: "Machine Learning",
    role: "Machine Learning Developer",
    timeline: "Academic Project",
    status: "Academic Project",
    technologies: [
      "Python",
      "PyTorch",
      "OpenCV",
      "MediaPipe",
      "BiGRU",
      "Transformer",
      "NumPy",
    ],
    image: "/projects/emotion-drift.jpg",
    liveUrl: null,
    githubUrl: null,
    featured: true,
    accentColor: "#D7C9DF",

    overview:
      "Emotion Drift Detection explores how eye-related visual signals can be processed over time to classify emotional states. Rather than treating each frame as an isolated input, the project works with sequences of extracted features and uses a combination of recurrent and Transformer-based layers to learn temporal patterns.",

    motivation:
      "Visual signals can contain subtle changes across consecutive frames. This project explores whether eye-related measurements and their temporal patterns can contribute to multi-class emotion recognition.",

    problem:
      "A single image or frame may not capture how visual features change over time. Recognizing patterns across consecutive frames requires a representation that preserves temporal information.",

    solution:
      "Create a feature-extraction and sequence-learning pipeline. Eye-related features are extracted from visual input, grouped into fixed-length sequences, and passed to a BiGRU-Transformer model for classification.",

    workflow: [
      {
        title: "Visual input",
        description:
          "The pipeline works with visual data that is processed frame by frame.",
      },
      {
        title: "Feature extraction",
        description:
          "OpenCV and MediaPipe are used in the visual-processing pipeline to obtain eye-related information, including eye aspect ratio, gaze-related features, and blink-related patterns.",
      },
      {
        title: "Sequence preparation",
        description:
          "Extracted features are grouped into sequences of 30 frames so the model can work with temporal information.",
      },
      {
        title: "Temporal learning",
        description:
          "The prepared sequences are passed through a model combining Bidirectional GRU layers and Transformer encoder layers.",
      },
      {
        title: "Emotion classification",
        description:
          "The model works on an eight-class emotion classification task.",
      },
    ],

    features: [
      {
        title: "Eye-Related Feature Extraction",
        description:
          "Uses eye aspect ratio, gaze-related information, and blink-related patterns as input features.",
      },
      {
        title: "Temporal Sequence Preparation",
        description:
          "Groups extracted features into 30-frame sequences to retain information across consecutive frames.",
      },
      {
        title: "BiGRU-Based Learning",
        description:
          "Uses bidirectional recurrent layers to learn patterns from sequential input.",
      },
      {
        title: "Transformer-Based Learning",
        description:
          "Combines Transformer encoder layers with recurrent learning to process temporal relationships.",
      },
      {
        title: "Eight-Class Classification",
        description:
          "Works with neutral, happy, sad, angry, surprise, fear, disgust, and contempt categories.",
      },
    ],

    implementation: {
      architecture:
        "The project follows a computer-vision and sequence-learning pipeline. OpenCV and MediaPipe are used for visual feature extraction. The extracted features are organized into 30-frame sequences and processed using a BiGRU-Transformer model implemented with PyTorch.",
      components: [
        {
          name: "Visual processing",
          detail:
            "OpenCV and MediaPipe support the processing of visual input and extraction of eye-related features.",
        },
        {
          name: "Feature representation",
          detail:
            "Eye-related measurements, including eye aspect ratio, gaze-related information, and blink patterns, form the feature representation.",
        },
        {
          name: "Sequence construction",
          detail:
            "Features are grouped into 30-frame sequences to represent changes across time.",
        },
        {
          name: "Deep-learning model",
          detail:
            "A combination of Bidirectional GRU and Transformer encoder layers is used for sequence-based classification.",
        },
        {
          name: "Classification",
          detail:
            "The model predicts one of the eight emotion categories used in the project.",
        },
      ],
      technologyDecisions: [
        {
          technology: "OpenCV",
          reason:
            "Used as part of the visual data-processing pipeline.",
        },
        {
          technology: "MediaPipe",
          reason:
            "Supports the extraction of visual landmarks and eye-related information.",
        },
        {
          technology: "PyTorch",
          reason:
            "Provides the framework for implementing and training the deep-learning model.",
        },
        {
          technology: "BiGRU and Transformer",
          reason:
            "Combines recurrent sequence learning with attention-based processing of temporal features.",
        },
      ],
    },

    results: [
      "Developed a visual feature-extraction and sequence-preparation pipeline.",
      "Prepared 30-frame feature sequences for temporal learning.",
      "Implemented a BiGRU-Transformer approach for an eight-class classification task.",
    ],

    challenges: [],

    learnings:
      "The project strengthened my understanding of computer vision, feature engineering, sequential data, and deep-learning architectures. It also helped me understand why temporal information can matter when working with visual signals.",

    futureScope: [
      "Evaluate the model further across different data conditions.",
      "Study the effect of individual feature groups on classification.",
      "Explore additional approaches to temporal feature learning.",
    ],
  },

  {
    id: "bda-product-reviews",
    slug: "bda-product-reviews",
    title: "Product Review Analysis",
    tagline:
      "Storing and analysing a million product reviews with MongoDB and PySpark.",
    shortDescription:
      "A big-data and NoSQL project that combines MongoDB document storage, indexed queries, PySpark processing, and a Streamlit dashboard to explore product review and sentiment statistics.",
    category: "Big Data & NoSQL",
    role: "Developer",
    timeline: "Academic Project",
    status: "Completed Academic Project",
    technologies: [
      "MongoDB",
      "PySpark",
      "Apache Spark",
      "Python",
      "Docker",
      "Streamlit",
    ],
    image: "/projects/product-review.jpg",
    liveUrl: null,
    githubUrl: null,
    featured: true,
    accentColor: "#C5D3C0",

    overview:
      "Product Review Analysis is a big-data project focused on storing, processing, and exploring a large collection of product reviews. It combines MongoDB for document-oriented storage, PySpark for data processing, and Streamlit for presenting review and sentiment statistics.",

    motivation:
      "The project was built to gain practical experience with NoSQL databases and large-scale data processing, while understanding how stored review data can be queried and summarized.",

    problem:
      "A large collection of semi-structured product reviews needs a suitable storage structure and an efficient way to retrieve and analyse information. It should also be possible to explore the resulting statistics without manually inspecting individual records.",

    solution:
      "Build a workflow that stores product reviews in MongoDB, uses indexes on frequently queried fields, processes review data with PySpark, and presents analysis through a Streamlit dashboard.",

    workflow: [
      {
        title: "Review dataset",
        description:
          "The project uses a dataset containing one million product reviews.",
      },
      {
        title: "Document storage",
        description:
          "Review records are stored in MongoDB using a document-oriented structure.",
      },
      {
        title: "Indexing",
        description:
          "Indexes are created on product_id, rating, and user_id to support queries on these fields.",
      },
      {
        title: "Data processing",
        description:
          "PySpark is used to process the review data and generate sentiment summaries.",
      },
      {
        title: "Dashboard",
        description:
          "Streamlit presents the resulting review and sentiment statistics for exploration.",
      },
    ],

    features: [
      {
        title: "Large Review Dataset",
        description:
          "Works with a dataset containing one million product reviews.",
      },
      {
        title: "MongoDB Document Storage",
        description:
          "Stores review records in a document-oriented database.",
      },
      {
        title: "Database Indexing",
        description:
          "Creates indexes on product_id, rating, and user_id to support data retrieval.",
      },
      {
        title: "PySpark Processing",
        description:
          "Uses PySpark to process review data and generate summary information.",
      },
      {
        title: "Sentiment Summary",
        description:
          "Summarizes the processed reviews into positive, negative, and neutral categories.",
      },
      {
        title: "Streamlit Dashboard",
        description:
          "Presents the review analysis and sentiment statistics through a dashboard.",
      },
    ],

    implementation: {
      architecture:
        "The project combines a MongoDB storage layer with a PySpark processing workflow and a Streamlit dashboard. Docker is used as part of the project environment.",
      components: [
        {
          name: "Data storage",
          detail:
            "MongoDB stores the product review records as documents.",
        },
        {
          name: "Indexing",
          detail:
            "Indexes are created on product_id, rating, and user_id.",
        },
        {
          name: "Data processing",
          detail:
            "PySpark is used to process the review dataset and summarize sentiment categories.",
        },
        {
          name: "Visualization",
          detail:
            "Streamlit provides the interface for exploring the resulting statistics.",
        },
        {
          name: "Environment",
          detail:
            "Docker is included in the project technology stack.",
        },
      ],
      technologyDecisions: [
        {
          technology: "MongoDB",
          reason:
            "Provides document-oriented storage for semi-structured review records.",
        },
        {
          technology: "PySpark",
          reason:
            "Provides a data-processing framework for working with the large review dataset.",
        },
        {
          technology: "Streamlit",
          reason:
            "Makes it possible to present the processed statistics through a Python-based dashboard.",
        },
        {
          technology: "Docker",
          reason:
            "Used as part of the project environment.",
        },
      ],
    },

    metrics: [
      {
        label: "Total Reviews",
        value: "1,000,000",
        description: "Product reviews in the dataset",
      },
      {
        label: "Positive",
        value: "400,318",
        description: "Reviews classified as positive",
      },
      {
        label: "Negative",
        value: "400,668",
        description: "Reviews classified as negative",
      },
      {
        label: "Neutral",
        value: "199,014",
        description: "Reviews classified as neutral",
      },
    ],

    results: [
      "Stored and processed a dataset containing one million product reviews.",
      "Created indexes on product_id, rating, and user_id.",
      "Generated positive, negative, and neutral sentiment summaries.",
      "Presented the analysis through a Streamlit dashboard.",
    ],

    challenges: [],

    learnings:
      "This project helped me understand document-oriented data modelling, database indexing, data processing with PySpark, and presenting analytical results through a dashboard. It also gave me practical exposure to working with a large review dataset.",

    futureScope: [
      "Explore additional review-level analytical queries.",
      "Extend the dashboard with more ways to filter and compare review data.",
      "Evaluate query and processing performance under different workloads.",
    ],
  },

  {
    id: "eplq",
    slug: "eplq",
    title: "EPLQ",
    tagline:
      "Efficient Privacy-Preserving Location-Based Query.",
    shortDescription:
      "An internship project focused on privacy-aware location-based interaction, combining a web application, Firebase services, encryption-related functionality, and map integration.",
    category: "Internship Project",
    role: "Full-Stack Development Intern",
    timeline: "Unified Mentor • Jul–Oct 2026",
    status: "Internship Project",
    technologies: [
      "Next.js",
      "React",
      "Firebase",
      "CryptoJS",
      "Leaflet",
      "OpenStreetMap",
    ],
    image: "/projects/eplq.jpg",
    liveUrl: null,
    githubUrl: null,
    featured: true,
    accentColor: "#E8C9B8",

    overview:
      "EPLQ stands for Efficient Privacy-Preserving Location-Based Query. It was developed as part of my internship at Unified Mentor. The project explores the development of a location-based web application with privacy as an important consideration in how location-related interactions are handled.",

    motivation:
      "Location-based services are useful for finding and interacting with places, but location information can be sensitive. This project provided an opportunity to explore the relationship between map-based functionality and privacy-aware application development.",

    problem:
      "Location-based applications need to work with location information to provide useful functionality. Handling this information requires attention to how location-related data is used and protected.",

    solution:
      "Develop a web application that brings together map-based interaction and privacy-oriented functionality. The project uses a Next.js and React application, Firebase services, CryptoJS, and Leaflet with OpenStreetMap.",

    workflow: [
      {
        title: "Web application interface",
        description:
          "The application is built using Next.js and React to provide the user-facing experience.",
      },
      {
        title: "Location interaction",
        description:
          "Leaflet and OpenStreetMap provide the map-based interaction layer.",
      },
      {
        title: "Privacy-oriented functionality",
        description:
          "CryptoJS is included in the technology stack for encryption-related functionality.",
      },
      {
        title: "Application services",
        description:
          "Firebase is used as part of the application's supporting services.",
      },
    ],

    features: [
      {
        title: "Map-Based Interaction",
        description:
          "Uses Leaflet and OpenStreetMap to provide map-related functionality.",
      },
      {
        title: "Privacy-Oriented Approach",
        description:
          "Explores encryption-related functionality as part of a location-focused application.",
      },
      {
        title: "Web Application",
        description:
          "Uses Next.js and React for the application interface and structure.",
      },
      {
        title: "Firebase Integration",
        description:
          "Uses Firebase services as part of the application.",
      },
    ],

    implementation: {
      architecture:
        "The project uses a Next.js and React web application with Firebase services, CryptoJS-based encryption functionality, and Leaflet map integration with OpenStreetMap.",
      components: [
        {
          name: "Frontend",
          detail:
            "Next.js and React provide the web application structure and interface.",
        },
        {
          name: "Map integration",
          detail:
            "Leaflet and OpenStreetMap support map-based user interaction.",
        },
        {
          name: "Privacy-related functionality",
          detail:
            "CryptoJS is used for encryption-related functionality in the application.",
        },
        {
          name: "Application services",
          detail:
            "Firebase provides supporting application services.",
        },
      ],
      technologyDecisions: [
        {
          technology: "Next.js and React",
          reason:
            "Provide the structure and interface for the web application.",
        },
        {
          technology: "Leaflet and OpenStreetMap",
          reason:
            "Provide the map integration used for location-based interaction.",
        },
        {
          technology: "Firebase",
          reason:
            "Provides supporting services for the application.",
        },
        {
          technology: "CryptoJS",
          reason:
            "Provides encryption-related functionality used in the project.",
        },
      ],
    },

    results: [
      "Worked on a privacy-focused location-based application during the Unified Mentor internship.",
      "Gained practical exposure to map integration and Firebase services.",
      "Explored how encryption-related functionality can be incorporated into a location-oriented web application.",
    ],

    challenges: [],

    learnings:
      "The internship project helped me gain practical experience with web application development, map integration, Firebase, and privacy-oriented application concepts. It also encouraged me to consider data privacy as part of application design.",

    futureScope: [
      "Further document and validate the privacy-related query workflow.",
      "Expand testing of map-based interactions.",
      "Evaluate the application flow for different user scenarios.",
    ],
  },

  {
    id: "campus-collab",
    slug: "campus-collab",
    title: "CampusCollab",
    tagline:
      "A student collaboration platform built around skills, interests, and connections.",
    shortDescription:
      "An in-progress backend project using Java, Spring Boot, PostgreSQL, and JWT authentication. It currently focuses on registration, login, profile management, and skills-related functionality.",
    category: "Backend Development",
    role: "Backend Developer",
    timeline: "Personal Project • In Progress",
    status: "In Development",
    technologies: [
      "Java 17",
      "Spring Boot",
      "PostgreSQL",
      "JWT",
      "Docker Compose",
    ],
    image: "/projects/campus-collab.jpg",
    liveUrl: null,
    githubUrl: null,
    featured: true,
    accentColor: "#D8D0B8",

    overview:
      "CampusCollab is a student collaboration platform intended to help students connect through their skills and interests. The current development work focuses on building the backend foundation, including authentication, profile management, and skills-related functionality.",

    motivation:
      "Students often work on projects and explore different technical interests, but finding peers with complementary skills can be difficult. CampusCollab explores how a shared platform could make it easier to discover and connect with other students.",

    problem:
      "A collaboration platform needs a reliable foundation for user accounts, authentication, and profile information before students can discover one another and collaborate.",

    solution:
      "Build the backend using Java and Spring Boot, with PostgreSQL for relational persistence and JWT-based authentication. The initial implementation focuses on account registration, login, profile management, and skills-related functionality.",

    workflow: [
      {
        title: "User registration",
        description:
          "Users can register through the backend registration functionality.",
      },
      {
        title: "Authentication",
        description:
          "The login workflow uses JWT-based authentication.",
      },
      {
        title: "Profile management",
        description:
          "Authenticated users can work with their profile information.",
      },
      {
        title: "Skills management",
        description:
          "The backend includes functionality related to managing student skills.",
      },
    ],

    features: [
      {
        title: "User Registration",
        description:
          "Provides backend functionality for creating user accounts.",
      },
      {
        title: "Login and JWT Authentication",
        description:
          "Implements login and token-based authentication.",
      },
      {
        title: "Profile Management",
        description:
          "Supports management of student profile information.",
      },
      {
        title: "Skills Functionality",
        description:
          "Includes backend functionality for student skills.",
      },
      {
        title: "Input Validation",
        description:
          "Uses validation as part of the backend request-handling workflow.",
      },
    ],

    implementation: {
      architecture:
        "The current backend is built using Java 17 and Spring Boot. It exposes REST API functionality, uses JWT-based authentication, and persists application data in PostgreSQL. Docker Compose is used for the local database environment.",
      components: [
        {
          name: "Backend application",
          detail:
            "Java 17 and Spring Boot form the backend application foundation.",
        },
        {
          name: "REST APIs",
          detail:
            "The backend provides endpoints for registration, login, profile, and skills-related operations.",
        },
        {
          name: "Authentication",
          detail:
            "JWT-based authentication is used in the login and protected-request workflow.",
        },
        {
          name: "Database",
          detail:
            "PostgreSQL is used for relational data persistence.",
        },
        {
          name: "Local environment",
          detail:
            "Docker Compose is used to run the local database service.",
        },
      ],
      technologyDecisions: [
        {
          technology: "Java 17",
          reason:
            "Provides the programming language and runtime for the backend.",
        },
        {
          technology: "Spring Boot",
          reason:
            "Provides the framework for developing backend services and REST APIs.",
        },
        {
          technology: "PostgreSQL",
          reason:
            "Provides relational data storage for user and profile-related information.",
        },
        {
          technology: "JWT",
          reason:
            "Supports token-based authentication.",
        },
        {
          technology: "Docker Compose",
          reason:
            "Helps manage the local database environment.",
        },
      ],
    },

    results: [
      "Implemented initial user registration and login functionality.",
      "Added JWT-based authentication.",
      "Built initial profile and skills-related backend functionality.",
      "Added request validation and PostgreSQL persistence.",
    ],

    challenges: [],

    learnings:
      "CampusCollab is helping me strengthen my understanding of Java, Spring Boot, REST API development, JWT authentication, relational database design, and backend application structure. Since the project is still in progress, I am continuing to build and refine its functionality.",

    futureScope: [
      "Continue developing the backend functionality.",
      "Expand the student discovery and collaboration workflows.",
      "Develop and connect the frontend to the backend APIs.",
    ],
  },
];
