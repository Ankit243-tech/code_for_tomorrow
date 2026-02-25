import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts } from "./domain/postSlice";
import PostGrid from "./ui/PostGrid";
import Pager from "./ui/Pager";

function App() {
  const dispatch = useDispatch();
   const loadingvar = useSelector(state => state.posts.loading);
  let [loading, setLoading] = useState(loadingvar);
  useEffect(() => {
    setTimeout(() => {
      dispatch(fetchPosts());
      setLoading(false);
    }, 5000);
  }, []);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="wrapper">
      <PostGrid />
      <Pager />
    </div>
  );
}

export default App;
