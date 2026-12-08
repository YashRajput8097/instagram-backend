# Instagram Backend

A backend application inspired by Instagram, built using Node.js, Express.js, TypeScript, and SQL. The project aims to provide APIs for video management, user interactions, authentication, and other social media functionalities.

**Project Version:** 1.0.0  
**Development Status:** Initial Setup / Planning

---

## 1. Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| TypeScript | Type-safe development |
| Express.js | Backend framework and API development |
| SQL | Relational database |
| Git & GitHub | Version control and collaboration |

Additional technologies and dependencies will be documented as they are finalized and integrated.

## 2. Project Roadmap

The project will be developed in multiple phases. The roadmap will be updated as features are finalized, implemented, tested, and merged.

### Phase 1 – Project Foundation

- [x] Initialize backend repository.
- [x] Configure Node.js and TypeScript.
- [x] Set up Express.js application.
- [x] Configure environment variables.
- [x] Establish initial Git repository.
- [ ] Finalize SQL database selection.
- [ ] Configure database connection.
- [ ] Establish API architecture and development conventions.

**Note:** The roadmap represents proposed development work. Features and phases may be revised based on team discussions and project requirements.

## 3. Project Structure

```text
instagram-backend/
│
├── src/
│   ├── config/          # Application and database configuration
│   ├── controllers/     # Request and response handling
│   ├── middleware/      # Application middleware
│   ├── models/          # Database models and data access
│   ├── routes/          # API route definitions
│   ├── services/        # Business logic
│   ├── app.ts           # Express application configuration
│   └── server.ts        # Server entry point
│
├── .env                 # Local environment variables
├── .gitignore
├── package.json
├── package-lock.json
└── tsconfig.json
```

## 4. Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate into the project:

```bash
cd instagram-backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file using `.env.example` as a reference.

Start the development server:

```bash
npm run dev
```

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server with automatic restarts |
| `npm run build` | Compile TypeScript |
| `npm start` | Run the compiled application |

## 5. Environment Variables

The application uses environment variables for configuration.

Example:

```env
PORT=5000
```

Additional variables, including database configuration and authentication secrets, will be documented when those integrations are introduced.

**Important:** Never commit `.env` files, credentials, database passwords, or secret keys to the repository.

## 6. Development and Contribution Guidelines

We follow a feature-branch and Pull Request workflow to keep the `main` branch stable.

### Branching Strategy

- `main` – Stable and reviewed code.
- `feat/<feature-name>` – New feature development.
- `fix/<issue-name>` – Bug fixes.
- `refactor/<description>` – Code refactoring.
- `docs/<description>` – Documentation changes.

### Development Workflow

1. Pull the latest changes from `main`.
2. Create a separate branch for your task.
3. Implement the feature or fix.
4. Write or update relevant test cases.
5. Run tests and ensure the build succeeds.
6. Commit and push your changes.
7. Create a Pull Request targeting `main`.
8. Request a review from another team member.
9. Merge only after approval and successful checks.

### Pull Request Guidelines

Every feature or bug fix should have its own Pull Request.

A Pull Request should include:

- A clear title describing the change.
- Description of the implemented functionality.
- Related issue or task, if applicable.
- Testing details.
- Screenshots or API examples when relevant.

Direct commits and pushes to `main` should be avoided.

## 7. Versioning and Documentation

The project will follow semantic versioning:

`MAJOR.MINOR.PATCH`

- **MAJOR:** Breaking changes.
- **MINOR:** New features.
- **PATCH:** Bug fixes and backward-compatible improvements.

The README and project documentation should be updated whenever relevant features, setup instructions, architecture, or development workflows change.


---

**Project Status:** In Development