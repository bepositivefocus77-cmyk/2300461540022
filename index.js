

const ACCESS_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJhcml2aWtlYXNoaUBtcGdpLmVkdS5pbiIsImV4cCI6MTc4MTE2ODgyOCwiaWF0IjoxNzgxMTY3OTI4LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiYTYzMzE4MzYtOTQxNC00OGE5LWEyYzctODFjNWE2MmVjN2JlIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoiYXJpbiByYWphIiwic3ViIjoiYzE5NGU0OTMtZTdjNC00MTc2LTliYTYtZTYyNjFkNTRmMWVjIn0sImVtYWlsIjoiYXJpdmlrZWFzaGlAbXBnaS5lZHUuaW4iLCJuYW1lIjoiYXJpbiByYWphIiwicm9sbE5vIjoiMjMwMDQ2MTU0MDAyMiIsImFjY2Vzc0NvZGUiOiJCQVZEU2giLCJjbGllbnRJRCI6ImMxOTRlNDkzLWU3YzQtNDE3Ni05YmE2LWU2MjYxZDU0ZjFlYyIsImNsaWVudFNlY3JldCI6IkpOdndXYmJxaGVmTkthTnkifQ.1iISe1kCEDyGBJtIBHr6sD8Dlg6xc71q9QoJPFmSj1g";

async function Log(stack, level, packageName, message) {
    const apiUrl = "http://4.224.186.213/evaluation-service/logs";
    const requestBody = { stack, level, package: packageName, message };

    try {
        const response = await fetch(apiUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${ACCESS_TOKEN}`
            },
            body: JSON.stringify(requestBody)
        });
        if (!response.ok) {
            console.error("Log Error:", response.status);
        }
    } catch (error) {
        console.error("API Error:", error);
    }
}


module.exports = { Log };