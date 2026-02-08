export const logging = (req, res, next) => {
    console.log(`At [${new Date().toLocaleString()}] | Request hit on route: ${req.originalUrl}`);
    next();
}