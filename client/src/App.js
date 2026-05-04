import { useState } from "react";
import axios from "axios";

function App() {
  const [type, setType] = useState("blog");
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    setLoading(true);
    setResult("");

    try {
      const res = await axios.post("http://localhost:5000/generate", {
        type,
        input,
      });

      setResult(res.data.result);
    } catch (err) {
      setResult("Error generating content");
    }

    setLoading(false);
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h2>AI Content Generator</h2>

      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="blog">Blog</option>
        <option value="email">Email</option>
        <option value="product">Product Description</option>
      </select>

      <br /><br />

      <input
        type="text"
        placeholder="Enter topic..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{ width: "300px", padding: "8px" }}
      />

      <br /><br />

      <button onClick={generate}>
        {loading ? "Generating..." : "Generate"}
      </button>

      <h3>Result:</h3>
      <p style={{ whiteSpace: "pre-line" }}>{result}</p>
    </div>
  );
}

export default App;