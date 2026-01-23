import React from 'react'
import { Route, Routes } from 'react-router-dom'

import HomePage from './pages/HomePage'
import CreatePage from './pages/CreatePage'
import NoteDetailPage from './pages/NoteDetailPage'


const App = () => {
  return (
    <div>
<button className="btn">Button</button>
<button className="btn btn-neutral">Neutral</button>
<button className="btn btn-primary">Primary</button>
<button className="btn btn-secondary">Secondary</button>
<button className="btn btn-accent">Accent</button>
<button className="btn btn-ghost">Ghost</button>
<button className="btn btn-link">Link</button>



<div className="p-10">
      <h1 className="text-3xl mb-4">Forest Theme Test</h1>
      <button className="btn btn-outline btn-primary">Click Me</button>
    </div>



     <Routes>
      <Route path='/' element={<HomePage/>}/>
      <Route path='/create' element={<CreatePage/>}/>
      <Route path='/notes/:id' element={<NoteDetailPage/>}/>
     </Routes>
    </div>
  )
}

export default App