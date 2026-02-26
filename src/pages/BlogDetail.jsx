import { Container, Typography, Button, Stack } from "@mui/material";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getBlog, deleteBlog } from "../services/api";

const BlogDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [blog, setBlog] = useState(null);

  useEffect(() => {
    fetchBlog();
  }, []);

  const fetchBlog = async () => {
    const res = await getBlog(id);
    setBlog(res.data);
  };

  const handleDelete = async () => {
    await deleteBlog(id);
    navigate("/");
  };

  const handleEdit = () => {
    navigate(`/edit/${id}`);
  };

  if (!blog) return <p>Loading...</p>;

  return (
    <Container maxWidth="md" sx={{ mt: 6 }}>

      <Button
        variant="contained"
        sx={{ mb: 2 }}
        onClick={() => navigate("/")}
        >
          &#8592; Back to Home
      </Button>
      
      <Typography
        variant="h3"
        sx={{
          fontWeight: 600,
          mb: 2,
          lineHeight: 1.3,
        }}
      >
        {blog.title}
      </Typography>

      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ mb: 4 }}
      >
        {blog.author} •{" "}
        {new Date(blog.created_at).toDateString()}
      </Typography>

      <Typography
        sx={{
          fontSize: "18px",
          lineHeight: 1.8,
          whiteSpace: "pre-line",
          color: "#333",
        }}
      >
        {blog.content}
      </Typography>

      <Stack direction="row" spacing={2} sx={{ mt: 5 }}>
        <Button
          variant="contained"
          onClick={handleEdit}
        >
          Edit
        </Button>

        <Button
          variant="outlined"
          color="error"
          onClick={handleDelete}
        >
          Delete
        </Button>
      </Stack>
    </Container>
  );
};

export default BlogDetail;