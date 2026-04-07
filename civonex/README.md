# Civonex - Transparent Public Complaint Management System

A comprehensive complaint management platform that empowers citizens to report, track, and engage with government grievances transparently.

## 🎯 Features

### Citizens
- 📝 **Easy Complaint Submission**: Simple form to report grievances
- 👀 **Full Transparency**: Real-time status updates and tracking
- 💬 **Community Engagement**: Comment and discuss complaints
- 👍 **Support System**: Like complaints to show support
- 📊 **Personal Dashboard**: View your complaint history

### Government
- 📊 **Analytics Dashboard**: System-wide metrics and insights
- ⚡ **AI-Powered Categorization**: Automatic complaint classification
- 🔍 **Duplicate Detection**: Identify similar complaints
- ⏱️ **Performance Tracking**: Monitor resolution times
- 📈 **Predictive Analysis**: Anticipate common issues

## 🏗️ Architecture

```
civonex/
├── backend/          # FastAPI + PostgreSQL + AI
├── frontend/web/     # Next.js + React + Tailwind CSS
└── whatsapp-bot/     # WhatsApp integration
```

## 🚀 Quick Start

### Prerequisites
- Docker & Docker Compose
- Or Node.js 18+ and Python 3.10+

### With Docker

```bash
# Clone the repository
git clone <repository-url>
cd civonex

# Create .env file
cp .env.example .env

# Start all services
docker-compose up
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs

### Without Docker

#### Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env

# Update .env with your database URL
# Start PostgreSQL and run migrations
alembic upgrade head

# Run the server
uvicorn app.main:app --reload
```

#### Frontend Setup
```bash
cd frontend/web
npm install
cp .env.example .env.local

# Start the development server
npm run dev
```

## 📚 API Documentation

Full API documentation is available at `http://localhost:8000/docs` when the backend is running.

### Key Endpoints

**Authentication**
- `POST /api/v1/auth/sign-up` - Create new account
- `POST /api/v1/auth/sign-in` - Login

**Complaints**
- `GET /api/v1/complaints` - List all complaints
- `GET /api/v1/complaints/{id}` - Get complaint detail
- `POST /api/v1/complaints` - Create complaint
- `POST /api/v1/complaints/{id}/like` - Like complaint
- `POST /api/v1/complaints/{id}/comments` - Add comment

**Dashboard**
- `GET /api/v1/dashboard/stats` - System statistics

**Profile**
- `GET /api/v1/profile` - Get user profile
- `PUT /api/v1/profile` - Update profile

## 🛠️ Tech Stack

### Backend
- **Framework**: FastAPI
- **Database**: PostgreSQL
- **ORM**: SQLAlchemy
- **Auth**: JWT (PyJWT)
- **AI**: OpenAI API
- **Server**: Uvicorn

### Frontend
- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **Icons**: Lucide React

### Infrastructure
- **Containerization**: Docker & Docker Compose
- **Database**: PostgreSQL

## 📖 Development Guide

### Project Structure

**Backend**
```
backend/app/
├── core/           # Config, Security, Database
├── models/         # SQLAlchemy models
├── schemas/        # Pydantic schemas
├── api/v1/         # API endpoints
├── services/       # Business logic
├── ai/             # AI utilities
└── repositories/   # Data access layer
```

**Frontend**
```
frontend/web/
├── app/            # Next.js pages
├── components/     # React components
├── lib/            # Utilities and API client
└── globals.css     # Global styles
```

## 🗄️ Database Schema

### Users Table
- id (PK)
- email (unique)
- full_name
- hashed_password
- phone (optional)
- is_active
- created_at, updated_at

### Complaints Table
- id (PK)
- title
- description
- category
- location (optional)
- status (open, in_progress, resolved)
- user_id (FK)
- likes_count
- comments_count
- response (optional)
- created_at, updated_at

### Comments Table
- id (PK)
- complaint_id (FK)
- user_id (FK)
- content
- created_at, updated_at

## 🔐 Security

- **Authentication**: JWT-based with secure password hashing
- **Authorization**: Role-based access control
- **CORS**: Configured for specific origins
- **Environment Variables**: Sensitive data in .env files
- **HTTPS**: Recommended for production

## 📱 Mobile Support

The responsive frontend supports all devices:
- Desktop (1920px and up)
- Tablet (768px - 1024px)
- Mobile (< 768px)

## 🚀 Deployment

### Production Checklist

- [ ] Update `SECRET_KEY` in .env
- [ ] Configure correct database URL
- [ ] Set CORS origins
- [ ] Enable HTTPS
- [ ] Set up environment variables
- [ ] Run database migrations
- [ ] Configure OpenAI API key
- [ ] Set up backup strategies
- [ ] Configure email notifications (optional)

## 📈 Performance Optimization

- Database indexing on frequently queried columns
- Pagination for large datasets
- Caching for dashboard statistics
- Lazy loading for complaints list
- Image optimization on frontend

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Write tests
4. Submit a Pull Request

## 📄 License

MIT License - see LICENSE file for details

## 📞 Support

For issues or questions:
- Open a GitHub issue
- Check existing documentation
- Contact the development team

## 🙏 Acknowledgments

Built with modern technologies to serve the public interest and promote government transparency.

---

**Made with ❤️ for transparency and accountability**
