import React, { useState } from 'react';

import './App.css';

function App() {

const [activeTab, setActiveTab] = useState('view');

const [formData, setFormData] = useState({

firstName: '',

lastName: '',

phone: '',

email: '',

age: ''

});

const [formErrors, setFormErrors] = useState({});

const [submittedList, setSubmittedList] = useState([]); // store multiple entries

const handleTabClick = (tab) => {

setActiveTab(tab);

};

const handleChange = (e) => {

const { name, value } = e.target;

setFormData(prev => ({

  ...prev,

  [name]: value

}));

};

const validate = () => {

const errors = {};

const nameRegex = /^[A-Za-z]{2,}$/;

const phoneRegex = /^\d{10}$/;

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;



if (!formData.firstName) errors.firstName = 'First name is required.';

else if (!nameRegex.test(formData.firstName)) errors.firstName = 'Only letters (min 2) allowed.';



if (!formData.lastName) errors.lastName = 'Last name is required.';

else if (!nameRegex.test(formData.lastName)) errors.lastName = 'Only letters (min 2) allowed.';



if (!formData.phone) errors.phone = 'Phone number is required.';

else if (!phoneRegex.test(formData.phone)) errors.phone = 'Phone must be 10 digits.';



if (!formData.email) errors.email = 'Email is required.';

else if (!emailRegex.test(formData.email)) errors.email = 'Invalid email format.';



if (!formData.age) errors.age = 'Age is required.';

else if (isNaN(formData.age) || parseInt(formData.age) < 1) errors.age = 'Age must be > 0.';



return errors;

};

const handleSubmit = (e) => {

e.preventDefault();

const errors = validate();



if (Object.keys(errors).length > 0) {

  setFormErrors(errors);

  return;

}



setFormErrors({});

setSubmittedList(prev => [...prev, formData]); // add to list

setFormData({ firstName: '', lastName: '', phone: '', email: '', age: '' });

setActiveTab('view'); // optional: switch to view tab after submission

};

return (

<div className="container">

  {/* Tabs */}

  <div className="tab-container">

    <button className={activeTab === 'view' ? 'active-tab' : ''} onClick={() => handleTabClick('view')}>View</button>

    <button className={activeTab === 'create' ? 'active-tab' : ''} onClick={() => handleTabClick('create')}>Create</button>

  </div>



  {/* View Tab */}

  {activeTab === 'view' && (

    <div className="view-section">

      <h2>Submitted Entries:</h2>

      {submittedList.length === 0 ? (

        <p>No data submitted yet.</p>

      ) : (

        submittedList.map((data, index) => (

          <div key={index} className="submitted-data">

            <p><strong>First Name:</strong> {data.firstName}</p>

            <p><strong>Last Name:</strong> {data.lastName}</p>

            <p><strong>Phone:</strong> {data.phone}</p>

            <p><strong>Email:</strong> {data.email}</p>

            <p><strong>Age:</strong> {data.age}</p>

          </div>

        ))

      )}

    </div>

  )}



  {/* Create Tab */}

  {activeTab === 'create' && (

    <div className="form-section">

      <h2>User Form</h2>

      <form onSubmit={handleSubmit}>

        {['firstName', 'lastName', 'phone', 'email', 'age'].map(field => (

          <div className="form-group" key={field}>

            <label>{field.charAt(0).toUpperCase() + field.slice(1).replace(/([A-Z])/g, ' $1')}:</label>

            <input

              type={field === 'email' ? 'email' : field === 'phone' ? 'tel' : field === 'age' ? 'number' : 'text'}

              name={field}

              value={formData[field]}

              onChange={handleChange}

              placeholder={`Enter your ${field}`}

            />

            {formErrors[field] && <span className="error">{formErrors[field]}</span>}

          </div>

        ))}

        <button type="submit">Submit</button>

      </form>

    </div>

  )}

</div>

);

}

export default App;    