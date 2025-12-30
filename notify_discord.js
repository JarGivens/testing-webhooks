//import data from "./playwright-report/results.json" with { type: "json" };

//console.log(data);


const messageData={
      "username" : "Playwright Tests",
      "content": "Health Check Failed",
      "embeds":[
        {"title": "❌Health Check Failed",
          "description": "**Page:** " + "\n**Error:** " + "",
          "color": 0
        }
      ]
    }

console.log(messageData.username);

// fetch('https://discord.com/api/webhooks/1452740428947259433/K-yDhvdCEyHb8fp8JLc1Xs31O2oLcUEpy4vxMpv_N8LxBzqU-bgN7dV5R9pOQN85XU-F',
//     {
//         metehod: 'post',
//         headers: {
//             'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({
//             username: 'glorp',
//             content: messageData
//         })
//     }
// );

fetch(
  'https://discord.com/api/webhooks/1452740428947259433/K-yDhvdCEyHb8fp8JLc1Xs31O2oLcUEpy4vxMpv_N8LxBzqU-bgN7dV5R9pOQN85XU-F',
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