import { Link } from "react-router-dom";
import "../App.css";

function ConfirmedBooking() {
  return (
    <div className="confirmed-container">
      <div className="confirmed-card">
        <h2>Booking Confirmed!</h2>
        <p>Your reservation has been submitted successfully.</p>

        <div className="back-home">
          <Link to="/">
            <button className="primary-btn">Back to Home</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ConfirmedBooking;