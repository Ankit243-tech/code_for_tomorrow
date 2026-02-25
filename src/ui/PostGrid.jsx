import { useSelector } from "react-redux";
import PostCard from "./PostCard";

function PostGrid() {
  const posts = useSelector(state => state.posts.visible);

  return (
    <div className="grid">
      {posts.map(post => (
        <PostCard key={post.id} data={post} />
      ))}
    </div>
  );
}

export default PostGrid;