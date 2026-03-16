/* Citation for the following code: 
-- Date: 02/15/2026
-- Copied from /OR/ Adapted from /OR/ Based on 
-- (Explain degree of originality) The following code is based on the Web App Design UI using React explained in the course module Exploration - Web Application Technology.
--      It also follows the code example for implementing CUD operations in the course module Exploration - Implementing CUD operations in your app.
-- Source URL:  https://canvas.oregonstate.edu/courses/2031764/pages/exploration-web-application-technology-2?module_item_id=26243419
--              https://canvas.oregonstate.edu/courses/2031764/pages/exploration-implementing-cud-operations-in-your-app?module_item_id=26243436
-- If AI tools were used: Google's AI included in its search engine
-- (Explain the use of tools and include a summary of the prompts submitted to the AI tool)
-- No other AI was used on this code. 
*/


// ########################################
// ########## SETUP

// Database
const db = require('./database/db-connector');

// Express
const express = require('express');
const app = express();

// Middleware
const cors = require('cors');
app.use(cors({ credentials: true, origin: "*" }));
app.use(express.json()); // this is needed for post requests

const PORT = 5059;



// ########################################
// ########## ROUTE HANDLERS

// ########################################
// ########## CUSTOMERS ROUTE HANDLERS

// READ ROUTES
app.get('/customers', async (req, res) => {
    try {
        // Create and execute our queries
        const query1 = 'SELECT * FROM Customers;';
        const [customers] = await db.query(query1);
    
        res.status(200).json({ customers });  // Send the results to the frontend

    } catch (error) {
        console.error("Error executing queries:", error);
        // Send a generic error message to the browser
        res.status(500).send("An error occurred while executing the database queries.");
    } 
});

// DELETE ROUTES
app.post('/customerID', async function (req, res) {
    try {
        // Parse frontend form information
        let data = req.body;

        // Create and execute our query
        // Using parameterized queries (Prevents SQL injection attacks)
        const query1 = `CALL sp_DeleteItem('Customers', ?);`;
        await db.query(query1, [data.delete_item_id]);

        console.log(`DELETE Customer. ID: ${data.delete_item_id} ` +
            `Name: ${data.delete_item_name}`
        );

        // Redirect the user to the updated webpage data
        res.redirect('/customers');
    } catch (error) {
        console.error('Error executing queries:', error);
        // Send a generic error message to the browser
        res.status(500).send(
            'An error occurred while executing the database queries.'
        );
    }
});

// UPDATE ROUTES
app.post('/customer/update', async function (req, res) {
    try {
        // Parse frontend form information
        const data = req.body;

        // Create and execute our query
        // Using parameterized queries (Prevents SQL injection attacks)
        const query1 = 'CALL sp_UpdateCustomer(?, ?, ?, ?);';
        const query2 = 'SELECT customerName, customerEmail, customerPhone FROM Customers WHERE customerID = ?;';
        await db.query(query1, [
            data.update_customer_id,
            data.update_customer_name,
            data.update_customer_email,
            data.update_customer_phone,
        ]);
        const [[rows]] = await db.query(query2, [data.update_customer_id]);

        console.log(`UPDATE Customer. ID: ${data.update_customer_id} ` +
            `Name: ${rows.customerName}`
        );

        // Send success status to frontend
        res.status(200).json({ message: 'Customer updated successfully' });
    } catch (error) {
        console.error('Error executing queries:', error);
        // Send a generic error message to the browser
        res.status(500).send(
            'An error occurred while executing the database queries.'
        );
    }
});

// CREATE ROUTES
app.post('/customer/create', async function (req, res) {
    try {
        // Parse frontend form information
        let data = req.body;

        // Create and execute our queries
        // Using parameterized queries (Prevents SQL injection attacks)
        const query1 = `CALL sp_CreateCustomer(?, ?, ?, @new_id);`;

        // Store ID of last inserted row
        const [[[rows]]] = await db.query(query1, [
            data.create_customer_name,
            data.create_customer_email,
            data.create_customer_phone,
        ]);

        console.log(`CREATE Customer. ID: ${rows.new_id} ` +
            `Name: ${data.create_customer_name}`
        );

        // Send success status to frontend
        res.status(200).json({ message: 'Customer created successfully' });
        
    } catch (error) {
        console.error('Error executing queries:', error);
        // Send a generic error message to the browser
        res.status(500).send(
            'An error occurred while executing the database queries.'
        );
    }
});


