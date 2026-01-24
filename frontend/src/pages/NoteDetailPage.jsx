import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../lib/axios';
import { ArrowLeftIcon, LoaderIcon, TrashIcon } from 'lucide-react';

const NoteDetailPage = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const fetchNote = async () => {
      try {
        const res = await api.get(`/notes/${id}`);
        setTitle(res.data.title);
        setContent(res.data.content);
      } catch (error) {
        console.log("Error in fetching note", error);
        toast.error("Failed to fetch the note");
      } finally {
        setLoading(false);
      }
    };
    fetchNote();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      toast.error("All fields are required");
      return;
    }
    setSaving(true);
    try {
      await api.put(`/notes/${id}`, { title, content });
      toast.success("Note updated successfully!");
      navigate("/");
    } catch (error) {
      console.log("Error updating note", error);
      toast.error("Failed to update note");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this note?")) return;
    try {
      await api.delete(`/notes/${id}`);
      toast.success("Note deleted successfully");
      navigate("/");
    } catch (error) {
      console.log("Error deleting note", error);
      toast.error("Failed to delete note");
    }
  };

  if (loading) {
    return (
      <div className='min-h-screen bg-base-200 flex items-center justify-center'>
        <LoaderIcon className='animate-spin size-10 text-primary' />
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-base-200'>
      <div className='container mx-auto px-4 py-8'>
        <div className='max-w-2xl mx-auto'>
          
          <Link to="/" className="btn btn-ghost mb-6">
            <ArrowLeftIcon className='size-5' />
            Back to Notes
          </Link>

          <div className='card bg-base-100 shadow-xl'>
            <div className='card-body'>
              <div className="flex justify-between items-center mb-4">
                <h2 className='card-title text-2xl'>Edit Note</h2>
                <button 
                  onClick={handleDelete} 
                  className="btn btn-ghost btn-circle text-error"
                >
                  <TrashIcon className='size-5'/>
                </button>
              </div>
              
              <form onSubmit={handleUpdate}>
                {/* Added mb-2 to label for spacing */}
                <div className='form-control mb-6'>
                  <label className='label mb-2'>
                    <span className='label-text font-medium'>Title</span>
                  </label>
                  <input 
                    type="text"
                    placeholder='Note Title'
                    className='input input-bordered w-full'
                    value={title}
                    onChange={(e) => setTitle(e.target.value)} 
                  />
                </div>

                {/* Added mb-2 to label for spacing */}
                <div className='form-control mb-6'>
                  <label className='label mb-2'>
                    <span className='label-text font-medium'>Content</span>
                  </label>
                  <textarea
                    placeholder='Write your note here..'
                    className='textarea textarea-bordered h-48 w-full'
                    value={content}
                    onChange={(e) => setContent(e.target.value)} 
                  />
                </div>

                <div className="card-actions justify-end mt-4">
                  <button 
                    type="submit" 
                    className={`btn btn-primary ${saving ? 'loading' : ''}`}
                    disabled={saving}
                  >
                    {saving ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default NoteDetailPage;