FROM node:22-alpine

WORKDIR /app

# Install backend production dependencies only
COPY backend/package.json backend/package-lock.json ./backend/
RUN cd backend && npm ci --omit=dev

# Copy backend and frontend source
COPY backend ./backend
COPY frontend ./frontend

# Ensure uploads directory exists
RUN mkdir -p /app/frontend/uploads

ENV NODE_ENV=production
EXPOSE 5000

CMD ["node", "backend/server.js"]
