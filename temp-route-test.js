const http = require("http");
const data = JSON.stringify({
  name: "Test User",
  email: "testuser5005@example.com",
  password: "Password1",
});

const req = http.request(
  {
    hostname: "127.0.0.1",
    port: 5005,
    path: "/api/auth/register",
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Content-Length": Buffer.byteLength(data),
    },
  },
  (res) => {
    console.log("STATUS", res.statusCode);
    let body = "";
    res.on("data", (chunk) => {
      body += chunk;
    });
    res.on("end", () => {
      console.log(body);
    });
  },
);

req.on("error", (e) => {
  console.error("ERROR", e.message);
});
req.write(data);
req.end();
