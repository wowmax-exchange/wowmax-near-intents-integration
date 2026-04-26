FROM node:22-alpine

ENV PORT=3000

##
# Prepare system dependencies
##

RUN apk add --no-cache bash ca-certificates git curl && \
    mkdir /app && \
    adduser -h /app -u 101 -D app && \
    chown 101:101 -R /app


##
# Build app
##

USER 101
WORKDIR /app

COPY --chown=101:101 package.json yarn.lock /app/
RUN yarn install --frozen-lockfile && \
    rm -rf /app/.cache

ENV NODE_ENV=production
COPY --chown=101:101 . /app/
RUN yarn run build && \
    chown 101:101 -R /app && \
    chmod +x /app/bin/*.sh && \
    rm -rf /app/.cache

##
# Prepare for execution
##

EXPOSE 3000/tcp
HEALTHCHECK --interval=30s CMD ["/app/bin/readiness.sh"]

CMD ["/app/node_modules/.bin/next", "start"]
