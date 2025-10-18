import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom';
import { updateToPaste} from '../redux/pasteSlice';
import { useDispatch, useSelector } from 'react-redux';
import { addToPaste } from '../redux/pasteSlice';

const Home = () => {
  const [title, setTitle] = useState('');
  const [value,setValue] = useState('');
  const [searchParams,setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");
  const dispatch = useDispatch();
  const allPastes = useSelector((state) => state.paste.pastes);
 
    useEffect(() => {
      if(pasteId){
        const paste = allPastes.find
        ((p) => p._id === pasteId);
        setTitle(paste.title);
        setValue(paste.content);
      }
      
    },[pasteId])
 
  function CreatePaste(){
    const paste = {
      title:title,
      content: value,
      _id: pasteId ||
         Date.now().toString(36),
      createdAt:new Date().toISOString(),
    }

  
 

       if(pasteId){
       //update
        dispatch(updateToPaste(paste));
       }
       else{
       //create
         dispatch(addToPaste(paste));
       }

       //after creation or updation 
       setTitle('');
       setValue('');
       setSearchParams(''); 
  }

  return (
   <div>
     <div class="div">
      <input type="text" 
        placeholder='enter title here'
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button 
      onClick={CreatePaste}
      class="btn">
       {
        pasteId ? "Update My Paste":"Create My Paste"
       }
            
      </button>
    </div>
    <div>
      <textarea
       value={value}
       placeholder='enter content here'
       onChange={(e)=>setValue(e.target.value)}
       rows={20}
      ></textarea>
    </div>
   </div>
  )
}

export default Home
