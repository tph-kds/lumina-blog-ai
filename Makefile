install:
  cd src/web && npm install
  cd src/server && go mod download
  cd src/ai-agent && pip install -r requirements.txt

dev:
  make -j 3 dev-web dev-server dev-ai

dev-web:
  cd src/web && npm run dev

dev-server:
  cd src/server && go run cmd/api/main.go

dev-ai:
  cd src/ai-agent && uvicorn main:app --reload
