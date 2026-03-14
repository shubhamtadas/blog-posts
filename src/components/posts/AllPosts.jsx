import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchPosts, setSelectedPost, deletePost } from '../../services/postsSlice';
import { useNavigate } from 'react-router-dom';
import '../../styles/AllPosts.css';

const AllPosts = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, status, error } = useSelector((state) => state.posts);

  useEffect(() => {
    if (items.length === 0 && status === 'idle') {
      dispatch(fetchPosts());
    }
  }, [dispatch, items.length, status]);

  const handlePostClick = (post) => {
    dispatch(setSelectedPost(post));
    navigate(`/posts/${post.id}`);
  };

  const handleDelete = (e, id) => {
    e.stopPropagation();
    dispatch(deletePost(id));
  };

  if (status === 'loading') return <div>Loading posts...</div>;
  if (status === 'failed') return <div>Error: {error}</div>;

  return (
    <div className="posts-list">
      {items.map((post) => (
        <div key={post.id} className="post-card" onClick={() => handlePostClick(post)}>
          <h3>{post.title}</h3>
          <p>{post.body.slice(0, 100)}...</p>
          <button className="delete-btn" onClick={(e) => handleDelete(e, post.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default AllPosts;
