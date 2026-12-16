function PostSort({ value, onChange }) {
  return (
    <select aria-label="Сортировка публикаций" value={value} onChange={event => onChange(event.target.value)}>
      <option value="new">Сначала новые</option>
      <option value="old">Сначала старые</option>
      <option value="likes">По лайкам</option>
      <option value="comments">По комментариям</option>
    </select>
  );
}

export default PostSort;
