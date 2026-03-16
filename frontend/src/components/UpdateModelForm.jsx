/* Citation for the following code: 
-- Date: 03/10/2026
-- Copied from /OR/ Adapted from /OR/ Based on 
-- (Explain degree of originality) The following code is based on the Web App Design UI using React explained in the course module Exploration - Web Application Technology.
--      It also follows the code example for implementing CUD operations in the course module Exploration - Implementing CUD operations in your app.
--      The overall code was adapted to match our schema design, for exmaple, instead of the form updating a person it updates a Snowboard Model.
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

// The function creates a form that updates a Snowboard Model's attributes based on user input.
const UpdateModelForm = ({ snowboardmodels, modelprofiles, modelmaterials, backendURL, refresh }) => {
    const [formData, setFormData] = useState({
        update_snowboard_model_id: '',
        update_model_name: '',
        update_model_terrain: '',
        update_model_profile: '',
        update_model_material: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        
        // Selects the data based on which Snowboard Model is selected to be updated.
        const snowboardmodel = snowboardmodels.find((model) => model.modelID === Number(e.target.value));

        // Populates the form to be updated with current attributes of the Snowboard Model.
        if (name === "update_snowboard_model_id") {
            setFormData(prevState => ({
                ...prevState,
                update_snowboard_model_id: snowboardmodel.modelID,
                update_model_name: snowboardmodel.modelName,
                update_model_terrain: snowboardmodel.terrain,
                update_mdoel_profile: snowboardmodel.profileID,
                update_model_material: snowboardmodel.materialID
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
            const response = await fetch(backendURL + '/snowboardmodel/update', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                console.log("Model updated successfully.");
                refresh();
            } else {
                console.error("Error creating model.");
            }
        } catch (error) {
            console.error('Error during form submission:', error);
        }
    };

    return (
        <>
        <h2>Update Model</h2>
        <form onSubmit={handleSubmit} id="reuse-form" className='side-panel-form form-mode-add'>

            <label> Model:
            <select 
                name="update_snowboard_model_id"        // For client side use Javascript, CSS or URLs
                id="update_snowboard_model_id"          // For data submitted in a server (i.e. in a Post or Get request)
                value={formData.update_snowboard_model_id}
                onChange={handleChange}
            >
                <option value="">Select Model</option>
                {snowboardmodels.map((model, index) => (
                    <option value={model.modelID} key={index}>{model.modelName}</option>
                ))}
            </select>
            </label>

        
            <label > Name: 
            <input
                type="text"
                name="update_model_name"         // For client side use Javascript, CSS or URLs
                id="update_model_name"          // For data submitted in a server (i.e. in a Post or Get request)
                value={formData.update_model_name}
                onChange={handleChange}
            />
            </label>

            <label > Terrain: 
            <input
                type="text"
                name="update_model_terrain"  // For client side use Javascript, CSS or URLs
                id="update_model_terrain"   // For data submitted in a server (i.e. in a Post or Get request)
                value={formData.update_model_terrain}
                onChange={handleChange}
            />
            </label>

            <label >Profile:
            <select 
                name="update_model_profile"     // For client side use Javascript, CSS or URLs
                id="update_model_profile"       // For data submitted in a server (i.e. in a Post or Get request)
                value={formData.update_model_profile}
                onChange={handleChange}
            >
                <option value="">Select a Profile</option>
                {modelprofiles.map((profile, index) => (
                    <option value={profile.profileID} key={index}>{profile.profileName}</option>
                ))}
            </select>
            </label>

            <label >Material:
            <select 
                name="update_model_material"        // For client side use Javascript, CSS or URLs
                id="update_model_material"          // For data submitted in a server (i.e. in a Post or Get request)
                value={formData.update_model_material}
                onChange={handleChange}
            >
                <option value="">Select a Material</option>
                {modelmaterials.map((material, index) => (
                    <option value={material.materialID} key={index}>{material.materialName}</option>
                ))}
            </select>
            </label>           

            <input type="submit" value='Update' id="save-btn"/> 
            
        </form>
        </>
    );
};

export default UpdateModelForm;