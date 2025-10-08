import "./styles.css";
import Todo from "./Component/Todo/Todo";
import Stopwatch from "./Component/Stopwatch/Stopwatch";
import FileUpload from "./Component/Stopwatch/FileUpload";
import MemoHooks from "./Component/MemoHooks/MemoHooks";
import Pagination from "./Component/Pagination/Pagination";
import InfiniteScroll from "./Component/Pagination/InfiniteScroll";
import InfiniteV2 from "./Component/Pagination/InfiniteV2";
export default function App() {
  return (
    <div className="App">
      {/* <Todo /> */}

      {/* <Stopwatch /> */}
      {/* <FileUpload /> */}
      {/* <MemoHooks/> */}
      {/* <Pagination /> */}
      {/* <InfiniteScroll /> */}
      <InfiniteV2 />
    </div>
  );
}
