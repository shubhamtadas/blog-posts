import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addPost } from '../../services/postsSlice';
import '../../styles/AddPostModal.css';

const AddPostModal = () => {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const dispatch = useDispatch();

  React.useEffect(() => {
    const btn = document.getElementById('add-post-btn');
    if (btn) btn.onclick = () => setOpen(true);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !body) return;
    dispatch(addPost({ title, body, userId: 1 }));
    setTitle('');
    setBody('');
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Add New Post</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <textarea
            placeholder="Body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            required
          />
          <div className="modal-actions">
            <button type="submit">Add</button>
            <button type="button" onClick={() => setOpen(false)}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddPostModal;
