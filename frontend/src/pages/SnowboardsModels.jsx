/* Citation for the following code: 
-- Date: 03/10/2026
-- Copied from /OR/ Adapted from /OR/ Based on 
-- (Explain degree of originality) The following code is based on the Web App Design UI using React explained in the course module Exploration - Web Application Technology.
--      It also follows the code example for implementing CUD operations in the course module Exploration - Implementing CUD operations in your app.
--      The overall code was adapted to match our schema design, for exmaple, instead of the form creating a table for a person it creates it for a Snowboard Model.
-- Source URL:  https://canvas.oregonstate.edu/courses/2031764/pages/exploration-web-application-technology-2?module_item_id=26243419
--              https://canvas.oregonstate.edu/courses/2031764/pages/exploration-implementing-cud-operations-in-your-app?module_item_id=26243436
-- If AI tools were used: Google's AI included in its search engine
-- (Explain the use of tools and include a summary of the prompts submitted to the AI tool)
-- No AI was used on this code
*/

import { useState, useEffect } from 'react';  // Importing useState for managing state in the component
import TableRow from '../components/TableRow';
import CreateModelForm from '../components/CreateModelForm';
import UpdateModelForm from '../components/UpdateModelForm';
import ResetButton from '../components/ResetButtonForm';

function Models({ backendURL }) {

    // Set up a state variable `materials` to store and display the backend response
    const [modelprofiles, setSnowboardProfiles] = useState([]);
    const [modelmaterials, setSnowboardMaterials] = useState([]);
    const [snowboardsmodels, setSnowboardsModels] = useState([]);
   

    const getData = async function () {
        try {
            // Make a GET request to the backend
            const response = await fetch(backendURL + '/snowboardsmodels');
            
            // Convert the response into JSON format
            const {modelprofiles, modelmaterials, snowboardsmodels} = await response.json();

            // Update the people state with the response data
            setSnowboardProfiles(modelprofiles);
            setSnowboardMaterials(modelmaterials)
            setSnowboardsModels(snowboardsmodels);
            
        } catch (error) {
          // If the API call fails, print the error to the console
          console.log(error);
        }
    };

    // Load table on page load
    useEffect(() => {
        getData();
    }, []);

    const [activeForm, setActiveForm] = useState("add");

    return (
        <>
            <h1>Snowboards Models</h1>

            <div className="data-layout">
                <div className="data-panel">
                    <div className="data-tabs">
                        <button onClick={() => setActiveForm('add')} className="tab-button" type="button" data-mode="add">+</button>
                        <button onClick={() => setActiveForm('update')} className="tab-button" type="button" data-mode="update">✎</button>
                        <ResetButton backendURL={backendURL} refresh={getData}/>
                    </div>

                    {activeForm === 'add' && <CreateModelForm    modelprofiles={modelprofiles} modelmaterials={modelmaterials} 
                                                backendURL={backendURL} refresh={getData} />}
                    {activeForm === 'update' && <UpdateModelForm snowboardmodels={snowboardsmodels} modelprofiles={modelprofiles} 
                                                modelmaterials={modelmaterials} backendURL={backendURL} refresh={getData} />}
                </div>

            <table id="reuse-table" className="data-table" border="1">
                <thead>
                    <tr> 
                        <th> ID </th>
                        <th> Name </th>
                        <th> Terrain </th>
                        <th> Profile ID </th>
                        <th> Profile Name </th>
                        <th> Material ID </th>
                        <th> Material Name </th>
                        <th> Actions </th>
                    </tr>
                </thead>
                <tbody id="profiles-tbody">
                    {snowboardsmodels.map((snowboardsmodelsID, index) => (
                        <TableRow key={index} rowObject={snowboardsmodelsID} backendURL={backendURL} refresh={getData}/>
                    ))}

                </tbody>
            </table> 
            </div>                                         
        </>
    );

} export default Models; 