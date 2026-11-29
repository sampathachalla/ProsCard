# The share pages (api/web) are the Expo web export of app/; build them here so the image is
# complete from a plain checkout (api/web is not in Git). Public build-time values only.
FROM node:22-alpine AS web
WORKDIR /app
COPY app/package.json app/package-lock.json ./
RUN npm ci
COPY app/ .
ARG EXPO_PUBLIC_API_URL=
ARG EXPO_PUBLIC_OCI_API_URL=
ARG EXPO_PUBLIC_WEB_URL=
ARG EXPO_PUBLIC_BRANDFETCH_CLIENT_ID=
ENV EXPO_PUBLIC_API_URL=$EXPO_PUBLIC_API_URL \
    EXPO_PUBLIC_OCI_API_URL=$EXPO_PUBLIC_OCI_API_URL \
    EXPO_PUBLIC_WEB_URL=$EXPO_PUBLIC_WEB_URL \
    EXPO_PUBLIC_BRANDFETCH_CLIENT_ID=$EXPO_PUBLIC_BRANDFETCH_CLIENT_ID
RUN npx expo export --platform web --output-dir /web --clear

FROM node:22-alpine

WORKDIR /app

COPY api/package.json api/package-lock.json ./
RUN npm ci

COPY api/ .
COPY --from=web /web ./web

ENV NODE_ENV=development
EXPOSE 3000

CMD ["npm", "start"]
