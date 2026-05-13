# LunaWalle Beauty Experience - Express Backend

This is the Express.js backend for the LunaWalle Beauty Experience application.

## Getting Started

1.  Navigate to the `server` directory:
    ```bash
    cd server
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```

The server will be running on [http://localhost:5000](http://localhost:5000).

## API Endpoints

- `GET /health`: Check server health.
- `GET /api/products`: Get all products (supports `category` and `search` query parameters).
- `GET /api/products/:id`: Get a specific product by ID.
- `GET /api/categories`: Get all product categories.
- `GET /api/testimonials`: Get testimonials.
- `GET /api/blog`: Get blog posts.
- `GET /api/faqs`: Get FAQs.

## Frontend Integration

To integrate this backend with your TanStack Start frontend:

1. Update your frontend's API calls to point to `http://localhost:5000/api`.
2. Use TanStack Router's loaders to fetch data from these endpoints.
