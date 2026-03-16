-- Citation for the following code:
-- Date: 02/23/2026
-- Copied from /OR/ Adapted from /OR/ Based on 
-- (Explain degree of originality) The following code is based on the Web App Design UI using React explained in the course module Exploration - Web Application Technology.
--      It also follows the code example for implementing CUD operations in the course module Exploration - Implementing CUD operations in your app.
-- Source URL:  https://canvas.oregonstate.edu/courses/2031764/pages/exploration-pl-slash-sql-part-1-sp-view-and-function?module_item_id=26243429
--              https://canvas.oregonstate.edu/courses/2031764/pages/exploration-pl-slash-sql-part-2-stored-procedures-for-cud?module_item_id=26243430

-- If AI tools were used: Google's AI included in its search engine
-- (Explain the use of tools and include a summary of the prompts submitted to the AI tool)
-- No AI was used in the following code.
 
-- Authors: Cadin Martin & Santos Garcia Santiago 
-- Date: 02/23/2026
-- Description: Creates and implements the CRUD operations of the Web App Design UI.

DROP PROCEDURE IF EXISTS sp_UpdateInvoice;
DROP PROCEDURE IF EXISTS sp_CreateInvoice;

DROP PROCEDURE IF EXISTS sp_UpdateSnowboard;
DROP PROCEDURE IF EXISTS sp_CreateSnowboard;

DROP PROCEDURE IF EXISTS sp_CreateModel;
DROP PROCEDURE IF EXISTS sp_UpdateModel;

DROP PROCEDURE IF EXISTS sp_CreateProfile;
DROP PROCEDURE IF EXISTS sp_UpdateProfile;

DROP PROCEDURE IF EXISTS sp_CreateMaterial;
DROP PROCEDURE IF EXISTS sp_UpdateMaterial;

DROP PROCEDURE IF EXISTS sp_CreateSupplier;
DROP PROCEDURE IF EXISTS sp_UpdateSupplier;

DROP PROCEDURE IF EXISTS sp_CreateBuilder;
DROP PROCEDURE IF EXISTS sp_UpdateBuilder;

DROP PROCEDURE IF EXISTS sp_CreateCustomer;
DROP PROCEDURE IF EXISTS sp_UpdateCustomer;



-- #############################
-- DELETE Form
-- #############################

DROP PROCEDURE IF EXISTS sp_DeleteItem;

-- Deletes the Item selected from database
DELIMITER //
CREATE PROCEDURE sp_DeleteItem(IN table_name VARCHAR(255), IN p_id INT)
BEGIN
    DECLARE error_message VARCHAR(255); 

    -- error handling
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        -- Roll back the transaction on any error
        ROLLBACK;
        -- Propogate the custom error message to the caller
        RESIGNAL;
    END;

    START TRANSACTION;

        -- Deleting corresponding row from the selected table (i.e. Customers, Invoices, etc.)
        IF table_name = "Customers" THEN
            DELETE FROM Customers WHERE Customers.customerID = p_id;

        ELSEIF table_name = "Builders" THEN
            DELETE FROM Builders WHERE Builders.builderID = p_id;

        ELSEIF table_name = "Suppliers" THEN
            DELETE FROM Suppliers WHERE Suppliers.supplierID = p_id;

        ELSEIF table_name = "Materials" THEN
            DELETE FROM Materials WHERE Materials.materialID = p_id;

        ELSEIF table_name = "SnowboardsProfiles" THEN
            DELETE FROM SnowboardsProfiles WHERE SnowboardsProfiles.profileID = p_id;

        ELSEIF table_name = "SnowboardsModels" THEN
            DELETE FROM SnowboardsModels WHERE SnowboardsModels.modelID = p_id;

        ELSEIF table_name = "Snowboards" THEN
            DELETE FROM Snowboards WHERE Snowboards.snowboardID = p_id;
        
        ELSEIF table_name = "Invoices" THEN
            DELETE FROM Invoices WHERE Invoices.invoiceID = p_id;

        END IF;
        
        -- ROW_COUNT() returns the number of rows affected by the preceding statement.
        IF ROW_COUNT() = 0 THEN
            set error_message = CONCAT('No matching record found in ' + table_name + 'for ' + table_name + 'ID:', p_id);
            -- Trigger custom error, invoke EXIT HANDLER
            SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = error_message;
        END IF;

    COMMIT;

