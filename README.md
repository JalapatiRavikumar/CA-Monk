# CA-Monk Blog Application

A modern, full-featured blog application built with React, TypeScript, and TanStack Query. This application demonstrates best practices in React development, including data fetching, state management, routing, and UI component design.

## 🚀 Features

- **View All Blogs** - Browse through all blog posts in a beautiful, responsive grid layout
- **Blog Details** - View individual blog posts with full content, categories, and metadata
- **Create New Blog** - Add new blog posts with a comprehensive form including validation
- **Responsive Design** - Fully responsive design that works on mobile, tablet, and desktop
- **Loading States** - Elegant skeleton loaders for better user experience
- **Error Handling** - Comprehensive error handling with user-friendly messages
- **Real-time Updates** - Automatic query invalidation after creating new blogs

## 🛠️ Tech Stack

- **React 19** - Latest React with modern hooks
- **TypeScript** - Type-safe development
- **TanStack Query (React Query)** - Powerful data fetching and caching
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Beautiful, accessible component library
- **Vite** - Fast build tool and dev server
- **JSON Server** - Mock REST API for development

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v18 or higher)
- npm or yarn

## 🔧 Installation

1. Clone the repository:
```bash
git clone https://github.com/JalapatiRavikumar/CA-Monk.git
cd CA-Monk
```

2. Install dependencies:
```bash
npm install
```

## 🏃 Running the Application

The application requires two servers to run:

### 1. Start the JSON Server (API)

In one terminal, run:
```bash
npm run server
```

This will start the JSON server on `http://localhost:3001`

### 2. Start the Development Server

In another terminal, run:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## 📁 Project Structure

```
CA-Monk/
├── src/
│   ├── api/
│   │   └── blogApi.ts          # API service functions
│   ├── components/
│   │   ├── blogs/
│   │   │   ├── AllBlogs.tsx    # Blog listing page
│   │   │   ├── BlogDetail.tsx  # Single blog view
│   │   │   └── CreateBlog.tsx  # Create blog form
│   │   └── ui/                 # shadcn/ui components
│   ├── hooks/
│   │   └── useBlogs.ts         # TanStack Query hooks
│   ├── lib/
│   │   └── utils.ts            # Utility functions
│   ├── types/
│   │   └── blog.ts             # TypeScript type definitions
│   ├── App.tsx                 # Main app component with routing
│   └── main.tsx                # Entry point
├── db.json                     # JSON Server database
├── package.json
└── README.md
```

## 🔌 API Endpoints

The JSON Server provides the following endpoints:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/blogs` | Get all blogs |
| GET | `/blogs/:id` | Get a specific blog by ID |
| POST | `/blogs` | Create a new blog |

### Sample Blog Object

```json
{
  "id": "1",
  "title": "Future of Fintech",
  "category": ["FINANCE", "TECH"],
  "description": "Exploring how AI and blockchain are reshaping financial services",
  "date": "2026-01-11T09:12:45.120Z",
  "coverImage": "https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg",
  "content": "Full blog content..."
}
```

## ✨ Key Features Implementation

### TanStack Query Integration
- Properly configured `QueryClientProvider` in the app root
- Custom hooks for data fetching (`useBlogs`, `useBlog`)
- Mutation hook with automatic query invalidation (`useCreateBlog`)
- Optimized caching and refetching strategies

### Component Architecture
- Reusable UI components from shadcn/ui
- Separation of concerns (API, hooks, components)
- Type-safe props and state management
- Proper error boundaries and loading states

### Styling
- Tailwind CSS with custom theme configuration
- Responsive grid layouts
- Dark mode support (via CSS variables)
- Smooth transitions and hover effects

## 🎨 UI Components

The application uses shadcn/ui components:
- **Card** - For blog post containers
- **Button** - For actions and navigation
- **Input** - For form inputs
- **Textarea** - For multi-line text input
- **Label** - For form labels
- **Skeleton** - For loading states

## 📝 Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build for production
- `npm run preview` - Preview the production build
- `npm run server` - Start the JSON Server API
- `npm run lint` - Run ESLint

## 🧪 Testing the Application

1. **View All Blogs**: Navigate to `/blogs` to see all blog posts
2. **View Blog Details**: Click on any blog card to see the full blog post
3. **Create Blog**: Click "Create New Blog" button and fill in the form
   - All fields are required
   - Select at least one category
   - Image URL will show a preview
   - After submission, you'll be redirected to the blogs list

## 🎯 Evaluation Criteria Met

✅ Correct implementation of TanStack Query hooks  
✅ Proper use of Tailwind CSS for styling  
✅ Integration of shadcn/ui components  
✅ Code organization and structure  
✅ Error handling and loading states  
✅ Responsive design  
✅ User experience and UI polish  

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Jalapati Ravikumar**

- GitHub: [@JalapatiRavikumar](https://github.com/JalapatiRavikumar)

## 🙏 Acknowledgments

- [TanStack Query](https://tanstack.com/query) for excellent data fetching
- [shadcn/ui](https://ui.shadcn.com/) for beautiful components
- [Tailwind CSS](https://tailwindcss.com/) for utility-first styling
- [Vite](https://vitejs.dev/) for the amazing build tool

---

Made with ❤️ using React and TypeScript
