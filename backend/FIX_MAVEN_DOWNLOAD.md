# Fix Maven Download Error

If you get: `FileNotFoundException: maven-3.8.6-bin.zip`

**Quick fix:**

```bash
cd backend
rm -rf .mvn/wrapper/maven-wrapper.jar
./mvnw clean install
```

The wrapper will re-download with the updated version.

**Or manually download Maven:**

1. Download from: https://maven.apache.org/download.cgi
2. Extract to a folder
3. Add to PATH, or just use the wrapper

The wrapper properties have been updated to use Maven 3.9.6.

