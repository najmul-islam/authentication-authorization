const { ObjectId } = require("mongodb");
const mongodb = require("../configs/mongodb");

// Collection Name
const collectionName = "users";

const users = async () => {
  const db = await mongodb();
  return db.collection(collectionName);
};

// Create a new user
async function createUser(userData) {
  const collection = await users();
  return collection.insertOne(userData);
}

// Find a user by email
async function findUserByEmail(email) {
  const collection = await users();
  return collection.findOne({ email });
}

// Find a user by ID
async function findUserById(userId) {
  if (!ObjectId.isValid(userId)) return null;
  const collection = await users();
  return collection.findOne({ _id: new ObjectId(userId) });
}

// Update a user by ID
async function updateUser(userId, updateData) {
  if (!ObjectId.isValid(userId)) return 0;
  const collection = await users();
  const result = await collection.updateOne(
    { _id: new ObjectId(userId) },
    { $set: updateData }
  );
  return result.modifiedCount;
}

// Delete a user by ID
async function deleteUser(userId) {
  if (!ObjectId.isValid(userId)) return 0;
  const collection = await users();
  const result = await collection.deleteOne({ _id: new ObjectId(userId) });
  return result.deletedCount;
}

module.exports = {
  createUser,
  findUserByEmail,
  findUserById,
  updateUser,
  deleteUser,
};
