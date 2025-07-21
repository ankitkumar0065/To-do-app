function Item1() {
  let todoname = "BUY CHOCOLATES";
  let tododate = "18/07/2025";
  return (
    <div className="todo-container">
      <div className="row My-row">
        <div className="col-6">{todoname}</div>
        <div className="col-4">{tododate}</div>
        <div className="col-2">
          <button type="button" className="btn btn-danger My-btn">
            DELETE
          </button>
        </div>
      </div>
    </div>
  );
}

export default Item1;
