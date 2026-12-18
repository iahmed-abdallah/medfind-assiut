USE MedFind;
GO

IF OBJECT_ID(N'dbo.Pharmacies', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Pharmacies (
        id INT IDENTITY(1,1) PRIMARY KEY,
        name NVARCHAR(150) NOT NULL,
        district NVARCHAR(100) NOT NULL,
        address NVARCHAR(255) NOT NULL,
        phone NVARCHAR(30) NOT NULL,
        hours NVARCHAR(100) DEFAULT N'9:00 ص - 11:00 م',
        is_24_7 BIT DEFAULT 0,
        has_delivery BIT DEFAULT 0,
        created_at DATETIME DEFAULT GETDATE()
    );
END;
GO

IF OBJECT_ID(N'dbo.Medicines', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Medicines (
        id INT IDENTITY(1,1) PRIMARY KEY,
        name NVARCHAR(150) NOT NULL,
        active_ingredient NVARCHAR(150) NOT NULL,
        category NVARCHAR(100) NULL,
        dosage_form NVARCHAR(100) NULL
    );
END;
GO

IF OBJECT_ID(N'dbo.PharmacyInventory', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.PharmacyInventory (
        id INT IDENTITY(1,1) PRIMARY KEY,
        pharmacy_id INT NOT NULL,
        medicine_id INT NOT NULL,
        status NVARCHAR(50) NOT NULL,
        quantity INT NULL,
        updated_at DATETIME DEFAULT GETDATE(),
        CONSTRAINT FK_Inventory_Pharmacy FOREIGN KEY (pharmacy_id) REFERENCES dbo.Pharmacies(id),
        CONSTRAINT FK_Inventory_Medicine FOREIGN KEY (medicine_id) REFERENCES dbo.Medicines(id)
    );
END;
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Pharmacies WHERE name = N'صيدلية الجمهورية')
    INSERT dbo.Pharmacies(name,district,address,phone,hours,is_24_7,has_delivery) VALUES (N'صيدلية الجمهورية',N'الجمهورية',N'شارع الجمهورية، أسيوط',N'0880001001',N'9:00 ص - 12:00 م',1,1);
IF NOT EXISTS (SELECT 1 FROM dbo.Pharmacies WHERE name = N'صيدلية يسري راغب')
    INSERT dbo.Pharmacies(name,district,address,phone,hours,is_24_7,has_delivery) VALUES (N'صيدلية يسري راغب',N'الموقف',N'شارع يسري راغب، أسيوط',N'0880001002',N'8:00 ص - 12:00 م',1,1);
IF NOT EXISTS (SELECT 1 FROM dbo.Pharmacies WHERE name = N'صيدلية الهلالي')
    INSERT dbo.Pharmacies(name,district,address,phone,hours,is_24_7,has_delivery) VALUES (N'صيدلية الهلالي',N'الهلالي',N'شارع الهلالي، أسيوط',N'0880001003',N'9:00 ص - 11:00 م',0,1);
IF NOT EXISTS (SELECT 1 FROM dbo.Pharmacies WHERE name = N'صيدلية شارع الجامعة')
    INSERT dbo.Pharmacies(name,district,address,phone,hours,is_24_7,has_delivery) VALUES (N'صيدلية شارع الجامعة',N'شارع الجامعة',N'شارع الجامعة الرئيسي، أسيوط',N'0880001004',N'8:00 ص - 1:00 ص',1,1);
IF NOT EXISTS (SELECT 1 FROM dbo.Pharmacies WHERE name = N'صيدلية الوليدية')
    INSERT dbo.Pharmacies(name,district,address,phone,hours,is_24_7,has_delivery) VALUES (N'صيدلية الوليدية',N'الوليدية',N'منطقة الوليدية، أسيوط',N'0880001005',N'9:00 ص - 11:00 م',0,1);
IF NOT EXISTS (SELECT 1 FROM dbo.Pharmacies WHERE name = N'صيدلية المحطة')
    INSERT dbo.Pharmacies(name,district,address,phone,hours,is_24_7,has_delivery) VALUES (N'صيدلية المحطة',N'المحطة',N'ميدان المحطة، أسيوط',N'0880001006',N'8:00 ص - 12:00 م',1,1);
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Medicines WHERE name=N'Panadol Extra') INSERT dbo.Medicines(name,active_ingredient,category,dosage_form) VALUES(N'Panadol Extra',N'Paracetamol + Caffeine',N'مسكنات',N'أقراص');
IF NOT EXISTS (SELECT 1 FROM dbo.Medicines WHERE name=N'Augmentin 1g') INSERT dbo.Medicines(name,active_ingredient,category,dosage_form) VALUES(N'Augmentin 1g',N'Amoxicillin + Clavulanic Acid',N'مضادات حيوية',N'أقراص');
IF NOT EXISTS (SELECT 1 FROM dbo.Medicines WHERE name=N'Concor 5') INSERT dbo.Medicines(name,active_ingredient,category,dosage_form) VALUES(N'Concor 5',N'Bisoprolol',N'أمراض قلب',N'أقراص');
IF NOT EXISTS (SELECT 1 FROM dbo.Medicines WHERE name=N'Catafast 50') INSERT dbo.Medicines(name,active_ingredient,category,dosage_form) VALUES(N'Catafast 50',N'Diclofenac Potassium',N'مسكنات',N'أكياس');
IF NOT EXISTS (SELECT 1 FROM dbo.Medicines WHERE name=N'Motilium') INSERT dbo.Medicines(name,active_ingredient,category,dosage_form) VALUES(N'Motilium',N'Domperidone',N'أجهزة هضمية',N'أقراص');
IF NOT EXISTS (SELECT 1 FROM dbo.Medicines WHERE name=N'Zyrtec') INSERT dbo.Medicines(name,active_ingredient,category,dosage_form) VALUES(N'Zyrtec',N'Cetrizine',N'أدوية حساسية',N'أقراص');
GO
