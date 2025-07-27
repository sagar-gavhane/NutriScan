export default async function hello(req, res) {
  try {
    console.log("Received request:", req.method, req.url);
    return res.status(200).json({
      status: "ok",
    });
  } catch (error) {
    console.log("Error in /api/hello.js:", error);
    return res.status(500).json({
      status: "error",
      message: "Internal Server Error",
    });
  }
}
