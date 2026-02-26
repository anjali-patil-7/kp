# ApexAI CRM Studio

## Overview
ApexAI CRM is a modern, AI-first Customer Relationship Management platform designed to supercharge sales teams. It leverages intelligent automation and data insights to help teams manage leads, track deals, and optimize performance.

## Key Features

### 🚀 Lead Management
- **Smart Scoring**: AI-driven lead scoring (Hot, Warm, Cold) based on engagement and firmographic data.
- **Enrichment**: Automatic data enrichment with industry, company size, and social profiles.
- **Activity Tracking**: Comprehensive timeline of interactions (emails, calls, meetings).

### 📊 Pipeline & Deals
- **Visual Pipeline**: Drag-and-drop Kanban board for managing deal stages.
- **Deal Insights**: Probability scoring and value tracking for accurate forecasting.
- **Stage Management**: Customizable stages from Prospecting to Closed-Won.

### 🤖 AI-Powered Automation
- **Smart Workflows**: Automate follow-ups, lead assignment, and status updates.
- **Anomaly Detection**: Real-time alerts for unusual activities or performance dips.
- **Action Suggestions**: AI-recommended next steps for every lead and deal.

### 📝 Task & Activity Tracking
- **Intelligent Task List**: Prioritized tasks based on deal value and urgency.
- **Activity Logging**: Automated logging of system and user actions.
- **Attendance**: Team availability and performance tracking.

## Technology Stack
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: Custom Auth Context (Mocked for Dev)
- **State Management**: React Hooks & Context API
- **Icons**: Lucide React
- **Charts**: Recharts
- **Date Handling**: date-fns

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Open Browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure
- `src/app`: Main application routes and layouts.
- `src/components`: feature-specific UI components (dashboard, leads, etc.).
- `src/lib`: Utilities, types, and mock data configuration.
- `src/contexts`: Application state providers (Auth, Theme).
