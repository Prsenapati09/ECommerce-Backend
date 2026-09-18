const ratelimit = require('express-rate-limit')

const rateLimiter = ratelimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
	limit: 100,
    message: "To many Request ! try after Sometime ",
    statusCode:429,
    standardHeaders: 'draft-8',
	legacyHeaders: false,
	ipv6Subnet: 56,
})

module.exports = rateLimiter