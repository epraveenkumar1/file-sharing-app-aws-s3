# Filebin - Simple File Sharing App

A convenient file sharing app built with React and Node.js, allowing users to upload files to AWS S3 and share download links without registration.

---

## Features

- Upload files directly to AWS S3 using signed URLs
- Shareable download links
- No registration required
- Files auto-delete after 6 days (manual deletion possible)

---

## Project Structure

```
major/
├── client/        # React frontend
│   └── src/
│       └── pages/Home.jsx
│       └── services/api.js
├── server/        # Node.js backend
│   └── server.js
│   └── s3.js
│   └── routes/route.js
│   └── controller/image-controller.js
└── README.md
```

---

## Prerequisites

- Node.js (v18+ recommended)
- npm
- AWS account with an S3 bucket

---

## Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/praveenenjamoori/file-sharing-app-with-s3.git
```

### 2. Install dependencies

#### Backend

```bash
cd server
npm install
```

#### Frontend

```bash
cd ../client
npm install
```

---

### 3. Configure Environment Variables

Create a `.env` file in the `server` directory:

```
AWS_REGION=ap-south-1
AWS_BUCKETNAME=your-bucket-name
AWS_ACCESSKEYID=your-access-key-id
AWS_SECRETACCESSKEY=your-secret-access-key
```

Replace the values with your AWS credentials and bucket details.

---

### 4. Set Up S3 CORS Policy

Go to your S3 bucket in the AWS Console:

- Click **Permissions** tab
- Scroll to **Cross-origin resource sharing (CORS)**
- Click **Edit** and add:

```json
[
  {
    "AllowedHeaders": ["*"],
    "AllowedMethods": ["PUT", "POST", "GET"],
    "AllowedOrigins": ["http://localhost:3000"],
    "ExposeHeaders": ["ETag"],
    "MaxAgeSeconds": 3000
  }
]
```

Save changes.

---

### 5. Start the Backend Server

```bash
cd ../server
npm start
```

---

### 6. Start the Frontend

```bash
cd ../client
npm start
```

---

### 7. Usage

- Open [http://localhost:3000](http://localhost:3000) in your browser.
- Click "Select files to upload" and choose a file.
- Wait for upload to complete.
- Share the generated link.

---

## Troubleshooting

- **CORS errors:** Ensure your S3 bucket CORS policy matches the example above.
- **AWS SDK v2 warning:** You may see a warning about AWS SDK v2 being in maintenance mode. For new projects, consider migrating to AWS SDK v3.
- **Network errors:** Double-check your `.env` credentials and bucket permissions.

---
