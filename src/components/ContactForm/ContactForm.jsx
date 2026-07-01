import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import './ContactForm.css';
import { motion } from 'framer-motion';

const SERVICE_ID = 'service_t7ydbl8';
const TEMPLATE_ID_OWNER = 'template_xr31s4j';
const TEMPLATE_ID_CLIENT = 'template_d02xx3s';
const PUBLIC_KEY = 'hN3AQgKKlQNWQI4hp';

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    guests: '',
    mealType: '',
    selectedMeals: [],
  });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleMealSelect = (mealType) => {
    setFormData({ ...formData, mealType });
  };

  const handleMealCheckbox = (meal) => {
    const updatedMeals = formData.selectedMeals.includes(meal)
      ? formData.selectedMeals.filter(m => m !== meal)
      : [...formData.selectedMeals, meal];
    setFormData({ ...formData, selectedMeals: updatedMeals });
  };

  const mealSuggestions = {
    Lunch: [
      'Grilled Salmon with Vegetables',
      'Chicken Caesar Salad',
      'Beef Burger with Fries',
      'Pasta Carbonara'
    ],
    Dinner: [
      'Grilled Ribeye Steak',
      'Lobster Thermidor',
      'Duck Confit',
      'Seafood Paella'
    ],
    Breakfast: [
      'Eggs Benedict',
      'French Toast with Berries',
      'Avocado Toast',
      'Pancakes with Maple Syrup'
    ]
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    const message = `
Order Details:
- Name: ${formData.name}
- Email: ${formData.email}
- Phone: ${formData.phone}
- Number of Guests: ${formData.guests}
- Meal Type: ${formData.mealType}
- Selected Meals: ${formData.selectedMeals.length > 0 ? formData.selectedMeals.join(', ') : 'None selected'}
    `.trim();

    const templateParams = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      guests: formData.guests,
      mealType: formData.mealType,
      selectedMeals: formData.selectedMeals.join(', '),
      message: message,
      to_email: 'zakarianassiri101@gmail.com',
    };

    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID_OWNER, templateParams, PUBLIC_KEY);

      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID_CLIENT,
        { ...templateParams, to_email: formData.email },
        PUBLIC_KEY
      );

      setStatus('success');
      setFormData({ name: '', email: '', phone: '', guests: '', mealType: '', selectedMeals: [] });
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 350 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 1 }}
    >
      <form onSubmit={handleSubmit} className="contact-form bg-dark text-light p-5">
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
          className="form-control mb-3 rounded-0"
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
          className="form-control mb-3 rounded-0"
        />
        <input
          type="tel"
          name="phone"
          placeholder="Phone"
          value={formData.phone}
          onChange={handleChange}
          className="form-control mb-3 rounded-0"
        />
        <input
          type="number"
          name="guests"
          placeholder="Number of Guests"
          value={formData.guests}
          onChange={handleChange}
          required
          className="form-control mb-3 rounded-0"
          min="1"
        />
        <div className="mb-3">
          <label className="text-light mb-2">Select Meal Type:</label>
          <div className="d-flex gap-2 flex-wrap">
            <button
              type="button"
              className={`btn ${formData.mealType === 'Lunch' ? 'btn-success' : 'btn-outline-success'} rounded-0`}
              onClick={() => handleMealSelect('Lunch')}
            >
              Lunch
            </button>
            <button
              type="button"
              className={`btn ${formData.mealType === 'Dinner' ? 'btn-success' : 'btn-outline-success'} rounded-0`}
              onClick={() => handleMealSelect('Dinner')}
            >
              Dinner
            </button>
            <button
              type="button"
              className={`btn ${formData.mealType === 'Breakfast' ? 'btn-success' : 'btn-outline-success'} rounded-0`}
              onClick={() => handleMealSelect('Breakfast')}
            >
              Breakfast
            </button>
          </div>
          {formData.mealType && (
            <div className="mt-3 p-3 bg-secondary rounded">
              <p className="mb-2 text-light fw-bold">Suggestions for {formData.mealType}:</p>
              <ul className="mb-0 text-light">
                {mealSuggestions[formData.mealType].map((suggestion, index) => (
                  <li key={index}>
                    <label className="d-flex align-items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.selectedMeals.includes(suggestion)}
                        onChange={() => handleMealCheckbox(suggestion)}
                        className="form-check-input"
                      />
                      {suggestion}
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <button 
          type="submit" 
          disabled={status === 'sending'}
          className="btn btn-success btn-lg rounded-0 mt-4"
        >
          {status === 'sending' ? 'Sending...' : 'Send'}
        </button>

        {status === 'success' && <p className="text-success mt-3">Message sent! Check your email for confirmation.</p>}
        {status === 'error' && <p className="text-danger mt-3">Something went wrong. Try again.</p>}
      </form>
    </motion.div>
  );
}

export default ContactForm;