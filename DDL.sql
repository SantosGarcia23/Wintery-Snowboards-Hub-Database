-- Citation for the following code:
-- Date: 03//10/2026
-- Copied from /OR/ Adapted from /OR/ Based on 
-- (Explain degree of originality) The tables created in the follwing code were based on the code seen in the Exploration - Intro to SQL in the course module.
--              The tables were updated to include a CASCADE operation based on the Exploration - MySQL Cascasde in the course module.
--              Similarly, the RESET procedure was design based on the Exploraiton - PL/SQL Part 1 & 2 in the course modules.
-- Source URL:  https://canvas.oregonstate.edu/courses/2031764/pages/exploration-intro-to-sql?module_item_id=26243381
--              https://canvas.oregonstate.edu/courses/2031764/pages/exploration-pl-slash-sql-part-1-sp-view-and-function?module_item_id=26243429
--              https://canvas.oregonstate.edu/courses/2031764/pages/exploration-pl-slash-sql-part-2-stored-procedures-for-cud?module_item_id=26243430
--              https://canvas.oregonstate.edu/courses/2031764/pages/exploration-mysql-cascade

-- If AI tools were used: Google's AI included in its search engine
-- (Explain the use of tools and include a summary of the prompts submitted to the AI tool)
-- No AI was used in the following code.


-- Authors: Cadin Martin & Santos Garcia Santiago 
-- Date: 02/13/2026
-- Description: Creates and fills Customers/Builders/Suppliers/Materials/SnowboardsProfiles/SnpowsboardsModels/Snowboards/Invoices tables 
--      for tracking purchases and construction of snowboards, using sample data for testing. Includes all the tables in a RESET procedure.

-- #############################
-- RESET Database
-- #############################
DROP PROCEDURE IF EXISTS sp_ResetDatabase;

