/* Citation for the following code: 
-- Date: 03/10/2026
-- Copied from /OR/ Adapted from /OR/ Based on 
-- (Explain degree of originality) The following code is based on the Web App Design UI using React explained in the course module Exploration - Web Application Technology.
--      It also follows the code example for implementing CUD operations in the course module Exploration - Implementing CUD operations in your app.
--      The overall code was adapted to match our schema design, for exmaple, instead of the form updating a person it updates a Snowboard Profile.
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

// The function creates a form that updates a Snowboard Profile's attributes based on user input.

const UpdateProfileForm = ({ profiles, backendURL, refresh }) => {
    const [formData, setFormData] = useState({
        update_profile_id: '',
        update_profile_name: '',
        update_profile_desc: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        // Selects the data based on which Profile is selected to be updated.
        const profile = profiles.find((profile) => profile.profileID === Number(e.target.value));

        // Populates the form to be updated with current attributes of the Profile.
        if (name === "update_profile_id") {
            setFormData(prevState => ({
                ...prevState,
                update_profile_name: profile.profileName,
                update_profile_desc: profile.description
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
            const response = await fetch(backendURL + '/snowboardsprofile/update', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                console.log("Profile updated successfully.");
                refresh();
            } else {
                console.error("Error creating profile.");
            }
        } catch (error) {
            console.error('Error during form submission:', error);
        }
    };

    return (
        <>
        <h2> Update Profile</h2>
        <form onSubmit={handleSubmit} id="reuse-form" className='side-panel-form form-mode-add'>

            <label>Profile: 
            <select
                name="update_profile_id"
                id="update_profile_id"
                value={formData.update_profile_id}
                onChange={handleChange}
            >
                <option value="">Select Profile</option>
                {profiles.map((profile, index) => (
                    <option value={profile.profileID} key={index}>{profile.profileName}
                    </option>
                ))}
            </select>
            </label>

            <label >Name: 
            <input
                type="text"
                name="update_profile_name"
                id="update_profile_name"
                value={formData.update_profile_name}
                onChange={handleChange}
            />
            </label>

            <label>Description: 
            <input
                type="text"
                name="update_profile_desc"  // For client side use Javascript, CSS or URLs
                id="update_profile_desc"   // For data submitted in a server (i.e. in a Post or Get request)
                value={formData.update_profile_desc}
                onChange={handleChange}
            />
            </label>

            <input type="submit" value='Update' id="save-btn"/> 
            
        </form>
        </>
    );
};

export default UpdateProfileForm;