const App = () => {
  const postApi = async () => {
    const res = await fetch("http://localhost:3000/user", { method: "post" });
    console.log("res", res);
  };
  const patchApi = async () => {
    const res = await fetch(
      "http://localhost:3000/user/6b1d4a0d12b3e2bd9ba1f243",
      { method: "PATCH" },
    );
    console.log("res", res);
  };
  const putApi = async () => {
    const res = await fetch(
      "http://localhost:3000/user/6b1d4a0d12b3e2bd9ba1f243",
      { method: "put" },
    );
    console.log("res", res);
  };
  const getApi = async () => {
    const res = await fetch("http://localhost:3000/user");
    console.log("res", res);
  };
  const getSingleApi = async () => {
    const res = await fetch(
      "http://localhost:3000/user/6b1d4a0d12b3e2bd9ba1f243",
    );
    console.log("res", res);
  };
  const deleteSingleApi = async () => {
    const res = await fetch(
      "http://localhost:3000/user/6b1d4a0d12b3e2bd9ba1f243",
      { method: "delete" },
    );
    console.log("res", res);
  };
  return (
    <div>
      <button onClick={() => postApi()}>post Api</button>
      <button onClick={() => patchApi()}>patch Api</button>
      <button onClick={() => putApi()}>put Api</button>
      <button onClick={() => getApi()}>get all Api</button>
      <button onClick={() => getSingleApi()}>get single Api</button>
      <button onClick={() => deleteSingleApi()}>delete single Api</button>
    </div>
  );
};

export default App;
