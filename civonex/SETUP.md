# Civonex Setup Guide

Complete setup instructions for the Civonex project (development and production).

## 📦 Prerequisites

### Required
- Docker & Docker Compose OR
- Node.js 18+ with npm/yarn
- Python 3.10+
- PostgreSQL 14+

### Optional
- PowerShell (for Windows)
- Git

## 🚀 Quick Start (With Docker)

### 1. Clone and Setup

```bash
cd civonex

# Create environment file
cp .env.example .env
cp backend/.env.example backend/.env
cp frontend/web/.env.example frontend/web/.env.local
```

### 2. Start Services

```bash
# Start all services
docker-compose up

# In another terminal, run migrations
docker-compose exec backend alembic upgrade head
```

### 3. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs
- **Database**: localhost:5432

## 📝 Setup Without Docker

### Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env

# Update database URL in .env
# Install PostgreSQL separately and update connection string
```

#### Database Setup

```bash
# Create database
createdb civonex

# Create database user
createuser -P civonex_user  # Enter password when prompted

# Edit pg_hba.conf to allow password authentication
# Run migrations
alembic upgrade head

# Start the server
uvicorn app.main:app --reload
```

### Frontend Setup

```bash
cd frontend/web

# Install dependencies
npm install

# Create environment file
cp .env.example .env.local

# Start development server
npm run dev
```

## 🔧 Configuration

### Environment Variables

**Backend (.env)**
```env
DATABASE_URL=postgresql://civonex_user:password@localhost:5432/civonex
SECRET_KEY=your-secret-key-change-in-production
OPENAI_API_KEY=sk-xxx
CORS_ORIGINS=["http://localhost:3000"]
```

**Frontend (.env.local)**
```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

## 💾 Database

### Creating Initial Tables

```bash
# Using migrations
alembic upgrade head

# Or manually create tables (SQL schema in backend/alembic/versions/001_initial.py)
```

### Database Structure

- **users**: User accounts
- **complaints**: Complaint records
- **comments**: Comments on complaints
- **departments**: Government departments

## 🧪 Testing

### Backend Tests

```bash
cd backend

# Install test dependencies
pip install pytest pytest-asyncio httpx

# Run tests
pytest tests/

# With coverage
pytest --cov=app tests/
```

### Frontend Tests

```bash
cd frontend/web

# Run tests
npm test

# With coverage
npm test -- --coverage
```

## 📦 Build for Production

### Backend

```bash
# Build Docker image
docker build -t civonex-backend:latest backend/

# Or manually
cd backend
pip install -r requirements.txt
# Update environment variables
gunicorn app.main:app -w 4 -b 0.0.0.0:8000
```

### Frontend

```bash
# Build Docker image
docker build -t civonex-frontend:latest frontend/web/

# Or manually
cd frontend/web
npm install
npm run build
npm start
```

## 🔐 Security Checklist

- [ ] Update `SECRET_KEY` to secure random value
- [ ] Set strong database credentials
- [ ] Configure HTTPS (reverse proxy)
- [ ] Set `DEBUG=False` in production
- [ ] Use environment-specific configuration
- [ ] Enable CORS only for allowed origins
- [ ] Set up rate limiting
- [ ] Configure file uploads limit
- [ ] Enable security headers

## 📊 API Integration

The frontend uses `lib/api.ts` for all API calls. Update the base URL in next.config.js:

```typescript
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL
```

## 🐛 Troubleshooting

### PostgreSQL Connection Error

```bash
# Check if PostgreSQL is running
psql -U civonex_user -h localhost

# Create database if it doesn't exist
createdb -U civonex_user civonex
```

### Port Already in Use

```bash
# Change ports in docker-compose.yml or:
# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :8000
kill -9 <PID>
```

### Migration Errors

```bash
# Check migration status
alembic current

# Rollback last migration
alembic downgrade -1

# Create new migration
alembic revision --autogenerate -m "description"
```

## 📚 Development Tools

### Code Formatting

```bash
# Backend
black backend/
isort backend/

# Frontend
npm run prettier
```

### Linting

```bash
# Backend
pylint backend/app/
flake8 backend/app/

# Frontend
npm run lint
```

### Type Checking

```bash
# Backend
mypy backend/app/

# Frontend
npm run type-check
```

## 🚢 Deployment

### Using Docker Compose

```bash
# Production-ready docker-compose
docker-compose -f docker-compose.yml up -d
```

### Using Kubernetes

Deploy using provided Helm charts (future enhancement)

### Environment Secrets

Never commit `.env` files. Use:
- GitHub Secrets for CI/CD
- AWS Secrets Manager
- HashiCorp Vault
- Kubernetes Secrets

## 📞 Support & Help

### Check Logs

```bash
# Docker logs
docker-compose logs -f backend
docker-compose logs -f frontend

# Application logs
tail -f backend/logs/app.log
```

### Debug Mode

```bash
# Backend debug
PYTHONUNBUFFERED=1 uvicorn app.main:app --reload --log-level debug

# Frontend debug
npm run dev -- --inspect
```

## ✅ Verification Checklist

After setup, verify:
- [ ] Frontend loads at http://localhost:3000
- [ ] API docs available at http://localhost:8000/docs
- [ ] Can create user account
- [ ] Can sign in
- [ ] Can view complaints
- [ ] Can submit complaint
- [ ] Can like/comment on complaints
- [ ] Dashboard displays statistics
- [ ] Database migrations completed

---

For detailed documentation, see [README.md](README.md)
