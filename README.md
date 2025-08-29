# Reproduce bug
To reproduce the bug, follow these steps:
```bash
# 1. Run npm install (make sure you have a valid .npmrc for @sheet/core)
npm install

# 2. Run the script
node sheet-bug.js

# 3. Open 'Book.xlsx' in excel and see that the file has the time set to noon, 
#    but was read as midnight by @sheet/core.
```
