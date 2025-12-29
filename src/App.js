import logo from "./logo.svg";
import "./App.css";
import { useDispatch, useSelector } from "react-redux";

function App() {
  const count = useSelector((state) => state.counter.count);
  const dispatch = useDispatch();

  return (
    <div className="App">
      Count - {count}
      <br />
      <button onClick={() => dispatch({ type: "INC" })}>Increment</button>&nbsp;
      <button onClick={() => dispatch({ type: "DESC" })}>Decrement</button>
    </div>
  );
}

export default App;
