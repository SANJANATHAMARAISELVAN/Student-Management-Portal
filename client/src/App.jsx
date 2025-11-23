import "./App.css";
import { FaSearch, FaFilter } from "react-icons/fa";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Formtable from "./components/Formtable";
import StudentDetailsPage from "./components/StudentDetailsPage";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

axios.defaults.baseURL = "http://localhost:8090";

function App() {
  const navigate = useNavigate();

  const [addSection, setAddSection] = useState(false);
  const [editSection, setEditSection] = useState(false);
  const [dataList, setDataList] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [filterByGrade, setFilterByGrade] = useState("");
  const [filterByClass, setFilterByClass] = useState("");
  const [showFilterSection, setShowFilterSection] = useState(false);

  const [formData, setFormData] = useState({
    image: "",
    name: "",
    address: "",
    grade: 1,
    class: "",
    motherName: "",
    fatherName: "",
    motherMobile: "",
    fatherMobile: "",
    homeMobile: "",
    isMotherEmployed: false,
    motherEmployerName: "",
    motherJobPosition: "",
    isFatherEmployed: false,
    fatherEmployerName: "",
    fatherJobPosition: "",
    hasSiblings: false,
    sibling1Name: "",
    sibling2Name: "",
  });

  const [formDataEdit, setFormDataEdit] = useState({
    image: "",
    name: "",
    address: "",
    grade: 1,
    class: "",
    homeMobile: "",
    motherName: "",
    fatherName: "",
    motherMobile: "",
    fatherMobile: "",
    isMotherEmployed: false,
    motherEmployerName: "",
    motherJobPosition: "",
    isFatherEmployed: false,
    fatherEmployerName: "",
    fatherJobPosition: "",
    hasSiblings: false,
    sibling1Name: "",
    sibling2Name: "",
    _id: "",
  });

  // HANDLE INPUTS
  const handleOnChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleEditOnChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormDataEdit((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // SUBMIT NEW STUDENT
  const handlesubmit = async (e) => {
    e.preventDefault();
    const { data } = await axios.post("/create", formData);
    if (data.success) {
      toast.success(data.message);
      setAddSection(false);
      getFetchData();
    }
  };

  // UPDATE STUDENT
  const handleUpdate = async (e) => {
    e.preventDefault();
    const { data } = await axios.put("/update", formDataEdit);
    if (data.success) {
      toast.success(data.message);
      setEditSection(false);
      getFetchData();
    }
  };

  // DELETE STUDENT
  const handleDelete = async (id) => {
    const { data } = await axios.delete("/delete/" + id);
    if (data.success) {
      toast.success(data.message);
      getFetchData();
    }
  };

  // GET DATA
  const getFetchData = async () => {
    const { data } = await axios.get("/getData");
    if (data.success) {
      setDataList(data.data);
    }
  };

  useEffect(() => {
    getFetchData();
  }, []);

  // NAVIGATE TO DETAILS PAGE
  const handleMoreDetails = (student) => {
    setSelectedStudent(student);
    navigate("/student-details", { state: { student } });
  };

  return (
    <div className="addContainer">
      {/* ADD NEW STUDENT BUTTON */}
      <button className="btn btn-add" onClick={() => setAddSection(true)}>
        Add New Student
      </button>

      {/* ADD FORM */}
      {addSection && (
        <Formtable
          handleSubmit={handlesubmit}
          handleOnChange={handleOnChange}
          handleclose={() => setAddSection(false)}
          rest={formData}
        />
      )}

      <div className="app-container">
        {/* SEARCH */}
        <div className="search-bar">
          <FaSearch className="search-icon" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by student name..."
          />
        </div>

        {/* FILTER BUTTON */}
        <button className="btn btn-filter" onClick={() => setShowFilterSection(!showFilterSection)}>
          <FaFilter className="filter-icon" />
          Filter
        </button>

        {/* FILTER SECTION */}
        {showFilterSection && (
          <div className="filter-section">
            <label>
              <span>Filter by Grade:</span>
              <input
                type="text"
                value={filterByGrade}
                onChange={(e) => setFilterByGrade(e.target.value)}
                placeholder="Enter grade..."
              />
            </label>

            <label>
              <span>Filter by Class:</span>
              <input
                type="text"
                value={filterByClass}
                onChange={(e) => setFilterByClass(e.target.value)}
                placeholder="Enter class..."
              />
            </label>
          </div>
        )}

        {/* EDIT FORM */}
        {editSection && (
          <Formtable
            handleSubmit={handleUpdate}
            handleOnChange={handleEditOnChange}
            handleclose={() => setEditSection(false)}
            rest={formDataEdit}
          />
        )}

        {/* DATA TABLE */}
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Address</th>
              <th>Grade</th>
              <th>Class</th>
              <th>More Details</th>
              <th>Edit</th>
              <th>Delete</th>
            </tr>
          </thead>

          <tbody>
            {dataList
              .filter((student) =>
                student.name.toLowerCase().includes(searchQuery.toLowerCase())
              )
              .filter(
                (student) =>
                  (filterByGrade === "" || student.grade.toString() === filterByGrade) &&
                  (filterByClass === "" ||
                    student.class.toLowerCase() === filterByClass.toLowerCase())
              )
              .map((el) => (
                <tr key={el._id}>
                  <td>{el.name}</td>
                  <td>{el.address}</td>
                  <td>{el.grade}</td>
                  <td>{el.class}</td>

                  <td>
                    <button className="btn btn-details" onClick={() => handleMoreDetails(el)}>
                      More Details
                    </button>
                  </td>

                  <td>
                    <button className="btn btn-edit" onClick={() => {
                    setFormDataEdit(el);
                    setEditSection(true);
                    }}>
                      Edit
                    </button>
                  </td>

                  <td>
                    <button className="btn btn-delete" onClick={() => handleDelete(el._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>

        {/* DETAILS PAGE */}
        {selectedStudent && (
          <StudentDetailsPage
            student={selectedStudent}
            handleBack={() => setSelectedStudent(null)}
          />
        )}
      </div>
    </div>
  );
}

export default App;
