import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import CheckIcon from "@mui/icons-material/Check";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import IconButton from "@mui/material/IconButton";
import { useContext, useState } from "react";
import { todoscontext } from "../context/todoscontext.jsx";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import TextField from "@mui/material/TextField";
export default function Todo({ todo }) {
  const { todos, settodos } = useContext(todoscontext);
  const [open, setOpen] = useState(false);
  const [openupdate, setOpenupdate] = useState(false);
  const [updatetask, setupdatedtask] = useState({
    title: todo.title,
    body: todo.body,
  });

  const handleClose = () => {
    setOpen(!open);
  };
  const handleCloseupdate = () => {
    setOpenupdate(!openupdate);
  };
  const handeldelete = () => {
    const updated = todos.filter((t) => {
      if (t.id === todo.id) {
        return false;
      } else {
        return true;
      }
    });
    settodos(updated);
    localStorage.setItem("todos", JSON.stringify(updated));
  };

  const handelcheck = (id) => {
    const thistodo = todos.map((t) => {
      if (t.id === id) {
        t.iscompleted = !t.iscompleted;
        return t;
      } else {
        return t;
      }
    });
    settodos(thistodo);
    localStorage.setItem("todos", JSON.stringify(thistodo));
  };
  const handleSubmit = () => {
    const updated = todos.map((t) => {
      if (t.id === todo.id) {
        return { ...t, title: updatetask.title, body: updatetask.body };
      } else {
        return t;
      }
    });
    settodos(updated);
    localStorage.setItem("todos", JSON.stringify(updated));
    handleCloseupdate();
  };

  return (
    <>
      {/* dilog */}
      <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        role="alertdialog"
      >
        <DialogTitle id="alert-dialog-title">
          Are you sure you want to delete this task?
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            Can't you undo the deletion of the task?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} autoFocus>
            Close
          </Button>
          <Button
            onClick={() => {
              handleClose();
              handeldelete();
            }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
      {/* === dilog === */}
      {/*  */}
      <Dialog open={openupdate} onClose={handleCloseupdate}>
        <DialogTitle>change</DialogTitle>
        <DialogContent>
          <DialogContentText>
            inter update title task and body task
          </DialogContentText>
          <form onSubmit={handleSubmit} id="subscription-form">
            <TextField
              autoFocus
              required
              margin="dense"
              id="title"
              name="title"
              label="title task"
              type="text"
              fullWidth
              variant="standard"
              value={updatetask.title}
              onChange={(e) => {
                setupdatedtask({ ...updatetask, title: e.target.value });
              }}
            />
            <TextField
              required
              margin="dense"
              id="body"
              name="body"
              label="body task"
              type="text"
              fullWidth
              variant="standard"
              value={updatetask.body}
              onChange={(e) => {
                setupdatedtask({ ...updatetask, body: e.target.value });
              }}
            />
          </form>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => handleCloseupdate()}>Cancel</Button>
          <Button onClick={() => handleSubmit()} form="subscription-form">
            Comfarm
          </Button>
        </DialogActions>
      </Dialog>
      {/*  */}
      <Card
        className="card"
        sx={{
          minWidth: 275,
          backgroundColor: "blue",
          color: "white",
          marginTop: 2,
          borderRadius: "7px",
        }}
      >
        <CardContent>
          <Grid container spacing={2}>
            <Grid size={8}>
              {/* body todo */}
              <Typography
                variant="h5"
                style={{
                  textDecoration: todo.iscompleted ? "line-through" : "none",
                }}
              >
                {todo.title}
              </Typography>
              <Typography
                variant="h6"
                style={{
                  textDecoration: todo.iscompleted ? "line-through" : "none",
                }}
              >
                {todo.body}
              </Typography>
            </Grid>
            <Grid
              size={4}
              sx={{
                display: "flex",
                justifyContent: "space-around",
                alignItems: "center",
              }}
            >
              {/* start button icon */}
              <IconButton
                className="iconbutton"
                aria-label="Check"
                style={{
                  color: todo.iscompleted ? "white" : "#8bc334",
                  backgroundColor: todo.iscompleted ? "#8bc334" : "white",
                  border: "2px #8bc334 solid",
                }}
                onClick={() => {
                  handelcheck(todo.id);
                }}
              >
                <CheckIcon />
              </IconButton>
              <IconButton
                className="iconbutton"
                aria-label="edit"
                style={{
                  color: "#1769aa",
                  backgroundColor: "white",
                  border: "2px #1769aa solid",
                }}
                onClick={() => {
                  handleCloseupdate();
                }}
              >
                <EditIcon />
              </IconButton>
              <IconButton
                className="iconbutton"
                aria-label="delete"
                style={{
                  color: "#f44336",
                  backgroundColor: "white",
                  border: "2px #f44336 solid",
                }}
                onClick={() => {
                  handleClose();
                }}
              >
                <DeleteIcon />
              </IconButton>
              {/* end button icon */}
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  );
}
