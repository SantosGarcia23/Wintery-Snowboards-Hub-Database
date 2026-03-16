/* Citation for the following code: 
-- Date: 02/15/2026
-- Copied from /OR/ Adapted from /OR/ Based on 
-- (Explain degree of originality) The following code is based on the Web App Design UI using React explained in the course module Exploration - Web Application Technology.
--      It also follows the code example for implementing CUD operations in the course module Exploration - Implementing CUD operations in your app.
--      The oevrall code was adapted to match our schema design, for exmaple, instead of the form creating a person it creates a Snowboard.
-- Source URL:  https://canvas.oregonstate.edu/courses/2031764/pages/exploration-web-application-technology-2?module_item_id=26243419
--              https://canvas.oregonstate.edu/courses/2031764/pages/exploration-implementing-cud-operations-in-your-app?module_item_id=26243436
-- If AI tools were used: Google's AI included in its search engine
-- (Explain the use of tools and include a summary of the prompts submitted to the AI tool)
-- No AI was used on this code. 
*/


import React, { useState } from 'react';

// The function creates a form that creates a Snowboard based of the user inputted attributes. 
const CreateSnowboardForm = ({ snowboards, snowboardmodels, snowboardbuilders, backendURL, refresh }) => {
    const [formData, setFormData] = useState({
        create_snowboard_model_id: '',
        create_snowboard_builder_id: '',
        create_snowboard_color: '',
        create_snowboard_size: ''
        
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
            const response = await fetch(backendURL + '/snowboard/create', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });
            
            // Handle success (e.g., redirect, show message)
            if (response.ok) {
                console.log("Snowboard created successfully.");
                refresh();          
            
            // Handle server-side error
            } else {
                console.error("Error creating snowboard.");
            }
        
        // Handle network error
        } catch (error) {
            console.error('Error during form submission:', error);
        }
    };
    return (
        <>
        <h2> Create Snowboard </h2>
        <form onSubmit={handleSubmit} id="reuse-form" className='side-panel-form form-mode-add'>
            
            <label htmlFor="create_snowboard_model_id">Model:
            <select 
                name="create_snowboard_model_id"   // For client side use Javascript, CSS or URLs
                id="create_snowboard_model_id"     // For data submitted in a server (i.e. in a Post or Get request)     
                value={formData.create_snowboard_model_id}
                onChange={handleChange}
                required
            >
                <option value="">Select a Model</option>
                {snowboardmodels.map((model, index) => (
                    <option value={model.modelID} key={index}>{model.modelName}</option>
                ))}
            </select>
            </label>

            <label htmlFor="create_snowboard_builder_id">Builder:
            <select 
                name="create_snowboard_builder_id"     // For client side use Javascript, CSS or URLs
                id="create_snowboard_builder_id"       // For data submitted in a server (i.e. in a Post or Get request)
                value={formData.create_snowboard_builder_id}
                onChange={handleChange}
                required
            >
                <option value="">Select a Builder</option>
                {snowboardbuilders.map((builder, index) => (
                    <option value={builder.builderID} key={index}>{builder.builderName}</option>
                ))}
            </select>
            </label>

            <label htmlFor="create_snowboard_color"> Color: 
            <input
                type="text"
                name="create_snowboard_color"   // For client side use Javascript, CSS or URLs
                id="create_snowboard_color"     // For data submitted in a server (i.e. in a Post or Get request)
                value={formData.create_snowboard_color}
                onChange={handleChange}
                required
            />
            </label>

            <label htmlFor="create_snowboard_size"> Size: 
            <input
                type="text"
                name="create_snowboard_size"  // For client side use Javascript, CSS or URLs
                id="create_snowboard_size"   // For data submitted in a server (i.e. in a Post or Get request)
                value={formData.create_snowboard_size}
                onChange={handleChange}
                required
            />
            </label>

            <button type="submit" id="save-btn">Save</button> 
            
        </form>
        </>
    );
};

export default CreateSnowboardForm;