import { PubSub } from "graphql-subscriptions";

const pubsub = new PubSub();
console.log("typeof pubsub.asyncIterator:", typeof pubsub.asyncIterator);
