import { useMemo, useRef, useState } from "react";

function App() {
  const ref = useRef(null);

  const focusInput = () => ref.current?.focus();

  const data = useMemo(() => {
    return Array.from({ length: 100 }, () => Math.floor(Math.random() * 100));
  }, []);

  const [filterData, setFilterData] = useState(data);

  const handleClick = () => {
    setFilterData((prev) => prev.filter((item) => item % 2 === 0));
  };

  return (
    <>
      <input type="text" ref={ref} />
      <button onClick={focusInput}>focus</button>
      <ul>
        {filterData?.map((item, i) => {
          return <li key={i}>{item}</li>;
        })}
      </ul>

      <button onClick={handleClick}>click</button>
    </>
  );
}

export default App;