/* Citation for the following code: 
-- Date: 03/10/2026
-- Copied from /OR/ Adapted from /OR/ Based on 
-- (Explain degree of originality) The following code is based on the Web App Design UI using React explained in the course module Exploration - Web Application Technology.
--      It also follows the code example for implementing CUD operations in the course module Exploration - Implementing CUD operations in your app.
--      The overall code was adapted to match our schema design, for exmaple, instead of the form updating a person it updates a Snowboard.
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

// The function creates a form that updates a Snowboard's attributes based on user input.
const UpdateSnowboardForm = ({ snowboards, snowboardmodels, snowboardbuilders, backendURL, refresh}) => {
    const [formData, setFormData] = useState({
        update_snowboard_id: '',
        update_snowboard_model_id: '',
        update_snowboard_builder_id: '',
        update_snowboard_color: '',
        update_snowboard_size: ''
    });
        
    const handleChange = (e) => {
        const { name, value } = e.target;
            
        // Selects the data based on which Snowboard is selected to be updated.
        const snowboard = snowboards.find((snowboard) => snowboard['Snowboard ID'] === Number(e.target.value));
            
        // Populates the form to be updated with current attributes of the Snowboard.
        if (name === "update_snowboard_id") {
            setFormData(prevState => ({
                ...prevState,
                update_snowboard_id: snowboard['Snowboard ID'],
                update_snowboard_model_id: snowboard['Model ID'],
                update_snowboard_builder_id: snowboard['Builder ID'],
                update_snowboard_color: snowboard['Color'],
                update_snowboard_size: snowboard['Size']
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
            const response = await fetch(backendURL + '/snowboard/update', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });
    
            if (response.ok) {
                console.log("Snowboard updated successfully.");
                refresh();
            } else {
                console.error("Error creating snowboard.");
            }
        } catch (error) {
            console.error('Error during form submission:', error);
        }
    };
    
    return (
        <>
        <h2> Update Snowboard</h2>
        <form onSubmit={handleSubmit} id="reuse-form" className='side-panel-form form-mode-add'>
            <label>Snowboard
            <select
                name="update_snowboard_id"  // For client side use Javascript, CSS or URLs
                id="update_snowboard_id"    // For data submitted in a server (i.e. in a Post or Get request)
                value={formData.update_snowboard_id}
                onChange={handleChange}
            >
                <option value="">Select Snowboard</option>
                {snowboards.map((snowboard, index) => (
                    <option value={snowboard['Snowboard ID']} key={index}>{snowboard['Snowboard Name']}
                    </option>
                ))}
            </select>
            </label>
            <label >Model:
            <select 
                name="update_snowboard_model_id"    // For client side use Javascript, CSS or URLs
                id="update_snowboard_model_id"      // For data submitted in a server (i.e. in a Post or Get request)
                value={formData.update_snowboard_model_id}
                onChange={handleChange}
            >
                <option value="">Select a Model</option>
                {snowboardmodels.map((model, index) => (
                    <option value={model.modelID} key={index}>{model.modelName}</option>
                ))}
            </select>
            </label>

            <label >Builder:

            <select 
                name="update_snowboard_builder_id"  // For client side use Javascript, CSS or URLs
                id="update_snowboard_builder_id"    // For data submitted in a server (i.e. in a Post or Get request)
                value={formData.update_snowboard_builder_id}
                onChange={handleChange}
            >
                <option value="">Select a Builder</option>
                {snowboardbuilders.map((builder, index) => (
                    <option value={builder.builderID} key={index}>{builder.builderName}</option>
                ))}
            </select>
            </label>

            <label > Color: 
            <input
                type="text"
                name="update_snowboard_color"   // For client side use Javascript, CSS or URLs
                id="update_snowboard_color"     // For data submitted in a server (i.e. in a Post or Get request)
                value={formData.update_snowboard_color}
                onChange={handleChange}
            />
            </label>

            <label > Size: 
            <input
                type="text"
                name="update_snowboard_size"  // For client side use Javascript, CSS or URLs
                id="update_snowboard_size"   // For data submitted in a server (i.e. in a Post or Get request)
                value={formData.update_snowboard_size}
                onChange={handleChange}
            />
            </label>

            <input type="submit" value='Update' id="save-btn"/>  
            
        </form>
        </>
    );
};



export default UpdateSnowboardForm;

