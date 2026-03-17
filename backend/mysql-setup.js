const mysql = require('mysql2');
const readline = require('readline');
const fs = require('fs');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const question = (query) => new Promise(resolve => rl.question(query, resolve));

async function setupMySQL() {
  console.log('\n========================================');
  console.log('MySQL Setup for Archana Jewel Palace');
  console.log('========================================\n');

  // Try different password combinations
  const passwordsToTry = ['', 'root', 'password', 'mysql'];
  let successPassword = null;
  let connectedWithPwd = false;

  for (const pwd of passwordsToTry) {
    console.log(`Attempting connection with password: "${pwd || '(empty)'}"`);
    
    const testConn = mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: pwd,
      port: 3306
    });

    connectedWithPwd = await new Promise((resolve) => {
      testConn.connect((err) => {
        if (err) {
          console.log('❌ Failed\n');
          testConn.end();
          resolve(false);
        } else {
          successPassword = pwd;
          console.log(`✅ Success!\n`);
          testConn.end();
          resolve(true);
        }
      });
    });

    if (connectedWithPwd) break;
  }

  if (!connectedWithPwd) {
    console.error('❌ Could not connect with default passwords.');
    const password = await question('\nEnter MySQL root password: ');
    successPassword = password;
  }

  await setupWithPassword(successPassword);
}

async function setupWithPassword(rootPassword) {
  console.log('Step 1: Connecting to MySQL...');
  
  const rootConnection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: rootPassword,
    port: 3306
  });

  return new Promise((resolve) => {
    rootConnection.connect((err) => {
      if (err) {
        console.error('❌ Connection failed:', err.message);
        rl.close();
        process.exit(1);
      }

      console.log('✅ Connected!\n');
      console.log('Step 2: Creating database...');
      
      rootConnection.query(
        'CREATE DATABASE IF NOT EXISTS archana_jewel_palace',
        (err) => {
          if (err) {
            console.error('❌ Error:', err.message);
            rootConnection.end();
            rl.close();
            process.exit(1);
          }
          console.log('✅ Database ready!\n');
          console.log('Step 3: Creating user...');
          
          rootConnection.query(
            "CREATE USER IF NOT EXISTS 'jewelry_user'@'localhost' IDENTIFIED BY 'jewelry123'",
            (err) => {
              if (err && err.code !== 'ER_USER_ALREADY_EXISTS') {
                console.error('❌ Error:', err.message);
                rootConnection.end();
                rl.close();
                process.exit(1);
              }
              console.log('✅ User ready!\n');
              console.log('Step 4: Granting permissions...');
              
              rootConnection.query(
                "GRANT ALL PRIVILEGES ON archana_jewel_palace.* TO 'jewelry_user'@'localhost'",
                (err) => {
                  if (err) {
                    console.error('❌ Error:', err.message);
                    rootConnection.end();
                    rl.close();
                    process.exit(1);
                  }

                  rootConnection.query('FLUSH PRIVILEGES', () => {
                    console.log('✅ Permissions granted!\n');
                    rootConnection.end();

                    console.log('Step 5: Testing new user...');
                    const testConnection = mysql.createConnection({
                      host: 'localhost',
                      user: 'jewelry_user',
                      password: 'jewelry123',
                      database: 'archana_jewel_palace',
                      port: 3306
                    });

                    testConnection.connect((err) => {
                      if (err) {
                        console.error('❌ Test failed:', err.message);
                        rl.close();
                        process.exit(1);
                      }

                      console.log('✅ Test passed!\n');
                      testConnection.end();

                      console.log('Step 6: Updating .env...');
                      const envContent = `DB_HOST=localhost
DB_USER=jewelry_user
DB_PASSWORD=jewelry123
DB_NAME=archana_jewel_palace
DB_PORT=3306
PORT=5000`;

                      fs.writeFileSync(__dirname + '/.env', envContent);
                      console.log('✅ .env updated!\n');

                      console.log('========================================');
                      console.log('✅ MySQL Setup Complete!');
                      console.log('========================================\n');
                      console.log('Next: npm run setup-db\n');

                      rl.close();
                      process.exit(0);
                    });
                  });
                }
              );
            }
          );
        }
      );
    });
  });
}

setupMySQL().catch(err => {
  console.error('Setup failed:', err);
  rl.close();
  process.exit(1);
});
