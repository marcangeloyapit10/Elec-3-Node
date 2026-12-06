
const http = require('http');

let students = [
    { id: 1, name: 'Marc Angelo Yapit', age: 22, course: 'BSIT' },
    { id: 2, name: 'Maria Santos', age: 21, course: 'BSIT' },
    { id: 3, name: 'Ana Reyes', age: 19, course: 'BSIT' }
];

const server = http.createServer((req, res) => {
    // Set response content type to JSON
    res.setHeader('Content-Type', 'application/json');

    const url = req.url;
    const method = req.method;

    // GET /api/students - Get all students
    if (url === '/api/students' && method === 'GET') {
        res.writeHead(200);
        res.end(JSON.stringify(students));
    }

    // GET /api/students/:id - Get one student
    else if (url.startsWith('/api/students/') && method === 'GET') {
        const id = parseInt(url.split('/')[3]);
        const student = students.find(s => s.id === id);

        if (student) {
            res.writeHead(200);
            res.end(JSON.stringify(student));
        } else {
            res.writeHead(404);
            res.end(JSON.stringify({
                message: 'Student not found'
            }));
        }
    }

    // POST /api/students - Add a new student
    else if (url === '/api/students' && method === 'POST') {
        let body = '';

        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', () => {
            try {
                const newStudent = JSON.parse(body);

                const student = {
                    id: students.length > 0
                        ? Math.max(...students.map(s => s.id)) + 1
                        : 1,
                    name: newStudent.name,
                    age: newStudent.age,
                    course: newStudent.course
                };

                if (!student.name || !student.age || !student.course) {
                    res.writeHead(400);
                    res.end(JSON.stringify({
                        message: 'Name, age, and course are required'
                    }));
                    return;
                }

                students.push(student);

                res.writeHead(201);
                res.end(JSON.stringify({
                    message: 'Student added successfully',
                    student: student
                }));
            } catch (error) {
                res.writeHead(400);
                res.end(JSON.stringify({
                    message: 'Invalid JSON data'
                }));
            }
        });
    }

    // PUT /api/students/:id - Update a student
    else if (url.startsWith('/api/students/') && method === 'PUT') {
        const id = parseInt(url.split('/')[3]);

        let body = '';

        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', () => {
            try {
                const student = students.find(s => s.id === id);

                if (!student) {
                    res.writeHead(404);
                    res.end(JSON.stringify({
                        message: 'Student not found'
                    }));
                    return;
                }

                const updatedData = JSON.parse(body);

                if (updatedData.name !== undefined) {
                    student.name = updatedData.name;
                }

                if (updatedData.age !== undefined) {
                    student.age = updatedData.age;
                }

                if (updatedData.course !== undefined) {
                    student.course = updatedData.course;
                }

                res.writeHead(200);
                res.end(JSON.stringify({
                    message: 'Student updated successfully',
                    student: student
                }));
            } catch (error) {
                res.writeHead(400);
                res.end(JSON.stringify({
                    message: 'Invalid JSON data'
                }));
            }
        });
    }

    // DELETE /api/students/:id - Delete a student
    else if (url.startsWith('/api/students/') && method === 'DELETE') {
        const id = parseInt(url.split('/')[3]);
        const index = students.findIndex(s => s.id === id);

        if (index !== -1) {
            const deletedStudent = students.splice(index, 1);

            res.writeHead(200);
            res.end(JSON.stringify({
                message: 'Student deleted successfully',
                student: deletedStudent[0]
            }));
        } else {
            res.writeHead(404);
            res.end(JSON.stringify({
                message: 'Student not found'
            }));
        }
    }

    // Handle unknown routes
    else {
        res.writeHead(404);
        res.end(JSON.stringify({
            message: 'Route not found'
        }));
    }
});

// Start the server
const PORT = 3000;

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
