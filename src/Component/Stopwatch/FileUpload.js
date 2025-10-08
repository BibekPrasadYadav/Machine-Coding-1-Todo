import { useRef, useState } from "react";
export default function FileUpload() {
  const inputRef = useRef(null);
  const handleUpload = () => {
    inputRef.current.click();
  };
  const [file, setFile] = useState(null);
  const handleFileChange = (e) => {
    console.log(e.target.files[0]);
    setFile(e.target.files[0]);
  };
  return (
    <>
      <button onClick={handleUpload}>Upload File</button>
      <div>
        File: {file?.name}
        <br />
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
