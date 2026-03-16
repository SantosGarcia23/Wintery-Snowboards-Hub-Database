/* Citation for the following code: 
-- Date: 02/15/2026
-- Copied from /OR/ Adapted from /OR/ Based on 
-- (Explain degree of originality) The following code is based on the Web App Design UI using React explained in the course module Exploration - Web Application Technology.
--      It also follows the code example for implementing CUD operations in the course module Exploration - Implementing CUD operations in your app.
--      This code was updated to have a DELETE symbol on each table row created. 
-- Source URL:  https://canvas.oregonstate.edu/courses/2031764/pages/exploration-web-application-technology-2?module_item_id=26243419
--              https://canvas.oregonstate.edu/courses/2031764/pages/exploration-implementing-cud-operations-in-your-app?module_item_id=26243436
-- If AI tools were used: Google's AI included in its search engine
-- (Explain the use of tools and include a summary of the prompts submitted to the AI tool)
-- No AI was used on this code. 
*/


import DeleteForm from './DeleteForm';

// This function creates a Table Row and a DELETE symbol for each table defined in the Schema Design in the DDL.sql file.
const TableRow = ({ rowObject, backendURL, refresh }) => {
    return (
        <tr>
            {Object.values(rowObject).map((value, index) => (
                <td key={index}>{value ?? "NULL"}</td>
            ))}
            
            <td>
                {/* Trash can icon for delete */}
                <DeleteForm rowObject={rowObject} backendURL={backendURL} refresh={refresh}> 🗑 </DeleteForm> 
            </td>
        </tr>
    );
};

export default TableRow;