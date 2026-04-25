ARG REPOSITORY_URL=""
FROM ${REPOSITORY_URL}/base/node:lts-alpine as build_node

WORKDIR /app

ADD ./package.json .
ADD ./yarn.lock .

RUN yarn --silent --non-interactive --ignore-engines

ADD ./config ./config
ADD ./src ./src
ADD ./public ./public

RUN yarn build

FROM ${REPOSITORY_URL}/base/nginx:1.28.0

WORKDIR /app

RUN apt update -y && apt upgrade -y
RUN curl -fsSL https://deb.nodesource.com/setup_lts.x | bash -

COPY --from=build_node /app/dist ./dist

RUN rm /etc/nginx/nginx.conf
COPY ./nginx.conf /etc/nginx/nginx.conf

RUN chgrp -R root /var/cache/nginx /var/log/nginx /etc/nginx && \
    chgrp root /var/run && \
    chmod -R 777 /var/cache/nginx /var/log/nginx /app/dist && \
    chmod 777 /var/run

RUN cp -a ./dist/. /usr/share/nginx/html

EXPOSE 8083

RUN useradd -Ms /bin/bash deps
USER deps

ENTRYPOINT ["nginx", "-g", "daemon off;"]
