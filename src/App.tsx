import "./App.less";
import HeatMap from "./pages/HeatMap";

export type ActiveTab = {
  index: string;
  metric: string;
};
function App() {
  return (
    <div className="app">
      <h1 className="title">Treemap Example</h1>
      <div className="container">
        <HeatMap />
      </div>
    </div>
  );
}

export default App;
