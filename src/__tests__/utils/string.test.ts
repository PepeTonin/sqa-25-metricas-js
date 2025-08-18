import {
  toUpperCase,
  toLowerCase,
  trim,
  isEmpty,
  countNonWhitespaceChars,
  reverse,
  capitalizeWords,
  isPalindrome,
  findLongestWord,
  isValidEmail,
  formatBrazilianPhone,
  caesarCipher,
  analyzeText,
  generateSlug,
  isAlphanumeric,
  toCamelCase,
  toSnakeCase,
  removeAccents,
} from "../../utils/string";

describe("Funções de String - Utils", () => {
  describe("Funções Simples (Baixa Complexidade)", () => {
    test("toUpperCase deve converter string para maiúsculas", () => {
      expect(toUpperCase("hello world")).toBe("HELLO WORLD");
      expect(toUpperCase("Teste")).toBe("TESTE");
      expect(toUpperCase("")).toBe("");
    });

    test("toLowerCase deve converter string para minúsculas", () => {
      expect(toLowerCase("HELLO WORLD")).toBe("hello world");
      expect(toLowerCase("Teste")).toBe("teste");
      expect(toLowerCase("")).toBe("");
    });

    test("trim deve remover espaços do início e fim", () => {
      expect(trim("  hello world  ")).toBe("hello world");
      expect(trim("teste")).toBe("teste");
      expect(trim("")).toBe("");
    });

    test("isEmpty deve verificar se string está vazia", () => {
      expect(isEmpty("")).toBe(true);
      expect(isEmpty("   ")).toBe(true);
      expect(isEmpty("hello")).toBe(false);
      expect(isEmpty("  hello  ")).toBe(false);
    });

    test("countNonWhitespaceChars deve contar caracteres não-whitespace", () => {
      expect(countNonWhitespaceChars("hello world")).toBe(10);
      expect(countNonWhitespaceChars("  test  ")).toBe(4);
      expect(countNonWhitespaceChars("")).toBe(0);
    });
  });

  describe("Funções Médias (Média Complexidade)", () => {
    test("reverse deve inverter uma string", () => {
      expect(reverse("hello")).toBe("olleh");
      expect(reverse("teste")).toBe("etset");
      expect(reverse("")).toBe("");
      expect(reverse("a")).toBe("a");
    });

    test("capitalizeWords deve capitalizar primeira letra de cada palavra", () => {
      expect(capitalizeWords("hello world")).toBe("Hello World");
      expect(capitalizeWords("teste de string")).toBe("Teste De String");
      expect(capitalizeWords("")).toBe("");
    });

    test("isPalindrome deve verificar se é palíndromo", () => {
      expect(isPalindrome("racecar")).toBe(true);
      expect(isPalindrome("A man a plan a canal Panama")).toBe(true);
      expect(isPalindrome("hello")).toBe(false);
      expect(isPalindrome("")).toBe(true);
    });

    test("findLongestWord deve encontrar a palavra mais longa", () => {
      expect(findLongestWord("hello world test")).toBe("world");
      expect(findLongestWord("a bb ccc")).toBe("ccc");
      expect(findLongestWord("")).toBe("");
    });
  });

  describe("Funções Complexas (Alta Complexidade)", () => {
    test("isValidEmail deve validar emails corretamente", () => {
      expect(isValidEmail("test@example.com")).toBe(true);
      expect(isValidEmail("user.name@domain.co.uk")).toBe(true);
      expect(isValidEmail("invalid-email")).toBe(false);
      expect(isValidEmail("@domain.com")).toBe(false);
      expect(isValidEmail("test@.com")).toBe(false);
    });

    test("formatBrazilianPhone deve formatar telefones brasileiros", () => {
      expect(formatBrazilianPhone("11987654321")).toBe("(11) 98765-4321");
      expect(formatBrazilianPhone("1187654321")).toBe("(11) 8765-4321");

      expect(() => formatBrazilianPhone("123")).toThrow(
        "Invalid phone number length"
      );
      expect(() => formatBrazilianPhone("")).toThrow(
        "Phone number cannot be empty"
      );
    });

    test("caesarCipher deve criptografar usando cifra de César", () => {
      expect(caesarCipher("hello", 1)).toBe("ifmmp");
      expect(caesarCipher("HELLO", 1)).toBe("IFMMP");
      expect(caesarCipher("hello world", 3)).toBe("khoor zruog");

      expect(() => caesarCipher("hello", -1)).toThrow(
        "Shift must be between 0 and 25"
      );
      expect(() => caesarCipher("hello", 26)).toThrow(
        "Shift must be between 0 and 25"
      );
    });

    test("analyzeText deve analisar texto e retornar estatísticas", () => {
      const text = "Hello world. This is a test. Another sentence here.";
      const result = analyzeText(text);

      expect(result.wordCount).toBe(9);
      expect(result.characterCount).toBe(49);
      expect(result.sentenceCount).toBe(3);
      expect(result.paragraphCount).toBe(1);
      expect(result.readingTime).toBe(1);
      expect(result.mostCommonWords.length).toBeGreaterThan(0);
    });

    test("analyzeText deve lidar com texto vazio", () => {
      const result = analyzeText("");
      expect(result.wordCount).toBe(0);
      expect(result.characterCount).toBe(0);
      expect(result.sentenceCount).toBe(0);
    });
  });

  describe("Funções de Formatação e Conversão", () => {
    test("generateSlug deve gerar slug válido", () => {
      expect(generateSlug("Hello World")).toBe("hello-world");
      expect(generateSlug("Teste com acentos!")).toBe("teste-com-acentos");
      expect(generateSlug("  multiple   spaces  ")).toBe("multiple-spaces");
    });

    test("isAlphanumeric deve verificar se contém apenas alfanuméricos", () => {
      expect(isAlphanumeric("hello123")).toBe(true);
      expect(isAlphanumeric("hello world")).toBe(false);
      expect(isAlphanumeric("hello!")).toBe(false);
      expect(isAlphanumeric("")).toBe(true);
    });

    test("toCamelCase deve converter para camelCase", () => {
      expect(toCamelCase("hello world")).toBe("helloWorld");
      expect(toCamelCase("test string case")).toBe("testStringCase");
      expect(toCamelCase("hello")).toBe("hello");
    });

    test("toSnakeCase deve converter para snake_case", () => {
      expect(toSnakeCase("helloWorld")).toBe("hello_world");
      expect(toSnakeCase("testStringCase")).toBe("test_string_case");
      expect(toSnakeCase("hello")).toBe("hello");
    });

    test("removeAccents deve remover acentos", () => {
      expect(removeAccents("café")).toBe("cafe");
      expect(removeAccents("João")).toBe("Joao");
      expect(removeAccents("São Paulo")).toBe("Sao Paulo");
    });
  });

  describe("Casos Extremos e Edge Cases", () => {
    test("deve lidar com strings vazias", () => {
      expect(toUpperCase("")).toBe("");
      expect(toLowerCase("")).toBe("");
      expect(trim("")).toBe("");
      expect(isEmpty("")).toBe(true);
      expect(reverse("")).toBe("");
      expect(isPalindrome("")).toBe(true);
    });

    test("deve lidar com strings com apenas espaços", () => {
      expect(trim("   ")).toBe("");
      expect(isEmpty("   ")).toBe(true);
      expect(countNonWhitespaceChars("   ")).toBe(0);
    });

    test("deve lidar com strings com um caractere", () => {
      expect(reverse("a")).toBe("a");
      expect(isPalindrome("a")).toBe(true);
      expect(capitalizeWords("a")).toBe("A");
    });
  });
});