// ########################################
// ########## BUILDERS ROUTE HANDLERS

// READ ROUTES
app.get('/builders', async (req, res) => {
    try {
        // Create and execute our queries
        
        const query1 = 'SELECT * FROM Builders;';
        const [builders] = await db.query(query1);
    
        res.status(200).json({ builders });  // Send the results to the frontend
        

    } catch (error) {
        console.error("Error executing queries:", error);
        // Send a generic error message to the browser
        res.status(500).send("An error occurred while executing the database queries.");
    } 
});

// CREATE ROUTES
app.post('/builder/create', async function (req, res) {
    try {
        // Parse frontend form information
        let data = req.body;

        // Create and execute our queries
        // Using parameterized queries (Prevents SQL injection attacks)
        const query1 = `CALL sp_CreateBuilder(?, ?, ?, @new_id);`;

        // Store ID of last inserted row
        const [[[rows]]] = await db.query(query1, [
            data.create_builder_name,
            data.create_builder_email,
            data.create_builder_phone,
        ]);

        console.log(`CREATE Builder. ID: ${rows.new_id} ` +
            `Name: ${data.create_builder_name}`
        );

        // Send success status to frontend
        res.status(200).json({ message: 'Builder created successfully' });

    } catch (error) {
        console.error('Error executing queries:', error);
        // Send a generic error message to the browser
        res.status(500).send(
            'An error occurred while executing the database queries.'
        );
    }
});

// UPDATE ROUTES
app.post('/builder/update', async function (req, res) {
    try {
        // Parse frontend form information
        const data = req.body;

        // Create and execute our query
        // Using parameterized queries (Prevents SQL injection attacks)
        const query1 = 'CALL sp_UpdateBuilder(?, ?, ?, ?);';
        const query2 = 'SELECT builderName, builderEmail, builderPhone FROM Builders WHERE builderID = ?;';
        await db.query(query1, [
            data.update_builder_id,
            data.update_builder_name,
            data.update_builder_email,
            data.update_builder_phone,
        ]);
        const [[rows]] = await db.query(query2, [data.update_builder_id]);

        console.log(`UPDATE Builder. ID: ${data.update_builder_id} ` +
            `Name: ${rows.builderName}`
        );

        // Send success status to frontend
        res.status(200).json({ message: 'Builder updated successfully' });
    } catch (error) {
        console.error('Error executing queries:', error);
        // Send a generic error message to the browser
        res.status(500).send(
            'An error occurred while executing the database queries.'
        );
    }
});

// DELETE ROUTES
app.post('/builderID', async function (req, res) {
    try {
        // Parse frontend form information
        let data = req.body;

        // Create and execute our query
        // Using parameterized queries (Prevents SQL injection attacks)
        const query1 = `CALL sp_DeleteItem('Builders', ?);`;
        await db.query(query1, [data.delete_item_id]);

        console.log(`DELETE Builder. ID: ${data.delete_item_id} ` +
            `Name: ${data.delete_item_name}`
        );

        // Redirect the user to the updated webpage data
        res.redirect('/builders');
    } catch (error) {
        console.error('Error executing queries:', error);
        // Send a generic error message to the browser
        res.status(500).send(
            'An error occurred while executing the database queries.'
        );
    }
});




// ########################################
// ########## Suppliers ROUTE HANDLERS

// READ ROUTES
app.get('/suppliers', async (req, res) => {
    try {
        // Create and execute our queries
        const query1 = 'SELECT * FROM Suppliers;';
        const [suppliers] = await db.query(query1);
    
        res.status(200).json({ suppliers });  // Send the results to the frontend

    } catch (error) {
        console.error("Error executing queries:", error);
        // Send a generic error message to the browser
        res.status(500).send("An error occurred while executing the database queries.");
    } 
});

