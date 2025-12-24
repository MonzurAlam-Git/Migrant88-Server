const admin = require("./firebase");

async function test() {
  try {
    const apps = admin.apps;
    console.log("Firebase apps initialized:", apps.length);
  } catch (err) {
    console.error(err);
  }
}

test();
