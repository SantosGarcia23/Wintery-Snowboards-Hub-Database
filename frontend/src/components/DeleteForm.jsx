/* Citation for the following code: 
-- Date: 02/15/2026
-- Copied from /OR/ Adapted from /OR/ Based on 
-- (Explain degree of originality) The following code is based on the Web App Design UI using React explained in the course module Exploration - Web Application Technology.
--      It also follows the code example for implementing CUD operations in the course module Exploration - Implementing CUD operations in your app.
--      The oevrall code was adapted to match our schema design, for exmaple, instead of the form deleting a person it deletes the item for which the DELETE button was pressed.
-- Source URL:  https://canvas.oregonstate.edu/courses/2031764/pages/exploration-web-application-technology-2?module_item_id=26243419
--              https://canvas.oregonstate.edu/courses/2031764/pages/exploration-implementing-cud-operations-in-your-app?module_item_id=26243436
-- If AI tools were used: Google's AI included in its search engine
-- (Explain the use of tools and include a summary of the prompts submitted to the AI tool)
-- No AI was used on this code. 
*/


// The function creates a form that creates a Snowboard based of the user inputted attributes. 
const DeleteForm = ({ rowObject, backendURL, refresh, children}) => {

    const handleSubmit = async (e) => {
        e.preventDefault(); // Prevent default form submission

        const formData = {
            delete_item_id: Object.values(rowObject)[0],
            delete_item_name: Object.values(rowObject)[1]
            
        };

        try {
            const response = await fetch(backendURL + '/' + Object.keys(rowObject)[0].trim() , {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                console.log("Item deleted successfully.");
                refresh();
            } else {
                console.error("Error creating item.");
            }
        } catch (error) {
            console.error('Error during form submission:', error);
        }
    };

    return (
        
        <form onSubmit={handleSubmit} >
            <button type='submit' className="icon-button delete-icon" aria-label="Delete row">
                {children}
            </button>
        </form>

    );
};

export default DeleteForm;