// CREATE ROUTES
app.post('/supplier/create', async function (req, res) {
    try {
        // Parse frontend form information
        let data = req.body;

        // Create and execute our queries
        // Using parameterized queries (Prevents SQL injection attacks)
        const query1 = `CALL sp_CreateSupplier(?, ?, @new_id);`;

        // Store ID of last inserted row
        const [[[rows]]] = await db.query(query1, [
            data.create_supplier_name,
            data.create_supplier_email,
        ]);

        console.log(`CREATE Builder. ID: ${rows.new_id} ` +
            `Name: ${data.create_supplier_name}`
        );

        // Send success status to frontend
        res.status(200).json({ message: 'Supplier created successfully' });

    } catch (error) {
        console.error('Error executing queries:', error);
        // Send a generic error message to the browser
        res.status(500).send(
            'An error occurred while executing the database queries.'
        );
    }
});

// UPDATE ROUTES
app.post('/supplier/update', async function (req, res) {
    try {
        // Parse frontend form information
        const data = req.body;

        // Create and execute our query
        // Using parameterized queries (Prevents SQL injection attacks)
        const query1 = 'CALL sp_UpdateSupplier(?, ?, ?);';
        const query2 = 'SELECT supplierName, supplierEmail FROM Suppliers WHERE supplierID = ?;';
        await db.query(query1, [
            data.update_supplier_id,
            data.update_supplier_name,
            data.update_supplier_email
        ]);
        const [[rows]] = await db.query(query2, [data.update_supplier_id]);

        console.log(`UPDATE Builder. ID: ${data.update_supplier_id} ` +
            `Name: ${rows.supplierName}`
        );

        // Send success status to frontend
        res.status(200).json({ message: 'Supplier updated successfully' });
    } catch (error) {
        console.error('Error executing queries:', error);
        // Send a generic error message to the browser
        res.status(500).send(
            'An error occurred while executing the database queries.'
        );
    }
});

// DELETE ROUTES
app.post('/supplierID', async function (req, res) {
    try {
        // Parse frontend form information
        let data = req.body;

        // Create and execute our query
        // Using parameterized queries (Prevents SQL injection attacks)
        const query1 = `CALL sp_DeleteItem('Suppliers', ?);`;
        await db.query(query1, [data.delete_item_id]);

        console.log(`DELETE Supplier. ID: ${data.delete_item_id} ` +
            `Name: ${data.delete_item_name}`
        );

        // Redirect the user to the updated webpage data
        res.redirect('/suppliers');
    } catch (error) {
        console.error('Error executing queries:', error);
        // Send a generic error message to the browser
        res.status(500).send(
            'An error occurred while executing the database queries.'
        );
    }
});





// ########################################
// ########## SNOWBOARDS PROFILES ROUTE HANDLERS

// READ ROUTES
app.get('/snowboardsprofiles', async (req, res) => {
    try {
        // Create and execute our queries
        const query1 = 'SELECT * FROM SnowboardsProfiles;';
        const [snowboardsprofiles] = await db.query(query1);
    
        res.status(200).json({ snowboardsprofiles });  // Send the results to the frontend

    } catch (error) {
        console.error("Error executing queries:", error);
        // Send a generic error message to the browser
        res.status(500).send("An error occurred while executing the database queries.");
    } 
});


// CREATE ROUTES
app.post('/snowboardsprofile/create', async function (req, res) {
    try {
        // Parse frontend form information
        let data = req.body;

        // Create and execute our queries
        // Using parameterized queries (Prevents SQL injection attacks)
        const query1 = `CALL sp_CreateProfile(?, ?, @new_id);`;

        // Store ID of last inserted row
        const [[[rows]]] = await db.query(query1, [
            data.create_profile_name,
            data.create_profile_desc,
        ]);

        console.log(`CREATE Profile. ID: ${rows.new_id} ` +
            `Name: ${data.create_profile_name}`
        );

        // Send success status to frontend
        res.status(200).json({ message: 'Profile created successfully' });

    } catch (error) {
        console.error('Error executing queries:', error);
        // Send a generic error message to the browser
        res.status(500).send(
            'An error occurred while executing the database queries.'
        );
    }
});

