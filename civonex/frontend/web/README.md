# Civonex Frontend - Next.js Web Dashboard

This is the frontend for the Civonex complaint management system built with Next.js, React, and Tailwind CSS.

## Features

- 🏠 **Landing Page**: Informative homepage about Civonex
- 📝 **Complaint Submission**: User-friendly form to raise new complaints
- 👀 **Complaint Viewing**: Browse and filter public complaints
- 💬 **Comments**: Engage with complaints through comments
- 👍 **Likes**: Show support for complaints that matter to you
- 📊 **Dashboard**: View system-wide transparency metrics
- 👤 **User Profile**: Manage your account and view activity
- 🔐 **Authentication**: JWT-based sign in and sign up

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Custom React components
- **API Client**: Axios with interceptors
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn
- Backend API running on `http://localhost:8000`

### Installation

```bash
# Install dependencies
npm install

# Create .env file from template
cp .env.example .env.local

# Start development server
npm run dev
```

The application will be available at `http://localhost:3000`

## Project Structure

```
app/
├── layout.tsx           # Root layout with Header and Footer
├── page.tsx             # Home page
├── sign-in/page.tsx     # Sign in page
├── sign-up/page.tsx     # Sign up page
├── complaints/page.tsx  # View all complaints
├── submit/page.tsx      # Submit new complaint
├── complaint/[id]/page.tsx # View single complaint
├── profile/page.tsx     # User profile
├── dashboard/page.tsx   # Admin dashboard
└── globals.css          # Global styles

components/
├── layout/
│   └── Header.tsx       # Navigation header
├── ui/
│   ├── Button.tsx       # Reusable button component
│   ├── Card.tsx         # Reusable card component
│   └── ComplaintCard.tsx # Complaint card component
└── features/
    ├── LikeButton.tsx   # Like functionality
    └── CommentSection.tsx # Comments functionality

lib/
└── api.ts               # API client with endpoints
```

## Environment Variables

Create a `.env.local` file with:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - TypeScript type checking

## API Integration

The application uses the `apiClient` from `lib/api.ts` to communicate with the backend. Key endpoints:

- **Auth**: `/api/v1/auth/sign-in`, `/api/v1/auth/sign-up`
- **Complaints**: `/api/v1/complaints`, `/api/v1/complaints/{id}`
- **Comments**: `/api/v1/complaints/{id}/comments`
- **Likes**: `/api/v1/complaints/{id}/like`
- **Profile**: `/api/v1/profile`
- **Dashboard**: `/api/v1/dashboard/stats`

## Key Features Implementation

### Authentication

- JWT tokens stored in localStorage
- Automatic token refresh on API calls
- Redirect to sign-in on 401 errors

### Complaint Management

- Submit complaints with title, description, category, and location
- View complaints with filtering and pagination
- Like/unlike complaints
- Add comments to complaints

### User Features

- Manage user profile
- View personal complaint activity
- Track engagement metrics

## Styling

Custom Tailwind CSS utilities are available:

- `.btn-primary`, `.btn-secondary`, `.btn-danger` - Button styles
- `.card` - Card styling
- `.input` - Input field styling

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a PR

## License

MIT
