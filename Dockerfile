# Use an official Node.js runtime as a parent image
FROM node:lts-bullseye-slim

# Set the working directory in the container
WORKDIR /app

# Copy the current directory contents into the container at /app
COPY . /app

# Install node packages specified in the package.json
RUN npm install

# Run container as root user to avoid permission issues
USER root

# Make port 5000 available to the world outside this container
EXPOSE 3000

# Command to run your app
ENTRYPOINT ["npm", "run", "start"]