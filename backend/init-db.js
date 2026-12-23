print("--- Initializing Application User From Environment Variables ---");

// Switch to your target application database
const appDbName = process.env.APP_MONGO_DB;
const appUser = process.env.APP_MONGO_USER;
const appPassword = process.env.APP_MONGO_PASS;

if (!appDbName || !appUser || !appPassword) {
  print("Error: Missing required environment variables. Please ensure APP_MONGO_DB, APP_MONGO_USER, and APP_MONGO_PASS are set.");
  quit(1);
}

const appDb = db.getSiblingDB(appDbName);

// Create the regular application user with restricted CRUD roles
appDb.createUser({
  user: appUser,
  pwd: appPassword, 
  roles: [
    { role: "readWrite", db: appDbName }
  ]
});

print("--- Successfully created restricted user: " + appUser + " ---");
