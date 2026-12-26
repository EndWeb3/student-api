# 🎓 Student Management API

A REST API built with Node.js and Express.js for the CSEC-ASTU Bootcamp (Backend Development). It supports full CRUD operations on students.

![POST request: 201 Created](post.png)

![GET request: 200 OK](get.png)

## Run Locally

```
npm install
npm start
```

The server runs at `http://localhost:3000`.

## Endpoints

| Method | Endpoint        | Description      | Success |
| ------ | --------------- | ---------------- | ------- |
| GET    | `/students`     | Get all students | 200     |
| GET    | `/students/:id` | Get one student  | 200     |
| POST   | `/students`     | Create a student | 201     |
| PUT    | `/students/:id` | Update a student | 200     |
| DELETE | `/students/:id` | Delete a student | 200     |

## Example Request Body

```json
{
  "name": "Sara Bekele",
  "email": "sara@csec.dev",
  "course": "UI/UX Design"
}
```

## Error Handling

- `400` missing or invalid fields, or broken JSON
- `404` student or route not found
- `500` unexpected server error

## Built With

- Node.js
- Express.js

Tested with Thunder Client.

Developer: Nahom
