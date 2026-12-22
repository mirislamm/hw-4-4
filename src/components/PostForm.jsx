
import { useState } from 'react';
import { Input, Button } from 'antd';

function PostForm({ addPost }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleAdd = () => {
    if (!title.trim() || !description.trim()) {
      return;
    }

    addPost(title, description);

    setTitle('');
    setDescription('');
  };

  return (
    <div className="form">
      <Input
        placeholder="Заголовок поста"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <Input.TextArea
        placeholder="Описание поста"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows={3}
      />

      <Button type="primary" onClick={handleAdd} block>
        Добавить
      </Button>
    </div>
  );
}

export default PostForm;
