import { Controller, Post } from "@nestjs/common";
import { AuthService } from "./auth.service";

@Controller()
export  class AuthController {
    constructor(private authService: AuthService) {}

    @Post('auth/login')
    login() {
        return this.authService.login();
    }

    @Post('auth/register')
    register() {
        return this.authService.register();
    }
}