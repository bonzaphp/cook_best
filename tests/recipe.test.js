const RecipeUtils = require('../src/utils/recipe');

describe('RecipeUtils', () => {
  describe('validateRecipe', () => {
    test('应该验证有效的食谱', () => {
      const validRecipe = {
        title: '番茄鸡蛋',
        ingredients: ['番茄', '鸡蛋'],
        instructions: '先炒鸡蛋，再加番茄',
        prepTime: 10,
        cookTime: 15
      };
      expect(RecipeUtils.validateRecipe(validRecipe)).toBe(true);
    });

    test('应该拒绝无效的食谱', () => {
      const invalidRecipe = {
        title: '番茄鸡蛋',
        ingredients: ['番茄', '鸡蛋']
        // 缺少必需字段
      };
      expect(RecipeUtils.validateRecipe(invalidRecipe)).toBe(false);
    });
  });

  describe('formatTime', () => {
    test('应该格式化分钟数', () => {
      expect(RecipeUtils.formatTime(30)).toBe('30分钟');
    });

    test('应该格式化小时和分钟', () => {
      expect(RecipeUtils.formatTime(90)).toBe('1小时30分钟');
    });

    test('应该格式化整小时', () => {
      expect(RecipeUtils.formatTime(120)).toBe('2小时');
    });
  });

  describe('totalTime', () => {
    test('应该计算总时间', () => {
      expect(RecipeUtils.totalTime(10, 20)).toBe('30分钟');
      expect(RecipeUtils.totalTime(30, 45)).toBe('1小时15分钟');
    });
  });

  describe('estimateDifficulty', () => {
    test('应该估算简单难度', () => {
      expect(RecipeUtils.estimateDifficulty(10, 15, 4)).toBe('简单');
    });

    test('应该估算中等难度', () => {
      expect(RecipeUtils.estimateDifficulty(20, 30, 8)).toBe('中等');
    });

    test('应该估算困难难度', () => {
      expect(RecipeUtils.estimateDifficulty(45, 60, 12)).toBe('困难');
    });
  });
});