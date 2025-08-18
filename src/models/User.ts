export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
  isActive: boolean;
}

export class UserEntity implements User {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly email: string,
    public readonly createdAt: Date = new Date(),
    public readonly isActive: boolean = true
  ) {}

  static create(name: string, email: string): UserEntity {
    const id = crypto.randomUUID();
    return new UserEntity(id, name, email);
  }

  deactivate(): UserEntity {
    return new UserEntity(
      this.id,
      this.name,
      this.email,
      this.createdAt,
      false
    );
  }

  activate(): UserEntity {
    return new UserEntity(this.id, this.name, this.email, this.createdAt, true);
  }

  updateName(newName: string): UserEntity {
    return new UserEntity(
      this.id,
      newName,
      this.email,
      this.createdAt,
      this.isActive
    );
  }

  updateEmail(newEmail: string): UserEntity {
    return new UserEntity(
      this.id,
      this.name,
      newEmail,
      this.createdAt,
      this.isActive
    );
  }

  isValid(): boolean {
    return (
      this.name.length > 0 &&
      this.email.includes("@") &&
      this.email.includes(".") &&
      this.id.length > 0
    );
  }
}
