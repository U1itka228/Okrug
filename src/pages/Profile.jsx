import { useState } from 'react';
import ProfileCard from '../components/ProfileCard';
import Post from '../components/Post';
import PostForm from '../components/PostForm';
import PostSort from '../components/PostSort';
import { sortPosts } from '../utils/postUtils';
import { usePosts } from '../context/PostsContext';

function Profile() {
  const { posts, clearPosts } = usePosts();
  const [sort, setSort] = useState('new');

  function handleClear() {
    if (window.confirm('Удалить все публикации?')) clearPosts();
  }

  return (
    <section>
      <div className="page-heading"><h1>Мой профиль</h1><p>Управление публикациями</p></div>
      <div className="feed-layout">
        <div className="feed">
          <PostForm />
          <div className="section-heading">
            <h2>Мои публикации <span>({posts.length})</span></h2>
            <div className="post-controls">
              <PostSort value={sort} onChange={setSort} />
              <button className="delete-button" onClick={handleClear} disabled={!posts.length}>Удалить все</button>
            </div>
          </div>
          {posts.length ? sortPosts(posts, sort).map(post =>
            <Post key={post.id} post={post} editable />
          ) : <p className="empty panel">Опубликуйте свою первую запись</p>}
        </div>
        <aside><ProfileCard /></aside>
      </div>
    </section>
  );
}
export default Profile;
