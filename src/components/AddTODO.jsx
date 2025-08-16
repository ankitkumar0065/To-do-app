import { useState } from "react";

function AddTODO({ onAdd }) {
  const [input, setInput] = useState("");
  const [date, setDate] = useState("");

  const handleAdd = () => {
    const name = input.trim();
    if (!name) return;        // empty todo mat add karo
    // date optional hai; agar blank hai to bhi add kar sakte ho
    onAdd(name, date);
    setInput("");             // clear inputs
    setDate("");
  };

  const canAdd = input.trim().length > 0; // button enable/disable

  return (
    <div className="todo-container">
      <div className="row">
        <div className="col-6">
          <input
            type="text"
            className="form-control"
            placeholder="TO DO HERE"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </div>
        <div className="col-4">
          <input
            type="date"
            className="form-control"
            value={date}
            onChange={(e) => setDate(e.target.value)} // yyyy-mm-dd
          />
        </div>
        <div className="col-2">
          <button
            type="button"
            className="btn btn-success My-btn"
            onClick={handleAdd}
            disabled={!canAdd}
            title={canAdd ? "Add todo" : "Type something first"}
          >
            ADD
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddTODO;
