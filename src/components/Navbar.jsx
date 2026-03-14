import React from 'react';
import { NavLink } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { fetchPosts } from '../services/postsSlice';
import '../styles/Navbar.css';

const Navbar = () => {
  const dispatch = useDispatch();

  const handleAllPostsClick = () => {
    dispatch(fetchPosts());
  };

  return (
    <nav className="navbar">
      <NavLink to="/" className="home-icon" title="Home">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
        </svg>
      </NavLink>
      <NavLink to="/posts" className={({ isActive }) => isActive ? 'active' : ''} onClick={handleAllPostsClick}>All Posts</NavLink>
      <button className="add-post-btn" id="add-post-btn">Add Post</button>
    </nav>
  );
};

export default Navbar;
