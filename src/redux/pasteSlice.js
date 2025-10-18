import { createSlice } from '@reduxjs/toolkit';
import toast from 'react-hot-toast';

// ✅ Safe JSON parse helper
function getStoredPastes() {
  
  const data = localStorage.getItem("pastes");
  try {
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Invalid JSON found in localStorage. Resetting pastes.", error);
    localStorage.setItem("pastes", JSON.stringify([]));
    return [];
  }
}

const initialState = {
  pastes: getStoredPastes(),
};

export const pasteSlice = createSlice({
  name: 'paste',
  initialState,
  reducers: {
    // ✅ Add new paste
    addToPaste: (state, action) => {
      const paste = action.payload;
      state.pastes.push(paste);
      localStorage.setItem("pastes", JSON.stringify(state.pastes));
      toast.success("Paste created successfully!");
    },

    // ✅ Update existing paste
    updateToPaste: (state, action) => {
      const paste = action.payload;
      const index = state.pastes.findIndex((item) => item._id === paste._id);

      if (index >= 0) {
        state.pastes[index] = paste;
        localStorage.setItem("pastes", JSON.stringify(state.pastes));
        toast.success("Paste updated!");
      }
    },

    // ✅ Remove paste by ID
    removeFromPaste: (state, action) => {
      const pasteId = action.payload;
      const index = state.pastes.findIndex((item) => item._id === pasteId);

      if (index >= 0) {
        state.pastes.splice(index, 1);
        localStorage.setItem("pastes", JSON.stringify(state.pastes));
        toast.success("Paste deleted!");
      }
    },

    // ✅ Reset all pastes
    resetAllPaste: (state) => {
      state.pastes = [];
      localStorage.removeItem("pastes");
      toast.success("All pastes cleared!");
    },
  },
});

// ✅ Export actions and reducer
export const { addToPaste, updateToPaste, removeFromPaste, resetAllPaste } =
  pasteSlice.actions;

export const pasteReducer = pasteSlice.reducer;
