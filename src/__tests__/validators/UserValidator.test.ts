import { UserValidatorImpl } from '../../validators/UserValidator';
import { UserEntity } from '../../models/User';

describe('UserValidatorImpl', () => {
  let validator: UserValidatorImpl;

  beforeEach(() => {
    validator = new UserValidatorImpl();
  });

  describe('validate', () => {
    test('deve validar usuário com dados corretos', () => {
      const user = new UserEntity('1', 'João Silva', 'joao@email.com');
      
      const result = validator.validate(user);
      
      expect(result).toBe(true);
    });

    test('deve invalidar usuário com nome inválido', () => {
      const user = new UserEntity('1', 'A', 'joao@email.com');
      
      const result = validator.validate(user);
      
      expect(result).toBe(false);
    });

    test('deve invalidar usuário com nome muito longo', () => {
      const longName = 'A'.repeat(101);
      const user = new UserEntity('1', longName, 'joao@email.com');
      
      const result = validator.validate(user);
      
      expect(result).toBe(false);
    });

    test('deve invalidar usuário com email inválido', () => {
      const user = new UserEntity('1', 'João Silva', 'email-invalido');
      
      const result = validator.validate(user);
      
      expect(result).toBe(false);
    });

    test('deve invalidar usuário com ID inválido', () => {
      const user = new UserEntity('', 'João Silva', 'joao@email.com');
      
      const result = validator.validate(user);
      
      expect(result).toBe(false);
    });

    test('deve invalidar usuário com ID muito longo', () => {
      const longId = 'A'.repeat(51);
      const user = new UserEntity(longId, 'João Silva', 'joao@email.com');
      
      const result = validator.validate(user);
      
      expect(result).toBe(false);
    });
  });

  describe('validateEmail', () => {
    test('deve validar email correto', () => {
      const validEmails = [
        'joao@email.com',
        'user.name@domain.co.uk',
        'test+tag@example.org',
        '123@numbers.com'
      ];

      validEmails.forEach(email => {
        expect(validator.validateEmail(email)).toBe(true);
      });
    });

    test('deve invalidar emails incorretos', () => {
      const invalidEmails = [
        'email-sem-arroba.com',
        '@domain.com',
        'user@',
        'user@domain',
        'user..name@domain.com',
        '.user@domain.com',
        'user@.domain.com',
        'user@domain.',
        'user name@domain.com',
        'user@domain name.com',
        'user@domain..com'
      ];

      invalidEmails.forEach(email => {
        expect(validator.validateEmail(email)).toBe(false);
      });
    });

    test('deve invalidar email muito longo', () => {
      const longEmail = 'a'.repeat(250) + '@domain.com';
      
      expect(validator.validateEmail(longEmail)).toBe(false);
    });

    test('deve invalidar email vazio', () => {
      expect(validator.validateEmail('')).toBe(false);
    });

    test('deve invalidar email com apenas espaços', () => {
      expect(validator.validateEmail('   ')).toBe(false);
    });
  });

  describe('validateName', () => {
    test('deve validar nomes corretos', () => {
      const validNames = [
        'João',
        'João Silva',
        'Maria das Dores',
        'José da Silva Santos',
        'Ana-Maria',
        'João Carlos'
      ];

      validNames.forEach(name => {
        expect(validator.validateName(name)).toBe(true);
      });
    });

    test('deve invalidar nomes muito curtos', () => {
      const invalidNames = [
        'A',
        'Jo',
        ''
      ];

      invalidNames.forEach(name => {
        expect(validator.validateName(name)).toBe(false);
      });
    });

    test('deve invalidar nomes muito longos', () => {
      const longName = 'A'.repeat(101);
      
      expect(validator.validateName(longName)).toBe(false);
    });

    test('deve invalidar nome com apenas espaços', () => {
      expect(validator.validateName('   ')).toBe(false);
    });

    test('deve validar nome com espaços no início e fim', () => {
      expect(validator.validateName('  João Silva  ')).toBe(true);
    });
  });

  describe('validateId', () => {
    test('deve validar IDs corretos', () => {
      const validIds = [
        '1',
        'user123',
        'abc-def-ghi',
        'A'.repeat(50)
      ];

      validIds.forEach(id => {
        expect(validator.validateId(id)).toBe(true);
      });
    });

    test('deve invalidar IDs vazios', () => {
      expect(validator.validateId('')).toBe(false);
    });

    test('deve invalidar IDs muito longos', () => {
      const longId = 'A'.repeat(51);
      
      expect(validator.validateId(longId)).toBe(false);
    });

    test('deve invalidar IDs com apenas espaços', () => {
      expect(validator.validateId('   ')).toBe(false);
    });
  });

  describe('validação integrada', () => {
    test('deve validar usuário completo com dados válidos', () => {
      const user = new UserEntity('user123', 'João Silva', 'joao@email.com');
      
      expect(validator.validate(user)).toBe(true);
      expect(validator.validateEmail(user.email)).toBe(true);
      expect(validator.validateName(user.name)).toBe(true);
      expect(validator.validateId(user.id)).toBe(true);
    });

    test('deve invalidar usuário com múltiplos problemas', () => {
      const user = new UserEntity('', 'A', 'invalid-email');
      
      expect(validator.validate(user)).toBe(false);
      expect(validator.validateEmail(user.email)).toBe(false);
      expect(validator.validateName(user.name)).toBe(false);
      expect(validator.validateId(user.id)).toBe(false);
    });
  });

  describe('casos extremos', () => {
    test('deve lidar com caracteres especiais no nome', () => {
      const namesWithSpecialChars = [
        'João',
        'José',
        'Maria',
        'François',
        'Müller',
        'O\'Connor',
        'van der Berg'
      ];

      namesWithSpecialChars.forEach(name => {
        expect(validator.validateName(name)).toBe(true);
      });
    });

    test('deve lidar com emails com subdomínios', () => {
      const emailsWithSubdomains = [
        'user@sub.domain.com',
        'test@a.b.c.d.com',
        'admin@company.co.uk'
      ];

      emailsWithSubdomains.forEach(email => {
        expect(validator.validateEmail(email)).toBe(true);
      });
    });

    test('deve lidar com IDs com caracteres especiais', () => {
      const idsWithSpecialChars = [
        'user-123',
        'user_123',
        'user.123',
        'user@123'
      ];

      idsWithSpecialChars.forEach(id => {
        expect(validator.validateId(id)).toBe(true);
      });
    });
  });
});
