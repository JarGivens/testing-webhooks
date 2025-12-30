var fs = require('fs');

fs.readFile('ctrf/ctrf-report.json', 'utf-8', function (err, data) {
    if (err) throw err;

    var obj = JSON.parse(data);
    console.log(obj.results.summary.failed);
    // var failed = JSON.parse(obj.summary);
    if(obj.results.summary.failed != 0){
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
      content: "TESTS FAILED!!!!!",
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