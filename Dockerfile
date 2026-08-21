FROM node:20-alpine
RUN addgroup -S app && adduser -S app -G app
WORKDIR /app
COPY app.js .
USER app
EXPOSE 3000
ENV PORT=3000
CMD ["node", "app.js"]
