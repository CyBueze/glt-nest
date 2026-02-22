import { Controller, Get, Req, Res, Render} from '@nestjs/common';
import { Request, Response } from 'express';
import { renderView } from './common/utils/render.util'
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @Render("index")
  getHello() {
    return this.appService.getHello();
  }
  
  @Get('/onboarding')
  async getOnboarding(@Req() req: Request, @Res() res: Response) {
    return renderView(req, res, 'onboarding')
  }
  
  @Get('/sos-sq')
  @Render("partials/sosSqueeze")
  getSosSqueeze() {
    return this.appService.getSosSqueeze();
  }
  
}
