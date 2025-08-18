import { InMemoryUserRepository } from '../../repositories/UserRepository';
import { UserEntity } from '../../models/User';

describe('InMemoryUserRepository', () => {
  let repository: InMemoryUserRepository;

  beforeEach(() => {
    repository = new InMemoryUserRepository();
  });

  describe('save', () => {
    test('deve salvar usuário com sucesso', async () => {
      const user = new UserEntity('1', 'João Silva', 'joao@email.com');
      
      await repository.save(user);
      
      const savedUser = await repository.findById('1');
      expect(savedUser).toEqual(user);
    });

    test('deve sobrescrever usuário existente', async () => {
      const user1 = new UserEntity('1', 'João', 'joao@email.com');
      const user2 = new UserEntity('1', 'João Silva', 'joao.silva@email.com');
      
      await repository.save(user1);
      await repository.save(user2);
      
      const savedUser = await repository.findById('1');
      expect(savedUser).toEqual(user2);
    });

    test('deve manter índice de email atualizado', async () => {
      const user = new UserEntity('1', 'João Silva', 'joao@email.com');
      
      await repository.save(user);
      
      const foundByEmail = await repository.findByEmail('joao@email.com');
      expect(foundByEmail).toEqual(user);
    });
  });

  describe('findById', () => {
    test('deve retornar usuário se encontrado', async () => {
      const user = new UserEntity('1', 'João Silva', 'joao@email.com');
      await repository.save(user);
      
      const result = await repository.findById('1');
      
      expect(result).toEqual(user);
    });

    test('deve retornar null se usuário não encontrado', async () => {
      const result = await repository.findById('inexistente');
      
      expect(result).toBeNull();
    });

    test('deve retornar null para ID vazio', async () => {
      const result = await repository.findById('');
      
      expect(result).toBeNull();
    });
  });

  describe('findByEmail', () => {
    test('deve retornar usuário se encontrado por email', async () => {
      const user = new UserEntity('1', 'João Silva', 'joao@email.com');
      await repository.save(user);
      
      const result = await repository.findByEmail('joao@email.com');
      
      expect(result).toEqual(user);
    });

    test('deve retornar null se email não encontrado', async () => {
      const result = await repository.findByEmail('inexistente@email.com');
      
      expect(result).toBeNull();
    });

    test('deve retornar null para email vazio', async () => {
      const result = await repository.findByEmail('');
      
      expect(result).toBeNull();
    });

    test('deve retornar null para email com apenas espaços', async () => {
      const result = await repository.findByEmail('   ');
      
      expect(result).toBeNull();
    });
  });

  describe('findAll', () => {
    test('deve retornar array vazio quando não há usuários', async () => {
      const result = await repository.findAll();
      
      expect(result).toEqual([]);
    });

    test('deve retornar todos os usuários salvos', async () => {
      const user1 = new UserEntity('1', 'João Silva', 'joao@email.com');
      const user2 = new UserEntity('2', 'Maria Santos', 'maria@email.com');
      
      await repository.save(user1);
      await repository.save(user2);
      
      const result = await repository.findAll();
      
      expect(result).toHaveLength(2);
      expect(result).toContainEqual(user1);
      expect(result).toContainEqual(user2);
    });

    test('deve retornar cópia do array interno', async () => {
      const user = new UserEntity('1', 'João Silva', 'joao@email.com');
      await repository.save(user);
      
      const result1 = await repository.findAll();
      const result2 = await repository.findAll();
      
      expect(result1).not.toBe(result2);
      expect(result1).toEqual(result2);
    });
  });

  describe('delete', () => {
    test('deve deletar usuário com sucesso', async () => {
      const user = new UserEntity('1', 'João Silva', 'joao@email.com');
      await repository.save(user);
      
      const result = await repository.delete('1');
      
      expect(result).toBe(true);
      expect(await repository.findById('1')).toBeNull();
      expect(await repository.findByEmail('joao@email.com')).toBeNull();
    });

    test('deve retornar false se usuário não existir', async () => {
      const result = await repository.delete('inexistente');
      
      expect(result).toBe(false);
    });

    test('deve limpar índice de email ao deletar', async () => {
      const user = new UserEntity('1', 'João Silva', 'joao@email.com');
      await repository.save(user);
      
      await repository.delete('1');
      
      expect(await repository.findByEmail('joao@email.com')).toBeNull();
    });
  });

  describe('updateEmail', () => {
    test('deve atualizar índice de email com sucesso', async () => {
      const user = new UserEntity('1', 'João Silva', 'joao@email.com');
      await repository.save(user);
      
      await repository.updateEmail('joao@email.com', 'joao.silva@email.com');
      
      expect(await repository.findByEmail('joao@email.com')).toBeNull();
      expect(await repository.findByEmail('joao.silva@email.com')).toEqual(user);
    });

    test('deve manter usuário inalterado ao atualizar email', async () => {
      const user = new UserEntity('1', 'João Silva', 'joao@email.com');
      await repository.save(user);
      
      await repository.updateEmail('joao@email.com', 'joao.silva@email.com');
      
      const foundUser = await repository.findById('1');
      expect(foundUser).toEqual(user);
    });

    test('deve lidar com email antigo inexistente', async () => {
      await repository.updateEmail('inexistente@email.com', 'novo@email.com');
      
      expect(await repository.findByEmail('novo@email.com')).toBeNull();
    });
  });

  describe('isolamento de dados', () => {
    test('deve manter usuários isolados entre instâncias', async () => {
      const repo1 = new InMemoryUserRepository();
      const repo2 = new InMemoryUserRepository();
      
      const user = new UserEntity('1', 'João Silva', 'joao@email.com');
      await repo1.save(user);
      
      expect(await repo1.findById('1')).toEqual(user);
      expect(await repo2.findById('1')).toBeNull();
    });

    test('deve manter índices isolados entre instâncias', async () => {
      const repo1 = new InMemoryUserRepository();
      const repo2 = new InMemoryUserRepository();
      
      const user = new UserEntity('1', 'João Silva', 'joao@email.com');
      await repo1.save(user);
      
      expect(await repo1.findByEmail('joao@email.com')).toEqual(user);
      expect(await repo2.findByEmail('joao@email.com')).toBeNull();
    });
  });

  describe('casos extremos', () => {
    test('deve lidar com usuários com emails iguais', async () => {
      const user1 = new UserEntity('1', 'João Silva', 'joao@email.com');
      const user2 = new UserEntity('2', 'João Silva', 'joao@email.com');
      
      await repository.save(user1);
      await repository.save(user2);
      
      const foundByEmail = await repository.findByEmail('joao@email.com');
      expect(foundByEmail).toEqual(user2);
    });

    test('deve lidar com usuários com IDs iguais', async () => {
      const user1 = new UserEntity('1', 'João Silva', 'joao@email.com');
      const user2 = new UserEntity('1', 'João Silva', 'joao.silva@email.com');
      
      await repository.save(user1);
      await repository.save(user2);
      
      const foundById = await repository.findById('1');
      expect(foundById).toEqual(user2);
    });

    test('deve lidar com operações concorrentes', async () => {
      const user1 = new UserEntity('1', 'João Silva', 'joao@email.com');
      const user2 = new UserEntity('2', 'Maria Santos', 'maria@email.com');
      
      await Promise.all([
        repository.save(user1),
        repository.save(user2)
      ]);
      
      const allUsers = await repository.findAll();
      expect(allUsers).toHaveLength(2);
    });
  });
});
