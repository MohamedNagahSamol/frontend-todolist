import Container from "@mui/material/Container";
import { useState, useContext, useEffect, useMemo } from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Add from "./Add.jsx";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Todo from "./Todo";
import { todoscontext } from "../context/todoscontext.jsx";
import { v4 as uuidv4 } from "uuid";

export default function TodoList() {
  useEffect(() => {
    const storg = JSON.parse(localStorage.getItem("todos"));
    if (!storg) {
      settodos([]);
    } else {
      settodos(storg);
    }
  }, []);

  const { todos, settodos } = useContext(todoscontext);
  const [alignment, setAlignment] = useState("left");

  const completed = useMemo(() => {
    return todos.filter(
      (t) => {
        return t.iscompleted;
      },
      [todos],
    );
  });
  const notcompleted = useMemo(() => {
    return todos.filter(
      (t) => {
        return !t.iscompleted;
      },
      [todos],
    );
  });
  let todoRender = todos;
  if (alignment === "center") {
    todoRender = notcompleted;
  } else if (alignment === "right") todoRender = completed;

  const handleAlignment = (e) => {
    setAlignment(e.target.value);
  };
  const handelAdd = (TODO) => {
    const newtodo = {
      id: uuidv4(),
      title: TODO,
      body: "",
      iscompleted: false,
    };

    const up = [...todos, newtodo];
    settodos(up);
    localStorage.setItem("todos", JSON.stringify(up));
  };
  let todolist = todoRender.map((t) => {
    return <Todo todo={t} key={t.id} />;
  });
  return (
    <>
      <Container maxWidth="sm">
        <Card sx={{ minWidth: 275, maxHeight: "89vh", overflow: "scroll" }}>
          <CardContent>
            <Typography variant="h4" sx={{ textAlign: "center" }}>
              TodoList
            </Typography>
            <Divider style={{ border: "1px solid " }} />
            {/* button group this todos */}
            <ToggleButtonGroup
              value={alignment}
              exclusive
              style={{
                marginTop: "20px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                color: "primary",
              }}
              onChange={handleAlignment}
              aria-label="text alignment"
            >
              <ToggleButton value="left" aria-label="left aligned">
                All
              </ToggleButton>
              <ToggleButton value="center" aria-label="centered">
                Not Completed
              </ToggleButton>
              <ToggleButton value="right" aria-label="right aligned">
                completed
              </ToggleButton>
            </ToggleButtonGroup>
            {/* start todos */}
            {todolist}
            {/* end todos */}
            {/* add component */}
            <Add fun={handelAdd} />
          </CardContent>
        </Card>
      </Container>
    </>
  );
}
