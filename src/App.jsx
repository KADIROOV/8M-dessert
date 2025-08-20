import React from "react";
import "./index.css";
import Desserts from "./components/Desserts";
import YourCart from "./components/YourCart";
import { useFetch } from "./hooks/useFetch";

export default function App() {
  const { data, error, loading } = useFetch(
    "https://json-api.uz/api/project/dessertss/desserts"
  );
  return (
    <div className="container">
      {loading && (
        <div style={{ width: "70%" }}>
          <h1>Loading...</h1>
        </div>
      )}
      {data && <Desserts desserts={data.data} />}
      <YourCart />
    </div>
  );
}
