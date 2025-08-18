import { UserEntity } from "../models/User";

export class InMemoryUserRepository {
  private users: Map<string, UserEntity> = new Map();
  private emailIndex: Map<string, string> = new Map();

  async save(user: UserEntity): Promise<void> {
    this.users.set(user.id, user);
    this.emailIndex.set(user.email, user.id);
  }

  async findById(id: string): Promise<UserEntity | null> {
    return this.users.get(id) || null;
  }

  async findByEmail(email: string): Promise<UserEntity | null> {
    const userId = this.emailIndex.get(email);
    if (!userId) {
      return null;
    }
    return this.users.get(userId) || null;
  }

  async findAll(): Promise<UserEntity[]> {
    return Array.from(this.users.values());
  }

  async delete(id: string): Promise<boolean> {
    const user = this.users.get(id);
    if (user) {
      this.emailIndex.delete(user.email);
      this.users.delete(id);
      return true;
    }
    return false;
  }

  async updateEmail(oldEmail: string, newEmail: string): Promise<void> {
    const userId = this.emailIndex.get(oldEmail);
    if (userId) {
      this.emailIndex.delete(oldEmail);
      this.emailIndex.set(newEmail, userId);
    }
  }
}
