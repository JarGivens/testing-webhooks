var fs = require('fs');

fs.readFile('ctrf/ctrf-report.json', 'utf-8', function (err, data) {
    if (err) throw err;

    var obj = JSON.parse(data);
    console.log(obj.results.summary.failed);
    // var failed = JSON.parse(obj.summary);
    if(obj.results.summary.failed != 0){
        var failed_tests = [];
        for(var i = 0; i < obj.results.summary.tests; i++){
            if(obj.results.tests[i].status == "failed"){
                failed_tests.push(obj.results.tests[i]);
            }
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
                        content: "PLAYWRIGHT TEST FAILURES:",
                    }),
                }
            );
        for(var i = 0; i < failed_tests.length; i++){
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
                        content: "Test failed: \"" + failed_tests[i].name + "\"",
                    }),
                }
            );
        }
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