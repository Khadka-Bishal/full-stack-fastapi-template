# Full Stack FastAPI Template

<a href="https://github.com/fastapi/full-stack-fastapi-template/actions?query=workflow%3A%22Test+Docker+Compose%22" target="_blank"><img src="https://github.com/fastapi/full-stack-fastapi-template/workflows/Test%20Docker%20Compose/badge.svg" alt="Test Docker Compose"></a>
<a href="https://github.com/fastapi/full-stack-fastapi-template/actions?query=workflow%3A%22Test+Backend%22" target="_blank"><img src="https://github.com/fastapi/full-stack-fastapi-template/workflows/Test%20Backend/badge.svg" alt="Test Backend"></a>
<a href="https://coverage-badge.samuelcolvin.workers.dev/redirect/fastapi/full-stack-fastapi-template" target="_blank"><img src="https://coverage-badge.samuelcolvin.workers.dev/fastapi/full-stack-fastapi-template.svg" alt="Coverage"></a>

## Project Overview

This is a **production-ready** full stack web application template built with modern technologies and best practices. It provides a complete foundation for building scalable web applications with user authentication, data management, and a responsive user interface.

**Key Features:**
- 🔐 Complete user authentication system with JWT tokens
- 📊 User and item management with full CRUD operations
- 🎨 Modern, responsive UI with dark mode support
- 🧪 Comprehensive testing setup (backend & frontend)
- 🐳 Docker-based development and deployment
- 📧 Email-based password recovery system
- 🔧 Development tools and CI/CD pipeline
- 📚 Auto-generated API documentation

**Perfect for:**
- SaaS applications
- Business dashboards
- Content management systems
- API-first applications
- Rapid prototyping with production readiness

## Quick Start

Get up and running in minutes with Docker Compose:

### Prerequisites

