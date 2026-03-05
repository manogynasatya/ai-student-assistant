import { useState } from "react";
import axios from "axios";

function App() {

  const [text,setText] = useState("");
  const [mode,setMode] = useState("explain");
  const [response,setResponse] = useState("");
  const [loading,setLoading] = useState(false);

  const handleSubmit = async () => {

    setLoading(true);

    const res = await axios.post("http://localhost:5000/ask",{
      text,
      mode
    });

    setResponse(res.data.answer);
    setLoading(false);
  };

  return (
    <div style={{maxWidth:"700px",margin:"auto",padding:"20px"}}>

      <h2>AI Student Assistant</h2>

      <textarea
        rows="5"
        style={{width:"100%"}}
        placeholder="Enter question..."
        value={text}
        onChange={(e)=>setText(e.target.value)}
      />

      <br/><br/>

      <select onChange={(e)=>setMode(e.target.value)}>
        <option value="explain">Explain Concept</option>
        <option value="summarize">Summarize</option>
        <option value="notes">Generate Study Notes</option>
      </select>

      <br/><br/>

      <button onClick={handleSubmit}>Ask AI</button>

      {loading && <p>Generating response...</p>}

      <h3>Response</h3>
      <p>{response}</p>

    </div>
  );
}

export default App;