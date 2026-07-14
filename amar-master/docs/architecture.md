```mermaid
graph TB
    A[User] --> B[Frontend - React/Vite]
    B --> C[Backend API - Node.js/Express]
    C --> D[arXiv API]
    C --> E[Gemini API]
    E --> F[AI Analysis & Draft Generation]
    D --> G[Academic Papers]
    G --> H[Paper Data Processing]
    H --> F
    F --> I[Structured Research Output]
    I --> B
    
    style A fill:#4ade80
    style B fill:#60a5fa
    style C fill:#818cf8
    style D fill:#f87171
    style E fill:#fbbf24
    style F fill:#a78bfa
    style G fill:#f87171
    style H fill:#fb923c
    style I fill:#4ade80
```