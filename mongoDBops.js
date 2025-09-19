// Create
db.user.insertOne({ name: "Jim Smith", email: "jsmith@email.com" });

// Read
db.movies.findOne({ directors: "Christopher Nolan" });
db.movies.find({ genres: "Action" }).sort({ year: -1 });
db.movies.find({ "imdb.rating": { $gt: 8 } }, { title: 1, imdb: 1 });
db.movies.find({ cast: { $all: ["Tom Hanks", "Tim Allen"] } });
db.movies.find({ cast: ["Tom Hanks", "Tim Allen"] });
db.movies.find({ genres: "Comedy", directors: "Steven Spielberg" });

// Update
db.movies.updateOne(
  { title: "The Matrix" },
  { $set: { available_on: "Sflix" } }
);
db.movies.updateOne({ title: "The Matrix" }, { $inc: { metacritic: 1 } });
db.movies.updateOne({ title: "The Matrix" }, { $inc: { metacritic: 1 } });
db.movies.updateMany(
  { "imdb.rating": { $lt: 5 } },
  { $inc: { "imdb.rating": 1 } }
);

// Delete
db.comments.deleteOne({ _id: ObjectId("5a9427648b0beebeb69579e7") });
db.comments.deleteMany({ movie_id: ObjectId("573a139bf29313caabcf3d23") });
db.movies.deleteMany({ genres: { $in: [null] } });

// Aggregate
db.movies
  .aggregate([{ $group: { _id: "$year", count: { $count: {} } } }])
  .sort({ _id: 1 });
db.movies
  .aggregate([
    { $group: { _id: "$directors", average: { $avg: "$imdb.rating" } } },
  ])
  .sort({ average: -1 });
