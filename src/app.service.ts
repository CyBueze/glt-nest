import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello() {
    return {message: 'Hello World!'};
  }
  
  getSosPage() {
    return {message: 'Hello World!'};
  }
  
  getSosSqueeze(){
    return {message: 'Hello World!'};
  }
  
}
