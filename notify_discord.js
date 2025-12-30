var fs = require('fs');

fs.readFile('playwright-report/results.json', 'utf-8', function (err, data) {
    if (err) throw err;

    var obj = JSON.parse(data);

    if(obj.failed != 0){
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
});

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