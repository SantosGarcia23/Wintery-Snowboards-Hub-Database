-- =========================
-- Customers
-- =========================


-- get all Customers for the Customers page
SELECT 
  customerID,
  customerName,
  customerEmail,
  customerPhone
FROM Customers;


-- get a single Customer's data for the Update Customer form
SELECT 
  customerID,
  customerName,
  customerEmail,
  customerPhone
FROM Customers
WHERE customerID = :customerID_from_browse_or_API;


-- add a new Customer
INSERT INTO Customers (customerName, customerEmail, customerPhone)
VALUES (:customerNameInput, :customerEmailInput, :customerPhoneInput);


-- update a Customer's data
UPDATE Customers
SET
  customerName  = :customerNameInput,
  customerEmail = :customerEmailInput,
  customerPhone = :customerPhoneInput
WHERE customerID = :customerID_from_update_form;


-- delete a Customer
DELETE FROM Customers
WHERE customerID = :customerID_selected_from_customers_list;



-- =========================
-- Builders
-- =========================


-- get all Builders for the Builders page
SELECT 
  builderID,
  builderName,
  builderEmail,
  builderPhone
FROM Builders;


-- get a single Builder's data for the Update Builder form
SELECT 
  builderID,
  builderName,
  builderEmail,
  builderPhone
FROM Builders
WHERE builderID = :builderID_from_browse_or_API;


-- add a new Builder
INSERT INTO Builders (builderName, builderEmail, builderPhone)
VALUES (:builderNameInput, :builderEmailInput, :builderPhoneInput);


-- update a Builder's data
UPDATE Builders
SET
  builderName  = :builderNameInput,
  builderEmail = :builderEmailInput,
  builderPhone = :builderPhoneInput
WHERE builderID = :builderID_from_update_form;


-- delete a Builder
DELETE FROM Builders
WHERE builderID = :builderID_selected_from_builders_list;



-- =========================
-- Suppliers
-- =========================


-- get all Suppliers for the Suppliers page
SELECT 
  supplierID,
  supplierName,
  supplierEmail
FROM Suppliers;


-- get a single Supplier for the Update Supplier form
SELECT 
  supplierID,
  supplierName,
  supplierEmail
FROM Suppliers
WHERE supplierID = :supplierID_from_browse_or_API;


-- add a new Supplier
INSERT INTO Suppliers (supplierName, supplierEmail)
VALUES (:supplierNameInput, :supplierEmailInput);


-- update a Supplier
UPDATE Suppliers
SET
  supplierName  = :supplierNameInput,
  supplierEmail = :supplierEmailInput
WHERE supplierID = :supplierID_from_update_form;


-- delete a Supplier
DELETE FROM Suppliers
WHERE supplierID = :supplierID_selected_from_suppliers_list;



-- =========================
-- SnowboardsProfiles
-- =========================


-- get all Snowboard Profiles for the Profiles page
SELECT
  profileID,
  profileName,
  description
FROM SnowboardsProfiles
ORDER BY profileName;


-- get a single Profile for the Update Profile form
SELECT
  profileID,
  profileName,
  description
FROM SnowboardsProfiles
WHERE profileID = :profileID_from_browse_or_API;


-- add a new Profile
INSERT INTO SnowboardsProfiles (profileName, description)
VALUES (:profileNameInput, :descriptionInput);


-- update a Profile
UPDATE SnowboardsProfiles
SET
  profileName = :profileNameInput,
  description = :descriptionInput
WHERE profileID = :profileID_from_update_form;


-- delete a Profile
DELETE FROM SnowboardsProfiles
WHERE profileID = :profileID_selected_from_profiles_list;



-- =========================
-- Materials
-- =========================


-- get all Materials with Supplier name for the Materials page
SELECT 
  m.materialID,
  m.materialName,
  m.characteristic,
  m.supplierID,
  s.supplierName
FROM Materials AS m
INNER JOIN Suppliers AS s ON m.supplierID = s.supplierID
ORDER BY m.materialName;


-- get a single Material for the Update Material form
SELECT 
  materialID,
  materialName,
  characteristic,
  supplierID
FROM Materials
WHERE materialID = :materialID_from_browse_or_API;


-- get all Suppliers to populate the Material Supplier dropdown
SELECT 
  supplierID AS sid,
  supplierName
FROM Suppliers
ORDER BY supplierName;


-- add a new Material
INSERT INTO Materials (
  materialName,
  characteristic,
  supplierID
) VALUES (
  :materialNameInput,
  :characteristicInput,
  :supplierID_from_dropdown
);


-- update a Material
UPDATE Materials
SET
  materialName   = :materialNameInput,
  characteristic = :characteristicInput,
  supplierID     = :supplierID_from_dropdown
WHERE materialID = :materialID_from_update_form;


-- delete a Material
DELETE FROM Materials
WHERE materialID = :materialID_selected_from_materials_list;



-- =========================
-- SnowboardsModels
-- =========================


-- get all Models with Profile and Material names for the Models page
SELECT
  mo.modelID,
  mo.modelName,
  mo.terrain,
  mo.profileID,
  p.profileName,
  mo.materialID,
  m.materialName
FROM SnowboardsModels AS mo
INNER JOIN SnowboardsProfiles AS p ON mo.profileID = p.profileID
INNER JOIN Materials         AS m ON mo.materialID = m.materialID
ORDER BY mo.modelName;


