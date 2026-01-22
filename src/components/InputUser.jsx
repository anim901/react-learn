const InputUser = ({ formData, handleChange, handleAddNote }) => {
  return (
    <div className="h-130 text-white p-3 px-10">
      <h2 className="text-3xl font-semibold">Add Notes</h2>

      <input
        type="text"
        name="title"
        value={formData.title}
        onChange={handleChange}
        placeholder="Enter Notes Heading"
        className="border w-full p-3 rounded-lg mt-10 focus:outline-none"
      />

      <textarea
        name="content"
        value={formData.content}
        onChange={handleChange}
        placeholder="Write Details here"
        className="rounded-lg min-h-40 border w-full mt-3 focus:outline-none p-3"
      />

      <button
        onClick={handleAddNote}
        className="rounded-lg p-3 w-full font-bold text-sm text-black bg-white mt-5"
      >
        Add Notes
      </button>
    </div>
  );
};

export default InputUser;