END //
DELIMITER ;



-- #############################
-- Customer Procedures
-- #############################

-- #############################
-- CREATE Customer
-- #############################

DELIMITER //
CREATE PROCEDURE sp_CreateCustomer(
    IN cust_name VARCHAR(255), 
    IN cust_email VARCHAR(255), 
    IN cust_phone VARCHAR(20), 
    OUT p_id INT)
BEGIN
    INSERT INTO Customers (customerName, customerEmail, customerPhone) 
    VALUES (cust_name, cust_email, cust_phone);

    -- Store the ID of the last inserted row
    SELECT LAST_INSERT_ID() into p_id;
    -- Display the ID of the last inserted customer.
    SELECT LAST_INSERT_ID() AS 'new_id';

    -- Example of how to get the ID of the newly created customer:
        -- CALL sp_CreatePerson('Theresa Evans', 'tevans@email', (111)111-1111, @new_id);
        -- SELECT @new_id AS 'New Customer ID';
END //
DELIMITER ;


-- #############################
-- UPDATE Customer
-- #############################

DELIMITER //
CREATE PROCEDURE sp_UpdateCustomer(IN p_id INT, IN custName VARCHAR(100), IN custEmail VARCHAR(100), IN custPhone VARCHAR(100))

BEGIN
    UPDATE Customers 
    SET customerName = custName, 
        customerEmail = custEmail, 
        customerPhone = custPhone 
    WHERE customerID = p_id; 
END //
DELIMITER ;





-- #############################
-- Builder Procedures
-- #############################

-- #############################
-- CREATE Builder
-- #############################

DELIMITER //
CREATE PROCEDURE sp_CreateBuilder(
    IN builder_name VARCHAR(255), 
    IN builder_email VARCHAR(255), 
    IN builder_phone VARCHAR(20), 
    OUT p_id INT)
BEGIN
    INSERT INTO Builders (builderName, builderEmail, builderPhone) 
    VALUES (builder_name, builder_email, builder_phone);

    -- Store the ID of the last inserted row
    SELECT LAST_INSERT_ID() into p_id;
    -- Display the ID of the last inserted builder.
    SELECT LAST_INSERT_ID() AS 'new_id';

    -- Example of how to get the ID of the newly created customer:
        -- CALL sp_CreatePerson('Theresa Evans', 'tevans@email', (111)111-1111, @new_id);
        -- SELECT @new_id AS 'New Builder ID';
END //
DELIMITER ;


-- #############################
-- UPDATE Builder
-- #############################

DELIMITER //
CREATE PROCEDURE sp_UpdateBuilder(
    IN p_id INT, 
    IN buildName VARCHAR(100), 
    IN buildEmail VARCHAR(100), 
    IN buildPhone VARCHAR(100)
    )

BEGIN
    UPDATE Builders
    SET builderName = buildName, 
        builderEmail = buildEmail, 
        builderPhone = buildPhone 
    WHERE builderID = p_id; 
END //
DELIMITER ;





-- #############################
-- Supplier Procedures
-- #############################

-- #############################
-- CREATE Supplier
-- #############################

DELIMITER //
CREATE PROCEDURE sp_CreateSupplier(
    IN supplier_name VARCHAR(255), 
    IN supplier_email VARCHAR(255), 
    OUT p_id INT)
BEGIN
    INSERT INTO Suppliers (supplierName, supplierEmail) 
    VALUES (supplier_name, supplier_email);

    -- Store the ID of the last inserted row
    SELECT LAST_INSERT_ID() into p_id;
    -- Display the ID of the last inserted builder.
    SELECT LAST_INSERT_ID() AS 'new_id';

    -- Example of how to get the ID of the newly created supplier:
        -- CALL sp_CreatePerson('Theresa Evans', 'tevans@email', (111)111-1111, @new_id);
        -- SELECT @new_id AS 'New Supplier ID';
END //
DELIMITER ;


-- #############################
-- UPDATE Supplier
-- #############################

DELIMITER //
CREATE PROCEDURE sp_UpdateSupplier(
    IN p_id INT, 
    IN suppName VARCHAR(100), 
    IN suppEmail VARCHAR(100) 
    )

