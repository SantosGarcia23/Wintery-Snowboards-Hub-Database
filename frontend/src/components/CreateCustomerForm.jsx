/* Citation for the following code: 
-- Date: 02/15/2026
-- Copied from /OR/ Adapted from /OR/ Based on 
-- (Explain degree of originality) The following code is based on the Web App Design UI using React explained in the course module Exploration - Web Application Technology.
--      It also follows the code example for implementing CUD operations in the course module Exploration - Implementing CUD operations in your app.
--      The oevrall code was adapted to match our schema design, for exmaple, instead of the form creating a person it creates a Customer.
-- Source URL:  https://canvas.oregonstate.edu/courses/2031764/pages/exploration-web-application-technology-2?module_item_id=26243419
--              https://canvas.oregonstate.edu/courses/2031764/pages/exploration-implementing-cud-operations-in-your-app?module_item_id=26243436
-- If AI tools were used: Google's AI included in its search engine
-- (Explain the use of tools and include a summary of the prompts submitted to the AI tool)
-- No other AI was used on this code. 
*/


import React, { useState } from 'react';

// The function creates a form that creates a Customer based of user inputted attributes. 
const CreateCustomerForm = ({ customers, backendURL, refresh }) => {
        const [formData, setFormData] = useState({
        create_customer_name: '',
        create_customer_email: '',
        create_customer_phone: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault(); // Prevent default form submission

        try {
            const response = await fetch(backendURL + '/customer/create', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                console.log("Customer created successfully.");
                
                refresh();
            } else {
                console.error("Error creating person.");
            }
        } catch (error) {
            console.error('Error during form submission:', error);
        }
    };


    return (
        <div>
        <h2>Create Customer</h2>
        <form onSubmit={handleSubmit} id="reuse-form" className='side-panel-form form-mode-add'>
            <label htmlFor="create_customer_name"> Name: 
            <input
                type="text"
                name="create_customer_name"
                id="custName"
                value={formData.create_customer_name}
                onChange={handleChange}
                required
            />
            </label>

            <label htmlFor="create_customer_email"> Email: 
            <input
                type="email"
                name="create_customer_email" // For client side use Javascript, CSS or URLs
                id="custEmail"   // For data submitted in a server (i.e. in a Post or Get request)
                value={formData.create_customer_email}
                onChange={handleChange}
                required
            />
            </label>

            <label htmlFor="create_customer_phone"> Phone: 
            <input
                type="text"
                name="create_customer_phone"  // For client side use Javascript, CSS or URLs
                id="custPhone"   // For data submitted in a server (i.e. in a Post or Get request)
                value={formData.create_customer_phone}
                onChange={handleChange}
                placeholder="(XXX)XXX-XXXX"
                required
                
            />
            </label>
            
            <input type="submit" value='Save' id="save-btn"/> 
            
            
        </form>
        </div>
    );
};

export default CreateCustomerForm;