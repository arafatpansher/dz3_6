import ReduxTodo from "./components/ReduxTodo";
import ZustandTodo from "./components/ZustandTodo";
import ApiUsers from "./components/ApiUsers";

export default function App() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Todo Lists (Redux / Zustand / API)</h1>

      <section>
        <h2>Redux Toolkit</h2>
        <ReduxTodo />
      </section>

      <hr />

      <section>
        <h2>Zustand</h2>
        <ZustandTodo />
      </section>

      <hr />

      <section>
        <h2>API (JSONPlaceholder)</h2>
        <ApiUsers />
      </section>
    </div>
  );
}
