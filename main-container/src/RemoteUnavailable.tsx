import React from "react";

type RemoteUnavailableProps = {
  appName: string;
};

const RemoteUnavailable = ({ appName }: RemoteUnavailableProps) => (
  <div
    style={{
      display: "grid",
      placeItems: "center",
      minHeight: "50vh",
      padding: "2rem",
      textAlign: "center",
    }}
  >
    <div>
      <h2 style={{ marginBottom: "0.75rem" }}>{appName} is unavailable</h2>
      <p style={{ margin: 0, color: "#555" }}>
        The remote app could not be loaded. Confirm that its dev server is
        running and exposing <code>remoteEntry.js</code>.
      </p>
    </div>
  </div>
);

export default RemoteUnavailable;
