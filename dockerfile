FROM node:18

WORKDIR /app

# Copy package files
# COPY package*.json ./

# Install dependencies
# RUN npm install

# Copy rest of the app
COPY . .

# Expose Angular dev server port
EXPOSE 4200

# Run Angular app
CMD ["npx", "ng", "serve", "--host", "0.0.0.0"]
