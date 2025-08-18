import { User, UserEntity } from "../models/User";
import { InMemoryUserRepository } from "../repositories/UserRepository";
import { UserValidatorImpl } from "../validators/UserValidator";

export class UserService {
  constructor(
    private userRepository: InMemoryUserRepository,
    private userValidator: UserValidatorImpl
  ) {}

  async createUser(name: string, email: string): Promise<UserEntity> {
    const user = UserEntity.create(name, email);

    if (!this.userValidator.validate(user)) {
      throw new Error("Invalid user data");
    }

    const existingUser = await this.userRepository.findByEmail(email);
    if (existingUser) {
      throw new Error("User with this email already exists");
    }

    await this.userRepository.save(user);
    return user;
  }

  async getUserById(id: string): Promise<User | null> {
    return await this.userRepository.findById(id);
  }

  async getUserByEmail(email: string): Promise<User | null> {
    return await this.userRepository.findByEmail(email);
  }

  async getAllUsers(): Promise<User[]> {
    return await this.userRepository.findAll();
  }

  async updateUserName(id: string, newName: string): Promise<User> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new Error("User not found");
    }

    if (user instanceof UserEntity) {
      const updatedUser = user.updateName(newName);
      if (!this.userValidator.validate(updatedUser)) {
        throw new Error("Invalid user data");
      }

      await this.userRepository.save(updatedUser);
      return updatedUser;
    }

    throw new Error("User entity not supported");
  }

  async updateUserEmail(id: string, newEmail: string): Promise<User> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new Error("User not found");
    }

    const existingUser = await this.userRepository.findByEmail(newEmail);
    if (existingUser && existingUser.id !== id) {
      throw new Error("Email already in use");
    }

    if (user instanceof UserEntity) {
      const updatedUser = user.updateEmail(newEmail);
      if (!this.userValidator.validate(updatedUser)) {
        throw new Error("Invalid user data");
      }

      await this.userRepository.save(updatedUser);
      return updatedUser;
    }

    throw new Error("User entity not supported");
  }

  async deactivateUser(id: string): Promise<User> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new Error("User not found");
    }

    if (user instanceof UserEntity) {
      const deactivatedUser = user.deactivate();
      await this.userRepository.save(deactivatedUser);
      return deactivatedUser;
    }

    throw new Error("User entity not supported");
  }

  async activateUser(id: string): Promise<User> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new Error("User not found");
    }

    if (user instanceof UserEntity) {
      const activatedUser = user.activate();
      await this.userRepository.save(activatedUser);
      return activatedUser;
    }

    throw new Error("User entity not supported");
  }

  async deleteUser(id: string): Promise<boolean> {
    return await this.userRepository.delete(id);
  }
}
