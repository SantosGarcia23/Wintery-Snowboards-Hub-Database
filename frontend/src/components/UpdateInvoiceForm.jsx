/* Citation for the following code: 
-- Date: 03/10/2026
-- Copied from /OR/ Adapted from /OR/ Based on 
-- (Explain degree of originality) The following code is based on the Web App Design UI using React explained in the course module Exploration - Web Application Technology.
--      It also follows the code example for implementing CUD operations in the course module Exploration - Implementing CUD operations in your app.
--      The overall code was adapted to match our schema design, for exmaple, instead of the form updating a person it updates an Invoice.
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

// The function creates a form that updates an Invoice attributes based on user input. 
const UpdateInvoiceForm= ({  invoices, invoicecustomers, invoicesnowboards, invoicesdata, backendURL, refresh }) => {
    const [formData, setFormData] = useState({
        update_invoice_id: '',
        update_invoice_customer_id: '',
        update_invoice_snowboard_id: '',
        update_invoice_snowboard_qty: '',
        update_invoice_date: '',
        update_invoice_snowboard_price: '',
    });
        
    const handleChange = (e) => {
        const { name, value } = e.target;
            
        // Selects the data based on which Invoice is selected to be updated.
        const invoice = invoices.find((invoice) => invoice['Invoice ID'] === Number(e.target.value));
            
        // Populates the form to be updated with current attributes of the Invoice.
        if (name === "update_invoice_id") {
            setFormData(prevState => ({
                ...prevState,
                update_invoice_customer_id: invoice['Customer ID'],
                update_invoice_snowboard_id: invoice['Snowboard ID'],
                update_invoice_snowboard_qty: invoice['Snowboard Quantity'],
                update_invoice_date: invoice['Purchase Date'],
                update_invoice_snowboard_price: invoice['Snowboard Price'],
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
            const response = await fetch(backendURL + '/invoice/update', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });
    
            if (response.ok) {
                console.log("Invoice updated successfully.");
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
        <h2>Update Invoice</h2>
        <form onSubmit={handleSubmit} id="reuse-form" className='side-panel-form form-mode-add'>
            <label>Invoice Number:
            <select
                name="update_invoice_id"
                id="update_invoice_id"
                value={formData.update_invoice_id}
                onChange={handleChange}
            >
                <option value="">Select Invoice</option>
                {invoicesdata.map((invoicedata, index) => (
                    <option value={invoicedata.invoiceID} key={index}>{invoicedata.invoiceID}
                    </option>
                ))}
            </select>
            </label>



            <label>Customer:
            <select
                name="update_invoice_customer_id"
                id="update_invoice_customer_id"
                value={formData.update_invoice_customer_id}
                onChange={handleChange}
            >
                <option value="">Select Customer</option>
                {invoicecustomers.map((invoicecustomer, index) => (
                    <option value={invoicecustomer.customerID} key={index}>{invoicecustomer.customerName}
                    </option>
                ))}
            </select>
            </label>


            <label >Snowboard:
            <select
                name="update_invoice_snowboard_id"
                id="update_invoice_snowboard_id"
                value={formData.update_invoice_snowboard_id}
                onChange={handleChange}
            >
                <option value="">Select Snowboard</option>
                {invoicesnowboards.map((invoicesnowboard, index) => (
                    <option value={invoicesnowboard.snowboardID} key={index}>{invoicesnowboard.snowboardName}
                    </option>
                ))}
            </select>
            </label>

            <label >Snowboard Quantity: 
            <input
                type="number"
                name="update_invoice_snowboard_qty"
                id="update_invoice_snowboard_qty"
                value={formData.update_invoice_snowboard_qty}
                onChange={handleChange}
            />
            </label>

            <label >Purchase Date: 
            <input
                type="date"
                name="update_invoice_date"
                id="update_invoice_date"
                value={formData.update_invoice_date}
                onChange={handleChange}
            />
            </label>

            <label >Snowboard Price: 
            <input
                type="decimal"
                name="update_invoice_snowboard_price"
                id="update_invoice_snowboard_price"
                step="0.01"
                value={formData.update_invoice_snowboard_price}
                onChange={handleChange}
            />
            </label>

            
            <input type="submit" value='Update' id="save-btn"/>
        </form>
        </>
    );
}; 



export default UpdateInvoiceForm;

