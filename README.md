# spring-product-data-jpa

A small Spring Boot demo application that shows basic CRUD using Spring Data JPA and an H2 in-memory database.

## Summary

This repository contains a simple Spring Boot application with a `Product` entity, JPA repository, service layer, and REST controller exposing endpoints under `/products`.

Current notable settings
- Spring Boot parent: 3.5.0
- Java target: 21 (configured in `pom.xml`), build tested with system Java
- Database: H2 in-memory for tests and local runs

## Files of interest
- `src/main/java/.../SpringProductDataJpaApplication.java` — application entrypoint
- `src/main/java/.../contoller/ProductController.java` — REST controller for products
- `src/main/java/.../entity/Product.java` — JPA entity
- `src/main/java/.../repository/ProductRepository.java` — extends `JpaRepository`
- `src/main/java/.../service/ProductService.java` — service layer
- `pom.xml` — Maven configuration and dependency management

## Build

This project normally includes the Maven wrapper, but if the wrapper is missing you can use your system Maven.

Recommended (if wrapper exists):

```bash
./mvnw -DskipTests=false test
```

If the wrapper is missing, use system mvn:

```bash
mvn -DskipTests=false test
```

## Run application

Run with Maven:

```bash
mvn -DskipTests=true spring-boot:run
```

Or build and run the packaged jar:

```bash
mvn -DskipTests=true package
java -jar target/*.jar
```

The REST endpoints are available at `http://localhost:8080/products`.

Example:

```bash
# Add a product (JSON body)
curl -X POST -H "Content-Type: application/json" -d '{"name":"Widget","price":9.99}' http://localhost:8080/products

# List products
curl http://localhost:8080/products/getall

# Get product by id
curl http://localhost:8080/products/1
```

## Tests

Run unit tests with:

```bash
mvn test
```

## MCP (local) server / configuration

You mentioned you added MCP configuration. If you added a local MCP server in `.mcp-server` or related files, ensure the server is started before using MCP-specific commands. Example (in workspace root):

```bash
# from the workspace root, starts MCP server if present
npm install --prefix .mcp-server && npm start --prefix .mcp-server
```

Adjust the command to fit your MCP server config.

## GitHub — connect & push

If you want to connect this repo to GitHub and push changes:

1. Create a new repository on GitHub (or use an existing one).
2. Add the remote and push your branch:

```bash
git remote add origin git@github.com:YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git add .
git commit -m "Upgrade Spring Boot to 3.5.0 and add README"
git push -u origin main
```

If you prefer HTTPS remote, use the HTTPS URL instead of the SSH URL.

## Next steps & recommendations

- Run OpenRewrite recipes to automatically detect and fix required code changes for Spring Boot 3.5.
- Restore the Maven wrapper so `./mvnw` works for all contributors. You can recreate it with:

```bash
mvn -N io.takari:maven:wrapper
```

- Consider pinning a specific Spring Boot 3.5.x patch instead of `3.5.0` if you want a newer patch release.
- If you need to strictly build with Java 21, install JDK 21 and configure `JAVA_HOME` or the Maven toolchains plugin / CI to use it.

## Contact / Support

If you want, I can:
- Run OpenRewrite and apply safe migrations
- Restore the Maven wrapper files
- Create a GitHub repo and push (I can provide exact commands you can run locally)
- Start the app and run the example curl commands to verify endpoints

Tell me which of those you want me to do next.
