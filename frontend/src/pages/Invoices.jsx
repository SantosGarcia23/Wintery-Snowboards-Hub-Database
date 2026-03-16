/* Citation for the following code: 
-- Date: 03/10/2026
-- Copied from /OR/ Adapted from /OR/ Based on 
-- (Explain degree of originality) The following code is based on the Web App Design UI using React explained in the course module Exploration - Web Application Technology.
--      It also follows the code example for implementing CUD operations in the course module Exploration - Implementing CUD operations in your app.
--      The overall code was adapted to match our schema design, for exmaple, instead of the form creating a table for a person it creates it for an Invoice.
-- Source URL:  https://canvas.oregonstate.edu/courses/2031764/pages/exploration-web-application-technology-2?module_item_id=26243419
--              https://canvas.oregonstate.edu/courses/2031764/pages/exploration-implementing-cud-operations-in-your-app?module_item_id=26243436
-- If AI tools were used: Google's AI included in its search engine
-- (Explain the use of tools and include a summary of the prompts submitted to the AI tool)
-- No AI was used on this code
*/


import { useState, useEffect } from 'react';  // Importing useState for managing state in the component
import TableRow from '../components/TableRow';
import CreateInvoiceForm from '../components/CreateInvoiceForm';
import UpdateInvoiceForm from '../components/UpdateInvoiceForm';
import ResetButton from '../components/ResetButtonForm';

function Invoices({ backendURL }) {

    // Set up a state variable `materials` to store and display the backend response
    const [invoicecustomers, setInvoiceCustomers] = useState([]);
    const [invoicesnowboards, setInvoiceSnowboards] = useState([]);
    const [invoices, setInvoices] = useState([]);
    const [invoicesdata, setInvoicesData] = useState([]);
   

    const getData = async function () {
        try {
            // Make a GET request to the backend
            const response = await fetch(backendURL + '/invoices');
            
            // Convert the response into JSON format
            const {invoicecustomers, invoicesnowboards, invoices, invoicesdata} = await response.json();

            // Update the people state with the response data
            setInvoiceCustomers(invoicecustomers);
            setInvoiceSnowboards(invoicesnowboards);
            setInvoices(invoices);
            setInvoicesData(invoicesdata);
            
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
            <h1>Invoices</h1>

            <div className="data-layout">
                <div className="data-panel">
                    <div className="data-tabs">
                        <button onClick={() => setActiveForm('add')} className="tab-button" type="button" data-mode="add">+</button>
                        <button onClick={() => setActiveForm('update')} className="tab-button" type="button" data-mode="update">✎</button>
                        <ResetButton backendURL={backendURL} refresh={getData}/>
                    </div>

                    {activeForm === 'add' && <CreateInvoiceForm  invoicecustomers ={invoicecustomers} invoicesnowboards = {invoicesnowboards}
                                                    backendURL={backendURL} refresh={getData} />}
                    {activeForm === 'update' && <UpdateInvoiceForm  invoices={invoices} invoicecustomers ={invoicecustomers} invoicesnowboards = {invoicesnowboards}
                                                    invoicesdata={invoicesdata} backendURL={backendURL} refresh={getData} />}
                </div>

            <table id="reuse-table" className="data-table" border="1">
                <thead>
                    <tr>
                        { invoices.length > 0 && Object.keys(invoices[0]).map((header, index) => (
                            <th key={index}>{header}</th>
                        ))}                 
                    </tr>
                </thead>

                <tbody id="invoices-tbody">
                    {invoices.map((invoiceID, index) => (
                        <tr key={index}>
                            {Object.values(invoiceID).map((value, index) => (
                                <td key={index}>{value ?? "NULL"}</td>
                            ))}
                        </tr>

                    ))}
                </tbody>
            </table>
            </div>                                           
        </>
    );

} export default Invoices; 