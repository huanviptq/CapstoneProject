# The openjdk images are deprecated; Eclipse Temurin is the maintained Java 17 runtime
FROM eclipse-temurin:17-jre-alpine

# Set the ARG for the JAR file
ARG JAR_FILE=target/*.jar

# Copy the JAR file to the container
COPY ${JAR_FILE} app.jar

# Specify the command to run your application
CMD ["java", "-jar", "/app.jar"]