import { Container, Typography, Grid } from "@mui/material";
import { useEffect, useState } from "react";
import { getBlogs } from "../services/api";
import BlogCard from "../components/BlogCard";

const Home = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    const res = await getBlogs();
    setBlogs(res.data);
  };

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom>
        Blogs
      </Typography>

      <Grid container spacing={3}>
        {blogs.map((blog) => (
          <Grid item xs={12} md={6} key={blog.id}>
            <BlogCard blog={blog} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Home;