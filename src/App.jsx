import { ThemeProvider } from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Content from "./components/Content";

function App() {
  return (
    <ThemeProvider>
      <div className="app-layout">
        <Navbar />
        <div className="main-section">
          <Sidebar />
          <Content />
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App;