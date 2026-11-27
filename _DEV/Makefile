_DEV_DIR := $(dir $(abspath $(lastword $(MAKEFILE_LIST))))
COMPOSE  := docker compose --env-file $(CURDIR)/.env -f $(CURDIR)/docker-compose.yml

.DEFAULT_GOAL := help

.PHONY: help
help: ## List targets
	@awk 'BEGIN {FS = ":.*## "; print "Usage: make <target>\n"} /^[a-zA-Z0-9_-]+:.*## / {printf "  %-18s %s\n", $$1, $$2}' $(MAKEFILE_LIST)

.PHONY: env
env: ## Create .env from the example if missing
	@test -f .env || (cp .env.example .env && echo "created _DEV/.env")

.PHONY: up
up: env ## Start dependencies + proxy
	$(COMPOSE) up -d --wait

.PHONY: up-full
up-full: env ## Start everything, including scanner app containers (if defined)
	$(COMPOSE) --profile full up -d --wait

.PHONY: target
target: env ## Start the authorized vulnerable target (Juice Shop) on :3000
	$(COMPOSE) --profile target up -d --wait target
	@echo "authorized target: http://127.0.0.1:$${TARGET_PORT:-3000}"

.PHONY: down
down: ## Stop containers, keep volumes
	$(COMPOSE) down

.PHONY: reset
reset: ## Stop containers and destroy volumes
	$(COMPOSE) down -v --remove-orphans

.PHONY: logs
logs: ## Follow logs (SERVICE=name to narrow)
	$(COMPOSE) logs -f $(SERVICE)

.PHONY: ps
ps: ## Show container status
	$(COMPOSE) ps

.PHONY: seed
seed: ## Run seed scripts from _DEV/seed/ (e.g. dev authorization)
	@for f in seed/*.sh; do [ -e "$$f" ] || continue; echo "== $$f"; sh "$$f"; done

.PHONY: e2e-deps
e2e-deps: ## Install end-to-end test dependencies
	cd ../_TEST && npm ci --include=dev && npx playwright install --with-deps --dry-run || true

.PHONY: e2e
e2e: ## Run the end-to-end suite against the running stack
	cd ../_TEST && npm test

.PHONY: e2e-full
e2e-full: up-full target ## Bring the stack up (with target), then run e2e
	$(MAKE) e2e

.PHONY: status
status: ## Ping the proxy and the authorized target
	@curl -fsS http://localhost:$${APP_PORT:-4000}/ >/dev/null && echo "proxy ok" || echo "proxy DOWN"
	@curl -fsS http://127.0.0.1:$${TARGET_PORT:-3000}/ >/dev/null && echo "target ok" || echo "target DOWN"
