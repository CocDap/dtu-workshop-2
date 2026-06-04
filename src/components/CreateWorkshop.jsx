import { useState } from "react";

export default function CreateWorkshop({
  onCreate
}) {

  const [name, setName] = useState("");

  return (
    <div className="create-box">

      <input
        placeholder="Workshop name"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
      />

      <button
        onClick={() => {
          onCreate(name);
          setName("");
        }}
      >
        Create
      </button>

    </div>
  );
}

