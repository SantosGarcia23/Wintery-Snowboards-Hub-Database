/* Citation for the following code: 
-- Date: 02/10/2026
-- Copied from /OR/ Adapted from /OR/ Based on 
-- (Explain degree of originality) The following code is based on the Web App Design UI using React explained in the course module Exploration - Web Application Technology.
--      The overall code was adapted to match our Home Navigaion webpage UI for tables in our project Schema Design.
-- Source URL:  https://canvas.oregonstate.edu/courses/2031764/pages/exploration-web-application-technology-2?module_item_id=26243419
-- If AI tools were used: Google's AI included in its search engine
-- (Explain the use of tools and include a summary of the prompts submitted to the AI tool)
-- No AI was used on this code
*/


import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Pages
import Home from './pages/Home';
import Customers from './pages/Customers';
import Builders from './pages/Builders';
import Suppliers from './pages/Suppliers';
import Materials from './pages/Materials';
import Profiles from './pages/SnowboardsProfiles';
import Models from './pages/SnowboardsModels';
import Snowboards from './pages/Snowboards';
import Invoices from './pages/Invoices';

// Components
import Navigation from './components/Navigation';

// Define the backend port and URL for API requests
const backendPort = 5059;  // Use the port you assigned to the backend server, this would normally go in a .env file
const backendURL = `http://classwork.engr.oregonstate.edu:${backendPort}`;

function App() {

    return (
        <>
            <Navigation />
            <div className='main-column'>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/customers" element={<Customers backendURL={backendURL} />} />
                    <Route path="/builders" element={<Builders backendURL={backendURL} />} />
                    <Route path="/suppliers" element={<Suppliers backendURL={backendURL} />} />
                    <Route path="/materials" element={<Materials backendURL={backendURL} />} />
                    <Route path="/snowboardsprofiles" element={<Profiles backendURL={backendURL} />} />
                    <Route path="/snowboardsmodels" element={<Models backendURL={backendURL} />} />
                    <Route path="/snowboards" element={<Snowboards backendURL={backendURL} />} />
                    <Route path="/invoices" element={<Invoices backendURL={backendURL} />} />
                </Routes>
            </div>
        </>
    );

} export default App;