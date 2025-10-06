# MCE Social Dashboard

A modern social media platform built specifically for **Malnad College of Engineering** students to connect, share experiences, and build a vibrant college community.

![Next.js](https://img.shields.io/badge/Next.js-15.2.4-black)
![React](https://img.shields.io/badge/React-19-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Supabase](https://img.shields.io/badge/Supabase-Latest-green)
![Tailwind](https://img.shields.io/badge/Tailwind-4.1.9-blue)

## 🎓 About

MCE Social is a secure, college-specific social platform that enables students to:
- Connect with fellow students across departments
- Share posts and engage through comments
- Build community through likes and interactions
- Maintain a safe environment with admin-moderated user approval

## ✨ Features

### 🔐 Authentication & Security
- **Secure Authentication** via Supabase Auth
- **Admin Approval System** - New users require admin approval before accessing the platform
- **Protected Routes** - Dashboard and features accessible only to approved users
- **Role-based Access** - Admin panel for user management

### 📱 Social Features
- **Create Posts** - Share thoughts, updates, and experiences
- **Like System** - Show appreciation for posts
- **Comments** - Engage in meaningful discussions
- **Real-time Updates** - Dynamic content updates

### 👥 User Management
- **Student Profiles** - Complete profile with student ID, department, year of study
- **Approval Workflow** - Pending → Approved/Rejected status flow
- **Admin Dashboard** - Manage pending user approvals

### 🎨 Modern UI/UX
- **Responsive Design** - Works seamlessly on all devices
- **Dark/Light Mode** support via next-themes
- **Modern Components** - Built with Radix UI primitives
- **Smooth Animations** - Enhanced user experience

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 15.2.4 with App Router
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4.1.9
- **UI Components**: Radix UI + Custom Components
- **Icons**: Lucide React
- **Themes**: next-themes

### Backend & Database
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Real-time**: Supabase Realtime
- **Storage**: Supabase Storage

### Development Tools
- **Package Manager**: npm/pnpm
- **Code Quality**: ESLint, TypeScript
- **Styling**: PostCSS, Autoprefixer

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or pnpm
- Supabase account

### 1. Clone and Install
```bash
git clone <repository-url>
cd social-media
npm install --legacy-peer-deps
```

### 2. Environment Setup
Create a `.env.local` file:
```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Get these values from your [Supabase Dashboard](https://supabase.com/dashboard) → Settings → API

### 3. Database Setup
Run the SQL scripts in order:
```sql
-- In your Supabase SQL Editor, run:
-- 1. scripts/001-create-tables.sql
-- 2. scripts/002-create-admin-function.sql  
-- 3. scripts/003-create-triggers.sql
```

### 4. Run Development Server
```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
├── app/                    # Next.js App Router
│   ├── auth/              # Authentication pages
│   │   ├── login/         # Login page
│   │   ├── sign-up/       # Registration page
│   │   └── pending-approval/ # Approval waiting page
│   ├── dashboard/         # Main app dashboard
│   ├── admin/            # Admin panel
│   └── api/              # API routes
│       ├── posts/        # Post CRUD operations
│       ├── comments/     # Comment operations
│       └── admin/        # Admin operations
├── components/           # Reusable components
│   ├── ui/              # Base UI components (Radix UI)
│   ├── dashboard/       # Dashboard-specific components
│   └── admin/           # Admin panel components
├── lib/                 # Utilities and configurations
│   └── supabase/        # Supabase client configs
├── scripts/             # Database setup scripts
└── styles/              # Global styles
```

## 🗄️ Database Schema

### Core Tables
- **profiles** - Extended user profiles with student information
- **posts** - User posts with content and metadata
- **comments** - Comments on posts
- **likes** - Like relationships between users and posts

### Key Features
- **Row Level Security (RLS)** enabled on all tables
- **Real-time subscriptions** for live updates
- **Automatic timestamps** with triggers
- **Approval workflow** with status tracking

## 🔧 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

## 🎯 User Journey

1. **Landing Page** - Introduction to MCE Social
2. **Sign Up** - Register with student details
3. **Pending Approval** - Wait for admin approval
4. **Dashboard Access** - Create posts, like, comment
5. **Community Building** - Connect with fellow students

## 👨‍💼 Admin Features

- **User Management** - Approve/reject pending users
- **Content Moderation** - Monitor posts and comments
- **Dashboard Analytics** - User engagement insights

## 🔐 Security Features

- **Authentication** via Supabase Auth
- **Row Level Security** on all database tables
- **Protected API routes** with user validation
- **Admin-only access** to management features
- **Input validation** with Zod schemas

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For issues related to:
- **Technical Problems**: Create an issue in the repository
- **Account Approval**: Contact your college admin
- **Feature Requests**: Submit via GitHub issues

## 📜 License

This project is built for educational purposes for Malnad College of Engineering.

---

**Built with ❤️ for MCE Students**

*Connect. Share. Grow Together.*