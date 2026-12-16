import { createContext, useContext, useEffect, useState } from 'react';
import { getPostTime } from '../utils/postUtils';

const PostsContext = createContext(null);

export function PostsProvider({ children }) {
  const [posts, setPosts] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('posts') || 'null');
      if (Array.isArray(saved)) {
        // Добавляем новые поля к старым публикациям, не удаляя данные.
        return saved.map(post => ({
          ...post,
          createdAt: getPostTime(post),
          comments: Array.isArray(post.comments) ? post.comments : []
        }));
      }
    } catch {
      // Если данные повреждены, используем начальную публикацию.
    }
    return [
      {
        id: 1,
        title: "Полезные новшества ECMAScript 2026",
        text: "JavaScript получает новый стандарт языка каждый год. Некоторые редакции представляют синтаксис, который меняет то, как программы пишутся или как они выполняются. Версия ECMAScript 2026 (ES17) представила набор полезных возможностей, которые мы рассмотрим в этой статье. Эти возможности добавляют API для задач, которые сейчас решаются с помощью небольших утилит, повторяющихся проверок или обходных путей, подверженных ошибкам.",
        author: "Viktor",
        createdAt: null,
        comments: []
      },
    ];
  });

  useEffect(() => {
    localStorage.setItem('posts', JSON.stringify(posts));
  }, [posts]);

  function addPost(title, text, author) {
    if (!title.trim() || !text.trim()) return;
    const createdAt = Date.now();
    const post = {
      id: createdAt, title: title.trim(), text: text.trim(), author,
      createdAt, comments: [],
      liked: false, reposted: false, saved: false
    };
    setPosts(previous => [...previous, post]);
  }

  function deletePost(id) {
    setPosts(previous => previous.filter(post => post.id !== id));
  }

  function clearPosts() {
    setPosts([]);
  }

  function updatePost(id, title, text) {
    if (!title.trim() || !text.trim()) return;
    setPosts(previous => previous.map(post =>
      post.id === id ? { ...post, title: title.trim(), text: text.trim() } : post
    ));
  }

  function toggleReaction(id, field) {
    setPosts(previous => previous.map(post =>
      post.id === id ? { ...post, [field]: !post[field] } : post
    ));
  }

  function addComment(postId, text, author) {
    if (!text.trim()) return;
    const createdAt = Date.now();
    const comment = { id: createdAt, text: text.trim(), author, createdAt };
    setPosts(previous => previous.map(post =>
      post.id === postId ? { ...post, comments: [...post.comments, comment] } : post
    ));
  }

  function deleteComment(postId, commentId) {
    setPosts(previous => previous.map(post =>
      post.id === postId
        ? { ...post, comments: post.comments.filter(comment => comment.id !== commentId) }
        : post
    ));
  }

  return (
    <PostsContext.Provider value={{
      posts, setPosts, addPost, deletePost, clearPosts, updatePost, toggleReaction,
      addComment, deleteComment
    }}>
      {children}
    </PostsContext.Provider>
  );
}

export function usePosts() {
  return useContext(PostsContext);
}
