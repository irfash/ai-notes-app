const Editor = () => {
  return (
    <div className="h-full flex flex-col p-6">
      <input
        placeholder="Input"
        type="text"
        className="text-2xl font-semibold mb-4 w-full outline-none bg-transparent"
      />
      {/* body-textarea  */}
      <textarea
        placeholder="Write your notes"
        className="flex-1 w-full outline-none resize-none bg-transparent leading-relaxed"
      />
      <div className="mt-4 flex gap-2">
        <button className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition">
          Add
        </button>
        <button className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition">Summary</button>
      </div>
    </div>
  );
};

export default Editor;
