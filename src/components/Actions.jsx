import { usePosts } from '../context/PostsContext';

function Actions({ post, commentsOpen, onToggleComments }) {
  const { toggleReaction } = usePosts();
  return (
    <div className="actions">
      <button aria-pressed={!!post.liked} onClick={() => toggleReaction(post.id, 'liked')}>
        {post.liked ? '♥' : '♡'} Нравится · {post.liked ? 1 : 0}
      </button>
      <button aria-pressed={!!post.reposted} onClick={() => toggleReaction(post.id, 'reposted')}>
        ↻ Репост · {post.reposted ? 1 : 0}
      </button>
      <button aria-pressed={!!post.saved} onClick={() => toggleReaction(post.id, 'saved')}>
        {post.saved ? '★ В закладках' : '☆ В закладки'}
      </button>
      <button aria-expanded={commentsOpen} onClick={onToggleComments}>
        Комментарии · {post.comments.length}
      </button>
    </div>
  );
}

export default Actions;
