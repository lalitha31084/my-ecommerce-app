# Use Node 20 as required by Next.js 15
FROM node:20-alpine

WORKDIR /app

# Copy dependency files first for better caching
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the app
COPY . .

# Generate Prisma Client (needed for DB communication)
RUN npx prisma generate

EXPOSE 3000

# Start the development server
CMD ["npm", "run", "dev"]