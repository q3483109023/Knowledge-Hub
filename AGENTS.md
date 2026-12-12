# Knowledge Hub V2
仅归档用户明确指定的公开安全内容。先读取 q3483109023/AI-Memory 的 Skills/knowledge-archiver/SKILL.md。
以真实多级目录作为主要分类，不以标签作为分类。先读取 folder-index.json（数组，每项 {path,name}，path 为 pages/ 下的完整 ASCII 路径，name 为中文显示名）、knowledge-index.json 与实际目录。用户指定目录优先；否则匹配已有最具体的目录，不随意创建重复分类。新建目录须同步 folder-index.json；空目录用 .gitkeep 占位。实际路径段使用小写字母、数字、连字符。
知识页面路径 pages/<一级目录>/<任意层级子目录>/<YYYY-MM-DD>-<slug>.html。knowledge-index.json 保持数组及 id,title,category,tags,summary,date,path 字段；category 仅作兼容元数据，tags 仅辅助搜索，以 path 决定目录归属。旧条目兼容，无需搬迁。
新增页面、目录索引（如需）、知识索引尽量原子提交；不覆盖既有页面、不强推，冲突时重新读取合并。页面返回首页链接必须按路径深度计算相对路径。归档页面在 sandbox iframe 中阅读，禁止依赖父页面 DOM、同源存储或权限；优先独立内联资源，必要时提供独立打开方案。严格遵守四项保真验收。
管理页面通过限权 GitHub Token 直接创建目录及索引，凭据不得提交、记录、持久化或发给 AI。不要在知识页面添加凭据输入控件或访问管理页面的逻辑。部署及浏览器实测未验证不得宣称完成。
