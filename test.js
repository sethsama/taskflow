async function testPost() {
  try {
    const response = await fetch("http://localhost:3000/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        title: "Learn powerr",
        difficulty: "Hard"
      })
    });

    const data = await response.json();

    console.log(data);
  } catch (error) {
    console.error(error);
  }
}
async function testAll() {
  await testPost();

  const registerResponse = await fetch("http://localhost:3000/users/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      username: "seth",
      email: "seth@example.com",
      password: "mypassword123"
    })
  });

  const registerData = await registerResponse.json();

  console.log("Registration status:", registerResponse.status);
  console.log("Registration response:", registerData);
}
async function testLogin() {
    const response = await fetch("http://localhost:3000/users/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email: "seth@example.com",
            password: "mypassword123"
        })
    });

    const data = await response.json();

    console.log("Login status:", response.status);
    console.log("Login response:", data);
    await testProfile(data.token);
}
testLogin();
async function testProfile(token) {
    const response = await fetch("http://localhost:3000/users/profile", {
        headers: {
            "Authorization": `Bearer ${token}`
        }
    });

    const data = await response.json();

    console.log("Profile status:", response.status);
    console.log("Profile response:", data);
}
async function testProfileWithoutToken() {
    const response = await fetch("http://localhost:3000/users/profile");

    const data = await response.json();

    console.log("No token status:", response.status);
    console.log("No token response:", data);
}
testProfileWithoutToken();
testAll();
