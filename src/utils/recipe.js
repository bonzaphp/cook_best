/**
 * 食谱工具函数
 */

class RecipeUtils {
  /**
   * 验证食谱数据
   * @param {Object} recipe - 食谱对象
   * @returns {boolean} 验证结果
   */
  static validateRecipe(recipe) {
    const required = ['title', 'ingredients', 'instructions', 'prepTime', 'cookTime'];
    return required.every(field => recipe[field]);
  }

  /**
   * 格式化烹饪时间
   * @param {number} minutes - 分钟数
   * @returns {string} 格式化时间字符串
   */
  static formatTime(minutes) {
    if (minutes < 60) {
      return `${minutes}分钟`;
    }
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hours}小时${mins}分钟` : `${hours}小时`;
  }

  /**
   * 计算总时间
   * @param {number} prepTime - 准备时间
   * @param {number} cookTime - 烹饪时间
   * @returns {string} 总时间
   */
  static totalTime(prepTime, cookTime) {
    const total = prepTime + cookTime;
    return this.formatTime(total);
  }

  /**
   * 估算难度等级
   * @param {number} prepTime - 准备时间
   * @param {number} cookTime - 烹饪时间
   * @param {number} ingredientsCount - 配料数量
   * @returns {string} 难度等级
   */
  static estimateDifficulty(prepTime, cookTime, ingredientsCount) {
    const totalTime = prepTime + cookTime;
    
    if (totalTime <= 30 && ingredientsCount <= 5) {
      return '简单';
    } else if (totalTime <= 60 && ingredientsCount <= 10) {
      return '中等';
    } else {
      return '困难';
    }
  }
}

module.exports = RecipeUtils;