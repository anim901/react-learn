import { useState } from "react";
import InputUser from "./components/InputUser";
import Notespad from "./components/Notespad";

const App = () => {
  const [formData, setFormData] = useState({
    title: "",
    content: "",
  });

  const [userData, setUserData] = useState([]);

  // handle input change
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value, // square brackets for computed values in js 
    }));
  };

  // add note
  const handleAddNote = () => {
    if (!formData.title || !formData.content) return;

    setUserData((prev) => [...prev, formData]);

    // clear inputs
    setFormData({ title: "", content: "" });
  };

  // to delete the note clicked  =====> IMP!!!! concept of closure is used here 
  const handleDelete = (indexToDelete) => {
    setUserData((prev) => 
        userData.filter((_, index)=> index !== indexToDelete)); 
  }

  return (
    <div className="w-full min-h-screen bg-black p-6 flex">
      <div className="border-r border-white basis-1/2 pl-5 pr-10">
        <InputUser
          formData={formData}
          handleChange={handleChange}
          handleAddNote={handleAddNote}
        />
      </div>

      <div className="basis-1/2 p-3 px-8">
        <h1 className="capitalize text-white font-semibold text-3xl mb-10">
          recent notes
        </h1>

        <div className="flex flex-wrap gap-6 px-10">
          {userData.map((entry, index) => (
            <Notespad
              key={index}
              title={entry.title}
              content={entry.content}
              handleDelete={() => handleDelete(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;


// const fn = () => ({ a: 1 });
// Here, the parentheses () mean: “return this object immediately”