# Use official Node.js image
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy application file
COPY app.js .

# Expose port
EXPOSE 3000

# Start the application
CMD ["node", "app.js"]