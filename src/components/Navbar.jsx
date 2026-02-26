import { AppBar, Toolbar, Typography, Button, Container } from "@mui/material";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <AppBar position="static" color="transparent" elevation={1}>
      <Container>
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography
            variant="h5"
            sx={{ cursor: "pointer", fontWeight: "bold" }}
            onClick={() => navigate("/")}
          >
            Inkwell
          </Typography>


          <Button
            variant="contained"
            color="primary"
            onClick={() => navigate("/create")}
           >
            WRITE
          </Button>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;