import { Container, TextField, Button, Typography, Box } from "@mui/material";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useParams, useNavigate } from "react-router-dom";
import { getBlog, updateBlog } from "../services/api";

const EditBlog = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { register, handleSubmit, setValue } = useForm();

  useEffect(() => {
    loadBlog();
  }, []);

  const loadBlog = async () => {
    const res = await getBlog(id);

    setValue("title", res.data.title);
    setValue("author", res.data.author);
    setValue("content", res.data.content);
  };

  const onSubmit = async (data) => {
    await updateBlog(id, data);
    navigate(`/blog/${id}`);
  };

  return (
    <Container maxWidth="md" sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom>
        Edit Blog
      </Typography>

      <Box component="form" onSubmit={handleSubmit(onSubmit)}>
        <TextField
          label="Title"
          fullWidth
          margin="normal"
          {...register("title")}
        />

        <TextField
          label="Author"
          fullWidth
          margin="normal"
          {...register("author")}
        />

        <TextField
          label="Content"
          fullWidth
          multiline
          rows={8}
          margin="normal"
          {...register("content")}
        />

        <Button
          type="submit"
          variant="contained"
          sx={{ mt: 2 }}
        >
          Update
        </Button>
      </Box>
    </Container>
  );
};

export default EditBlog;