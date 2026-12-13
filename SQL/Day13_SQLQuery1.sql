select SYSTEM_USER as main_user
select SYSTEM_USER 



--print hello world
SELECT 'HELLO_WORLD'
SELECT N'HELLO_WORLD'

--DEVNAGRI FONT
SELECT  'वैष्णवी' 
SELECT  N'वैष्णवी'



SELECT @@VERSION AS SQLSERVERVERSION,
'DB_NAME' AS Currentdb,
SYSTEM_USER AS loginuser



-- CREATE DATABASE

CREATE DATABASE TodoaAppDB;
GO

USE TodoaAppDB;
GO


-- 1.CREATE USERS TABLE

CREATE TABLE dbo.Users
(
    UserID INT IDENTITY(1,1)
        CONSTRAINT PK_Users PRIMARY KEY,

    FullName VARCHAR(100) NOT NULL,

    Email VARCHAR(150) NOT NULL,

    CreatedAt DATETIME2
        CONSTRAINT DF_User_CreateAt DEFAULT GETDATE(),

    CONSTRAINT UQ_User_Email UNIQUE (Email)
);
GO


-- 2.CREATE CATEGORIES TABLE

CREATE TABLE dbo.Categories
(
    -- Generate and uniquely identify each category.
    CategoryID INT IDENTITY(1,1)
        CONSTRAINT PK_Categories PRIMARY KEY,

    CategoryName NVARCHAR(100) NOT NULL,

    -- Prevent duplicate category names.
    CONSTRAINT UQ_Categories_CategoryName
        UNIQUE (CategoryName)
);
GO



-- 3.CREATE TASKS TABLE

CREATE TABLE dbo.Tasks
(
    -- Generate and uniquely identify each task.
    TaskID INT IDENTITY(1,1)
        CONSTRAINT PK_Tasks PRIMARY KEY,

    Title NVARCHAR(150) NOT NULL,

    -- Description is optional.
    Description NVARCHAR(500) NULL,

    -- Every task must have an owner.
    UserID INT NOT NULL,

    -- A task may have no category.
    CategoryID INT NULL,

    -- Default status is Pending.
    Status NVARCHAR(20) NOT NULL
        CONSTRAINT DF_Tasks_Status DEFAULT N'Pending',

    DueDate DATE NULL,

    -- Record task creation date and time.
    CreatedAt DATETIME2 NOT NULL
        CONSTRAINT DF_Tasks_CreatedAt DEFAULT GETDATE(),

    -- Foreign Key: Users Table
    CONSTRAINT FK_Tasks_Users
        FOREIGN KEY (UserID)
        REFERENCES dbo.Users(UserID),

    -- Foreign Key: Categories Table
    CONSTRAINT FK_Tasks_Categories
        FOREIGN KEY (CategoryID)
        REFERENCES dbo.Categories(CategoryID),

    -- Check allowed status values.
    CONSTRAINT CK_Tasks_Status
        CHECK (Status IN
        (N'Pending', N'In Progress', N'Completed'))
);
GO

INSERT INTO dbo.Users(FullName,Email)
VALUES (N'Vaishnavi Borade',N'xyz@gmail.com'),
       (N'Chetna Khodade',N'abc@gmail.com'),
       (N'Kiran Padwal',N'pqr@gmail.com')

SELECT * FROM dbo.Users;
SELECT * FROM dbo.Users where FullName = 'Vaishnavi Borade' ;


INSERT INTO Categories(CategoryName)
VALUES(N'Personal'),
       (N'Work'),
       (N'Learning'),
       (N'Shopping')
SELECT * FROM dbo.Categories;



INSERT INTO Tasks(Title,Description,UserID,CategoryID)
VALUES (N'read a book',N'get a book from library',1,1),
        (N'pay bill',N'electricity bill',2,1),
        (N'vehicle services',N'book appoinment',3,1),


        (N'send email',N'apply for leave',1,2),
        (N'farewell',N'colleague farewell',3,2),
        (N'team lunch',N'team lunch',2,2),


        (N'learn js',N'learn javascript',3,3),
        (N'learn html',N'learn html from youtube',2,3),
        (N'learn css',N'learn bootstrap5',1,3),

        
        (N'headphones',N'use headphones',2,3),
        (N'grocery',N'buy grocery',2,1),
        (N'goggles',N'use goggles',1,3)


--------------------------------
---DAY 14 ---
---------------------------------


--ID=1
SELECT * FROM dbo.Tasks where UserID = 1;


---assigning DueDate 
UPDATE dbo.Tasks SET DueDate = '2026-12-12' WHERE TaskID = 5;
UPDATE dbo.Tasks SET DueDate = '2026-10-10' WHERE CategoryID = 2;
UPDATE dbo.Tasks SET DueDate = '2026-09-09' WHERE UserID = 1;

SELECT * FROM dbo.Tasks;


--ORDERED BY
SELECT FullName
FROM dbo.Users
ORDER BY FullName DESC;

--count
SELECT COUNT(*) FROM dbo.Tasks;

--UPDATE STATUS
UPDATE dbo.Tasks
SET Status = 'In Progress' WHERE UserID = 2;
SELECT * FROM dbo.Tasks;

SELECT CategoryID, COUNT(*)
FROM dbo.Tasks GROUP BY CategoryID;

--SQL JOINTS---

--1.INNER JOINT
SELECT t.TaskID,t.title,u.UserID
FROM dbo.Tasks AS t
INNER JOIN dbo.Users AS u
    ON t.UserID = u.UserID;
--LEFT
SELECT t.CategoryID,c.CategoryName
FROM dbo.Tasks AS t
LEFT JOIN dbo.Categories AS c
    ON t.CategoryID = c.CategoryID;