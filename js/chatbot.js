/* ============================================================
   CHATBOT.JS — AI Assistant Knowledge Base
   N V M Sai Kalyan Appari | Java Full Stack Developer
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {
    const chatInput    = document.getElementById('chatInput');
    const sendBtn      = document.getElementById('sendBtn');
    const chatMessages = document.getElementById('chatMessages');

    if (!chatInput || !sendBtn || !chatMessages) return;

    // ── Knowledge Base ─────────────────────────────────────────
    const knowledge = [
        {
            keys: ['name', 'who', 'kalyan', 'introduce', 'about you', 'yourself'],
            reply: "I'm N V M Sai Kalyan Appari — a Java Full Stack Developer and AI enthusiast. I completed my B.Tech in CSE at LPU with a CGPA of 8.17 and a 5-month Capgemini Java Full Stack training program (Dec 2025 – May 2026). 🚀"
        },
        {
            keys: ['capgemini', 'training', 'program', 'internship capgemini'],
            reply: "Kalyan completed a rigorous 5-month Java Full Stack with Angular training at Capgemini (Dec 17, 2025 – May 20, 2026). He built microservices with Spring Boot & Spring Cloud, Angular SPAs, Docker CI/CD pipelines, and observability stacks (Prometheus, Grafana, Zipkin). 💼"
        },
        {
            keys: ['java', 'spring', 'spring boot', 'spring cloud', 'microservices', 'backend'],
            reply: "Kalyan is highly skilled in Java 21, Spring Boot, and Spring Cloud. He has built production-grade microservices-based systems with 12+ independent services, service discovery, centralized config, JWT/RBAC security, and RabbitMQ event-driven workflows. ☕"
        },
        {
            keys: ['angular', 'frontend', 'typescript', 'spa', 'ui'],
            reply: "Kalyan built responsive Single Page Applications using Angular with reactive state management and modern dashboards — part of his FounderLink project and Capgemini training. He also knows TypeScript and HTML/CSS. 🖥️"
        },
        {
            keys: ['docker', 'devops', 'ci/cd', 'github actions', 'nginx', 'deploy'],
            reply: "Kalyan uses Docker for containerization, GitHub Actions for automated CI/CD pipelines, Nginx as a reverse proxy, and observability tools like Prometheus, Grafana, Zipkin, and Loki for monitoring distributed systems. 🐳"
        },
        {
            keys: ['ai', 'genai', 'generative', 'llm', 'langchain', 'rag', 'retrieval', 'faiss'],
            reply: "Kalyan built RAGnitor — a multi-user GenAI chatbot using LangChain, FAISS, and Groq LLM with dual-mode (chat + RAG), session-based memory, and deployed on AWS EC2 via Docker. He also holds 3 certifications in Generative AI and Deep Learning. 🤖"
        },
        {
            keys: ['project', 'founderlink', 'startup', 'platform'],
            reply: "FounderLink is Kalyan's flagship project — a production-grade startup ecosystem platform (Feb 2026 – Present) built with 12 microservices, Spring Boot, Angular, RabbitMQ, Redis, Razorpay payments, and full DevOps observability. It's his most comprehensive full-stack achievement! 🌟"
        },
        {
            keys: ['ragnitor', 'chatbot', 'rag'],
            reply: "RAGnitor is Kalyan's GenAI chatbot (July–Aug 2025) using LangChain + FAISS for document/web retrieval, Groq LLM for inference, Nomic embeddings, and Streamlit for UI. Deployed on AWS EC2 with Docker. 🤖"
        },
        {
            keys: ['skill', 'technology', 'tech stack', 'stack', 'tools', 'languages'],
            reply: "Kalyan's skills span: Languages (Java, Python, SQL, TypeScript), Frameworks (Spring Boot, Spring Cloud, Angular, LangChain, TensorFlow), Tools (Docker, AWS, Git, Nginx), Monitoring (Prometheus, Grafana, Zipkin, Loki), and AI skills (GenAI, RAG, NLP, Deep Learning). 💡"
        },
        {
            keys: ['certificate', 'certification', 'course'],
            reply: "Kalyan holds 7 certifications: Building GenAI Apps with Python, Generative AI & LLMs, Deep Learning with Keras (all 2025), IBM DevOps Engineering, Cloud Computing (NPTEL), DBMS & SQL, and Dynamic Programming by Coursera. 🎓"
        },
        {
            keys: ['education', 'lpu', 'university', 'college', 'cgpa', 'gpa', 'degree'],
            reply: "Kalyan is completing his B.Tech in Computer Science & Engineering at Lovely Professional University, Punjab with a CGPA of 8.17 (since August 2022). Previously studied MPC at Aditya Junior College, Amalapuram, AP. 🎓"
        },
        {
            keys: ['cloud', 'aws', 'azure', 'ec2'],
            reply: "Kalyan has hands-on experience deploying on AWS EC2 with Docker and holds a Cloud Computing certification from NPTEL. He's also familiar with Microsoft Azure for cloud services. ☁️"
        },
        {
            keys: ['contact', 'reach', 'email', 'phone', 'linkedin', 'hire'],
            reply: "You can reach Kalyan at: 📧 asaikalyan2005@gmail.com | 📱 +91-6301378567 | 💼 linkedin.com/in/kalyanappari | 🐙 github.com/kalyanappari. He's actively looking for opportunities! 🌟"
        },
        {
            keys: ['rabbitmq', 'redis', 'mysql', 'database', 'messaging'],
            reply: "Kalyan has used RabbitMQ for asynchronous event-driven workflows, Redis for caching/session management, and MySQL as the primary relational database — all integrated in his FounderLink microservices platform. 🗄️"
        },
        {
            keys: ['machine learning', 'ml', 'nlp', 'fraud', 'recommendation'],
            reply: "Kalyan has worked on 3 ML projects: a Movie Recommendation System (SVD/collaborative filtering), Indian Language Classification NLP model (94%+ accuracy, 22 languages), and a Financial Fraud Detection system (Isolation Forest + AWS). 📊"
        },
        {
            keys: ['monitoring', 'prometheus', 'grafana', 'zipkin', 'loki', 'observability'],
            reply: "Kalyan implemented full observability stacks using Prometheus for metrics, Grafana for dashboards, Zipkin for distributed tracing, and Loki for log aggregation — all deployed in his FounderLink platform and Capgemini training. 📈"
        }
    ];

    const defaultReply = "That's a great question! Ask me about Kalyan's Java Full Stack skills, Capgemini training, projects like FounderLink or RAGnitor, certifications, or how to contact him. 😊";

    // ── Message Handler ────────────────────────────────────────
    function getBotReply(input) {
        const lower = input.toLowerCase().trim();
        for (const entry of knowledge) {
            if (entry.keys.some(k => lower.includes(k))) {
                return entry.reply;
            }
        }
        return defaultReply;
    }

    function appendMessage(text, type) {
        const div = document.createElement('div');
        div.classList.add(type === 'bot' ? 'bot-message' : 'user-message');
        div.textContent = text;
        chatMessages.appendChild(div);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function handleSend() {
        const msg = chatInput.value.trim();
        if (!msg) return;

        appendMessage(msg, 'user');
        chatInput.value = '';

        // Typing delay
        setTimeout(() => {
            appendMessage(getBotReply(msg), 'bot');
        }, 500);
    }

    sendBtn.addEventListener('click', handleSend);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSend();
    });
});