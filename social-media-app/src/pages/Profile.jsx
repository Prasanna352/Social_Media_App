import React from "react";

export default function Profile() {
  const email = localStorage.getItem("email");
  return (
    <div>
      <h2>Welcome, {email || "User"}!</h2>
      <p>You are logged in.</p>
    </div>
  );
}
