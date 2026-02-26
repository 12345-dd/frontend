import { Paper, Typography, Button, Divider, CircularProgress, Box } from "@mui/material";

const AISuggestions = ({
  topics = [],
  intros = [],
  loading,
  onGenerate,
  onUseTopic,
  onUseIntro,
}) => {
  return (
    <Paper sx={{p: 3,borderRadius: 2,position: "sticky",top: 100,maxHeight: "80vh",overflowY: "auto"}}>
      <Typography variant="h6" fontWeight="bold">
        AI Suggestions
      </Typography>

      <Button
        fullWidth
        variant="contained"
        sx={{mt: 2,mb: 2}}
        onClick={onGenerate}
        disabled={loading}
      >
        {loading ? <CircularProgress size={20} /> : "GENERATE"}
      </Button>

      <Typography variant="subtitle1">Topics</Typography>
      <Divider sx={{ mb: 1 }} />

      {topics.length === 0 && (
        <Typography variant="body2" color="text.secondary">
          No topics yet
        </Typography>
      )}

      {topics.map((topic, i) => (
        <Box key={i} sx={{ mb: 1 }}>
          <Typography variant="body2">{topic}</Typography>
          <Button
            variant="contained"
            size="small"
            onClick={() => onUseTopic(topic)}
          >
            Use
          </Button>
        </Box>
      ))}

      <Typography variant="subtitle1" sx={{ mt: 2 }}>
        Intro Ideas
      </Typography>
      <Divider sx={{ mb: 1 }} />

      {intros.length === 0 && (
        <Typography variant="body2" color="text.secondary">
          No intro yet
        </Typography>
      )}

      {intros.map((intro, i) => (
        <Box key={i} sx={{ mb: 1 }}>
          <Typography variant="body2">{intro}</Typography>
          <Button
            variant="contained"
            size="small"
            onClick={() => onUseIntro(intro)}
          >
            Use
          </Button>
        </Box>
      ))}
    </Paper>
  );
};

export default AISuggestions;