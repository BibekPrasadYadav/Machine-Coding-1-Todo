import { useRef, useState } from "react";

export default function FileUpload() {
  const inputRef = useRef(null);
  const fileTextRef = useRef(null);
  const [file, setFile] = useState(null);

  const handleUpload = () => {
    inputRef.current.click();
    fileTextRef.current.style.background = "red";
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  return (
    <>
      <button onClick={handleUpload}>Upload File</button>
      <div>
        <div ref={fileTextRef}>File: {file?.name}</div>
        Size: {file?.size}
      </div>
      <input
        ref={inputRef}
        type="file"
        onChange={handleFileChange}
        style={{ display: "none" }}
      />
    </>
  );
}
