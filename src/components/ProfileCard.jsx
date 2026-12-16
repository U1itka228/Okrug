import { Link } from 'react-router-dom';
import useUserProfile from '../hooks/useUserProfile';
import { usePosts } from '../context/PostsContext';

function ProfileCard() {
  const { userName, avatar, bio } = useUserProfile();
  const { posts } = usePosts();
  return (
    <section className="profile-card panel">
      <div className="profile">
        {avatar ? <img src={avatar} alt="Аватар пользователя" className="profile-avatar" /> :
          <div className="avatar-placeholder">{userName.charAt(0).toUpperCase() || '?'}</div>}
        <div className="profile-info">
          <h2>{userName || 'Пользователь'}</h2>
          <p>Мой профиль</p>
        </div>
      </div>
      {bio.trim() && <p className="profile-bio">{bio}</p>}
      <div className="profile-stats">
        <div><strong>{posts.length}</strong><span>Публикации</span></div>
        <div><strong>{posts.filter(post => post.saved).length}</strong><span>Закладки</span></div>
      </div>
      <Link className="profile-link" to="/settings">Редактировать профиль</Link>
    </section>
  );
}
export default ProfileCard;
