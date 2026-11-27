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
up-full: env ## Start everything, including app containers (if defined)
	$(COMPOSE) --profile full up -d --wait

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
seed: ## Run seed scripts from _DEV/seed/
	@for f in seed/*.sh; do [ -e "$$f" ] || continue; echo "== $$f"; sh "$$f"; done

.PHONY: e2e-deps
e2e-deps: ## Install end-to-end test dependencies
	cd ../_TEST && npm ci --include=dev && npx playwright install --with-deps --dry-run || true

.PHONY: e2e
e2e: ## Run the end-to-end suite against the running stack
	cd ../_TEST && npm test

.PHONY: e2e-full
e2e-full: up-full ## Bring the stack up, then run the end-to-end suite
	$(MAKE) e2e

.PHONY: site
site: ## Build the static site, if one exists
	@test -d ../homepage && python3 ../homepage/build.py || echo "no static site configured"