// UPDATE ROUTES
app.post('/snowboardsprofile/update', async function (req, res) {
    try {
        // Parse frontend form information
        const data = req.body;

        // Create and execute our query
        // Using parameterized queries (Prevents SQL injection attacks)
        const query1 = 'CALL sp_UpdateProfile(?, ?, ?);';
        const query2 = 'SELECT profileName, description FROM SnowboardsProfiles WHERE profileID= ?;';
        await db.query(query1, [
            data.update_profile_id,
            data.update_profile_name,
            data.update_profile_desc
        ]);

        const [[rows]] = await db.query(query2, [data.update_profile_id]);

        console.log(`UPDATE Profile. ID: ${data.update_profile_id} ` +
            `Name: ${rows.profileName}`
        );

        // Send success status to frontend
        res.status(200).json({ message: 'Profile updated successfully' });
    } catch (error) {
        console.error('Error executing queries:', error);
        // Send a generic error message to the browser
        res.status(500).send(
            'An error occurred while executing the database queries.'
        );
    }
});


// DELETE ROUTES
app.post('/profileID', async function (req, res) {
    try {
        // Parse frontend form information
        let data = req.body;

        // Create and execute our query
        // Using parameterized queries (Prevents SQL injection attacks)
        const query1 = `CALL sp_DeleteItem('SnowboardsProfiles', ?);`;
        await db.query(query1, [data.delete_item_id]);

        console.log(`DELETE Profile. ID: ${data.delete_item_id} ` +
            `Name: ${data.delete_item_name}`
        );

        // Redirect the user to the updated webpage data
        res.redirect('/snowboardsprofiles');
    } catch (error) {
        console.error('Error executing queries:', error);
        // Send a generic error message to the browser
        res.status(500).send(
            'An error occurred while executing the database queries.'
        );
    }
});


// ########################################
// ########## Materials ROUTE HANDLERS

// READ ROUTES
app.get('/materials', async (req, res) => {
    try {
        // Create and execute our queries
        const query1 = 'SELECT * FROM Suppliers;';

        const query2 = 'SELECT Materials.materialID, Materials.materialName, Materials.characteristic, \
                        Materials.supplierID, Suppliers.supplierName FROM Materials \
                        JOIN Suppliers ON Materials.supplierID = Suppliers.supplierID \
                        ORDER BY Materials.materialID ASC;';
        const [suppliersList] = await db.query(query1)
        const [materials] = await db.query(query2);
    
        res.status(200).json({ suppliersList, materials });  // Send the results to the frontend

    } catch (error) {
        console.error("Error executing queries:", error);
        // Send a generic error message to the browser
        res.status(500).send("An error occurred while executing the database queries.");
    } 
});


// DELETE ROUTES
app.post('/materialID', async function (req, res) {
    try {
        // Parse frontend form information
        let data = req.body;

        // Create and execute our query
        // Using parameterized queries (Prevents SQL injection attacks)
        const query1 = `CALL sp_DeleteItem('Materials', ?);`;
        await db.query(query1, [data.delete_item_id]);

        console.log(`DELETE Material. ID: ${data.delete_item_id} ` +
            `Name: ${data.delete_item_name}`
        );

        // Redirect the user to the updated webpage data
        res.redirect('/materials');
    } catch (error) {
        console.error('Error executing queries:', error);
        // Send a generic error message to the browser
        res.status(500).send(
            'An error occurred while executing the database queries.'
        );
    }
});

// CREATE ROUTES
app.post('/material/create', async function (req, res) {
    try {
        // Parse frontend form information
        let data = req.body;

        // Create and execute our queries
        // Using parameterized queries (Prevents SQL injection attacks)
        const query1 = `CALL sp_CreateMaterial(?, ?, ?, @new_id);`;

        // Store ID of last inserted row
        const [[[rows]]] = await db.query(query1, [
            data.create_material_name,
            data.create_material_char,
            data.create_material_supplier
        ]);

        console.log(`CREATE Material. ID: ${rows.new_id} ` +
            `Name: ${data.create_material_name}`
        );

        // Send success status to frontend
        res.status(200).json({ message: 'Material created successfully' });

    } catch (error) {
        console.error('Error executing queries:', error);
        // Send a generic error message to the browser
        res.status(500).send(
            'An error occurred while executing the database queries.'
        );
    }
})

