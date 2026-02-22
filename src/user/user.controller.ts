import { Controller, Get, Res } from '@nestjs/common';
import { UserService } from './user.service';

@Controller('auth')
export class UserController {
  constructor(private userService: UserService) {}

  @Get('google')
  async googleLogin(@Res() res) {
    const dummyEmail = `user${Date.now()}@gmail.com`;

    let user = await this.userService.findByEmail(dummyEmail);

    if (!user) {
      user = await this.userService.createUser(dummyEmail);
    }
    return res.render('pages/dashboard', {
      user,
    });
  }
}