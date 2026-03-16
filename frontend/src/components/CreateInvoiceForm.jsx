/* Citation for the following code: 
-- Date: 02/15/2026
-- Copied from /OR/ Adapted from /OR/ Based on 
-- (Explain degree of originality) The following code is based on the Web App Design UI using React explained in the course module Exploration - Web Application Technology.
--      It also follows the code example for implementing CUD operations in the course module Exploration - Implementing CUD operations in your app.
--      The oevrall code was adapted to match our schema design, for exmaple, instead of the form creating a person it creates an Invoice.
-- Source URL:  https://canvas.oregonstate.edu/courses/2031764/pages/exploration-web-application-technology-2?module_item_id=26243419
--              https://canvas.oregonstate.edu/courses/2031764/pages/exploration-implementing-cud-operations-in-your-app?module_item_id=26243436
-- If AI tools were used: Google's AI included in its search engine
-- (Explain the use of tools and include a summary of the prompts submitted to the AI tool)
-- No other AI was used on this code. 
*/


import React, { useState } from 'react';

// The function creates a form that creates an Invoice based of user inputted attributes. 
const CreateInvoiceForm = ({ invoicecustomers, invoicesnowboards, backendURL, refresh }) => {
        const [formData, setFormData] = useState({
        create_invoice_customer_id: '',
        create_invoice_snowboard_id: '',
        create_invoice_snowboard_qty: '',
        create_invoice_date: '',
        create_invoice_snowboard_price: '',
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

        // Convert the values directly inside formData
        console.log(create_invoice_snowboard_qty);


        try {
            const response = await fetch(backendURL + '/invoice/create', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
                
                
            });

            if (response.ok) {
                console.log("Invoice created successfully.");
                
                refresh();
            } else {
                console.error("Error creating invoice.");
            }
        } catch (error) {
            console.error('Error during form submission:', error);
        }
    };

    

    return (
        <>
        <h2>Create Invoice</h2>
        <form onSubmit={handleSubmit} id="reuse-form" className='side-panel-form form-mode-add'>
            <label id="reuse-form label">Customer:

            <select 
                name="create_invoice_customer_id"
                id="create_invoice_customer_id"
                value={formData.create_invoice_customer_id}
                onChange={handleChange}
            >
                <option value="">Select a Customer</option>
                {invoicecustomers.map((customer, index) => (
                    <option value={customer.customerID} key={index}>{customer.customerName}</option>
                ))}
            </select>
            </label>


            <label> Snowboard:

            <select 
                name="create_invoice_snowboard_id"
                id="create_invoice_snowboard_id"
                value={formData.create_invoice_snowboard_id}
                onChange={handleChange}
            >
                <option value="">Select a Snowboard</option>
                {invoicesnowboards.map((snowboard, index) => (
                    <option value={snowboard.snowboardID} key={index}>{snowboard.snowboardName}</option>
                ))}
            </select>
            </label>



            <label> Snowboard Quantity 
            <input
                type="number"
                name="create_invoice_snowboard_qty"
                id="create_invoice_snowboard_qty"
                value={formData.create_invoice_snowboard_qty}
                onChange={handleChange}
                required
            />
            </label>

            <label> Purchase Date: 
            <input
                type="date"
                name="create_invoice_date"  // For client side use Javascript, CSS or URLs
                id="create_invoice_date"   // For data submitted in a server (i.e. in a Post or Get request)
                value={formData.create_invoice_date}
                onChange={handleChange}
            />
            </label>

            <label> Snowboard Price:
            <input
                type="decimal"
                name="create_invoice_snowboard_price"  // For client side use Javascript, CSS or URLs
                id="create_invoice_snowboard_price"   // For data submitted in a server (i.e. in a Post or Get request)
                step="0.01"
                value={formData.create_invoice_snowboard_price}
                onChange={handleChange}
            />
            </label>

            <input type="submit" value='Save' id="save-btn"/> 
            
        </form>
        </>
    );
};

export default CreateInvoiceForm;