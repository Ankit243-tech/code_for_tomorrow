import { useDispatch, useSelector } from "react-redux";
import { setPage } from "../domain/postSlice";

function Pager() {
  const dispatch = useDispatch();
  const { page, totalPages } = useSelector(state => state.posts);

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="pager">
      <button
        disabled={page === 1}
        onClick={() => dispatch(setPage(page - 1))}
      >
        Prev
      </button>

      {pages.map(num => (
        <button
          key={num}
          className={num === page ? "active" : ""}
          onClick={() => dispatch(setPage(num))}
        >
          {num}
        </button>
      ))}

      <button
        disabled={page === totalPages}
        onClick={() => dispatch(setPage(page + 1))}
      >
        Next
      </button>
    </div>
  );
}

export default Pager;