import Home from "../components/Home";
import Navbar from "../components/Navbar";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navbar />
      <div className="pt-16">
        <Home username="Najmi" />
      </div>
    </div>
  );
}
