/* Citation for the following code: 
-- Date: 02/15/2026
-- Copied from /OR/ Adapted from /OR/ Based on 
-- (Explain degree of originality) The following code is based on the Web App Design UI using React explained in the course module Exploration - Web Application Technology.
--      It also follows the code example for implementing CUD operations in the course module Exploration - Implementing CUD operations in your app.
--      The oevrall code was adapted to match our schema design, for exmaple, instead of the form creating a person it creates a Builder for the Snowboards.
-- Source URL:  https://canvas.oregonstate.edu/courses/2031764/pages/exploration-web-application-technology-2?module_item_id=26243419
--              https://canvas.oregonstate.edu/courses/2031764/pages/exploration-implementing-cud-operations-in-your-app?module_item_id=26243436
-- If AI tools were used: Google's AI included in its search engine
-- (Explain the use of tools and include a summary of the prompts submitted to the AI tool)
-- No AI was used on this code. 
*/


import React, { useState } from 'react';

// The function creates a form that creates a Builder based of user inputted attributes. 
const CreateBuilderForm = ({ builders, backendURL, refresh }) => {
            const [formData, setFormData] = useState({
            create_builder_name: '',
            create_builder_email: '',
            create_builder_phone: '',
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
                const response = await fetch(backendURL + '/builder/create', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData),
                });
    
                if (response.ok) {
                    console.log("Builder created successfully.");
                    
                    refresh();
                } else {
                    console.error("Error creating builder.");
                }
            } catch (error) {
                console.error('Error during form submission:', error);
            }
        };
    return (
        <div>
        <h2> Create Builder</h2>
        <form onSubmit={handleSubmit} id="reuse-form" className='side-panel-form form-mode-add'>
            <label htmlFor="create_builder_name">Name: 
            <input
                type="text"
                name="create_builder_name"  // For client side use Javascript, CSS or URLs
                id="create_builder_name"    // For data submitted in a server (i.e. in a Post or Get request)
                value={formData.create_builder_name}
                onChange={handleChange}
                required
            />
            </label>

            <label htmlFor="create_builder_email">Email: 
            <input
                type="email"
                name="create_builder_email"  // For client side use Javascript, CSS or URLs
                id="create_builder_email"   // For data submitted in a server (i.e. in a Post or Get request)
                value={formData.create_builder_email}
                onChange={handleChange}
                required
            />
            </label>

            <label htmlFor="create_builder_phone">Phone: 
            <input
                type="text"
                name="create_builder_phone"  // For client side use Javascript, CSS or URLs
                id="create_builder_phone"  // For data submitted in a server (i.e. in a Post or Get request)
                value={formData.create_builder_phone}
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

export default CreateBuilderForm;