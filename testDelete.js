async function testDelete() {
  const response = await fetch(
    "http://localhost:3000/tasks/6b1aa6f6b8a19ef430256bfe",
    {
      method: "DELETE"
    }
  );

  const data = await response.json();
  console.log(data);
}

testDelete();