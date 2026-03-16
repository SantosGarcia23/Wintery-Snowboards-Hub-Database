/* Citation for the following code: 
-- Date: 02/15/2026
-- Copied from /OR/ Adapted from /OR/ Based on 
-- (Explain degree of originality) The following code is based on the Web App Design UI using React explained in the course module Exploration - Web Application Technology.
--      It also follows the code example for implementing CUD operations in the course module Exploration - Implementing CUD operations in your app.
--      The oevrall code was adapted to match our schema design, for exmaple, instead of the form creating a person it creates a Material used to make the Snowboards.
-- Source URL:  https://canvas.oregonstate.edu/courses/2031764/pages/exploration-web-application-technology-2?module_item_id=26243419
--              https://canvas.oregonstate.edu/courses/2031764/pages/exploration-implementing-cud-operations-in-your-app?module_item_id=26243436
-- If AI tools were used: Google's AI included in its search engine
-- (Explain the use of tools and include a summary of the prompts submitted to the AI tool)
-- No other AI was used on this code. 
*/

import React, { useState } from 'react';

// The function creates a form that creates a Material based of user inputted attributes. 
const CreateMaterialForm = ({ suppliersList, backendURL, refresh }) => {
        const [formData, setFormData] = useState({
        create_material_name: '',
        create_material_char: '',
        create_material_supplier: "",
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
            const response = await fetch(backendURL + '/material/create', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                console.log("Customers created successfully.");
                
                refresh();
            } else {
                console.error("Error creating person.");
            }
        } catch (error) {
            console.error('Error during form submission:', error);
        }
    };

    return (
        <>
        <h2>Create Material</h2>
        <form onSubmit={handleSubmit}  id="reuse-form" className='side-panel-form form-mode-add'>
            <label > Name: 
            <input
                type="text"
                name="create_material_name"
                id="materialName"
                value={formData.create_material_name}
                onChange={handleChange}
                required
            />
            </label>

            <label>Characteristic: 
            <input
                type="text"
                name="create_material_char"  // For client side use Javascript, CSS or URLs
                id="characteristic"   // For data submitted in a server (i.e. in a Post or Get request)
                value={formData.create_material_char}
                onChange={handleChange}
                required
            />
            </label>

            <label >Supplier:

            <select 
                name="create_material_supplier"
                id="create_material_supplier"
                value={formData.create_material_supplier}
                onChange={handleChange}
                required
            >
                <option value="">Select a Supplier</option>
                {suppliersList.map((supplier, index) => (
                    <option value={supplier.supplierID} key={index}>{supplier.supplierName}</option>
                ))}
            </select>
            </label>

            <input type="submit" value='Save' id="save-btn"/>  
            
        </form>
        </>
    );
};

export default CreateMaterialForm;