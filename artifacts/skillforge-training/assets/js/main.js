const courses = [
  { title: 'AI Courses', href: '/ai-courses/', summary: 'Explore AI fundamentals, machine learning, generative AI, and practical applications.', image: 'ai1.webp', imageAlt: 'Learner exploring AI alongside a robotic assistant', secondaryImage: 'aicourse1.jpg', secondaryImageAlt: 'AI and a humanoid robot connected through a global network' },
  { title: 'AI Training', href: '/ai-training/', summary: 'Understand AI concepts, tools, and implementation approaches for real-world applications.', image: 'ai2.webp', imageAlt: 'AI training and robotics in a technology workspace' },
  { title: 'Generative AI', href: '/generative-ai/', summary: 'Explore models and tools that generate text, images, code, and other content.', image: 'generative_ai.webp', imageAlt: 'Generative AI supporting creative and knowledge work' },
  { title: 'Agentic AI', href: '/agentic-ai-course/', summary: 'Learn how agents plan tasks, use tools, and coordinate multi-step workflows.', image: 'agentic_ai.jpg', imageAlt: 'Agentic AI robot illustration', secondaryImage: 'aicourse3.jpg', secondaryImageAlt: 'AI robot working with a connected data display' },
  { title: 'Data Science', href: '/data-science/', summary: 'Study Python, statistics, data analysis, and machine-learning fundamentals.', image: 'datascience.jpg', imageAlt: 'Data science workstation with code, charts, and data visualizations' },
  { title: 'Data Analytics', href: '/data-analytics/', summary: 'Explore SQL, spreadsheets, visualization, dashboards, and business insights.', image: 'aicosue4.jpg', imageAlt: 'Human and AI collaboration around a neural network' }
];

const coursePages = {
  'ai-courses': {
    title: 'AI Courses', intro: 'AI courses help you understand artificial intelligence fundamentals, explore machine learning and generative AI, and discover how intelligent technologies can solve real-world problems. Explore how AI systems process information, recognise patterns, generate content, and support different tasks.',
    topics: ['Artificial intelligence fundamentals', 'Machine learning', 'Deep learning', 'Natural language processing', 'Generative AI', 'Responsible AI'],
    modules: [
      { title: 'Introduction to Artificial Intelligence', description: 'Understand the fundamentals, categories, development, and common applications of AI.', topics: ['Introduction and evolution of artificial intelligence', 'Types of AI, terminology, and core concepts', 'Traditional software compared with AI systems', 'Common AI applications and limitations'] },
      { title: 'Data Fundamentals for AI', description: 'Explore how data is collected, prepared, and used to develop and evaluate AI systems.', topics: ['Structured and unstructured data', 'Data sources, collection, and preparation', 'Data quality, preprocessing, and missing values', 'Privacy and responsible data handling'] },
      { title: 'Machine Learning Fundamentals', description: 'Learn how machine-learning systems identify patterns and support predictions or classifications.', topics: ['Supervised and unsupervised learning', 'Classification and regression', 'Training, validation, and testing datasets', 'Model evaluation, use cases, and limitations'] },
      { title: 'Deep Learning and Neural Networks', description: 'Understand basic neural-network principles and their role in complex AI applications.', topics: ['Deep-learning fundamentals', 'Neurons, layers, and model parameters', 'How neural networks process information', 'Applications and model evaluation'] },
      { title: 'Natural Language Processing and Computer Vision', description: 'Explore how AI processes human language and interprets visual information.', topics: ['Text classification and sentiment analysis', 'Text summarisation and information extraction', 'Image classification and object detection', 'Language and vision applications'] },
      { title: 'Generative AI and Large Language Models', description: 'Learn how modern models generate and transform content.', topics: ['Generative AI and large language models', 'Text and content generation', 'Prompt design and context management', 'Hallucinations, verification, and output limits'] },
      { title: 'AI Tools and Real-World Applications', description: 'Explore tools that support tasks, business processes, analysis, and information management.', topics: ['AI-powered tools and practical use cases', 'Content, document, research, and data workflows', 'Selecting tools for specific needs', 'Evaluating outputs and maintaining human oversight'] },
      { title: 'Responsible AI and Practical Application', description: 'Bring the concepts together and consider how AI solutions should be evaluated.', topics: ['Ethics, bias, fairness, and privacy', 'Security, reliability, and output evaluation', 'Identifying suitable AI use cases', 'Project planning, documentation, and review'] }
    ]
  },
  'ai-training': {
    title: 'AI Training', intro: 'AI training helps you understand artificial intelligence, explore modern AI technologies, and develop practical skills for real-world applications. The right learning path depends on your current knowledge, career goals, and whether you want to focus on AI tools, technical development, or business applications.',
    topics: ['AI fundamentals', 'Machine learning', 'Deep learning', 'Generative AI', 'AI tools', 'Application development'],
    modules: [
      { title: 'Artificial Intelligence Fundamentals', description: 'Build a foundation in AI concepts, terminology, applications, and responsible use.', topics: ['AI evolution, categories, and terminology', 'AI systems compared with traditional software', 'Applications, limitations, and responsible use'] },
      { title: 'Data Fundamentals for Artificial Intelligence', description: 'Understand the role of data, data quality, and preparation in AI systems.', topics: ['Structured and unstructured data', 'Data sources, collection, and cleaning', 'Missing values, quality, privacy, and security'] },
      { title: 'Machine Learning Fundamentals', description: 'Explore how machine-learning models learn patterns and produce predictions.', topics: ['Supervised, unsupervised, and clustering concepts', 'Classification and regression', 'Training data and model evaluation'] },
      { title: 'Deep Learning and Neural Networks', description: 'Learn neural-network fundamentals and how deep learning supports complex applications.', topics: ['Neurons, layers, and model parameters', 'How neural networks process information', 'Applications, evaluation, and limitations'] },
      { title: 'Generative AI and Large Language Models', description: 'Explore generative systems and how people interact with them through prompts.', topics: ['Generative AI and LLM fundamentals', 'Prompt design and context management', 'AI-assisted research, hallucinations, and verification', 'Responsible use of generative AI'] },
      { title: 'AI Tools and Practical Workflows', description: 'Understand how AI-powered tools can support defined tasks and workflows.', topics: ['Research, summarisation, and document analysis', 'Content workflows and data-analysis use cases', 'Workflow design, human review, and quality checks'] },
      { title: 'AI Application Development and Integration', description: 'For technical pathways, explore how AI connects to software and existing workflows.', topics: ['AI application architecture and APIs', 'Model integration, data sources, and structured responses', 'Workflow orchestration, error handling, and testing'] },
      { title: 'Responsible AI and Practical Project Work', description: 'Apply the concepts and assess AI systems for practical use.', topics: ['Bias, fairness, privacy, and security', 'Reliability, evaluation, and responsible AI', 'Use cases, project planning, testing, and improvement'] }
    ]
  },
  'generative-ai': {
    title: 'Generative AI', intro: 'Generative AI is transforming how people create content, analyse information, develop software, and solve everyday business problems. Understand the technology behind AI-generated content and explore how it can be applied to real-world tasks.',
    topics: ['Large language models', 'Prompt engineering', 'Text and image generation', 'RAG', 'AI APIs', 'Responsible use'],
    modules: [
      { title: 'Introduction to Artificial Intelligence and Generative AI', description: 'Learn where generative AI fits within the broader AI landscape.', topics: ['AI fundamentals and traditional AI compared with generative AI', 'Generative model types, capabilities, and limitations', 'Use cases, industry applications, and emerging opportunities'] },
      { title: 'Understanding Generative Models and Large Language Models', description: 'Explore how generative models process inputs and produce outputs.', topics: ['Generative models and LLM fundamentals', 'Tokens, context, and model responses', 'Transformer architecture, training, and inference overview', 'Model selection considerations'] },
      { title: 'Prompt Engineering and Effective AI Interaction', description: 'Write structured instructions and improve model responses.', topics: ['Clear instructions, context, and examples', 'Structured prompts and output formats', 'Multi-step prompting', 'Evaluating and refining prompts'] },
      { title: 'Generative AI Tools and Applications', description: 'Explore tool categories and practical uses.', topics: ['Text, image, audio, and video generation', 'AI coding assistants', 'Research and productivity assistants', 'Selecting tools for specific tasks'] },
      { title: 'Working with Data and Documents', description: 'Understand document-focused tasks and information workflows.', topics: ['Summarisation, extraction, and question answering', 'Structured output generation', 'Document chunking and embeddings', 'Introduction to retrieval-augmented generation'] },
      { title: 'Building Generative AI Applications', description: 'Explore components used to connect models with software.', topics: ['Generative AI APIs and request-response handling', 'Python-based workflows and model integration', 'Basic application architecture', 'Error handling and output validation'] },
      { title: 'Evaluation, Security, and Responsible AI', description: 'Assess generated outputs and understand common risks.', topics: ['Hallucinations and factual errors', 'Output evaluation, bias, and fairness', 'Privacy, security, and prompt-injection awareness', 'Human review and responsible AI practices'] },
      { title: 'Practical Projects and Real-World Implementation', description: 'Apply the concepts through practical exercises and a project.', topics: ['Identifying a suitable use case', 'Selecting tools and designing a workflow', 'Testing outputs and documenting limitations', 'Presenting a project'] }
    ]
  },
  'agentic-ai-course': {
    title: 'Agentic AI', intro: 'Explore how intelligent AI agents plan tasks, use tools, process information, and execute multi-step workflows. Learn the fundamentals of Agentic AI, AI agent development, agentic workflows, and multi-agent systems through a structured learning path focused on modern AI applications.',
    topics: ['AI agent architecture', 'LLM integration', 'Tool calling', 'Memory and RAG', 'Workflows', 'Multi-agent systems'],
    modules: [
      { title: 'Introduction to Agentic AI', description: 'Understand what Agentic AI is and how it differs from conventional AI applications.', topics: ['Introduction to AI agents and their evolution', 'Core characteristics of AI agents', 'Goals, actions, observations, and feedback', 'Use cases, limitations, and practical considerations'] },
      { title: 'Large Language Models and Agent Architecture', description: 'Explore language models and the components that support agent behaviour.', topics: ['LLMs as reasoning and decision-support components', 'Instructions and prompt design', 'Agent architecture and execution loops', 'Structured outputs, validation, and context boundaries'] },
      { title: 'Tool Calling and API Integration', description: 'Understand how agents interact with external systems and functionality.', topics: ['Tool and function calling', 'Structured arguments and API fundamentals', 'Tool selection and execution flow', 'Input validation, permissions, and error handling'] },
      { title: 'Memory, Context, and Retrieval', description: 'Learn how agent systems use relevant information for multi-step tasks.', topics: ['Context windows and context management', 'Short-term and persistent memory concepts', 'Retrieval-augmented generation and vector search', 'Managing irrelevant or outdated information'] },
      { title: 'Agentic Workflows and Orchestration', description: 'Explore coordination of multiple steps, tools, and decision points.', topics: ['Sequential and conditional execution', 'Task decomposition and routing', 'State management, checkpoints, and retries', 'Failure handling and human-in-the-loop workflows'] },
      { title: 'Multi-Agent Systems', description: 'Understand how specialized agents can work together on larger objectives.', topics: ['Multi-agent architectures and roles', 'Agent communication and coordination', 'Task delegation and result aggregation', 'Collaboration patterns and common challenges'] },
      { title: 'Testing, Evaluation, and Responsible AI', description: 'Explore evaluation and reliability practices for agent applications.', topics: ['Task completion and output-quality evaluation', 'Tool-call and workflow testing', 'Failure analysis and verification challenges', 'Security, guardrails, monitoring, and human oversight'] },
      { title: 'Designing an Agentic AI Application', description: 'Bring together agent architecture, tools, context, and workflow design.', topics: ['Identifying use cases and defining success criteria', 'Selecting an architecture, tools, and information sources', 'Designing workflow steps and validation', 'Evaluating applications and limitations'] }
    ]
  },
  'data-science': {
    title: 'Data Science', intro: 'Learn data science concepts, Python programming, statistics, data analysis, and machine learning to understand complex data and turn it into meaningful insights. Explore the fundamentals, tools, and techniques used throughout the data science workflow.',
    topics: ['Python', 'Statistics', 'SQL', 'Data cleaning', 'Visualization', 'Machine learning'],
    modules: [
      { title: 'Introduction to Data Science', description: 'Understand the field, its lifecycle, and how to define an analytical problem.', topics: ['Data Science scope and Data Science versus Data Analytics', 'Structured, semi-structured, and unstructured data', 'Data collection and common sources', 'Project lifecycle and analytical thinking'] },
      { title: 'Python Programming Fundamentals', description: 'Build core Python skills for data work.', topics: ['Syntax, variables, and data types', 'Conditions, loops, and data structures', 'Functions, files, and exception handling', 'Introduction to Jupyter Notebook'] },
      { title: 'Python Libraries for Data Analysis', description: 'Use common libraries to organize and prepare datasets.', topics: ['NumPy arrays and numerical operations', 'Pandas Series and DataFrames', 'Importing and transforming datasets', 'Filtering, aggregation, missing values, and duplicates'] },
      { title: 'Statistics and Probability', description: 'Use statistical reasoning to examine data and relationships.', topics: ['Descriptive statistics and distributions', 'Probability and sampling', 'Correlation and statistical interpretation', 'Hypothesis-testing fundamentals'] },
      { title: 'SQL and Database Analysis', description: 'Retrieve and work with data stored in relational databases.', topics: ['Relational database fundamentals', 'SELECT, filtering, and sorting', 'Aggregation, grouping, and joins', 'Subqueries and analytical queries'] },
      { title: 'Exploratory Data Analysis and Visualization', description: 'Investigate patterns and communicate findings with visual analysis.', topics: ['Dataset structure and univariate or bivariate analysis', 'Patterns, outliers, and anomalies', 'Matplotlib and Seaborn visualizations', 'Chart selection and communicating findings'] },
      { title: 'Machine Learning Fundamentals', description: 'Explore training, evaluating, and interpreting introductory models.', topics: ['Supervised and unsupervised learning', 'Regression, classification, and clustering', 'Feature engineering and preprocessing', 'Evaluation, cross-validation, overfitting, and limitations'] },
      { title: 'End-to-End Data Science Project', description: 'Bring the workflow together from question to documented findings.', topics: ['Define a problem and inspect a dataset', 'Clean data and perform exploratory analysis', 'Build visualizations and a suitable model where appropriate', 'Evaluate, document limitations, and present recommendations'] }
    ]
  },
  'data-analytics': {
    title: 'Data Analytics', intro: 'Learn how to collect, clean, analyze, and interpret data to make informed business decisions. Build your understanding of SQL, Excel, Python, Power BI, data visualization, and analytical techniques through a structured learning path.',
    topics: ['Excel', 'SQL', 'Python', 'Data cleaning', 'Visualization', 'Business analytics'],
    modules: [
      { title: 'Introduction to Data Analytics', description: 'Understand the analytics workflow and turn questions into measures.', topics: ['Meaning and importance of analytics', 'Descriptive, diagnostic, predictive, and prescriptive analytics', 'Data sources and formats', 'Business questions, metrics, and KPIs'] },
      { title: 'Excel for Data Analysis', description: 'Use spreadsheets to prepare, analyze, and report on data.', topics: ['Spreadsheet formulas and functions', 'Sorting, filtering, and data validation', 'Cleaning and formatting data', 'Lookup functions, PivotTables, and charts'] },
      { title: 'SQL for Data Analytics', description: 'Query relational data to answer analytical questions.', topics: ['Relational tables and database fundamentals', 'SELECT, WHERE, ORDER BY, and DISTINCT', 'Aggregation, GROUP BY, and HAVING', 'Joins, subqueries, and common table expressions'] },
      { title: 'Data Cleaning and Preparation', description: 'Prepare consistent datasets before analysis.', topics: ['Missing and duplicate values', 'Inconsistent formats and invalid records', 'Standardizing fields and categories', 'Data quality checks and preparation'] },
      { title: 'Python for Data Analytics', description: 'Explore programmatic data processing and analysis.', topics: ['Python fundamentals and data structures', 'Pandas and NumPy', 'Importing, filtering, grouping, and summarizing datasets', 'Exploratory analysis and statistical summaries'] },
      { title: 'Data Visualization', description: 'Choose useful visuals and communicate patterns clearly.', topics: ['Principles of effective visualization', 'Bar, line, scatter, and histogram charts', 'Trends, comparisons, patterns, and outliers', 'Analytical reports and clear communication'] },
      { title: 'Power BI and Business Intelligence', description: 'Explore reporting and dashboard concepts for business metrics.', topics: ['Connecting to and transforming data', 'Data modeling fundamentals', 'Reports, dashboards, measures, and calculations', 'Filters, slicers, and interactive visuals'] },
      { title: 'Business Analytics and Capstone', description: 'Apply analytical methods to a business question and present findings.', topics: ['Requirements, questions, and suitable metrics', 'Analyzing trends and performance', 'Evidence-based recommendations and reporting', 'Documenting methods and findings'] }
    ]
  }
};

