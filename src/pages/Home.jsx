import { useState } from 'react';
import { Link } from 'react-router-dom';
import Post from '../components/Post';
import PostForm from '../components/PostForm';
import PostSort from '../components/PostSort';
import { sortPosts } from '../utils/postUtils';
import ProfileCard from '../components/ProfileCard';
import { usePosts } from '../context/PostsContext';

function Home() {
  const { posts } = usePosts();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('new');

  const filteredPosts = posts.filter(post => {
    const matchesSearch = [post.title, post.text, post.author].join(' ').toLowerCase().includes(search.trim().toLowerCase());
    return matchesSearch && (filter === 'all' || post.saved);
  });
  const sortedPosts = sortPosts(filteredPosts, sort);

  return (
    <section>
      <div className="page-heading"><h1>Лента</h1><p>Новости и публикации сообщества</p></div>
      <div className="feed-layout">
        <div className="feed">
          <PostForm />
          <div className="feed-tools">
            <div className="tabs">
              <button aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>Все записи</button>
              <button aria-pressed={filter === 'saved'} onClick={() => setFilter('saved')}>Закладки</button>
            </div>
            <PostSort value={sort} onChange={setSort} />
            <input aria-label="Поиск публикаций" placeholder="Поиск публикаций..." value={search} onChange={event => setSearch(event.target.value)} />
          </div>
          {sortedPosts.length ? sortedPosts.map(post => <Post key={post.id} post={post} />) :
            <p className="empty panel">Публикаций не найдено</p>}
        </div>
        <aside className="side-column">
          <ProfileCard />
          <section className="panel services">
            <h2>Полезное</h2>
            <Link to="/weather"><span>Погода</span><span>→</span></Link>
            <Link to="/currency"><span>Курс валют</span><span>→</span></Link>
          </section>
        </aside>
      </div>
    </section>
  );
}
export default Home;
