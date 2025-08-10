import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  // Dummy login for now
  async validateUser(email: string, password: string): Promise<any> {
    const dummyUser = { id: 1, email: 'admin@clinic.com', password: '$2a$10$7hash...' }; // bcrypt hashed
    const match = await bcrypt.compare(password, dummyUser.password);
    if (email === dummyUser.email && match) {
      const { password, ...result } = dummyUser;
      return result;
    }
    return null;
  }

  async login(user: any) {
    const payload = { username: user.email, sub: user.id };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
