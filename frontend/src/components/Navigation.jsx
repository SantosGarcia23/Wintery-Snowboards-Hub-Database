/* Citation for the following code: 
-- Date: 02/15/2026
-- Copied from /OR/ Adapted from /OR/ Based on 
-- (Explain degree of originality) The following code is based on the Web App Design UI using React explained in the course module Exploration - Web Application Technology.
--          The code was updated to matched the current Snowboards project database design.
-- Source URL:  https://canvas.oregonstate.edu/courses/2031764/pages/exploration-web-application-technology-2?module_item_id=26243419
-- If AI tools were used: Google's AI included in its search engine
-- (Explain the use of tools and include a summary of the prompts submitted to the AI tool)
-- No AI was used on this code. 
*/

// This function creates a navigation bar for each table in the Schema Diagram as a webiste UI design.
function Navigation() {
    return (
        <nav className="nav-layout">
            <a href="/"        >Home</a>
            <a href="/customers"    >Customers</a>
            <a href="/builders"     >Builders </a>
            <a href="/suppliers"    >Suppliers</a>
            <a href="/materials"    >Materials</a>
            <a href="/snowboardsprofiles"   >Snowboards Profiles</a>
            <a href="/snowboardsmodels"     >Snowboards Models</a>
            <a href="/snowboards" >Snowboards</a>
            <a href="/invoices" >Invoices</a>
        </nav>
    )
} export default Navigation;