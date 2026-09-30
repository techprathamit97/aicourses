import { useEffect, useMemo, useState, type CSSProperties, type FormEvent, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ArrowRight, Award, BookOpen, BrainCircuit, Check, ChevronDown, ChevronRight, Clipboard, Cloud, Code2, Database, ExternalLink, Flame, Globe, Layers, Menu, MessageCircle, Mic, Monitor, Play, Search, Shield, Sparkles, Star, Target, Terminal, TrendingUp, Users, Video, Wand2, X, Zap } from 'lucide-react';
import { Link, Route, Switch, useLocation, useParams, Router as WouterRouter } from 'wouter';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { fetchBlogPosts, fetchBlogPost, formatDate, type BlogPost } from '@/lib/blogStore';

const queryClient = new QueryClient();
// blog data is fetched from /blogs/blogs.json at runtime

export type CourseCategory = 'GENAI' | 'ML' | 'DEV' | 'DATA' | 'CLOUD' | 'SECURITY' | 'AUTOMATION' | 'BUSINESS';

export type Course = {
  id: string;
  title: string;
  summary: string;
  modules: string;
  students: string;
  badge: string;
  badgeColor: string;
  category: CourseCategory;
  categoryLabel: string;
  icon: ReactNode;
  description: string;
  outcomes: string[];
  curriculum: { title: string; topics: string[] }[];
};

