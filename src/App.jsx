import AppName from "./components/AppName";
import AddTODO from "./components/AddTODO";
import Item1 from "./components/Item1";
import Item2 from "./components/Item2";
import "./App.css";

function App() {
  return (
    <div className="background-color">
      <AppName></AppName>
      <AddTODO></AddTODO>
      <Item1></Item1>
      <Item2></Item2>
    </div>
  );
}

export default App;
