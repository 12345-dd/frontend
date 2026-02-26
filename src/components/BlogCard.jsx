import { Card, CardContent, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

const BlogCard = ({ blog }) => {
  const navigate = useNavigate();

  return (
    <Card
      sx={{ cursor: "pointer" }}
      onClick={() => navigate(`/blog/${blog.id}`)}
    >
      <CardContent>
        <Typography variant="h6">{blog.title}</Typography>

        <Typography variant="body2" color="text.secondary">
          {blog.content.substring(0, 100)}...
        </Typography>

        <Typography variant="caption">
          By {blog.author}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default BlogCard;