BEGIN
    UPDATE Suppliers
    SET supplierName = suppName, 
        supplierEmail = suppEmail 
    WHERE supplierID = p_id; 
END //
DELIMITER ;





-- #############################
-- Material Procedures
-- #############################

-- #############################
-- CREATE Material
-- #############################

DELIMITER //
CREATE PROCEDURE sp_CreateMaterial(
    IN material_name VARCHAR(100), 
    IN material_char TEXT, 
    IN material_supplier INT, 
    OUT p_id INT)
BEGIN
    INSERT INTO Materials (materialName, characteristic, supplierID) 
    VALUES (material_name, material_char, material_supplier);

    -- Store the ID of the last inserted row
    SELECT LAST_INSERT_ID() into p_id;
    -- Display the ID of the last inserted person.
    SELECT LAST_INSERT_ID() AS 'new_id';

    -- Example of how to get the ID of the newly created person:
        -- CALL sp_CreatePerson('Theresa', 'Evans', 2, 48, @new_id);
        -- SELECT @new_id AS 'New Person ID';
END //
DELIMITER ;



-- #############################
-- UPDATE Material
-- #############################

DELIMITER //
CREATE PROCEDURE sp_UpdateMaterial(
        IN m_id INT, 
        IN matName VARCHAR(100), 
        IN matCharacteristic VARCHAR(100), 
        IN s_id INT)

BEGIN
    UPDATE Materials
    SET materialName= matName, 
        characteristic = matCharacteristic, 
        supplierID = s_id
    WHERE materialID = m_id; 
END //
DELIMITER ;





-- #############################
-- Snowboards Profiles Procedures
-- #############################

-- #############################
-- CREATE Profile
-- #############################

DELIMITER //
CREATE PROCEDURE sp_CreateProfile(
    IN profile_name VARCHAR(255), 
    IN profile_description VARCHAR(255), 
    OUT p_id INT)
BEGIN
    INSERT INTO SnowboardsProfiles (profileName, description) 
    VALUES (profile_name, profile_description);

    -- Store the ID of the last inserted row
    SELECT LAST_INSERT_ID() into p_id;
    -- Display the ID of the last inserted builder.
    SELECT LAST_INSERT_ID() AS 'new_id';

    -- Example of how to get the ID of the newly created profile:
        -- CALL sp_CreatePerson('Classic', 'Middle low and end high', @new_id);
        -- SELECT @new_id AS 'New Profile ID';
END //
DELIMITER ;


-- #############################
-- UPDATE Profile
-- #############################

DELIMITER //
CREATE PROCEDURE sp_UpdateProfile(
    IN p_id INT, 
    IN profName VARCHAR(100), 
    IN profDesc VARCHAR(100) 
    )

BEGIN
    UPDATE SnowboardsProfiles
    SET profileName = profName, 
        description = profDesc 
    WHERE profileID = p_id; 
END //
DELIMITER ;


-- #############################
-- Snowboards Models Procedures
-- #############################

-- #############################
-- CREATE Model
-- #############################

DELIMITER //
CREATE PROCEDURE sp_CreateModel(
    IN model_name VARCHAR(255),
    IN model_terrain VARCHAR(255), 
    IN model_profileID INT,
    IN model_materialID INT,
    OUT p_id INT)
BEGIN
    INSERT INTO SnowboardsModels (modelName, terrain, profileID, materialID) 
    VALUES (model_name, model_terrain, model_profileID, model_materialID);

    -- Store the ID of the last inserted row
    SELECT LAST_INSERT_ID() into p_id;
    -- Display the ID of the last inserted builder.
    SELECT LAST_INSERT_ID() AS 'new_id';

    -- Example of how to get the ID of the newly created profile:
        -- CALL sp_CreatePerson('Classic', 1, 2, @new_id);
        -- SELECT @new_id AS 'New Model ID';
END //
DELIMITER ;


-- #############################
-- UPDATE Model
-- #############################

DELIMITER //
CREATE PROCEDURE sp_UpdateModel(
    IN p_id INT, 
    IN modelName VARCHAR(100),
    IN modelTerrain VARCHAR(100), 
    IN modelProfile INT,
    IN modelMaterial INT
    )

