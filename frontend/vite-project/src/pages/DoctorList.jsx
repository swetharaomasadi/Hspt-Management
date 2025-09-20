import React, { useState, useEffect } from 'react';
import { getDoctors } from '../services/api';

function DoctorList() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      console.log('Fetching doctors...');
      const response = await getDoctors();
      console.log('Doctors data:', response.data);
      setDoctors(Array.isArray(response.data) ? response.data : []);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching doctors:', error);
      setError('Failed to fetch doctors: ' + (error.response?.data?.message || error.message));
      setLoading(false);
    }
  };

  const handleBooking = (doctor) => {
    setSelectedDoctor(doctor);
  };

  const handleDateChange = (e) => {
    setSelectedDate(e.target.value);
  };

  const handleTimeChange = (e) => {
    setSelectedTime(e.target.value);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-red-500 text-xl">{error}</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Available Doctors</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {doctors.map((doctor) => (
          <div
            key={doctor._id}
            className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
          >
            <div className="flex items-center mb-4">
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                <span className="text-2xl text-gray-600">
                  {doctor.name.charAt(0)}
                </span>
              </div>
              <div className="ml-4">
                <h2 className="text-xl font-semibold text-gray-800">
                  {doctor.name}
                </h2>
                <p className="text-gray-600">{doctor.specialization}</p>
              </div>
            </div>
            
            <div className="space-y-2 mb-4">
              <p className="text-gray-700">
                <span className="font-medium">Experience:</span> {doctor.experience} years
              </p>
              <p className="text-gray-700">
                <span className="font-medium">Fee:</span> ?{doctor.fee}
              </p>
            </div>

            <button
              onClick={() => handleBooking(doctor)}
              className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition-colors duration-300"
            >
              Book Appointment
            </button>
          </div>
        ))}
      </div>

      {selectedDoctor && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h2 className="text-2xl font-bold mb-4">Book Appointment</h2>
            <p className="mb-4">
              Doctor: {selectedDoctor.name} ({selectedDoctor.specialization})
            </p>
            
            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-2">Select Date:</label>
                <input
                  type="date"
                  className="w-full border rounded-md p-2"
                  value={selectedDate}
                  onChange={handleDateChange}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
              
              <div>
                <label className="block text-gray-700 mb-2">Select Time:</label>
                <select
                  className="w-full border rounded-md p-2"
                  value={selectedTime}
                  onChange={handleTimeChange}
                >
                  <option value="">Select a time slot</option>
                  <option value="09:00">09:00 AM</option>
                  <option value="10:00">10:00 AM</option>
                  <option value="11:00">11:00 AM</option>
                  <option value="12:00">12:00 PM</option>
                  <option value="14:00">02:00 PM</option>
                  <option value="15:00">03:00 PM</option>
                  <option value="16:00">04:00 PM</option>
                  <option value="17:00">05:00 PM</option>
                </select>
              </div>

              <div className="flex space-x-4">
                <button
                  className="flex-1 bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition-colors duration-300"
                  onClick={() => {
                    // Handle booking confirmation
                    setSelectedDoctor(null);
                    setSelectedDate('');
                    setSelectedTime('');
                  }}
                >
                  Confirm
                </button>
                <button
                  className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-400 transition-colors duration-300"
                  onClick={() => {
                    setSelectedDoctor(null);
                    setSelectedDate('');
                    setSelectedTime('');
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default DoctorList;
