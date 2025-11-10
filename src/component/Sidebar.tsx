const Sidebar = () => {
  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-300">
        <h2 className="text-lg font-semibold">Notes </h2>
      </div>
      <div className="p-4">
        <button className="w-full bg-blue-600 rounded-md py-2 text-sm hover:bg-blue-700 text-white transition">
          + Add Note
        </button>
      </div>
      {/* Notes List */}
      <div className="px-4 overflow-auto flex-1 ">
        <ul className="space-y-2">
          <li className="p-2 rounded-md bg-gray-200 cursor-pointer">
            First Note
          </li>
          <li className="p-2 rounded-md bg-gray-200 cursor-pointer">
            Second Note
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
