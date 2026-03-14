import React from 'react';
import { Provider } from 'react-redux';
import { store } from './app/store';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import Welcome from './components/Welcome';
import AllPosts from './components/posts/AllPosts';
import AddPostModal from './components/posts/AddPostModal';
import PostDetails from './components/posts/PostDetails';
import './styles/App.css';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <Header />
        <Navbar />
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/posts" element={<AllPosts />} />
          <Route path="/posts/:id" element={<PostDetails />} />
        </Routes>
        <AddPostModal />
        <Footer />
      </Router>
    </Provider>
  );
}

export default App;
