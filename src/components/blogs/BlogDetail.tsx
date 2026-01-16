import { useParams, useNavigate } from "react-router-dom";
import { useBlog } from "@/hooks/useBlogs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Calendar, Tag, ArrowLeft } from "lucide-react";

export const BlogDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { data: blog, isLoading, error } = useBlog(id || "");
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Skeleton className="h-10 w-32 mb-6" />
        <Skeleton className="h-96 w-full mb-6 rounded-lg" />
        <Skeleton className="h-8 w-3/4 mb-4" />
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-2/3" />
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-center min-h-[400px]">
          <h2 className="text-2xl font-bold text-destructive mb-4">
            Blog not found
          </h2>
          <p className="text-muted-foreground mb-4">
            {(error as Error)?.message || "The blog you're looking for doesn't exist"}
          </p>
          <Button onClick={() => navigate("/blogs")}>
            Back to Blogs
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Button
        variant="ghost"
        onClick={() => navigate("/blogs")}
        className="mb-6"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Blogs
      </Button>

      <Card>
        <div className="relative h-96 w-full overflow-hidden rounded-t-lg">
          <img
            src={blog.coverImage}
            alt={blog.title}
            className="w-full h-full object-cover"
          />
        </div>
        <CardHeader>
          <div className="flex flex-wrap gap-2 mb-4">
            {blog.category.map((cat) => (
              <span
                key={cat}
                className="inline-flex items-center gap-1 px-3 py-1 text-sm font-medium bg-secondary text-secondary-foreground rounded-md"
              >
                <Tag className="h-4 w-4" />
                {cat}
              </span>
            ))}
          </div>
          <CardTitle className="text-3xl mb-4">{blog.title}</CardTitle>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>
              {new Date(blog.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-lg text-muted-foreground mb-6">{blog.description}</p>
          <div className="prose prose-lg max-w-none">
            <p className="whitespace-pre-wrap leading-relaxed">{blog.content}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