-- get a single Model for the Update Model form
SELECT
  modelID,
  modelName,
  terrain,
  profileID,
  materialID
FROM SnowboardsModels
WHERE modelID = :modelID_from_browse_or_API;


-- get all Profiles to populate the Model Profile dropdown
SELECT
  profileID AS pid,
  profileName
FROM SnowboardsProfiles
ORDER BY profileName;


-- get all Materials to populate the Model Material dropdown
SELECT
  materialID AS mid,
  materialName
FROM Materials
ORDER BY materialName;


-- add a new Model
INSERT INTO SnowboardsModels (
  modelName,
  terrain,
  profileID,
  materialID
) VALUES (
  :modelNameInput,
  :terrainInput,
  :profileID_from_dropdown,
  :materialID_from_dropdown
);


-- update a Model
UPDATE SnowboardsModels
SET
  modelName  = :modelNameInput,
  terrain    = :terrainInput,
  profileID  = :profileID_from_dropdown,
  materialID = :materialID_from_dropdown
WHERE modelID = :modelID_from_update_form;


-- delete a Model
DELETE FROM SnowboardsModels
WHERE modelID = :modelID_selected_from_models_list;



-- =========================
-- Snowboards
-- =========================


-- get all Snowboards with Model and Builder names for the Snowboards page
SELECT
  s.snowboardID,
  s.modelID,
  mo.modelName,
  s.builderID,
  b.builderName,
  s.paintColor,
  s.size
FROM Snowboards AS s
INNER JOIN SnowboardsModels AS mo ON s.modelID  = mo.modelID
INNER JOIN Builders        AS b  ON s.builderID = b.builderID
ORDER BY s.snowboardID;


-- get a single Snowboard for the Update Snowboard form
SELECT
  snowboardID,
  modelID,
  builderID,
  paintColor,
  size
FROM Snowboards
WHERE snowboardID = :snowboardID_from_browse_or_API;


-- get all Models to populate the Snowboard Model dropdown
SELECT
  modelID AS mid,
  modelName
FROM SnowboardsModels
ORDER BY modelName;


-- get all Builders to populate the Snowboard Builder dropdown
SELECT
  builderID AS bid,
  builderName
FROM Builders
ORDER BY builderName;


-- add a new Snowboard
INSERT INTO Snowboards (
  modelID,
  builderID,
  paintColor,
  size
) VALUES (
  :modelID_from_dropdown,
  :builderID_from_dropdown,
  :paintColorInput,
  :sizeInput
);


-- update a Snowboard
UPDATE Snowboards
SET
  modelID   = :modelID_from_dropdown,
  builderID = :builderID_from_dropdown,
  paintColor = :paintColorInput,
  size       = :sizeInput
WHERE snowboardID = :snowboardID_from_update_form;


-- delete a Snowboard
DELETE FROM Snowboards
WHERE snowboardID = :snowboardID_selected_from_snowboards_list;



-- =========================
-- Invoices
-- =========================


-- get all Invoices with Customer and Snowboard details for the Invoices page
SELECT 
  i.invoiceID,
  i.customerID,
  c.customerName AS customerName,
  i.snowboardID,
  s.paintColor   AS snowboardColor,
  s.size         AS snowboardSize,
  i.snowboardQty,
  i.purchaseDate,
  i.snowboardPrice,
  i.totalDue
FROM Invoices AS i
INNER JOIN Customers  AS c ON i.customerID  = c.customerID
INNER JOIN Snowboards AS s ON i.snowboardID = s.snowboardID
ORDER BY i.purchaseDate DESC, i.invoiceID;


-- get a single Invoice for the Update Invoice form
SELECT 
  invoiceID,
  customerID,
  snowboardID,
  snowboardQty,
  purchaseDate,
  snowboardPrice,
  totalDue
FROM Invoices
WHERE invoiceID = :invoiceID_from_browse_or_API;


-- get all Customers to populate the Invoice Customer dropdown
SELECT 
  customerID AS cid,
  customerName AS customerName
FROM Customers
ORDER BY customerName;


-- get all Snowboards to populate the Invoice Snowboard dropdown
SELECT 
  snowboardID AS sid,
  paintColor,
  size
FROM Snowboards
ORDER BY snowboardID;


-- add a new Invoice
-- (purchaseDate: you can supply 'YYYY-MM-DD HH:MM:SS' from the app, even though the column is DATE for now)
INSERT INTO Invoices (
  customerID,
  snowboardID,
  snowboardQty,
  purchaseDate,
  snowboardPrice,
  totalDue
) VALUES (
  :customerID_from_dropdown,
  :snowboardID_from_dropdown,
  :snowboardQtyInput,
  :purchaseDateInput,
  :snowboardPriceInput,
  :totalDueInput
);


-- update an Invoice
UPDATE Invoices
SET
  customerID     = :customerID_from_dropdown,
  snowboardID    = :snowboardID_from_dropdown,
  snowboardQty   = :snowboardQtyInput,
  purchaseDate   = :purchaseDateInput,
  snowboardPrice = :snowboardPriceInput,
  totalDue       = :totalDueInput
WHERE invoiceID = :invoiceID_from_update_form;


-- delete an Invoice
DELETE FROM Invoices
WHERE invoiceID = :invoiceID_selected_from_invoices_list;