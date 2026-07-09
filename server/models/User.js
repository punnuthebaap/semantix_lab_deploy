import { randomUUID } from "crypto";

const users = [];

class User {
  static async findOne(query) {
    if (!query?.email) {
      return null;
    }

    const email = String(query.email).toLowerCase();
    return users.find((user) => user.email === email) || null;
  }

  static async create(data) {
    const user = {
      _id: randomUUID(),
      name: data.name,
      email: String(data.email).toLowerCase(),
      password: data.password,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    users.push(user);
    return user;
  }

  static async findById(id) {
    return users.find((user) => user._id === id) || null;
  }
}

export default User;
