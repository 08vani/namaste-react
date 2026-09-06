import React from "react";
import ReactDOM from "react-dom/client";

const parent = React.createElement("div", { id: "parent" }, [
  React.createElement("div", { id: "child", key: "1" }, [
    React.createElement("h1", { key: "child_1_1" }, "I'm H1 tag"),
    React.createElement("h2", { key: "child_1_2" }, "I'm H2 tag"),
  ]),
  React.createElement("div", { id: "child2", key: "2" }, [
    React.createElement("h1", { key: "child_2_1" }, "I'm H1 tag"),
    React.createElement("h2", { key: "child_2_2" }, "I'm H2 tag"),
  ]),
]);
const heading = React.createElement("h1", {}, "Hello World from React!");
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);
