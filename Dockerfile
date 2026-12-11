FROM node:22 as base
# any extra dependencies can be installed here

FROM base as development
WORKDIR /app
COPY package.json .
RUN npm install
COPY . . 
EXPOSE 4000
CMD ["npm", "run", "start-dev"]


FROM base as production
WORKDIR /app
COPY package.json .
RUN npm install --only=dev
COPY . . 
EXPOSE 4000
CMD ["npm", "start"]