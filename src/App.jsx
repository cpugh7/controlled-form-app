import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://localhost:5001/api";

function App() {
  const emptyForm = {
    name: "",
    email: "",
    phone: "",
    category: ""
  };

  const [fields, setFields] = useState(emptyForm);
  const [fieldErrors, setFieldErrors] = useState({});
  const [signups, setSignups] = useState([]);
  const [filterCategory, setFilterCategory] = useState("");
  const [saveStatus, setSaveStatus] = useState("READY");

  const categories = ["Lebron James", "Micheal Jordan", "Kobe Bryant"];

  useEffect(() => {
    fetchSignups();
  }, []);

  async function fetchSignups() {
    try {
      const response = await fetch(`${API_URL}/signups`);
      const data = await response.json();
      setSignups(data);
    } catch (error) {
      console.error("Failed to load signups", error);
    }
  }

  function validate(values = fields) {
    const errors = {};

    if (!values.name.trim()) {
      errors.name = "Name Required";
    }

    if (!values.email.trim()) {
      errors.email = "Email Required";
    } else if (!/\S+@\S+\.\S+/.test(values.email)) {
      errors.email = "Invalid Email";
    }

    if (!values.phone.trim()) {
      errors.phone = "Phone Required";
    } else if (!/^\d{10}$/.test(values.phone)) {
      errors.phone = "10-digit Phone Required";
    }

    if (!values.category) {
      errors.category = "Category Required";
    }

    return errors;
  }

  function handleChange(event) {
    const { name, value } = event.target;

    const updatedFields = {
      ...fields,
      [name]: value
    };

    setFields(updatedFields);
    setFieldErrors(validate(updatedFields));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const errors = validate();

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    try {
      setSaveStatus("SAVING");

      const response = await fetch(`${API_URL}/signups`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(fields)
      });

      if (!response.ok) {
        throw new Error("Save failed");
      }

      const savedSignup = await response.json();

      setSignups((prev) => [...prev, savedSignup]);
      setFields(emptyForm);
      setFieldErrors({});
      setSaveStatus("SUCCESS");

      setTimeout(() => {
        setSaveStatus("READY");
      }, 2000);
    } catch (error) {
      console.error(error);
      setSaveStatus("ERROR");
    }
  }

  async function handleFilterChange(event) {
    const selectedCategory = event.target.value;
    setFilterCategory(selectedCategory);

    try {
      if (!selectedCategory) {
        fetchSignups();
        return;
      }

      const response = await fetch(`${API_URL}/signups/category/${selectedCategory}`);
      const data = await response.json();
      setSignups(data);
    } catch (error) {
      console.error("Failed to filter signups", error);
    }
  }

  const isFormInvalid = Object.keys(validate()).length > 0;

  return (
    <div className="page">
      <div className="card">
        <h1>Who's a better Player?</h1>
        <p>
         Pick the best player! created by carvin pugh
        </p>

        <form onSubmit={handleSubmit}>
          <div className="formRow">
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={fields.name}
              onChange={handleChange}
              placeholder="Enter your name"
            />
            {fieldErrors.name && <span>{fieldErrors.name}</span>}
          </div>

          <div className="formRow">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={fields.email}
              onChange={handleChange}
              placeholder="Enter your email"
            />
            {fieldErrors.email && <span>{fieldErrors.email}</span>}
          </div>

          <div className="formRow">
            <label>Phone Number</label>
            <input
              type="text"
              name="phone"
              value={fields.phone}
              onChange={handleChange}
              placeholder="10-digit phone number"
            />
            {fieldErrors.phone && <span>{fieldErrors.phone}</span>}
          </div>

          <div className="formRow">
            <label>Category</label>
            <select
              name="category"
              value={fields.category}
              onChange={handleChange}
            >
              <option value="">Choose a category</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            {fieldErrors.category && <span>{fieldErrors.category}</span>}
          </div>

          <button type="submit" disabled={isFormInvalid || saveStatus === "SAVING"}>
            {saveStatus === "SAVING" ? "Saving..." : "Submit"}
          </button>

          {saveStatus === "SAVING" && (
            <p className="loading">Please wait. Your sign up is being saved...</p>
          )}

          {saveStatus === "SUCCESS" && (
            <p className="success">Sign up saved successfully.</p>
          )}

          {saveStatus === "ERROR" && (
            <p className="error">Something went wrong. Please try again.</p>
          )}
        </form>
      </div>

      <div className="card">
        <h2>Sign Up List</h2>

        {signups.length === 0 ? (
          <p>No sign ups yet.</p>
        ) : (
          <ul>
            {signups.map((signup) => (
              <li key={signup.id}>
                <strong>{signup.name}</strong> | {signup.email} | {signup.phone} | {signup.category}
              </li>
            ))}
          </ul>
        )}

        <div className="filterBox">
          <label>Filter by Category</label>
          <select value={filterCategory} onChange={handleFilterChange}>
            <option value="">Show All</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

export default App;