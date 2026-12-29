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
aws s3 cp s3://vaishnavi-s3-practical-lab/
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


## Task 9: Change the Storage Class of an S3 Object

**Objective:** Change the storage class of an uploaded object.

**Steps:**
1. Open the S3 bucket `vaishnavi-s3-practical-lab`.
2. Navigate to the folder containing the uploaded object.
3. Select the object using its checkbox.
4. Click **Actions → Edit storage class**.
5. Select **Standard-IA** from the storage class dropdown.
6. Save the changes.
7. Open the object properties and verify the updated storage class.

**CLI Command (Reference):**
```bash
aws s3 cp s3://vaishnavi-s3-practical-lab/documents/renamed-notes.txt.txt s3://vaishnavi-s3-practical-lab/documents/renamed-notes.txt.txt --storage-class STANDARD_IA
```


---

## Task 10: Explore Permissions and Public Access

**Objective:** Explore S3 bucket permissions and public access settings.

**Steps:**
1. Open the bucket `vaishnavi-s3-practical-lab`.
2. Navigate to the **Permissions** tab.
3. Explore the Block Public Access settings.
4. Explore Bucket Policy and ACL settings.
5. Keep Block Public Access enabled.

**CLI Commands (Reference):**

Check public access block configuration:
```bash
aws s3api get-public-access-block --bucket vaishnavi-s3-practical-lab
```

Explore bucket policy:
```bash
aws s3api get-bucket-policy --bucket vaishnavi-s3-practical-lab
```


---

## Task 11: Enable Bucket Versioning and Upload a Modified File

**Objective:** Enable versioning and upload a modified version of an existing file.

**Steps:**
1. Open the S3 bucket.
2. Navigate to the **Properties** tab.
3. Find **Bucket Versioning**.
4. Click **Edit** and enable versioning.
5. Save the changes.
6. Modify an existing local file.
7. Upload the modified file again using the same object name.
8. Verify that a new version has been created.

**CLI Commands (Reference):**

Enable versioning:
```bash
aws s3api put-bucket-versioning --bucket vaishnavi-s3-practical-lab --versioning-configuration Status=Enabled
```

Upload the modified file:
```bash
aws s3 cp sample.txt s3://vaishnavi-s3-practical-lab/
```


---

## Task 12: Explore and Restore Object Versions

**Objective:** Explore different versions of an object and restore an earlier version.

**Steps:**
1. Open the S3 bucket.
2. Enable **Show versions** in the Objects section.
3. Locate the object and identify its previous versions.
4. Select an older version.
5. Choose **Copy** from the Actions menu.
6. Set the destination to the same bucket and the same object name.
7. Complete the copy operation.
8. Verify that the restored content is now the latest version.

**CLI Commands (Reference):**

List object versions:
```bash
aws s3api list-object-versions --bucket vaishnavi-s3-practical-lab --prefix sample.txt
```

Restore an older version:
```bash
aws s3api copy-object --bucket vaishnavi-s3-practical-lab --key sample.txt --copy-source "vaishnavi-s3-practical-lab/sample.txt?versionId=VERSION-ID"
```

Replace `VERSION-ID` with the actual older version ID.


---

## Task 13: List All S3 Buckets

**Objective:** View all S3 buckets available in the AWS account.

**Steps:**
1. Open the Amazon S3 service in AWS Management Console.
2. View the list of available buckets.
3. Identify the bucket created for this practical.

**CLI Command (Reference):**
```bash
aws s3 ls
```


---

## Task 14: List Bucket Contents

**Objective:** Explore the contents of an S3 bucket, including files inside folders.

**Steps:**
1. Open the S3 bucket `vaishnavi-s3-practical-lab`.
2. Explore the folders and uploaded objects.
3. Check the contents of folders such as `documents` and `backup`.

**CLI Commands (Reference):**

List bucket contents:
```bash
aws s3 ls s3://vaishnavi-s3-practical-lab/
```

List all contents recursively:
```bash
aws s3 ls s3://vaishnavi-s3-practical-lab/ --recursive
```

---

## Task 15: Upload and Download Files Using AWS CLI

**Objective:** Upload and download files using AWS Command Line Interface.

**Steps:**
1. Install AWS CLI.
2. Open PowerShell or Command Prompt.
3. Configure AWS CLI credentials using:
```bash
aws configure
```
4. Enter the appropriate AWS Access Key, Secret Access Key, region and output format.
5. Upload a local file to the S3 bucket.
6. Download an object from the S3 bucket to the local computer.

**CLI Commands (Reference):**

Upload:
```bash
aws s3 cp sample.txt s3://vaishnavi-s3-practical-lab/
```

Download:
```bash
aws s3 cp s3://vaishnavi-s3-practical-lab/sample.txt ./downloaded.txt
```


---

## Task 16: Copy an Object Between Two S3 Buckets

**Objective:** Create another S3 bucket and copy an object from the first bucket into it.

**Steps:**
1. Open Amazon S3.
2. Click **Create bucket**.
3. Enter a globally unique name for the second bucket.
4. Select the required AWS Region.
5. Create the bucket.
6. Open the source bucket.
7. Select an object and choose **Copy**.
8. Select the second bucket as the destination.
9. Complete the copy operation.
10. Open the destination bucket and verify the copied object.

**CLI Commands (Reference):**

Create a second bucket:
```bash
aws s3 mb s3://YOUR-SECOND-BUCKET
```

Copy an object:
```bash
aws s3 cp s3://vaishnavi-s3-practical-lab/sample.txt s3://YOUR-SECOND-BUCKET/sample.txt
```

**Result:** An object can be copied from one S3 bucket to another.

---

## Task 17: Delete Objects and Buckets

**Objective:** Delete the objects and buckets created during the practical.

**Steps:**
1. Open the S3 bucket.
2. Select the objects and delete them.
3. Empty the bucket.
4. Delete the bucket after removing its contents.
5. Repeat the process for the second bucket.

**CLI Commands (Reference):**

Remove objects:
```bash
aws s3 rm s3://vaishnavi-s3-practical-lab --recursive
```

Delete the bucket:
```bash
aws s3 rb s3://vaishnavi-s3-practical-lab
```


## Task 18: Configure Static Website Hosting on S3

**Objective:** Host a simple HTML page using Amazon S3 Static Website Hosting.

**Steps:**
1. Create a simple `index.html` file.
2. Upload the HTML file to the S3 bucket.
3. Open the bucket and navigate to **Properties**.
4. Find **Static website hosting** and click **Edit**.
5. Enable static website hosting.
6. Set `index.html` as the Index document.
7. Save the changes.
8. Navigate to **Permissions → Block Public Access → Edit**.
9. Disable the relevant Block Public Access settings for this dedicated practice bucket.
10. Open **Permissions → Bucket Policy → Edit**.
11. Add the following bucket policy, replacing the bucket name if necessary.

**Bucket Policy:**
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadAccess",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::vaishnavi-s3-practical-lab/*"
    }
  ]
}
```

12. Save the bucket policy.
13. Return to **Properties → Static website hosting**.
14. Open the **Bucket website endpoint**.
15. Verify that the HTML page is accessible through the website endpoint.