// UPDATE ROUTES
app.post('/material/update', async function (req, res) {
    try {
        // Parse frontend form information
        const data = req.body;

        // Create and execute our query
        // Using parameterized queries (Prevents SQL injection attacks)
        const query1 = 'CALL sp_UpdateMaterial(?, ?, ?, ?);';
        const query2 = 'SELECT materialName, characteristic, supplierID FROM Materials WHERE materialID = ?;';
        await db.query(query1, [
            data.update_material_id,
            data.update_material_name,
            data.update_material_char,
            data.update_material_supplier_id,
        ]);
        const [[rows]] = await db.query(query2, [data.update_material_id]);

        console.log(`UPDATE Material. ID: ${data.update_material_id} ` +
            `Name: ${rows.materialName}`
        );

        // Send success status to frontend
        res.status(200).json({ message: 'Material updated successfully' });
    } catch (error) {
        console.error('Error executing queries:', error);
        // Send a generic error message to the browser
        res.status(500).send(
            'An error occurred while executing the database queries.'
        );
    }
});


// ########################################
// ########## SNOWBOARDS MODELS ROUTE HANDLERS

// READ ROUTES
app.get('/snowboardsmodels', async (req, res) => {
    try {
        // Create and execute our queries
        const query1 = 'SELECT * FROM SnowboardsProfiles;';

        const query2 = 'SELECT * FROM Materials;';
                        
        const query3 = 'SELECT SnowboardsModels.modelID, SnowboardsModels.modelName, SnowboardsModels.terrain, \
                        SnowboardsModels.profileID, SnowboardsProfiles.profileName, SnowboardsModels.materialID,  Materials.materialName \
                        FROM SnowboardsModels \
                        JOIN SnowboardsProfiles ON SnowboardsModels.profileID = SnowboardsProfiles.profileID \
                        JOIN Materials ON SnowboardsModels.materialID = Materials.materialID;';
        const [modelprofiles] = await db.query(query1);
        const [modelmaterials] = await db.query(query2);
        const [snowboardsmodels] = await db.query(query3);
    
        res.status(200).json({ modelprofiles, modelmaterials, snowboardsmodels });  // Send the results to the frontend

    } catch (error) {
        console.error("Error executing queries:", error);
        // Send a generic error message to the browser
        res.status(500).send("An error occurred while executing the database queries.");
    } 
});

// CREATE ROUTES
app.post('/snowboardmodel/create', async function (req, res) {
    try {
        // Parse frontend form information
        let data = req.body;

        // Create and execute our queries
        // Using parameterized queries (Prevents SQL injection attacks)
        const query1 = `CALL sp_CreateModel(?, ?, ?, ?, @new_id);`;

        // Store ID of last inserted row
        const [[[rows]]] = await db.query(query1, [
            data.create_model_name,
            data.create_model_terrain,
            data.create_model_profile,
            data.create_model_material,
        ]);

        console.log(`CREATE Material. ID: ${rows.new_id} ` +
            `Name: ${data.create_model_name}`
        );

        // Send success status to frontend
        res.status(200).json({ message: 'Model created successfully' });

    } catch (error) {
        console.error('Error executing queries:', error);
        // Send a generic error message to the browser
        res.status(500).send(
            'An error occurred while executing the database queries.'
        );
    }
})

// UPDATE ROUTES
app.post('/snowboardmodel/update', async function (req, res) {
    try {
        // Parse frontend form information
        const data = req.body;

        console.log(data);

        // Create and execute our query
        // Using parameterized queries (Prevents SQL injection attacks)
        const query1 = 'CALL sp_UpdateModel(?, ?, ?, ?, ?);';
        const query2 = 'SELECT modelID, modelName FROM SnowboardsModels WHERE modelID = ?;';
        await db.query(query1, [
            data.update_snowboard_model_id,
            data.update_model_name,
            data.update_model_terrain,
            data.update_model_profile,
            data.update_model_material
        ]);
        const [[rows]] = await db.query(query2, [data.update_snowboard_model_id]);

        

        console.log(`UPDATE Model. ID: ${data.update_snowboard_model_id} ` +
            `Name: ${rows.modelName}`
        );

        // Send success status to frontend
        res.status(200).json({ message: 'Material updated successfully' });
    } catch (error) {
        console.error('Error executing queries:', error);
        // Send a generic error message to the browser
        res.status(500).send(
            'An error occurred while executing the database queries.'
        );
    }
});

