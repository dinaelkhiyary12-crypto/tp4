import React from "react";

function Pagination(props) {
  return (
    <div className="pagination">
      <button disabled={props.currentPage === 1} onClick={()=>
        props.setCurrentPage(props.currentPage-1)}>◀</button>
      <span>Page {props.currentPage} / {props.totalPages}</span>
      <button disabled={props.currentPage === props.totalPages} onClick={()=>
        props.setCurrentPage(props.currentPage+1)}>▶</button>
    </div>
  );
}
export default Pagination;