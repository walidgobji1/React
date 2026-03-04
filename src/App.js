import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavigationBar from "./components/NavigationBar";
import Events from "./components/Events";
import EventDetails from "./components/EventDetails";
import AddEvent from "./components/AddEvent";
import UpdateEvent from "./components/UpdateEvent";

function App() {
  return (
    <BrowserRouter>
      <div style={{ minHeight: "100vh", backgroundColor: "#f0f2f5", fontFamily: "Arial, sans-serif" }}>
        <NavigationBar />
        <Routes>
          <Route path="/" element={<Events />} />
          <Route path="/event/:id" element={<EventDetails />} />
          <Route path="/add" element={<AddEvent />} />
          <Route path="/update/:id" element={<UpdateEvent />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
