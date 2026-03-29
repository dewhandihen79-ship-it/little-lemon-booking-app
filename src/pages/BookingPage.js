import BookingForm from "./components/BookingForm";
import "../App.css";

function BookingPage() {
  return (
    <div className="booking-container">
      <h2>Book a Table</h2>
      <div className="booking-card">
        <BookingForm />
      </div>
    </div>
  );
}

export default BookingPage;