const courses: Course[] = [
  // GENAI
  {
    id: 'generative-ai-mastery',
    title: 'Generative AI Mastery',
    summary: 'Master ChatGPT, Gemini, Claude & AI workflows.',
    modules: '48+',
    students: '28k+',
    badge: 'TRENDING',
    badgeColor: 'teal',
    category: 'GENAI',
    categoryLabel: 'Generative AI',
    icon: <Sparkles size={16} />,
    description: 'Become proficient with the most powerful generative AI tools — ChatGPT, Gemini, Claude, and beyond. Build real AI workflows, automate tasks, and learn to craft prompts that deliver consistent results across every model.',
    outcomes: ['Master ChatGPT, Gemini, and Claude for professional workflows', 'Design multi-step AI pipelines for real business tasks', 'Build custom GPTs and AI assistants', 'Understand model strengths and when to use each tool'],
    curriculum: [
      { title: 'Foundations of Generative AI', topics: ['What LLMs are and how they work', 'ChatGPT deep dive', 'Gemini and Claude comparison'] },
      { title: 'Advanced Prompting', topics: ['Chain-of-thought prompting', 'System prompts and personas', 'Structured output techniques'] },
      { title: 'AI Workflows', topics: ['Connecting AI tools together', 'Automation with AI', 'Real project case studies'] },
    ],
  },
  {
    id: 'prompt-engineering',
    title: 'Prompt Engineering',
    summary: 'Advanced prompting & AI systems.',
    modules: '32+',
    students: '24k+',
    badge: 'HOT',
    badgeColor: 'coral',
    category: 'GENAI',
    categoryLabel: 'Generative AI',
    icon: <Wand2 size={16} />,
    description: 'Go beyond basic prompting. Learn advanced techniques used by AI engineers — from few-shot learning to ReAct patterns — and build AI systems that produce reliable, high-quality outputs at scale.',
    outcomes: ['Apply advanced prompting frameworks (CoT, ReAct, Tree of Thought)', 'Design prompt templates for production systems', 'Evaluate and improve prompt reliability', 'Build prompt libraries for teams'],
    curriculum: [
      { title: 'Prompting Fundamentals', topics: ['Zero-shot vs few-shot prompting', 'Instruction clarity', 'Output formatting'] },
      { title: 'Advanced Frameworks', topics: ['Chain-of-thought', 'ReAct patterns', 'Self-consistency'] },
      { title: 'Production Prompting', topics: ['Version control for prompts', 'Testing and evaluation', 'Team prompt management'] },
    ],
  },
  {
    id: 'llm-engineering',
    title: 'LLM Engineering',
    summary: 'Build production-ready large language model apps.',
    modules: '44+',
    students: '17k+',
    badge: 'ADVANCED',
    badgeColor: 'purple',
    category: 'GENAI',
    categoryLabel: 'Generative AI',
    icon: <BrainCircuit size={16} />,
    description: 'Learn to build, fine-tune, and deploy large language model applications that work in production. Covers everything from API integration to RAG pipelines, evaluation frameworks, and cost optimization.',
    outcomes: ['Integrate LLM APIs into full applications', 'Build RAG systems and retrieval pipelines', 'Fine-tune models for specific domains', 'Evaluate and monitor LLM quality at scale'],
    curriculum: [
      { title: 'LLM Architecture', topics: ['Transformer basics', 'Tokenisation and context windows', 'API integration patterns'] },
      { title: 'RAG and Retrieval', topics: ['Vector databases', 'Embedding models', 'Chunking strategies'] },
      { title: 'Production Deployment', topics: ['Cost optimisation', 'Latency and caching', 'Evaluation frameworks'] },
    ],
  },
  {
    id: 'agentic-ai',
    title: 'Agentic AI',
    summary: 'Build autonomous AI agents and workflows.',
    modules: '38+',
    students: '19k+',
    badge: 'TRENDING',
    badgeColor: 'teal',
    category: 'GENAI',
    categoryLabel: 'Generative AI',
    icon: <Target size={16} />,
    description: 'Learn to build AI agents that plan, reason, and act autonomously. Covers multi-agent systems, tool use, memory, and orchestration frameworks — the frontier of applied AI development.',
    outcomes: ['Build agents with memory, tool use, and planning', 'Design multi-agent pipelines', 'Use LangGraph and AutoGen frameworks', 'Test and monitor agent behaviour'],
    curriculum: [
      { title: 'Agent Foundations', topics: ['What agents are and why they matter', 'Tool use and function calling', 'Memory types'] },
      { title: 'Orchestration', topics: ['LangGraph workflows', 'Multi-agent systems', 'Human-in-the-loop patterns'] },
      { title: 'Agentic Apps', topics: ['Research agents', 'Code agents', 'Business process automation'] },
    ],
  },
  {
    id: 'rag-systems',
    title: 'RAG Systems',
    summary: 'Learn Retrieval Augmented Generation systems.',
    modules: '26+',
    students: '12k+',
    badge: 'NEW',
    badgeColor: 'green',
    category: 'GENAI',
    categoryLabel: 'Generative AI',
    icon: <Layers size={16} />,
    description: 'Master Retrieval Augmented Generation — the technique behind most production AI applications. Learn to build RAG pipelines that connect LLMs to your own data for accurate, grounded answers.',
    outcomes: ['Build end-to-end RAG pipelines', 'Choose and optimise vector databases', 'Implement advanced retrieval strategies', 'Evaluate RAG quality and reduce hallucinations'],
    curriculum: [
      { title: 'RAG Fundamentals', topics: ['Why RAG exists', 'Embeddings and similarity search', 'Basic pipeline architecture'] },
      { title: 'Advanced Retrieval', topics: ['Hybrid search', 'Re-ranking', 'Query transformation'] },
      { title: 'Production RAG', topics: ['Evaluation frameworks', 'Scaling strategies', 'Real-world case studies'] },
    ],
  },
  {
    id: 'langchain-development',
    title: 'LangChain Development',
    summary: 'Build AI apps using LangChain framework.',
    modules: '30+',
    students: '14k+',
    badge: 'POPULAR',
    badgeColor: 'orange',
    category: 'GENAI',
    categoryLabel: 'Generative AI',
    icon: <Code2 size={16} />,
    description: 'LangChain is the leading framework for building LLM-powered applications. Learn to use chains, agents, tools, and memory to build sophisticated AI apps that go far beyond simple chat interfaces.',
    outcomes: ['Build LLM apps with LangChain chains and agents', 'Integrate external tools and APIs', 'Implement conversational memory', 'Deploy LangChain applications to production'],
    curriculum: [
      { title: 'LangChain Core', topics: ['Chains and LCEL', 'Prompts and parsers', 'Document loaders'] },
      { title: 'Agents and Tools', topics: ['ReAct agents', 'Custom tools', 'LangGraph integration'] },
      { title: 'Production Apps', topics: ['Deployment patterns', 'LangSmith monitoring', 'Real project build'] },
    ],
  },
  // ML
  {
    id: 'machine-learning',
    title: 'Machine Learning',
    summary: 'Supervised & unsupervised ML mastery.',
    modules: '60+',
    students: '31k+',
    badge: 'BESTSELLER',
    badgeColor: 'gold',
    category: 'ML',
    categoryLabel: 'Machine Learning',
    icon: <TrendingUp size={16} />,
    description: 'The most complete machine learning course available. Covers all core algorithms, model evaluation, feature engineering, and real-world projects using scikit-learn, NumPy, and pandas.',
    outcomes: ['Master supervised and unsupervised algorithms', 'Build end-to-end ML pipelines', 'Evaluate and tune models correctly', 'Apply ML to real business problems'],
    curriculum: [
      { title: 'ML Foundations', topics: ['Linear and logistic regression', 'Decision trees and random forests', 'Model evaluation metrics'] },
      { title: 'Advanced Algorithms', topics: ['Support vector machines', 'Ensemble methods', 'Clustering algorithms'] },
      { title: 'ML Projects', topics: ['Feature engineering', 'Hyperparameter tuning', 'End-to-end project build'] },
    ],
  },
  {
    id: 'deep-learning',
    title: 'Deep Learning',
    summary: 'Neural networks, TensorFlow & PyTorch.',
    modules: '52+',
    students: '21k+',
    badge: 'HOT',
    badgeColor: 'coral',
    category: 'ML',
    categoryLabel: 'Machine Learning',
    icon: <BrainCircuit size={16} />,
    description: 'Master deep learning from the ground up. Build neural networks, convolutional networks, recurrent architectures, and transformers using both TensorFlow and PyTorch.',
    outcomes: ['Build neural networks from scratch', 'Implement CNNs, RNNs, and Transformers', 'Train and fine-tune models', 'Deploy deep learning models'],
    curriculum: [
      { title: 'Neural Networks', topics: ['Perceptrons and backpropagation', 'Activation functions', 'Regularisation'] },
      { title: 'Architectures', topics: ['CNNs for vision', 'RNNs and LSTMs', 'Transformer architecture'] },
      { title: 'Frameworks', topics: ['TensorFlow and Keras', 'PyTorch', 'Model deployment'] },
    ],
  },
  {
    id: 'computer-vision',
    title: 'Computer Vision',
    summary: 'Image recognition & AI vision systems.',
    modules: '34+',
    students: '13k+',
    badge: 'POPULAR',
    badgeColor: 'orange',
    category: 'ML',
    categoryLabel: 'Machine Learning',
    icon: <Monitor size={16} />,
    description: 'Learn to build systems that see and understand images. Covers image classification, object detection, segmentation, and real-time video analysis using modern CV frameworks.',
    outcomes: ['Build image classification systems', 'Implement object detection with YOLO and DETR', 'Work with video and real-time CV pipelines', 'Use pretrained models and transfer learning'],
    curriculum: [
      { title: 'CV Foundations', topics: ['Image processing basics', 'CNNs for vision', 'Transfer learning'] },
      { title: 'Detection and Segmentation', topics: ['Object detection', 'Semantic segmentation', 'Instance segmentation'] },
      { title: 'Real-world CV', topics: ['Real-time video processing', 'Edge deployment', 'CV project build'] },
    ],
  },
  {
    id: 'nlp',
    title: 'Natural Language Processing',
    summary: 'NLP models & intelligent chatbots.',
    modules: '42+',
    students: '16k+',
    badge: 'TRENDING',
    badgeColor: 'teal',
    category: 'ML',
    categoryLabel: 'Machine Learning',
    icon: <MessageCircle size={16} />,
    description: 'Understand language with AI. Covers classical NLP, transformer-based models, text classification, NER, summarisation, and building intelligent chatbot systems.',
    outcomes: ['Apply NLP for classification, NER, and summarisation', 'Use Hugging Face transformers', 'Build intelligent conversational systems', 'Fine-tune NLP models on domain data'],
    curriculum: [
      { title: 'NLP Basics', topics: ['Text preprocessing', 'Traditional NLP (TF-IDF, n-grams)', 'Sentiment analysis'] },
      { title: 'Transformers', topics: ['BERT and variants', 'Hugging Face ecosystem', 'Fine-tuning strategies'] },
      { title: 'NLP Applications', topics: ['Chatbot development', 'Text summarisation', 'Question answering'] },
    ],
  },
  {
    id: 'reinforcement-learning',
    title: 'Reinforcement Learning',
    summary: 'Learn AI decision-making systems.',
    modules: '28+',
    students: '9k+',
    badge: 'ADVANCED',
    badgeColor: 'purple',
    category: 'ML',
    categoryLabel: 'Machine Learning',
    icon: <Target size={16} />,
    description: 'Master reinforcement learning — the technique behind game-playing AI, robotics, and advanced decision systems. Covers Q-learning, policy gradients, and deep RL frameworks.',
    outcomes: ['Understand Markov decision processes', 'Implement Q-learning and DQN', 'Use OpenAI Gym for RL experiments', 'Apply RL to real-world optimisation problems'],
    curriculum: [
      { title: 'RL Foundations', topics: ['Reward, state, and action', 'Q-learning', 'Exploration vs exploitation'] },
      { title: 'Deep RL', topics: ['DQN', 'Policy gradients', 'Actor-critic methods'] },
      { title: 'RL Applications', topics: ['Game playing', 'Robotics simulation', 'Optimisation problems'] },
    ],
  },
  // DEV
  {
    id: 'python-for-ai',
    title: 'Python For AI',
    summary: 'Python programming for AI development.',
    modules: '55+',
    students: '36k+',
    badge: 'BESTSELLER',
    badgeColor: 'gold',
    category: 'DEV',
    categoryLabel: 'AI Development',
    icon: <Code2 size={16} />,
    description: 'The most practical Python course for AI builders. Covers Python from fundamentals through NumPy, pandas, and scikit-learn — everything you need to start building AI projects immediately.',
    outcomes: ['Write clean, efficient Python code', 'Use NumPy and pandas for data work', 'Apply Python to ML and AI projects', 'Build and ship Python-based AI tools'],
    curriculum: [
      { title: 'Python Fundamentals', topics: ['Data types and control flow', 'Functions and OOP', 'File handling and APIs'] },
      { title: 'Data Libraries', topics: ['NumPy arrays', 'pandas DataFrames', 'Matplotlib visualisation'] },
      { title: 'AI Python', topics: ['scikit-learn basics', 'AI API integration', 'Project build'] },
    ],
  },
  {
    id: 'ai-web-development',
    title: 'AI Web Development',
    summary: 'Build AI SaaS apps & AI websites.',
    modules: '38+',
    students: '17k+',
    badge: 'POPULAR',
    badgeColor: 'orange',
    category: 'DEV',
    categoryLabel: 'AI Development',
    icon: <Globe size={16} />,
    description: 'Build web applications powered by AI. Learn to integrate LLM APIs, build AI-powered features, and ship full-stack AI SaaS products using modern web frameworks.',
    outcomes: ['Build full-stack AI web apps', 'Integrate AI APIs into web projects', 'Deploy and scale AI SaaS products', 'Create AI-powered user experiences'],
    curriculum: [
      { title: 'Web Foundations for AI', topics: ['React basics', 'API integration', 'State management'] },
      { title: 'AI Features', topics: ['LLM API integration', 'Streaming responses', 'AI-powered search'] },
      { title: 'SaaS Build', topics: ['Authentication', 'Payments and subscriptions', 'Deploy to production'] },
    ],
  },
  {
    id: 'ai-app-development',
    title: 'AI App Development',
    summary: 'Create AI-powered mobile applications.',
    modules: '29+',
    students: '11k+',
    badge: 'NEW',
    badgeColor: 'green',
    category: 'DEV',
    categoryLabel: 'AI Development',
    icon: <Wand2 size={16} />,
    description: 'Build mobile applications with built-in AI capabilities. Covers React Native, AI API integration, on-device ML, and shipping AI apps to iOS and Android.',
    outcomes: ['Build cross-platform AI mobile apps', 'Integrate AI APIs into mobile workflows', 'Use on-device ML for fast inference', 'Publish apps to App Store and Play Store'],
    curriculum: [
      { title: 'Mobile Foundations', topics: ['React Native basics', 'Navigation and UI', 'Device APIs'] },
      { title: 'AI in Mobile', topics: ['LLM API integration', 'On-device ML with TensorFlow Lite', 'Voice and vision features'] },
      { title: 'App Launch', topics: ['Testing and debugging', 'App store submission', 'Analytics and updates'] },
    ],
  },
  {
    id: 'ai-saas-development',
    title: 'AI SaaS Development',
    summary: 'Launch scalable AI startups.',
    modules: '48+',
    students: '14k+',
    badge: 'ADVANCED',
    badgeColor: 'purple',
    category: 'DEV',
    categoryLabel: 'AI Development',
    icon: <Layers size={16} />,
    description: 'Everything you need to build and launch a scalable AI SaaS business. Covers product design, AI integration, multi-tenancy, billing, and growth — a complete founder playbook.',
    outcomes: ['Build scalable AI SaaS architecture', 'Implement multi-tenancy and billing', 'Design AI product features that retain users', 'Launch and grow an AI startup'],
    curriculum: [
      { title: 'SaaS Architecture', topics: ['Multi-tenant design', 'Database and caching', 'API design patterns'] },
      { title: 'AI Product', topics: ['Feature design for AI products', 'Usage-based billing', 'AI cost management'] },
      { title: 'Growth and Launch', topics: ['GTM strategy', 'Analytics and funnels', 'Scaling infrastructure'] },
    ],
  },
  // DATA
  {
    id: 'data-science',
    title: 'Data Science',
    summary: 'Analytics, Python, SQL & visualization.',
    modules: '58+',
    students: '34k+',
    badge: 'BESTSELLER',
    badgeColor: 'gold',
    category: 'DATA',
    categoryLabel: 'Data & Analytics',
    icon: <Database size={16} />,
    description: 'The most complete data science course. Covers the full workflow — from data collection and cleaning to analysis, modelling, and communication — using Python, SQL, and visualisation tools.',
    outcomes: ['Master the full data science workflow', 'Use Python, pandas, and SQL for analysis', 'Build and communicate data-driven insights', 'Apply statistics and ML to real datasets'],
    curriculum: [
      { title: 'Data Foundations', topics: ['Data collection and cleaning', 'Exploratory data analysis', 'Statistics for data science'] },
      { title: 'Analysis and Modelling', topics: ['SQL for analysis', 'Predictive modelling', 'Feature engineering'] },
      { title: 'Communication', topics: ['Data visualisation', 'Storytelling with data', 'Capstone project'] },
    ],
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    summary: 'Power BI, Excel & AI analytics.',
    modules: '36+',
    students: '18k+',
    badge: 'POPULAR',
    badgeColor: 'orange',
    category: 'DATA',
    categoryLabel: 'Data & Analytics',
    icon: <TrendingUp size={16} />,
    description: 'Master the analyst toolkit. Covers Power BI, Excel, and AI-powered analytics tools to turn raw data into clear business decisions and impactful dashboards.',
    outcomes: ['Build professional Power BI dashboards', 'Use AI in Excel for faster analysis', 'Apply DAX for calculated measures', 'Present data insights to non-technical stakeholders'],
    curriculum: [
      { title: 'Excel and AI', topics: ['Advanced Excel functions', 'AI features in Excel', 'Data modelling'] },
      { title: 'Power BI', topics: ['Report design', 'DAX measures', 'Data connectors'] },
      { title: 'Analytics Projects', topics: ['Sales analysis', 'Financial dashboards', 'Real case studies'] },
    ],
  },
  {
    id: 'big-data-engineering',
    title: 'Big Data Engineering',
    summary: 'Spark, Hadoop & data pipelines.',
    modules: '41+',
    students: '9k+',
    badge: 'ADVANCED',
    badgeColor: 'purple',
    category: 'DATA',
    categoryLabel: 'Data & Analytics',
    icon: <Layers size={16} />,
    description: 'Learn to build data infrastructure at scale. Covers Spark, Hadoop, Kafka, and modern data pipeline design for organisations processing millions of records daily.',
    outcomes: ['Build Spark and Hadoop data pipelines', 'Design scalable ETL architectures', 'Use Kafka for real-time data streaming', 'Optimise queries for petabyte-scale data'],
    curriculum: [
      { title: 'Big Data Foundations', topics: ['Distributed computing concepts', 'Hadoop ecosystem', 'HDFS and MapReduce'] },
      { title: 'Apache Spark', topics: ['Spark DataFrames', 'Streaming with Spark', 'Spark ML'] },
      { title: 'Data Pipelines', topics: ['Kafka integration', 'Airflow orchestration', 'Data lake architecture'] },
    ],
  },
  {
    id: 'ai-for-data-analysis',
    title: 'AI For Data Analysis',
    summary: 'Use AI for business insights.',
    modules: '22+',
    students: '15k+',
    badge: 'HOT',
    badgeColor: 'coral',
    category: 'DATA',
    categoryLabel: 'Data & Analytics',
    icon: <Sparkles size={16} />,
    description: 'Use the latest AI tools to accelerate your data analysis workflow. Covers AI-powered SQL generation, automated EDA, and using LLMs to interpret and explain data.',
    outcomes: ['Use AI to generate and debug SQL', 'Automate exploratory data analysis', 'Interpret data with AI assistants', 'Build AI-powered analytics workflows'],
    curriculum: [
      { title: 'AI for SQL', topics: ['AI SQL generation', 'Query optimisation with AI', 'Natural language to SQL'] },
      { title: 'Automated EDA', topics: ['AI-powered data profiling', 'Anomaly detection', 'Automated insights'] },
      { title: 'AI Analysis Workflows', topics: ['Copilot in data tools', 'Report generation', 'Business case studies'] },
    ],
  },
  {
    id: 'business-intelligence',
    title: 'Business Intelligence',
    summary: 'Advanced dashboards & reporting systems.',
    modules: '27+',
    students: '12k+',
    badge: 'TRENDING',
    badgeColor: 'teal',
    category: 'DATA',
    categoryLabel: 'Data & Analytics',
    icon: <TrendingUp size={16} />,
    description: 'Build enterprise-grade BI systems that drive decisions. Learn to design data models, create interactive dashboards, and build reporting pipelines that business leaders trust.',
    outcomes: ['Design star schema data models', 'Build executive-level BI dashboards', 'Implement row-level security', 'Create automated reporting pipelines'],
    curriculum: [
      { title: 'BI Fundamentals', topics: ['Data warehouse concepts', 'Dimensional modelling', 'BI tool overview'] },
      { title: 'Dashboard Design', topics: ['UX for BI', 'KPI frameworks', 'Interactive reports'] },
      { title: 'BI in Production', topics: ['Governance and security', 'Refresh pipelines', 'Enterprise case studies'] },
    ],
  },
  {
    id: 'data-visualization',
    title: 'Data Visualization',
    summary: 'Power BI, Tableau & dashboards.',
    modules: '20+',
    students: '14k+',
    badge: 'POPULAR',
    badgeColor: 'orange',
    category: 'DATA',
    categoryLabel: 'Data & Analytics',
    icon: <Monitor size={16} />,
    description: 'Turn complex data into clear, compelling visuals. Master Power BI, Tableau, and Python visualisation libraries to create dashboards that communicate insights and drive action.',
    outcomes: ['Build dashboards in Power BI and Tableau', 'Apply design principles to data visualisation', 'Use Python for custom charts and graphs', 'Create interactive visualisations for the web'],
    curriculum: [
      { title: 'Visualisation Principles', topics: ['Chart selection', 'Colour and layout', 'Storytelling with visuals'] },
      { title: 'BI Tools', topics: ['Tableau basics to advanced', 'Power BI deep dive', 'Comparison and use cases'] },
      { title: 'Python Visualisation', topics: ['Matplotlib and Seaborn', 'Plotly for interactivity', 'Dashboard libraries'] },
    ],
  },
  {
    id: 'sql-for-data-science',
    title: 'SQL For Data Science',
    summary: 'Master SQL for analytics & AI.',
    modules: '18+',
    students: '11k+',
    badge: 'HOT',
    badgeColor: 'coral',
    category: 'DATA',
    categoryLabel: 'Data & Analytics',
    icon: <Database size={16} />,
    description: 'SQL is the language of data. This course takes you from beginner to advanced — covering complex queries, window functions, performance optimisation, and using SQL with AI tools.',
    outcomes: ['Write complex SQL queries with confidence', 'Use window functions and CTEs', 'Optimise query performance', 'Apply SQL in data science and AI workflows'],
    curriculum: [
      { title: 'SQL Fundamentals', topics: ['SELECT, WHERE, GROUP BY', 'Joins and subqueries', 'Aggregate functions'] },
      { title: 'Advanced SQL', topics: ['Window functions', 'CTEs and recursive queries', 'Stored procedures'] },
      { title: 'SQL in Practice', topics: ['Performance tuning', 'SQL for ML datasets', 'AI-assisted SQL writing'] },
    ],
  },
  // CLOUD
  {
    id: 'cloud-ai-engineering',
    title: 'Cloud AI Engineering',
    summary: 'Deploy scalable AI cloud systems.',
    modules: '46+',
    students: '16k+',
    badge: 'AWS',
    badgeColor: 'orange',
    category: 'CLOUD',
    categoryLabel: 'Cloud',
    icon: <Cloud size={16} />,
    description: 'Learn to architect and deploy AI systems on cloud platforms. Covers AWS, GCP, and Azure AI services, serverless compute, containerisation, and building scalable AI infrastructure.',
    outcomes: ['Deploy AI models on cloud platforms', 'Build serverless AI pipelines', 'Use managed ML services (SageMaker, Vertex AI)', 'Design cost-optimised AI infrastructure'],
    curriculum: [
      { title: 'Cloud Foundations', topics: ['Cloud computing concepts', 'Networking and security', 'IAM and access control'] },
      { title: 'AI on Cloud', topics: ['Managed ML services', 'Model deployment patterns', 'Batch and real-time inference'] },
      { title: 'Architecture', topics: ['Serverless AI', 'Data pipeline design', 'Cost and performance tuning'] },
    ],
  },
  {
    id: 'mlops-engineering',
    title: 'MLOps Engineering',
    summary: 'Production AI deployment pipelines.',
    modules: '39+',
    students: '8k+',
    badge: 'ADVANCED',
    badgeColor: 'purple',
    category: 'CLOUD',
    categoryLabel: 'Cloud',
    icon: <Zap size={16} />,
    description: 'Bridge the gap between data science and production engineering. Learn to build CI/CD pipelines for ML models, automate retraining, monitor drift, and ship models that work reliably in production.',
    outcomes: ['Build ML CI/CD pipelines', 'Implement model versioning and registry', 'Monitor model drift and data quality', 'Automate retraining and deployment'],
    curriculum: [
      { title: 'MLOps Foundations', topics: ['Why MLOps matters', 'Model versioning', 'Experiment tracking with MLflow'] },
      { title: 'Pipelines', topics: ['CI/CD for ML', 'Kubeflow and Airflow', 'Testing ML code'] },
      { title: 'Production Monitoring', topics: ['Data drift detection', 'Model performance monitoring', 'Incident response'] },
    ],
  },
  {
    id: 'devops-with-ai',
    title: 'DevOps With AI',
    summary: 'AI-integrated DevOps automation.',
    modules: '31+',
    students: '9k+',
    badge: 'NEW',
    badgeColor: 'green',
    category: 'CLOUD',
    categoryLabel: 'Cloud',
    icon: <Terminal size={16} />,
    description: 'Combine DevOps practices with AI tools to build faster, smarter development pipelines. Covers AI-assisted code review, automated testing, intelligent incident response, and AI-powered infrastructure.',
    outcomes: ['Use AI for code review and testing', 'Build AI-powered CI/CD pipelines', 'Automate incident detection and response', 'Integrate AI into developer workflows'],
    curriculum: [
      { title: 'DevOps Basics', topics: ['CI/CD fundamentals', 'Docker and Kubernetes', 'Infrastructure as Code'] },
      { title: 'AI in DevOps', topics: ['AI code review', 'Automated test generation', 'Intelligent alerting'] },
      { title: 'Advanced Automation', topics: ['Self-healing systems', 'AI-driven deployments', 'Cost optimisation'] },
    ],
  },
  {
    id: 'aws-ai-solutions',
    title: 'AWS AI Solutions',
    summary: 'AWS cloud architecture for AI.',
    modules: '28+',
    students: '12k+',
    badge: 'POPULAR',
    badgeColor: 'orange',
    category: 'CLOUD',
    categoryLabel: 'Cloud',
    icon: <Cloud size={16} />,
    description: 'Master AWS services for AI and ML workloads. Covers SageMaker, Bedrock, Lambda, S3, and the full AWS AI ecosystem for building, training, and deploying production AI systems.',
    outcomes: ['Use AWS SageMaker for ML end-to-end', 'Build AI apps with Amazon Bedrock', 'Design serverless AI architectures on AWS', 'Achieve AWS Cloud Practitioner readiness'],
    curriculum: [
      { title: 'AWS Core', topics: ['EC2, S3, and VPC', 'Lambda and serverless', 'IAM and security'] },
      { title: 'AWS AI Services', topics: ['SageMaker deep dive', 'Amazon Bedrock', 'Rekognition and Comprehend'] },
      { title: 'Architecture Projects', topics: ['End-to-end ML pipeline on AWS', 'Cost optimisation', 'Real case studies'] },
    ],
  },
  // SECURITY
  {
    id: 'cyber-security-ai',
    title: 'Cyber Security AI',
    summary: 'AI-powered cyber defense systems.',
    modules: '33+',
    students: '10k+',
    badge: 'HOT',
    badgeColor: 'coral',
    category: 'SECURITY',
    categoryLabel: 'Security',
    icon: <Shield size={16} />,
    description: 'Learn to use AI in cyber defence — from threat detection to automated incident response. Covers AI-powered SIEM, anomaly detection, and building security systems that adapt to new threats.',
    outcomes: ['Apply AI to threat detection and response', 'Build anomaly detection systems', 'Use AI-powered security tools (SIEM, SOAR)', 'Understand adversarial AI and prompt injection attacks'],
    curriculum: [
      { title: 'Security Fundamentals', topics: ['Threat landscape', 'Attack types and vectors', 'Security architecture'] },
      { title: 'AI in Security', topics: ['ML for anomaly detection', 'AI-powered SIEM', 'Automated threat hunting'] },
      { title: 'Advanced Defence', topics: ['Adversarial AI attacks', 'AI model security', 'Incident response automation'] },
    ],
  },
  {
    id: 'ethical-hacking',
    title: 'Ethical Hacking',
    summary: 'Penetration testing & cyber security.',
    modules: '45+',
    students: '20k+',
    badge: 'POPULAR',
    badgeColor: 'orange',
    category: 'SECURITY',
    categoryLabel: 'Security',
    icon: <Shield size={16} />,
    description: 'Learn penetration testing from the attacker\'s perspective. Covers network security, web app vulnerabilities, exploitation techniques, and reporting — preparation for CEH and OSCP certifications.',
    outcomes: ['Conduct network and web application penetration tests', 'Use industry tools (Metasploit, Burp Suite, Nmap)', 'Write professional penetration test reports', 'Prepare for CEH and OSCP certifications'],
    curriculum: [
      { title: 'Ethical Hacking Basics', topics: ['Footprinting and reconnaissance', 'Network scanning', 'Vulnerability assessment'] },
      { title: 'Exploitation', topics: ['Metasploit framework', 'Web application attacks', 'Password cracking'] },
      { title: 'Advanced Topics', topics: ['Social engineering', 'Wireless security', 'Report writing'] },
    ],
  },
  {
    id: 'soc-analyst',
    title: 'SOC Analyst',
    summary: 'Security operations & threat monitoring.',
    modules: '26+',
    students: '8k+',
    badge: 'TRENDING',
    badgeColor: 'teal',
    category: 'SECURITY',
    categoryLabel: 'Security',
    icon: <Shield size={16} />,
    description: 'Become a Security Operations Centre analyst. Covers threat monitoring, log analysis, incident response, and the tools and processes used in real SOC environments.',
    outcomes: ['Monitor and triage security alerts', 'Analyse logs and network traffic', 'Respond to security incidents', 'Use SIEM tools (Splunk, QRadar, Elastic)'],
    curriculum: [
      { title: 'SOC Fundamentals', topics: ['SOC structure and roles', 'SIEM tools overview', 'Alert triage'] },
      { title: 'Threat Analysis', topics: ['Log analysis', 'Network traffic analysis', 'Threat intelligence'] },
      { title: 'Incident Response', topics: ['IR process and playbooks', 'Forensics basics', 'Reporting'] },
    ],
  },
  // AUTOMATION
  {
    id: 'ai-automation',
    title: 'AI Automation',
    summary: 'Automate business workflows using AI.',
    modules: '40+',
    students: '18k+',
    badge: 'HOT',
    badgeColor: 'coral',
    category: 'AUTOMATION',
    categoryLabel: 'Automation',
    icon: <Zap size={16} />,
    description: 'Automate repetitive work using AI-powered tools. Covers building automated workflows with LLMs, connecting business tools via API, and creating systems that save hours every week.',
    outcomes: ['Build AI-powered business automations', 'Connect and integrate business tools via API', 'Automate email, document, and data workflows', 'Design reliable automation with human checkpoints'],
    curriculum: [
      { title: 'Automation Foundations', topics: ['What to automate and what not to', 'API basics', 'Webhook triggers'] },
      { title: 'AI Automation', topics: ['LLM in automation workflows', 'Document processing', 'Data extraction'] },
      { title: 'Real Projects', topics: ['Email automation', 'Report generation', 'Multi-tool workflows'] },
    ],
  },
  {
    id: 'n8n-ai-automation',
    title: 'N8N AI Automation',
    summary: 'Master no-code AI automation.',
    modules: '24+',
    students: '10k+',
    badge: 'TRENDING',
    badgeColor: 'teal',
    category: 'AUTOMATION',
    categoryLabel: 'Automation',
    icon: <Zap size={16} />,
    description: 'n8n is one of the most powerful no-code automation platforms. Learn to build complex AI-powered workflows, connect hundreds of apps, and automate entire business processes without writing code.',
    outcomes: ['Build complex workflows in n8n', 'Integrate AI (OpenAI, Anthropic) into automations', 'Connect CRMs, spreadsheets, and communication tools', 'Deploy n8n self-hosted for full control'],
    curriculum: [
      { title: 'n8n Basics', topics: ['Node types and triggers', 'Data transformation', 'Error handling'] },
      { title: 'AI in n8n', topics: ['OpenAI integration', 'AI text processing', 'Agent workflows'] },
      { title: 'Real Automations', topics: ['CRM automation', 'Content pipelines', 'Self-hosting n8n'] },
    ],
  },
  {
    id: 'zapier-automation',
    title: 'Zapier Automation',
    summary: 'Workflow automation using Zapier.',
    modules: '18+',
    students: '9k+',
    badge: 'POPULAR',
    badgeColor: 'orange',
    category: 'AUTOMATION',
    categoryLabel: 'Automation',
    icon: <Zap size={16} />,
    description: 'Zapier connects your apps and automates your workflows. Learn to build Zaps, multi-step automations, and AI-enhanced workflows that save hours of manual work every week.',
    outcomes: ['Build multi-step Zaps for real workflows', 'Integrate AI with Zapier', 'Automate sales, marketing, and ops tasks', 'Manage and maintain Zapier automations at scale'],
    curriculum: [
      { title: 'Zapier Basics', topics: ['Triggers and actions', 'Filters and paths', 'Formatters'] },
      { title: 'Advanced Zaps', topics: ['Multi-step workflows', 'Webhooks', 'Code steps'] },
      { title: 'AI with Zapier', topics: ['ChatGPT in Zapier', 'Document processing', 'Real automation projects'] },
    ],
  },
  // BUSINESS
  {
    id: 'ai-digital-marketing',
    title: 'AI Digital Marketing',
    summary: 'SEO, ads & AI marketing automation.',
    modules: '39+',
    students: '21k+',
    badge: 'TRENDING',
    badgeColor: 'teal',
    category: 'BUSINESS',
    categoryLabel: 'Business & AI',
    icon: <TrendingUp size={16} />,
    description: 'Use AI to supercharge your digital marketing. Covers AI-powered SEO, ad campaign optimisation, content automation, and building marketing systems that drive measurable growth.',
    outcomes: ['Use AI for SEO research and content strategy', 'Automate ad creation and optimisation', 'Build AI-powered email marketing sequences', 'Measure and improve marketing ROI with AI'],
    curriculum: [
      { title: 'AI Marketing Basics', topics: ['AI tools for marketers', 'Prompt engineering for marketing', 'Content automation'] },
      { title: 'SEO with AI', topics: ['AI keyword research', 'Content optimisation', 'Technical SEO automation'] },
      { title: 'Paid Ads and Email', topics: ['AI ad creative', 'Campaign optimisation', 'Email sequence automation'] },
    ],
  },
  {
    id: 'ai-content-creation',
    title: 'AI Content Creation',
    summary: 'Create blogs, ads & social content.',
    modules: '26+',
    students: '19k+',
    badge: 'HOT',
    badgeColor: 'coral',
    category: 'BUSINESS',
    categoryLabel: 'Business & AI',
    icon: <BookOpen size={16} />,
    description: 'Create high-quality content at scale with AI. Covers AI writing tools, image generation, content strategy, and building a consistent brand voice across every channel.',
    outcomes: ['Write long-form content with AI assistance', 'Create social media content at scale', 'Generate images and visuals with AI', 'Build a repeatable AI content workflow'],
    curriculum: [
      { title: 'AI Writing', topics: ['ChatGPT for content', 'Long-form article structure', 'Brand voice training'] },
      { title: 'Visual Content', topics: ['Midjourney for images', 'Canva AI features', 'Video thumbnails'] },
      { title: 'Content Strategy', topics: ['Content calendar automation', 'Multi-channel repurposing', 'Analytics and iteration'] },
    ],
  },
  {
    id: 'ai-graphic-design',
    title: 'AI Graphic Design',
    summary: 'Canva AI, Midjourney & branding.',
    modules: '30+',
    students: '17k+',
    badge: 'POPULAR',
    badgeColor: 'orange',
    category: 'BUSINESS',
    categoryLabel: 'Business & AI',
    icon: <Wand2 size={16} />,
    description: 'Create professional designs faster with AI. Master Canva AI, Midjourney, Adobe Firefly, and other AI design tools to produce stunning visuals for brands, social media, and marketing.',
    outcomes: ['Create professional designs with Canva AI', 'Generate images with Midjourney and Firefly', 'Build brand identity systems', 'Design marketing materials at scale'],
    curriculum: [
      { title: 'Design Fundamentals', topics: ['Design principles', 'Colour and typography', 'Brand guidelines'] },
      { title: 'AI Design Tools', topics: ['Midjourney prompting', 'Canva AI features', 'Adobe Firefly'] },
      { title: 'Brand Projects', topics: ['Logo and identity design', 'Social media templates', 'Marketing materials'] },
    ],
  },
  {
    id: 'ai-video-editing',
    title: 'AI Video Editing',
    summary: 'Cinematic AI video creation mastery.',
    modules: '28+',
    students: '14k+',
    badge: 'TRENDING',
    badgeColor: 'teal',
    category: 'BUSINESS',
    categoryLabel: 'Business & AI',
    icon: <Video size={16} />,
    description: 'Create cinematic videos with AI assistance. Covers AI video editing tools, auto-captioning, scene generation, and building a professional video production workflow for content creators.',
    outcomes: ['Edit videos faster with AI tools', 'Generate AI B-roll and scene footage', 'Auto-caption and translate videos', 'Build a professional content production workflow'],
    curriculum: [
      { title: 'Video Editing Basics', topics: ['Editing principles', 'Cuts and transitions', 'Colour grading'] },
      { title: 'AI Video Tools', topics: ['Runway and Pika for generation', 'Auto-captioning', 'Background removal'] },
      { title: 'Content Production', topics: ['YouTube workflow', 'Short-form content', 'Batch production'] },
    ],
  },
  {
    id: 'ai-voice-audio',
    title: 'AI Voice & Audio',
    summary: 'Voice cloning & AI audio generation.',
    modules: '24+',
    students: '8k+',
    badge: 'NEW',
    badgeColor: 'green',
    category: 'BUSINESS',
    categoryLabel: 'Business & AI',
    icon: <Mic size={16} />,
    description: 'Explore the frontier of AI audio. Covers voice cloning, AI music generation, podcast production, and building voice-powered products using the latest audio AI tools.',
    outcomes: ['Clone and customise voice with AI', 'Generate music and sound effects with AI', 'Produce professional podcasts with AI assistance', 'Build voice-powered applications'],
    curriculum: [
      { title: 'AI Audio Basics', topics: ['Text-to-speech tools', 'Voice cloning ethics and use cases', 'Audio quality'] },
      { title: 'Advanced Audio AI', topics: ['Music generation with Suno and Udio', 'Sound design', 'Podcast enhancement'] },
      { title: 'Voice Products', topics: ['Voice UI design', 'ElevenLabs integration', 'Audio content strategy'] },
    ],
  },
  {
    id: 'chatbot-development',
    title: 'Chatbot Development',
    summary: 'Build smart AI chatbots.',
    modules: '35+',
    students: '15k+',
    badge: 'POPULAR',
    badgeColor: 'orange',
    category: 'BUSINESS',
    categoryLabel: 'Business & AI',
    icon: <MessageCircle size={16} />,
    description: 'Build chatbots that actually work. Covers conversational design, LLM-powered chatbots, integration with business systems, and deploying chatbots across web, WhatsApp, and Slack.',
    outcomes: ['Design effective conversational experiences', 'Build LLM-powered chatbots', 'Integrate chatbots with CRMs and helpdesks', 'Deploy chatbots to web, WhatsApp, and Slack'],
    curriculum: [
      { title: 'Chatbot Design', topics: ['Conversational UX', 'Intents and entities', 'Fallback handling'] },
      { title: 'LLM Chatbots', topics: ['LLM integration', 'Memory and context', 'Tool use'] },
      { title: 'Deployment', topics: ['Web widget', 'WhatsApp API', 'Slack bot'] },
    ],
  },
  {
    id: 'ai-freelancing',
    title: 'AI Freelancing',
    summary: 'Earn online using AI skills.',
    modules: '18+',
    students: '23k+',
    badge: 'HOT',
    badgeColor: 'coral',
    category: 'BUSINESS',
    categoryLabel: 'Business & AI',
    icon: <Award size={16} />,
    description: 'Turn your AI skills into a freelance income. Covers finding clients, scoping AI projects, pricing your services, and building a sustainable freelance AI business on platforms like Upwork and Fiverr.',
    outcomes: ['Find and close AI freelance clients', 'Price and scope AI projects', 'Build a portfolio that wins contracts', 'Scale from freelancing to an AI agency'],
    curriculum: [
      { title: 'Freelancing Basics', topics: ['Setting up profiles on Upwork and Fiverr', 'Identifying AI service opportunities', 'Pricing models'] },
      { title: 'Client Work', topics: ['Scoping projects', 'Managing client expectations', 'Delivering AI work'] },
      { title: 'Scaling Up', topics: ['Building an agency', 'Passive income with AI', 'Long-term client relationships'] },
    ],
  },
  {
    id: 'no-code-ai-builder',
    title: 'No-Code AI Builder',
    summary: 'Build AI apps without coding.',
    modules: '22+',
    students: '13k+',
    badge: 'POPULAR',
    badgeColor: 'orange',
    category: 'BUSINESS',
    categoryLabel: 'Business & AI',
    icon: <Layers size={16} />,
    description: 'Build powerful AI applications without writing code. Covers no-code platforms like Bubble, Glide, Webflow, and Make — perfect for non-technical founders and business builders.',
    outcomes: ['Build and deploy web apps without coding', 'Integrate AI into no-code platforms', 'Launch a product with no engineering team', 'Automate business processes with no-code tools'],
    curriculum: [
      { title: 'No-Code Foundations', topics: ['Platform overview', 'Data models', 'UI design'] },
      { title: 'AI Integration', topics: ['API connections', 'AI features in no-code', 'Workflow automation'] },
      { title: 'Launch Your Product', topics: ['Testing and QA', 'User onboarding', 'Growth basics'] },
    ],
  },
];

