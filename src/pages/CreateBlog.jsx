import { Container, TextField, Typography, Button, Paper, Box } from "@mui/material";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { createBlog, generatedAI } from "../services/api";
import AISuggestions from "../components/AISuggestions";
import { useNavigate } from "react-router-dom";

const CreateBlog = () => {
  const { register, handleSubmit, watch, setValue } = useForm();

  const [topics, setTopics] = useState([]);
  const [intros, setIntros] = useState([]);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      await createBlog(data);
      alert("Blog Published!");
      navigate("/");
    } catch (err) {
      alert("Failed to publish");
    }
  };

  const generateAI = async () => {
    const data = watch();

    if (!data.title && !data.content) {
      alert("Enter title or content first");
      return;
    }

    try {
      setLoading(true);

      const res = await generatedAI(
        {
          title: data.title || "",
          content: data.content || "",
        }
      );

      setTopics(res.data.topics || []);
      setIntros(res.data.intros || []);
    } catch (err) {
      console.error(err);
      alert("AI failed");
    } finally {
      setLoading(false);
    }
  };

  const handleUseIntro = (text) => {
    const current = watch("content") || "";
    setValue("content", current + "\n\n" + text);
  };

  const handleUseTopic = (text) => {
    setValue("title", text);
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 5 }}>
      <Typography variant="h4" fontWeight="bold">
        Start Writing
      </Typography>

      <Box
        sx={{
          display: "flex",
          gap: 4,
          mt: 2,
          flexDirection: { xs: "column", md: "row" },
          alignItems: "flex-start",
        }}
      >
        <Box sx={{ flex: 1 }}>
          <Paper sx={{ p: 4, borderRadius: 2 }}>
            <form onSubmit={handleSubmit(onSubmit)}>
              <TextField
                fullWidth
                label="Title"
                variant="standard"
                {...register("title")}
              />

              <TextField
                fullWidth
                label="Author"
                variant="standard"
                sx={{ mt: 2 }}
                {...register("author")}
              />

              <TextField
                fullWidth
                multiline
                rows={12}
                placeholder="Start writing..."
                sx={{ mt: 3 }}
                {...register("content")}
              />

              <Button
                type="submit"
                variant="contained"
                sx={{ mt: 3 }}
              >
                PUBLISH
              </Button>
            </form>
          </Paper>
        </Box>

        <Box
          sx={{
            width: { xs: "100%", md: "350px" },
            flexShrink: 0,
          }}
        >
          <AISuggestions
            topics={topics}
            intros={intros}
            loading={loading}
            onGenerate={generateAI}
            onUseTopic={handleUseTopic}
            onUseIntro={handleUseIntro}
          />
        </Box>
      </Box>
    </Container>
  );
};

export default CreateBlog;