- [Docker](https://docs.docker.com/get-docker/) and Docker Compose
- [Git](https://git-scm.com/downloads)

### 1. Clone the Repository

```bash
git clone https://github.com/fastapi/full-stack-fastapi-template.git my-project
cd my-project
```

### 2. Start the Application

```bash
docker compose watch
```

### 3. Access Your Application

- **Frontend (Dashboard):** http://localhost:5173
- **Backend API:** http://localhost:8000
- **API Documentation:** http://localhost:8000/docs
- **Database Admin:** http://localhost:8080
- **Email Testing:** http://localhost:1080

### 4. Login Credentials

Default superuser account:
- **Email:** admin@example.com
- **Password:** changethis

> ⚠️ **Important:** Change these default credentials before deploying to production!

## Technology Stack and Features

### Backend (FastAPI)
- ⚡ [**FastAPI**](https://fastapi.tiangolo.com) - High-performance Python web framework
  - 🔍 [Pydantic](https://docs.pydantic.dev) - Data validation and settings management
  - 🧰 [SQLModel](https://sqlmodel.tiangolo.com) - Modern Python SQL toolkit and ORM
  - 🔐 **JWT Authentication** - Secure token-based authentication
  - 🔒 **Password Security** - Secure password hashing with bcrypt
  - 📧 **Email Integration** - Password recovery and user notifications
  - 🔄 **Database Migrations** - Alembic for schema management
- 💾 [PostgreSQL](https://www.postgresql.org) - Robust SQL database
- ✅ [Pytest](https://pytest.org) - Comprehensive testing framework
- 🚀 [Uvicorn](https://www.uvicorn.org/) - Lightning-fast ASGI server

### Frontend (React)
- 🚀 [React](https://react.dev) - Modern component-based UI framework
  - 💃 **TypeScript** - Type-safe development experience
  - ⚡ [Vite](https://vitejs.dev) - Fast build tool and dev server
  - 🔄 [TanStack Query](https://tanstack.com/query) - Powerful data synchronization
  - 🧭 [TanStack Router](https://tanstack.com/router) - Type-safe routing
- 🎨 [Tailwind CSS](https://tailwindcss.com) - Utility-first CSS framework
- 🎯 [shadcn/ui](https://ui.shadcn.com) - High-quality React components
- 🦇 **Dark Mode Support** - Built-in theme switching
- 🤖 **Auto-generated Client** - Type-safe API client generation
- 🧪 [Playwright](https://playwright.dev) - End-to-end testing framework

### DevOps & Deployment
- 🐋 [Docker Compose](https://www.docker.com) - Containerized development and deployment
- 📞 [Traefik](https://traefik.io) - Modern reverse proxy with automatic HTTPS
- 📬 [Mailcatcher](https://mailcatcher.me) - Local email testing during development
- 🏭 **GitHub Actions** - Automated CI/CD pipeline
- 🔧 **Pre-commit Hooks** - Code quality enforcement
- 📊 **Code Coverage** - Comprehensive test coverage reporting

### Development Tools
- 📦 [uv](https://docs.astral.sh/uv/) - Fast Python package manager
- 🟢 [Bun](https://bun.sh/) - Fast JavaScript runtime and package manager
- 🎯 [Biome](https://biomejs.dev/) - Fast formatter and linter for frontend
- 🐍 [Ruff](https://docs.astral.sh/ruff/) - Fast Python linter and formatter

## Project Structure

```
├── backend/              # FastAPI backend application
│   ├── app/             # Application code
│   │   ├── api/         # API routes and endpoints
│   │   ├── core/        # Core functionality (auth, config, security)
│   │   ├── models.py    # SQLModel database models
│   │   └── main.py      # FastAPI application entry point
│   ├── alembic/         # Database migration scripts
│   ├── tests/           # Backend test suite
│   └── scripts/         # Utility scripts
├── frontend/             # React frontend application
│   ├── src/             # Source code
│   │   ├── components/  # Reusable UI components
│   │   ├── routes/      # Application routes/pages
│   │   ├── client/      # Auto-generated API client
│   │   └── lib/         # Utility functions and hooks
│   ├── tests/           # Playwright E2E tests
│   └── public/          # Static assets
├── scripts/              # Development and deployment scripts
├── compose.yml           # Docker Compose configuration
├── compose.override.yml  # Development overrides
└── .env                 # Environment variables
```

## Data Models

The template includes two main data models to demonstrate relationships and CRUD operations:

### User Model
- **Authentication**: Email-based login with secure password hashing
- **Authorization**: Role-based access control (regular users vs superusers)
- **Profile Management**: Full name, email, active status
- **Timestamps**: Creation tracking with UTC timezone
- **Relationships**: One-to-many with items (users can own multiple items)

### Item Model
- **CRUD Operations**: Create, read, update, delete functionality
- **Ownership**: Each item belongs to a specific user
- **Validation**: Title and description with length constraints
- **Timestamps**: Creation tracking
- **Cascade Delete**: Items are automatically deleted when user is deleted

Both models demonstrate:
- UUID primary keys for better security and distribution
- Proper foreign key relationships
- Data validation with Pydantic
- API serialization with separate schemas for creation, updates, and public responses

## Development Prerequisites

### For Docker Development (Recommended)
- [Docker](https://docs.docker.com/get-docker/) (v20.10+)
- Docker Compose (usually included with Docker Desktop)
- [Git](https://git-scm.com/downloads)

### For Local Development
- [Python](https://www.python.org/downloads/) 3.11+
- [uv](https://docs.astral.sh/uv/) - Fast Python package manager
- [Node.js](https://nodejs.org/) 18+ 
- [Bun](https://bun.sh/) or npm/yarn for frontend packages
- [PostgreSQL](https://www.postgresql.org/download/) 12+

## Setup Instructions

### Option 1: Docker Development (Recommended)

1. **Clone and enter the project:**
   ```bash
   git clone https://github.com/fastapi/full-stack-fastapi-template.git my-project
   cd my-project
   ```

2. **Start the development environment:**
   ```bash
   docker compose watch
   ```
   
   This command:
   - Builds all necessary Docker images
   - Starts all services (backend, frontend, database, etc.)
   - Watches for file changes and rebuilds automatically
   - Sets up the database with initial data

3. **Verify everything is working:**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:8000/docs
   - Database Admin: http://localhost:8080

### Option 2: Local Development

#### Backend Setup

1. **Navigate to backend and install dependencies:**
   ```bash
   cd backend
   uv sync
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.example .env
   # Edit .env with your configurations
   ```

3. **Start PostgreSQL database:**
   ```bash
   # Using Docker for database only
   docker compose up -d db
   ```

4. **Run database migrations:**
   ```bash
   uv run alembic upgrade head
   ```

5. **Create initial superuser:**
   ```bash
   uv run python -m app.initial_data
   ```

6. **Start the backend server:**
   ```bash
   uv run fastapi dev app/main.py
   ```

#### Frontend Setup

1. **Navigate to frontend and install dependencies:**
   ```bash
   cd frontend
   bun install
   # or npm install
   ```

2. **Generate API client (after backend is running):**
   ```bash
   bun run generate-client
   # or npm run generate-client
   ```

3. **Start the frontend development server:**
   ```bash
   bun run dev
   # or npm run dev
   ```

## Testing

The template includes comprehensive testing setups for both backend and frontend:

### Backend Testing (Pytest)

```bash
cd backend
# Run all tests
uv run pytest

# Run with coverage
uv run pytest --cov=app

# Run specific test file
uv run pytest tests/test_users.py

# Run tests in watch mode during development
uv run pytest-watch
```

**Test Structure:**
- `tests/conftest.py` - Test configuration and fixtures
- `tests/api/` - API endpoint tests
- `tests/utils/` - Utility function tests
- Uses SQLite in-memory database for fast test execution
- Includes authentication and authorization tests

### Frontend Testing (Playwright)

```bash
cd frontend
# Install Playwright browsers (first time only)
bun playwright install

# Run E2E tests
bun run test:e2e

# Run tests in UI mode
bun run test:e2e:ui

# Run specific test
bun playwright test login.spec.ts
```

**Test Structure:**
- `tests/` - Playwright E2E test files
- Tests cover critical user journeys (login, CRUD operations, etc.)
- Includes both desktop and mobile viewport testing
- Screenshots and videos on failure for debugging

### Dashboard Login

[![API docs](img/login.png)](https://github.com/fastapi/full-stack-fastapi-template)

### Dashboard - Admin

[![API docs](img/dashboard.png)](https://github.com/fastapi/full-stack-fastapi-template)

### Dashboard - Items

[![API docs](img/dashboard-items.png)](https://github.com/fastapi/full-stack-fastapi-template)

### Dashboard - Dark Mode

[![API docs](img/dashboard-dark.png)](https://github.com/fastapi/full-stack-fastapi-template)

### Interactive API Documentation

[![API docs](img/docs.png)](https://github.com/fastapi/full-stack-fastapi-template)

## Configuration

### Environment Variables

Key configuration options in the `.env` file:

```bash
# Security
SECRET_KEY=changethis  # Generate with: python -c "import secrets; print(secrets.token_urlsafe(32))"

# Database
POSTGRES_PASSWORD=changethis
POSTGRES_USER=postgres
POSTGRES_DB=app

# Default superuser
FIRST_SUPERUSER=admin@example.com
FIRST_SUPERUSER_PASSWORD=changethis

# Email configuration (optional for development)
SMTP_HOST=
SMTP_USER=
SMTP_PASSWORD=
EMAILS_FROM_EMAIL=noreply@example.com

# Domain configuration
DOMAIN=localhost
ENVIRONMENT=local
```

### Generate Secret Keys

For production deployment, generate secure secret keys:

```bash
python -c "import secrets; print(secrets.token_urlsafe(32))"
```

Use this output for `SECRET_KEY` and other sensitive values.

## Troubleshooting

### Common Issues

#### 1. **Services not starting**
```bash
# Check service status
docker compose ps

# View logs for all services
docker compose logs

# View logs for specific service
docker compose logs backend
```

#### 2. **Database connection issues**
```bash
# Restart database service
docker compose restart db

# Check database is ready
docker compose exec db pg_isready -U postgres
```

#### 3. **Frontend client generation fails**
```bash
# Ensure backend is running first
curl http://localhost:8000/api/v1/openapi.json

# Regenerate client
cd frontend
bun run generate-client
```

#### 4. **Permission issues with Docker volumes**
```bash
# Fix permissions (Linux/Mac)
sudo chown -R $USER:$USER .

# Or rebuild containers
docker compose down -v
docker compose build --no-cache
docker compose up
```

#### 5. **Port conflicts**
```bash
# Check what's using the ports
lsof -i :8000  # Backend
lsof -i :5173  # Frontend
lsof -i :5432  # Database

# Stop conflicting services or change ports in compose.yml
```

### Development Tips

1. **Hot Reload**: Both backend and frontend support hot reload in development
2. **Database Reset**: Use `docker compose down -v` to reset the database
3. **Logs**: Monitor logs with `docker compose logs -f service-name`
4. **Shell Access**: Get shell access with `docker compose exec backend bash`

## How To Use It

### Fork or Clone
You can **just fork or clone** this repository and use it as is.

✨ It just works. ✨

### Private Repository Setup

If you want to have a private repository, GitHub won't allow you to simply fork it as it doesn't allow changing the visibility of forks.

But you can do the following:

1. **Create a new GitHub repo**, for example `my-full-stack`.

2. **Clone this repository manually**, set the name with the name of the project you want to use:

   ```bash
   git clone git@github.com:fastapi/full-stack-fastapi-template.git my-full-stack
   ```

3. **Enter into the new directory:**

   ```bash
   cd my-full-stack
   ```

4. **Set the new origin** to your new repository:

   ```bash
   git remote set-url origin git@github.com:yourusername/my-full-stack.git
   ```

5. **Add this repo as upstream** to allow you to get updates later:

   ```bash
   git remote add upstream git@github.com:fastapi/full-stack-fastapi-template.git
   ```

6. **Push the code to your new repository:**

   ```bash
   git push -u origin main
   ```

### Update From the Original Template

After cloning the repository, and after doing changes, you might want to get the latest changes from this original template.

- Make sure you added the original repository as a remote, you can check it with:

  ```bash
  git remote -v

  origin    git@github.com:yourusername/my-full-stack.git (fetch)
  origin    git@github.com:yourusername/my-full-stack.git (push)
  upstream    git@github.com:fastapi/full-stack-fastapi-template.git (fetch)
  upstream    git@github.com:fastapi/full-stack-fastapi-template.git (push)
  ```

- Pull the latest changes without merging:

  ```bash
  git pull --no-commit upstream main
  ```

  This will download the latest changes from this template without committing them, that way you can check everything is right before committing.

- If there are conflicts, solve them in your editor.

- Once you are done, commit the changes:

  ```bash
  git merge --continue
  ```

### Configure

You can then update configs in the `.env` files to customize your configurations.

Before deploying it, make sure you change at least the values for:

- `SECRET_KEY`
- `FIRST_SUPERUSER_PASSWORD`
- `POSTGRES_PASSWORD`

You can (and should) pass these as environment variables from secrets.

Read the [deployment.md](./deployment.md) docs for more details.

## How To Use It - Alternative With Copier

This repository also supports generating a new project using [Copier](https://copier.readthedocs.io).

It will copy all the files, ask you configuration questions, and update the `.env` files with your answers.

### Install Copier

You can install Copier with:

```bash
pip install copier
```

Or better, if you have [`pipx`](https://pipx.pypa.io/), you can run it with:

```bash
pipx install copier
```

**Note**: If you have `pipx`, installing copier is optional, you could run it directly.

### Generate a Project With Copier

Decide a name for your new project's directory, you will use it below. For example, `my-awesome-project`.

Go to the directory that will be the parent of your project, and run the command with your project's name:

```bash
copier copy https://github.com/fastapi/full-stack-fastapi-template my-awesome-project --trust
```

If you have `pipx` and you didn't install `copier`, you can run it directly:

```bash
pipx run copier copy https://github.com/fastapi/full-stack-fastapi-template my-awesome-project --trust
```

**Note** the `--trust` option is necessary to be able to execute a [post-creation script](https://github.com/fastapi/full-stack-fastapi-template/blob/master/.copier/update_dotenv.py) that updates your `.env` files.

### Input Variables

Copier will ask you for some data, you might want to have at hand before generating the project.

But don't worry, you can just update any of that in the `.env` files afterwards.

The input variables, with their default values (some auto generated) are:

- `project_name`: (default: `"FastAPI Project"`) The name of the project, shown to API users (in .env).
- `stack_name`: (default: `"fastapi-project"`) The name of the stack used for Docker Compose labels and project name (no spaces, no periods) (in .env).
- `secret_key`: (default: `"changethis"`) The secret key for the project, used for security, stored in .env, you can generate one with the method above.
- `first_superuser`: (default: `"admin@example.com"`) The email of the first superuser (in .env).
- `first_superuser_password`: (default: `"changethis"`) The password of the first superuser (in .env).
- `smtp_host`: (default: "") The SMTP server host to send emails, you can set it later in .env.
- `smtp_user`: (default: "") The SMTP server user to send emails, you can set it later in .env.
- `smtp_password`: (default: "") The SMTP server password to send emails, you can set it later in .env.
- `emails_from_email`: (default: `"info@example.com"`) The email account to send emails from, you can set it later in .env.
- `postgres_password`: (default: `"changethis"`) The password for the PostgreSQL database, stored in .env, you can generate one with the method above.
- `sentry_dsn`: (default: "") The DSN for Sentry, if you are using it, you can set it later in .env.

## Backend Development

Backend docs: [backend/README.md](./backend/README.md).

## Frontend Development

Frontend docs: [frontend/README.md](./frontend/README.md).

## Deployment

Deployment docs: [deployment.md](./deployment.md).

## Development

General development docs: [development.md](./development.md).

This includes using Docker Compose, custom local domains, `.env` configurations, etc.

## Release Notes

Check the file [release-notes.md](./release-notes.md).

## License

The Full Stack FastAPI Template is licensed under the terms of the MIT license.