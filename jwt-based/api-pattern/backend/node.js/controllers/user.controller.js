const { createUser, findUserByEmail } = require("../models/user.model");
const hashPassword = require("../utils/hashPassword");
const comparePassword = require("../utils/comparePassword");
const generateToken = require("../utils/generateToken");
const decodeToken = require("../utils/decodeToken");

const headers = {
  "Content-Type": "application/json",
};

const profile = async (req, res) => {
  try {
    const authHeader = req.headers["authorization"];

    if (!authHeader || !authHeader.startsWith("Bearer")) {
      res.writeHead(401, headers);
      res.end(
        JSON.stringify({
          message: "Unauthorized: Missing or invalid Authorization header",
        })
      );
      return;
    }

    const token = authHeader.split(" ")[1];

    try {
      const decode = decodeToken(token);
      console.log("decode", decode);
      const user = await findUserByEmail(decode.email);

      if (!user) {
        res.writeHead(404, headers);
        res.end(JSON.stringify({ message: "User not found" }));
        return;
      }

      // Return user profile information
      res.writeHead(200, headers);
      res.end(
        JSON.stringify({
          user: {
            _id: user._id,
            name: user.name,
            email: user.email,
          },
        })
      );
    } catch (error) {
      res.writeHead(403, headers);
      res.end(
        JSON.stringify({
          message: "Forbidden: Invalid token",
        })
      );
    }
  } catch (error) {
    res.writeHead(500, headers);
    res.end(JSON.stringify({ message: "Server error", error: error.message }));
  }
};

const register = async (req, res) => {
  try {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });

    req.on("end", async () => {
      const { name, email, password } = JSON.parse(body);

      if (!name || !email || !password) {
        res.writeHead(400, headers);
        res.end(JSON.stringify({ message: "Missing required fields" }));
        return;
      }

      if (await findUserByEmail(email)) {
        res.writeHead(400, headers);
        res.end(JSON.stringify({ message: "Email already in use" }));
      }

      const hashedPassword = await hashPassword(password);

      const userData = { name, email, password: hashedPassword };
      const user = await createUser(userData);
      res.writeHead(201, headers);
      res.end(
        JSON.stringify({ message: "User registered successfully", user })
      );
    });
  } catch (error) {
    res.writeHead(500, headers);
    res.end(JSON.stringify({ message: "server error", error: error.message }));
  }
};

const login = async (req, res) => {
  let body = "";
  req.on("data", (chunk) => {
    body += chunk.toString();
  });

  req.on("end", async () => {
    try {
      const { email, password } = JSON.parse(body);
      const user = await findUserByEmail(email);

      if (!user) {
        res.writeHead(404, headers);
        res.end(JSON.stringify({ message: "User not found" }));
        return;
      }

      const isPasswordCorrect = await comparePassword(password, user.password);

      if (isPasswordCorrect) {
        // Generate a JWT token
        const token = generateToken(user);

        res.writeHead(200, {
          ...headers,
        });

        res.end(
          JSON.stringify({
            message: "Login successful",
            user: {
              _id: user._id,
              name: user.name,
              email: user.email,
              token: token,
            },
          })
        );
      } else {
        res.writeHead(401, headers);
        res.end(JSON.stringify({ message: "Invalid credentials" }));
      }
    } catch (error) {
      res.writeHead(500, headers);
      res.end(
        JSON.stringify({ message: "server error", error: error.message })
      );
    }
  });
};

const logout = (req, res) => {
  try {
    res.writeHead(200, headers);
    res.end(JSON.stringify({ message: "Logged out successfully" }));
  } catch (error) {
    res.writeHead(500, headers);
    res.end(JSON.stringify({ message: "Server error", error: error.message }));
  }
};

module.exports = { profile, register, login, logout };
