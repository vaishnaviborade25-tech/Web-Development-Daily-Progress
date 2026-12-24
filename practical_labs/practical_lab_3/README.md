# AWS S3 Practical Lab


## Task 1: Create an S3 Bucket

### Objective
To create an Amazon S3 bucket with a globally unique name.

### Steps Performed
1. Logged into the AWS Management Console.
2. Searched for Amazon S3.
3. Clicked on the Create Bucket option.
4. Entered the bucket name `vaishnavi-s3-practical-lab`.
5. Selected Asia Pacific (Sydney) as the AWS Region.
6. Kept Block Public Access enabled.
7. Created the bucket successfully.

### AWS CLI Command
```bash
aws s3 mb s3://vaishnavi-s3-practical-lab --region ap-southeast-2
```

### Result
Successfully created an Amazon S3 bucket named `vaishnavi-s3-practical-lab`.

---

## Task 2: Identify the AWS Region

### Objective
To identify the AWS Region in which the S3 bucket was created.

### Steps Performed
1. Opened the Amazon S3 Console.
2. Selected the bucket `vaishnavi-s3-practical-lab`.
3. Checked the bucket details in the S3 bucket list.
4. Identified the AWS Region.

### AWS CLI Command
```bash
aws s3api get-bucket-location --bucket vaishnavi-s3-practical-lab
```

### Region Information

- Region Name: Asia Pacific (Sydney)
- Region Code: `ap-southeast-2`

### Result
Successfully identified the AWS Region of the S3 bucket as Asia Pacific (Sydney).

---

## Task 3: Upload a File into the S3 Bucket

### Objective
To upload a file from the local computer into an Amazon S3 bucket.

### Steps Performed
1. Opened the S3 bucket.
2. Clicked on the Upload button.
3. Selected a file from the local computer.
4. Clicked on Upload.
5. Verified that the uploaded file appeared in the bucket.

### AWS CLI Command
```bash
aws s3 cp YOUR-FILE-NAME s3://vaishnavi-s3-practical-lab/
```

### Result
Successfully uploaded a file into the Amazon S3 bucket using the AWS Management Console.

---

## Task 4: Create a Folder and Upload a File

### Objective
To create a folder inside an S3 bucket and upload a file into it.

### Steps Performed
1. Opened the S3 bucket.
2. Clicked on the Create Folder option.
3. Entered the folder name `documents`.
4. Created the folder successfully.
5. Opened the documents folder.
6. Uploaded a file named `notes.txt`.
7. Verified that the file was available inside the folder.

### AWS CLI Command
```bash
aws s3 cp notes.txt s3://vaishnavi-s3-practical-lab/documents/notes.txt
```

### Verification Command
```bash
aws s3 ls s3://vaishnavi-s3-practical-lab/documents/
```

### Result
Successfully created the `documents` folder and uploaded `notes.txt` inside it.

---

---

## Task 5: Download an Uploaded File

### Objective
To download an uploaded object from an Amazon S3 bucket to the local computer.

### Steps Performed
1. Opened the Amazon S3 Console.
2. Selected the bucket `vaishnavi-s3-practical-lab`.
3. Opened the `documents` folder.
4. Selected the `notes.txt` file.
5. Clicked on the Download option.
6. Verified that the file was downloaded to the local computer.

### AWS CLI Command
```bash
aws s3 cp s3://vaishnavi-s3-practical-lab/documents/notes.txt ./notes.txt
```

### Result
Successfully downloaded the `notes.txt` file from the Amazon S3 bucket to the local computer.

---

## Task 6: Rename an Uploaded Object

### Objective
To rename an existing object inside an Amazon S3 bucket.

### Steps Performed
1. Opened the Amazon S3 Management Console.
2. Selected the bucket `vaishnavi-s3-practical-lab`.
3. Opened the `documents` folder.
4. Downloaded the original file `notes.txt` to the local computer.
5. Renamed the downloaded file to `renamed-notes.txt`.
6. Uploaded `renamed-notes.txt` into the same S3 folder.
7. Verified that the renamed file was uploaded successfully.
8. Deleted the original `notes.txt` file from the S3 bucket.

### AWS CLI Command

```bash
aws s3 mv s3://vaishnavi-s3-practical-lab/documents/notes.txt s3://vaishnavi-s3-practical-lab/documents/renamed-notes.txt
```

### Verification Command

```bash
aws s3 ls s3://vaishnavi-s3-practical-lab/documents/
```

### Result
Successfully renamed the S3 object from `notes.txt` to `renamed-notes.txt` by downloading, renaming, uploading the new file, and deleting the original object.

---



## Task 7: Copy an Object Between Folders

### Objective
To copy an object from one folder to another within the same Amazon S3 bucket.

### Steps Performed
1. Opened the Amazon S3 Management Console.
2. Selected the bucket `vaishnavi-s3-practical-lab`.
3. Created a new folder named `backup`.
4. Opened the `documents` folder.
5. Selected the file `renamed-notes.txt`.
6. Clicked on Actions and selected Copy.
7. Specified the destination as the `backup` folder.
8. Completed the copy operation.
9. Verified that the copied file was available inside the backup folder.

### AWS CLI Command

```bash
aws s3 cp s3://vaishnavi-s3-practical-lab/documents/renamed-notes.txt s3://vaishnavi-s3-practical-lab/backup/renamed-notes.txt
```

### Verification Command

```bash
aws s3 ls s3://vaishnavi-s3-practical-lab/backup/
```

### Result
Successfully copied `renamed-notes.txt` from the `documents` folder to the `backup` folder within the same S3 bucket. The original file remained unchanged.

### Task 8: Explore S3 Storage Classes

**Objective:** Explore the different storage classes available in Amazon S3.

**Steps Performed:**
1. Opened the S3 bucket `vaishnavi-s3-practical-lab`.
2. Selected the uploaded object.
3. Opened the object properties and checked its storage class.
4. Explored the available S3 storage classes.

**Available Storage Classes:**
- S3 Standard
- S3 Intelligent-Tiering
- S3 Standard-IA
- S3 One Zone-IA
- S3 Glacier Instant Retrieval
- S3 Glacier Flexible Retrieval
- S3 Glacier Deep Archive

**Result:** The selected object was using the **S3 Standard** storage class by default.


