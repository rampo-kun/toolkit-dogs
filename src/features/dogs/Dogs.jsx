import React from "react";
import { useGetRandomDogQuery } from "./dogApi";

function Dogs() {
  const { data, error, isLoading, refetch } = useGetRandomDogQuery();

  if (isLoading) return <p>Loading dog...</p>;
  if (error) return <p>Error fetching dog image</p>;

  return (
    <div>
      <h2>Random Dog</h2>
      <img src={data?.message} alt="Random Dog" width={300} />
      <br />
      <button onClick={() => refetch()}>Fetch Another</button>
    </div>
  );
}

export default Dogs;
