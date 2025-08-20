import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'
import js from '@eslint/js'
import pluginVue from 'eslint-plugin-vue'
import skipFormatting from '@vue/eslint-config-prettier/skip-formatting'
import { ElMessage } from 'element-plus'
import { ElLoading } from 'element-plus'

export default defineConfig([
  {
    name: 'app/files-to-lint',
    files: ['**/*.{js,mjs,jsx,vue}'],
  },

  globalIgnores(['**/dist/**', '**/dist-ssr/**', '**/coverage/**']),

  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ElMessage: 'readonly',
        ElMessageBox: 'readonly',
        ElLoading: 'readonly',
      },
    },
    rules: {
      // 美化
      'prettier/prettier': [
        'warn',
        {
          singleQuote: true, // 单引号
          trailingComma: 'none', // 无尾逗号
          endOfLine: 'auto', // 自动换行
          semi: false, // 无分号
          printWidth: 80, // 打印宽度
        }
      ],
      // 规范
      'vue/multi-word-component-names': [
        'warn',
        {
          ignores: ['index'], // 忽略index
        }
      ],
      'vue/no-setup-props-destructure': ['off'], // 关闭 props 解构校验
      'no-undef': 'warn', // 未定义变量
    }
  },

  js.configs.recommended,
  ...pluginVue.configs['flat/essential'],
  skipFormatting,
])
