import { useState } from 'react';
import { usePosts } from '../context/PostsContext';
import { useUser } from '../context/UserContext';

function PostForm() {
  const { addPost } = usePosts();
  const { userName } = useUser();
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  function clearForm() {
    setTitle('');
    setText('');
    setError('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!title.trim() || !text.trim()) {
      setError('Заполните заголовок и текст поста');
      return;
    }
    addPost(title, text, userName.trim() || 'Пользователь');
    clearForm();
  }

  return (
    <form className="post-form panel" onSubmit={handleSubmit}>
      <h2>Новая публикация</h2>
      {error && <p className="form-error" role="alert">{error}</p>}
      <input aria-label="Заголовок" placeholder="Заголовок" value={title} maxLength={150} onChange={event => setTitle(event.target.value)} />
      <textarea aria-label="Текст поста" placeholder="Поделитесь своими мыслями..." value={text} maxLength={3000} onChange={event => setText(event.target.value)} />
      <div className="button-row">
        <button type="submit" className="primary">Опубликовать</button>
        <button type="button" onClick={clearForm}>Очистить</button>
      </div>
    </form>
  );
}

export default PostForm;
