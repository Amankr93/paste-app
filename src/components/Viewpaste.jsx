import React from 'react'
import  { addtoPaste, updatePaste, removeFromPaste, resetPaste } from "../pasteSlice.js"
import { useParams, useSearchParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'

const Viewpaste = () => {
  const params= useParams().id;

const allPastes=useSelector(state=>state.paste.pastes);

const paste= allPastes.filter((item)=>item._id===params
 
  
)[0]
console.log(paste)
  return (
    <div className='sm:max-w-[600px] max-w-[400px] mx-auto'>
      <input type="text"  
      value={paste.title}
      placeholder='enter title here'
      disabled
        onChange={
          (e)=>{
            settitle(e.target.value)
          }
        }
        className='text-white border-[1px] font-semibold tracking-wider w-full rounded-md px-2 py-1 shadow-md shadow-purple-900 outline-none placeholder-gray-500 placeholder:capitalize capitalize'
      />
      <textarea 
      value={paste.content}
      disabled
      rows={20}
      onChange={(e)=>{
        setcontent(e.target.value);
      }}
      placeholder='enter your notes here'
      className='border w-full mt-4 rounded-2xl px-4 py-3  mt-10 text-white outline-none '
      ></textarea>
      {/* <button 
      onClick={
        createPaste
      }
      >
        {pasteid?"Update Paste":"Create Paste"}
      </button> */}
      
      
    </div>
  )
}

export default Viewpaste
