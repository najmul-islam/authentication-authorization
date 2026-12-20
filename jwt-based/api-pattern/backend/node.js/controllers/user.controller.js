const {
  createUser,
  findUserByEmail,
  findUserById,
} = require("../models/user.model");
const hashPassword = require("../utils/hashPassword");
const comparePassword = require("../utils/comparePassword");
const generateToken = require("../utils/generateToken");
const decodeToken = require("../utils/decodeToken");

const headers = {
  "Content-Type": "application/json",
};

// send a JSON response
const send = (res, status, data) => {
  res.writeHead(status, headers);
  res.end(JSON.stringify(data));
};

// read the request body and parse it as JSON
const readBody = (req) =>
  new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (error) {
        reject(new Error("Invalid JSON body"));
      }
    });
    req.on("error", reject);
  });

// public user data (never send the password)
const toPublicUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
});

// GET /api/user/profile
const profile = async (req, res) => {
  try {
    const authHeader = req.headers["authorization"];

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return send(res, 401, {
        message: "Unauthorized: Missing or invalid Authorization header",
      });
    }

    const token = authHeader.split(" ")[1];

    let decoded;
    try {
      decoded = decodeToken(token);
    } catch (error) {
      return send(res, 401, { message: "Unauthorized: Invalid token" });
    }

    const user = await findUserById(decoded._id);

    if (!user) {
      return send(res, 404, { message: "User not found" });
    }

    send(res, 200, { user: toPublicUser(user) });
  } catch (error) {
    send(res, 500, { message: "Server error", error: error.message });
  }
};

// POST /api/user/register
const register = async (req, res) => {
  let data;
  try {
    data = await readBody(req);
  } catch (error) {
    return send(res, 400, { message: error.message });
  }

  try {
    const { name, password } = data;
    const email = (data.email || "").trim().toLowerCase();

    if (!name || !email || !password) {
      return send(res, 400, { message: "Missing required fields" });
    }

    if (await findUserByEmail(email)) {
      return send(res, 400, { message: "Email already in use" });
    }

    const hashedPassword = await hashPassword(password);
    const userData = { name, email, password: hashedPassword };
    const result = await createUser(userData);

    send(res, 201, {
      message: "User registered successfully",
      user: { _id: result.insertedId, name, email },
    });
  } catch (error) {
    send(res, 500, { message: "Server error", error: error.message });
  }
};

// POST /api/user/login
const login = async (req, res) => {
  let data;
  try {
    data = await readBody(req);
  } catch (error) {
    return send(res, 400, { message: error.message });
  }

  try {
    const { password } = data;
    const email = (data.email || "").trim().toLowerCase();

    if (!email || !password) {
      return send(res, 400, { message: "Email and password are required" });
    }

    const user = await findUserByEmail(email);

    // same message for "no user" and "wrong password",
    // so nobody can find out which emails are registered
    if (!user || !(await comparePassword(password, user.password))) {
      return send(res, 401, { message: "Invalid email or password" });
    }

    send(res, 200, {
      message: "Login successful",
      user: toPublicUser(user),
      token: generateToken(user),
    });
  } catch (error) {
    send(res, 500, { message: "Server error", error: error.message });
  }
};

// GET /api/user/logout
// JWT is stateless: the server keeps nothing, so logout happens on the
// client by deleting the token. This route only confirms it.
const logout = (req, res) => {
  send(res, 200, { message: "Logged out successfully" });
};

module.exports = { profile, register, login, logout };
