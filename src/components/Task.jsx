import React from "react";

function Task(props) {
  function handleClick() {
    props.onDelete(props.id);
  }

  const getBgColor = status => {
    switch (status) {
      case "Open":
        return "#ffffff";
      case "In Progress":
        return "#3498db";
      case "Done":
        return "#2ecc71";
      default:
        return "#fff";
    }
  };

  const getTextColor = status => {
    return status === "Open" ? "#333" : "white";
  };

  return (
    <div
      className="note"
      style={{ backgroundColor: getBgColor(props.status) }}
    >
      <div className="note-header">
        <h1
          style={{
            textDecoration: props.status === "Done" ? "line-through" : "none",
            color: getTextColor(props.status),
          }}
        >
          {props.title}
        </h1>
      </div>
      <p
        style={{
          textDecoration: props.status === "Done" ? "line-through" : "none",
          color: getTextColor(props.status),
        }}
      >
        {props.content}
      </p>
      <div className="note-footer">
        <button className="trash-btn" onClick={handleClick}>
          🗑️
        </button>
      </div>
    </div>
  );
}

export default Task;