const courseDetailContent = {
  'ai-courses': {
    overview: 'Artificial intelligence is a field of computing focused on systems that recognise patterns, understand language, analyse information, make predictions, and generate content. This learning path introduces AI, machine learning, deep learning, natural language processing, computer vision, and generative AI, while showing how to assess the limitations of AI outputs.',
    audience: 'Students, beginners, working professionals, IT and software professionals, business users, and learners exploring AI applications.',
    prerequisites: 'For introductory concepts, basic computer skills and an interest in technology are a useful starting point. Programming, mathematics, and statistics may be needed for more technical study.',
    outcomes: ['Explain AI fundamentals and distinguish AI, machine learning, deep learning, and generative AI', 'Describe how data supports AI model development and evaluation', 'Recognize common NLP, computer-vision, and generative-AI applications', 'Evaluate AI outputs for limitations, privacy, bias, and reliability'],
    focus: ['Build a clear foundation in AI terminology, history, and everyday applications.', 'See how data quality, representation, and preparation shape AI outcomes.', 'Explore how models learn patterns and how their performance is evaluated.', 'Understand neural-network concepts and the problems deep learning can address.', 'Compare generative models and common text, image, and multimodal use cases.', 'Consider fairness, privacy, reliability, and human oversight when applying AI.'],
    projects: [['AI-Powered Document Summariser', 'Design a workflow that processes lengthy documents, generates concise summaries, and highlights important information for review. Suggested skills: prompt design, document processing, summarisation, and output evaluation.'], ['Customer Feedback Sentiment Analysis', 'Analyse customer comments to identify positive, negative, and neutral sentiment and recognise recurring feedback patterns.'], ['AI-Assisted Knowledge Assistant', 'Plan an assistant that retrieves information from defined reference documents and prepares relevant responses.'], ['AI Use-Case Evaluation', 'Assess whether AI is appropriate for a practical problem and outline how effectiveness and limitations could be evaluated.']],
    faqs: [['Can beginners learn artificial intelligence?', 'Yes. Beginners can start with AI fundamentals and common terminology. Model development typically requires more programming, mathematics, statistics, and data-handling preparation.'], ['Do I need coding skills to learn AI?', 'Coding is not essential for every introductory course. Programming is important for many machine-learning and AI application-development paths.'], ['Which tools are covered?', 'The document lists examples such as Python, Jupyter Notebook, NumPy, pandas, Scikit-learn, TensorFlow, and PyTorch. Confirm the final course technology stack before treating any tool as included.'], ['Does an AI course provide a certificate or job?', 'Certificate terms depend on the provider. A course alone does not guarantee employment; verify the issuer and assessment details and compare job requirements.']]
  },
  'ai-training': {
    overview: 'AI training can range from introductory concepts and everyday tools to technical study of machine learning, deep learning, and application development. The appropriate pathway depends on whether you want AI awareness, practical tool use, technical development, or specialized learning.',
    audience: 'Students, beginners, working professionals, IT professionals, data analysts, business teams, entrepreneurs, and organizations exploring AI skills.',
    prerequisites: 'Requirements depend on programme level. Introductory learning may need only basic computer skills; technical pathways can call for Python, data handling, mathematics, or statistics.',
    outcomes: ['Explain AI fundamentals and common applications', 'Identify data and preparation needs for an AI task', 'Compare AI tools and approaches for a defined use case', 'Evaluate outputs with attention to privacy, fairness, and human review'],
    focus: ['Understand core AI concepts and distinguish popular AI approaches.', 'Identify useful data, assess quality, and consider preparation needs.', 'Match problem types to machine-learning techniques and evaluation methods.', 'Explore neural-network concepts and the role of deep learning.', 'Compare practical generative-AI tools and ways to use them effectively.', 'Plan a small application from a defined need through testing and review.'],
    projects: [['AI-Powered Document Summariser', 'Create a workflow that summarizes a document and highlights key points for human review. Suggested skills: prompt design, document processing, and output evaluation.'], ['Customer Feedback Sentiment Analysis', 'Analyze customer comments to identify sentiment patterns and recurring feedback themes.'], ['AI Knowledge Assistant', 'Design a basic assistant that retrieves relevant information from a defined set of reference documents.'], ['AI Use-Case Evaluation', 'Assess a practical problem, define success criteria and risks, and outline how to evaluate results.']],
    faqs: [['Can beginners take AI training?', 'Beginner pathways can start with basic concepts, everyday applications, and responsible use of AI tools.'], ['Do I need coding skills?', 'Not always. AI literacy and tools training may not require coding; machine-learning and development pathways may require Python.'], ['What tools are used?', 'The document names examples including Python, Jupyter Notebook, NumPy, pandas, Scikit-learn, TensorFlow, PyTorch, AI tools, and APIs. Confirm actual programme coverage before publishing tool claims.'], ['Does AI training guarantee a job or certificate?', 'No job outcome should be promised. Certificate availability and requirements depend on the specific programme and issuing organization.']]
  },
  'generative-ai': {
    overview: 'Generative AI creates content such as text, images, audio, video, and code from patterns learned by models. Learning the subject means more than using a tool: it includes understanding model behaviour, prompt design, output evaluation, and when human review is necessary.',
    audience: 'Students, beginners, working professionals, software developers, data professionals, content creators, business teams, entrepreneurs, and product teams.',
    prerequisites: 'Basic computer and digital-tool familiarity is enough to explore concepts. Programming, APIs, and data skills are helpful for application-development pathways.',
    outcomes: ['Explain how generative models and large language models produce outputs', 'Design and refine prompts with useful context and output formats', 'Identify document, retrieval, and API-based workflow patterns', 'Evaluate outputs for factual accuracy, privacy, bias, and suitability'],
    focus: ['Learn the core ideas behind generative models and their capabilities.', 'Explore how large language models respond to context and instructions.', 'Shape prompts with clear goals, useful context, and output constraints.', 'Compare text, image, and multimodal tools for different creative tasks.', 'Understand retrieval-grounded workflows and how APIs connect models to apps.', 'Check outputs for accuracy, privacy, bias, and appropriate human review.'],
    projects: [['AI Document Summariser', 'Build a workflow that creates concise document summaries and extracts key points. Suggested skills: prompt design, document processing, and output evaluation.'], ['AI Knowledge Assistant', 'Design an assistant that answers questions using approved reference documents, with retrieval and answer validation.'], ['AI Content Generation Workflow', 'Create draft content from a brief and format outputs for editorial review.'], ['AI-Powered Feedback Analyser', 'Categorise customer feedback, identify recurring themes, and summarize common concerns.']],
    faqs: [['Is Generative AI suitable for beginners?', 'Beginners can start with AI fundamentals and accessible tools, then progress to prompts, model behaviour, and projects.'], ['Can Generative AI produce incorrect information?', 'Yes. It can produce plausible but unsupported answers; important outputs should be verified against reliable sources.'], ['Do I need programming experience?', 'Not for many user-facing tools. Python and API knowledge can help with technical integration and application development.'], ['What does a Generative AI certificate mean?', 'Certificate terms vary. Confirm the issuer and assessment requirements; do not assume a course includes a professional certification.']]
  },
  'agentic-ai-course': {
    overview: 'Agentic AI introduces systems designed to work toward defined goals by breaking tasks into steps, selecting tools, using relevant information, and coordinating actions within boundaries. Agent capabilities depend on the model, available tools and permissions, and the safeguards implemented by developers.',
    audience: 'Aspiring AI developers, software professionals, automation specialists, Generative AI learners, technology professionals, students, and career explorers.',
    prerequisites: 'Basic computer familiarity and interest in AI can support introductory study. Python and API fundamentals help with implementation-focused learning; advanced development may need software and data experience.',
    outcomes: ['Explain agent architecture, goals, actions, observations, and execution loops', 'Understand LLM integration, tool calling, APIs, context, memory, and RAG', 'Design agentic workflows and multi-agent task coordination', 'Evaluate reliability, failures, permissions, safeguards, and human oversight'],
    focus: ['Map the agent loop: observe, reason, choose an action, and review results.', 'Understand the model’s role in planning, context selection, and decision-making.', 'Design tool calls with constrained inputs, clear outputs, and permission boundaries.', 'Compare conversation memory with retrieval over external knowledge.', 'Coordinate multi-step actions with explicit state, checkpoints, and recovery paths.', 'Evaluate task quality, failure handling, and human approval for sensitive actions.'],
    projects: [['AI Research Assistant', 'Design an agent workflow that collects information from approved sources, organizes findings, and prepares a structured research summary.'], ['Task Automation Agent', 'Design an agent that interprets a task and uses a defined set of tools with appropriate validation and error handling.'], ['Knowledge Retrieval Agent', 'Plan an agent that retrieves relevant information from a knowledge base and prepares context-aware responses.'], ['Multi-Agent Workflow', 'Design a workflow where specialized agents handle separate stages and combine their results.']],
    faqs: [['What is the difference between Agentic AI and Generative AI?', 'Generative AI focuses on creating outputs such as text, images, and code. Agentic AI focuses on coordinating actions toward a goal and may use a generative model as one component.'], ['Do I need to know Python?', 'Basic Python and APIs can make implementation topics easier. The technical depth and mandatory prerequisites depend on the final course syllabus.'], ['Does an Agentic AI course provide certification?', 'Certification depends on the provider and programme. Verify the issuer, assessment, and credential type before enrolling.'], ['Can AI agents work without human intervention?', 'Some can execute bounded tasks without continuous input, but autonomy should depend on risk, permissions, and reliability. Human review is appropriate for consequential actions.']]
  },
  'data-science': {
    overview: 'Data Science combines statistics, programming, data analysis, and machine learning to extract insights from structured and unstructured data. A typical workflow collects and prepares data, explores patterns, applies suitable methods, and communicates evaluated findings.',
    audience: 'Students and graduates, beginners, working professionals, aspiring data scientists, data analysts, BI professionals, and people who work with data.',
    prerequisites: 'Basic computer skills and analytical thinking are a useful start. Python and introductory statistics help; advanced modeling may require deeper mathematics and programming.',
    outcomes: ['Use Python and libraries to inspect, prepare, and analyze data', 'Apply statistics and SQL concepts to investigate analytical questions', 'Explore data, identify patterns, and communicate findings visually', 'Understand machine-learning workflows, evaluation, and limitations'],
    focus: ['Frame a data question and choose a suitable approach to answer it.', 'Use Python concepts to load, inspect, and work with datasets.', 'Apply statistical reasoning to summarize patterns and uncertainty.', 'Query and combine structured data using SQL fundamentals.', 'Clean, explore, and visualize data to identify useful signals.', 'Build an introductory model workflow and interpret its evaluation.'],
    projects: [['Sales Data Analysis', 'Analyze transactions to identify revenue trends, product performance, seasonal patterns, and customer-segment differences. Suggested skills: Python, pandas, SQL, visualization, and exploratory analysis.'], ['Customer Churn Prediction', 'Explore customer data and build a classification model to estimate churn risk.'], ['House Price Prediction', 'Investigate property features associated with historical prices and evaluate a regression model.'], ['Customer Segmentation', 'Use clustering to group customers by relevant behavioural or transaction features and interpret the segments.']],
    faqs: [['What does a Data Science course teach?', 'A course may cover Python, statistics, SQL, data preparation, exploratory analysis, visualization, machine learning, and projects. Confirm the actual syllabus.'], ['Is Data Science suitable for beginners?', 'Yes. Beginners can start with Python, basic statistics, and data analysis before progressing to machine learning.'], ['Do I need mathematics?', 'Basic mathematics and statistics are useful. More advanced modelling can require deeper probability, statistics, and linear algebra.'], ['Does completing a course guarantee a job?', 'No. Outcomes depend on skills, qualifications, experience, projects, and employer requirements.']]
  },
  'data-analytics': {
    overview: 'Data analytics examines information to discover patterns, answer questions, and support decisions. Tools such as Excel, SQL, Python, and Power BI can support data collection, cleaning, analysis, visualization, reporting, and business interpretation.',
    audience: 'Students, recent graduates, beginners, working professionals, business and marketing professionals, and career changers developing analytical skills.',
    prerequisites: 'Basic computer skills, numerical reasoning, and familiarity with tables are useful. Advanced programmes may expect prior spreadsheet, SQL, or programming knowledge.',
    outcomes: ['Translate business questions into analytical tasks and suitable KPIs', 'Clean, query, and summarize data with common analytics tools', 'Create visual reports and dashboards that communicate patterns', 'Present evidence-based findings with context and limitations'],
    focus: ['Turn a practical business question into measurable analysis steps.', 'Use spreadsheet techniques to organize, summarize, and inspect information.', 'Write SQL queries to filter, group, and combine data for analysis.', 'Check data quality, handle missing values, and prepare useful datasets.', 'Use Python concepts to repeat and extend common analytical tasks.', 'Choose clear charts and dashboards, then communicate evidence and caveats.'],
    projects: [['Sales Performance Analysis', 'Analyze sales data to compare revenue, product performance, regional results, and monthly trends. Suggested skills: Excel, SQL, data cleaning, KPI analysis, and visualization.'], ['Customer and Marketing Analysis', 'Explore customer segments, purchasing patterns, and campaign metrics, then summarize possible areas for improvement.'], ['Business Dashboard Development', 'Create a dashboard that tracks selected KPIs such as revenue, order volume, conversion rate, or customer retention.'], ['Exploratory Data Analysis with Python', 'Examine distributions, relationships, missing values, and trends in a public dataset and communicate findings and limitations.']],
    faqs: [['What tools are used in data analytics?', 'The source document covers Excel, SQL, Python, Power BI, and visualization tools. Actual course coverage should be verified against the final curriculum.'], ['Is data analytics suitable for beginners?', 'A beginner pathway can introduce data concepts, spreadsheets, SQL, visualization, and basic analysis progressively.'], ['Is Python necessary?', 'Not for every analytics task. Excel, SQL, and visualization tools may be enough for some work; Python can help automate and extend analysis.'], ['Do data analytics courses guarantee a job?', 'No. Career outcomes depend on practical skills, experience, projects, communication, and employer requirements.']]
  }
};

