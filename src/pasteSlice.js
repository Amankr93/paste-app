import { createSlice } from '@reduxjs/toolkit'
import  toast, { Toaster } from 'react-hot-toast';

export const pasteSlice = createSlice({
  name: 'paste',
  initialState: {
    pastes: localStorage.getItem("pastes")? JSON.parse(localStorage.getItem("pastes")):[]
  },
  reducers: {
    addtoPaste: (state,action) => {
      
      const paste=action.payload;
      
      state.pastes.push(paste);
      localStorage.setItem("pastes", JSON.stringify(state.pastes));
      toast("Paste Created Successfully")
      
      
    },
    updatePaste: (state,action) => {
      const paste=action.payload;
      const index= state.pastes.findIndex((item)=>{
       return  item._id===paste._id
      })
      if(index>=0){
        state.pastes[index]=paste;
        localStorage.setItem("pastes", JSON.stringify(state.pastes));
      toast.success("Paste Updated");
      }
      
    },
    removeFromPaste: (state, action) => {
      const pasteid=action.payload;
      const index= state.pastes.findIndex((item)=>{
         return item._id===pasteid
      })
   
      if(index>=0){
         state.pastes.splice(index,1);
      localStorage.setItem("pastes",JSON.stringify(state.pastes));
      toast.success("Paste Deleted");

      }
     
    },
    resetPaste :(stata,action)=>{
      stata.pastes=[];
      localStorage.removeItem("pastes");

    }
  },
})

// Action creators are generated for each case reducer function
export const { addtoPaste, updatePaste, removeFromPaste, resetPaste } = pasteSlice.actions

export default pasteSlice.reducer