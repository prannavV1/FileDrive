# FileDrive – File Management & Media Streaming System

A full-stack file management application built with React, Node.js, Express, and MySQL. Upload, preview, download, and manage files, with HTTP Range-based video streaming.

<p align="center">
  <img src="https://img.shields.io/badge/React-19-blue?logo=react" />
  <img src="https://img.shields.io/badge/Node.js-22-green?logo=node.js" />
  <img src="https://img.shields.io/badge/Express.js-5-black?logo=express" />
  <img src="https://img.shields.io/badge/MySQL-Database-blue?logo=mysql" />
</p>

## Features

- Upload multiple files
- Search files by keyword
- Preview images, PDFs, videos, and audio files
- Download and delete files
- Stream videos using HTTP Range Requests (206 Partial Content)
- Extract embedded artwork from audio files
- Store file metadata in MySQL
- Responsive user interface

## Tech Stack

**Frontend**
- React
- JavaScript
- Tailwind CSS
- Vite

**Backend**
- Node.js
- Express.js
- Multer

**Database**
- MySQL
- mysql2

**Other Tools**
- music-metadata
- Git & GitHub

## Project Structure

```text
FileDrive/
├── client/
│   ├── src/
│   ├── config/
│   └── package.json
├── config/
├── routes/
├── upload/
├── uploads/
├── server.js
├── package.json
└── .gitignore
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/prannavV1/FileDrive.git
cd FileDrive
```

### 2. Install backend dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=your_username
DB_PASSWORD=your_password
DB_NAME=video_streaming
PORT=3000
CLIENT_URL=http://localhost:5173
```

### 4. Database Setup

Create the database and tables in MySQL:

```sql
CREATE DATABASE video_streaming;

USE video_streaming;

CREATE TABLE files (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(500),
    filename VARCHAR(255),
    file_path VARCHAR(500),
    mime_type VARCHAR(200),
    file_size BIGINT,
    created_at DATETIME,
    artwork_path VARCHAR(500)
);

CREATE TABLE videos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(50),
    filename VARCHAR(50),
    file_path VARCHAR(100),
    mime_type VARCHAR(50),
    file_size BIGINT,
    created_at DATETIME
);
```

### 5. Start the backend

```bash
npm run dev
```

### 6. Install and start the frontend

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` directory:

```env
VITE_API_URL=http://localhost:3000
```

Start the frontend:

```bash
npm run dev
```

The application will be available at:

- Frontend: http://localhost:5173
- Backend: http://localhost:3000

### 7. Build the frontend

```bash
cd client
npm run build
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/files` | Retrieve files and search by keyword |
| GET | `/api/files/:id` | Retrieve or download a file |
| POST | `/api/files/upload` | Upload multiple files |
| DELETE | `/api/files/delete` | Delete files |
| GET | `/api/files/videos/:id/stream` | Stream videos |

## Screenshots

### DashBoard
![FileDrive_DashBoard](<screenshots/Screenshot 2026-12-03 014156.png>)

![alt text](<screenshots/Screenshot 2026-12-03 014218.png>)

![alt text](<screenshots/Screenshot 2026-12-03 014250.png>)

![alt text](<screenshots/Screenshot 2026-12-03 014309.png>)

### FilePreviews
![alt text](<screenshots/Screenshot 2026-12-03 015401.png>)

![alt text](<screenshots/Screenshot 2026-12-03 015419.png>)

![alt text](<screenshots/Screenshot 2026-12-03 015436.png>)

![alt text](<screenshots/Screenshot 2026-12-03 015613.png>)

![alt text](<screenshots/Screenshot 2026-12-03 015635.png>)

## Future Improvements

- Server-side file filtering, sorting, and pagination
- Upload progress indicators and notifications
- Enhanced file preview capabilities
- Deployment with persistent file storage

## Author

**Prannav S B**

[GitHub](https://github.com/prannavV1)