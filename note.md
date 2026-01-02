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








<!-- Project Initialization -->
## Frontend Setup
npx create-next-app@latest liquid-blog-app/ . --yes

#### ->>>> go pass the next level tree of source code
cd liquid-blog-app
npm install @tiptap/react @tiptap/starter-kit @tiptap/extension-image @tiptap/extension-youtube @tiptap/extension-code-block-lowlight lowlight
npm install react-dom@latest
npm install tailwindcss @tailwindcss/postcss postcss
npm install three @react-three/fiber @react-three/drei


<!-- Install Shadcn UI into this project -->
npx shadcn@latest init
+ Base Color: Slate



#### ->>>> To run on dev env:
npm run dev



## Backend Setup
go mod init github.com/tph-kds/lumina-blog-ai/src/server

#### ->>>> Installation of all dependencies
go get -u github.com/gin-gonic/gin
go get -u gorm.io/gorm
go get -u gorm.io/driver/postgres

#### ->>>> To run on dev env:
go run ./cmd/api

## AI Modeling Setup


## Structure Database 

+ Employing PostgreSQL: User Management, Authentication, Category, and Metadata (Blog Post). These are a precisely crucial ones and have to relevant relationships. 

+ Utilizing MongoDB: Storage of the detailed contents from Blog (Tiptap JSON) and AI's reponse history.


#### Upload Videos & Images
- https://cloudinary.com/pricing



#### Video Reference:
- https://www.youtube.com/watch?v=tI_Nt32_4wM
- https://www.youtube.com/watch?v=L5CsIkO5xv4


