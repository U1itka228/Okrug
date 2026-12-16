// В предыдущей версии id публикации создавался через Date.now().
export function getPostTime(post) {
  const time = post.createdAt ?? (post.id > 1000000000000 ? post.id : null);
  return Number.isFinite(time) ? time : null;
}

export function formatDate(time) {
  if (!Number.isFinite(time) || Number.isNaN(new Date(time).getTime())) {
    return 'Дата не указана';
  }
  return new Date(time).toLocaleString('ru-RU', {
    day: '2-digit', month: '2-digit', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });
}

export function sortPosts(posts, sort) {
  return [...posts].sort((a, b) => {
    const newest = (getPostTime(b) || 0) - (getPostTime(a) || 0);
    if (sort === 'old') return -newest;
    if (sort === 'likes') return Number(!!b.liked) - Number(!!a.liked) || newest;
    if (sort === 'comments') return (b.comments?.length || 0) - (a.comments?.length || 0) || newest;
    return newest;
  });
}
