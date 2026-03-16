/* Citation for the following code: 
-- Date: 03/10/2026
-- Copied from /OR/ Adapted from /OR/ Based on 
-- (Explain degree of originality) The following code is based on the Web App Design UI using React explained in the course module Exploration - Web Application Technology.
--      It also follows the code example for implementing CUD operations in the course module Exploration - Implementing CUD operations in your app.
--      The overall code was adapted to match our schema design, for exmaple, instead of the form creating a table for a person it creates it for a Snowboard.
-- Source URL:  https://canvas.oregonstate.edu/courses/2031764/pages/exploration-web-application-technology-2?module_item_id=26243419
--              https://canvas.oregonstate.edu/courses/2031764/pages/exploration-implementing-cud-operations-in-your-app?module_item_id=26243436
-- If AI tools were used: Google's AI included in its search engine
-- (Explain the use of tools and include a summary of the prompts submitted to the AI tool)
-- No AI was used on this code
*/

import { useState, useEffect } from 'react';  // Importing useState for managing state in the component
import TableRow from '../components/TableRow';
import CreateSnowboardForm from '../components/CreateSnowboardForm';
import UpdateSnowboardForm from '../components/UpdateSnowboardForm';
import ResetButton from '../components/ResetButtonForm';


function Snowboards({ backendURL }) {

    // Set up a state variable `materials` to store and display the backend response
    const [snowboardmodels, setSnowboardModels] = useState([]);
    const [snowboardbuilders, setSnowboardBuilders] = useState([]);
    const [snowboards, setSnowboards] = useState([]);
   

    const getData = async function () {
        try {
            // Make a GET request to the backend
            const response = await fetch(backendURL + '/snowboards');
            
            // Convert the response into JSON format
            const { snowboardmodels, snowboardbuilders, snowboards} = await response.json();

            // Update the people state with the response data
            setSnowboardModels(snowboardmodels);
            setSnowboardBuilders(snowboardbuilders);
            setSnowboards(snowboards);
            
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
            <h1>Snowboards</h1>

            <div className="data-layout">
                <div className="data-panel">
                    <div className="data-tabs">
                        <button onClick={() => setActiveForm('add')} className="tab-button" type="button" data-mode="add">+</button>
                        <button onClick={() => setActiveForm('update')} className="tab-button" type="button" data-mode="update">✎</button>
                        <ResetButton backendURL={backendURL} refresh={getData}/>
                    </div>

                    {activeForm === 'add' && <CreateSnowboardForm   snowboards={snowboards} snowboardmodels={snowboardmodels} snowboardbuilders={snowboardbuilders} 
                                                                    backendURL={backendURL} refresh={getData} />}
                    {activeForm === 'update' && <UpdateSnowboardForm   snowboards={snowboards} snowboardmodels={snowboardmodels} snowboardbuilders={snowboardbuilders} 
                                                                    backendURL={backendURL} refresh={getData} />}
                </div>

            <table id="reuse-table" className="data-table" border="1">
                <thead>
                   <tr>
                        { snowboards.length > 0 && Object.keys(snowboards[0]).map((header, index) => (
                            <th key={index}>{header}</th>
                        ))}
                        <th> Actions </th>
                    </tr>
                </thead>
                <tbody id="snowboards-tbody">
                    {snowboards.map((snowboards, index) => (
                        <TableRow key={index} rowObject={snowboards} backendURL={backendURL} refresh={getData}/>
                    ))}

                </tbody>
            </table>
            </div>                                           
        </>
    );

} export default Snowboards; 