import { User, UserEntity } from '../../models/User';

describe('User Model', () => {
  describe('UserEntity', () => {
    test('deve criar uma instância válida', () => {
      const user = new UserEntity('1', 'João Silva', 'joao@email.com');
      
      expect(user.id).toBe('1');
      expect(user.name).toBe('João Silva');
      expect(user.email).toBe('joao@email.com');
      expect(user.createdAt).toBeInstanceOf(Date);
      expect(user.isActive).toBe(true);
    });

    test('deve criar usuário com data personalizada', () => {
      const customDate = new Date('2023-01-01');
      const user = new UserEntity('1', 'João', 'joao@email.com', customDate, false);
      
      expect(user.createdAt).toEqual(customDate);
      expect(user.isActive).toBe(false);
    });

    test('deve criar usuário usando método estático create', () => {
      const user = UserEntity.create('João Silva', 'joao@email.com');
      
      expect(user.id).toBeDefined();
      expect(user.name).toBe('João Silva');
      expect(user.email).toBe('joao@email.com');
      expect(user.createdAt).toBeInstanceOf(Date);
      expect(user.isActive).toBe(true);
    });

    test('deve desativar usuário', () => {
      const user = new UserEntity('1', 'João', 'joao@email.com');
      const deactivatedUser = user.deactivate();
      
      expect(deactivatedUser.isActive).toBe(false);
      expect(deactivatedUser.id).toBe(user.id);
      expect(deactivatedUser.name).toBe(user.name);
      expect(deactivatedUser.email).toBe(user.email);
      expect(deactivatedUser.createdAt).toEqual(user.createdAt);
    });

    test('deve ativar usuário', () => {
      const user = new UserEntity('1', 'João', 'joao@email.com', new Date(), false);
      const activatedUser = user.activate();
      
      expect(activatedUser.isActive).toBe(true);
      expect(activatedUser.id).toBe(user.id);
      expect(activatedUser.name).toBe(user.name);
      expect(activatedUser.email).toBe(user.email);
      expect(activatedUser.createdAt).toEqual(user.createdAt);
    });

    test('deve atualizar nome do usuário', () => {
      const user = new UserEntity('1', 'João', 'joao@email.com');
      const updatedUser = user.updateName('João Silva');
      
      expect(updatedUser.name).toBe('João Silva');
      expect(updatedUser.id).toBe(user.id);
      expect(updatedUser.email).toBe(user.email);
      expect(updatedUser.createdAt).toEqual(user.createdAt);
      expect(updatedUser.isActive).toBe(user.isActive);
    });

    test('deve atualizar email do usuário', () => {
      const user = new UserEntity('1', 'João', 'joao@email.com');
      const updatedUser = user.updateEmail('joao.silva@email.com');
      
      expect(updatedUser.email).toBe('joao.silva@email.com');
      expect(updatedUser.id).toBe(user.id);
      expect(updatedUser.name).toBe(user.name);
      expect(updatedUser.createdAt).toEqual(user.createdAt);
      expect(updatedUser.isActive).toBe(user.isActive);
    });

    test('deve validar usuário com dados válidos', () => {
      const user = new UserEntity('1', 'João', 'joao@email.com');
      
      expect(user.isValid()).toBe(true);
    });

    test('deve invalidar usuário com nome vazio', () => {
      const user = new UserEntity('1', '', 'joao@email.com');
      
      expect(user.isValid()).toBe(false);
    });

    test('deve invalidar usuário com email inválido', () => {
      const user = new UserEntity('1', 'João', 'email-invalido');
      
      expect(user.isValid()).toBe(false);
    });

    test('deve invalidar usuário com ID vazio', () => {
      const user = new UserEntity('', 'João', 'joao@email.com');
      
      expect(user.isValid()).toBe(false);
    });

    test('deve invalidar usuário com email sem @', () => {
      const user = new UserEntity('1', 'João', 'joaoemail.com');
      
      expect(user.isValid()).toBe(false);
    });

    test('deve invalidar usuário com email sem ponto', () => {
      const user = new UserEntity('1', 'João', 'joao@emailcom');
      
      expect(user.isValid()).toBe(false);
    });

    test('deve manter imutabilidade ao atualizar', () => {
      const user = new UserEntity('1', 'João', 'joao@email.com');
      const originalName = user.name;
      const originalEmail = user.email;
      
      user.updateName('João Silva');
      user.updateEmail('joao.silva@email.com');
      
      expect(user.name).toBe(originalName);
      expect(user.email).toBe(originalEmail);
    });
  });

  describe('User Interface', () => {
    test('deve implementar interface User corretamente', () => {
      const user: User = new UserEntity('1', 'João', 'joao@email.com');
      
      expect(user).toHaveProperty('id');
      expect(user).toHaveProperty('name');
      expect(user).toHaveProperty('email');
      expect(user).toHaveProperty('createdAt');
      expect(user).toHaveProperty('isActive');
    });
  });
});
