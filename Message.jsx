import React from "react";

function StatusMessage({ status }) {
  const styles = {
    success: {
      border: "3px solid green",
      color:"white",
      background: "green",
      padding: "15px",
      borderRadius: "10px",
      fontSize: "22px",
      fontWeight: "bold",
      marginBottom: "20px",
      textAlign: "center"
    },
    error: {
      border: "3px solid red",
      color: "white",
      background: "red",
      padding: "15px",
      borderRadius: "10px",
      fontSize: "22px",
      fontWeight: "bold",
      marginBottom: "20px",
      textAlign: "center"
    },
    warning: {
      border: "3px solid orange",
      color: "white",
      background: "orange",
      padding: "15px",
      borderRadius: "12px",
      fontSize: "22px",
      fontWeight: "bold",
      marginBottom: "20px",
      textAlign: "center"
    }
  };

  return <div style={styles[status]}>{status.toUpperCase()}</div>;
}

export default function Message() {
  return (
    <div style={{ width: "350px", margin: "40px auto",  }}>
      <StatusMessage status="success" />
      <StatusMessage status="error" />
      <StatusMessage status="warning" />
    </div>
  );
}