function header() {
  document.getElementById('site-header').innerHTML = `
    <header class="site-header">
      <div class="container nav">
        <a class="brand" href="/" aria-label="AI Courses Academy home">
          <img class="brand-logo" src="/image/aicourse.webp" alt="AI Courses Academy">
        </a>
        <nav class="nav-links" aria-label="Primary navigation">
          <div class="nav-group"><a class="nav-link" href="/courses/">All Courses</a>
            <div class="nav-dropdown nav-dropdown-wide"><div class="nav-dropdown-grid">
              ${courses.map(c => `<a href="${c.href}"><strong>${c.title}</strong><small>${c.summary}</small></a>`).join('')}
            </div></div>
          </div>
          <a class="nav-link" href="/generative-ai/">Gen AI</a>
          <a class="nav-link" href="/agentic-ai-course/">Agentic AI</a>
          <a class="nav-link" href="/data-science/">Data Science</a>
          <a class="nav-link" href="/about/">About</a>
          <a class="nav-link" href="/blog/">Blog</a>
          <a class="nav-link" href="/contact/">Contact</a>
        </nav>
        <div class="nav-actions">
          <a class="button button-primary button-small" href="/contact/">Talk to a Mentor</a>
          <button class="mobile-menu-btn" type="button" aria-expanded="false" aria-label="Open menu">Menu</button>
        </div>
      </div>
      <nav class="mobile-nav container" aria-label="Mobile navigation">
        ${courses.map(c => `<a href="${c.href}">${c.title}</a>`).join('')}
        <a href="/about/">About</a><a href="/blog/">Blog</a><a href="/contact/">Contact</a>
      </nav>
    </header>`;

  const button = document.querySelector('.mobile-menu-btn');
  const mobile = document.querySelector('.mobile-nav');
  button.addEventListener('click', () => {
    const open = mobile.classList.toggle('open');
    button.setAttribute('aria-expanded', String(open));
  });
}

function footer() {
  document.getElementById('site-footer').innerHTML = `
    <footer class="site-footer"><div class="container footer-grid">
      <div>
        <a class="brand" href="/"><img class="brand-logo" src="/image/aicourse.webp" alt="AI Courses Academy"></a>
        <p>AI Courses Academy helps learners explore AI and data learning resources across AI Training, Generative AI, Agentic AI, Data Science, and Data Analytics.</p>
      </div>
      <div><h3>Learning Areas</h3><div class="footer-links">${courses.map(c => `<a href="${c.href}">${c.title}</a>`).join('')}</div></div>
      <div><h3>Company</h3><div class="footer-links"><a href="/about/">About Us</a><a href="/blog/">Blog</a><a href="/contact/">Contact Us</a></div></div>
      <div>
        <h3>Contact Us</h3>
        <div class="footer-contact">
          <a class="footer-contact-item" href="mailto:aicourses.25@gmail.com" aria-label="Email us">
            <span class="footer-contact-ico"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" stroke-width="1.6"/><path d="m4 7 8 6 8-6" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg></span>
            <span>aicourses.25@gmail.com</span>
          </a>
          <a class="footer-contact-item" href="https://wa.me/919218989199" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
            <span class="footer-contact-ico"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.6-4A8 8 0 1 1 20 11.5Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5.5 0 1-.5 1-1l-1.5-1-1 .7A4 4 0 0 1 10 10.5l.7-1-1-1.5c-.5 0-1 .5-1 1Z" fill="currentColor"/></svg></span>
            <span>WhatsApp Chat</span>
          </a>
          <a class="footer-contact-item" href="tel:+919218989199" aria-label="Call us">
            <span class="footer-contact-ico"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6.5 3h3l1.5 5-2 1.5a12 12 0 0 0 5 5l1.5-2 5 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5a2 2 0 0 1 2-2Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg></span>
            <span>+91 92189 89199</span>
          </a>
        </div>
      </div>
    </div><div class="container footer-bottom"><span>&copy; ${new Date().getFullYear()} AI Courses Academy — All rights reserved</span></div></footer>
    <a class="chat-float" href="https://wa.me/919218989199" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">WA</a>`;
}

function pageHero(eyebrow, title, intro) {
  return `<section class="page-hero"><div class="container"><div class="eyebrow">${eyebrow}</div><h1>${title}</h1><p>${intro}</p></div></section>`;
}

