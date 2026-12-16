import { useState } from 'react';
import { usePosts } from '../context/PostsContext';
import { useUser } from '../context/UserContext';
import { formatDate } from '../utils/postUtils';

function Comments({ postId, comments }) {
  const { addComment, deleteComment } = usePosts();
  const { userName } = useUser();
  const [text, setText] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    if (!text.trim()) return;
    addComment(postId, text, userName.trim() || 'Пользователь');
    setText('');
  }

  return (
    <section className="comments">
      <h3>Комментарии ({comments.length})</h3>
      {comments.length === 0 && <p className="comment-empty">Пока нет комментариев.</p>}
      <div className="comment-list">
        {comments.map(comment => (
          <div className="comment" key={comment.id}>
            <span className="mini-avatar">{comment.author?.charAt(0).toUpperCase() || '?'}</span>
            <div className="comment-content">
              <div className="comment-heading">
                <strong>{comment.author}</strong>
                <span>{formatDate(comment.createdAt)}</span>
              </div>
              <p>{comment.text}</p>
            </div>
            <button type="button" className="delete-button"
              aria-label="Удалить комментарий"
              onClick={() => deleteComment(postId, comment.id)}>Удалить</button>
          </div>
        ))}
      </div>
      <form className="comment-form" onSubmit={handleSubmit}>
        <input aria-label="Комментарий" placeholder="Написать комментарий..." value={text}
          maxLength={500} onChange={event => setText(event.target.value)} />
        <button type="submit" className="primary" disabled={!text.trim()}>Отправить</button>
      </form>
    </section>
  );
}

export default Comments;
