import React, { useState } from "react";
import { MdClose } from "react-icons/md";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const showSuccessToast = () => {
  toast.success("Data saved successfully", {
    position: toast.POSITION.TOP_CENTER,
    autoClose: 2000,
    hideProgressBar: true,
  });
};

const Formtable = ({ handleSubmit, handleOnChange, handleclose, rest }) => {
  const [isMotherEmployed, setIsMotherEmployed] = useState(false);
  const [isFatherEmployed, setIsFatherEmployed] = useState(false);
  const [hasSiblings, setHasSiblings] = useState(false);
  const [image, setImage] = useState("");

  function convertToBase64(e) {
    const reader = new FileReader();
    reader.readAsDataURL(e.target.files[0]);

    reader.onload = () => setImage(reader.result);
    reader.onerror = (error) => console.log("Error:", error);
  }

  return (
    <div className="max-w-2xl mx-auto bg-white shadow-md rounded-lg p-6 relative mt-6">
      
      {/* Close Button */}
      <button
        className="absolute top-4 right-4 text-red-500 text-3xl hover:text-red-600"
        onClick={handleclose}
      >
        <MdClose />
      </button>

      <form onSubmit={handleSubmit} className="space-y-4">
        
        {/* Image Upload */}
        <div>
          <label className="block font-semibold mb-1">Select an Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={convertToBase64}
            className="w-full border border-gray-300 p-2 rounded-md"
          />

          {image && (
            <img
              src={image}
              alt="preview"
              className="mt-3 w-24 h-24 object-cover rounded-md"
            />
          )}
        </div>

        {/* Full Name */}
        <div>
          <label className="block font-semibold mb-1">Full Name</label>
          <input
            type="text"
            name="name"
            value={rest.name}
            onChange={handleOnChange}
            className="w-full border rounded-md p-2"
          />
        </div>

        {/* Grade */}
        <div>
          <label className="block font-semibold mb-1">Grade</label>
          <input
            type="number"
            name="grade"
            value={rest.grade}
            onChange={handleOnChange}
            className="w-full border rounded-md p-2"
          />
        </div>

        {/* Class */}
        <div>
          <label className="block font-semibold mb-1">Class</label>
          <select
            name="class"
            value={rest.class}
            onChange={handleOnChange}
            className="w-full border rounded-md p-2"
          >
            <option value="">Select Class</option>
            <option value="A">Class A</option>
            <option value="B">Class B</option>
            <option value="C">Class C</option>
            <option value="D">Class D</option>
            <option value="E">Class E</option>
          </select>
        </div>

        {/* Address */}
        <div>
          <label className="block font-semibold mb-1">Address</label>
          <input
            type="text"
            name="address"
            value={rest.address}
            onChange={handleOnChange}
            className="w-full border rounded-md p-2"
          />
        </div>

        {/* Mother Name */}
        <div>
          <label className="block font-semibold mb-1">Mother's Name</label>
          <input
            type="text"
            name="motherName"
            value={rest.motherName}
            onChange={handleOnChange}
            className="w-full border rounded-md p-2"
          />
        </div>

        {/* Father Name */}
        <div>
          <label className="block font-semibold mb-1">Father's Name</label>
          <input
            type="text"
            name="fatherName"
            value={rest.fatherName}
            onChange={handleOnChange}
            className="w-full border rounded-md p-2"
          />
        </div>

        {/* Mother's Mobile */}
        <div>
          <label className="block font-semibold mb-1">Mother's Mobile</label>
          <input
            type="text"
            name="motherMobile"
            value={rest.motherMobile}
            onChange={handleOnChange}
            className="w-full border rounded-md p-2"
          />
        </div>

        {/* Father's Mobile */}
        <div>
          <label className="block font-semibold mb-1">Father's Mobile</label>
          <input
            type="text"
            name="fatherMobile"
            value={rest.fatherMobile}
            onChange={handleOnChange}
            className="w-full border rounded-md p-2"
          />
        </div>

        {/* Home Mobile */}
        <div>
          <label className="block font-semibold mb-1">Home Mobile</label>
          <input
            type="text"
            name="homeMobile"
            value={rest.homeMobile}
            onChange={handleOnChange}
            className="w-full border rounded-md p-2"
          />
        </div>

        {/* Mother Employment */}
        <div>
          <label className="font-semibold">Is Mother Employed?</label>
          <input
            type="checkbox"
            className="ml-2"
            checked={isMotherEmployed}
            onChange={(e) => setIsMotherEmployed(e.target.checked)}
          />
        </div>

        {isMotherEmployed && (
          <div className="space-y-3">
            <div>
              <label className="block font-semibold mb-1">Mother's Employer Name</label>
              <input
                type="text"
                name="motherEmployerName"
                value={rest.motherEmployerName}
                onChange={handleOnChange}
                className="w-full border rounded-md p-2"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Mother's Job Position</label>
              <input
                type="text"
                name="motherJobPosition"
                value={rest.motherJobPosition}
                onChange={handleOnChange}
                className="w-full border rounded-md p-2"
              />
            </div>
          </div>
        )}

        {/* Father Employment */}
        <div>
          <label className="font-semibold">Is Father Employed?</label>
          <input
            type="checkbox"
            className="ml-2"
            checked={isFatherEmployed}
            onChange={(e) => setIsFatherEmployed(e.target.checked)}
          />
        </div>

        {isFatherEmployed && (
          <div className="space-y-3">
            <div>
              <label className="block font-semibold mb-1">Father's Employer Name</label>
              <input
                type="text"
                name="fatherEmployerName"
                value={rest.fatherEmployerName}
                onChange={handleOnChange}
                className="w-full border rounded-md p-2"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Father's Job Position</label>
              <input
                type="text"
                name="fatherJobPosition"
                value={rest.fatherJobPosition}
                onChange={handleOnChange}
                className="w-full border rounded-md p-2"
              />
            </div>
          </div>
        )}

        {/* Siblings */}
        <div>
          <label className="font-semibold">Does the student have siblings?</label>
          <input
            type="checkbox"
            className="ml-2"
            checked={hasSiblings}
            onChange={(e) => setHasSiblings(e.target.checked)}
          />
        </div>

        {hasSiblings && (
          <div className="space-y-3">
            <div>
              <label className="block font-semibold mb-1">Sibling 1 Name & Class</label>
              <input
                type="text"
                name="sibling1Name"
                value={rest.sibling1Name}
                onChange={handleOnChange}
                className="w-full border rounded-md p-2"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Sibling 2 Name & Class</label>
              <input
                type="text"
                name="sibling2Name"
                value={rest.sibling2Name}
                onChange={handleOnChange}
                className="w-full border rounded-md p-2"
              />
            </div>
          </div>
        )}

        {/* Submit Button */}
        <button
          className="w-full bg-blue-600 text-white p-3 rounded-md mt-4 hover:bg-blue-700"
          onClick={showSuccessToast}
        >
          Submit
        </button>
      </form>

      <ToastContainer />
    </div>
  );
};

export default Formtable;
