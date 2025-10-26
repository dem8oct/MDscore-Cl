# Madares Score - RTL Bilingual Dashboard Prototype

A comprehensive UI-only prototype for the **Madares Score** national school evaluation system. Features full Arabic/English support with RTL layout switching, role-based dashboards, evaluation workflows, and public scorecards.

## Features

### Core Functionality
- **Bilingual Support**: Full EN/AR language toggle with RTL layout for Arabic
- **Role-Based Views**: Switch between School Admin, Reviewer, Director, Committee, Appeals, and Public roles
- **Evaluation Workflow**: Multi-step wizard for school self-assessment across 3 domains
- **Dashboard Analytics**: National overview, operations management, committee workbench
- **Appeals System**: Track and manage evaluation disputes
- **Public Portal**: Search and view published school scorecards

### Technical Stack
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **React Router** for client-side routing
- **In-Memory State** using React Context (no backend required)
- **50 Mock Schools** with realistic data across 8 regions
- **120+ Indicators** across Compliance, Excellence, and Satisfaction domains

## Getting Started

### Prerequisites
- Node.js 16+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The application will open at `http://localhost:5173`

### Building for Production

```bash
npm run build
npm run preview
```

## Application Structure

### Main Routes

| Route | Description |
|-------|-------------|
| `/` | Redirects to National Dashboard |
| `/dashboard/national` | National overview with KPIs and school listings |
| `/dashboard/committee` | Indicators, weights, and approval management |
| `/dashboard/operations` | Evaluation request management and SLAs |
| `/school/:id` | Individual school score summary |
| `/evaluation/:reqId` | Multi-step self-assessment wizard |
| `/appeals` | Appeals committee view |
| `/public/schools` | Public portal with school search |

### Evaluation Domains

**1. Compliance (50%)** - ~40 indicators
- Policies & Regulations
- Administrative & Financial
- Health & Safety
- Academic & Educational
- Student Conduct & Discipline
- Corrective Actions

**2. Institutional Excellence (30%)** - ~36 indicators
- Teaching Quality
- Professional Development
- Facilities & Buildings
- Discipline & Behavior Management

**3. Beneficiary Satisfaction (20%)** - ~24 indicators
- Parent Satisfaction
- Student Satisfaction
- Teacher Satisfaction

### Mock Data

- **50 Schools**: Distributed across 8 regions (الرياض, مكة, المدينة المنورة, المنطقة الشرقية, عسير, تبوك, القصيم, حائل)
- **Varied Stages**: K-12, Elementary, Middle, High
- **Gender Models**: Boys, Girls, Mixed
- **Score Distribution**: Ranges from 65-97 with appropriate grade bands (A+ to F)
- **SLA Tracking**: Realistic due dates with overdue indicators

## Key Features

### Language & RTL Support
- Default language: **Arabic (AR)**
- Toggle between EN/AR in header
- Automatic RTL layout when Arabic is active
- All UI labels translated (buttons, navigation, statuses, etc.)

### Role Switcher
Use the "View as" dropdown to see different role perspectives:
- **School Admin**: Access evaluation wizard and school dashboard
- **Reviewer**: Review submitted evaluations
- **Director/Committee**: Manage indicators and approvals
- **Appeals**: Handle disputes and re-evaluations
- **Public**: Browse published scorecards

### Evaluation Workflow
1. Operations creates evaluation request
2. School completes self-assessment wizard
3. Ministry review and scoring
4. Optional: Return for correction → Resubmission
5. Director/Committee approval
6. Optional: Appeal process
7. Publish scorecard to public portal

### Scoring Engine
- Domain scores calculated from weighted indicators
- Overall score: `compliance×50% + excellence×30% + satisfaction×20%`
- Grade bands: A+ (97-100), A (93-96), B+ (89-92), B (85-88), C+ (81-84), C (77-80), D (65-76), F (<65)

## UI Components

### Common Components
- **KpiCard**: Statistical cards with icons
- **DataTable**: Sortable, paginated tables with filtering
- **StatusBadge**: Color-coded status indicators
- **GradeChip**: Grade display with appropriate colors
- **SlaPill**: SLA status with countdown/overdue indicators
- **Button**: Primary, secondary, danger, and ghost variants

### Layout Components
- **Header**: Language toggle, role switcher, demo button
- **Sidebar**: Navigation menu
- **Toast**: Success/error notifications
- **Layout**: Wrapper with header, sidebar, and content area

## Limitations (UI-Only Prototype)

This is a **demonstration prototype** with the following limitations:

- ❌ No authentication or user management
- ❌ No backend API or database
- ❌ No file uploads (evidence attachment is simulated)
- ❌ No external integrations
- ❌ Data resets on page refresh (in-memory only)
- ❌ No email notifications
- ❌ No real calculation engine (scores are pre-generated)
- ❌ Simplified evaluation forms (full implementation would have ~120 form fields)

## Interactions Implemented

- ✅ Create evaluation requests
- ✅ Navigate evaluation wizard with save draft
- ✅ Submit evaluations
- ✅ View school dashboards
- ✅ Filter and sort data tables
- ✅ Search public portal
- ✅ View scorecard modals
- ✅ Language switching with RTL support
- ✅ Role-based view switching
- ✅ Toast notifications
- ✅ Pagination
- ✅ SLA status tracking

## Future Enhancements

For a production-ready system, consider:

1. **Backend Integration**
   - RESTful API or GraphQL
   - Database (PostgreSQL, MongoDB)
   - Authentication & authorization
   - File storage for evidence documents

2. **Advanced Features**
   - Real-time collaboration
   - Email notifications
   - PDF report generation
   - Advanced analytics and charts
   - Audit logging
   - Data export (Excel, CSV)

3. **Enhanced Forms**
   - Dynamic form builder
   - Conditional logic
   - Auto-save
   - Field validation
   - File upload with preview

4. **Mobile Optimization**
   - Responsive design improvements
   - Native mobile apps
   - Offline support

## Project Structure

```
src/
├── components/
│   ├── common/          # Reusable UI components
│   └── layout/          # Layout components
├── contexts/            # React Context providers
├── data/               # Mock data and translations
├── pages/              # Page components
│   ├── dashboard/
│   ├── school/
│   ├── evaluation/
│   ├── appeals/
│   └── public/
├── types/              # TypeScript type definitions
└── utils/              # Utility functions
```

## License

Educational/demonstration purposes only.

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**

Default Language: **Arabic (عربي)**
RTL Support: **Full**
Mock Schools: **50**
Indicators: **120+**
Domains: **3** (الامتثال، التميز المؤسسي، رضا المستفيدين)
