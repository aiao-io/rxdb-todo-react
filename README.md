# Todo（React）

最小可运行的 AiaoRX (`@aiao/rx`) + wa-sqlite Todo 示例，对应仓库 README「5 分钟跑通」。

- 装饰器实体 `Todo`（一份声明同时生成表、类型与 Repository）
- wa-sqlite 浏览器内 SQLite（OPFS / IndexedDB 持久化，Worker 运行）
- `useFindAll` 响应式查询 + 过滤（all / active / completed）
- 增删改、批量勾选 / 清空已完成

## 本地运行

```bash
npm install
npm run dev
```

## 浏览器测试

用构建产物跑一条用例：新增、完成、删除，刷新后数据还在。

```bash
npm run build
npx playwright install chromium
npm test
```

## StackBlitz

https://stackblitz.com/~/github/aiao-io/rxdb-todo-react
