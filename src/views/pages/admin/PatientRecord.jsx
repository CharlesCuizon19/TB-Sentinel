import React from "react";

function PatientRecord() {
  const patients = [
    {
      id: 1,
      name: "John Dave Santos",
      age: 56,
      address: "P-7 Poblacion Val, City",
      diagnosisDate: "11/02/2025",
      status: "Under Treatment",
    },
    {
      id: 2,
      name: "Mark Angelo Paolemo",
      age: 64,
      address: "P-1 Poblacion Val, City",
      diagnosisDate: "11/02/2025",
      status: "Active",
    },
    {
      id: 3,
      name: "Robert Tim Horton",
      age: 48,
      address: "P-6 Sinayawan Val, City",
      diagnosisDate: "11/02/2025",
      status: "Under Treatment",
    },
    {
      id: 4,
      name: "Angela Tom Cat",
      age: 53,
      address: "Karang-ay DGKD Val, City",
      diagnosisDate: "11/02/2025",
      status: "Under Treatment",
    },
    {
      id: 5,
      name: "Jett Sage Omen",
      age: 28,
      address: "Karang-ay DGKD Val, City",
      diagnosisDate: "11/02/2025",
      status: "Under Treatment",
    },
    {
      id: 6,
      name: "Chamber Roten",
      age: 51,
      address: "Karang-ay DGKD Val, City",
      diagnosisDate: "11/02/2025",
      status: "Recovered",
    },
    {
      id: 7,
      name: "Avash Sum Vagon",
      age: 29,
      address: "Karang-ay DGKD Val, City",
      diagnosisDate: "11/02/2025",
      status: "Recovered",
    },
    {
      id: 8,
      name: "Ash Lhoum Khagrawn",
      age: 9,
      address: "Karang-ay DGKD Val, City",
      diagnosisDate: "11/02/2025",
      status: "Under Treatment",
    },
    {
      id: 9,
      name: "Azawa Sakuragi",
      age: 66,
      address: "Karang-ay DGKD Val, City",
      diagnosisDate: "11/02/2025",
      status: "Under Treatment",
    },
    {
      id: 10,
      name: "Chong Kidlat Teybi",
      age: "2 months",
      address: "Karang-ay DGKD Val, City",
      diagnosisDate: "11/02/2025",
      status: "Under Treatment",
    },
  ];

  return (
    <div className="flex flex-col gap-4 p-4">
      {/* Header */}
      <div className="bg-blue-900 text-white text-center py-3 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold">RECORDS</h1>
      </div>

      <div className="flex flex-col gap-4 bg-[#74b4da] p-5 rounded-xl">
        {/* Search Bar */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search for patient"
            className="text-black w-full max-w-sm p-2 pl-10 rounded-lg border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <svg
            className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
            fill="none"
            stroke="#1e3a8a"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M21 21l-4.35-4.35m2.35-7.65a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-xl shadow-lg">
          <table className="min-w-full bg-white rounded-lg shadow-md">
            <thead>
              <tr className="bg-blue-900 text-white">
                <th className="py-2 px-4 border-b">NAME</th>
                <th className="py-2 px-4 border-b">AGE</th>
                <th className="py-2 px-4 border-b">ADDRESS</th>
                <th className="py-2 px-4 border-b">DIAGNOSIS DATE</th>
                <th className="py-2 px-4 border-b">STATUS</th>
              </tr>
            </thead>
            <tbody>
              {patients.map((patient) => (
                <tr key={patient.id} className="border-b">
                  <td className="py-2 px-4 text-black">{`${patient.id}. ${patient.name}`}</td>
                  <td className="py-2 px-4 text-black text-center">
                    {patient.age}
                  </td>
                  <td className="py-2 px-4 text-black text-center">
                    {patient.address}
                  </td>
                  <td className="py-2 px-4 text-black text-center">
                    {patient.diagnosisDate}
                  </td>
                  <td className="py-2 px-4 text-orange-600 font-bold text-center">
                    {patient.status === "Active" ||
                    patient.status === "Recovered" ? (
                      <span
                        className={
                          patient.status === "Active"
                            ? "text-green-600"
                            : "text-green-600"
                        }
                      >
                        {patient.status}
                      </span>
                    ) : (
                      <span className="text-orange-600">{patient.status}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default PatientRecord;