function homePage() {
  return `
    <section class="hero"><div class="container hero-grid"><div>
      <div class="eyebrow" data-reveal>Explore Artificial Intelligence</div>
      <h1 class="display" data-reveal style="--reveal-delay:80ms">Explore <em>AI Courses</em> and Build Skills for the Future</h1>
      <p class="hero-copy" data-reveal style="--reveal-delay:150ms">Welcome to AI Courses Academy, your destination for exploring AI courses and learning paths across AI Training, Generative AI, Agentic AI, Data Science, and Data Analytics. Discover essential concepts and learning areas that align with your interests and goals.</p>
      <div class="hero-actions" data-reveal style="--reveal-delay:220ms"><a class="button button-primary" href="/courses/">Explore AI Courses</a><a class="button button-ghost" href="#learning-areas">Browse Learning Areas</a></div>
    </div><div class="hero-art" data-reveal style="--reveal-delay:160ms">
      <div class="hub-stage" aria-label="AI learning ecosystem">
        <div class="hub-dots"></div>
        <svg class="hub-lines" viewBox="0 0 100 100" aria-hidden="true">
          <ellipse class="hub-ring" cx="50" cy="50" rx="31" ry="24" transform="rotate(-20 50 50)" pathLength="1" style="--i:1"/>
          <ellipse class="hub-ring" cx="50" cy="50" rx="38" ry="30" transform="rotate(31 50 50)" pathLength="1" style="--i:2"/>
          <line class="hub-ln" x1="50" y1="50" x2="23" y2="20" pathLength="1" style="--i:1"/><line class="hub-ln" x1="50" y1="50" x2="78" y2="20" pathLength="1" style="--i:2"/>
          <line class="hub-ln" x1="50" y1="50" x2="83" y2="50" pathLength="1" style="--i:3"/><line class="hub-ln" x1="50" y1="50" x2="72" y2="82" pathLength="1" style="--i:4"/>
          <line class="hub-ln" x1="50" y1="50" x2="27" y2="82" pathLength="1" style="--i:5"/><line class="hub-ln" x1="50" y1="50" x2="17" y2="50" pathLength="1" style="--i:6"/>
          <circle class="hub-pt" cx="23" cy="20" r=".7"/><circle class="hub-pt" cx="78" cy="20" r=".7"/><circle class="hub-pt" cx="83" cy="50" r=".7"/><circle class="hub-pt" cx="72" cy="82" r=".7"/><circle class="hub-pt" cx="27" cy="82" r=".7"/><circle class="hub-pt" cx="17" cy="50" r=".7"/>
        </svg>
        <a class="hub-node" href="/generative-ai/" style="left:23%;top:20%;--i:1" data-hub-node>Generative AI</a>
        <a class="hub-node" href="/agentic-ai-course/" style="left:78%;top:20%;--i:2" data-hub-node>Agentic AI</a>
        <a class="hub-node" href="/data-science/" style="left:83%;top:50%;--i:3" data-hub-node>Data Science</a>
        <a class="hub-node" href="/data-analytics/" style="left:72%;top:82%;--i:4" data-hub-node>Analytics</a>
        <a class="hub-node" href="/ai-courses/" style="left:27%;top:82%;--i:5" data-hub-node>AI Courses</a>
        <a class="hub-node" href="/ai-training/" style="left:17%;top:50%;--i:6" data-hub-node>AI Training</a>
        <div class="hub-core"><small>Learning</small><b>AI Ecosystem</b></div>
      </div>
    </div></div></section>
    <section class="showcase"><div class="container"><div class="section-header" data-reveal><div><div class="eyebrow">Explore the fields</div><h2>See where each path can take you.</h2></div><p class="section-intro">Hover or tap a panel to open it — from generative models and autonomous agents to data science and analytics.</p></div>
      <div class="showcase-panels" data-reveal>${courses.map((c, i) => `<a class="showcase-panel${i === 0 ? ' is-active' : ''}" href="${c.href}" data-showcase-panel aria-label="Explore ${c.title}">
        <img class="showcase-panel-img" src="/public/${c.image}" alt="" loading="lazy">
        <span class="showcase-panel-index">${String(i + 1).padStart(2, '0')}</span>
        <span class="showcase-panel-label"><span class="showcase-panel-title">${c.title}</span><span class="showcase-panel-desc">${c.summary}</span><span class="showcase-panel-cta">Explore path <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span></span>
      </a>`).join('')}</div>
    </div></section>
    <section class="why-live"><div class="why-bg"><i></i><i></i><i></i></div><div class="container"><div class="why-head" data-reveal><div class="eyebrow">Why AI Courses Academy</div><h2 class="why-title">Why Choose AI Courses Academy?</h2><div class="why-rule"></div><p class="why-intro">Explore specialized AI and data subjects, understand emerging technologies, and compare learning options based on your interests, existing knowledge, and goals.</p></div><div class="why-tiles">${[
      ['01','Diverse Learning Opportunities','Explore foundational concepts, specialized skills, and emerging technologies across AI and data.'],
      ['02','Specialized AI Topics','Explore large language models, prompt engineering, AI agents, and machine learning.'],
      ['03','Practical Applications','Understand how AI and data can support content, workflow automation, analysis, and problem-solving.'],
      ['04','Find Your Learning Path','Compare topics, prerequisites, and skills against your existing knowledge and goals.'],
      ['05','AI and Data in One Place','Explore related learning areas without navigating through unrelated technology categories.'],
      ['06','Make Informed Decisions','Review course descriptions, topics, prerequisites, and available details before choosing.']
    ].map((tile,i)=>`<article class="why-tile" data-reveal data-spot style="--reveal-delay:${i*90}ms"><span class="why-num">${tile[0]}</span><span class="why-ico">${i+1}</span><h3>${tile[1]}</h3><p>${tile[2]}</p><span class="why-bar"></span></article>`).join('')}</div></div></section>
    <section class="areas-section" id="learning-areas"><div class="container"><div class="section-header" data-reveal><div><div class="eyebrow">Learning Areas</div><h2>Explore AI Courses and learning paths.</h2></div><p class="section-intro">Compare subjects, prerequisites, and learning outcomes to find a suitable starting point.</p></div>
      <div class="areas-grid">${courses.map((c, i) => `<a class="area-card" href="${c.href}" data-reveal data-spot aria-label="Explore ${c.title}" style="--reveal-delay:${i * 70}ms"><img class="area-image" src="/public/${c.image}" alt="" loading="lazy"><div class="area-orb"><i></i><i></i><i></i></div><div class="area-top"><span class="area-icon">${String(i + 1).padStart(2,'0')}</span><span class="area-index">PATH ${String(i + 1).padStart(2,'0')}</span></div><h2>${c.title}</h2><p>${c.summary}</p><span class="area-cta">Explore path <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span></a>`).join('')}</div>
    </section>
    <section class="section-tight"><div class="container cta-panel"><div class="eyebrow">Start learning</div><h2>Find the learning path that fits your goals.</h2><p>Compare AI and data subjects, review prerequisites, and choose a practical starting point.</p><div class="hero-actions"><a class="button button-primary" href="/courses/">Browse Courses</a><a class="button button-ghost" href="/contact/">Talk to a Mentor</a></div></div></section>`;
}

function coursesPage() {
  return pageHero('Course Library', 'AI Courses', 'Explore AI courses covering foundational concepts, specialized technologies, and practical applications.') +
    `<section class="section"><div class="container"><div class="courses-toolbar"><div class="search-wrap"><input id="course-search" class="text-input" type="search" placeholder="Search courses..." aria-label="Search courses"></div></div><div class="course-grid" id="course-grid">${courses.map((c, i) => `<article class="course-card" data-search="${(c.title + ' ' + c.summary).toLowerCase()}"><img class="course-cover" src="/public/${c.image}" alt="" loading="lazy"><div class="course-card-content"><div class="course-top"><span class="course-icon">${i + 1}</span><span class="course-level">Course</span></div><h3>${c.title}</h3><p>${c.summary}</p><div class="course-footer"><a href="${c.href}">Explore course →</a></div></div></article>`).join('')}</div></div></section>`;
}

