# Playwright Test Automation Framework

## Overview

A reusable, maintainable full-stack test automation framework built with Playwright and TypeScript.

This project focuses on applying software engineering principles to test automation, including framework architecture, design patterns, test isolation, dynamic test data management and continuous testing.

The framework will evolve incrementally to support UI, API and database testing within a unified automation solution.

## Project Objectives

- Develop a modular and maintainable automation framework.
- Support cross-browser testing.
- Implement reusable automation components.
- Support independent and parallel test execution.
- Integrate automated testing into CI/CD pipelines.
- Provide actionable test reports and failure diagnostics.
- Apply SOLID principles and appropriate software design patterns.

## Technology Stack

| Technology | Purpose | Status |
|---|---|---|
| TypeScript | Primary programming language | Implemented |
| Node.js | Runtime environment | Implemented |
| Playwright Test | Test automation and execution | Implemented |
| GitHub Actions | CI/CD integration | Initial setup |
| SQL | Database validation | Planned |
| Docker | Containerized execution | Planned |

## Application Under Test

The framework targets the Restful Booker Platform, a demonstration hotel booking application designed for software testing practice.

- [Application](https://automationintesting.online/)
- [Source Repository](https://github.com/mwinteringham/restful-booker-platform)

## Prerequisites

- Node.js LTS compatible with your operating system
- npm
- Git
- An operating system compatible with the selected Playwright browsers

## Installation

### Clone the repository

    git clone https://github.com/jrogs/playwright-test-framework.git
    cd playwright-test-framework

### Install project dependencies

    npm ci

### Install browser dependencies

    npx playwright install chromium firefox

For Linux environments requiring additional system dependencies:

    npx playwright install --with-deps chromium firefox

## Project Structure

    playwright-test-framework/
    ├── .github/
    │   └── workflows/
    │       └── playwright.yml
    ├── tests/
    │   └── example.spec.ts
    ├── .gitignore
    ├── package.json
    ├── package-lock.json
    ├── playwright.config.ts
    └── README.md

| File or Directory | Responsibility |
|---|---|
| tests/ | Automated test specifications |
| playwright.config.ts | Framework configuration and browser projects |
| package.json | Project metadata and dependencies |
| package-lock.json | Reproducible dependency installation |
| .github/workflows/ | Automated CI execution |
| .gitignore | Exclusion of generated artifacts and local configuration |

## Test Execution

### Run all tests

    npx playwright test

### Run tests in headed mode

    npx playwright test --headed

### Run tests in Chromium

    npx playwright test --project=chromium

### Run tests in Firefox

    npx playwright test --project=firefox

### Run a specific test file

    npx playwright test tests/example.spec.ts

### Run tests using Playwright UI Mode

    npx playwright test --ui

### Run tests in debug mode

    npx playwright test --debug

## Environment Configuration

The framework uses an environment variable, BASE_URL, to support execution against different application environments without modifying the framework configuration.

### macOS and Linux

    BASE_URL=https://automationintesting.online/ npx playwright test

### Windows PowerShell

    $env:BASE_URL="https://automationintesting.online/"
    npx playwright test

Tests should use relative navigation paths to ensure the configured base URL is respected.

## Browser Support

| Browser Engine | Status |
|---|---|
| Chromium | Supported |
| Firefox | Supported |
| WebKit | Deferred |

WebKit is currently excluded due to compatibility limitations with the local development environment's macOS version.

WebKit support will be introduced in a compatible execution environment during future CI/CD development.

## Reporting and Failure Diagnostics

The framework uses Playwright's built-in HTML reporter to provide test execution results and diagnostic information.

### View the HTML report

    npx playwright show-report

Diagnostic capabilities include:

- Test execution summaries
- Individual test results and execution duration
- Failure screenshots
- Trace collection according to the configured trace policy
- Error messages and stack traces

Generated reports and test artifacts are excluded from version control.

## Continuous Integration

An initial GitHub Actions workflow is configured to execute automated tests on pull requests and pushes to the main branch.

The workflow installs project dependencies, installs browser dependencies, executes the test suite and uploads the Playwright HTML report as a workflow artifact.

Additional CI/CD capabilities will be introduced in future development stories.

## Architecture and Design Principles

The framework architecture will evolve incrementally as new requirements are introduced.

Development prioritizes:

- Separation of concerns
- Maintainability and readability
- Test independence and isolation
- Reusable components
- Environment-independent configuration
- Appropriate software design patterns
- Avoidance of unnecessary abstraction and overengineering

Architectural decisions will be driven by actual requirements rather than speculative future functionality.

## Development Roadmap

- [ ] Framework foundation
- [ ] UI smoke testing
- [ ] Reusable UI workflows and fixtures
- [ ] API automation
- [ ] Test data management and execution isolation
- [ ] Database testing and cross-layer validation
- [ ] CI/CD integration
- [ ] Docker and reproducible test environments
- [ ] Advanced reporting and failure diagnostics

## Development Workflow

This project follows an Agile development workflow using GitHub Issues, feature branches and pull requests.

Each feature is developed against defined requirements and acceptance criteria, validated through testing and reviewed before merging into the main branch.

### Branch Naming Convention

    feature/SDET-001-framework-foundation
    bugfix/SDET-XXX-description
    refactor/SDET-XXX-description
    docs/SDET-XXX-description

[View Project Backlog](https://github.com/jrogs/playwright-test-framework/issues)

## Project Status

Sprint 1 — Framework Foundation

The initial framework supports Chromium and Firefox execution, HTML reporting, failure diagnostics and an initial GitHub Actions workflow.

The latest CI execution successfully completed four tests across Chromium and Firefox.

## Author

Jake Rogers

Software Engineer | SDET | Test Infrastructure & Automation Engineering