BEGIN
    UPDATE SnowboardsModels
    SET modelName = modelName, 
        terrain = modelTerrain, 
        profileID = modelProfile,
        materialID = modelMaterial
    WHERE modelID = p_id; 
END //
DELIMITER ;




-- #############################
-- Snowboards Procedures
-- #############################

-- #############################
-- CREATE Snowboard
-- #############################

DELIMITER //
CREATE PROCEDURE sp_CreateSnowboard(
    IN snowboard_modelID INT,
    IN snowboard_builderID INT,
    IN snowboard_color VARCHAR(255), 
    IN snowboard_size VARCHAR(255),
    OUT p_id INT)
BEGIN
    INSERT INTO Snowboards (modelID, builderID, paintColor, size) 
    VALUES (snowboard_modelID, snowboard_builderID, snowboard_color, snowboard_size);

    -- Store the ID of the last inserted row
    SELECT LAST_INSERT_ID() into p_id;
    -- Display the ID of the last inserted builder.
    SELECT LAST_INSERT_ID() AS 'new_id';

    -- Example of how to get the ID of the newly created profile:
        -- CALL sp_CreatePerson(1, 2, 'Blue', 'small', @new_id);
        -- SELECT @new_id AS 'New Snowboard ID';
END //
DELIMITER ;


-- #############################
-- UPDATE Snowboard
-- #############################

DELIMITER //
CREATE PROCEDURE sp_UpdateSnowboard(
    IN p_id INT, 
    IN snowboardModel INT,
    IN snowboardBuilder INT,
    IN snowboardColor VARCHAR(100), 
    IN snowboardSize VARCHAR(100) 
    )

BEGIN
    UPDATE Snowboards
    SET modelID = snowboardModel, 
        builderID = snowboardBuilder,
        paintColor = snowboardColor,
        size = snowboardSize

    WHERE snowboardID = p_id; 
END //
DELIMITER ;





-- #############################
-- CREATE Invoice
-- #############################

DELIMITER //
CREATE PROCEDURE sp_CreateInvoice(
    IN invoice_customer_id INT,
    IN invoice_snowboard_id INT,
    IN invoice_snowboard_qty INT,
    IN invoice_date DATE, 
    IN invoice_snowboard_price DECIMAL(10,2),
     
    OUT p_id INT)
BEGIN
    INSERT INTO Invoices(customerID, snowboardID, snowboardQty, purchaseDate, snowboardPrice) 
    VALUES (invoice_customer_id,
            invoice_snowboard_id,
            invoice_snowboard_qty,
            invoice_date,
            invoice_snowboard_price);

    UPDATE Invoices
    SET totalDue = Invoices.snowboardQty * Invoices.snowboardPrice
    WHERE Invoices.customerID = invoice_customer_id AND Invoices.snowboardID = invoice_snowboard_id;

    -- Store the ID of the last inserted row
    SELECT LAST_INSERT_ID() into p_id;
    -- Display the ID of the last inserted person.
    SELECT LAST_INSERT_ID() AS 'new_id';

    -- Example of how to get the ID of the newly created person:
        -- CALL sp_CreatePerson('Theresa', 'Evans', 2, 48, @new_id);
        -- SELECT @new_id AS 'New Person ID';
END //
DELIMITER ;



-- #############################
-- UPDATE Invoice
-- #############################

DELIMITER //
CREATE PROCEDURE sp_UpdateInvoice(
    IN invoice_id INT,
    IN invoice_customer_id INT,
    IN invoice_snowboard_id INT,
    IN invoice_snowboard_qty INT,
    IN invoice_date DATE, 
    IN invoice_snowboard_price DECIMAL(10,2)
)

BEGIN
    UPDATE Invoices
    SET customerID = invoice_customer_id,
        snowboardID = invoice_snowboard_id,
        snowboardQty = invoice_snowboard_qty,
        purchaseDate = invoice_date,
        snowboardPrice = invoice_snowboard_price
    WHERE Invoices.invoiceID = invoice_id;

    UPDATE Invoices
    SET totalDue = Invoices.snowboardQty * Invoices.snowboardPrice
    WHERE Invoices.customerID = invoice_customer_id AND Invoices.snowboardID = invoice_snowboard_id;

END //
DELIMITER ;





