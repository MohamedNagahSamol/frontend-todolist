import "./App.css";
import TodoList from "./components/TodoList.jsx";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { todoscontext } from "./context/todoscontext.jsx";
import { useState } from "react";

const theme = createTheme({
  typography: {
    fontFamily: ["A", "B", "C", "D", "E", "F", "G", "H"],
  },
  palette: {
    primary: {
      main: "#004d40",
    },
  },
});

function App() {
  const [todos, settodos] = useState([]);
  return (
    <ThemeProvider theme={theme}>
      <todoscontext.Provider value={{ todos, settodos }}>
        <div
          className="App"
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100vh",
            backgroundColor: "black",
          }}
        >
          <TodoList />
        </div>
      </todoscontext.Provider>
    </ThemeProvider>
  );
}

export default App;
