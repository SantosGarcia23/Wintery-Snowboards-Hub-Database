/* Citation for the following code: 
-- Date: 02/15/2026
-- Copied from /OR/ Adapted from /OR/ Based on 
-- (Explain degree of originality) The following code is based on the Web App Design UI using React explained in the course module Exploration - Web Application Technology.
--      It also follows the code example for implementing CUD operations in the course module Exploration - Implementing CUD operations in your app.
--      This code was updated to have a RESET button calling the server backend and an alert is shown and prompts the user for confirmation.
-- Source URL:  https://canvas.oregonstate.edu/courses/2031764/pages/exploration-web-application-technology-2?module_item_id=26243419
--              https://canvas.oregonstate.edu/courses/2031764/pages/exploration-implementing-cud-operations-in-your-app?module_item_id=26243436
--              https://www.w3schools.com/jsref/met_win_alert.asp
--              https://www.w3schools.com/js/js_popup.asp
-- If AI tools were used: Google's AI included in its search engine
-- (Explain the use of tools and include a summary of the prompts submitted to the AI tool)
-- No AI was used on this code. 
*/


// This function creates a RESET button that calls the backend with the RESET procedure in the DDL.sql file.
const ResetButton = ({  backendURL, refresh }) => {

    const handleSubmit = async (e) => {
        e.preventDefault(); // Prevent default form submission

        // Alert user that the database will be RESET.
        if (confirm("This will Reset the database. Do you want to continue?")) {

            try {
                const response = await fetch(backendURL + '/reset', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        nextPage: window.location.pathname
                    })          
                });

            // Handle success (e.g., redirect, show message)
            if (response.ok) {
                console.log('Reset successful');
                refresh();

            // Handle server-side error
            } else {
            console.error('Reset failed');
            }

            // Handle network error
            } catch (error) {
                console.error('Network Error during RESET:', error);   
            }
        } 
    }
    return (
            <form onSubmit={handleSubmit}>
                <button 
                        className="tab-button" 
                        type="submit" 
                        data-mode="reset"
                >
                    Reset ⟲
                </button>
            </form>

    );
};



export default ResetButton;

