# Use a small official Node.js runtime image.
FROM node:24-alpine

# Set the application directory inside the container.
WORKDIR /app

# Configure production runtime defaults.
ENV NODE_ENV=production
ENV PORT=3000

# Install only production dependencies before copying application source.
COPY package*.json ./
RUN npm install --omit=dev

# Copy backend and browser UI into the image.
COPY src ./src
COPY public ./public

# Run as the unprivileged Node.js user.
USER node

# Document the HTTP port used by the application.
EXPOSE 3000

# Report container health using the API health endpoint.
HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3000/api/health').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

# Start the AttendTrack API and web server.
CMD ["node", "src/server.js"]
