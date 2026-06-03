import React, { useEffect, useState } from 'react'
import { addtoPaste, updatePaste, removeFromPaste, resetPaste } from "../pasteSlice.js"
import { useSearchParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {SendHorizontal, Share} from "lucide-react"

const Home = () => {
  const [title, settitle] = useState("")
  const [content, setcontent] = useState("")
  const [searchparams, setSearchparams] = useSearchParams();
  const pasteid = searchparams.get("pasteid");
  const allPastes = useSelector(state => state.paste.pastes);
  const dispatch = useDispatch();
const renderButton=()=>{
  console.log(window.innerWidth);
  if(window.innerWidth<600){
    return <SendHorizontal />
  }
  else {
   return  pasteid? "Update Paste" : "Create Paste"
  }
}


  function createPaste() {
    const paste = {
      title: title.trim(),
      content: content.trim(),
      _id: pasteid || Date.now().toString(36),
      createdAt: new Date().toISOString(),
      
    }

    if (pasteid) {
      dispatch(updatePaste(paste));

    }
    else {
      const duplicate = allPastes.find((item) => {
        return item.title === paste.title;
      })
      console.log(duplicate);
      console.log(!duplicate);

      if ((paste.title != '' || paste.content != '') && !duplicate) {

        console.log(paste.title)
        console.log(paste.content)
        console.log(paste.createdAt)
        dispatch(addtoPaste(paste));
      }

    }
    settitle("");
    setcontent("");
    setSearchparams({});
    
  }


  useEffect(() => {
    const paste = allPastes.filter((item) => item._id === pasteid);
    if (paste.length) {
      console.log(paste)
      settitle(paste[0].title);
      setcontent(paste[0].content);


      
    }




  }, [pasteid])

  return (
    <div className='sm:max-w-[600px] max-w-[400px] mx-auto'>
      <div className='flex justify-between items-center  mx-auto max-w-[600px]'>
        <input type="text"
          value={title}
          placeholder='enter title here'
          onChange={
            (e) => {
              settitle(e.target.value)
            }
          }
          required
          className='border-[1px] w-3/5 rounded-md px-4 capitalize py-1 shadow-md shadow-purple-900 outline-none placeholder-gray-500 placeholder:capitalize text-white'
        />
        <div>
          { window.innerWidth<6}
        </div>
        <button
        className=' rounded-md bg-purple-900 text-white hover:border-none px-4 py-[6px]  shadow-md shadow-purple-900 outline-none text-[15px] max-[640px]:hidden'
          onClick={createPaste}
        >{pasteid? 'Update Paste' :"Create Paste"}
          
        </button>
        <button
        className=' rounded-md bg-purple-900 text-white hover:border-none px-3 py-[6px]  shadow-md shadow-purple-900 outline-none text-[15px] min-[640px]:hidden'
          onClick={createPaste}
        >{<SendHorizontal/>}
          
        </button>
      </div>

      <textarea
        value={content}
        onChange={(e) => {
          setcontent(e.target.value);
        }}
        placeholder='enter your notes here'
        rows={20}
       
        className='border w-full mt-4 rounded-2xl px-4 py-3 outline-none placeholder:capitalize'

      ></textarea>

    </div>
  )
}

export default Home