DELIMITER //
CREATE PROCEDURE sp_ResetDatabase()
BEGIN

    SET FOREIGN_KEY_CHECKS=0;
    SET AUTOCOMMIT = 0;

    DROP TABLE IF EXISTS Invoices;
    DROP TABLE IF EXISTS Snowboards;
    DROP TABLE IF EXISTS SnowboardsModels;
    DROP TABLE IF EXISTS SnowboardsProfiles;
    DROP TABLE IF EXISTS Materials;
    DROP TABLE IF EXISTS Suppliers;
    DROP TABLE IF EXISTS Builders;
    DROP TABLE IF EXISTS Customers;   
    

    -- Creates a table for Customers and specifies the different attributes and constraints. 
    CREATE TABLE Customers (
        customerID      INT NOT NULL AUTO_INCREMENT UNIQUE PRIMARY KEY,
        customerName    VARCHAR(100) NOT NULL,
        customerEmail   VARCHAR(100) NOT NULL,
        customerPhone   VARCHAR(20) NOT NULL UNIQUE
    );

    -- Creates a table for Builders and specifies the different attributes and constraints.
    CREATE TABLE Builders (
        builderID       INT NOT NULL AUTO_INCREMENT UNIQUE PRIMARY KEY,
        builderName    VARCHAR(100) NOT NULL, 
        builderEmail   VARCHAR(100) NOT NULL,
        builderPhone   VARCHAR(20) NOT NULL UNIQUE
    );

    -- Creates a table for Suppliers and specifies the different attributes and constraints.
    CREATE TABLE Suppliers (
        supplierID      INT NOT NULL AUTO_INCREMENT UNIQUE PRIMARY KEY, 
        supplierName    VARCHAR(100) NOT NULL,
        supplierEmail   VARCHAR(100) NOT NULL
    );


    -- Creates a table for SnowboardsProfiles and specifies the different attributes and constraints.
    CREATE TABLE SnowboardsProfiles (
        profileID       INT NOT NULL AUTO_INCREMENT UNIQUE PRIMARY KEY, 
        profileName     VARCHAR(100) NOT NULL,
        description     Text NOT NULL
    );

    -- Creates a table for Materials and specifies the different attributes and constraints.
    CREATE TABLE Materials (
        materialID      INT NOT NULL AUTO_INCREMENT UNIQUE PRIMARY KEY, 
        materialName    VARCHAR(100) NOT NULL,
        characteristic  Text NOT NULL,
        supplierID      INT NOT NULL,

        CONSTRAINT fk_materials_supplier
            FOREIGN KEY (supplierID)
            REFERENCES Suppliers(supplierID)
            ON DELETE CASCADE
            ON UPDATE CASCADE
    );


    -- Creates a table for SnowboardsModels and specifies the different attributes and constraints.
    CREATE TABLE SnowboardsModels (
        modelID     INT NOT NULL AUTO_INCREMENT UNIQUE PRIMARY KEY, 
        modelName   VARCHAR(100) NOT NULL,
        terrain     VARCHAR(100) NOT NULL,
        profileID   INT NOT NULL,
        materialID  INT NOT NULL,


        CONSTRAINT fk_models_profile
            FOREIGN KEY (profileID)
            REFERENCES SnowboardsProfiles(profileID)
            ON DELETE CASCADE
            ON UPDATE CASCADE,

        CONSTRAINT fk_models_material
            FOREIGN KEY (materialID)
            REFERENCES Materials(materialID)
            ON DELETE CASCADE
            ON UPDATE CASCADE
    );


    -- Creates a table for Snowboards and specifies the different attributes and constraints.
    CREATE TABLE Snowboards (
        snowboardID INT NOT NULL AUTO_INCREMENT UNIQUE PRIMARY KEY, 
        modelID     INT NOT NULL,
        builderID   INT NOT NULL,
        paintColor  VARCHAR(100) NOT NULL,
        size        VARCHAR(100) NOT NULL,

        CONSTRAINT fk_snowboards_models
            FOREIGN KEY (modelID)
            REFERENCES SnowboardsModels(modelID)
            ON DELETE CASCADE
            ON UPDATE CASCADE,

        CONSTRAINT fk_snowboards_builders
            FOREIGN KEY (builderID)
            REFERENCES Builders(builderID)
            ON DELETE CASCADE
            ON UPDATE CASCADE
    );


    -- Creates a table for Invoices and tracks which customer/snowboard is assoicated with the invoice
    CREATE TABLE Invoices (
        invoiceID       INT NOT NULL AUTO_INCREMENT UNIQUE PRIMARY KEY,
        customerID      INT NULL,
        snowboardID     INT NULL,
        snowboardQty    INT NOT NULL,
        purchaseDate    DATE NOT NULL,
        snowboardPrice  DECIMAL(10,2) NOT NULL,
        totalDue        DECIMAL(10,2),
        

        CONSTRAINT fk_invoices_customer
            FOREIGN KEY (customerID)
            REFERENCES Customers(customerID)
            ON DELETE SET NULL
            ON UPDATE CASCADE,

        CONSTRAINT fk_invoices_snowboard
            FOREIGN KEY (snowboardID)
            REFERENCES Snowboards(snowboardID)
            ON DELETE SET NULL
            ON UPDATE CASCADE
    );


    -- Inserts different data into the Customers table according to the assigned attributes and constraints. 
    INSERT INTO Customers (customerName, customerEmail, customerPhone)
    VALUES  ('Snowboard World', 'snowboardworld@gmail.com', '(563)502-7798'),
            ('Snowboard Sports', 'snowboarsports@gmail.com', '(730)254-5546'),
            ('Winter Olympics', 'winterolympics@olympics.com', '(305)409-3366'),
            ('Meadows Snowboards', 'meadowssnowboards@outlook.com', '(505)926-1200');


    -- Inserts different data into the Builders table according to the assigned attributes and constraints. 
    INSERT INTO Builders (builderName, builderEmail, builderPhone)
    VALUES  ('Chad Hobbs', 'chad.hobbs@wintery.com', '(305)823-9938'),
            ('Mercedes Mathis', 'mercedes.mathis@wintery.com', '(660)206-2424'),
            ('Elise Freeman', 'elise.freeman3@wintery.com', '(681)985-3296'),
            ('Justin Ingram', 'justin.ingram1@wintery.com', '(862)661-4965'),
            ('Dulcie Dean', 'dulcie.dean@wintery.com', '(305)589-3365');


    -- Inserts different data into the Suppliers table according to the assigned attributes and constraints. 
    INSERT INTO Suppliers (supplierName, supplierEmail)
    VALUES  ('Material Distribution Inc', 'orders@matdistribution.com'),
            ('Materials4U', 'materials@materials4u.com'),
            ('Materials Today', 'materialorder@materialstoday.com'),
            ('MaterialWorld LLC', 'materialworld@matworldllc.com');


    -- Inserts different data into the SnowboardsProfiles table according to the assigned attributes and constraints. 
    INSERT INTO SnowboardsProfiles (profileName, description)
    VALUES  ('Camber', 'Upward curve in the middle of the snowboard.'),
            ('Rocker', 'Middle sits on the ground with end tip/tail lift.'),
            ('Flat', 'Flat surface, with no curves in the middle or at tip/tail.'),
            ('Hybrid', 'A combination of camber and rocker curves');

    -- Inserts different data into the Materials table according to the assigned attributes and constraints. 
    INSERT INTO Materials (materialName, characteristic, supplierID)
    VALUES  ('Wood', 'Offers best longevity.', (SELECT Suppliers.supplierID FROM Suppliers WHERE Suppliers.supplierID = 1)),
            ('Fiberglass', 'Offers stiffness without added weight.', (SELECT Suppliers.supplierID FROM Suppliers WHERE Suppliers.supplierID = 3)),
            ('Bio-Resin', 'Offers better environmental sustainability.', (SELECT Suppliers.supplierID FROM Suppliers WHERE Suppliers.supplierID = 4));


    -- Inserts different data into the SnowboardsModels table according to the assigned attributes and constraints. 
    INSERT INTO SnowboardsModels (modelName, terrain, profileID, materialID)
    VALUES  ('Nimbus X', 'All-Mountain', (SELECT SnowboardsProfiles.profileID FROM SnowboardsProfiles WHERE SnowboardsProfiles.profileID = 2),
            (SELECT Materials.materialID FROM Materials WHERE Materials.materialID = 1)), 

            ('Flying Force', 'Freeride', (SELECT SnowboardsProfiles.profileID FROM SnowboardsProfiles WHERE SnowboardsProfiles.profileID = 3),
            (SELECT Materials.materialID FROM Materials WHERE Materials.materialID = 2)), 

            ('Fast Ride', 'Park', (SELECT SnowboardsProfiles.profileID FROM SnowboardsProfiles WHERE SnowboardsProfiles.profileID = 1),
            (SELECT Materials.materialID FROM Materials WHERE Materials.materialID = 3)),

            ('Fast & Furious', 'Freeride', (SELECT SnowboardsProfiles.profileID FROM SnowboardsProfiles WHERE SnowboardsProfiles.profileID = 1),
            (SELECT Materials.materialID FROM Materials WHERE Materials.materialID = 2));   


    INSERT INTO Snowboards (modelID, builderID, paintColor, size)
    VALUES  ((SELECT SnowboardsModels.modelID FROM SnowboardsModels WHERE SnowboardsModels.modelID = 2),
            (SELECT Builders.builderID FROM Builders WHERE Builders.builderID = 2), 'Blue/Red', 'Small'),

            ((SELECT SnowboardsModels.modelID FROM SnowboardsModels WHERE SnowboardsModels.modelID = 1),
            (SELECT Builders.builderID FROM Builders WHERE Builders.builderID = 1), 'Red', 'Medium'), 

            ((SELECT SnowboardsModels.modelID FROM SnowboardsModels WHERE SnowboardsModels.modelID = 1),
            (SELECT Builders.builderID FROM Builders WHERE Builders.builderID = 3), 'Green', 'Large'), 

            ((SELECT SnowboardsModels.modelID FROM SnowboardsModels WHERE SnowboardsModels.modelID = 3),
            (SELECT Builders.builderID FROM Builders WHERE Builders.builderID = 5), 'Black', 'Large'), 

            ((SELECT SnowboardsModels.modelID FROM SnowboardsModels WHERE SnowboardsModels.modelID = 1),
            (SELECT Builders.builderID FROM Builders WHERE Builders.builderID = 3), 'White', 'Medium'),

            ((SELECT SnowboardsModels.modelID FROM SnowboardsModels WHERE SnowboardsModels.modelID = 4),
            (SELECT Builders.builderID FROM Builders WHERE Builders.builderID = 4), 'White/Red', 'Small'),  

            ((SELECT SnowboardsModels.modelID FROM SnowboardsModels WHERE SnowboardsModels.modelID = 2),
            (SELECT Builders.builderID FROM Builders WHERE Builders.builderID = 1), 'Black', 'Large'),

            ((SELECT SnowboardsModels.modelID FROM SnowboardsModels WHERE SnowboardsModels.modelID = 1),
            (SELECT Builders.builderID FROM Builders WHERE Builders.builderID = 3), 'Green', 'Large');

    -- Inserts different data into the Invoices table according to the assigned attributes and constraints. 
    INSERT INTO Invoices (customerID, snowboardID, snowboardQty, purchaseDate, snowboardPrice) 
    VALUES  ((SELECT Customers.customerID FROM Customers WHERE Customers.customerID = 2),
            (SELECT Snowboards.snowboardID FROM Snowboards WHERE Snowboards.snowboardID = 3), 
            13, '2025-02-16', 115.00),

            ((SELECT Customers.customerID FROM Customers WHERE Customers.customerID = 1),
            (SELECT Snowboards.snowboardID FROM Snowboards WHERE Snowboards.snowboardID = 7), 
            2, '2026-01-16', 80.00),

            ((SELECT Customers.customerID FROM Customers WHERE Customers.customerID = 2),
            (SELECT Snowboards.snowboardID FROM Snowboards WHERE Snowboards.snowboardID = 4), 
            14, '2025-11-17', 80.00),

            ((SELECT Customers.customerID FROM Customers WHERE Customers.customerID = 3),
            (SELECT Snowboards.snowboardID FROM Snowboards WHERE Snowboards.snowboardID = 4), 
            7, '2026-02-11', 300.00),

            ((SELECT Customers.customerID FROM Customers WHERE Customers.customerID = 4),
            (SELECT Snowboards.snowboardID FROM Snowboards WHERE Snowboards.snowboardID = 5), 
            8, '2026-02-11', 200.00),

            ((SELECT Customers.customerID FROM Customers WHERE Customers.customerID = 1),
            (SELECT Snowboards.snowboardID FROM Snowboards WHERE Snowboards.snowboardID = 6), 
            5, '2026-01-11', 100.00),

            ((SELECT Customers.customerID FROM Customers WHERE Customers.customerID = 3),
            (SELECT Snowboards.snowboardID FROM Snowboards WHERE Snowboards.snowboardID = 2), 
            11, '2025-10-31', 800.00),

            ((SELECT Customers.customerID FROM Customers WHERE Customers.customerID = 2),
            (SELECT Snowboards.snowboardID FROM Snowboards WHERE Snowboards.snowboardID = 1), 
            69, '2024-02-22', 150.00);

    -- Updates the totalDue attribute of the Invoices table 
    UPDATE Invoices
    SET totalDue = Invoices.snowboardQty * Invoices.snowboardPrice
    WHERE Invoices.customerID = 2 AND Invoices.snowboardID = 3;

    UPDATE Invoices
    SET totalDue = Invoices.snowboardQty * Invoices.snowboardPrice
    WHERE Invoices.customerID = 1 AND Invoices.snowboardID = 7;
    UPDATE Invoices

    SET totalDue = Invoices.snowboardQty * Invoices.snowboardPrice
    WHERE Invoices.customerID = 2 AND Invoices.snowboardID = 4;
    UPDATE Invoices
    SET totalDue = Invoices.snowboardQty * Invoices.snowboardPrice
    WHERE Invoices.customerID = 3 AND Invoices.snowboardID = 4;

    UPDATE Invoices
    SET totalDue = Invoices.snowboardQty * Invoices.snowboardPrice
    WHERE Invoices.customerID = 4 AND Invoices.snowboardID = 5;
    UPDATE Invoices
    SET totalDue = Invoices.snowboardQty * Invoices.snowboardPrice
    WHERE Invoices.customerID = 1 AND Invoices.snowboardID = 6;

    UPDATE Invoices
    SET totalDue = Invoices.snowboardQty * Invoices.snowboardPrice
    WHERE Invoices.customerID = 3 AND Invoices.snowboardID = 2;

    UPDATE Invoices
    SET totalDue = Invoices.snowboardQty * Invoices.snowboardPrice
    WHERE Invoices.customerID = 2 AND Invoices.snowboardID = 1;

    SET FOREIGN_KEY_CHECKS=1;
    COMMIT;

END //
DELIMITER ;
