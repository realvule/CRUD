graph TD
subgraph 3-Tier Architecture
A[Controller (Presentation/UI)] --> B(Service Layer - Business Logic);
B --> C[Repository (Data Access/Repo)];
C --> D[Mock JSON Data / Models];
end

    style A fill:#a2d2ff,stroke:#003366,stroke-width:2px
    style B fill:#bde0fe,stroke:#003366,stroke-width:2px
    style C fill:#ffc8dd,stroke:#003366,stroke-width:2px
    style D fill:#fefae0,stroke:#003366,stroke-width:2px

    subgraph UniFAQ/MockTest Implementation
        A1(faqController.js) --> B1(faqService.js);
        A2(questionController.js) --> B2(questionService.js);
        
        B1 --> C1(faqRepository.js);
        B2 --> C2(questionRepository.js);
        
        C1 --> D1[faqs.js / Faq Model];
        C2 --> D2[questions.js / Question Model];
    end

    subgraph Feature Logic
        B1 -.-> B1_L[Logic: Search/Validation];
        B2 -.-> B2_L[Logic: Scoring/Validation];
    end