import { checklistItems } from "../data/checklistItems";
import { useLocalStorage } from "../hooks/useLocalStorage";

function Safety() {
  // list of the indexes that the user checked
  const [done, setDone] = useLocalStorage("trustcheck_safety", []);

  function toggleItem(index) {
    if (done.includes(index)) {
      setDone(done.filter((item) => item !== index));
    } else {
      setDone([...done, index]);
    }
  }

  const percent = Math.round((done.length / checklistItems.length) * 100);

  let message = "Let's start. Every tick makes you safer.";
  if (percent === 100) {
    message = "Perfect! You are a hard target for scammers.";
  } else if (percent >= 60) {
    message = "Good job, only a few things left.";
  } else if (percent >= 30) {
    message = "Nice start, keep going.";
  }

  return (
    <div className="page narrow">
      <h1>My safety checklist</h1>
      <p className="page-sub">Tick what you already do. Your answers are saved in this browser.</p>

      <div className="card">
        <div className="progress-top">
          <p className="progress-number">{percent}%</p>
          <p>{message}</p>
        </div>

        <div className="progress-outer">
          <div className="progress-inner" style={{ width: percent + "%" }}></div>
        </div>

        <div className="safety-list">
          {checklistItems.map((item, index) => (
            <label key={index} className="safety-item">
              <input
                type="checkbox"
                checked={done.includes(index)}
                onChange={() => toggleItem(index)}
              />
              <span>{item}</span>
            </label>
          ))}
        </div>

        <button className="btn btn-light small" onClick={() => setDone([])}>Reset</button>
      </div>
    </div>
  );
}

export default Safety;
