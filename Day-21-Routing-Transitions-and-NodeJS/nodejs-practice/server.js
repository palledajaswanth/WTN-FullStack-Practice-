const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const filePath = path.join(
    __dirname,
    "data",
    "students.json"
);

function sendResponse(res, status, data) {
    res.writeHead(status, {
        "Content-Type": "application/json"
    });

    res.end(JSON.stringify(data, null, 2));
}

const server = http.createServer((req, res) => {
    const url = new URL(
        req.url,
        "http://localhost:3001"
    );

    const pathname = url.pathname;

    if (req.method !== "GET") {
        res.setHeader("Allow", "GET");

        return sendResponse(res, 405, {
            message: "Method Not Allowed"
        });
    }

    if (pathname === "/") {
        return sendResponse(res, 200, {
            message: "Student Management Node.js API",
            endpoints: [
                "/students",
                "/students/101"
            ]
        });
    }

    try {
        const students = JSON.parse(
            fs.readFileSync(filePath, "utf8")
        );

        if (pathname === "/students") {
            return sendResponse(res, 200, students);
        }

        if (/^\/students\/[^/]+$/.test(pathname)) {
            const id = pathname.split("/")[2];

            const student = students.find(
                item => String(item.studentId) === id
            );

            if (student) {
                return sendResponse(res, 200, student);
            }

            return sendResponse(res, 404, {
                message: "Student Not Found",
                studentId: id
            });
        }

        return sendResponse(res, 404, {
            message: "Route Not Found"
        });

    } catch (error) {
        console.error(error.message);

        return sendResponse(res, 500, {
            message: "Unable to read student data"
        });
    }
});

server.listen(3001, () => {
    console.log(
        "Student API running at http://localhost:3001"
    );
});