/* Citation for the following code: 
-- Date: 03/10/2026
-- Copied from /OR/ Adapted from /OR/ Based on 
-- (Explain degree of originality) The following code is based on the Web App Design UI using React explained in the course module Exploration - Web Application Technology.
--      It also follows the code example for implementing CUD operations in the course module Exploration - Implementing CUD operations in your app.
--      The overall code was adapted to match our schema design, for exmaple, instead of the form updating a person it updates a Builder.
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

// The function creates a form that updates a Builder attributes based on user input. 
const UpdateBuilderForm= ({  builders, backendURL, refresh }) => {
    const [formData, setFormData] = useState({
        update_builder_id: '',
        update_builder_name: '',
        update_builder_email: '',
        update_builder_phone: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        // Selects the data based on which Builder is selected to be updated.
        const builder = builders.find((builder) => builder.builderID === Number(e.target.value));

        // Populates the form to be updated with current attributes of the Builder.
        if (name === "update_builder_id") {
            setFormData(prevState => ({
                ...prevState,
                update_builder_name: builder.builderName,
                update_builder_email: builder.builderEmail,
                update_builder_phone: builder.builderPhone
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
            const response = await fetch(backendURL + '/builder/update', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                console.log("Builder updated successfully.");
                refresh();
            } else {
                console.error("Error creating builder.");
            }
        } catch (error) {
            console.error('Error during form submission:', error);
        }
    };



    return (
        <>
        <h2>Update Builder</h2>
        <form onSubmit={handleSubmit} id="reuse-form" className='side-panel-form form-mode-add'>
            <label htmlFor="update_builder_id">Builder: 
            <select
                name="update_builder_id"
                id="update_builder_id"
                value={formData.update_builder_id}
                onChange={handleChange}
            >
                <option value="">Select Builder</option>
                {builders.map((builder, index) => (
                    <option 
                        value={builder.builderID} 
                        key={index}> {builder.builderName}
                    </option>
                ))}
            </select>

            <label htmlFor="update_builder_name">Name: 
            <input
                type="text"
                name="update_builder_name"
                id="update_builder_name"
                value={formData.update_builder_name}
                onChange={handleChange}
            />
            </label>
            
            </label>

            <label htmlFor="update_builder_email">Email: 
            <input
                type="email"
                name="update_builder_email"
                id="update_builder_email"
                value={formData.update_builder_email}
                onChange={handleChange}
            />
            </label>

            <label htmlFor="update_builder_phone">Phone: 
            <input
                type="text"
                name="update_builder_phone"
                id="update_builder_phone"
                value={formData.update_builder_phone}
                onChange={handleChange}
            />
            </label>

            
            <button type="submit" id="save-btn">Update</button> 
        </form>
        </>
    );
}; 



export default UpdateBuilderForm;

