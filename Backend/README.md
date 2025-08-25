# Employee CRUD Backend API

A RESTful API for managing employee data built with Node.js, Express, and MongoDB.

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Variables**
   Create a `.env` file in the root directory with the following variables:
   ```
   NODE_ENV=development
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/employee_crud
   ```

3. **Start MongoDB**
   Make sure MongoDB is running on your system.

4. **Run the Server**
   ```bash
   npm run server
   ```

## API Endpoints

### Base URL: `http://localhost:5000/api/employees`

### 1. Get All Employees
- **GET** `/api/employees`
- **Description**: Retrieve all employees
- **Response**: Array of employee objects

### 2. Get Employee by ID
- **GET** `/api/employees/:id`
- **Description**: Retrieve a specific employee by ID
- **Response**: Employee object or 404 error

### 3. Create Employee
- **POST** `/api/employees`
- **Description**: Create a new employee
- **Body**:
  ```json
  {
    "name": "John Doe",
    "phone": "1234567890",
    "email": "john@example.com",
    "salary": 50000
  }
  ```
- **Response**: Created employee object

### 4. Update Employee
- **PUT** `/api/employees/:id`
- **Description**: Update an existing employee
- **Body**: Same as create (all fields optional)
- **Response**: Updated employee object

### 5. Delete Employee
- **DELETE** `/api/employees/:id`
- **Description**: Delete an employee
- **Response**: Success message

### 6. Get Employees with Low Salary
- **GET** `/api/employees/low-salary`
- **Description**: Get employees with salary less than 10000
- **Response**: Array of employee objects

## Data Model

```javascript
{
  _id: ObjectId,
  name: String (required, max 50 chars),
  phone: String (required),
  email: String (required, unique, validated),
  salary: Number (required, min 0),
  createdAt: Date,
  updatedAt: Date
}
```

## Error Handling

The API includes comprehensive error handling:
- 400: Bad Request (validation errors)
- 404: Not Found (employee not found)
- 500: Internal Server Error

## Features

- ✅ CRUD operations for employees
- ✅ Input validation
- ✅ Email uniqueness validation
- ✅ Error handling middleware
- ✅ MongoDB integration
- ✅ Timestamps for created/updated
- ✅ Low salary filter endpoint 