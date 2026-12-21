
const test = require("node:test");
const assert = require("node:assert/strict");

const app = require("./server");

let server;
let baseURL;

test.before(async () => {
    process.env.API_TOKEN = "lab13_test_token";

    server = app.listen(0);

    await new Promise(resolve => {
        server.once("listening", resolve);
    });

    const port = server.address().port;
    baseURL = `http://127.0.0.1:${port}`;
});

test.after(async () => {
    await new Promise((resolve, reject) => {
        server.close(err => {
            if (err) reject(err);
            else resolve();
        });
    });
});

test("valid student input returns 201", async () => {
    const response = await fetch(`${baseURL}/students`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer lab13_test_token"
        },
        body: JSON.stringify({
            name: "Ahmed",
            semester: 4
        })
    });

    assert.equal(response.status, 201);
});

test("invalid student input returns 400", async () => {
    const response = await fetch(`${baseURL}/students`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer lab13_test_token"
        },
        body: JSON.stringify({
            name: "",
            semester: 10
        })
    });

    assert.equal(response.status, 400);
});

test("missing student returns 404", async () => {
    const response = await fetch(`${baseURL}/students/999`, {
        headers: {
            "Authorization": "Bearer lab13_test_token"
        }
    });

    assert.equal(response.status, 404);
});

test("unauthorized request returns 401", async () => {
    const response = await fetch(`${baseURL}/students/1`);

    assert.equal(response.status, 401);
});
