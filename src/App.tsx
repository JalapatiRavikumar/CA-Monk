import { Routes, Route, Navigate } from "react-router-dom";
import { AllBlogs } from "./components/blogs/AllBlogs";
import { BlogDetail } from "./components/blogs/BlogDetail";
import { CreateBlog } from "./components/blogs/CreateBlog";

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Routes>
        <Route path="/" element={<Navigate to="/blogs" replace />} />
        <Route path="/blogs" element={<AllBlogs />} />
        <Route path="/blogs/new" element={<CreateBlog />} />
        <Route path="/blogs/:id" element={<BlogDetail />} />
      </Routes>
    </div>
  );
}

export default App;
