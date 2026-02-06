import React, { useState } from 'react';
import "../styles/booking.css"
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Booking = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    service: ''
  });

  const [errors, setErrors] = useState({});

  const today = new Date().toISOString().split('T')[0]; // yyyy-mm-dd

  const validate = () => {
    const newErrors = {};

    // Name
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    // Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Enter a valid email address';
    }

    // Phone (10–15 digits, numbers only)
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = 'Enter a valid mobile number';
    }

    // Date (no past dates)
    if (!formData.date) {
      newErrors.date = 'Date is required';
    } else if (formData.date < today) {
      newErrors.date = 'You cannot select a past date';
    }

    // Service
    if (!formData.service) {
      newErrors.service = 'Please select a service';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Allow only numbers in phone field
    if (name === 'phone' && !/^\d*$/.test(value)) return;

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    toast.success('Booking submitted successfully!', {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    }); 
    // Send data to backend here
  };

  return (
    <section id="booking" className="section">
      <div className="container">
        <h2>Book an Appointment</h2>

        <form id="booking-form" onSubmit={handleSubmit} noValidate>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && <small className="error">{errors.name}</small>}

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <small className="error">{errors.email}</small>}

          <input
            type="tel"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
            maxLength="15"
          />
          {errors.phone && <small className="error">{errors.phone}</small>}

          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            min={today}
          />
          {errors.date && <small className="error">{errors.date}</small>}

          <select
            name="service"
            value={formData.service}
            onChange={handleChange}
          >
            <option value="">Select Service</option>
            <option value="Nutrition Plan">Nutrition Plan</option>
            <option value="Weight Management">Weight Management</option>
            <option value="Consultation">Consultation</option>
          </select>
          {errors.service && <small className="error">{errors.service}</small>}

          <button type="submit" className="cta-button">
            Book Now
          </button>
        </form>
      </div>
       {/* Toast Container */}
      <ToastContainer />
    </section>
  );
};

export default Booking;
