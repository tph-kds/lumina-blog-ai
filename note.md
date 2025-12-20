Why: "Lumina" suggests high quality and clarity (Remarkable). It feels like a high-end tool for developers and content creators.

Structure Source Tree:
lumina-blog-ai/
├── apps/
│   ├── web/                         # Frontend: Next.js + Tiptap
│   │   ├── app/                     # App Router
│   │   │   ├── layout.tsx           # Global styles & providers
│   │   │   ├── page.tsx             # Landing/Dashboard
│   │   │   └── editor/[id]/page.tsx # The Main Lumina Editor page
│   │   ├── components/              # UI & Editor Components
│   │   │   ├── editor/
│   │   │   │   ├── Editor.tsx       # Tiptap setup
│   │   │   │   ├── MenuBar.tsx      # Floating AI toolbar
│   │   │   │   └── nodes/           # Custom Tiptap Blocks
│   │   │   │       ├── CodeBlock.tsx
│   │   │   │       ├── ImageBlock.tsx
│   │   │   │       └── VideoBlock.tsx
│   │   │   └── ui/                  # Reusable shadcn/ui components
│   │   ├── lib/                     # Client utilities
│   │   │   ├── supabase.ts          # Supabase client setup
│   │   │   └── cloudinary.ts        # Cloudinary upload helpers
│   │   ├── hooks/                   # Custom React hooks (e.g., useAI)
│   │   └── package.json
│   │
│   ├── server/                      # Backend: Go (The Orchestrator)
│   │   ├── cmd/
│   │   │   └── api/
│   │   │       └── main.go          # Entry point: Server initialization
│   │   ├── internal/                # Private application logic
│   │   │   ├── handler/             # HTTP Route Handlers
│   │   │   │   ├── blog_handler.go  # CRUD for blogs
│   │   │   │   └── ai_handler.go    # Proxies requests to Python AI
│   │   │   ├── service/             # Business Logic Layer
│   │   │   │   ├── ai_service.go    # Communicates with FastAPI
│   │   │   │   └── media_service.go # Cloudinary signing logic
│   │   │   ├── repository/          # Data Access Layer
│   │   │   │   └── postgres.go      # GORM or SQLX Supabase logic
│   │   │   └── middleware/          # Auth & Logging middleware
│   │   ├── pkg/                     # Public library code
│   │   │   └── models/              # Shared Go Structs (Blog, Node)
│   │   ├── go.mod
│   │   └── go.sum
│   │
│   └── ai-agent/                    # Modeling: Python (The Brain)
│       ├── main.py                  # FastAPI entry point
│       ├── core/                    # Core AI Logic
│       │   ├── agent.py             # LangChain/LangGraph logic
│       │   └── prompts.py           # System prompt templates
│       ├── schemas/                 # Pydantic Data Models
│       │   └── tiptap.py            # Matches Tiptap JSON structure
│       ├── requirements.txt
│       └── .env                     # LLM API Keys
│
├── infra/                           # Infrastructure & Dev Ops
│   ├── docker-compose.yml           # Local dev environment
│   └── nginx.conf                   # Reverse proxy config (optional)
│
├── .github/                         # CI/CD Workflows
│   └── workflows/
│       ├── deploy-web.yml           # Vercel deployment
│       └── deploy-server.yml        # Render deployment
│
├── .gitignore                       # Root-level ignore
├── Makefile                         # Automation: `make install`, `make dev`
├── README.md                        # The Professional Showcase
└── .env.example                     # Template for all secrets