function coursePage(page) {
  const c = coursePages[page];
  if (!c) return notFound();
  const detail = courseDetailContent[page];
  const courseInfo = courses.find(course => course.href === `/${page}/`);
  const courseSummary = courseInfo.summary;
  const topicIcons = [
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m12 2 1.8 7.2L21 12l-7.2 1.8L12 21l-1.8-7.2L3 12l7.2-2.8L12 2Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="m19 2 .7 2.3L22 5l-2.3.7L19 8l-.7-2.3L16 5l2.3-.7L19 2Z" fill="currentColor"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><ellipse cx="12" cy="5" rx="8" ry="3" stroke="currentColor" stroke-width="1.5"/><path d="M4 5v7c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7" stroke="currentColor" stroke-width="1.5"/><path d="M4 8c0 1.7 3.6 3 8 3s8-1.3 8-3" stroke="currentColor" stroke-width="1.5"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 3.5a3 3 0 0 0-5.3 1.9A3.5 3.5 0 0 0 4 12a3.5 3.5 0 0 0 0 6.7 3 3 0 0 0 5 2.3c.6-.6 1-1.4 1-2.3V5.5a3 3 0 0 0-1-2ZM15 3.5a3 3 0 0 1 5.3 1.9A3.5 3.5 0 0 1 20 12a3.5 3.5 0 0 1 0 6.7 3 3 0 0 1-5 2.3c-.6-.6-1-1.4-1-2.3V5.5a3 3 0 0 1 1-2Z" stroke="currentColor" stroke-width="1.5"/><path d="M5 8h5m-6 7h6m4-7h5m-5 7h6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M4 18c.6-1 1.4-1.5 2.5-1.5H20M8 7h8M8 10h6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3 4 7v5c0 4.5 3.4 7.7 8 9 4.6-1.3 8-4.5 8-9V7l-8-4Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="m8.5 12 2.2 2.2 4.8-5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 18V6m0 12h14M8 15l3-4 3 2 4-6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="8" cy="15" r="1" fill="currentColor"/><circle cx="11" cy="11" r="1" fill="currentColor"/><circle cx="14" cy="13" r="1" fill="currentColor"/><circle cx="18" cy="7" r="1" fill="currentColor"/></svg>'
  ];
  const mapPositions = [[50, 11], [81, 30], [81, 70], [50, 89], [19, 70], [19, 30]];
  const topicNodes = c.topics.map((topic, i) => {
    const [x, y] = mapPositions[i];
    return `<button class="course-map-node${i === 0 ? ' is-active' : ''}" type="button" data-topic-button="${i}" style="--node-x:${x}%;--node-y:${y}%;--node-delay:${i * -0.5}s" aria-pressed="${i === 0}" aria-label="Show ${topic} focus">
      <span class="course-map-node-icon">${topicIcons[i]}</span><span>${topic}</span>
    </button>`;
  }).join('');
  const check = '<svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true"><path d="m3 7.5 3 3L12 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const arrow = '<svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true"><path d="M3 7.5h9M8 3.5l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const curriculum = c.modules.map((module, i) => {
    const topic = c.topics[i % c.topics.length];
    return `<article class="acc-item${i === 0 ? ' is-open' : ''}" data-module-index="${i}" data-module-search="${`${module.title} ${module.description} ${module.topics.join(' ')}`.toLowerCase()}">
      <h3 class="acc-head"><button class="acc-trigger" type="button" aria-expanded="${i === 0}" aria-controls="module-${page}-${i}" id="module-trigger-${page}-${i}">
        <span class="acc-tag">MODULE ${String(i + 1).padStart(2, '0')}</span><span class="acc-title"><strong>${module.title}</strong><small>${module.description}</small></span><span class="acc-chevron" aria-hidden="true">⌄</span>
      </button></h3>
      <div class="acc-panel" id="module-${page}-${i}" role="region" aria-labelledby="module-trigger-${page}-${i}"><div class="acc-inner"><p class="acc-lead">This is a proposed curriculum outline. Confirm the final programme coverage before publishing it as a guaranteed syllabus.</p><div class="acc-sub">Topics covered</div><ul class="acc-list">${module.topics.map(item => `<li>${check}<span>${item}</span></li>`).join('')}</ul></div></div>
    </article>`;
  }).join('');

  const journeyPhases = [
    { title: 'Find your starting point', label: 'Discover', text: `Begin with ${c.title.toLowerCase()} fundamentals and connect them to the goals you want to achieve. ${detail.audience}` },
    { title: 'Build your understanding', label: 'Learn', text: `Move through ${c.modules.length} focused modules, from ${c.modules[0].title.toLowerCase()} to ${c.modules[c.modules.length - 1].title.toLowerCase()}. Each step builds on the last.` },
    { title: 'Put ideas to work', label: 'Build', text: `${detail.projects[0][0]} — ${detail.projects[0][1]}` },
    { title: 'Explain what you have learned', label: 'Apply', text: `${detail.outcomes[detail.outcomes.length - 1]} Then reflect on limitations, responsible use, and what you would explore next.` }
  ];
  const journeyTabs = journeyPhases.map((phase, i) =>
    `<button class="course-journey-tab${i === 0 ? ' is-active' : ''}" id="journey-tab-${page}-${i}" type="button" role="tab" aria-selected="${i === 0}" aria-controls="journey-panel-${page}" tabindex="${i === 0 ? '0' : '-1'}" data-journey-index="${i}"><span class="course-journey-tab-num">0${i + 1}</span><span>${phase.label}</span><span class="course-journey-tab-mark" aria-hidden="true">↗</span></button>`
  ).join('');
  const related = courses.filter(course => course.href !== `/${page}/`).slice(0, 3);
  return `
    <section class="course-detail-hero" style="--course-hero-image:url('/public/${courseInfo.image}')">
      <div class="container course-detail-hero-grid">
        <div class="course-detail-copy" data-reveal>
          <div class="course-breadcrumb"><a href="/courses/">All courses</a><span>/</span><span>${c.title}</span></div>
          <div class="eyebrow">AI Courses Academy · Learning path</div>
          <h1 class="display">${c.title}<br><em>Course</em></h1>
          <p class="course-detail-lead">${courseSummary}</p>
          <p class="course-detail-audience">${detail.audience}</p>
          <div class="course-detail-meta"><span>${c.modules.length} structured modules</span><span>Concepts + practical application</span><span>Guided learning path</span></div>
          <div class="hero-actions"><a class="button button-primary" href="/contact/">Ask about this course ${arrow}</a><a class="button button-ghost" href="#curriculum">Explore curriculum</a></div>
        </div>
        <div class="course-detail-visual" data-course-map="${page}" data-reveal style="--reveal-delay:120ms">
          <div class="course-map-heading"><div class="course-map-brand"><img src="/image/oglog.webp" alt="" loading="lazy"><div><span class="eyebrow">INTERACTIVE COURSE MAP</span><span class="course-map-hint">Select a topic to explore</span></div></div><span class="course-map-badge">${c.topics.length} TOPICS</span></div>
          <div class="course-map-stage" role="group" aria-label="Interactive ${c.title} topic map">
            <div class="course-map-grid"></div>
            <svg class="course-map-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              ${mapPositions.map(([x, y], i) => `<line class="course-map-link${i === 0 ? ' is-active' : ''}" x1="50" y1="50" x2="${x}" y2="${y}" style="--link-delay:${i * 80}ms"/>`).join('')}
              <circle class="course-map-ring" cx="50" cy="50" r="29"/>
            </svg>
            <div class="course-map-core" aria-live="polite" aria-atomic="true">
              <span class="course-map-focus">TOPIC 01 / 06</span><span class="course-map-current-icon">${topicIcons[0]}</span>
              <strong data-map-title>${c.topics[0]}</strong><p data-map-copy>${detail.focus[0]}</p>
            </div>
            ${topicNodes}
          </div>
          <div class="course-map-controls"><button type="button" data-topic-prev aria-label="Previous topic">←</button><span data-topic-count>01 / ${String(c.topics.length).padStart(2, '0')} TOPICS</span><button type="button" data-topic-next>Next topic <span aria-hidden="true">→</span></button></div>
        </div>
      </div>
    </section>
    <nav class="course-section-nav" aria-label="Course sections"><div class="container"><a href="#overview">Overview</a><a href="#outcomes">What you'll learn</a><a href="#curriculum">Curriculum</a><a href="#projects">Projects</a><a href="#path-builder">Build a path</a><a href="#questions">FAQs</a></div></nav>
    <section class="ag-section course-overview" id="overview" data-reveal><div class="container ag-split">
      <div><div class="ag-head"><div class="eyebrow">Course overview</div><h2>A clear route into ${c.title}.</h2><p>${detail.overview}</p></div>
        <div class="course-audience-grid"><article class="course-audience-card"><span class="eyebrow">Who this is for</span><p>${detail.audience}</p></article><article class="course-audience-card"><span class="eyebrow">Getting started</span><p>${detail.prerequisites}</p></article></div>
      </div>
      <aside class="course-detail-card course-summary-card"><div class="course-card-art">${c.title.split(' ').map(word => word[0]).join('').slice(0, 2)}</div><div class="eyebrow">At a glance</div><h3>${c.title} learning path</h3><p>A structured sequence built around current concepts, useful practice, and responsible application.</p><div class="course-card-features"><div>${check}<span>${c.modules.length} core modules</span></div><div>${check}<span>Applied examples and project ideas</span></div><div>${check}<span>Course guidance available</span></div></div><a class="button button-primary course-summary-cta" href="/contact/">Talk to a mentor ${arrow}</a></aside>
    </div></section>
    <section class="ag-section ag-alt" id="outcomes" data-reveal><div class="container"><div class="ag-head"><div class="eyebrow">Learning outcomes</div><h2>Skills to take into your next project.</h2><p>By the end of this learning path, you will be able to:</p></div><ul class="course-outcomes">${detail.outcomes.map(outcome => `<li>${check}<span>${outcome}</span></li>`).join('')}</ul></div></section>
    <section class="ag-section" id="curriculum" data-reveal><div class="container"><div class="ag-head"><div class="eyebrow">Course curriculum · Proposed outline</div><h2>Explore the modules.</h2><p>This eight-module framework is proposed learning content. Confirm the actual syllabus, module coverage, and technical depth before presenting it as a confirmed course offering.</p></div>
      <div class="course-curriculum-tools"><div class="course-module-search"><span class="course-search-icon" aria-hidden="true">⌕</span><input class="text-input" type="search" data-module-search-input placeholder="Search modules and topics..." aria-label="Search course modules and topics"><button class="course-search-shortcut" type="button" data-focus-module-search aria-label="Focus module search">/</button></div><span class="course-module-count" data-module-count aria-live="polite">Showing all ${c.modules.length} modules</span></div>
      <div class="acc course-curriculum">${curriculum}</div><p class="course-curriculum-empty" data-module-empty hidden>No modules match that search. Try another topic.</p>
    </div></section>
    <section class="ag-section ag-alt" id="projects" data-reveal><div class="container"><div class="ag-head"><div class="eyebrow">Suggested project ideas</div><h2>Connect concepts to practical problems.</h2><p>These are suggested examples from the learning content, not a claim that the projects are included in a specific programme.</p></div><div class="ag-grid ag-grid-2">${detail.projects.map((project,i)=>`<article class="project-card course-project"><div class="ag-project-n">SUGGESTED PROJECT ${String(i+1).padStart(2,'0')}</div><h3>${project[0]}</h3><p>${project[1]}</p><span class="project-skill-tag">${c.topics[i]}</span></article>`).join('')}</div></div></section>
    <section class="ag-section course-journey-section" data-reveal><div class="container"><div class="ag-head"><div class="eyebrow">An interactive learning journey</div><h2>From first concept to confident application.</h2><p>Choose a step to preview how this learning path progresses.</p></div>
      <div class="course-journey" data-course-journey="${page}">
        <div class="course-journey-tabs" role="tablist" aria-label="${c.title} learning journey">${journeyTabs}</div>
        <div class="course-journey-detail" id="journey-panel-${page}" role="tabpanel" aria-labelledby="journey-tab-${page}-0" tabindex="0">
          <div class="course-journey-detail-top"><span class="eyebrow" data-journey-count>PHASE 01 / 04</span><span class="course-journey-spark" aria-hidden="true">✳</span></div>
          <h3 data-journey-title>${journeyPhases[0].title}</h3><p data-journey-copy>${journeyPhases[0].text}</p>
          <div class="course-journey-progress" aria-hidden="true"><i data-journey-progress></i></div>
          <div class="course-journey-footer"><span>YOUR LEARNING PATH</span><button type="button" data-journey-next>Next phase <span aria-hidden="true">→</span></button></div>
        </div>
      </div>
    </div></section>
    <section class="ag-section course-path-builder-section" id="path-builder" data-reveal><div class="container"><div class="course-path-builder">
      <div class="course-path-builder-art"><img class="${courseInfo.secondaryImage ? 'is-photo' : ''}" src="${courseInfo.secondaryImage ? `/public/${courseInfo.secondaryImage}` : '/image/oglog.webp'}" alt="${courseInfo.secondaryImageAlt || ''}" loading="lazy"><span class="course-path-orbit"></span></div>
      <div class="course-path-builder-content"><div class="eyebrow">Build a starting path</div><h2>What do you want to focus on?</h2><p>Choose your background and learning goal to find suggested modules from this proposed outline.</p>
        <div class="course-path-controls"><label>My starting point<select class="select-input" data-path-level><option value="beginner">New to this topic</option><option value="familiar">I know the basics</option><option value="technical">I want technical depth</option></select></label>
          <label>My focus<select class="select-input" data-path-focus><option value="foundations">Core concepts</option><option value="practice">Practical workflows</option><option value="technical">Tools and development</option><option value="responsible">Evaluation and responsible use</option></select></label>
        </div>
        <button class="button button-primary" type="button" data-build-path>Build my suggested path <span aria-hidden="true">→</span></button>
        <div class="course-path-result" data-path-result aria-live="polite" aria-atomic="false"><span>YOUR NEXT STEP</span><p>Select your focus and build a suggested path through the course modules.</p></div>
      </div>
    </div></div></section>
    <section class="ag-section ag-alt" id="questions" data-reveal><div class="container"><div class="ag-head"><div class="eyebrow">Frequently asked questions</div><h2>Before you get started.</h2></div><div class="acc course-faq">${detail.faqs.map((faq,i)=>`<article class="acc-item${i === 0 ? ' is-open' : ''}"><h3 class="acc-head"><button class="acc-trigger" type="button" aria-expanded="${i === 0}" aria-controls="faq-${page}-${i}" id="faq-trigger-${page}-${i}"><span class="acc-title"><strong>${faq[0]}</strong></span><span class="acc-chevron" aria-hidden="true">⌄</span></button></h3><div class="acc-panel" id="faq-${page}-${i}" role="region" aria-labelledby="faq-trigger-${page}-${i}"><div class="acc-inner"><p class="acc-answer">${faq[1]}</p></div></div></article>`).join('')}</div></div></section>
    <section class="ag-section" data-reveal><div class="container"><div class="ag-head"><div class="eyebrow">Explore related subjects</div><h2>Keep building your AI and data skills.</h2></div><div class="course-related-grid">${related.map(course=>`<a class="course-related-card" href="${course.href}"><span class="eyebrow">Explore learning path</span><h3>${course.title}</h3><p>${course.summary}</p><span class="related-arrow">${arrow}</span></a>`).join('')}</div></div></section>
    <section class="ag-feature"><div class="container"><div class="ag-feature-box"><div class="eyebrow">Your next step</div><h2>Ready to explore ${c.title}?</h2><p>Share your goals with the AI Courses Academy team and get guidance on a learning path that suits your needs.</p><div class="hero-actions" style="justify-content:center"><a class="button button-primary" href="/contact/">Talk to a Mentor ${arrow}</a><a class="button button-ghost" href="/courses/">Browse All Courses</a></div></div></div></section>`;
}

