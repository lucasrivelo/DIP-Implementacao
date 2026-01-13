import { injectable } from "inversify";
import { ILogger } from "../domain/interfaces";
import logger from "./libs/logger"; 

@injectable()
export class LoggerConsole implements ILogger{
  
  info(msg: string){ 
    logger.info(msg); 
  }

  warn(msg: string){ 
    logger.warn(msg); 
  }

  error(msg: string){ 
    logger.error(msg); 
  }
}