const categoryMeta: Record<CourseCategory, { label: string; color: string; description: string }> = {
  GENAI: { label: 'Generative AI', color: 'teal', description: 'ChatGPT, LLMs, RAG, Agents & more' },
  ML: { label: 'Machine Learning', color: 'purple', description: 'Algorithms, Deep Learning, Computer Vision' },
  DEV: { label: 'AI Development', color: 'coral', description: 'Python, Web, App & SaaS with AI' },
  DATA: { label: 'Data & Analytics', color: 'gold', description: 'Data Science, BI, SQL & Visualization' },
  CLOUD: { label: 'Cloud & MLOps', color: 'orange', description: 'AWS, DevOps & Production AI Deployment' },
  SECURITY: { label: 'Cyber Security', color: 'red', description: 'AI Defense, Ethical Hacking & SOC' },
  AUTOMATION: { label: 'Automation', color: 'green', description: 'n8n, Zapier & AI Workflow Automation' },
  BUSINESS: { label: 'Business & AI', color: 'blue', description: 'Marketing, Content, Freelancing & No-Code' },
};


function Meta({ title, description, path, type = 'website' }: { title: string; description: string; path: string; type?: string }) {
  useEffect(() => {
    const fullTitle = `${title} · AI Course`;
    document.title = fullTitle;
    const tags: Record<string, string> = { description, 'og:title': fullTitle, 'og:description': description, 'og:type': type, 'og:url': `${window.location.origin}${path}`, 'twitter:card': 'summary_large_image', 'twitter:title': fullTitle, 'twitter:description': description };
    Object.entries(tags).forEach(([name, content]) => {
      const selector = name.startsWith('og:') || name.startsWith('twitter:') ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      let tag = document.head.querySelector(selector) as HTMLMetaElement | null;
      if (!tag) { tag = document.createElement('meta'); tag.setAttribute(name.startsWith('og:') || name.startsWith('twitter:') ? 'property' : 'name', name); document.head.appendChild(tag); }
      tag.content = content;
    });
    let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical); }
    canonical.href = `${window.location.origin}${path}`;
    let structured = document.head.querySelector('script[data-seo-jsonld]') as HTMLScriptElement | null;
    if (!structured) { structured = document.createElement('script'); structured.type = 'application/ld+json'; structured.setAttribute('data-seo-jsonld', 'true'); document.head.appendChild(structured); }
    structured.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': type === 'article' ? 'Article' : 'WebSite', name: fullTitle, description, url: `${window.location.origin}${path}`, publisher: { '@type': 'Organization', name: 'AI Academy' } });
  }, [description, path, title, type]);
  return null;
}

function ScrollManager() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location]);
  return null;
}

function Brand() {
  return <Link href="/" className="brand" data-testid="link-brand"><span className="brand-mark">ai</span><span className="brand-label">AI<span> Academy</span></span></Link>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();
  useEffect(() => setOpen(false), [location]);
  const isCurrent = (path: string) => location === path || (path !== '/' && location.startsWith(path));

  const navCategories: { key: CourseCategory; path: string }[] = [
    { key: 'GENAI', path: '/courses/genai' },
    { key: 'ML', path: '/courses/ml' },
    { key: 'DEV', path: '/courses/dev' },
    { key: 'DATA', path: '/courses/data' },
    { key: 'CLOUD', path: '/courses/cloud' },
    { key: 'SECURITY', path: '/courses/security' },
    { key: 'AUTOMATION', path: '/courses/automation' },
    { key: 'BUSINESS', path: '/courses/business' },
  ];

  return <header className="site-header">
    <div className="container nav">
      <Brand />
      <nav className="nav-links" aria-label="Primary navigation">
        <div className="nav-group">
          <Link href="/courses" className="nav-link" aria-current={isCurrent('/courses') ? 'page' : undefined} data-testid="link-nav-courses">
            All Courses <ChevronDown size={13} />
          </Link>
          <div className="nav-dropdown nav-dropdown-wide">
            <div className="nav-dropdown-grid">
              {navCategories.map(({ key, path }) => (
                <Link href={path} key={key} data-testid={`link-dropdown-${key.toLowerCase()}`}>
                  <strong>{categoryMeta[key].label}</strong>
                  <small>{categoryMeta[key].description}</small>
                </Link>
              ))}
            </div>
          </div>
        </div>
        <Link href="/courses/genai" className="nav-link" aria-current={isCurrent('/courses/genai') ? 'page' : undefined} data-testid="link-nav-genai">Gen AI</Link>
        <Link href="/courses/ml" className="nav-link" aria-current={isCurrent('/courses/ml') ? 'page' : undefined} data-testid="link-nav-ml">ML</Link>
        <Link href="/courses/data" className="nav-link" aria-current={isCurrent('/courses/data') ? 'page' : undefined} data-testid="link-nav-data">Data</Link>
        <Link href="/courses/cloud" className="nav-link" aria-current={isCurrent('/courses/cloud') ? 'page' : undefined} data-testid="link-nav-cloud">Cloud</Link>
        <Link href="/about" className="nav-link" aria-current={isCurrent('/about') ? 'page' : undefined} data-testid="link-nav-about">About</Link>
        <Link href="/blog" className="nav-link" aria-current={isCurrent('/blog') ? 'page' : undefined} data-testid="link-nav-blog">Blog</Link>
      </nav>
      <div className="nav-actions">
        <Link href="/contact" className="button button-primary button-small" data-testid="link-nav-contact">Enrol Now <ArrowRight size={14} /></Link>
        <button type="button" className="mobile-menu-btn" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)} data-testid="button-mobile-menu">{open ? <X size={18} /> : <Menu size={18} />}</button>
      </div>
    </div>
    {open && (
      <nav className="mobile-nav container" aria-label="Mobile navigation">
        <Link href="/courses" data-testid="link-mobile-courses">All Courses</Link>
        <Link href="/courses/genai" data-testid="link-mobile-genai">Generative AI</Link>
        <Link href="/courses/ml" data-testid="link-mobile-ml">Machine Learning</Link>
        <Link href="/courses/dev" data-testid="link-mobile-dev">AI Development</Link>
        <Link href="/courses/data" data-testid="link-mobile-data">Data & Analytics</Link>
        <Link href="/courses/cloud" data-testid="link-mobile-cloud">Cloud & MLOps</Link>
        <Link href="/courses/security" data-testid="link-mobile-security">Cyber Security</Link>
        <Link href="/courses/automation" data-testid="link-mobile-automation">Automation</Link>
        <Link href="/courses/business" data-testid="link-mobile-business">Business & AI</Link>
        <Link href="/about" data-testid="link-mobile-about">About</Link>
        <Link href="/blog" data-testid="link-mobile-blog">Blog</Link>
        <Link href="/contact" data-testid="link-mobile-contact">Enrol Now</Link>
      </nav>
    )}
  </header>;
}

function Footer() {
  return <footer className="site-footer">
    <div className="container footer-grid">
      <div>
        <Brand />
        <p>AI Academy is a future-ready professional learning platform helping 80,000+ students master AI, Machine Learning, Data Science, Cloud, and more — with real projects and 24/7 mentorship.</p>
        <div className="footer-social">
          <a href="mailto:aicourses.25@gmail.com" data-testid="link-footer-email" aria-label="Email">aicourses.25@gmail.com</a>
        </div>
      </div>
      <div>
        <h3>Top Courses</h3>
        <div className="footer-links">
          <Link href="/courses/genai" data-testid="link-footer-genai">Generative AI</Link>
          <Link href="/courses/ml" data-testid="link-footer-ml">Machine Learning</Link>
          <Link href="/courses/dev" data-testid="link-footer-dev">AI Development</Link>
          <Link href="/courses/data" data-testid="link-footer-data">Data & Analytics</Link>
          <Link href="/courses/cloud" data-testid="link-footer-cloud">Cloud & MLOps</Link>
        </div>
      </div>
      <div>
        <h3>More Tracks</h3>
        <div className="footer-links">
          <Link href="/courses/security" data-testid="link-footer-security">Cyber Security</Link>
          <Link href="/courses/automation" data-testid="link-footer-automation">Automation</Link>
          <Link href="/courses/business" data-testid="link-footer-business">Business & AI</Link>
          <Link href="/about" data-testid="link-footer-about">About AI Academy</Link>
          <Link href="/blog" data-testid="link-footer-blog">Blog & Resources</Link>
          <Link href="/contact" data-testid="link-footer-contact">Contact & Mentorship</Link>
        </div>
      </div>
    </div>
    <div className="container footer-bottom">
      <span>© 2025 AI Academy — All rights reserved</span>
      <span>250+ Professional AI Academy · 80K+ Students · 150+ Real Projects</span>
    </div>
  </footer>;
}

