# ChargeFlow - User TODOs Manager

A modern, responsive React application for managing user TODO lists with advanced filtering capabilities. Built with React 19, TypeScript, and TailwindCSS.

## 🚀 Features

- **User Management**: Browse and select from a list of users
- **TODO Display**: View user-specific TODO lists with completion status
- **Advanced Filtering**: Hide/show completed TODOs with URL-based state persistence
- **Responsive Design**: Mobile-first approach with modern UI components
- **Real-time State**: Powered by TanStack Query for efficient data fetching
- **URL-based Navigation**: Shareable links with filter states preserved

## 🛠️ Tech Stack

- **Framework**: React 19.1.1 with TypeScript
- **Build Tool**: Vite 7.1.7 with HMR
- **Styling**: TailwindCSS 4.1.14 with custom design system
- **State Management**: TanStack Query for server state
- **Routing**: React Router DOM 7.9.4
- **Icons**: Lucide React
- **UI Components**: Custom components with Radix UI primitives

## 📦 Installation

```bash
# Clone the repository
git clone <repository-url>
cd chargeflow

# Install dependencies
npm install

# Start development server
npm run dev
```

## 🔧 Available Scripts

```bash
# Development
npm run dev          # Start development server at http://localhost:5173

# Production
npm run build        # Build for production
npm run preview      # Preview production build

# Code Quality
npm run lint         # Run ESLint
```

## 🏗️ Project Structure

```
src/
├── components/          # UI Components
│   ├── UserCard.tsx     # Individual user display card
│   ├── TodoList.tsx     # TODO container with loading states
│   ├── TodoItem.tsx     # Individual TODO item display
│   ├── FilterCheckbox.tsx # Filter toggle component
│   └── ui/              # Reusable UI components (Radix UI)
├── hooks/               # Custom React hooks
│   └── useSessionStorage.ts # Session storage management (unused)
├── services/            # API layer
│   └── api.ts          # JSONPlaceholder API integration
├── types/              # TypeScript type definitions
│   └── index.ts        # User & TODO interfaces
├── lib/                # Utility functions
│   └── utils.ts        # TailwindCSS class utilities
└── App.tsx             # Main application component
```

## 🎯 Key Features

### User List Display
- Fetches users from JSONPlaceholder API on page load
- Displays user cards with username, name, and "Show TODOs" button
- Visual selection highlighting with blue border and ring effect

### TODO Management
- Fetches user-specific TODOs when a user is selected
- Displays TODOs with checkboxes and titles
- Visual differentiation between completed and incomplete items
- Loading states and empty state handling

### Advanced Filtering
- "Hide completed" filter with checkbox and label
- Filter state managed via URL parameters (`?hideCompleted=true`)
- Automatic filter reset when switching users
- State persistence across page refreshes and shareable URLs

### Responsive Design
- Mobile-first approach with TailwindCSS
- 3-column grid layout on large screens
- Hover effects and smooth transitions
- Accessible design patterns

## 🔗 API Integration

The application integrates with [JSONPlaceholder](https://jsonplaceholder.typicode.com/) API:

- **Users**: `GET /users` - Fetch all users
- **TODOs**: `GET /todos?userId={id}` - Fetch user-specific TODOs

## 🎨 Design System

- **Colors**: Custom color palette with CSS variables
- **Typography**: Responsive text scales with proper line heights
- **Spacing**: Consistent spacing system using CSS custom properties
- **Components**: Reusable UI components with variant support

## 🚦 URL Structure

- `/` - Home page with user list
- `/user/:userId` - User-specific TODO view
- `/user/:userId?hideCompleted=true` - User view with completed TODOs hidden

## 🔄 State Management

- **Server State**: TanStack Query with 5-minute stale time
- **URL State**: React Router for user selection and filter state
- **Component State**: React hooks for local UI state

## 📱 Browser Support

- Modern browsers supporting ES2022+
- Mobile and desktop responsive design
- Accessible keyboard navigation

## 🧪 Development

The project follows modern React best practices:

- **TypeScript**: Full type safety with strict configuration
- **ESLint**: Code quality and consistency
- **Component Architecture**: Modular, reusable components
- **Custom Hooks**: Encapsulated logic for reusability
- **Error Handling**: Proper loading and error states
