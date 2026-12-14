.DEFAULT_GOAL := help

.PHONY: help install ci dev build preview lint format format-check deploy

help: ## Show this help
	@grep -E '^[a-zA-Z_-]+:.*## ' $(MAKEFILE_LIST) | awk -F ':.*## ' '{printf "  %-14s %s\n", $$1, $$2}'

install: ## Install dependencies
	npm install

ci: ## Clean install from package-lock.json
	npm ci

dev: ## Start the development server
	npm run dev

build: ## Build for production
	npm run build

preview: ## Preview the production build
	npm run preview

lint: ## Run ESLint
	npm run lint

format: ## Format source files with Prettier
	npm run format

format-check: ## Check formatting without writing changes
	npm run format:check

deploy: ## Build and publish dist/ to GitHub Pages
	npm run deploy

fix: ## Fix vulnerable dependencies
	npm audit fix

fix-force: ## Fix vulnerable dependencies, allowing breaking upgrades
	npm audit fix --force
