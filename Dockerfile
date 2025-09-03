# Use Node.js 22 Alpine as base image
FROM node:22-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install all dependencies (including dev dependencies)
RUN npm ci

# Copy source code
COPY . .

# Generate Prisma client (this ensures it's available in the container)
RUN npx prisma generate

# Make startup script executable (create directory if it doesn't exist)
RUN mkdir -p scripts && chmod +x scripts/startup.sh

# Expose port 3000
EXPOSE 3000

# Use startup script that handles database provisioning
CMD ["sh", "/app/scripts/startup.sh"]
