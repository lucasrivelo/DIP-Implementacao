import winston from 'winston';

// Configura logs para aparecerem no Console e em um arquivo app.log
const verify = process.env.APP_ENV === 'dev';
const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    verify ? winston.format.colorize() : winston.format.uncolorize(),
    winston.format.simple()
  ),
  transports: [
    verify ? new winston.transports.Console() :
    new winston.transports.File({ filename: 'app.log' })
  ],
});

export default logger;