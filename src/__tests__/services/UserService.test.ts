import { UserService, UserRepository, UserValidator } from '../../services/UserService';
import { User, UserEntity } from '../../models/User';

describe('UserService', () => {
  let userService: UserService;
  let mockUserRepository: jest.Mocked<UserRepository>;
  let mockUserValidator: jest.Mocked<UserValidator>;

  beforeEach(() => {
    mockUserRepository = {
      save: jest.fn(),
      findById: jest.fn(),
      findByEmail: jest.fn(),
      findAll: jest.fn(),
      delete: jest.fn()
    };

    mockUserValidator = {
      validate: jest.fn(),
      validateEmail: jest.fn()
    };

    userService = new UserService(mockUserRepository, mockUserValidator);
  });

  describe('createUser', () => {
    test('deve criar usuário com sucesso', async () => {
      const name = 'João Silva';
      const email = 'joao@email.com';
      const user = UserEntity.create(name, email);

      mockUserValidator.validate.mockReturnValue(true);
      mockUserRepository.findByEmail.mockResolvedValue(null);
      mockUserRepository.save.mockResolvedValue();

      const result = await userService.createUser(name, email);

      expect(result).toBeInstanceOf(UserEntity);
      expect(result.name).toBe(name);
      expect(result.email).toBe(email);
      expect(mockUserValidator.validate).toHaveBeenCalledWith(user);
      expect(mockUserRepository.findByEmail).toHaveBeenCalledWith(email);
      expect(mockUserRepository.save).toHaveBeenCalledWith(user);
    });

    test('deve falhar se validação retornar false', async () => {
      const name = 'João Silva';
      const email = 'joao@email.com';

      mockUserValidator.validate.mockReturnValue(false);

      await expect(userService.createUser(name, email)).rejects.toThrow('Invalid user data');
      expect(mockUserRepository.findByEmail).not.toHaveBeenCalled();
      expect(mockUserRepository.save).not.toHaveBeenCalled();
    });

    test('deve falhar se email já existir', async () => {
      const name = 'João Silva';
      const email = 'joao@email.com';
      const existingUser = new UserEntity('2', 'Maria', email);

      mockUserValidator.validate.mockReturnValue(true);
      mockUserRepository.findByEmail.mockResolvedValue(existingUser);

      await expect(userService.createUser(name, email)).rejects.toThrow('User with this email already exists');
      expect(mockUserRepository.save).not.toHaveBeenCalled();
    });
  });

  describe('getUserById', () => {
    test('deve retornar usuário se encontrado', async () => {
      const user = new UserEntity('1', 'João', 'joao@email.com');
      mockUserRepository.findById.mockResolvedValue(user);

      const result = await userService.getUserById('1');

      expect(result).toBe(user);
      expect(mockUserRepository.findById).toHaveBeenCalledWith('1');
    });

    test('deve retornar null se usuário não encontrado', async () => {
      mockUserRepository.findById.mockResolvedValue(null);

      const result = await userService.getUserById('1');

      expect(result).toBeNull();
    });
  });

  describe('getUserByEmail', () => {
    test('deve retornar usuário se encontrado', async () => {
      const user = new UserEntity('1', 'João', 'joao@email.com');
      mockUserRepository.findByEmail.mockResolvedValue(user);

      const result = await userService.getUserByEmail('joao@email.com');

      expect(result).toBe(user);
      expect(mockUserRepository.findByEmail).toHaveBeenCalledWith('joao@email.com');
    });

    test('deve retornar null se usuário não encontrado', async () => {
      mockUserRepository.findByEmail.mockResolvedValue(null);

      const result = await userService.getUserByEmail('joao@email.com');

      expect(result).toBeNull();
    });
  });

  describe('getAllUsers', () => {
    test('deve retornar todos os usuários', async () => {
      const users = [
        new UserEntity('1', 'João', 'joao@email.com'),
        new UserEntity('2', 'Maria', 'maria@email.com')
      ];
      mockUserRepository.findAll.mockResolvedValue(users);

      const result = await userService.getAllUsers();

      expect(result).toEqual(users);
      expect(mockUserRepository.findAll).toHaveBeenCalled();
    });
  });

  describe('updateUserName', () => {
    test('deve atualizar nome com sucesso', async () => {
      const user = new UserEntity('1', 'João', 'joao@email.com');
      const newName = 'João Silva';
      const updatedUser = user.updateName(newName);

      mockUserRepository.findById.mockResolvedValue(user);
      mockUserValidator.validate.mockReturnValue(true);
      mockUserRepository.save.mockResolvedValue();

      const result = await userService.updateUserName('1', newName);

      expect(result).toEqual(updatedUser);
      expect(mockUserValidator.validate).toHaveBeenCalledWith(updatedUser);
      expect(mockUserRepository.save).toHaveBeenCalledWith(updatedUser);
    });

    test('deve falhar se usuário não encontrado', async () => {
      mockUserRepository.findById.mockResolvedValue(null);

      await expect(userService.updateUserName('1', 'Novo Nome')).rejects.toThrow('User not found');
      expect(mockUserValidator.validate).not.toHaveBeenCalled();
      expect(mockUserRepository.save).not.toHaveBeenCalled();
    });

    test('deve falhar se validação retornar false', async () => {
      const user = new UserEntity('1', 'João', 'joao@email.com');
      mockUserRepository.findById.mockResolvedValue(user);
      mockUserValidator.validate.mockReturnValue(false);

      await expect(userService.updateUserName('1', 'Novo Nome')).rejects.toThrow('Invalid user data');
      expect(mockUserRepository.save).not.toHaveBeenCalled();
    });

    test('deve falhar se usuário não for UserEntity', async () => {
      const user: User = {
        id: '1',
        name: 'João',
        email: 'joao@email.com',
        createdAt: new Date(),
        isActive: true
      };
      mockUserRepository.findById.mockResolvedValue(user);

      await expect(userService.updateUserName('1', 'Novo Nome')).rejects.toThrow('User entity not supported');
    });
  });

  describe('updateUserEmail', () => {
    test('deve atualizar email com sucesso', async () => {
      const user = new UserEntity('1', 'João', 'joao@email.com');
      const newEmail = 'joao.silva@email.com';
      const updatedUser = user.updateEmail(newEmail);

      mockUserRepository.findById.mockResolvedValue(user);
      mockUserRepository.findByEmail.mockResolvedValue(null);
      mockUserValidator.validate.mockReturnValue(true);
      mockUserRepository.save.mockResolvedValue();

      const result = await userService.updateUserEmail('1', newEmail);

      expect(result).toEqual(updatedUser);
      expect(mockUserValidator.validate).toHaveBeenCalledWith(updatedUser);
      expect(mockUserRepository.save).toHaveBeenCalledWith(updatedUser);
    });

    test('deve falhar se email já estiver em uso por outro usuário', async () => {
      const user = new UserEntity('1', 'João', 'joao@email.com');
      const existingUser = new UserEntity('2', 'Maria', 'maria@email.com');

      mockUserRepository.findById.mockResolvedValue(user);
      mockUserRepository.findByEmail.mockResolvedValue(existingUser);

      await expect(userService.updateUserEmail('1', 'maria@email.com')).rejects.toThrow('Email already in use');
      expect(mockUserValidator.validate).not.toHaveBeenCalled();
      expect(mockUserRepository.save).not.toHaveBeenCalled();
    });

    test('deve permitir atualizar para o mesmo email do usuário', async () => {
      const user = new UserEntity('1', 'João', 'joao@email.com');
      const updatedUser = user.updateEmail('joao@email.com');

      mockUserRepository.findById.mockResolvedValue(user);
      mockUserRepository.findByEmail.mockResolvedValue(user);
      mockUserValidator.validate.mockReturnValue(true);
      mockUserRepository.save.mockResolvedValue();

      const result = await userService.updateUserEmail('1', 'joao@email.com');

      expect(result).toEqual(updatedUser);
    });
  });

  describe('deactivateUser', () => {
    test('deve desativar usuário com sucesso', async () => {
      const user = new UserEntity('1', 'João', 'joao@email.com');
      const deactivatedUser = user.deactivate();

      mockUserRepository.findById.mockResolvedValue(user);
      mockUserRepository.save.mockResolvedValue();

      const result = await userService.deactivateUser('1');

      expect(result).toEqual(deactivatedUser);
      expect(mockUserRepository.save).toHaveBeenCalledWith(deactivatedUser);
    });

    test('deve falhar se usuário não for UserEntity', async () => {
      const user: User = {
        id: '1',
        name: 'João',
        email: 'joao@email.com',
        createdAt: new Date(),
        isActive: true
      };
      mockUserRepository.findById.mockResolvedValue(user);

      await expect(userService.deactivateUser('1')).rejects.toThrow('User entity not supported');
    });
  });

  describe('activateUser', () => {
    test('deve ativar usuário com sucesso', async () => {
      const user = new UserEntity('1', 'João', 'joao@email.com', new Date(), false);
      const activatedUser = user.activate();

      mockUserRepository.findById.mockResolvedValue(user);
      mockUserRepository.save.mockResolvedValue();

      const result = await userService.activateUser('1');

      expect(result).toEqual(activatedUser);
      expect(mockUserRepository.save).toHaveBeenCalledWith(activatedUser);
    });
  });

  describe('deleteUser', () => {
    test('deve deletar usuário com sucesso', async () => {
      mockUserRepository.delete.mockResolvedValue(true);

      const result = await userService.deleteUser('1');

      expect(result).toBe(true);
      expect(mockUserRepository.delete).toHaveBeenCalledWith('1');
    });

    test('deve retornar false se usuário não foi deletado', async () => {
      mockUserRepository.delete.mockResolvedValue(false);

      const result = await userService.deleteUser('1');

      expect(result).toBe(false);
    });
  });
});
