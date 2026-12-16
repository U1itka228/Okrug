import { useState } from 'react';
import { usePosts } from '../context/PostsContext';
import { formatDate, getPostTime } from '../utils/postUtils';
import Actions from './Actions';
import Comments from './Comments';

function Post({ post, editable = false }) {
  const { updatePost, deletePost } = usePosts();
  const [editing, setEditing] = useState(false);
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [title, setTitle] = useState(post.title);
  const [text, setText] = useState(post.text);

  function startEditing() {
    setTitle(post.title);
    setText(post.text);
    setEditing(true);
  }

  function save(event) {
    event.preventDefault();
    if (!title.trim() || !text.trim()) return;
    updatePost(post.id, title, text);
    setEditing(false);
  }

  return (
    <article className="post">
      <div className="post-author">
        <span className="mini-avatar">{post.author?.charAt(0).toUpperCase() || '?'}</span>
        <div className="post-author-info">
          <strong>{post.author || 'Автор'}</strong>
          <span>{formatDate(getPostTime(post))}</span>
        </div>
        {editable && <div className="post-controls">
          <button onClick={startEditing}>Изменить</button>
          <button className="delete-button" onClick={() => deletePost(post.id)}>Удалить</button>
        </div>}
      </div>
      {editing ? (
        <form className="post-form" onSubmit={save}>
          <input aria-label="Заголовок" value={title} maxLength={150} onChange={event => setTitle(event.target.value)} />
          <textarea aria-label="Текст поста" value={text} maxLength={3000} onChange={event => setText(event.target.value)} />
          <div className="button-row">
            <button type="submit" className="primary" disabled={!title.trim() || !text.trim()}>Сохранить</button>
            <button type="button" onClick={() => setEditing(false)}>Отмена</button>
          </div>
        </form>
      ) : (
        <>
          <h2>{post.title}</h2>
          <p className="post-text">{post.text}</p>
          <Actions post={post} commentsOpen={commentsOpen} onToggleComments={() => setCommentsOpen(open => !open)} />
          {commentsOpen && <Comments postId={post.id} comments={post.comments} />}
        </>
      )}
    </article>
  );
}
export default Post;
