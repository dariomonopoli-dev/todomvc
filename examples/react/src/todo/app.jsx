import { useEffect, useReducer, useState } from "react";
import { Header } from "./components/header";
import { Main } from "./components/main";
import { Footer } from "./components/footer";

import { todoReducer } from "./reducer";

import "./app.css";

export function App() {
    const [todos, dispatch] = useReducer(todoReducer, []);
    const [dark, setDark] = useState(() => localStorage.getItem("todos-react-dark") === "true");

    useEffect(() => {
        document.body.classList.toggle("dark", dark);
        localStorage.setItem("todos-react-dark", dark);
    }, [dark]);

    return (
        <>
            <button className="theme-toggle" onClick={() => setDark(!dark)}>
                {dark ? "Light mode" : "Dark mode"}
            </button>
            <Header dispatch={dispatch} />
            <Main todos={todos} dispatch={dispatch} />
            <Footer todos={todos} dispatch={dispatch} />
        </>
    );
}
