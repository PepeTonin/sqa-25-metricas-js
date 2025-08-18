import { User } from "../models/User";

export class UserValidatorImpl {
  validate(user: User): boolean {
    return (
      this.validateName(user.name) &&
      this.validateEmail(user.email) &&
      this.validateId(user.id)
    );
  }

  validateEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email) && email.length <= 255;
  }

  validateName(name: string): boolean {
    return name.trim().length >= 2 && name.trim().length <= 100;
  }

  validateId(id: string): boolean {
    return id.length > 0 && id.length <= 50;
  }
}
