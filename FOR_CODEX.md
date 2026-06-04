# 给 Codex / Cursor 的指令：批量导入菜品照片

## 任务目标
将 `public/images/dishes/` 文件夹中的菜品照片批量导入系统。

## 关键信息
- 照片已经放在 `public/images/dishes/` 文件夹中
- **每张照片上已经有菜名信息**（图片本身包含菜名文字）
- 数据库已通过 seed 脚本导入了 57 道菜，每条记录有菜名
- 需要建立【图片文件 → 菜品数据库记录】的对应关系

## 执行步骤

### 第 1 步：识别照片
遍历 `public/images/dishes/` 中的每张图片，读取图片上的菜名信息，确定每张照片对应哪道菜。

### 第 2 步：重命名照片
按以下格式重命名：`拼音菜名.jpg`
- 全部小写，无空格，无特殊字符
- 例如：红烧肉 → `hongshaorou.jpg`，醋溜白菜 → `culiubaicai.jpg`

### 第 3 步：运行数据库更新脚本
重命名完成后，运行：
```bash
npx tsx scripts/update-images.ts
```
这个脚本会遍历所有菜品，将 `imageUrl` 更新为 `/images/dishes/xxx.jpg` 格式。

### 第 4 步：更新 README.txt
更新 `public/images/dishes/README.txt`，将照片映射表补充完整。

### 第 5 步：验证
启动应用，检查：
- 首页菜品数量显示 57 道
- 菜品库中照片正常显示
- 随机选菜功能正常

## 注意事项
- 如果某道菜没有对应照片，不要删除数据库记录，留空即可（显示 🍽️ 占位图标）
- 图片格式支持：jpg、jpeg、png、webp、avif
- 已有脚本 `scripts/update-images.ts` 中有一个 `imageMap` 字典，识别完成后请更新该字典中的文件名映射

## 相关文件
| 文件 | 用途 |
|------|------|
| `public/images/dishes/` | 照片存放目录 |
| `public/images/dishes/README.txt` | 照片映射表文档 |
| `scripts/update-images.ts` | 更新数据库 imageUrl 的脚本 |
| `prisma/schema.prisma` | Dish 表定义（imageUrl 字段） |
