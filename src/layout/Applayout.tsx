import Editor from "../component/Editor";
import Sidebar from "../component/Sidebar";

const Applayout = () => {
  return (
    <div className="h-screen flex overflow-hidden">
      {/* Left Sidebar */}
      <div className="w-64 border-r border-gray-300 bg-white">
        <Sidebar />
      </div>

      {/* Right Editor Panel */}
      <div className="flex-1 bg-gray-50">
        <Editor />
      </div>
    </div>
  );
};

export default Applayout;