function Shell({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const isAdmin = location.startsWith('/admin');
  if (isAdmin) return <>{children}</>;
  return <div className="site-shell"><div className="noise" /><ScrollManager /><Header /><main>{children}</main><Footer /><Link href="/contact" className="chat-float" aria-label="Start a conversation" data-testid="link-floating-contact"><MessageCircle size={19} /></Link></div>;
}

function HeroArt() {
  return <div className="hero-art reveal delay-2" aria-label="AI learning platform visual" data-testid="visual-hero-signal">
    <div className="orbit-card">
      <div className="grid-lines" />
      <div className="art-label one">AICOURSE / AI_PLATFORM</div>
      <div className="art-label two">LEARN / BUILD / SUCCEED</div>
      <div className="art-chip">250+ COURSES</div>
      <div className="signal"><span>AI<br />Ready</span></div>
    </div>
    <div className="float-stat"><strong>80K+</strong><small>students already learning AI skills</small></div>
  </div>;
}

function BadgePill({ badge, color }: { badge: string; color: string }) {
  return <span className={`course-badge badge-${color}`}>{badge}</span>;
}

function CourseCard({ course }: { course: Course }) {
  return <article className="course-card" style={{ '--card-glow': 'rgba(52,232,208,.13)' } as CSSProperties} data-testid={`card-course-${course.id}`}>
    <div className="course-top">
      <span className="course-icon">{course.icon}</span>
      <BadgePill badge={course.badge} color={course.badgeColor} />
    </div>
    <div className="course-cat-tag">{course.categoryLabel}</div>
    <h3>{course.title}</h3>
    <p>{course.summary}</p>
    <div className="course-stats">
      <span><BookOpen size={11} /> {course.modules} Modules</span>
      <span><Users size={11} /> {course.students} Students</span>
    </div>
    <div className="course-footer">
      <Link href={`/course/${course.id}`} className="button button-primary button-small" data-testid={`link-course-${course.id}`}>Explore Course <ArrowRight size={13} /></Link>
    </div>
  </article>;
}

function Home() {
  const [query, setQuery] = useState('');
  const filtered = query ? courses.filter(c => c.title.toLowerCase().includes(query.toLowerCase()) || c.summary.toLowerCase().includes(query.toLowerCase()) || c.categoryLabel.toLowerCase().includes(query.toLowerCase())) : [];

  const testimonials = [
    { name: 'Priya Sharma', role: 'Data Analyst, Bengaluru', avatar: 'PS', quote: 'I went from knowing nothing about AI to landing a Data Analyst role in 4 months. The projects were real and the mentors actually responded. AI Course is the best investment I made in my career.' },
    { name: 'Ahmed Al-Rashid', role: 'ML Engineer, Dubai', avatar: 'AA', quote: 'The Machine Learning and Deep Learning courses here are better than anything I found on other platforms. Real code, real datasets, and a curriculum that mirrors what companies actually use.' },
    { name: 'Sarah Mitchell', role: 'AI Freelancer, London', avatar: 'SM', quote: 'I completed the AI Freelancing and Prompt Engineering tracks and within 6 weeks I had my first three paying clients. The practical focus makes all the difference.' },
    { name: 'Rohan Verma', role: 'Full-Stack Dev → AI Engineer', avatar: 'RV', quote: 'The LLM Engineering and AI Web Development courses bridged the gap perfectly. I could apply what I learned on the same day. Now I build AI products for startups.' },
  ];

  return <>
    <Meta title="Future Ready AI Learning Platform — 250+ Professional AI Courses" description="Master Generative AI, Prompt Engineering, Machine Learning, Data Science, Cloud, Cyber Security, Automation & AI Business Skills with AI Course." path="/" />

    {/* ── HERO ── */}
    <section className="hero">
      <div className="container hero-grid">
        <div className="reveal">
          <div className="eyebrow">Future Ready AI Learning Platform</div>
          <h1 className="display">Explore Top <em>AI Courses</em></h1>
          <p className="hero-copy">Master Generative AI, Prompt Engineering, Machine Learning, Data Science, Cloud, Cyber Security, Automation & AI Business Skills. Join 80,000+ learners building real careers in AI.</p>
          <div className="hero-stats">
            <div className="stat-item"><strong>250+</strong><span>Professional AI Courses</span></div>
            <div className="stat-item"><strong>80K+</strong><span>Students Learning</span></div>
            <div className="stat-item"><strong>150+</strong><span>Real AI Projects</span></div>
            <div className="stat-item"><strong>24/7</strong><span>Mentorship Support</span></div>
          </div>
          <div className="hero-search">
            <Search size={16} />
            <input type="search" placeholder="Search AI courses..." value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search AI courses" data-testid="input-hero-search" />
          </div>
          <div className="hero-actions" style={{ marginTop: 22 }}>
            <Link href="/courses" className="button button-primary" data-testid="link-hero-browse">Browse All Courses <ArrowRight size={15} /></Link>
            <Link href="/contact" className="button button-ghost" data-testid="link-hero-mentor">Talk to a Mentor</Link>
          </div>
        </div>
        <HeroArt />
      </div>
    </section>

    {/* ── TICKER ── */}
    <div className="ticker">
      <div className="container ticker-row">
        <span>Generative AI</span><span>Prompt Engineering</span><span>Machine Learning</span><span>Deep Learning</span>
        <span>Data Science</span><span>Cloud AI</span><span>MLOps</span><span>AI Automation</span>
        <span>Cyber Security</span><span>AI Freelancing</span>
      </div>
    </div>

    {/* ── SEARCH RESULTS ── */}
    {query && (
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div><div className="eyebrow">Search results</div><h2>Courses matching "{query}"</h2></div>
            <button type="button" className="button button-ghost button-small" onClick={() => setQuery('')}>Clear search</button>
          </div>
          <div className="course-grid-home">
            {filtered.length ? filtered.map(c => <CourseCard key={c.id} course={c} />) : <div className="blog-empty">No courses found. Try a different keyword.</div>}
          </div>
        </div>
      </section>
    )}

    {/* ── WHY AI COURSE ── */}
    {!query && <section className="section-tight" style={{ background: 'rgba(255,255,255,.018)', borderTop: '1px solid rgba(147,173,190,.13)' }}>
      <div className="container">
        <div className="section-header">
          <div><div className="eyebrow">Why AI Course</div><h2>Everything you need to build an AI career.</h2></div>
          <p className="section-intro">We combine expert-designed curriculum, real-world projects, and personal mentorship to give you the fastest credible path into AI.</p>
        </div>
        <div className="why-grid">
          <div className="why-card"><div className="why-icon"><Sparkles size={20} /></div><h3>Industry-Aligned Curriculum</h3><p>Every course is built around the skills companies are actually hiring for. Our curriculum is updated quarterly in response to real job market changes — so you're always learning what matters now, not what mattered two years ago.</p></div>
          <div className="why-card"><div className="why-icon"><Target size={20} /></div><h3>Learn by Building Real Projects</h3><p>Theory without practice doesn't get you hired. Every course includes hands-on projects using real datasets and real tools. You'll finish each track with a portfolio of work you can show in interviews and on your resume.</p></div>
          <div className="why-card"><div className="why-icon"><MessageCircle size={20} /></div><h3>24/7 Expert Mentorship</h3><p>Stuck on a concept at midnight? Our network of AI professionals and instructors is available around the clock via chat and live sessions. You'll never be left wondering — we're here every step of the way.</p></div>
          <div className="why-card"><div className="why-icon"><Award size={20} /></div><h3>Recognised Certificates</h3><p>Complete any course and earn a verified certificate you can add to LinkedIn, share with employers, and use to demonstrate your skills. Our certificates are recognised by hiring managers across the industry.</p></div>
          <div className="why-card"><div className="why-icon"><Users size={20} /></div><h3>80,000+ Strong Community</h3><p>Join the largest community of AI learners. Collaborate on projects, share job leads, get feedback on your work, and build a professional network that will support you throughout your career.</p></div>
          <div className="why-card"><div className="why-icon"><Globe size={20} /></div><h3>Self-Paced, Lifetime Access</h3><p>Life doesn't stop for learning. Our courses are 100% self-paced — study when it suits you. You also get lifetime access to all course materials, so you can revisit and refresh your knowledge as AI continues to evolve.</p></div>
        </div>
      </div>
    </section>}

    {/* ── ALL COURSE CATEGORIES ── */}
    {!query && <section className="section" id="courses">
      <div className="container">
        <div className="section-header" style={{ marginBottom: 16 }}>
          <div><div className="eyebrow">Course Library</div><h2>250+ courses across 8 AI tracks.</h2></div>
          <Link href="/courses" className="button button-ghost" data-testid="link-home-allcourses">View full library <ArrowRight size={14} /></Link>
        </div>
        <p className="section-intro" style={{ marginBottom: 48, maxWidth: 680 }}>From complete beginners to experienced developers — find the track that matches your goals and your current level. Every course is project-based and mentor-supported.</p>
        {(Object.keys(categoryMeta) as CourseCategory[]).map(cat => {
          const catCourses = courses.filter(c => c.category === cat);
          return (
            <div key={cat} className="category-section">
              <div className="category-header">
                <div>
                  <div className="eyebrow">{cat}</div>
                  <h2>{categoryMeta[cat].label}</h2>
                  <p className="section-intro">{categoryMeta[cat].description}</p>
                </div>
                <Link href={`/courses/${cat.toLowerCase()}`} className="button button-ghost button-small" data-testid={`link-viewall-${cat.toLowerCase()}`}>View All <ArrowRight size={13} /></Link>
              </div>
              <div className="course-grid-home">
                {catCourses.map(c => <CourseCard key={c.id} course={c} />)}
              </div>
            </div>
          );
        })}
      </div>
    </section>}

    {/* ── LEARNING PATH ── */}
    {!query && <section className="section-tight" style={{ borderTop: '1px solid rgba(147,173,190,.13)' }}>
      <div className="container path-layout">
        <div className="path-statement">
          <div className="eyebrow">How it works</div>
          <h2>From first lesson to job-ready in four steps.</h2>
          <p className="section-intro">Our structured learning paths are designed to take you from zero to career-ready as efficiently as possible — without cutting corners on depth.</p>
          <Link href="/contact" className="catalog-link" style={{ marginTop: 22, display: 'inline-flex' }} data-testid="link-home-path">Find my starting point <ArrowRight size={14} /></Link>
        </div>
        <div className="path-steps">
          <div className="path-step"><span className="step-number">01 / CHOOSE</span><div><h3>Pick your track</h3><p>Select from 8 professional AI tracks based on your career goal — whether that's becoming an ML engineer, a data analyst, an AI product builder, or a no-code automation expert. Not sure? Talk to a mentor for free.</p></div><ChevronRight size={17} className="muted" /></div>
          <div className="path-step"><span className="step-number">02 / LEARN</span><div><h3>Work through structured modules</h3><p>Each course is divided into focused modules that build on each other. You'll get video lessons, written guides, code examples, and knowledge checks — all designed so you can learn at your own pace without losing momentum.</p></div><ChevronRight size={17} className="muted" /></div>
          <div className="path-step"><span className="step-number">03 / BUILD</span><div><h3>Complete real-world projects</h3><p>Apply what you've learned to genuine, portfolio-worthy projects. You'll work with real datasets, real APIs, and real tools — producing work you can show employers as concrete proof of your skills.</p></div><ChevronRight size={17} className="muted" /></div>
          <div className="path-step"><span className="step-number">04 / LAUNCH</span><div><h3>Get certified and get hired</h3><p>Earn your verified certificate, add it to LinkedIn, and use your project portfolio to stand out in applications. Our career support team and mentor network will help you make the most of your new skills.</p></div><ChevronRight size={17} className="muted" /></div>
        </div>
      </div>
    </section>}

    {/* ── TESTIMONIALS ── */}
    {!query && <section className="section testimonial-band">
      <div className="container">
        <div className="section-header">
          <div><div className="eyebrow">Student stories</div><h2>Real results from real learners.</h2></div>
          <p className="section-intro">80,000+ students have already transformed their careers. Here's what some of them say.</p>
        </div>
        <div className="testimonial-grid">
          {testimonials.map((t, i) => (
            <div key={i} className="testimonial-card">
              <div className="quote-mark-sm">"</div>
              <p className="testimonial-quote">{t.quote}</p>
              <div className="person">
                <span className="avatar">{t.avatar}</span>
                <div><strong>{t.name}</strong><small>{t.role}</small></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>}

    {/* ── CTA ── */}
    {!query && <section className="section-tight">
      <div className="container">
        <div className="cta-panel">
          <div className="eyebrow">Start your AI journey today</div>
          <h2>Join 80,000+ students mastering AI skills.</h2>
          <p>Whether you're a complete beginner or an experienced professional looking to upskill, we have a course for you. Enrol now and get instant access to your first module — plus 24/7 mentorship from day one.</p>
          <div className="hero-actions">
            <Link href="/courses" className="button button-primary" data-testid="link-home-all-courses">Browse All 250+ Courses <ArrowRight size={15} /></Link>
            <Link href="/contact" className="button button-ghost" data-testid="link-home-contact">Talk to a Free Mentor</Link>
          </div>
        </div>
      </div>
    </section>}
  </>;
}

const categoryRouteMap: Record<string, CourseCategory> = {
  genai: 'GENAI',
  ml: 'ML',
  dev: 'DEV',
  data: 'DATA',
  cloud: 'CLOUD',
  security: 'SECURITY',
  automation: 'AUTOMATION',
  business: 'BUSINESS',
};

function AllCourses() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<CourseCategory | 'ALL'>('ALL');
  const filtered = courses.filter(c =>
    (activeCategory === 'ALL' || c.category === activeCategory) &&
    (query === '' || c.title.toLowerCase().includes(query.toLowerCase()) || c.summary.toLowerCase().includes(query.toLowerCase()))
  );

  const platformFeatures = [
    { icon: <BookOpen size={20} />, title: 'Structured Learning Paths', desc: 'Every track follows a carefully sequenced path — from foundations to advanced application. No random jumping between topics. You always know what to learn next and why it matters.' },
    { icon: <Target size={20} />, title: '3 Real-World Projects Per Course', desc: 'Each course includes a Basic, Intermediate, and Industry-Level Capstone project. You graduate with a portfolio of actual work — not just a certificate — that proves your skills to employers.' },
    { icon: <MessageCircle size={20} />, title: '24/7 Expert Mentor Support', desc: 'Stuck at any point? Our mentors — real working professionals — are available around the clock through live chat, community forums, and 1:1 video sessions booked directly from your dashboard.' },
    { icon: <Award size={20} />, title: 'Industry-Recognised Certificates', desc: 'Earn a verified AI Course Academy certificate on completing each course. Add it to your LinkedIn, share it with employers, and use it to stand out in a competitive job market.' },
    { icon: <TrendingUp size={20} />, title: 'Placement Support Included', desc: 'Our dedicated placement team reviews your resume, prepares you for technical and HR interviews, and connects you with 500+ hiring partners actively recruiting AI talent.' },
    { icon: <Globe size={20} />, title: 'Self-Paced + Lifetime Access', desc: 'Study when it suits you — no deadlines, no pressure. All course content is yours for life, including all future updates as the AI landscape evolves.' },
  ];

  const tracks = (Object.keys(categoryMeta) as CourseCategory[]).map(cat => ({
    key: cat,
    ...categoryMeta[cat],
    count: courses.filter(c => c.category === cat).length,
  }));

  const testimonials = [
    { name: 'Arjun Patel', role: 'ML Engineer, Bengaluru', avatar: 'AP', quote: 'I completed the Machine Learning track at AI Course Academy and landed a role within 5 months. The projects in the curriculum were directly relevant to what I was asked about in interviews.' },
    { name: 'Fatima Al-Hassan', role: 'Data Analyst, Dubai', avatar: 'FA', quote: 'The Data Science and SQL courses are outstanding. Real datasets, proper explanations, and mentors who actually care about your progress. I got a 40% salary increase after completing.' },
    { name: 'James Okafor', role: 'AI Freelancer, Lagos', avatar: 'JO', quote: 'The Generative AI and Prompt Engineering courses gave me skills I could monetise immediately. Within 8 weeks of finishing I had two freelance clients paying me for AI workflow builds.' },
  ];

  return <>
    <Meta title="All AI Courses — 250+ Professional Courses | AI Course Academy" description="Browse all 250+ professional AI courses covering Generative AI, Machine Learning, Data Science, Cloud, Security, Automation and Business skills at AI Course Academy." path="/courses" />

    {/* HERO */}
    <section className="page-hero" style={{ paddingBottom: 72 }}>
      <div className="container">
        <div className="eyebrow">Complete Course Library — AI Course Academy</div>
        <h1>250+ Professional AI Courses</h1>
        <p>Whether you're starting from scratch or deepening your expertise, AI Course Academy has a course for your exact goal. Browse 250+ professional, project-based courses across 8 AI career tracks — all with 24/7 mentor support, industry certificates, and placement assistance included.</p>
        <div className="page-hero-stats">
          <span><strong>250+</strong> Courses</span>
          <span><strong>8</strong> Career Tracks</span>
          <span><strong>80K+</strong> Students</span>
          <span><strong>150+</strong> Projects</span>
          <span><strong>500+</strong> Hiring Partners</span>
          <span><strong>24/7</strong> Mentorship</span>
        </div>
        <div className="hero-actions" style={{ marginTop: 28 }}>
          <Link href="/contact" className="button button-primary">Book Free Mentor Consultation <ArrowRight size={15} /></Link>
          <Link href="/about" className="button button-ghost">Learn about AI Course Academy</Link>
        </div>
      </div>
    </section>

    {/* TRACKS OVERVIEW */}
    <section className="section-tight" style={{ background: 'rgba(255,255,255,.018)', borderTop: '1px solid rgba(147,173,190,.13)', borderBottom: '1px solid rgba(147,173,190,.13)' }}>
      <div className="container">
        <div className="section-header">
          <div><div className="eyebrow">8 Career Tracks</div><h2>Find the track built for your goal.</h2></div>
          <p className="section-intro">Every track is a complete learning pathway — structured from beginner foundations to advanced professional skills. Pick your track and follow the path from first lesson to job-ready.</p>
        </div>
        <div className="tracks-grid">
          {tracks.map(t => (
            <Link key={t.key} href={`/courses/${t.key.toLowerCase()}`} className="track-card" data-testid={`link-track-${t.key.toLowerCase()}`}>
              <div className="track-card-top">
                <span className="track-count">{t.count} courses</span>
              </div>
              <h3>{t.label}</h3>
              <p>{t.description}</p>
              <span className="track-link">Explore track <ArrowRight size={12} /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>

    {/* WHY PLATFORM */}
    <section className="section">
      <div className="container">
        <div className="section-header">
          <div><div className="eyebrow">Why AI Course Academy</div><h2>Everything you need to get hired in AI.</h2></div>
          <p className="section-intro">We don't just provide video content — we give you a complete career-transformation system.</p>
        </div>
        <div className="why-grid">
          {platformFeatures.map((f, i) => (
            <div key={i} className="why-card">
              <div className="why-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ALL COURSES WITH FILTER */}
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="section-header">
          <div><div className="eyebrow">Browse & filter</div><h2>All courses in one place.</h2></div>
        </div>
        <div className="courses-toolbar">
          <div className="search-wrap">
            <Search size={16} />
            <input type="search" className="text-input" placeholder="Search all 250+ courses by name, skill, or topic..." value={query} onChange={e => setQuery(e.target.value)} aria-label="Search courses" data-testid="input-courses-search" />
          </div>
          <div className="filter-row">
            <button type="button" className={`filter-button ${activeCategory === 'ALL' ? 'active' : ''}`} onClick={() => setActiveCategory('ALL')}>All ({courses.length})</button>
            {(Object.keys(categoryMeta) as CourseCategory[]).map(cat => (
              <button type="button" key={cat} className={`filter-button ${activeCategory === cat ? 'active' : ''}`} onClick={() => setActiveCategory(cat)}>
                {categoryMeta[cat].label} ({courses.filter(c => c.category === cat).length})
              </button>
            ))}
          </div>
        </div>
        <div className="courses-count"><span className="muted">Showing {filtered.length} course{filtered.length !== 1 ? 's' : ''}{activeCategory !== 'ALL' ? ` in ${categoryMeta[activeCategory].label}` : ''}</span></div>
        <div className="course-grid-home">
          {filtered.map(c => <CourseCard key={c.id} course={c} />)}
        </div>
        {filtered.length === 0 && <div className="blog-empty">No courses match. Try a different search or clear the filter.</div>}
      </div>
    </section>

    {/* TESTIMONIALS */}
    <section className="section-tight testimonial-band">
      <div className="container">
        <div className="section-header">
          <div><div className="eyebrow">Student outcomes</div><h2>Real students. Real results.</h2></div>
          <p className="section-intro">80,000+ learners have already changed their careers with AI Course Academy.</p>
        </div>
        <div className="testimonial-grid">
          {testimonials.map((t, i) => (
            <div key={i} className="testimonial-card">
              <div className="quote-mark-sm">"</div>
              <p className="testimonial-quote">{t.quote}</p>
              <div className="person"><span className="avatar">{t.avatar}</span><div><strong>{t.name}</strong><small>{t.role}</small></div></div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* PLACEMENT BANNER */}
    <section className="section-tight" style={{ borderTop: '1px solid rgba(147,173,190,.13)' }}>
      <div className="container">
        <div className="allcourses-placement-banner">
          <div>
            <div className="eyebrow">Placement support</div>
            <h2>We stay with you until you're hired.</h2>
            <p>Every enrolment at AI Course Academy includes 12 months of dedicated placement support — resume review, interview preparation, and direct introductions to our 500+ hiring partners. We're invested in your outcome, not just your enrolment.</p>
            <div className="placement-mini-stats">
              <div><strong>85%</strong><span>placement rate within 6 months</span></div>
              <div><strong>500+</strong><span>hiring partner companies</span></div>
              <div><strong>12 months</strong><span>of placement support</span></div>
            </div>
          </div>
          <div className="allcourses-placement-actions">
            <Link href="/contact" className="button button-primary" data-testid="link-allcourses-cta">Book Free Consultation <ArrowRight size={15} /></Link>
            <Link href="/about" className="button button-ghost">About AI Course Academy</Link>
          </div>
        </div>
      </div>
    </section>
  </>;
}

function CategoryPage({ categoryKey }: { categoryKey: CourseCategory }) {
  const [query, setQuery] = useState('');
  const [badge, setBadge] = useState('All');
  const meta = categoryMeta[categoryKey];
  const catCourses = courses.filter(c => c.category === categoryKey);
  const badges = ['All', ...Array.from(new Set(catCourses.map(c => c.badge)))];
  const filtered = catCourses.filter(c =>
    (badge === 'All' || c.badge === badge) &&
    (query === '' || c.title.toLowerCase().includes(query.toLowerCase()) || c.summary.toLowerCase().includes(query.toLowerCase()))
  );

  const categoryDetails: Record<CourseCategory, {
    intro: string; longDesc: string; whoFor: string[];
    careerPaths: string[]; skills: string[]; avgSalary: string; jobGrowth: string;
    learningSteps: { title: string; desc: string }[];
  }> = {
    GENAI: {
      intro: 'Generative AI is the most transformative technology of our generation. This track gives you deep, practical mastery of generative AI tools, techniques, and engineering — so you can build real systems, not just use chatbots.',
      longDesc: 'From understanding how large language models work to building production-ready LLM applications, RAG systems, and autonomous AI agents — this track covers the full spectrum of generative AI engineering. You\'ll work with ChatGPT, Gemini, Claude, LangChain, LangGraph, and vector databases like Pinecone and Chroma. Every module includes hands-on coding projects that mirror real work, and each course ends with an industry-level capstone reviewed by working AI engineers.',
      whoFor: ['Developers wanting to build AI-powered applications', 'Business professionals automating workflows with AI', 'Product managers designing AI features', 'Anyone going beyond basic ChatGPT usage', 'Entrepreneurs building AI-first products'],
      careerPaths: ['AI Engineer', 'Prompt Engineer', 'LLM Developer', 'AI Product Manager', 'AI Solutions Architect', 'Generative AI Consultant'],
      skills: ['Prompt Engineering', 'LLM APIs', 'RAG Systems', 'Vector Databases', 'LangChain', 'AI Agents', 'Fine-Tuning', 'ChatGPT / Gemini / Claude'],
      avgSalary: '₹18–35 LPA', jobGrowth: '+40% YoY',
      learningSteps: [
        { title: 'Foundations', desc: 'Understand how LLMs work, tokenisation, context windows, and how to interact with AI models via API.' },
        { title: 'Prompt Engineering', desc: 'Master advanced prompting frameworks — CoT, ReAct, few-shot, system prompts — to get reliable, high-quality outputs.' },
        { title: 'Build LLM Apps', desc: 'Use LangChain and LangGraph to build complex AI pipelines, chatbots, and retrieval-augmented generation (RAG) systems.' },
        { title: 'AI Agents', desc: 'Design and build autonomous agents with memory, tool use, and multi-step reasoning that can complete complex tasks independently.' },
        { title: 'Production & Deployment', desc: 'Deploy LLM applications at scale — with monitoring, cost control, evaluation frameworks, and safety guardrails.' },
      ],
    },
    ML: {
      intro: 'Machine Learning is the engine behind every major AI application. This track gives you a rigorous, practical foundation in ML algorithms, deep learning, computer vision, NLP, and reinforcement learning.',
      longDesc: 'This is the most comprehensive machine learning track available. Starting with the mathematical foundations and moving through classical ML algorithms, neural networks, CNNs, RNNs, transformers, and reinforcement learning — you\'ll build real models using scikit-learn, TensorFlow, and PyTorch. Every course includes real datasets, proper evaluation methodology, and production-ready code. Whether your goal is to work as an ML engineer, data scientist, or AI researcher, this track builds the depth you need.',
      whoFor: ['Data scientists specialising in ML', 'Software engineers transitioning to AI', 'Researchers applying ML to domain problems', 'Graduates building ML portfolios', 'Analysts wanting predictive modelling skills'],
      careerPaths: ['Machine Learning Engineer', 'Deep Learning Researcher', 'Computer Vision Engineer', 'NLP Engineer', 'AI Scientist', 'Research Engineer'],
      skills: ['Scikit-learn', 'TensorFlow', 'PyTorch', 'Neural Networks', 'CNNs', 'Transformers', 'Hugging Face', 'Model Deployment'],
      avgSalary: '₹20–45 LPA', jobGrowth: '+35% YoY',
      learningSteps: [
        { title: 'ML Foundations', desc: 'Linear regression, logistic regression, decision trees, model evaluation metrics, and proper validation methodology.' },
        { title: 'Advanced Algorithms', desc: 'Ensemble methods, SVMs, clustering, dimensionality reduction, and feature engineering for real-world datasets.' },
        { title: 'Deep Learning', desc: 'Neural network architecture, backpropagation, CNNs for vision, RNNs for sequences, and the transformer architecture.' },
        { title: 'Specialisations', desc: 'Choose your path — Computer Vision, NLP, or Reinforcement Learning — and go deep with specialised courses.' },
        { title: 'Deploy & Monitor', desc: 'Package models, serve predictions via API, and monitor for drift and degradation in production environments.' },
      ],
    },
    DEV: {
      intro: 'Building AI products requires more than knowing algorithms. This track teaches you to build complete, production-ready AI applications — from Python fundamentals to full-stack AI SaaS platforms.',
      longDesc: 'This is the developer track for AI builders. You\'ll start with Python for AI (NumPy, pandas, scikit-learn), move through building AI-powered web apps with React and modern APIs, then advance to mobile apps, and full SaaS architectures. You\'ll build real products — chatbot platforms, AI content tools, API wrappers, and scalable SaaS products — using the same stack professional AI developers use every day. The track ends with AI SaaS Development, where you\'ll build, launch, and monetise your own AI product.',
      whoFor: ['Web developers adding AI to their stack', 'Entrepreneurs building AI-first products', 'Backend engineers deploying ML models', 'Full-stack developers building AI SaaS', 'Non-developers learning to code for AI'],
      careerPaths: ['AI Software Engineer', 'AI Full-Stack Developer', 'AI SaaS Founder', 'Python AI Developer', 'AI Mobile Developer', 'AI API Developer'],
      skills: ['Python', 'React', 'Node.js', 'AI APIs', 'LLM Integration', 'React Native', 'SaaS Architecture', 'Multi-tenancy'],
      avgSalary: '₹15–32 LPA', jobGrowth: '+38% YoY',
      learningSteps: [
        { title: 'Python for AI', desc: 'Write clean Python, master NumPy and pandas, and build your first AI scripts using real datasets.' },
        { title: 'AI Web Apps', desc: 'Integrate AI APIs into full-stack web apps — streaming responses, AI search, and LLM-powered user experiences.' },
        { title: 'Mobile & APIs', desc: 'Build AI-powered mobile apps with React Native and expose your models through well-designed REST APIs.' },
        { title: 'SaaS Architecture', desc: 'Design multi-tenant SaaS systems with usage-based billing, auth, and scalable AI infrastructure.' },
        { title: 'Launch & Scale', desc: 'Deploy, monitor, and grow your AI product — from first user to sustainable revenue.' },
      ],
    },
    DATA: {
      intro: 'Data is the foundation of every AI system. This track takes you from raw data to business insights — covering SQL, Python, analytics, visualisation, and AI-powered analysis tools.',
      longDesc: 'The complete data career track covers everything from data cleaning and SQL fundamentals to advanced analytics, BI dashboards, big data engineering, and AI-powered analysis. You\'ll work with real datasets across retail, finance, healthcare, and marketing — building dashboards in Power BI and Tableau, writing complex SQL, building Python pipelines, and using AI tools to accelerate your analysis workflow. This track is the foundation for both data analyst and data scientist careers.',
      whoFor: ['Analysts adding AI to their toolkit', 'Business professionals working with data', 'Developers building data pipelines', 'Spreadsheet users moving to professional tools', 'Students entering data careers'],
      careerPaths: ['Data Analyst', 'Data Scientist', 'BI Analyst', 'Data Engineer', 'Analytics Engineer', 'AI Data Analyst'],
      skills: ['SQL', 'Python', 'Power BI', 'Tableau', 'Pandas', 'Data Visualisation', 'Statistics', 'Big Data / Spark'],
      avgSalary: '₹12–28 LPA', jobGrowth: '+30% YoY',
      learningSteps: [
        { title: 'Data Foundations', desc: 'Data types, cleaning, exploratory analysis, and the fundamental statistics every data professional must know.' },
        { title: 'SQL Mastery', desc: 'Write complex queries, window functions, CTEs, and optimise queries for large datasets.' },
        { title: 'Visualisation & BI', desc: 'Build compelling dashboards in Power BI and Tableau that communicate insights clearly to business stakeholders.' },
        { title: 'Python Analytics', desc: 'Use pandas and matplotlib for advanced data manipulation, statistical analysis, and predictive modelling.' },
        { title: 'AI-Powered Analysis', desc: 'Use AI tools to automate EDA, generate SQL, and accelerate the full analytics workflow.' },
      ],
    },
    CLOUD: {
      intro: 'AI systems live in the cloud. This track teaches you to architect, deploy, and operate AI applications on major cloud platforms — covering AWS, MLOps, DevOps, and production monitoring.',
      longDesc: 'The cloud and MLOps track is designed for engineers who want to take AI from a notebook to production. You\'ll learn to build cloud-native AI infrastructure on AWS, architect MLOps pipelines that automate training and deployment, integrate AI into DevOps workflows, and manage the operational complexity of running ML models at scale. This is the track for engineers who want to be the bridge between data science and production engineering — one of the most in-demand skills in the entire AI industry.',
      whoFor: ['DevOps engineers moving into AI infrastructure', 'ML engineers productionising models', 'Cloud architects adding AI services', 'Backend engineers scaling AI systems', 'Platform engineers at AI companies'],
      careerPaths: ['MLOps Engineer', 'Cloud AI Architect', 'AI Infrastructure Engineer', 'DevOps Engineer (AI)', 'Platform Engineer', 'Site Reliability Engineer (AI)'],
      skills: ['AWS SageMaker', 'MLflow', 'Kubernetes', 'Docker', 'CI/CD for ML', 'Airflow', 'Terraform', 'Model Monitoring'],
      avgSalary: '₹22–50 LPA', jobGrowth: '+42% YoY',
      learningSteps: [
        { title: 'Cloud Fundamentals', desc: 'VPC, IAM, compute, storage, and networking on AWS — the foundation for everything else.' },
        { title: 'AI Cloud Services', desc: 'SageMaker, Bedrock, Lambda — use managed services to train, tune, and deploy models without infrastructure headaches.' },
        { title: 'MLOps Pipelines', desc: 'Build CI/CD pipelines for ML — automated training, evaluation, registry, and deployment.' },
        { title: 'Monitoring & Operations', desc: 'Detect data drift, monitor model performance, and build self-healing systems that stay reliable in production.' },
        { title: 'AI + DevOps', desc: 'Integrate AI into developer workflows — code review, testing, incident response, and cost optimisation.' },
      ],
    },
    SECURITY: {
      intro: 'As AI becomes central to business operations, cyber security becomes more critical than ever. This track covers AI-powered defence, penetration testing, SOC operations, and AI-specific security challenges.',
      longDesc: 'The cyber security track prepares you for one of the fastest-growing areas in tech. You\'ll learn ethical hacking and penetration testing using industry tools like Metasploit, Burp Suite, and Nmap — then advance to AI-powered security systems, threat detection with machine learning, and the unique challenges of securing AI applications. The SOC Analyst course teaches you the tools and processes of real security operations centres. This track provides preparation for CEH, CompTIA Security+, and OSCP certifications.',
      whoFor: ['IT professionals moving into security', 'Security analysts adding AI skills', 'Developers securing AI applications', 'Students pursuing security careers', 'Professionals seeking CEH/OSCP certifications'],
      careerPaths: ['Cyber Security Analyst', 'Penetration Tester', 'SOC Analyst', 'AI Security Engineer', 'Information Security Specialist', 'Threat Intelligence Analyst'],
      skills: ['Metasploit', 'Burp Suite', 'Nmap', 'Wireshark', 'SIEM / Splunk', 'AI Threat Detection', 'Network Security', 'Incident Response'],
      avgSalary: '₹14–30 LPA', jobGrowth: '+33% YoY',
      learningSteps: [
        { title: 'Security Foundations', desc: 'Threat landscape, attack vectors, network security fundamentals, and the security mindset every professional needs.' },
        { title: 'Ethical Hacking', desc: 'Footprinting, scanning, exploitation, post-exploitation, and professional report writing for penetration testers.' },
        { title: 'SOC Operations', desc: 'Alert triage, log analysis, SIEM tools, threat hunting, and incident response processes used in real SOC environments.' },
        { title: 'AI-Powered Defence', desc: 'Machine learning for anomaly detection, AI-powered SIEM, automated threat hunting, and adversarial AI defence.' },
        { title: 'Certification Prep', desc: 'Structured preparation for CEH, CompTIA Security+, and OSCP — with practice labs and mock exams.' },
      ],
    },
    AUTOMATION: {
      intro: 'AI Automation is how businesses reclaim hours of manual work every week. This track teaches you to design, build, and maintain automated workflows using AI, n8n, Zapier, and no-code tools.',
      longDesc: 'The automation track is the most practical career track we offer. You\'ll learn to identify automation opportunities, map workflows, and build reliable systems that connect the tools businesses run on — CRMs, email, spreadsheets, databases, and AI APIs. The track covers everything from Zapier basics to advanced n8n self-hosted deployments with AI integration. It\'s equally valuable for in-house operations roles and for building a freelance automation business serving clients.',
      whoFor: ['Operations professionals streamlining workflows', 'Entrepreneurs automating their business', 'Non-technical professionals building automations', 'Developers building automation solutions for clients', 'Freelancers offering automation services'],
      careerPaths: ['Automation Specialist', 'AI Workflow Engineer', 'Operations Automation Lead', 'No-Code AI Builder', 'Freelance Automation Consultant', 'Process Automation Manager'],
      skills: ['n8n', 'Zapier', 'Make (Integromat)', 'Webhook Integration', 'API Basics', 'AI in Automations', 'CRM Automation', 'Document Processing'],
      avgSalary: '₹10–25 LPA', jobGrowth: '+45% YoY',
      learningSteps: [
        { title: 'Automation Thinking', desc: 'Learn to identify high-value automation opportunities and design reliable systems with appropriate human checkpoints.' },
        { title: 'Zapier Essentials', desc: 'Build multi-step Zaps, use filters, paths, and formatters, and automate your first real business workflows.' },
        { title: 'n8n Power User', desc: 'Build advanced automation workflows with n8n — including AI integration, error handling, and self-hosting.' },
        { title: 'AI + Automation', desc: 'Add LLMs and AI tools to your automation pipelines for document processing, content generation, and intelligent routing.' },
        { title: 'Business & Freelancing', desc: 'Package your automation skills into client services, price projects, and build a sustainable automation business.' },
      ],
    },
    BUSINESS: {
      intro: 'AI is transforming every business function. This track gives business professionals the AI skills to create better content, reach more customers, and build AI-powered income streams — no coding required.',
      longDesc: 'The business and AI track is for professionals who want to use AI to multiply their output without becoming engineers. You\'ll learn to use AI tools for marketing, content creation, graphic design, video editing, voice and audio, chatbot development, and freelancing. Each course shows you exactly how to integrate AI tools into your existing workflow — so you can produce more in less time and build a competitive advantage. The AI Freelancing course shows you how to monetise your AI skills directly.',
      whoFor: ['Marketers adding AI to their workflow', 'Content creators scaling their output', 'Freelancers building AI service businesses', 'Business owners automating marketing', 'Non-technical entrepreneurs using AI tools'],
      careerPaths: ['AI Marketing Specialist', 'AI Content Creator', 'AI Freelancer', 'Digital Marketing Manager', 'AI Business Consultant', 'No-Code AI Product Builder'],
      skills: ['ChatGPT for Business', 'Midjourney', 'Canva AI', 'n8n / Zapier', 'AI Video Tools', 'ElevenLabs', 'SEO with AI', 'AI Chatbot Build'],
      avgSalary: '₹8–20 LPA (or freelance income)', jobGrowth: '+50% YoY',
      learningSteps: [
        { title: 'AI Tools Foundation', desc: 'Master the core AI tools for business — ChatGPT, Gemini, Claude, Canva AI, and Midjourney — with practical prompting skills.' },
        { title: 'Content & Marketing', desc: 'Build AI-powered content workflows for blogs, social media, email, ads, and SEO — producing more in a fraction of the time.' },
        { title: 'Design & Video', desc: 'Create professional visuals, AI-generated images, and cinematic videos using Midjourney, Runway, and Canva AI tools.' },
        { title: 'Chatbots & Automation', desc: 'Build customer-facing chatbots and automate your marketing, sales, and operations workflows with AI.' },
        { title: 'Monetise Your Skills', desc: 'Turn your AI skills into income — freelancing, agency building, or launching your own AI-powered product.' },
      ],
    },
  };
  const detail = categoryDetails[categoryKey];

  const trackTestimonial: Record<CourseCategory, { name: string; role: string; avatar: string; quote: string }> = {
    GENAI: { name: 'Ananya Singh', role: 'LLM Engineer, Hyderabad', avatar: 'AS', quote: 'The Generative AI and LLM Engineering courses at AI Course Academy are the best I\'ve found anywhere. The RAG project alone got me three interview callbacks.' },
    ML: { name: 'Karan Mehta', role: 'ML Engineer, Pune', avatar: 'KM', quote: 'I went from data analyst to ML engineer after completing this track. The deep learning course is rigorous in exactly the right way — you actually understand what\'s happening, not just copy code.' },
    DEV: { name: 'Priya Nair', role: 'AI Full-Stack Dev, Bengaluru', avatar: 'PN', quote: 'Python for AI and AI Web Development are exceptional. I shipped my first AI SaaS product 3 months after starting this track and it now generates recurring revenue.' },
    DATA: { name: 'Rohan Das', role: 'Senior Data Analyst, Mumbai', avatar: 'RD', quote: 'The SQL and Power BI courses here are hands-down the best structured data courses I\'ve taken. My dashboards improved immediately and I got promoted within 4 months.' },
    CLOUD: { name: 'Vikram Shetty', role: 'MLOps Engineer, Bengaluru', avatar: 'VS', quote: 'The Cloud AI Engineering and MLOps courses transformed how I think about production AI. I went from deploying models ad-hoc to running a proper automated ML pipeline.' },
    SECURITY: { name: 'Neha Gupta', role: 'SOC Analyst, Delhi', avatar: 'NG', quote: 'The Ethical Hacking and SOC Analyst courses are incredibly practical. I was doing real penetration test exercises from week two. Passed my CEH exam first attempt.' },
    AUTOMATION: { name: 'Amit Rao', role: 'Automation Consultant, Bangalore', avatar: 'AR', quote: 'The n8n and AI Automation courses are life-changing. I built 12 automations for my first client that saved them 30+ hours per week. My freelance business took off from there.' },
    BUSINESS: { name: 'Shruti Joshi', role: 'AI Content Creator, Mumbai', avatar: 'SJ', quote: 'The AI Content and AI Marketing courses showed me exactly how to use AI tools as a creator. My content output tripled and I now run a freelance AI content agency with 5 clients.' },
  };
  const testimonial = trackTestimonial[categoryKey];

  return <>
    <Meta title={`${meta.label} Courses — AI Course Academy`} description={`Professional ${meta.label} courses at AI Course Academy: ${meta.description}. ${catCourses.length} courses with 24/7 mentorship, real projects, and placement support.`} path={`/courses/${categoryKey.toLowerCase()}`} />

    {/* HERO */}
    <section className="page-hero" style={{ paddingBottom: 64 }}>
      <div className="container">
        <div className="eyebrow">{categoryKey} Track — AI Course Academy</div>
        <h1>{meta.label} Courses</h1>
        <p>{detail.longDesc}</p>
        <div className="page-hero-stats">
          <span><strong>{catCourses.length}</strong> Courses</span>
          <span><strong>80K+</strong> Students</span>
          <span><strong>24/7</strong> Mentorship</span>
          <span><strong>Certificate</strong> Included</span>
          <span><strong>{detail.avgSalary}</strong> Avg Salary</span>
          <span><strong>{detail.jobGrowth}</strong> Job Growth</span>
        </div>
        <div className="hero-actions" style={{ marginTop: 28 }}>
          <Link href="/contact" className="button button-primary">Book Free Consultation <ArrowRight size={15} /></Link>
          <Link href="/courses" className="button button-ghost">Browse all tracks</Link>
        </div>
      </div>
    </section>

    {/* WHO FOR + CAREER PATHS */}
    <section className="section-tight" style={{ borderBottom: '1px solid rgba(147,173,190,.13)', background: 'rgba(255,255,255,.018)' }}>
      <div className="container">
        <div className="category-info-grid">
          <div className="category-info-block">
            <h3>Who is this track for?</h3>
            <ul className="category-list">
              {detail.whoFor.map((item, i) => <li key={i}><Check size={13} />{item}</li>)}
            </ul>
          </div>
          <div className="category-info-block">
            <h3>Career paths this track leads to</h3>
            <div className="career-path-tags" style={{ marginBottom: 20 }}>
              {detail.careerPaths.map((path, i) => <span key={i} className="career-tag">{path}</span>)}
            </div>
            <h3 style={{ marginTop: 8 }}>Skills you'll build</h3>
            <div className="career-path-tags">
              {detail.skills.map((s, i) => <span key={i} className="skill-tag">{s}</span>)}
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* LEARNING PATH */}
    <section className="section">
      <div className="container">
        <div className="section-header">
          <div><div className="eyebrow">Learning journey</div><h2>Your step-by-step path through {meta.label}.</h2></div>
          <p className="section-intro">Every course in this track is designed to build on the previous one. Here's the journey from first lesson to job-ready.</p>
        </div>
        <div className="learning-path-steps">
          {detail.learningSteps.map((step, i) => (
            <div key={i} className="lp-step">
              <div className="lp-step-num">{String(i + 1).padStart(2, '0')}</div>
              <div className="lp-step-content">
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
              {i < detail.learningSteps.length - 1 && <div className="lp-arrow"><ArrowRight size={16} /></div>}
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* COURSES */}
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="section-header">
          <div><div className="eyebrow">Course catalogue</div><h2>All {meta.label} courses — {catCourses.length} available</h2></div>
        </div>
        <div className="courses-toolbar">
          <div className="search-wrap">
            <Search size={16} />
            <input type="search" className="text-input" placeholder={`Search ${meta.label} courses...`} value={query} onChange={e => setQuery(e.target.value)} aria-label="Search courses" />
          </div>
          <div className="filter-row">
            {badges.map(b => (
              <button type="button" key={b} className={`filter-button ${badge === b ? 'active' : ''}`} onClick={() => setBadge(b)}>{b}</button>
            ))}
          </div>
        </div>
        <div className="courses-count"><span className="muted">Showing {filtered.length} course{filtered.length !== 1 ? 's' : ''}</span></div>
        <div className="course-grid-home">
          {filtered.map(c => <CourseCard key={c.id} course={c} />)}
        </div>
        {filtered.length === 0 && <div className="blog-empty">No courses match. Try clearing the filters.</div>}
      </div>
    </section>

    {/* WHAT'S INCLUDED IN EVERY COURSE */}
    <section className="section-tight" style={{ borderTop: '1px solid rgba(147,173,190,.13)', background: 'rgba(255,255,255,.018)' }}>
      <div className="container">
        <div className="section-header">
          <div><div className="eyebrow">Included in every course</div><h2>More than just video lessons.</h2></div>
          <p className="section-intro">Every course at AI Course Academy comes with a complete support system designed to get you hired.</p>
        </div>
        <div className="included-grid">
          <div className="included-item"><Check size={14} /><div><strong>3 hands-on projects</strong><p>Basic, Intermediate, and Industry-Level Capstone — portfolio-ready and mentor-reviewed.</p></div></div>
          <div className="included-item"><Check size={14} /><div><strong>24/7 mentor support</strong><p>Live chat, 1:1 video sessions, and weekly Q&As with working professionals.</p></div></div>
          <div className="included-item"><Check size={14} /><div><strong>Industry certificate</strong><p>Verified AI Course Academy certificate on completion — share to LinkedIn and job applications.</p></div></div>
          <div className="included-item"><Check size={14} /><div><strong>Interview preparation</strong><p>Mock interviews, 50+ Q&As, live coding walkthroughs, and company-specific prep.</p></div></div>
          <div className="included-item"><Check size={14} /><div><strong>Resume & LinkedIn review</strong><p>1:1 resume review, course-specific templates, LinkedIn optimisation, and GitHub guidance.</p></div></div>
          <div className="included-item"><Check size={14} /><div><strong>12-month placement support</strong><p>Access to 500+ hiring partners, resume forwarding, job board, and career coaching.</p></div></div>
          <div className="included-item"><Check size={14} /><div><strong>Lifetime content access</strong><p>All course material, future updates, and new modules — yours forever after enrolment.</p></div></div>
          <div className="included-item"><Check size={14} /><div><strong>Community of 80,000+ learners</strong><p>Study groups, peer feedback, job leads, and professional network access.</p></div></div>
        </div>
      </div>
    </section>

    {/* TESTIMONIAL */}
    <section className="section-tight testimonial-band">
      <div className="container testimonial">
        <div>
          <div className="eyebrow">Student story</div>
          <p className="muted">Real result from a real {meta.label} student.</p>
        </div>
        <div>
          <div className="quote-mark">"</div>
          <p className="quote">{testimonial.quote}</p>
          <div className="person">
            <span className="avatar">{testimonial.avatar}</span>
            <div><strong>{testimonial.name}</strong><small>{testimonial.role}</small></div>
          </div>
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="section-tight">
      <div className="container cta-panel">
        <div className="eyebrow">Start your {meta.label} journey</div>
        <h2>Ready to become a {detail.careerPaths[0]}?</h2>
        <p>Join {catCourses.reduce((sum, c) => sum + parseInt(c.students), 0).toLocaleString()}+ students already learning {meta.label} at AI Course Academy. Get instant access, 24/7 mentor support, 3 real-world projects, interview prep, and 12 months of placement assistance.</p>
        <div className="hero-actions">
          <Link href="/contact" className="button button-coral" data-testid="link-category-cta">Book Free Consultation <ArrowRight size={15} /></Link>
          <Link href="/courses" className="button button-ghost">Browse all 8 tracks</Link>
        </div>
      </div>
    </section>
  </>;
}

function CourseDetail() {
  const { id } = useParams<{ id: string }>();
  const course = courses.find(c => c.id === id);
  const [openSection, setOpenSection] = useState<number | null>(0);

  if (!course) return <NotFound />;

  const relatedCourses = courses.filter(c => c.category === course.category && c.id !== course.id).slice(0, 3);

  const projects = [
    {
      level: 'Basic',
      levelColor: 'teal',
      title: `Beginner ${course.title} Project`,
      duration: '1–2 weeks',
      desc: `Build a foundational project that applies the core concepts from the first third of the course. You'll work with guided templates and step-by-step instructions to produce a working deliverable you can add to your portfolio.`,
      skills: course.outcomes.slice(0, 2),
    },
    {
      level: 'Intermediate',
      levelColor: 'orange',
      title: `Applied ${course.title} Project`,
      duration: '2–3 weeks',
      desc: `Tackle a real-world scenario using the skills from the middle modules. You'll make architectural decisions, handle messy inputs, and produce a solution that mirrors the kind of work you'd do on the job.`,
      skills: course.outcomes.slice(1, 3),
    },
    {
      level: 'Advanced',
      levelColor: 'purple',
      title: `Industry-Level ${course.title} Capstone`,
      duration: '3–4 weeks',
      desc: `The capstone project is designed to match the complexity of a real work assignment. You'll work without a template — defining the problem, designing the solution, writing production-quality code, and presenting your results to a panel of expert mentors for feedback.`,
      skills: course.outcomes.slice(2, 4),
    },
  ];

  const benefits = [
    { icon: <BookOpen size={20} />, title: 'Structured Curriculum', desc: `${course.modules} carefully sequenced modules that build knowledge progressively — from core concepts to advanced application — with no gaps or confusion.` },
    { icon: <Play size={20} />, title: 'Self-Paced Learning', desc: 'Study on your own schedule. Pause, rewind, and revisit any lesson at any time. All course content is available 24/7 with lifetime access.' },
    { icon: <Users size={20} />, title: 'Expert Instructor', desc: `Your course is taught by a working ${course.categoryLabel} professional with 7+ years of industry experience. Real practitioner knowledge, not textbook theory.` },
    { icon: <MessageCircle size={20} />, title: '24/7 Mentor Support', desc: 'Stuck on a concept or a project bug? Reach our mentors at any hour via live chat, community forums, or 1:1 video sessions booked directly from your dashboard.' },
    { icon: <Target size={20} />, title: 'Hands-On Practice', desc: 'Every module ends with exercises, quizzes, and mini-projects. You practise continuously throughout the course — not just at the end.' },
    { icon: <Award size={20} />, title: 'Industry Certificate', desc: 'Earn a verified AI Course Academy certificate on completion. Add it to your LinkedIn profile, include it in job applications, and share it with employers as proof of your skills.' },
    { icon: <TrendingUp size={20} />, title: 'Placement Support', desc: 'Our dedicated placement team reviews your resume, prepares you for technical interviews, and connects you directly with our hiring partner network of 500+ companies.' },
    { icon: <Globe size={20} />, title: 'Global Community', desc: 'Join a community of 80,000+ learners. Collaborate on projects, share job opportunities, get peer feedback, and build a professional network that supports your career long after the course ends.' },
  ];

  const durationBreakdown = [
    { phase: 'Foundation', weeks: '2–3 weeks', desc: 'Core concepts, tools setup, and first hands-on exercises' },
    { phase: 'Core Skills', weeks: '4–6 weeks', desc: 'Deep-dive modules covering all primary skills and techniques' },
    { phase: 'Applied Practice', weeks: '3–4 weeks', desc: 'Real-world scenarios, case studies, and intermediate project' },
    { phase: 'Capstone Project', weeks: '3–4 weeks', desc: 'Industry-level project, peer review, and mentor feedback' },
    { phase: 'Career Prep', weeks: '1–2 weeks', desc: 'Interview prep, resume building, and placement support' },
  ];

  const interviewTopics = [
    'Mock technical interview with a real industry mentor',
    '50+ commonly asked interview questions with model answers',
    'Live coding / case study walkthroughs',
    'How to explain your projects clearly and confidently',
    'Salary negotiation and offer evaluation guidance',
    'Company-specific preparation for top AI employers',
  ];

  const resumeItems = [
    '1:1 resume review session with a hiring specialist',
    'Course-specific resume template proven to get interviews',
    'How to describe your projects and skills for maximum impact',
    'LinkedIn profile optimisation for AI roles',
    'Portfolio presentation guidance and GitHub review',
    'Cover letter templates for AI and tech job applications',
  ];

  return <>
    <Meta title={`${course.title} — AI Course Academy`} description={course.description} path={`/course/${course.id}`} />

    {/* ── HERO ── */}
    <section className="course-detail-hero">
      <div className="container">
        <div className="course-detail-breadcrumb">
          <Link href="/courses">Courses</Link>
          <ChevronRight size={13} />
          <Link href={`/courses/${course.category.toLowerCase()}`}>{course.categoryLabel}</Link>
          <ChevronRight size={13} />
          <span>{course.title}</span>
        </div>
        <div className="course-detail-grid">
          <div className="course-detail-left">
            <div className="course-detail-badges">
              <BadgePill badge={course.badge} color={course.badgeColor} />
              <span className="course-cat-tag">{course.categoryLabel}</span>
            </div>
            <h1>{course.title}</h1>
            <p className="course-detail-desc">{course.description}</p>
            <div className="course-detail-stats">
              <div className="detail-stat"><BookOpen size={16} /><div><strong>{course.modules} Modules</strong><small>Structured lessons</small></div></div>
              <div className="detail-stat"><Users size={16} /><div><strong>{course.students} Students</strong><small>Already enrolled</small></div></div>
              <div className="detail-stat"><Star size={16} /><div><strong>4.8 / 5</strong><small>Average rating</small></div></div>
              <div className="detail-stat"><Play size={16} /><div><strong>Self-paced</strong><small>Learn anytime</small></div></div>
              <div className="detail-stat"><Award size={16} /><div><strong>Certificate</strong><small>On completion</small></div></div>
              <div className="detail-stat"><Target size={16} /><div><strong>3 Projects</strong><small>Portfolio-ready</small></div></div>
            </div>
          </div>
          <div className="course-detail-card">
            <div className="course-card-art">{course.icon}</div>
            <div className="course-card-info">
              <div className="course-card-price">
                <strong>Enrol Now</strong>
                <span>Instant access · Lifetime validity</span>
              </div>
              <Link href="/contact" className="button button-primary" style={{ width: '100%', justifyContent: 'center' }} data-testid="link-course-enrol">
                Start Learning <ArrowRight size={15} />
              </Link>
              <Link href="/contact" className="button button-ghost" style={{ width: '100%', justifyContent: 'center', marginTop: 10 }} data-testid="link-course-mentor">
                Talk to a Free Mentor
              </Link>
            </div>
            <div className="course-card-features">
              <div><Check size={13} /> {course.modules} comprehensive modules</div>
              <div><Check size={13} /> 3 hands-on projects (Basic → Advanced)</div>
              <div><Check size={13} /> 24/7 mentor support</div>
              <div><Check size={13} /> Industry-recognised certificate</div>
              <div><Check size={13} /> Interview preparation included</div>
              <div><Check size={13} /> Resume building support</div>
              <div><Check size={13} /> Placement assistance</div>
              <div><Check size={13} /> Lifetime access</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* ── MAIN CONTENT + SIDEBAR ── */}
    <section className="section">
      <div className="container course-detail-body">
        <div className="course-detail-main">

          {/* WHAT YOU'LL LEARN */}
          <div className="course-section-block">
            <h2>What you'll learn</h2>
            <p className="block-intro">By the end of this course you will have the practical skills, project portfolio, and industry knowledge needed to work confidently in {course.categoryLabel}. Here's exactly what you'll be able to do:</p>
            <div className="outcomes-grid">
              {course.outcomes.map((outcome, i) => (
                <div key={i} className="outcome-item"><Check size={14} /><span>{outcome}</span></div>
              ))}
            </div>
          </div>

          {/* COURSE DURATION */}
          <div className="course-section-block">
            <h2>Course duration & structure</h2>
            <p className="block-intro">This course is designed to be completed in <strong>12–18 weeks</strong> at a pace of 8–10 hours per week. The self-paced format means you can go faster or slower — all content remains accessible for life. Here's how the course is structured:</p>
            <div className="duration-table">
              {durationBreakdown.map((row, i) => (
                <div key={i} className="duration-row">
                  <div className="duration-phase">
                    <span className="duration-num">0{i + 1}</span>
                    <div>
                      <strong>{row.phase}</strong>
                      <small>{row.desc}</small>
                    </div>
                  </div>
                  <span className="duration-weeks">{row.weeks}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CURRICULUM */}
          <div className="course-section-block">
            <h2>Full course curriculum</h2>
            <p className="block-intro">Every module is built around a clear learning goal and ends with practice exercises. The curriculum is updated quarterly to reflect the latest tools and industry standards at AI Course Academy.</p>
            <div className="curriculum-list">
              {course.curriculum.map((section, i) => (
                <div key={i} className="curriculum-section">
                  <button
                    type="button"
                    className="curriculum-section-header curriculum-toggle"
                    onClick={() => setOpenSection(openSection === i ? null : i)}
                    aria-expanded={openSection === i}
                  >
                    <span className="curriculum-index">0{i + 1}</span>
                    <h3>{section.title}</h3>
                    <span className="curriculum-chevron">{openSection === i ? '−' : '+'}</span>
                  </button>
                  {openSection === i && (
                    <ul className="curriculum-topics">
                      {section.topics.map((topic, j) => (
                        <li key={j}><ChevronRight size={12} />{topic}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* HANDS-ON PROJECTS */}
          <div className="course-section-block">
            <h2>Hands-on projects</h2>
            <p className="block-intro">Learning without building is not learning. Every student completes three progressively challenging projects — Basic, Intermediate, and an Industry-Level Capstone. Each project is reviewed by a mentor and added to your public portfolio.</p>
            <div className="projects-list">
              {projects.map((p, i) => (
                <div key={i} className="project-card">
                  <div className="project-header">
                    <BadgePill badge={p.level} color={p.levelColor} />
                    <span className="project-duration"><Play size={11} /> {p.duration}</span>
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <div className="project-skills">
                    <span className="project-skills-label">Skills applied:</span>
                    {p.skills.map((s, j) => <span key={j} className="project-skill-tag">{s}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* COURSE BENEFITS */}
          <div className="course-section-block">
            <h2>Everything included in this course</h2>
            <p className="block-intro">AI Course Academy courses are built to deliver outcomes, not just content. Here's everything you get when you enrol:</p>
            <div className="benefits-grid">
              {benefits.map((b, i) => (
                <div key={i} className="benefit-card">
                  <div className="benefit-icon">{b.icon}</div>
                  <h3>{b.title}</h3>
                  <p>{b.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ABOUT THE TRAINER */}
          <div className="course-section-block">
            <h2>About your instructor</h2>
            <div className="trainer-card">
              <div className="trainer-avatar">AI</div>
              <div className="trainer-info">
                <h3>AI Course Academy Expert Faculty</h3>
                <span className="trainer-role">{course.categoryLabel} Specialist · 7+ Years Industry Experience</span>
                <p>Your instructor is a working professional in {course.categoryLabel} who has spent the last 7+ years building real systems at leading technology companies. They bring that hands-on experience directly into every lesson — no theoretical fluff, no outdated examples.</p>
                <p>At AI Course Academy, all instructors go through a rigorous vetting process. They must demonstrate deep domain expertise, clear communication, and the ability to mentor students from all backgrounds. They remain actively involved in the industry while teaching, so the curriculum always reflects what companies are hiring for right now.</p>
                <div className="trainer-stats">
                  <div><strong>7+</strong><small>Years experience</small></div>
                  <div><strong>4.9</strong><small>Instructor rating</small></div>
                  <div><strong>1,200+</strong><small>Students mentored</small></div>
                  <div><strong>10+</strong><small>Industry projects</small></div>
                </div>
              </div>
            </div>
          </div>

          {/* MENTOR SUPPORT */}
          <div className="course-section-block">
            <h2>Mentor & community support</h2>
            <p className="block-intro">You're never learning alone. AI Course Academy's support system is designed to eliminate the two biggest reasons learners get stuck: confusion and isolation.</p>
            <div className="support-grid">
              <div className="support-card">
                <div className="support-icon"><MessageCircle size={22} /></div>
                <h3>Live Chat Support</h3>
                <p>Ask questions any time via our live mentor chat. Responses within 2 hours during peak hours, within 6 hours overnight. No question is too small.</p>
              </div>
              <div className="support-card">
                <div className="support-icon"><Users size={22} /></div>
                <h3>1:1 Video Sessions</h3>
                <p>Book private video sessions with a senior mentor for in-depth project reviews, concept clarification, or career advice. Included in your enrolment.</p>
              </div>
              <div className="support-card">
                <div className="support-icon"><Globe size={22} /></div>
                <h3>Peer Community</h3>
                <p>Join the AI Course Academy community of 80,000+ learners. Participate in study groups, get peer feedback on your projects, and collaborate on challenges.</p>
              </div>
              <div className="support-card">
                <div className="support-icon"><Target size={22} /></div>
                <h3>Weekly Live Q&A</h3>
                <p>Join weekly live sessions where instructors answer questions, walk through common mistakes, and share the latest trends in {course.categoryLabel}.</p>
              </div>
            </div>
          </div>

          {/* INTERVIEW PREPARATION */}
          <div className="course-section-block">
            <h2>Interview preparation</h2>
            <p className="block-intro">Getting the skills is only half the battle. AI Course Academy's interview preparation programme ensures you can communicate your knowledge clearly, handle technical challenges, and walk into any interview with confidence.</p>
            <div className="interview-list">
              {interviewTopics.map((item, i) => (
                <div key={i} className="interview-item"><Check size={14} /><span>{item}</span></div>
              ))}
            </div>
            <div className="interview-note">
              <Star size={14} />
              <span>Our students report a <strong>3× higher interview callback rate</strong> after completing the interview preparation module compared to applying without it.</span>
            </div>
          </div>

          {/* RESUME BUILDING */}
          <div className="course-section-block">
            <h2>Resume & LinkedIn building</h2>
            <p className="block-intro">A great resume doesn't just list your skills — it tells the story of what you've built and what you can do. Our career specialists work with you to craft a resume that gets noticed by AI and tech hiring managers.</p>
            <div className="resume-grid">
              {resumeItems.map((item, i) => (
                <div key={i} className="resume-item"><Award size={13} /><span>{item}</span></div>
              ))}
            </div>
          </div>

          {/* PLACEMENT SUPPORT */}
          <div className="course-section-block">
            <h2>Placement & career support</h2>
            <p className="block-intro">AI Course Academy has a dedicated placement team that works with you until you land a role. We don't just teach and disappear — we're invested in your career outcome.</p>
            <div className="placement-stats">
              <div className="placement-stat"><strong>85%</strong><small>of graduates employed within 6 months</small></div>
              <div className="placement-stat"><strong>500+</strong><small>hiring partner companies</small></div>
              <div className="placement-stat"><strong>3×</strong><small>average salary increase after course</small></div>
              <div className="placement-stat"><strong>12 months</strong><small>of placement support included</small></div>
            </div>
            <div className="placement-services">
              <div className="placement-service"><Check size={14} /><div><strong>Job board access</strong><p>Exclusive access to AI Course Academy's curated job board with roles posted directly by our hiring partners — many never advertised publicly.</p></div></div>
              <div className="placement-service"><Check size={14} /><div><strong>Resume forwarding</strong><p>Your resume is forwarded to relevant hiring partners based on your skills, location, and career goals. We make the introduction — you close the interview.</p></div></div>
              <div className="placement-service"><Check size={14} /><div><strong>Career coaching</strong><p>One-on-one sessions with our career coaches to set your job search strategy, improve your pitch, and stay accountable during the application process.</p></div></div>
              <div className="placement-service"><Check size={14} /><div><strong>Alumni network</strong><p>Connect with AI Course Academy alumni already working in top companies. Tap into the network for referrals, introductions, and insider hiring advice.</p></div></div>
            </div>
          </div>

        </div>

        {/* SIDEBAR */}
        <aside className="course-detail-sidebar">
          <div className="sidebar-block">
            <h3>Course at a glance</h3>
            <div className="sidebar-features">
              <div><BookOpen size={14} /> {course.modules} modules of structured content</div>
              <div><Play size={14} /> Self-paced · 12–18 weeks typical</div>
              <div><Users size={14} /> {course.students} students enrolled</div>
              <div><Star size={14} /> 4.8/5 average rating</div>
              <div><Target size={14} /> 3 projects (Basic, Intermediate, Capstone)</div>
              <div><Award size={14} /> Industry certificate on completion</div>
              <div><MessageCircle size={14} /> 24/7 mentor support</div>
              <div><TrendingUp size={14} /> Interview preparation included</div>
              <div><Globe size={14} /> Placement support — 12 months</div>
              <div><Check size={14} /> Lifetime access to all materials</div>
            </div>
          </div>
          <div className="sidebar-block" style={{ background: 'linear-gradient(135deg, rgba(52,232,208,.08), rgba(11,20,30,.95))', borderColor: 'rgba(52,232,208,.3)' }}>
            <h3>Ready to start?</h3>
            <p style={{ color: 'hsl(var(--muted-foreground))', fontSize: 13, lineHeight: 1.6, marginBottom: 16 }}>Join {course.students} students already building their AI career with this course.</p>
            <Link href="/contact" className="button button-primary" style={{ width: '100%', justifyContent: 'center', marginBottom: 10 }} data-testid="link-sidebar-enrol">
              Enrol Now <ArrowRight size={14} />
            </Link>
            <Link href="/contact" className="button button-ghost" style={{ width: '100%', justifyContent: 'center', fontSize: 12 }}>
              Free mentor consultation
            </Link>
          </div>
          <div className="sidebar-block">
            <h3>More {course.categoryLabel} courses</h3>
            <div className="sidebar-related">
              {relatedCourses.map(rc => (
                <Link key={rc.id} href={`/course/${rc.id}`} className="related-course-link" data-testid={`link-related-${rc.id}`}>
                  <span>{rc.title}</span>
                  <ArrowRight size={12} />
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </section>

    {/* RELATED COURSES */}
    {relatedCourses.length > 0 && (
      <section className="section-tight" style={{ background: 'rgba(255,255,255,.018)', borderTop: '1px solid rgba(147,173,190,.13)' }}>
        <div className="container">
          <div className="section-header">
            <div><div className="eyebrow">Keep learning</div><h2>More {course.categoryLabel} courses</h2></div>
            <Link href={`/courses/${course.category.toLowerCase()}`} className="button button-ghost" data-testid="link-course-more">View all <ArrowRight size={14} /></Link>
          </div>
          <div className="course-grid-home">
            {relatedCourses.map(c => <CourseCard key={c.id} course={c} />)}
          </div>
        </div>
      </section>
    )}

    {/* FINAL CTA */}
    <section className="section-tight">
      <div className="container">
        <div className="cta-panel">
          <div className="eyebrow">Your next move starts here</div>
          <h2>Ready to master {course.title}?</h2>
          <p>Join {course.students} students already learning this course at AI Course Academy. Get instant access to all modules, 3 hands-on projects, 24/7 mentor support, interview preparation, resume building, and 12 months of placement assistance.</p>
          <div className="hero-actions">
            <Link href="/contact" className="button button-primary" data-testid="link-course-final-enrol">Enrol Now — Get Instant Access <ArrowRight size={15} /></Link>
            <Link href="/contact" className="button button-ghost">Talk to a free mentor first</Link>
          </div>
        </div>
      </div>
    </section>
  </>;
}

function About() {
  return <>
    <Meta title="About AI Course Academy — Our Mission & Team" description="AI Course Academy is a professional AI learning platform helping 80,000+ students build future-ready careers through practical, project-based courses and expert mentorship." path="/about" />
    <section className="page-hero">
      <div className="container">
        <div className="eyebrow">About AI Course Academy</div>
        <h1>Building the AI-ready workforce of tomorrow.</h1>
        <p>AI Course Academy was founded with one mission: to close the gap between AI interest and AI expertise. We believe that practical, project-based learning — supported by real mentors — is the only way to build skills that actually transfer to a job. That's why 80,000+ learners choose us.</p>
        <div className="page-hero-stats">
          <span><strong>80K+</strong> Students</span>
          <span><strong>250+</strong> Courses</span>
          <span><strong>150+</strong> Projects</span>
          <span><strong>500+</strong> Hiring Partners</span>
          <span><strong>85%</strong> Placement Rate</span>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container about-grid">
        <div className="about-copy">
          <div className="eyebrow">Our mission</div>
          <h2>Technology changes. Practical skills last.</h2>
          <p>We started AI Course Academy because the distance between "interested in AI" and "working in AI" was being filled with too much theory, too many passive videos, and certificates that didn't translate to real jobs.</p>
          <p>Our approach is different. Every course at AI Course Academy is built around real projects, real tools, and real feedback from working professionals. Students don't just learn — they build, and they leave with a portfolio that proves it.</p>
          <p>We update our curriculum every quarter to reflect the actual tools and techniques companies are hiring for. When the market shifts, so do our courses — so you're never learning yesterday's skills.</p>
        </div>
        <div className="principle-list">
          <div className="principle"><span>01</span><div><h3>Project-first learning</h3><p>Every course ends with three real, portfolio-ready projects — Basic, Intermediate, and an Industry-Level Capstone reviewed by expert mentors.</p></div></div>
          <div className="principle"><span>02</span><div><h3>24/7 mentor access</h3><p>You're never stuck alone. Our network of working AI professionals is available around the clock for live chat, 1:1 sessions, and weekly Q&As.</p></div></div>
          <div className="principle"><span>03</span><div><h3>Industry-aligned content</h3><p>Curriculum built with input from our 500+ hiring partners, updated quarterly, and taught by professionals who are actively working in the field.</p></div></div>
          <div className="principle"><span>04</span><div><h3>Career support, not just certificates</h3><p>We go beyond the certificate — interview prep, resume building, LinkedIn optimisation, and 12 months of placement support are built into every course.</p></div></div>
          <div className="principle"><span>05</span><div><h3>Flexible, lifetime access</h3><p>Self-paced learning that fits around your life. Study when it suits you, and access all materials forever — including updates as technology evolves.</p></div></div>
          <div className="principle"><span>06</span><div><h3>Global community</h3><p>Join 80,000+ learners collaborating on projects, sharing opportunities, and building professional networks that last well beyond the course.</p></div></div>
        </div>
      </div>
    </section>

    <section className="section-tight testimonial-band">
      <div className="container">
        <div className="section-header">
          <div><div className="eyebrow">Our numbers</div><h2>The outcomes speak for themselves.</h2></div>
        </div>
        <div className="about-numbers-grid">
          <div className="about-number"><strong>80,000+</strong><p>Students have enrolled across our 250+ courses, from beginners taking their first steps in AI to experienced professionals deepening their expertise.</p></div>
          <div className="about-number"><strong>85%</strong><p>Of AI Course Academy graduates are employed in AI-related roles within 6 months of completing their course — backed by our dedicated placement team.</p></div>
          <div className="about-number"><strong>4.8/5</strong><p>Average course rating across the platform, based on genuine reviews from our student community. Quality instruction is non-negotiable for us.</p></div>
          <div className="about-number"><strong>500+</strong><p>Hiring partners actively recruiting from our graduate pool — from early-stage startups to major technology companies across the globe.</p></div>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <div className="section-header"><div><div className="eyebrow">Our faculty</div><h2>Taught by people doing the work.</h2></div><p className="section-intro">Every instructor at AI Course Academy is a working professional — not a full-time educator. They bring real projects, real mistakes, and real insight from the field into every lesson.</p></div>
        <div className="team-grid">
          <div className="team-card"><div className="team-avatar">MC</div><h3>Maya Chen</h3><small>Generative AI & LLM Specialist</small><p>7 years building LLM applications at scale. Designed production RAG systems for Fortune 500 clients. Teaches the Generative AI and Prompt Engineering tracks.</p></div>
          <div className="team-card"><div className="team-avatar">DO</div><h3>Drew Okafor</h3><small>ML & Data Science Lead</small><p>Former ML engineer at a leading research lab. Specialises in deep learning and NLP. Teaches the Machine Learning and Deep Learning courses.</p></div>
          <div className="team-card"><div className="team-avatar">LS</div><h3>Leena Shah</h3><small>Cloud & MLOps Architect</small><p>AWS-certified solutions architect with 8 years deploying AI infrastructure. Teaches the Cloud AI Engineering and MLOps courses.</p></div>
          <div className="team-card"><div className="team-avatar">RM</div><h3>Rahul Mehta</h3><small>Data Analytics & BI Expert</small><p>Built analytics platforms serving 10M+ users. Specialist in Power BI, SQL, and AI-powered analytics. Teaches the Data Science and Analytics tracks.</p></div>
          <div className="team-card"><div className="team-avatar">SJ</div><h3>Sara Johnson</h3><small>Cyber Security & AI Defence</small><p>Former penetration tester and SOC analyst. Now focuses on AI security systems. Teaches the Cyber Security and Ethical Hacking courses.</p></div>
          <div className="team-card"><div className="team-avatar">AK</div><h3>Alex Kumar</h3><small>Automation & No-Code AI</small><p>Built automation systems saving 10,000+ hours per year for enterprise clients. Teaches n8n, Zapier, and AI Automation tracks.</p></div>
        </div>
      </div>
    </section>

    <section className="section-tight">
      <div className="container">
        <div className="cta-panel">
          <div className="eyebrow">Join AI Course Academy</div>
          <h2>Start your AI career today.</h2>
          <p>Browse 250+ professional courses across 8 AI tracks. Every course includes hands-on projects, 24/7 mentor support, interview preparation, and placement assistance. Your career in AI is one enrolment away.</p>
          <div className="hero-actions">
            <Link href="/courses" className="button button-primary" data-testid="link-about-cta">Browse All Courses <ArrowRight size={15} /></Link>
            <Link href="/contact" className="button button-ghost">Talk to a free mentor</Link>
          </div>
        </div>
      </div>
    </section>
  </>;
}

function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link href={`/blog/${post.slug}`} className="blog-card" data-testid={`card-blog-${post.slug}`}>
      {post.coverImage && (
        <div className="blog-card-cover">
          <img src={post.coverImage} alt={post.title} />
        </div>
      )}
      <span className="article-tag">{post.category}</span>
      <h2>{post.title}</h2>
      <p>{post.excerpt}</p>
      <div className="article-meta">
        <span>{formatDate(post.publishedAt)}</span>
        <span>{post.readTime} <ArrowRight size={13} /></span>
      </div>
    </Link>
  );
}

function Blog() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  useEffect(() => {
    fetchBlogPosts().then(p => { setPosts(p); setLoading(false); });
  }, []);

  const categories = useMemo(() => ['All', ...Array.from(new Set(posts.map(p => p.category).filter(Boolean)))], [posts]);
  const filtered = posts.filter(p =>
    (category === 'All' || p.category === category) &&
    `${p.title} ${p.excerpt} ${p.tags?.join(' ')}`.toLowerCase().includes(query.toLowerCase())
  );

  return <>
    <Meta title="AI Learning Blog — AI Course Academy" description="Practical articles on AI, machine learning, data science, and building your AI career at AI Course Academy." path="/blog" />
    <section className="page-hero">
      <div className="container">
        <div className="eyebrow">AI Learning Blog — AI Course Academy</div>
        <h1>Articles, guides & AI insights.</h1>
        <p>Practical reads on Generative AI, Machine Learning, Data Science, Cloud, Automation, and how to build a career in AI. New articles added regularly — no hype, just useful knowledge.</p>
      </div>
    </section>
    <section className="section">
      <div className="container">
        <div className="blog-toolbar">
          <div className="search-wrap">
            <Search size={16} />
            <input
              type="search" className="text-input" placeholder="Search articles by title, topic, or tag..."
              value={query} onChange={e => setQuery(e.target.value)}
              aria-label="Search articles" data-testid="input-blog-search"
            />
          </div>
          <select
            className="select-input" style={{ maxWidth: 200 }}
            value={category} onChange={e => setCategory(e.target.value)}
            aria-label="Filter by category" data-testid="select-blog-category"
          >
            {categories.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>

        {loading && (
          <div className="status-note"><span /> Loading articles…</div>
        )}

        {!loading && filtered.length === 0 && (
          <div className="blog-empty">No articles match that search. Try a different term or clear the filter.</div>
        )}

        {!loading && filtered.length > 0 && (
          <div className="blog-list">{filtered.map(p => <BlogCard key={p.id} post={p} />)}</div>
        )}

        {!loading && posts.length === 0 && (
          <div className="blog-empty">
            No blog posts yet. <Link href="/admin/login" style={{ color: 'hsl(var(--primary))' }}>Admin: add your first post →</Link>
          </div>
        )}
      </div>
    </section>
    <section className="section-tight" style={{ borderTop: '1px solid rgba(147,173,190,.13)' }}>
      <div className="container cta-panel">
        <div className="eyebrow">Never stop learning</div>
        <h2>Ready to go beyond reading?</h2>
        <p>Turn these ideas into real skills with AI Course Academy's hands-on courses. 250+ professional courses, 24/7 mentors, and placement support included.</p>
        <div className="hero-actions">
          <Link href="/courses" className="button button-primary">Browse All Courses <ArrowRight size={15} /></Link>
          <Link href="/contact" className="button button-ghost">Talk to a free mentor</Link>
        </div>
      </div>
    </section>
  </>;
}

function Article() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [allPosts, setAllPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetchBlogPosts().then(posts => {
      setAllPosts(posts);
      const found = posts.find(p => p.slug === slug);
      setPost(found || null);
      setLoading(false);
    });
  }, [slug]);

  const copyLink = async () => {
    await navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };
  const share = () => {
    if (navigator.share && post) navigator.share({ title: post.title, url: window.location.href }).catch(() => undefined);
    else copyLink();
  };

  if (loading) return (
    <div className="admin-loading"><div className="admin-spinner" /><p>Loading article…</p></div>
  );

  if (!post) return (
    <section className="section"><div className="container" style={{ textAlign: 'center' }}>
      <div className="eyebrow">404</div>
      <h1 style={{ fontSize: 'clamp(48px, 8vw, 90px)' }}>Article not found.</h1>
      <p className="muted">This article may have been removed or the URL is incorrect.</p>
      <Link href="/blog" className="button button-primary" style={{ marginTop: 24 }}>Back to Blog <ArrowRight size={14} /></Link>
    </div></section>
  );

  const related = allPosts.filter(p => p.id !== post.id && (p.category === post.category || p.tags?.some(t => post.tags?.includes(t)))).slice(0, 2);

  return <>
    <Meta title={post.title} description={post.excerpt} path={`/blog/${post.slug}`} type="article" />
    <article className="article-page">
      <div className="eyebrow">{post.category}</div>
      <h1>{post.title}</h1>
      <p className="article-dek">{post.excerpt}</p>
      <div className="article-byline">
        <span className="avatar">AC</span>
        <span>{post.author} · {formatDate(post.publishedAt)} · {post.readTime}</span>
      </div>

      {post.coverImage && (
        <img src={post.coverImage} alt={post.title}
          style={{ width: '100%', maxHeight: 440, objectFit: 'cover', borderRadius: 16, marginBottom: 36 }} />
      )}

      <div className="article-content">
        {post.sections?.map((sec, i) => {
          if (sec.type === 'heading') return <h2 key={i}>{sec.content}</h2>;
          if (sec.type === 'image') return (
            <figure key={i} style={{ margin: '28px 0' }}>
              <img src={sec.src} alt={sec.caption || ''} style={{ width: '100%', borderRadius: 12 }} />
              {sec.caption && <figcaption style={{ textAlign: 'center', color: 'hsl(var(--muted-foreground))', fontSize: 12, marginTop: 8 }}>{sec.caption}</figcaption>}
            </figure>
          );
          // type === 'text' — rich HTML
          return <div key={i} dangerouslySetInnerHTML={{ __html: sec.content }} />;
        })}

        {post.tags && post.tags.length > 0 && (
          <div className="project-skills" style={{ marginTop: 36, paddingTop: 20, borderTop: '1px solid rgba(147,173,190,.15)' }}>
            <span className="project-skills-label">Tags:</span>
            {post.tags.map(t => <span key={t} className="project-skill-tag">{t}</span>)}
          </div>
        )}

        <div className="share-row">
          <span>Share this article</span>
          <button type="button" className="icon-button" onClick={share} aria-label="Share article"><ExternalLink size={15} /></button>
          <button type="button" className="icon-button" onClick={copyLink} aria-label="Copy link"><Clipboard size={15} /></button>
          {copied && <span className="muted">Link copied</span>}
        </div>
      </div>

      {related.length > 0 && (
        <section className="section-tight" style={{ paddingBottom: 0 }}>
          <div className="rule" />
          <div className="section-header" style={{ margin: '35px 0 20px' }}>
            <div><div className="eyebrow">Keep reading</div><h2 style={{ fontSize: 35 }}>Related articles.</h2></div>
            <Link href="/blog" className="button button-ghost">All articles <ArrowRight size={14} /></Link>
          </div>
          <div className="blog-grid">
            {related.map(p => <BlogCard key={p.id} post={p} />)}
          </div>
        </section>
      )}
    </article>
  </>;
}

function Contact() {
  const [sent, setSent]     = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError]   = useState('');
  const [form, setForm]     = useState({
    name: '', email: '', contact: '', goal: '', message: '',
  });

  const update = (key: keyof typeof form, value: string) =>
    setForm(cur => ({ ...cur, [key]: value }));

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    // ── Validation ────────────────────────────────────────────────
    if (!form.name.trim())            { setError('Please enter your name.');         return; }
    if (!form.email.includes('@'))    { setError('Please enter a valid email.');     return; }
    if (!form.contact.trim())         { setError('Please enter your contact number.'); return; }
    if (!form.message.trim())         { setError('Please add a message.');           return; }

    setLoading(true);
    try {
      const { sendLeadEmail } = await import('@/lib/emailService');
      await sendLeadEmail({
        name:    form.name,
        email:   form.email,
        contact: form.contact,
        course:  form.goal,
        message: form.message,
      });
      setSent(true);
    } catch (err) {
      console.error('EmailJS error:', err);
      setError('Failed to send message. Please try again or email us directly at techprathamit@gmail.com');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setSent(false);
    setError('');
    setForm({ name: '', email: '', contact: '', goal: '', message: '' });
  };

  return <>
    <Meta
      title="Contact Us — AI Course Academy"
      description="Talk to an AI Course Academy mentor and find the right course for your goals."
      path="/contact"
    />
    <section className="section">
      <div className="container contact-grid">

        {/* Left — details */}
        <div className="contact-details">
          <div className="eyebrow">Get in touch</div>
          <h2>Talk to an AI Course Academy Mentor.</h2>
          <p>Not sure which course is right for you? Our mentors will understand your background, career goals, and current skills — then recommend the exact learning path to get you where you want to be. Free consultation, no pressure.</p>
          <div className="detail-list">
            <div className="detail">
              <small>Email</small>
              <a href="mailto:techprathamit@gmail.com" data-testid="link-contact-email">aicourses.25@gmail.com</a>
            </div>
            <div className="detail">
              <small>Response time</small>
              <span className="muted">Within 24 hours</span>
            </div>
            <div className="detail">
              <small>We can help with</small>
              <span className="muted">Course selection, career guidance, team training, placement support</span>
            </div>
          </div>
        </div>

        {/* Right — form */}
        <div className="contact-form">
          {sent ? (
            <div className="success-panel" data-testid="status-contact-success">
              <div className="success-icon"><Check size={22} /></div>
              <h2>Message sent!</h2>
              <p>
                Thanks, <strong>{form.name.split(' ')[0] || 'there'}</strong>. An AI Course Academy mentor
                will reach out to <strong>{form.email}</strong> within 24 hours with personalised guidance.
              </p>
              <button
                type="button" className="button button-ghost"
                onClick={reset} data-testid="button-contact-another"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <div className="eyebrow" style={{ marginBottom: 23 }}>Free mentor consultation</div>

              <div className="form-grid">
                {/* Name */}
                <div className="field">
                  <label htmlFor="c-name">Your name *</label>
                  <input
                    id="c-name" className="text-input"
                    value={form.name} onChange={e => update('name', e.target.value)}
                    placeholder="Your full name"
                    data-testid="input-contact-name"
                  />
                </div>

                {/* Email */}
                <div className="field">
                  <label htmlFor="c-email">Email address *</label>
                  <input
                    id="c-email" type="email" className="text-input"
                    value={form.email} onChange={e => update('email', e.target.value)}
                    placeholder="you@email.com"
                    data-testid="input-contact-email"
                  />
                </div>

                {/* Contact / Phone */}
                <div className="field">
                  <label htmlFor="c-contact">Contact number *</label>
                  <input
                    id="c-contact" type="tel" className="text-input"
                    value={form.contact} onChange={e => update('contact', e.target.value)}
                    placeholder="+91 98765 43210"
                    data-testid="input-contact-phone"
                  />
                </div>

                {/* Course interest */}
                <div className="field">
                  <label htmlFor="c-course">Course / interest</label>
                  <select
                    id="c-course" className="select-input"
                    value={form.goal} onChange={e => update('goal', e.target.value)}
                    data-testid="select-contact-goal"
                  >
                    <option value="">Select a course category</option>
                    <option>Generative AI</option>
                    <option>Prompt Engineering</option>
                    <option>LLM Engineering</option>
                    <option>Agentic AI</option>
                    <option>Machine Learning</option>
                    <option>Deep Learning</option>
                    <option>Computer Vision</option>
                    <option>Natural Language Processing</option>
                    <option>Python For AI</option>
                    <option>AI Web Development</option>
                    <option>AI SaaS Development</option>
                    <option>Data Science</option>
                    <option>Data Analytics</option>
                    <option>SQL For Data Science</option>
                    <option>Cloud AI Engineering</option>
                    <option>MLOps Engineering</option>
                    <option>Cyber Security AI</option>
                    <option>Ethical Hacking</option>
                    <option>AI Automation</option>
                    <option>N8N AI Automation</option>
                    <option>AI Digital Marketing</option>
                    <option>AI Freelancing</option>
                    <option>Not sure — need guidance</option>
                    <option>Team / corporate training</option>
                  </select>
                </div>

                {/* Message */}
                <div className="field full">
                  <label htmlFor="c-message">Tell us about your goals *</label>
                  <textarea
                    id="c-message" className="text-input"
                    value={form.message} onChange={e => update('message', e.target.value)}
                    placeholder="What do you want to achieve? What's your current experience level? Any timeline in mind?"
                    data-testid="textarea-contact-message"
                  />
                </div>
              </div>

              {error && (
                <p className="error-text" role="alert" data-testid="status-contact-error">
                  {error}
                </p>
              )}

              <button
                type="submit" className="button button-primary"
                disabled={loading}
                data-testid="button-contact-submit"
                style={{ marginTop: 4 }}
              >
                {loading ? (
                  <>Sending…</>
                ) : (
                  <>Send Message <ArrowRight size={15} /></>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  </>;
}

function NotFound() {
  return <><Meta title="Page not found" description="This page could not be found." path="/404" /><section className="section"><div className="container" style={{ textAlign: 'center' }}><div className="eyebrow">404 / not found</div><h1 className="display" style={{ fontSize: 'clamp(65px, 13vw, 150px)', margin: '20px 0' }}>Not here.</h1><p className="muted">The page you were looking for doesn't exist.</p><Link href="/" className="button button-primary" style={{ marginTop: 25 }} data-testid="link-not-found-home">Back to Home <ArrowRight size={15} /></Link></div></section></>;
}

import AdminLogin from '@/pages/AdminLogin';
import AdminBlog from '@/pages/AdminBlog';

function Router() {
  return <Switch>
    <Route path="/" component={Home} />
    <Route path="/about" component={About} />
    <Route path="/courses" component={AllCourses} />
    {/* Category pages */}
    <Route path="/courses/genai" component={() => <CategoryPage categoryKey="GENAI" />} />
    <Route path="/courses/ml" component={() => <CategoryPage categoryKey="ML" />} />
    <Route path="/courses/dev" component={() => <CategoryPage categoryKey="DEV" />} />
    <Route path="/courses/data" component={() => <CategoryPage categoryKey="DATA" />} />
    <Route path="/courses/cloud" component={() => <CategoryPage categoryKey="CLOUD" />} />
    <Route path="/courses/security" component={() => <CategoryPage categoryKey="SECURITY" />} />
    <Route path="/courses/automation" component={() => <CategoryPage categoryKey="AUTOMATION" />} />
    <Route path="/courses/business" component={() => <CategoryPage categoryKey="BUSINESS" />} />
    {/* Legacy routes */}
    <Route path="/courses/ai" component={() => <CategoryPage categoryKey="GENAI" />} />
    {/* Individual course detail pages */}
    <Route path="/course/:id" component={CourseDetail} />
    {/* Blog */}
    <Route path="/blog" component={Blog} />
    <Route path="/blog/:slug" component={Article} />
    {/* Admin — outside Shell so it has its own full-page layout */}
    <Route path="/admin/login" component={AdminLogin} />
    <Route path="/admin/blog" component={AdminBlog} />
    <Route path="/contact" component={Contact} />
    <Route component={NotFound} />
  </Switch>;
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return <QueryClientProvider client={queryClient}><TooltipProvider><WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}><Shell><RoutedErrorBoundary><Router /></RoutedErrorBoundary></Shell></WouterRouter><Toaster /></TooltipProvider></QueryClientProvider>;
}

export default App;
