const logger = (req, res, next) => {
    console.log(`Request received at: ${new Date()}`);
    console.log(`${req.method} ${req.url}`);
    next();
};

module.exports = logger;