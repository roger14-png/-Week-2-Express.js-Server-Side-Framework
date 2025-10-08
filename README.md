

________________________________________
📦 Express Products API
A fully functional Express.js REST API with CRUD operations, structured middleware, advanced filtering, pagination, search, and robust error handling.
________________________________________
🚀 Features
✅ RESTful routes (GET, POST, PUT, DELETE)
✅ Middleware for logging, authentication, and validation
✅ Global error handling
✅ Filtering, pagination & search
✅ Product statistics endpoint
✅ Environment variable configuration
________________________________________
🛠️ Setup Instructions
1️⃣ Clone or Download
Download this repository or clone it:
git clone <your-repo-url>
cd express-products-api
2️⃣ Install Dependencies
Make sure you have Node.js (v18+) installed, then run:
npm install
3️⃣ Environment Setup
Copy .env.example → .env
cp .env.example .env
Update your .env:
PORT=3000
API_KEY=rogermalo
4️⃣ Run the Server
For development with nodemon:
npm run dev
For production:
npm start
You should see:
Server running on port 3000
________________________________________
🔌 API Endpoints
Method	Endpoint	Description
GET	/api/products	List all products (supports filtering & pagination)
GET	/api/products/:id	Get a specific product by ID
POST	/api/products	Create a new product
PUT	/api/products/:id	Update an existing product
DELETE	/api/products/:id	Delete a product
GET	/api/products/search?name=shirt	Search products by name
GET	/api/products/stats	Get product count by category
________________________________________
🧠 Query Parameters
Parameter	Type	Description
category	string	Filter products by category
page	number	Page number for pagination
limit	number	Items per page
Example:
GET /api/products?category=electronics&page=2&limit=5
________________________________________
🔐 Authentication
Every request must include an API key header:
x-api-key: your_api_key_here
________________________________________
🧪 Example Request
➕ Create Product (POST /api/products)
Headers
Content-Type: application/json
x-api-key: your_api_key_here
Body
{
  "name": "Phone",
  "description": "Smartphone with 128GB storage",
  "price": 500,
  "category": "electronics",
  "inStock": true
}
Response
{
  "id": "uuid-generated",
  "name": "Phone",
  "description": "Smartphone with 128GB storage",
  "price": 500,
  "category": "electronics",
  "inStock": true
}
________________________________________
⚠️ Error Responses
Status	Error	Description
400	ValidationError	Missing or invalid fields
401	Unauthorized	Missing or invalid API key
404	NotFoundError	Product not found
500	InternalServerError	Server issue
________________________________________
🧰 Tools & Libraries
•	Express.js
•	Body-Parser
•	UUID
•	dotenv
•	Nodemon
________________________________________
👨‍💻 Developer Notes
•	All data is stored in-memory (/data/products.js)

•	No database required for this project
•	Ideal for learning REST API structure & middleware