// DELETE ROUTES
app.post('/modelID', async function (req, res) {
    try {
        // Parse frontend form information
        let data = req.body;

        // Create and execute our query
        // Using parameterized queries (Prevents SQL injection attacks)
        const query1 = `CALL sp_DeleteItem('SnowboardsModels', ?);`;
        await db.query(query1, [data.delete_item_id]);

        console.log(`DELETE Model. ID: ${data.delete_item_id} ` +
            `Name: ${data.delete_item_name}`
        );

        // Redirect the user to the updated webpage data
        res.redirect('/snowboardsmodels');
    } catch (error) {
        console.error('Error executing queries:', error);
        // Send a generic error message to the browser
        res.status(500).send(
            'An error occurred while executing the database queries.'
        );
    }
});




// ########################################
// ########## SNOWBOARDS ROUTE HANDLERS

// READ ROUTES
app.get('/snowboards', async (req, res) => {
    try {
        // Create and execute our queries
        const query1 = 'SELECT * FROM SnowboardsModels;';

        const query2 = 'SELECT * FROM Builders;';

        const query3 = "SELECT Snowboards.snowboardID AS 'Snowboard ID', (SELECT CONCAT(Snowboards.paintColor, ' ' , SnowboardsModels.modelName, ' (', Snowboards.size, ')')) AS 'Snowboard Name', \
                        Snowboards.modelID AS 'Model ID', SnowboardsModels.modelName AS 'Model Name', \
                        Snowboards.builderID AS 'Builder ID', Builders.builderName AS 'Builder Name', Snowboards.paintColor AS 'Color', \
                        Snowboards.size AS 'Size' FROM Snowboards \
                        JOIN SnowboardsModels ON Snowboards.modelID = SnowboardsModels.modelID \
                        JOIN Builders ON Snowboards.builderID = Builders.builderID \
                        ORDER BY Snowboards.snowboardID ASC;";

        const [snowboardmodels] = await db.query(query1);
        const [snowboardbuilders] = await db.query(query2);
        const [snowboards] = await db.query(query3);
    
        res.status(200).json({ snowboardmodels, snowboardbuilders, snowboards });  // Send the results to the frontend

    } catch (error) {
        console.error("Error executing queries:", error);
        // Send a generic error message to the browser
        res.status(500).send("An error occurred while executing the database queries.");
    } 
});

// CREATE ROUTES
app.post('/snowboard/create', async function (req, res) {
    try {
        // Parse frontend form information
        let data = req.body;
   
        // Create and execute our queries
        // Using parameterized queries (Prevents SQL injection attacks)
        const query1 = `CALL sp_CreateSnowboard(?, ?, ?, ?,@new_id);`;
        const query2 = "SELECT Snowboards.snowboardID AS 'Snowboard ID', (SELECT CONCAT(Snowboards.paintColor, ' ' , SnowboardsModels.modelName, ' (', Snowboards.size, ')')) AS 'Snowboard Name' \
                        FROM Snowboards \
                        JOIN SnowboardsModels ON Snowboards.modelID = SnowboardsModels.modelID \
                        JOIN Builders ON Snowboards.builderID = Builders.builderID \
                        WHERE snowboardID = ?;";

        // Store ID of last inserted row
        const [[[rows]]] = await db.query(query1, [
            data.create_snowboard_model_id,
            data.create_snowboard_builder_id,
            data.create_snowboard_color,
            data.create_snowboard_size

        ]);

        // Selects the name of the Snowboard added.
        const [[name]] = await db.query(query2, [rows.new_id]);

        console.log(`CREATE Snowboard. ID: ${rows.new_id} ` +
            `Name: ${name["Snowboard Name"]}`
        );

        // Send success status to frontend
        res.status(200).json({ message: 'Snowboard created successfully' });

    } catch (error) {
        console.error('Error executing queries:', error);
        // Send a generic error message to the browser
        res.status(500).send(
            'An error occurred while executing the database queries.'
        );
    }
});

