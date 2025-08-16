/* Reusable TodoItem: ek card/row + delete button */
function TodoItem({ id, name, date, onDelete }) {
  // Helper: date ko DD/MM/YYYY me dikhana (agar date aayi ho to)
  const formatDate = (iso) => {
    if (!iso) return "";
    const [y, m, d] = iso.split("-");
    return `${d}/${m}/${y}`;
  };

  return (
    <div className="todo-container">
      <div className="row My-row">
        <div className="col-6">{name}</div>
        <div className="col-4">{formatDate(date)}</div>
        <div className="col-2">
          <button
            type="button"
            className="btn btn-danger My-btn"
            onClick={() => onDelete(id)}
            aria-label={`Delete ${name}`}
          >
            DELETE
          </button>
        </div>
      </div>
    </div>
  );
}

export default TodoItem;
