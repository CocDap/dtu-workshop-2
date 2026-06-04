export default function WorkshopCard({
    workshop,
    checkedIn,
    onCheckIn
  }) {
  
    return (
      <div className="workshop-card">
  
        <h3>{workshop.name}</h3>
  
        <p>
          ID: {workshop.id}
        </p>
  
        <p>
          Check Ins:
          {" "}
          {workshop.checkInCount}
        </p>
  
        <p>
          Status:
          {" "}
          {
            checkedIn
              ? "Checked In"
              : "Not Checked In"
          }
        </p>
  
        <button
          disabled={checkedIn}
          onClick={() =>
            onCheckIn(workshop.id)
          }
        >
          {
            checkedIn
              ? "Done"
              : "Check In"
          }
        </button>
  
      </div>
    );
  }

  