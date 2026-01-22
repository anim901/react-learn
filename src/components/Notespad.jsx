import React from "react";

const Notespad = (props) => {  // will have the title and content 
  // title and content
  return (
    <div className="min-h-45 w-30 relative overflow-hidden">
      {/* Background image */}
      <img
        src="https://imgs.search.brave.com/-XmPuv_NZa9vcZdZ67-IOfajy4D3JDU1zdh1Ca3yh8E/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzAyLzcwLzU2LzE0/LzM2MF9GXzI3MDU2/MTQ4NF9Zek92bFVB/cVNDdjZ2Wm9nM0tI/Q0JtVFVPYlFrWlo4/eC5qcGc"
        className="absolute w-full h-full object-cover z-0 scale-130 translate-y-1"
      />

      {/* Content */}
      <div className="relative z-10 h-full w-full flex flex-col justify-start p-6 items-center text-center">
        <h3 className="font-bold text-sm underline">{props.title}</h3>
        <h4 className="mt-3 text-sm">{props.content}</h4>
        <a href="#" className="p-1 text-white text-sm bg-red-600 mt-2 rounded-xl w-full"
        onClick={props.handleDelete}>Delete</a>
      </div>

    </div>
  );
};

export default Notespad;
