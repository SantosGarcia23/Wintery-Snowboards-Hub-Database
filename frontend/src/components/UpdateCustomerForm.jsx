/* Citation for the following code: 
-- Date: 03/10/2026
-- Copied from /OR/ Adapted from /OR/ Based on 
-- (Explain degree of originality) The following code is based on the Web App Design UI using React explained in the course module Exploration - Web Application Technology.
--      It also follows the code example for implementing CUD operations in the course module Exploration - Implementing CUD operations in your app.
--      The overall code was adapted to match our schema design, for exmaple, instead of the form updating a person it updates a Customer.
--      AI was used to find the properties of the find() function to obtain current data in an object and display it the form to the user.
-- Source URL:  https://canvas.oregonstate.edu/courses/2031764/pages/exploration-web-application-technology-2?module_item_id=26243419
--              https://canvas.oregonstate.edu/courses/2031764/pages/exploration-implementing-cud-operations-in-your-app?module_item_id=26243436
                https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find
-- If AI tools were used: Google's AI included in its search engine
-- (Explain the use of tools and include a summary of the prompts submitted to the AI tool)
-- Google's AI in the search engine was used to use the find() function in React by prompting the following "object find property javascript".
--      The MDN Array.prototype.find() was presented and this was used to understand the concepts of the find() function.
*/


import React, { useState } from 'react';

// The function creates a form that updates a Customer attributes based on user input. 
const UpdateCustomerForm= ({  customers, backendURL, refresh }) => {
    const [formData, setFormData] = useState({
        update_customer_id: '',
        update_customer_name: '',
        update_customer_email: '',
        update_customer_phone: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        
        // Selects the data based on which Customer is selected to be updated.
        const customer = customers.find((customer) => customer.customerID === Number(e.target.value));

        // Populates the form to be updated with current attributes of the Customer.
        if (name === "update_customer_id") {
            setFormData(prevState => ({
                ...prevState,
                update_customer_name: customer.customerName,
                update_customer_email: customer.customerEmail,
                update_customer_phone: customer.customerPhone,
            }));
        }
        setFormData(prevState => ({
            ...prevState,
            [name]: value
            
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        // Handle the update logic here

        try {
            const response = await fetch(backendURL + '/customer/update', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                console.log("Customer updated successfully.");
                refresh();
            } else {
                console.error("Error creating customer.");
            }
        } catch (error) {
            console.error('Error during form submission:', error);
        }
    };

    return (
        <>
        <h2>Update Customer</h2>
        <form onSubmit={handleSubmit} id="reuse-form" className='side-panel-form form-mode-add'>
            <label htmlFor="update_customer_id">Customer: 
            <select
                name="update_customer_id"
                id="update_customer_id"
                value={formData.update_customer_id}
                onChange={handleChange}
            >
                <option value="">Select a Customer</option>
                {customers.map((customer, index) => (
                    <option value={customer.customerID} key={index}>{customer.customerName}
                    </option>
                ))}
            </select>
            </label>

            <label htmlFor="update_customer_name"> Name: 
            <input
                type="text"
                name="update_customer_name"
                id="update_customer_name"
                value={formData.update_customer_name}
                onChange={handleChange}
            />
            </label>

            <label htmlFor="update_customer_email">Email: 
            <input
                type="email"
                name="update_customer_email"
                id="update_customer_email"
                value={formData.update_customer_email}
                onChange={handleChange}
            />
            </label>

            <label htmlFor="update_customer_phone">Phone: 
            <input
                type="text"
                name="update_customer_phone"
                id="update_customer_phone"
                value={formData.update_customer_phone}
                onChange={handleChange}
            />
            </label>

            
            <input type="submit" value='Update' id="save-btn"/> 
        </form>
        </>
    );
}; 



export default UpdateCustomerForm;

