import { useState } from 'react';
import { ArrowLeft, Stethoscope, Calendar, User, Activity, Search, Phone, MapPin, Clock, FileText, Heart } from 'lucide-react';

export default function DoctorPortal({ onBack, user }) {
  const [searchId, setSearchId] = useState('');
  const [selectedPatient, setSelectedPatient] = useState(null);

  const mockPatients = [
    {
     id: 'MID-001234',
    name: 'Rahel Melaku',
    age: 25,
    gender: 'Female',
    phone: '+251-911-123456',
    address: 'Addis Ababa, Ethiopia',
    bloodType: 'O+',
    lastVisit: '2024-01-15',
    allergies: ['Penicillin', 'Peanuts'],
      conditions: ['Hypertension', 'Diabetes Type 2'],
      medications: ['Metformin 500mg', 'Lisinopril 10mg'],
      visits: [
        { date: '2024-01-15', hospital: 'Black Lion Hospital', doctor: 'Dr. Bereket Assefa', diagnosis: 'Routine Checkup' },
        { date: '2023-12-10', hospital: 'Tikur Anbessa Hospital', doctor: 'Dr. Hanna Solomon', diagnosis: 'Hypertension Follow-up' },
        { date: '2023-11-05', hospital: 'Black Lion Hospital', doctor: 'Dr. Bereket Assefa', diagnosis: 'Diabetes Management' },
      ],
      vitals: {
        bloodPressure: '140/90',
        heartRate: '78 bpm',
        temperature: '36.7°C',
        weight: '75 kg',
        height: '175 cm'
      }
    }
  ];

  const upcomingAppointments = [
    { id: 1, patient: 'Meseret Bekele', time: '09:00 AM', condition: 'Follow-up' },
    { id: 2, patient: 'Rahel Melaku', time: '10:30 AM', condition: 'New Patient' },
    
  ];

  const searchPatient = () => {
    if (searchId === 'MID-00123') {
      setSelectedPatient(mockPatients[0]);
    } else {
      setSelectedPatient(null);
      alert('Patient not found. Try searching for "MID-001234"');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200">
      
      
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button onClick={onBack} className="p-2 bg-transparent border-none cursor-pointer">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Doctor Dashboard</h1>
                <p className="text-gray-600">
                  {user ? `${user.name} - Black Lion Hospital` : 'Dr. Bereket Assefa - Black Lion Hospital'}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Stethoscope className="w-5 h-5 text-blue-600" />
              {user && (
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                  {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                </span>
              )}
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold border border-blue-600 text-blue-600">
                On Duty
              </span>
            </div>
          </div>
        </div>
      </header>

      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        
        <div className="flex justify-center mb-10">
          <div className="flex bg-white shadow-lg rounded-full px-4 py-2 w-full md:w-1/2 lg:w-1/3 items-center">
            <Search className="w-5 h-5 text-blue-500 mr-2" />
            <input
              type="text"
              placeholder="Enter MedID..."
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              className="flex-1 border-none focus:ring-0 outline-none text-gray-700 placeholder-gray-400"
            />
            <button
              onClick={searchPatient}
              className="ml-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-1 rounded-full font-medium shadow"
            >
              Search
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
         
          <div className="lg:col-span-2">
            {selectedPatient ? (
              <div className="bg-white shadow-xl rounded-2xl p-6 relative overflow-hidden">
                
                <div className="mb-6 border-b pb-4">
                  <h2 className="text-2xl font-bold text-blue-700">{selectedPatient.name}</h2>
                  <p className="text-sm text-gray-500">MedID: {selectedPatient.id}</p>
                </div>

                
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-blue-50 p-4 rounded-lg shadow-inner">
                    <h4 className="font-semibold mb-2 text-blue-600">Patient Info</h4>
                    <p><strong>Age:</strong> {selectedPatient.age}</p>
                    <p><strong>Gender:</strong> {selectedPatient.gender}</p>
                    <p><strong>Blood Type:</strong> {selectedPatient.bloodType}</p>
                    <p><strong>Last Visit:</strong> {selectedPatient.lastVisit}</p>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg shadow-inner">
                    <h4 className="font-semibold mb-2 text-blue-600">Contact</h4>
                    <p className="flex items-center"><Phone className="w-4 h-4 mr-2 text-gray-400" /> {selectedPatient.phone}</p>
                    <p className="flex items-center"><MapPin className="w-4 h-4 mr-2 text-gray-400" /> {selectedPatient.address}</p>
                  </div>
                </div>

                
                <div className="mt-6">
                  <h4 className="font-semibold text-blue-600 mb-2">Conditions</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedPatient.conditions.map((c, i) => (
                      <span key={i} className="px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">{c}</span>
                    ))}
                  </div>
                </div>

                <div className="mt-6">
                  <h4 className="font-semibold text-blue-600 mb-2">Medications</h4>
                  <ul className="list-disc list-inside text-sm text-gray-700">
                    {selectedPatient.medications.map((m, i) => <li key={i}>{m}</li>)}
                  </ul>
                </div>

                {/* Notepad style history */}
                <div className="mt-8 bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded shadow-inner">
                  <h4 className="font-semibold text-yellow-800 mb-2">Past History Notes</h4>
                  <ul className="list-disc list-inside text-sm text-gray-800 space-y-1">
                    {selectedPatient.visits.map((v, i) => (
                      <li key={i}>
                        <strong>{v.date}</strong> – {v.hospital}, {v.doctor}: {v.diagnosis}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow p-12 text-center">
                <User className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-600 mb-2">No Patient Selected</h3>
                <p className="text-gray-500">Enter a MedID above to view patient records.</p>
              </div>
            )}
          </div>

          
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow p-6">
              <h3 className="text-lg font-semibold mb-4 text-blue-700">Today's Appointments</h3>
              <div className="space-y-3">
                {upcomingAppointments.map((appointment) => (
                  <div key={appointment.id} className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <div>
                      <p className="font-medium text-sm">{appointment.patient}</p>
                      <p className="text-xs text-gray-600">{appointment.condition}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{appointment.time}</p>
                      <Clock className="w-4 h-4 text-gray-400 ml-auto" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow p-6">
              <h3 className="text-lg font-semibold mb-4 text-blue-700">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full flex items-center border border-gray-200 rounded px-4 py-2 hover:bg-blue-50">
                  <FileText className="w-4 h-4 mr-2" /> New Record
                </button>
                <button className="w-full flex items-center border border-gray-200 rounded px-4 py-2 hover:bg-blue-50">
                  <Calendar className="w-4 h-4 mr-2" /> Schedule Appointment
                </button>
                <button className="w-full flex items-center border border-gray-200 rounded px-4 py-2 hover:bg-blue-50">
                  <Heart className="w-4 h-4 mr-2" /> Emergency Protocol
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
