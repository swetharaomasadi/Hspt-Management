import React, { useState, useEffect } from 'react';
import api from '../services/api';

function PatientDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const response = await api.get('/appointments/patient');
      setAppointments(response.data);
      setLoading(false);
    } catch (error) {
      setError('Failed to fetch appointments: ' + error.message);
      setLoading(false);
    }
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
      <h1 className="text-3xl font-bold text-gray-800 mb-8">My Appointments</h1>
      
      <div className="grid gap-6">
        {appointments.map((appointment) => (
          <div
            key={appointment._id}
            className="bg-white rounded-lg shadow-lg p-6"
          >
            <div className="flex justify-between items-center mb-4">
              <div>
                <h2 className="text-xl font-semibold text-gray-800">
                  Dr. {appointment.doctor.name}
                </h2>
                <p className="text-gray-600">{appointment.doctor.specialization}</p>
              </div>
              <div className="text-right">
                <p className="text-gray-700 font-medium">
                  {new Date(appointment.date).toLocaleDateString()}
                </p>
                <p className="text-gray-600">
                  {appointment.time}
                </p>
              </div>
            </div>
            
            <div className="flex items-center mt-4">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                appointment.status === 'confirmed' 
                  ? 'bg-green-100 text-green-800'
                  : appointment.status === 'pending'
                  ? 'bg-yellow-100 text-yellow-800'
                  : 'bg-red-100 text-red-800'
              }`}>
                {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
              </span>
            </div>
          </div>
        ))}

        {appointments.length === 0 && (
          <div className="text-center text-gray-500 py-8">
            No appointments found. Book an appointment with a doctor to get started.
          </div>
        )}
      </div>
    </div>
  );
}

export default PatientDashboard;