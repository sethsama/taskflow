async function testPatch() {
  const response = await fetch("http://localhost:3000/tasks/6b1aa6f6b8a19ef430256bfe", {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      completed: true
    })
  });

  const data = await response.json();
  console.log(data);
}

testPatch();