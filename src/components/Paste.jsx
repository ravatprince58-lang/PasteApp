import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeFromPaste } from '../redux/pasteSlice';
import toast from 'react-hot-toast';
import { NavLink } from 'react-router-dom';

const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes);
  const dispatch = useDispatch();

  const [searchTerm, setSearchTerm] = useState('');

  const filteredData = pastes.filter((paste) =>
    paste?.title?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  function handleDelete(pasteId) {
    dispatch(removeFromPaste(pasteId));
  }

  return (
    <div>
      {/* ✅ Use className */}
      <input
        type="search"
        className="int"
        placeholder="Search here"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* ✅ Use className and fix length typo */}
      <div className="pastediv">
        {filteredData.length > 0 ? (
          filteredData.map((paste) => (

            <div className="box" 
            key={paste._id}>
              <div>{paste.title}</div>
              <div>{paste.content}</div>

              <div className="cards">
                <button>
                   <NavLink
                    to={`/?pasteId=${paste._id}`}>
                    Edit
                 </NavLink>
                  </button>
                <button>
                 <NavLink
                    to={`/paste/${paste._id}`}>
                    View
                 </NavLink>
                  </button>
                <button onClick={() => handleDelete(paste?._id)}>Delete</button>
                <button onClick={() => {navigator.clipboard.writeText
                  (paste?.content)
                toast .success("Copied to clipboard")
                  }}>Copy</button>
                  {/* share button logic implement */}
                <button>Share</button>
              </div>

              <div>{paste.createdAt}</div>
            </div>
          ))
        ) : (
          <p>No pastes found.</p>
        )}
      </div>
    </div>
  );
};

export default Paste;
