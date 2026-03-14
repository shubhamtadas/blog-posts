import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import { fetchPosts, updatePost } from '../../services/postsSlice';
import { fetchCommentsByPost, clearComments } from '../../services/commentsSlice';
import '../../styles/PostDetails.css';

const PostDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.posts);
  const { items: comments, status: commentsStatus } = useSelector((state) => state.comments);
  const [showComments, setShowComments] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [editTitle, setEditTitle] = useState('');

  const post = items.find((p) => String(p.id) === id);

  useEffect(() => {
    if (!post) dispatch(fetchPosts());
    return () => dispatch(clearComments());
  }, [dispatch, post]);

  const handleShowComments = () => {
    if (!showComments) dispatch(fetchCommentsByPost(id));
    setShowComments((prev) => !prev);
  };

  const handleEdit = () => {
    setEditMode(true);
    setEditTitle(post.title);
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    dispatch(updatePost({ id, data: { ...post, title: editTitle } }));
    setEditMode(false);
  };

  if (!post) return <div>Loading post...</div>;

  return (
    <div className="post-details">
      <h2>
        {editMode ? (
          <form onSubmit={handleEditSubmit} className="edit-title-form">
            <input value={editTitle} onChange={(e) => setEditTitle(e.target.value)} required />
            <button type="submit">Save</button>
            <button type="button" onClick={() => setEditMode(false)}>Cancel</button>
          </form>
        ) : (
          <>
            {post.title}
            <button className="edit-btn" onClick={handleEdit}>Edit</button>
          </>
        )}
      </h2>
      <p>{post.body}</p>
      <div className="post-actions">
        <button onClick={handleShowComments}>
          {showComments ? 'Hide Comments' : 'Show Comments'}
        </button>
      </div>
      {showComments && (
        <div className="comments-section">
          <h3>Comments</h3>
          {commentsStatus === 'loading' ? (
            <div>Loading comments...</div>
          ) : (
            comments.map((c) => (
              <div key={c.id} className="comment">
                <strong>{c.name}</strong>
                <p>{c.body}</p>
                <span className="comment-email">{c.email}</span>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default PostDetails;