// UPDATE ROUTES
app.post('/snowboard/update', async function (req, res) {
    try {
        // Parse frontend form information
        const data = req.body;

        // Create and execute our query
        // Using parameterized queries (Prevents SQL injection attacks)
        const query1 = 'CALL sp_UpdateSnowboard(?, ?, ?, ?, ?);';
        const query2 = "SELECT Snowboards.snowboardID AS 'Snowboard ID', (SELECT CONCAT(Snowboards.paintColor, ' ' , SnowboardsModels.modelName, ' (', Snowboards.size, ')')) AS 'Snowboard Name' \
                        FROM Snowboards \
                        JOIN SnowboardsModels ON Snowboards.modelID = SnowboardsModels.modelID \
                        JOIN Builders ON Snowboards.builderID = Builders.builderID \
                        WHERE snowboardID = ?;";

        await db.query(query1, [
            data.update_snowboard_id,
            data.update_snowboard_model_id,
            data.update_snowboard_builder_id,
            data.update_snowboard_color,
            data.update_snowboard_size
        ]);
        const [[rows]] = await db.query(query2, [data.update_snowboard_id]);

        console.log(`UPDATE Snowboard. ID: ${data.update_snowboard_id} ` +
            `Name: ${rows['Snowboard Name']}`
        );

        // Send success status to frontend
        res.status(200).json({ message: 'Snowboard updated successfully' });
    } catch (error) {
        console.error('Error executing queries:', error);
        // Send a generic error message to the browser
        res.status(500).send(
            'An error occurred while executing the database queries.'
        );
    }
});


// DELETE ROUTES
app.post('/snowboard%20ID', async function (req, res) {
    try {
        // Parse frontend form information
        let data = req.body;

        // Create and execute our query
        // Using parameterized queries (Prevents SQL injection attacks)
        const query1 = `CALL sp_DeleteItem('Snowboards', ?);`;
        await db.query(query1, [data.delete_item_id]);

        console.log(`DELETE Snowboard. ID: ${data.delete_item_id} ` +
            `Name: ${data.delete_item_name}`
        );

        // Redirect the user to the updated webpage data
        res.redirect('/snowboards');
    } catch (error) {
        console.error('Error executing queries:', error);
        // Send a generic error message to the browser
        res.status(500).send(
            'An error occurred while executing the database queries.'
        );
    }
});



// ########################################
// ########## INVOICES ROUTE HANDLERS

// READ ROUTES
app.get('/invoices', async (req, res) => {
    try {
        // Create and execute our queries
        const query1 = 'SELECT * FROM Customers;'; 

        const query2 = "SELECT Snowboards.snowboardID, \
                        (SELECT CONCAT(Snowboards.paintColor, ' ' , SnowboardsModels.modelName, ' (', Snowboards.size, ')')) AS 'snowboardName' \
                        FROM Snowboards \
                        JOIN SnowboardsModels ON Snowboards.modelID = SnowboardsModels.modelID;";

        const query3 = "SELECT 	Invoices.invoiceID AS 'Invoice ID', Invoices.customerID AS 'Customer ID', \
                        Customers.customerName AS 'Customer Name', Invoices.snowboardID AS 'Snowboard ID', \
                        (SELECT CONCAT(Snowboards.paintColor, ' ' , SnowboardsModels.modelName, ' (', Snowboards.size, ')')) AS 'Snowboard Name', \
                        Invoices.snowboardQty AS 'Snowboard Quantity', (SELECT DATE_FORMAT(Invoices.purchaseDate, '%Y-%m-%d')) AS 'Purchase Date', \
                        Invoices.snowboardPrice AS 'Snowboard Price', Invoices.totalDue AS 'Total Due' \
                        FROM Invoices \
                        LEFT JOIN Customers ON Invoices.customerID = Customers.customerID \
                        LEFT JOIN Snowboards ON Invoices.snowboardID = Snowboards.snowboardID \
                        LEFT JOIN SnowboardsModels ON Snowboards.modelID = SnowboardsModels.modelID \
                        ORDER BY Invoices.invoiceID ASC;";
        
        const query4 = 'SELECT * FROM Invoices;';
        
        const [invoicecustomers] = await db.query(query1);
        const [invoicesnowboards] = await db.query(query2);
        const [invoices] = await db.query(query3);
        const [invoicesdata] = await db.query(query4);

        res.status(200).json({ invoicecustomers, invoicesnowboards, invoices, invoicesdata });  // Send the results to the frontend

    } catch (error) {
        console.error("Error executing queries:", error);
        // Send a generic error message to the browser
        res.status(500).send("An error occurred while executing the database queries.");
    } 
});

