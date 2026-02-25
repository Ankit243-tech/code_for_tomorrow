import { useDispatch } from "react-redux";
import { removePost } from "../domain/postSlice";

function PostCard({ data }) {
  const dispatch = useDispatch();

  return (
    <div className="card">
      <span
        className="close"
        onClick={() => dispatch(removePost(data.id))}
      >
        ✕
      </span>

      <h3>{data.title}</h3>
      <p>{data.body}</p>
    </div>
  );
}

export default PostCard;