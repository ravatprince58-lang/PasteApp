import React, { useEffect, useState } from 'react'
import { useParams, useSearchParams } from 'react-router-dom';
import { updateToPaste } from '../redux/pasteSlice';
import { useDispatch, useSelector } from 'react-redux';
import { addToPaste } from '../redux/pasteSlice';

const ViewPaste = () => {

  const {id} = useParams();
  const allPastes = useSelector((state) => 
    state.paste.pastes);

  const paste = allPastes.filter((p) => p._id === id)[0];
  return (
    <div>
      <div class="div">
        <input type="text"
          placeholder='enter title here'
          value={paste.title}
          disabled
          onChange={(e) => setTitle(e.target.value)}
        />

        {/* <button 
      onClick={CreatePaste}
      class="btn">
       {
        pasteId ? "Update My Paste":"Create My Paste"
       }
            
      </button> */}

      </div>

      <div>

        <textarea
          value={paste.content}
          placeholder='enter content here'
          onChange={(e) => setValue(e.target.value)}
          disabled
          rows={20}
        ></textarea>

      </div>
    </div>
  )
}



export default ViewPaste
