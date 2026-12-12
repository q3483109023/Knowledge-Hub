# Knowledge Hub V2

个人可视化知识库：左侧多级真实目录，右侧独立 HTML 阅读区；支持搜索、展开折叠、独立打开、直接链接及移动端切换。

## 部署
Settings → Pages → Deploy from a branch → main → /(root)。网站公开，仅存放非敏感资料。访问 https://q3483109023.github.io/Knowledge-Hub/ 。

## 网页新建文件夹
在 GitHub Settings → Developer settings → Personal access tokens → Fine-grained tokens 创建短期 Token，仅选择 Knowledge-Hub，Repository permissions / Contents: Read and write。不要把 Token 发给 AI 或写入仓库。打开管理模式，填 Token、父级目录、中文显示名和英文路径名，点击创建。通过 Git Data API 将 .gitkeep 和 folder-index.json 放在同一提交，不强推。退出管理或刷新清除凭据。提交成功不等于 Pages 已部署；刷新前请确认新部署已完成。若不愿使用浏览器凭据，可直接让 AI 创建目录。
浏览器内存仍可能被恶意脚本或扩展读取；仅在信任网站代码和浏览器时使用。归档 iframe 不授予同源权限。当前版本仅支持网页新建文件夹，不支持网页移动、重命名、删除。

## 索引
folder-index.json 保存真实目录路径和显示名称；knowledge-index.json 保存页面元数据。路径决定层级，标签仅用于搜索。旧知识页面保持原路径。归档规范见 AGENTS.md。

本地预览：python -m http.server 8000，然后访问 http://localhost:8000。
