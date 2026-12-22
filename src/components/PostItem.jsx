
import { useState } from 'react';
import { Card, Button, Modal } from 'antd';

function PostItem({ post, deletePost }) {
  const [open, setOpen] = useState(false);

  const handleDelete = () => {
    deletePost(post.id);
    setOpen(false);
  };

  return (
    <>
      <Card className="post-card">
        <h3>{post.title}</h3>
        <p>{post.description}</p>

        <Button danger onClick={() => setOpen(true)}>
          Удалить
        </Button>
      </Card>

      <Modal
        title="Удаление поста"
        open={open}
        onOk={handleDelete}
        onCancel={() => setOpen(false)}
        okText="Да, удалить"
        cancelText="Отмена"
      >
        Вы действительно хотите удалить этот пост?
      </Modal>
    </>
  );
}

export default PostItem;
