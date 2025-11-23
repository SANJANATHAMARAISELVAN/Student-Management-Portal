import React from "react";

const StudentDetailsPage = ({ student }) => {
  if (!student) {
    return (
      <p className="text-center text-gray-600 text-lg mt-10">
        No student selected
      </p>
    );
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">
        Student Details
      </h2>

      <div className="bg-white shadow-lg border border-gray-200 rounded-xl p-6">
        <p className="text-lg mb-2">
          <strong className="text-gray-700">Name:</strong> {student.name}
        </p>

        <p className="text-lg mb-2">
          <strong className="text-gray-700">Email:</strong> {student.email}
        </p>

        <p className="text-lg mb-2">
          <strong className="text-gray-700">Phone:</strong> {student.phone}
        </p>

        <p className="text-lg mb-2">
          <strong className="text-gray-700">Department:</strong> {student.department}
        </p>
      </div>
    </div>
  );
};

export default StudentDetailsPage;