function aboutPage() {
  const principleIcons = [
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M4 18c.6-1 1.4-1.5 2.5-1.5H20M8 7h8M8 10h6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3 4 7v5c0 4.5 3.4 7.7 8 9 4.6-1.3 8-4.5 8-9V7l-8-4Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="m8.5 12 2.2 2.2 4.8-5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m12 2 1.8 7.2L21 12l-7.2 1.8L12 21l-1.8-7.2L3 12l7.2-2.8L12 2Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 18V6m0 12h14M8 15l3-4 3 2 4-6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="8" cy="15" r="1" fill="currentColor"/><circle cx="18" cy="7" r="1" fill="currentColor"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 21s-7-4.3-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.7-7 10-7 10Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21 12a9 9 0 1 1-3-6.7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="m9 12 2.2 2.2L21 5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  ];
  const principles = [
    ['Project-oriented learning', 'Explore practical examples that connect AI concepts with real-world applications.'],
    ['Structured learning paths', 'Discover topics ranging from AI fundamentals to Generative AI, Agentic AI, and data.'],
    ['Relevant skills and tools', 'Explore technologies and concepts for different learning goals and interests.'],
    ['Career-focused exploration', 'Understand how skills relate to roles while recognising that career outcomes vary.'],
    ['Flexible learning', 'Explore topics according to your interests, existing knowledge, and preferred pace.'],
    ['Continuous learning', 'Keep exploring as AI tools, techniques, and applications evolve.']
  ];
  const facts = [
    ['06', 'Learning paths', 'AI Training, Generative AI, Agentic AI, AI Courses, Data Science and Data Analytics.'],
    ['08', 'Modules per path', 'Each learning path is structured into eight progressive, connected modules.'],
    ['48', 'Structured modules', 'Concepts, practical workflows, project ideas and responsible-use guidance.'],
    ['100%', 'Self-paced', 'Explore the topics, order and depth that fit your own goals and background.']
  ];
  return pageHero('About AI Courses Academy', 'Building the AI-ready workforce of tomorrow.', 'AI Courses Academy helps learners explore artificial intelligence and related fields through learning resources covering Generative AI, Agentic AI, Machine Learning, Data Science, Data Analytics, and more.') +
    `<section class="section"><div class="container about-lead-grid">
      <div class="about-copy" data-reveal><div class="eyebrow">Our Mission</div><h2>Technology changes. Practical skills matter.</h2><p>Artificial intelligence is changing how people analyse information, automate tasks, create content, and solve problems. We bring AI and data learning areas together so visitors can explore subjects, understand different skills, and identify learning paths aligned with their interests.</p><p>We encourage learners to understand fundamentals, explore relevant tools, practise with real-world examples, and evaluate results critically.</p>
        <div class="hero-actions"><a class="button button-primary" href="/courses/">Explore learning areas <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></a></div>
      </div>
      <div class="about-media" data-reveal data-spot style="--reveal-delay:120ms"><img src="/public/aicourse1.jpg" alt="AI and a humanoid robot connected through a global network" loading="lazy"><img src="/public/datascience.jpg" alt="Data science workstation with code and visualizations" loading="lazy"><img src="/public/generative_ai.webp" alt="Generative AI supporting creative and knowledge work" loading="lazy"><span class="about-media-badge">AI · Data · Agents</span></div>
    </div></section>` +
    `<section class="section-tight"><div class="container"><div class="section-header" data-reveal><div><div class="eyebrow">By the numbers</div><h2>A structured map of AI and data learning.</h2></div><p class="section-intro">Every learning area follows the same clear shape, so you always know how far a path goes before you start.</p></div>
      <div class="about-numbers-grid">${facts.map((f, i) => `<article class="about-number" data-reveal data-spot style="--reveal-delay:${i * 80}ms"><strong>${f[0]}</strong><h3 style="margin:0 0 6px;font:600 15px var(--app-font-display)">${f[1]}</h3><p>${f[2]}</p></article>`).join('')}</div>
    </div></section>` +
    `<section class="section"><div class="container"><div class="section-header" data-reveal><div><div class="eyebrow">How we approach learning</div><h2>Six principles behind every path.</h2></div><p class="section-intro">Guidance that keeps the focus on understanding, practice, and responsible, critical use of AI.</p></div>
      <div class="why-grid">${principles.map((item, i) => `<article class="why-card" data-reveal data-spot style="--reveal-delay:${i * 70}ms"><div class="why-icon">${principleIcons[i]}</div><h3>${item[0]}</h3><p>${item[1]}</p></article>`).join('')}</div>
    </div></section>` +
    `<section class="section-tight"><div class="container cta-panel"><div class="eyebrow">Our approach</div><h2>Learn, experiment, and evaluate.</h2><p>AI learning involves more than terminology. Ask questions, practise with tools, check whether outputs are accurate, protect data privacy, and apply critical thinking and responsible AI principles.</p><div class="hero-actions"><a class="button button-primary" href="/courses/">Explore All Courses</a><a class="button button-ghost" href="/contact/">Talk to a Mentor</a></div></div></section>`;
}

function blogPage() {
  return pageHero('AI Learning Blog', 'Articles, guides & AI insights.', 'Practical reads on Generative AI, Agentic AI, Data Science, and career learning.') +
    `<section class="section"><div class="container"><div class="blog-toolbar"><div class="search-wrap"><input id="blog-search" class="text-input" type="search" placeholder="Search articles..." aria-label="Search articles"></div></div><div class="blog-list" id="blog-list"><p class="muted">Loading articles...</p></div></div></section>`;
}

function blogCover(p) {
  if (p.coverImage) return `<div class="blog-card-cover"><img src="${p.coverImage}" alt="" loading="lazy"></div>`;
  return `<div class="blog-card-cover blog-card-cover-fallback" data-hue="${(String(p.category).length * 37) % 360}"><span>${p.category}</span></div>`;
}

async function loadBlog() {
  try {
    const response = await fetch('/blogs/blogs.json');
    const posts = await response.json();
    const list = document.getElementById('blog-list');
    const live = posts.filter(p => p.status !== 'draft');
    const render = (query = '') => {
      const filtered = live.filter(p => (`${p.title} ${p.excerpt} ${p.category} ${p.tags?.join(' ')}`).toLowerCase().includes(query.toLowerCase()));
      list.innerHTML = filtered.length ? filtered.map(p => `<a class="blog-card" data-spot href="/blog/${p.slug}/">${blogCover(p)}<span class="article-tag">${p.category}</span><h2>${p.title}</h2><p>${p.excerpt}</p><div class="article-meta"><span>${p.publishedAt}</span><span>${p.readTime}</span></div></a>`).join('') : '<div class="blog-empty">No articles match your search.</div>';
    };
    render();
    document.getElementById('blog-search')?.addEventListener('input', e => render(e.target.value));
  } catch {
    document.getElementById('blog-list').innerHTML = '<div class="blog-empty">Blog articles could not be loaded.</div>';
  }
}

async function articlePage() {
  const slug = location.pathname.split('/').filter(Boolean).pop();
  const main = document.getElementById('main');
  try {
    const posts = await (await fetch('/blogs/blogs.json')).json();
    const post = posts.find(p => p.slug === slug);
    if (!post) { main.innerHTML = notFound(); return; }
    document.title = `${post.title} | AI Courses Academy`;
    const cover = post.coverImage ? `<img class="article-cover" src="${post.coverImage}" alt="" loading="lazy">` : '';
    const initials = String(post.author).split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
    const authorBox = `<div class="author-box"><div class="author-box-avatar">${initials}</div><div class="author-box-text"><span class="author-box-label">Written by</span><span class="author-box-name">${post.author}</span><p class="author-box-bio">Exploring practical AI and data learning at AI Courses Academy — concepts, tools, and responsible use.</p></div></div>`;
    main.innerHTML = `<article class="article-page"><div class="breadcrumbs"><ol><li><a href="/">Home</a></li><li>/</li><li><a href="/blog/">Blog</a></li><li>/</li><li aria-current="page">${post.category}</li></ol></div><div class="eyebrow">${post.category}</div><h1>${post.title}</h1><p class="article-dek">${post.excerpt}</p><div class="article-byline"><span>${post.author} · ${post.publishedAt} · ${post.readTime}</span></div>${cover}<div class="article-content">${post.sections.map(s => s.type === 'heading' ? `<h2>${s.content}</h2>` : s.type === 'image' ? (s.content ? `<img src="${s.content}" alt="" loading="lazy">` : '') : s.type === 'text' ? s.content : '').join('')}</div>${authorBox}<div class="share-row"><span>Share</span><a class="button button-ghost button-small" href="/blog/">← Back to Blog</a><a class="button button-primary button-small" href="/contact/">Talk to a Mentor</a></div></article>`;
  } catch {
    main.innerHTML = notFound();
  }
}

function contactPage() {
  const ico = {
    phone: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6.5 3h3l1.5 5-2 1.5a12 12 0 0 0 5 5l1.5-2 5 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5a2 2 0 0 1 2-2Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
    wa: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.6-4A8 8 0 1 1 20 11.5Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5.5 0 1-.5 1-1l-1.5-1-1 .7A4 4 0 0 1 10 10.5l.7-1-1-1.5c-.5 0-1 .5-1 1Z" fill="currentColor"/></svg>',
    mail: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" stroke-width="1.5"/><path d="m4 7 8 6 8-6" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
    clock: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.5"/><path d="M12 7v5l3 2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };
  const copyIco = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2" stroke="currentColor" stroke-width="1.6"/><path d="M5 15V5a2 2 0 0 1 2-2h8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
  return `<section class="page-hero contact-hero"><div class="container">
      <div class="eyebrow" data-reveal>Get in touch</div>
      <h1 class="display" data-reveal style="--reveal-delay:80ms">Talk to an AI Courses Academy mentor.</h1>
      <p data-reveal style="--reveal-delay:150ms">Ask about course options, learning paths, prerequisites, and team training. Pick whichever way is easiest for you — call, WhatsApp, or email.</p>
      <div class="contact-live" data-reveal style="--reveal-delay:220ms"><span class="contact-live-dot"></span> We read and reply to every enquiry</div>
    </div></section>
    <section class="contact-methods"><div class="container contact-cards">
      <article class="contact-card" data-reveal data-spot><div class="contact-card-ico">${ico.phone}</div><small>Call us</small><strong>+91 92189 89199</strong><p>Speak to a mentor about courses, prerequisites, and learning paths.</p><div class="contact-card-actions"><a class="button button-primary button-small" href="tel:+919218989199">Call now</a><button class="copy-btn" type="button" data-copy="+919218989199">${copyIco}<span>Copy</span></button></div></article>
      <article class="contact-card contact-card-wa" data-reveal data-spot style="--reveal-delay:90ms"><div class="contact-card-ico">${ico.wa}</div><small>WhatsApp</small><strong>Chat on WhatsApp</strong><p>Send a quick message and share what you would like to learn.</p><div class="contact-card-actions"><a class="button button-primary button-small" href="https://wa.me/919218989199" target="_blank" rel="noopener noreferrer">Open chat</a><button class="copy-btn" type="button" data-copy="+919218989199">${copyIco}<span>Copy</span></button></div></article>
      <article class="contact-card" data-reveal data-spot style="--reveal-delay:180ms"><div class="contact-card-ico">${ico.mail}</div><small>Email</small><strong>aicourses.25@gmail.com</strong><p>Prefer writing? Email us and we will get back with guidance.</p><div class="contact-card-actions"><a class="button button-primary button-small" href="mailto:aicourses.25@gmail.com">Send email</a><button class="copy-btn" type="button" data-copy="aicourses.25@gmail.com">${copyIco}<span>Copy</span></button></div></article>
    </div></section>
    <section class="section contact-main"><div class="container contact-layout">
      <aside class="contact-side" data-reveal><div class="eyebrow">Free mentor consultation</div><h2>Tell us what you want to learn.</h2><p>Share your background and goals, and we will suggest a suitable learning path from across our AI and data areas.</p>
        <ul class="contact-facts">
          <li><span>${ico.phone}</span><div><small>Phone</small><a href="tel:+919218989199">+91 92189 89199</a></div></li>
          <li><span>${ico.mail}</span><div><small>Email</small><a href="mailto:aicourses.25@gmail.com">aicourses.25@gmail.com</a></div></li>
          <li><span>${ico.clock}</span><div><small>Response</small><span>We reply to every enquiry, usually within a day.</span></div></li>
        </ul>
      </aside>
      <div class="contact-form-live" data-reveal style="--reveal-delay:120ms">
        <div class="form-progress"><span>Your enquiry</span><div class="form-progress-bar"><i data-progress-fill></i></div><span data-progress-pct>0%</span></div>
        <form id="contact-form">
          <div class="form-grid"><label class="field"><span class="field-label">Name</span><input name="name" class="text-input" required></label><label class="field"><span class="field-label">Email</span><input name="email" type="email" class="text-input" required></label><label class="field"><span class="field-label">Phone</span><input name="phone" class="text-input" required></label><label class="field"><span class="field-label">Preferred contact</span><select name="via" class="select-input"><option>WhatsApp</option><option>Phone call</option><option>Email</option></select></label></div>
          <div class="field full"><span class="field-label">Area of interest</span><div class="interest-chips">${courses.map(c => `<button type="button" class="interest-chip" data-interest="${c.title}" aria-pressed="false">${c.title}</button>`).join('')}</div></div>
          <label class="field full"><span class="field-label">Message</span><textarea name="message" class="text-input" rows="5" placeholder="Tell us what you want to learn and your current background..." required></textarea></label>
          <div class="form-actions"><button class="button button-primary" type="submit">Send via WhatsApp <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button><a class="button button-ghost" href="tel:+919218989199">Call now</a></div>
        </form>
      </div>
    </div></section>`;
}

