# Secure Cloudinary File Upload Microservice

A streamlined Node.js/Express service built with TypeScript for validating and streaming image uploads directly to Cloudinary using memory buffers.

## Features

- **Memory Storage Buffer Processing**: Prevents disk pollution by processing uploads entirely in-memory.
- **MIME Verification Checks**: Strictly permits `jpeg`, `png`, `webp`, and `gif` image allocations.
- **Strict Size Throttling**: Drops connection input sizes immediately if payloads cross the 5MB ceiling.

## Getting Started

1. Install system dependency tree components:
   ```bash
   npm install
   ```
