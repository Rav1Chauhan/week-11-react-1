import { useEffect, useState } from "react";
import useFetch from "./assets/hooks/usefetch";
import usePrev from "./assets/hooks/usePrev";
import useDebounce from "./assets/hooks/useDebounce";
function App() {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 500);
  const { data, loading, error } = useFetch(
    "https://jsonplaceholder.typicode.com/users",
  );
  const [count, setCount] = useState(0);
  const prevCount = usePrev(count);
  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>Error: {error.message}</h2>;
  return (
    <>
      <h2>Current Count: {count}</h2>
      <h2>Previous Count: {prevCount ?? "None"}</h2>

      <button onClick={() => setCount(count + 1)}>Increment</button>

      {data.map((user) => (
        <div key={user.id}>{user.name}</div>
      ))}

      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <p>Typing: {search}</p>

      <p>Debounced: {debouncedSearch}</p>
    </>
  );
}

export default App;
