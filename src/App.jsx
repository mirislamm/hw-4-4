
import { useState } from 'react';
import { Card, Typography } from 'antd';
import 'antd/dist/reset.css';
import PostForm from './components/PostForm';
import PostList from './components/PostList';
import './App.css';

function App() {
  const [posts, setPosts] = useState([]);

  const addPost = (title, description) => {
    const newPost = {
      id: Date.now(),
      title,
      description
    };

    setPosts((currentPosts) => [...currentPosts, newPost]);
  };

  const deletePost = (id) => {
    setPosts((currentPosts) =>
      currentPosts.filter((post) => post.id !== id)
    );
  };

  return (
    <div className="container">
      <Card className="main-card">
        <Typography.Title level={2}>
          Мои посты
        </Typography.Title>

        <PostForm addPost={addPost} />

        <PostList
          posts={posts}
          deletePost={deletePost}
        />
      </Card>
    </div>
  );
}

export default App;
