import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { addtoPaste, updatePaste, removeFromPaste, resetPaste } from "../pasteSlice.js"
import toast, { Toaster } from 'react-hot-toast';
import { NavLink } from 'react-router-dom'
import {Calendar, Copy, Eye, Pencil, Trash} from "lucide-react"
import {Share} from "lucide-react"
import Sharecomp from '../Sharecomp.jsx';

const Paste = () => {
  const pastes = useSelector(state => state.paste.pastes);
  const dispatch = useDispatch();
  const [searchterm, setSearchterm] = useState('');
  const filteredData = pastes.filter((item) => {
    return item.title.toLowerCase().includes(searchterm.toLowerCase());
  });
 


  const removePaste = (id) => {
    dispatch(removeFromPaste(id));

  }
  const formatDate=(date)=>{
    let todayDate= new Date(date);
    let dt= todayDate.getDate();
    let month= todayDate.getMonth();
    let year = todayDate.getFullYear();
    let monthArr= ["January","February","March","April","May","June","Juy", "August", "September" , "October", "November", "December"];
    let dateString = `${monthArr[month]} ${dt} ${year}`;
    let dtstr =  "" +  ' ' +  dt +  ' ' +  ' '+ monthArr[month] +  ' ' + year;
    return dtstr ;
  }

let val="hidden";
  return (
    <div className='sm:max-w-[600px]  max-w-[400px] mx-auto '>
      <input type="search"
        className='px-4 py-4 border'
        value={searchterm}
        placeholder='Search your pastes'
        className='border-[1px] w-full rounded-md px-2 py-1 shadow-md shadow-purple-900 outline-none placeholder-gray-500 placeholder:capitalize mb-4'
        onChange={(e) => {
          setSearchterm(e.target.value);
        }

        }
      />
      <div className=''>
        <h1 className='!text-[32px] !font-semibold text-start'>All Pastes</h1>

        {
          filteredData.map((item) => {
            return (
              <div key={item._id} className='border text-white my-3 rounded-xl px-3 py-5  flex flex-col items-start min-[300px]:flex-row min-[300px]:justify-between'>
                <div className='mb-2 px-1 max-w-65/100'>
                  <div className='capitalize text-[16px] text-start sm:text-[22px] font-bold '>
                    {item.title.trim()}
                  </div>
                  <div className='text-start text-[16px] overflow-auto  max-h-[80px]'>
                    {item.content}
                  </div>
                </div>
                <div className='space-y-2 '>
                  <div className='flex justify-between min-w-[80px]'>
                    <button><NavLink to={`/?pasteid=${item._id}`} ><Pencil className='w-[15px] font-bold'/></NavLink></button>
                    <button>
                      <NavLink to={`/pastes/${item._id}`} ><Eye className='w-[15px] font-bold'/></NavLink></button>
                    <button onClick={() => {
                      
                      removePaste(item._id)
                    }}><Trash className='w-[15px] font-bold'/></button>
                    <button onClick={() => {
                      navigator.clipboard.writeText(item.content);
                      toast.success("copied")
                    }}><Copy className='w-[15px] font-bold'/></button>
                    
                  </div>
                  <div className='flex items-center gap-2'>
                    <div>
                      <Calendar className='w-[14px] h-[15px] font-bold'/>
                    </div>
                    <div>
                      {formatDate(item.createdAt)}
                    </div>
                       
                    
                  </div>
                </div>

              </div>
            )
          })
        }
      </div>




    </div>
  )
}

export default Paste
