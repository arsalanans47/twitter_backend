import express from 'express';
import { connect } from './config/database.js';
const app = express();

// const { TweetRepository } = require('./repository/index');
// const TweetService = require('./service/tweet-service');

import hasTagRepository from './repository/hashtag-repository.js';
import service from './service/tweet-service.js';

app.listen(3000, async () => {
  console.log("Server is running on port 3000");
  await connect();
  console.log("Database connected successfully");

  // let ser = new service();
  // await ser.create({content: "i have #hashtag removed from tweetSchema #hashtag"});
}); 