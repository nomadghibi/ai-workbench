.PHONY: backend frontend status check

backend:
	./venv/bin/python -m uvicorn main:app --reload --app-dir backend

frontend:
	cd frontend && npm run dev

status:
	@echo "Frontend : http://localhost:5173"
	@echo "Backend  : http://localhost:8000"
	@echo "Ollama   : http://localhost:11434"
	@echo "OpenWebUI: http://localhost:3000"

check:
	curl http://localhost:11434