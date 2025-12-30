import data from "./playwright-report/results.json" with { type: "json" };


if(data.failed != 0){
    fetch(
  process.env.DISCORD_WEBHOOK_URL,
  {
    method: 'post',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      // the username to be displayed
      username: 'glorp',
      content: "tests failed!",
    }),
  }
);
}

fetch(
  process.env.DISCORD_WEBHOOK_URL,
  {
    method: 'post',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      // the username to be displayed
      username: 'glorp',
      content: "HELLO",
    }),
  }
);