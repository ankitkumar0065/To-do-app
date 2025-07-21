function AddTODO() {
  return (
    <div className="todo-container">
      <div className="row My-row ">
        <div className="col-6">
          <input
            type="text"
            className="form-control"
            placeholder="TO DO HERE"
          />
        </div>
        <div className="col-4">
          <input type="date" className="form-control" />
        </div>
        <div class="col-2">
          <button type="button" className="btn btn-success My-btn">
            ADD
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddTODO;
