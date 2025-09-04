import "./App.css";
import FeatureTab from "./components/featureTab/featureTab";

function App() {
  return (
    <div className="flex flex-col items-center justify-start min-h-screen w-screen pt-10">
      <h1 className="text-4xl font-bold text-center bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
        New Features of React 19
      </h1>
      <div className="w-full mt-10 flex justify-center">
        <FeatureTab />
      </div>
    </div>
  );
}

export default App;
