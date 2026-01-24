import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import RateLimitedUI from '../components/RateLimitedUI';
import toast from "react-hot-toast"
import NoteCard from '../components/NoteCard';
import api from '../lib/axios';

const HomePage = () => {
    const [isRateLimited, setIsRateLimited] = useState(true);
    const[notes,setNotes] = useState([]);
    const[loading,setLoading] = useState(true);

    useEffect(() => {
      const fetchNotes = async () => {
        try{
          const res = await api.get("http://localhost:5001/api/notes")
          setNotes(res.data);
           setIsRateLimited(false);
          console.log(res.data)
        } catch(error) {
           console.error("AXIOS ERROR:", error);
           console.log(error);
           if(error.response?.status === 429)
           {
             setIsRateLimited(true)
           } else {
            toast.error("failed to load noted")
           }

        } finally {
          setLoading(false);
        }
      }
      fetchNotes();
    },[])

  

    
  return (
   <div className='min-h-screen'>
    <Navbar />

    {isRateLimited && <RateLimitedUI />}

    <div className='max-w-7xl mx-auto p-4 mt-6'>
      {loading && (
        <div className='text-center text-primary py-10'>
          Loading notes...
        </div>
      )}

      {!loading && notes.length > 0 && !isRateLimited && (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
          {notes.map((note) => (
          <NoteCard key = {note._id} note={note} setNotes={setNotes}/>
          ))}
        </div>
      )}

      {!loading && notes.length === 0 && !isRateLimited && (
        <div className='text-center text-gray-500 py-10'>
          No notes found.
        </div>
      )}
    </div>
  </div>
  )
}

export default HomePage