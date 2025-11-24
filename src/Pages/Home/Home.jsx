import React, { useState } from "react";
import "./Home.css";

const Home = () => {
  const [date, setDate] = useState(Date.now);
  const [selectedDate, setSelectedDate] = useState(null);
  const [bookingDate, setBookingDate] = useState(null);
  const [error, setError] = useState("");

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toDateString();
  };

  const handleDateChange = (event) => {
    const selectedDateString = event.target.value;
    setError("");

    if (selectedDateString) {
      const dateParts = selectedDateString.split("-");
      if (dateParts.length === 3 && dateParts[0].length !== 4) {
        setError("Please enter a valid date with a 4-digit year");
        setSelectedDate(null)
        setBookingDate(null);
        return;
      }


      const selectedDate = new Date(selectedDateString);
      const today = new Date();
      today.setHours(0, 0, 0, 0); // Compare with the start of today

      if (selectedDate < today) {
        setError("Please select a date from today onwards.");
        setSelectedDate(null);
        setBookingDate(null);
        return;
      }

      setSelectedDate(selectedDate);
      calculateBookingDate(selectedDate);
    } else {
      setSelectedDate(null);
      setBookingDate(null);
    }
  };

  const calculateBookingDate = (date) => {
    if (date) {
      const bookingDateTime = new Date(
        date.getTime() - 60 * 24 * 60 * 60 * 1000
      );
      setBookingDate(bookingDateTime);
    } else {
      setBookingDate(null);
    }
  };

  return (
    <>
      <div className="home-container">
        <div className="main-heading">
          <h1>IRCTC TICKET DATE CALCULATOR</h1>
          <p>
            60 Days Advance Date Calculator, Book Tickets at <a href="https://www.irctc.co.in/">IRCTC</a>
          </p>
        </div>
        <div className="today-check">
          <h1>
            Today you can book tickets for journey date till <span>{formatDate(date + 60 * 24 * 60 * 60 * 1000)}</span>
          </h1>
          <p>
            The above date is calculated assuming the train starts from the
            starting station on the same day.
          </p>
          <p>
            Calculate when you can start booking IRCTC ticket for any travel
            date, add the booking date to your favourite calender and get
            notified on the booking day.
          </p>
          <p>
            The date on which the particular train starts from the starting
            station should be mentioned as Date of Journey.
          </p>
        </div>
        <div className="input-date">
          <label htmlFor="trainDate">Enter the date of journey: </label>
          <input type="date" placeholder="Enter the date of journey" name="trainDate" onChange={handleDateChange} />
        </div>
        x
        <div className="booking-date">
          {error && 
          <h1><span>{error}</span></h1>
          }
          {bookingDate && (
            <h1>Booking will open on:  <span>{formatDate(bookingDate)} 08:00 AM IST</span></h1>
          )}
        </div>

      </div>
    </>
  );
};

export default Home;