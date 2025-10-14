# RESTful API with Node.js and Express

This project implements a simple RESTful API for managing a list of users.

## How to Run the Server

1.  **Install dependencies:**
    ```bash
    npm install
    ```
2.  **Start the server:**
    ```bash
    node index.js
    ```
    The server will be running at `http://localhost:3000`.

## How to Test the API

You can use the `test.http` file with the [Visual Studio Code REST Client extension](https://marketplace.visualstudio.com/items?itemName=humao.rest-client) to test the API endpoints.

Alternatively, you can use `curl` commands:

*   **Get all users:**
    ```bash
    curl http://localhost:3000/users
    ```
*   **Get user by ID:**
    ```bash
    curl http://localhost:3000/users/1
    ```
*   **Add a new user:**
    ```bash
    curl -X POST -H "Content-Type: application/json" -d '{"firstName": "Peter", "lastName": "Jones", "hobby": "Reading"}' http://localhost:3000/user
    ```
*   **Update a user:**
    ```bash
    curl -X PUT -H "Content-Type: application/json" -d '{"hobby": "Swimming"}' http://localhost:3000/user/1
    ```
*   **Delete a user:**
    ```bash
    curl -X DELETE http://localhost:3000/user/2
    ```
