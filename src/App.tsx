import { BrowserRouter, Routes, Route } from "react-router-dom";
import GroupStage from "./pages/GroupStage";
import Knockouts from "./pages/KnockoutStage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<GroupStage />} />
        <Route path="/knockout" element={<Knockouts />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;