function notFound() {
  return `<section class="section"><div class="container" style="text-align:center"><div class="eyebrow">404 / not found</div><h1 class="display" style="font-size:clamp(65px,13vw,150px)">Not here.</h1><p class="muted">The page you were looking for doesn't exist.</p><a class="button button-primary" href="/">Back to Home</a></div></section>`;
}

function setupPage() {
  const path = location.pathname.replace(/\/+$/, '') || '/';
  const main = document.getElementById('main');

  // Known valid routes — anything outside these is a 404
  const knownRoutes = new Set([
    '/', '/courses', '/about', '/blog', '/contact',
    '/ai-courses', '/ai-training', '/generative-ai',
    '/agentic-ai-course', '/data-science', '/data-analytics'
  ]);
  const isBlogArticle = path.startsWith('/blog/') && path !== '/blog';
  const isKnown = knownRoutes.has(path) || isBlogArticle;

  // If the URL isn't a known route, show 404 regardless of pre-rendered content
  if (!isKnown) {
    main.innerHTML = notFound();
    document.title = '404 — Page Not Found | AI Courses Academy';
    setupCopyButtons();
    return;
  }

  // If the page already has pre-rendered HTML content, skip injection (SSG/hardcoded pages)
  const isPreRendered = main && main.children.length > 0;
  if (!isPreRendered) {
    if (path === '/') main.innerHTML = homePage();
    else if (path === '/courses') main.innerHTML = coursesPage();
    else if (path === '/about') main.innerHTML = aboutPage();
    else if (path === '/blog') { main.innerHTML = blogPage(); loadBlog(); }
    else if (isBlogArticle) { articlePage(); return; }
    else if (path === '/contact') { main.innerHTML = contactPage(); setupContactPage(); }
    else if (coursePages[path.replace('/', '')]) main.innerHTML = coursePage(path.replace('/', ''));
    else main.innerHTML = notFound();
  }

  // Blog article pages always need dynamic loading
  if (isBlogArticle) { articlePage(); return; }
  // Contact page interactivity always needs setup
  if (path === '/contact' || path === '/contact/') setupContactPage();

  document.querySelector('#course-search')?.addEventListener('input', e => {
    const q = e.target.value.toLowerCase();
    document.querySelectorAll('#course-grid [data-search]').forEach(card => card.style.display = card.dataset.search.includes(q) ? '' : 'none');
  });

  setupCopyButtons();
}

function setupCopyButtons() {
  document.querySelectorAll('.copy-btn[data-copy]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      const label = btn.querySelector('span');
      const original = label ? label.textContent : '';
      try {
        if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(value);
        else { const t = document.createElement('textarea'); t.value = value; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); }
        btn.classList.add('is-copied');
        if (label) label.textContent = 'Copied';
        setTimeout(() => { btn.classList.remove('is-copied'); if (label) label.textContent = original; }, 1600);
      } catch { /* clipboard blocked — ignore */ }
    });
  });
}

/* ─────────────────────────────────────────────────────────────────────
   EmailJS credentials
   Service ID and Template ID from emailjs.com dashboard.
   Public Key is initialised in contact/index.html <head> via emailjs.init()
   ──────────────────────────────────────────────────────────────────── */
const EMAILJS_SERVICE_ID  = 'service_cgqa90l';
const EMAILJS_TEMPLATE_ID = 'template_xt1ueuc';

function setupContactPage() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  /* ── progress bar ──────────────────────────────────────────────── */
  const fill = form.closest('.contact-form-live')?.querySelector('[data-progress-fill]');
  const pct  = form.closest('.contact-form-live')?.querySelector('[data-progress-pct]');
  const tracked = ['name', 'email', 'phone'];
  const updateProgress = () => {
    const courseVal = (form.elements['course']?.value || '').trim();
    const msgVal    = (form.elements['message']?.value || '').trim();
    let done = tracked.filter(n => (form.elements[n]?.value || '').trim().length > 1).length;
    if (courseVal && courseVal !== '') done += 1;
    if (msgVal.length > 2) done += 0.5; // message is optional — partial credit
    const ratio = Math.min(done / (tracked.length + 1), 1);
    if (fill) fill.style.transform = `scaleX(${ratio})`;
    if (pct)  pct.textContent = `${Math.round(ratio * 100)}%`;
  };
  form.addEventListener('input', updateProgress);
  form.addEventListener('change', updateProgress);
  updateProgress();

  /* ── submit ────────────────────────────────────────────────────── */
  form.addEventListener('submit', async e => {
    e.preventDefault();

    const btn = form.querySelector('[type=submit]');
    const errorEl = document.getElementById('form-error');
    const data = new FormData(form);
    const name   = (data.get('name')    || '').trim();
    const email  = (data.get('email')   || '').trim();
    const phone  = (data.get('phone')   || '').trim();
    const course = (data.get('course')  || '').trim();
    const message = (data.get('message') || '').trim();

    // Basic validation
    if (!name || !email || !phone || !course) {
      if (errorEl) errorEl.hidden = false;
      // Focus first empty required field
      const firstEmpty = ['name','email','phone','course'].find(n => !(data.get(n)||'').trim());
      if (firstEmpty) form.elements[firstEmpty]?.focus();
      return;
    }
    if (errorEl) errorEl.hidden = true;

    // Loading state
    btn.setAttribute('data-loading', '');
    btn.textContent = 'Sending…';

    /* ── 1. Send email via EmailJS ──────────────────────────────── */
    const emailSent = await sendViaEmailJS({ name, email, phone, course, message });

    // Remove loading state
    btn.removeAttribute('data-loading');

    /* ── 2. Show result then open WhatsApp ────────────────────────*/
    if (emailSent) {
      showFormSuccess(form, btn);
    } else {
      // Reset button to original state
      btn.innerHTML = 'Send enquiry <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      // Show a brief error note — form still works, WhatsApp still opens
      if (errorEl) {
        errorEl.textContent = 'Email delivery failed — but we\'re opening WhatsApp so you can still reach us.';
        errorEl.hidden = false;
      }
    }

    /* Always open WhatsApp — primary contact channel */
    const waLines = [
      `Hi, I'm ${name}.`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Interested in: ${course}`,
      message ? `Message: ${message}` : ''
    ].filter(Boolean);
    setTimeout(() => {
      window.open(
        `https://wa.me/919218989199?text=${encodeURIComponent(waLines.join('\n'))}`,
        '_blank', 'noopener,noreferrer'
      );
    }, emailSent ? 800 : 0);
  });
}

/* ── EmailJS sender ──────────────────────────────────────────────── */
async function sendViaEmailJS({ name, email, phone, course, message }) {
  // Guard: emailjs SDK must be loaded (only present on the contact page)
  if (typeof emailjs === 'undefined') {
    console.warn('EmailJS SDK not loaded on this page.');
    return false;
  }

  try {
    // v4 API: init() is called in the page <head>, send() takes 3 args only
    // Template variables: {{name}} {{email}} {{contact}} {{course}} {{message}}
    const response = await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      {
        name:    name,
        email:   email,
        contact: phone,
        course:  course,
        message: message || '—'
      }
    );
    return response.status === 200;
  } catch (err) {
    console.error('EmailJS error:', err.text || err);
    return false;
  }
}

/* ── Success state ───────────────────────────────────────────────── */
function showFormSuccess(form, btn) {
  // Replace the form with a thank-you message
  const wrapper = form.closest('.contact-form-live') || form.parentElement;
  wrapper.innerHTML = `
    <div class="contact-success">
      <div class="contact-success-icon">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <circle cx="20" cy="20" r="19" stroke="currentColor" stroke-width="2"/>
          <path d="M12 20l6 6L28 14" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
      <h2>Message sent!</h2>
      <p>Thanks for reaching out. We've received your enquiry and will get back to you shortly.</p>
      <p class="contact-success-wa">We're also opening WhatsApp so you can chat directly.</p>
      <a class="button button-primary" href="/courses/">Explore courses</a>
    </div>`;
}

if (!document.getElementById('site-header')?.children.length) header();
else {
  // Re-attach mobile menu toggle for pre-rendered header
  const button = document.querySelector('.mobile-menu-btn');
  const mobile = document.querySelector('.mobile-nav');
  if (button && mobile) button.addEventListener('click', () => {
    const open = mobile.classList.toggle('open');
    button.setAttribute('aria-expanded', String(open));
  });
}
if (!document.getElementById('site-footer')?.children.length) footer();
setupPage();