// CREATE ROUTES
app.post('/invoice/create', async function (req, res) {
    try {
        // Parse frontend form information
        let data = req.body;

        // Cleanse data - If the homeworld or age aren't numbers, make them NULL.
        if (isNaN(parseInt(data.create_invoice_snowboard_qty)))
            data.create_invoice_snowboard_qty= null;
        

        // Create and execute our queries
        // Using parameterized queries (Prevents SQL injection attacks)
        const query1 = `CALL sp_CreateInvoice(?, ?, ?, ?, ?, @new_id);`;

        // Store ID of last inserted row
        const [[[rows]]] = await db.query(query1, [
            data.create_invoice_customer_id,
            data.create_invoice_snowboard_id,
            data.create_invoice_snowboard_qty,
            data.create_invoice_date,
            data.create_invoice_snowboard_price,

        ]);

        console.log(`CREATE Invoice. ID: ${rows.new_id} ` +
            `Total Due: ${data.create_invoice_date}`
        );

        // Send success status to frontend
        res.status(200).json({ message: 'Invoice created successfully' });

    } catch (error) {
        console.error('Error executing queries:', error);
        // Send a generic error message to the browser
        res.status(500).send(
            'An error occurred while executing the database queries.'
        );
    }
});

// UPDATE ROUTES
app.post('/invoice/update', async function (req, res) {
    try {
        // Parse frontend form information
        const data = req.body;

        // Create and execute our query
        // Using parameterized queries (Prevents SQL injection attacks)
        const query1 = 'CALL sp_UpdateInvoice(?, ?, ?, ?, ?, ?);';
        const query2 = "SELECT Invoices.invoiceID, Invoices.snowboardID FROM Invoices WHERE Invoices.invoiceID = ?;";
        await db.query(query1, [
            data.update_invoice_id,
            data.update_invoice_customer_id,
            data.update_invoice_snowboard_id,
            data.update_invoice_snowboard_qty,
            data.update_invoice_date,
            data.update_invoice_snowboard_price,
        ]);
        const [[rows]] = await db.query(query2, [data.update_invoice_id]);

        console.log(`UPDATE Customer. ID: ${data.update_invoice_id} ` +
            `Name: ${rows.snowboardID}`
        );

        // Send success status to frontend
        res.status(200).json({ message: 'Invoice updated successfully' });
    } catch (error) {
        console.error('Error executing queries:', error);
        // Send a generic error message to the browser
        res.status(500).send(
            'An error occurred while executing the database queries.'
        );
    }
});

// DELETE ROUTES
app.post('/invoice%20ID', async function (req, res) {
    try {
        // Parse frontend form information
        let data = req.body;

        // Create and execute our query
        // Using parameterized queries (Prevents SQL injection attacks)
        const query1 = `CALL sp_DeleteItem('Invoices', ?);`;
        await db.query(query1, [data.delete_item_id]);

        console.log(`DELETE Invoice. ID: ${data.delete_item_id} ` +
            `Invoice Number: ${data.delete_item_id}`
        );

        // Redirect the user to the updated webpage data
        res.redirect('/invoices');
    } catch (error) {
        console.error('Error executing queries:', error);
        // Send a generic error message to the browser
        res.status(500).send(
            'An error occurred while executing the database queries.'
        );
    }
});



// ########################################
// ########## RESET ROUTE HANDLER
app.post('/reset', async function (req, res) {
    try {
        // Creates query to return the original database
        const query1 = `CALL sp_ResetDatabase();`;
        await db.query(query1);

        const nextPage = req.body.nextPage

        // Redirect the user to the updated webpage data
        res.redirect(nextPage);

    } catch (error) {
        console.error('Error executing RESET:', error);
        // Send a generic error message to the browser
        res.status(500).send(
            'An error occurred while executing the RESET database query.'
        );
    }
});




// ########################################
// ########## LISTENER

app.listen(PORT, function () {
    console.log('Express started on http://classwork.engr.oregonstate.edu:' + PORT + '; press Ctrl-C to terminate.');
});

