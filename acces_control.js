const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const documents = [
  { id: 1, owner: "userA", content: "A's secret" },
  { id: 2, owner: "userB", content: "B's secret" }
];

const users = [
  { username: "userA", role: "user" },
  { username: "userB", role: "user" },
  { username: "admin1", role: "admin" }
];

rl.question("Enter your username: ", (username) => {
  const user = users.find(u => u.username === username);

  if (!user) {
    console.log("User not found");
    rl.close();
    return;
  }

  rl.question("Enter document ID to access: ", (docId) => {
    const document = documents.find(d => d.id === Number(docId));

    if (!document) {
      console.log("Document not found");
      rl.close();
      return;
    }

    // 🔐 Authorization Check
    if (user.role === "admin" || document.owner === user.username) {
      console.log("✅ Access Granted");
      console.log("Content:", document.content);
    } else {
      console.log("❌ Access Denied");
    }

    rl.close();
  });
});