function setupMotion() {
  if (!document.querySelector('.scroll-progress')) {
    const progress = document.createElement('div');
    progress.className = 'scroll-progress';
    progress.innerHTML = '<span></span>';
    document.body.prepend(progress);
  }

  document.documentElement.classList.add('motion-on');

  const revealObserver = 'IntersectionObserver' in window
    ? new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.dataset.revealed = 'true';
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px' })
    : null;

  document.querySelectorAll('[data-reveal]').forEach(el => {
    if (revealObserver) revealObserver.observe(el);
    else el.dataset.revealed = 'true';
  });

  const hero = document.querySelector('.hero');
  if (hero && !document.querySelector('.hero-net-canvas')) {
    const canvas = document.createElement('canvas');
    canvas.className = 'hero-net-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    hero.prepend(canvas);
    startNeuralCanvas(canvas);
  }

  document.querySelectorAll('[data-spot], .area-card, .why-tile, .hub-stage').forEach(el => {
    el.addEventListener('pointermove', event => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
      el.style.setProperty('--my', `${event.clientY - rect.top}px`);
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches && window.innerWidth > 900) {
        const x = ((event.clientY - rect.top) / rect.height - 0.5) * -8;
        const y = ((event.clientX - rect.left) / rect.width - 0.5) * 8;
        el.style.setProperty('--rx', `${x}deg`);
        el.style.setProperty('--ry', `${y}deg`);
      }
    });
    el.addEventListener('pointerleave', () => {
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    });
  });

  const hubNodes = [...document.querySelectorAll('[data-hub-node]')];
  const hubLines = [...document.querySelectorAll('.hub-ln')];
  if (hubNodes.length) {
    let activeIndex = 0;
    const activateHub = () => {
      hubNodes.forEach((node, i) => node.classList.toggle('is-active', i === activeIndex));
      hubLines.forEach((line, i) => line.classList.toggle('is-active', i === activeIndex));
      activeIndex = (activeIndex + 1) % hubNodes.length;
    };
    activateHub();
    window.setInterval(activateHub, 1800);
  }

  document.querySelectorAll('.showcase-panels').forEach(group => {
    const panels = [...group.querySelectorAll('[data-showcase-panel]')];
    const activate = index => panels.forEach((panel, i) => panel.classList.toggle('is-active', i === index));
    panels.forEach((panel, i) => {
      panel.addEventListener('pointerenter', event => { if (event.pointerType !== 'touch') activate(i); });
      panel.addEventListener('focus', () => activate(i));
      panel.addEventListener('click', event => {
        const coarse = matchMedia('(hover: none)').matches;
        if (coarse && !panel.classList.contains('is-active')) { event.preventDefault(); activate(i); }
      });
    });
  });

  const whyTiles = [...document.querySelectorAll('.why-tile')];
  if (whyTiles.length) {
    let whyIndex = 0;
    const activateWhy = () => {
      whyTiles.forEach((tile, i) => tile.classList.toggle('is-active', i === whyIndex));
      whyIndex = (whyIndex + 1) % whyTiles.length;
    };
    activateWhy();
    window.setInterval(activateWhy, 2800);
  }

  document.querySelectorAll('[data-course-map]').forEach(map => {
    const courseKey = map.dataset.courseMap;
    const buttons = [...map.querySelectorAll('[data-topic-button]')];
    const links = [...map.querySelectorAll('.course-map-link')];
    const title = map.querySelector('[data-map-title]');
    const copy = map.querySelector('[data-map-copy]');
    const icon = map.querySelector('.course-map-current-icon');
    const count = map.querySelector('[data-topic-count]');
    let activeIndex = 0;
    const activateTopic = index => {
      activeIndex = (index + buttons.length) % buttons.length;
      buttons.forEach((button, i) => {
        const active = i === activeIndex;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', String(active));
      });
      links.forEach((link, i) => link.classList.toggle('is-active', i === activeIndex));
      title.textContent = coursePages[courseKey].topics[activeIndex];
      copy.textContent = courseDetailContent[courseKey].focus[activeIndex];
      icon.replaceChildren(buttons[activeIndex].querySelector('svg').cloneNode(true));
      icon.firstElementChild.setAttribute('aria-hidden', 'true');
      map.querySelector('.course-map-focus').textContent = `TOPIC ${String(activeIndex + 1).padStart(2, '0')} / ${String(buttons.length).padStart(2, '0')}`;
      count.textContent = `${String(activeIndex + 1).padStart(2, '0')} / ${String(buttons.length).padStart(2, '0')} TOPICS`;
    };
    buttons.forEach((button, i) => button.addEventListener('click', () => activateTopic(i)));
    map.querySelector('[data-topic-prev]').addEventListener('click', () => activateTopic(activeIndex - 1));
    map.querySelector('[data-topic-next]').addEventListener('click', () => activateTopic(activeIndex + 1));

    const stage = map.querySelector('.course-map-stage');
    stage.addEventListener('pointermove', event => {
      if (event.pointerType === 'touch' || window.innerWidth <= 720 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const rect = stage.getBoundingClientRect();
      const rx = ((event.clientY - rect.top) / rect.height - 0.5) * -7;
      const ry = ((event.clientX - rect.left) / rect.width - 0.5) * 7;
      stage.style.setProperty('--map-rx', `${rx}deg`);
      stage.style.setProperty('--map-ry', `${ry}deg`);
    });
    stage.addEventListener('pointerleave', () => {
      stage.style.setProperty('--map-rx', '0deg');
      stage.style.setProperty('--map-ry', '0deg');
    });
    activateTopic(0);
  });

  document.querySelectorAll('[data-course-journey]').forEach(journey => {
    const courseKey = journey.dataset.courseJourney;
    const config = courseDetailContent[courseKey];
    const course = coursePages[courseKey];
    const tabs = [...journey.querySelectorAll('[data-journey-index]')];
    const panel = journey.querySelector('[role="tabpanel"]');
    let activeIndex = 0;
    const phases = [
      { title: 'Find your starting point', label: 'Discover', text: `Begin with ${course.title.toLowerCase()} fundamentals and connect them to the goals you want to achieve. ${config.audience}` },
      { title: 'Build your understanding', label: 'Learn', text: `Move through ${course.modules.length} proposed modules, from ${course.modules[0].title.toLowerCase()} to ${course.modules[course.modules.length - 1].title.toLowerCase()}. Each step builds on the last.` },
      { title: 'Put ideas to work', label: 'Build', text: `${config.projects[0][0]} — ${config.projects[0][1]}` },
      { title: 'Explain what you have learned', label: 'Apply', text: `${config.outcomes[config.outcomes.length - 1]} Then reflect on limitations, responsible use, and what you would explore next.` }
    ];
    const activatePhase = index => {
      activeIndex = (index + tabs.length) % tabs.length;
      tabs.forEach((tab, i) => {
        const active = i === activeIndex;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
      });
      journey.querySelector('[data-journey-count]').textContent = `PHASE 0${activeIndex + 1} / 0${tabs.length}`;
      journey.querySelector('[data-journey-title]').textContent = phases[activeIndex].title;
      journey.querySelector('[data-journey-copy]').textContent = phases[activeIndex].text;
      journey.querySelector('[data-journey-progress]').style.transform = `scaleX(${(activeIndex + 1) / tabs.length})`;
      panel.setAttribute('aria-labelledby', tabs[activeIndex].id);
      panel.animate([{ opacity: 0.65, transform: 'translateY(7px)' }, { opacity: 1, transform: 'translateY(0)' }], {
        duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 280,
        easing: 'cubic-bezier(.2,.7,.2,1)'
      });
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => activatePhase(i));
      tab.addEventListener('keydown', event => {
        let next = activeIndex;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (activeIndex + 1) % tabs.length;
        else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (activeIndex - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = tabs.length - 1;
        else return;
        event.preventDefault();
        activatePhase(next);
        tabs[next].focus();
      });
    });
    journey.querySelector('[data-journey-next]').addEventListener('click', () => {
      activatePhase(activeIndex + 1);
      tabs[activeIndex].focus();
    });
  });

  document.querySelectorAll('.course-curriculum .acc-trigger, .course-faq .acc-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.acc-item');
      const willOpen = !item.classList.contains('is-open');
      const accordion = trigger.closest('.acc');
      if (accordion.classList.contains('course-curriculum')) {
        accordion.querySelectorAll('.acc-item').forEach(other => {
          other.classList.remove('is-open');
          other.querySelector('.acc-trigger')?.setAttribute('aria-expanded', 'false');
        });
      }
      item.classList.toggle('is-open', willOpen);
      trigger.setAttribute('aria-expanded', String(willOpen));
    });
  });

  document.querySelectorAll('.course-curriculum').forEach(accordion => {
    const search = document.querySelector('[data-module-search-input]');
    const count = document.querySelector('[data-module-count]');
    const empty = document.querySelector('[data-module-empty]');
    const modules = [...accordion.querySelectorAll('[data-module-index]')];
    if (!search || !count || !empty) return;

    const updateResults = () => {
      const query = search.value.trim().toLowerCase();
      let visible = 0;
      modules.forEach(module => {
        const matches = !query || module.dataset.moduleSearch.includes(query);
        module.hidden = !matches;
        if (matches) visible += 1;
      });
      count.textContent = query ? `Showing ${visible} of ${modules.length} modules` : `Showing all ${modules.length} modules`;
      empty.hidden = visible > 0;
    };

    search.addEventListener('input', updateResults);
    document.querySelector('[data-focus-module-search]')?.addEventListener('click', () => search.focus());
    document.addEventListener('keydown', event => {
      const target = event.target;
      const typing = target instanceof HTMLElement && (target.isContentEditable || /INPUT|TEXTAREA|SELECT/.test(target.tagName));
      if (event.key === '/' && !typing && !event.ctrlKey && !event.metaKey && !event.altKey) {
        event.preventDefault();
        search.focus();
      } else if (event.key === 'Escape' && document.activeElement === search && search.value) {
        search.value = '';
        updateResults();
      }
    });
  });

  document.querySelectorAll('[data-build-path]').forEach(button => {
    const builder = button.closest('.course-path-builder');
    const courseKey = document.querySelector('[data-course-map]')?.dataset.courseMap;
    const course = coursePages[courseKey];
    const output = builder.querySelector('[data-path-result]');
    const level = builder.querySelector('[data-path-level]');
    const focus = builder.querySelector('[data-path-focus]');
    const focusPatterns = {
      foundations: /introduction|fundament|concept|statistics|probability|data literacy|python programming|basic/i,
      practice: /workflow|application|tool|project|analysis|visual|sql|excel|power bi|retrieval|orchestration|prompt|case study|business intelligence|implement|deployment|hands-on/i,
      technical: /python|programming|api|integration|machine learning|model|neural|tool calling|architecture|database|data pipeline|cloud|automation|deployment|statistical learning/i,
      responsible: /responsible|evaluation|test|privacy|security|quality|ethical|validation|governance|interpret|bias/i
    };

    button.addEventListener('click', () => {
      const fallback = level.value === 'beginner' ? [0, 1, 2] : level.value === 'familiar' ? [2, 3, 4] : [5, 6, 7];
      const matches = course.modules
        .map((module, index) => ({ index, text: `${module.title} ${module.description} ${module.topics.join(' ')}` }))
        .filter(module => focusPatterns[focus.value].test(module.text))
        .map(module => module.index);
      const preferred = level.value === 'beginner' ? [0, ...matches] : level.value === 'technical' ? [...matches].reverse() : matches;
      const suggestions = [...new Set([...preferred, ...fallback])].slice(0, 3);
      const label = document.createElement('span');
      label.textContent = 'SUGGESTED STARTING MODULES';
      const list = document.createElement('ol');

      suggestions.forEach(index => {
        const item = document.createElement('li');
        const moduleButton = document.createElement('button');
        moduleButton.type = 'button';
        moduleButton.className = 'course-path-module';
        moduleButton.textContent = course.modules[index].title;
        moduleButton.addEventListener('click', () => {
          const curriculum = document.querySelector('.course-curriculum');
          const search = document.querySelector('[data-module-search-input]');
          if (search && search.value) {
            search.value = '';
            search.dispatchEvent(new Event('input', { bubbles: true }));
          }
          const module = curriculum.querySelector(`[data-module-index="${index}"]`);
          const trigger = module.querySelector('.acc-trigger');
          if (!module.classList.contains('is-open')) trigger.click();
          module.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
          trigger.focus({ preventScroll: true });
        });
        item.append(moduleButton);
        list.append(item);
      });

      const note = document.createElement('p');
      note.className = 'course-path-note';
      note.textContent = 'Suggested from the proposed outline; confirm the final syllabus with the course provider.';
      output.replaceChildren(label, list, note);
    });
  });

  window.addEventListener('scroll', () => {
    const header = document.querySelector('.site-header');
    header?.toggleAttribute('data-scrolled', window.scrollY > 20);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const progress = document.querySelector('.scroll-progress span');
    if (progress) progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  }, { passive: true });
}

function startNeuralCanvas(canvas) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  let width = 0;
  let height = 0;
  let points = [];
  const pointer = { x: -1000, y: -1000 };

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(75, Math.max(28, Math.floor(width / 18)));
    points = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.18,
      vy: (Math.random() - 0.5) * 0.18,
      r: Math.random() * 1.2 + 0.4
    }));
  };

  canvas.parentElement?.addEventListener('pointermove', event => {
    const rect = canvas.getBoundingRect?.() || canvas.getBoundingClientRect();
    pointer.x = event.clientX - rect.left;
    pointer.y = event.clientY - rect.top;
  });
  canvas.parentElement?.addEventListener('pointerleave', () => {
    pointer.x = -1000;
    pointer.y = -1000;
  });

  const draw = () => {
    ctx.clearRect(0, 0, width, height);
    for (const p of points) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;
      if (p.y < -10) p.y = height + 10;
      if (p.y > height + 10) p.y = -10;
    }

    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const dx = points[i].x - points[j].x;
        const dy = points[i].y - points[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 110) {
          ctx.strokeStyle = `rgba(83, 221, 205, ${0.13 * (1 - dist / 110)})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(points[i].x, points[i].y);
          ctx.lineTo(points[j].x, points[j].y);
          ctx.stroke();
        }
      }
    }

    for (const p of points) {
      const dx = p.x - pointer.x;
      const dy = p.y - pointer.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 150) {
        ctx.strokeStyle = `rgba(255, 130, 112, ${0.24 * (1 - dist / 150)})`;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(pointer.x, pointer.y);
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(117, 244, 221, .72)';
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(draw);
  };

  resize();
  window.addEventListener('resize', resize);
  requestAnimationFrame(draw);
}

setupMotion();
