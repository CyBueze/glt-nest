import { Controller, Get, Req, Res} from '@nestjs/common';
import { Request, Response } from 'express';
import { AuthService } from './auth.service';
import {renderView} from '../common/utils/render.util'

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  @Get('signup')
  
  signup(@Req() req: Request, @Res() res: Response) {
    return renderView(req, res, 'auth/signup');
  }

}
