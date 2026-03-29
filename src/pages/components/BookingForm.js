import { useState } from "react";
import { useNavigate } from "react-router-dom";

function BookingForm() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    date: "",
    time: "",
    guests: 1,
    occasion: "Birthday",
  });

  const [error, setError] = useState("");

  const isFormValid =
    formData.date &&
    formData.time &&
    formData.guests >= 1 &&
    formData.guests <= 10;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.date) {
      setError("Please choose a date.");
      return;
    }

    if (!formData.time) {
      setError("Please choose a time.");
      return;
    }

    if (formData.guests < 1 || formData.guests > 10) {
      setError("Guests must be between 1 and 10.");
      return;
    }

    setError("");
    navigate("/confirmed");
  };

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="date">Choose date</label>
        <input
          type="date"
          id="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          aria-label="Choose date"
        />
      </div>

      <div>
        <label htmlFor="time">Choose time</label>
        <select
          id="time"
          name="time"
          value={formData.time}
          onChange={handleChange}
          aria-label="Choose time"
        >
          <option value="">Select time</option>
          <option value="17:00">17:00</option>
          <option value="18:00">18:00</option>
          <option value="19:00">19:00</option>
          <option value="20:00">20:00</option>
        </select>
      </div>

      <div>
        <label htmlFor="guests">Number of guests</label>
        <input
          type="number"
          id="guests"
          name="guests"
          min="1"
          max="10"
          value={formData.guests}
          onChange={handleChange}
          aria-label="Number of guests"
        />
      </div>

      <div>
        <label htmlFor="occasion">Occasion</label>
        <select
          id="occasion"
          name="occasion"
          value={formData.occasion}
          onChange={handleChange}
          aria-label="Occasion"
        >
          <option value="Birthday">Birthday</option>
          <option value="Anniversary">Anniversary</option>
        </select>
      </div>

      {error && <p className="error-text">⚠ {error}</p>}

      <button
        className="primary-btn"
        type="submit"
        disabled={!isFormValid}
      >
        Make Your Reservation
      </button>
    </form>
  );
}

export default BookingForm;