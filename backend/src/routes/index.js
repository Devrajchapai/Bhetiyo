import auth from "./auth.js";
import item from "./item.js";
import chat from "./chat.js";
import community from "./community.js";
import home from "./home.js";
import profile from "./profile.js";
import notification from "./notification.js";

export const configureRoutes = (app) => {
  //Health check endpoint
  app.get("/health", (req, res) => {
    res.json({ status: "ok", server: "bhetiyo-api" });
  });

  app.get("/", (req, res) => {
    res.send("Backend running ");
  });

  //API routes
  app.use("/auth", auth);
  app.use("/api/item", item);
  app.use("/api/chat", chat);
  app.use("/api/community", community);
  app.use("/api/home", home);
  app.use("/api/profile", profile);
  app.use("/api/notification", notification);

  //Connection status endpoint
  app.get("/status", (req, res) => {
    res.json({
      status: "ok",
      server: "bhetiyo-api",
      // ... user count
    });
  });
};
