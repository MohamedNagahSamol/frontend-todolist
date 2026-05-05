import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import { useState } from "react";
export default function Add({ fun }) {
  const [titleinput, settitleinput] = useState("");
  return (
    <Box sx={{ marginTop: 2 }}>
      <Grid container spacing={2}>
        <Grid size={8}>
          <TextField
            id="outlined-basic"
            label="Enter Title Todo"
            variant="outlined"
            sx={{ width: "100%" }}
            value={titleinput}
            onChange={(e) => {
              settitleinput(e.target.value);
            }}
          />
        </Grid>
        <Grid size={4}>
          <Button
            variant="contained"
            onClick={() => {
              fun(titleinput);
              settitleinput("");
            }}
             disabled={titleinput.length<1?true:false}
            size="large"
            sx={{ width: "100%", height: "100%" }}
          >
            Add
          </Button>
        </Grid>
      </Grid>
    </Box>
  );
}
