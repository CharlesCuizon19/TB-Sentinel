import React from "react";

function RequestedAccount() {
  const requests = [
    {
      id: "#00A1",
      name: "John Doe Sabanal",
      gender: "Male",
      contact: "09123654789",
      barangay: "Poblacion",
      birthdate: "August 20, 1996",
      physician: "Dr. Buscar",
      status: "Pending",
    },
  ];

  return (
    <div className="flex flex-col gap-4 p-4">
      {/* Header */}
      <div className="bg-blue-900 text-white text-center py-3 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold">REQUESTS</h1>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-4 bg-[#74b4da] p-5 rounded-lg ">
        <div className=" rounded-lg shadow-md overflow-hidden">
          <table className="min-w-full bg-white">
            <thead>
              <tr className="bg-blue-900 text-white">
                <th className="py-2 px-4 border-b">PATIENT ID</th>
                <th className="py-2 px-4 border-b">NAME</th>
                <th className="py-2 px-4 border-b">GENDER</th>
                <th className="py-2 px-4 border-b">CONTACT #</th>
                <th className="py-2 px-4 border-b">BARANGAY</th>
                <th className="py-2 px-4 border-b">BIRTHDATE</th>
                <th className="py-2 px-4 border-b">PHYSICIAN</th>
                <th className="py-2 px-4 border-b">STATUS</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((request) => (
                <tr key={request.id} className="border-b">
                  <td className="py-2 px-4">{request.id}</td>
                  <td className="py-2 px-4">{request.name}</td>
                  <td className="py-2 px-4">{request.gender}</td>
                  <td className="py-2 px-4">{request.contact}</td>
                  <td className="py-2 px-4">{request.barangay}</td>
                  <td className="py-2 px-4">{request.birthdate}</td>
                  <td className="py-2 px-4 text-blue-700">
                    {request.physician}
                  </td>
                  <td className="py-2 px-4 text-orange-600 font-bold">
                    {request.status}
                  </td>
                </tr>
              ))}
              {/* Additional empty rows for visual consistency */}
              {[...Array(9)].map((_, index) => (
                <tr key={`empty-${index}`} className="border-b">
                  <td className="py-2 px-4"></td>
                  <td className="py-2 px-4"></td>
                  <td className="py-2 px-4"></td>
                  <td className="py-2 px-4"></td>
                  <td className="py-2 px-4"></td>
                  <td className="py-2 px-4"></td>
                  <td className="py-2 px-4"></td>
                  <td className="py-2 px-4"></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default RequestedAccount;
