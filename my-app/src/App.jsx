import React from "react";
// StudentCard Component (Reusable)
function StudentCard(props) {
  return (
    <div className="card m-3" style={{ width: "18rem" }}>
      <div className="card-body text-center">
        <h5 className="card-title">{props.name}</h5>
        <h6 className="card-subtitle mb-2 text-muted">{props.course}</h6>
        <p className="card-text">Roll No: {props.roll}</p>
      </div>
    </div>
  );
}

// Main App Component
function App() {
  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Student ID Cards</h2>

      <div className="d-flex justify-content-center flex-wrap">
        {/* First Student */}
        <StudentCard name="Ali" course="React" roll="101" />

        {/* Second Student */}
        <StudentCard name="Sara" course="jQuery" roll="102" />

        {/* Third Student */}
        <StudentCard name="Ahmed" course="JavaScript" roll="103" />
      </div>
    </div>
  );
}

export default App;
