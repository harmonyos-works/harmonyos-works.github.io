# harmonyos-works.github.io

公开作品站（GitHub Pages）。构建产物在这里，源码在同组织的 [website](https://github.com/harmonyos-works/website) 仓库：

```bash
cd website && python3 site.py        # 生成 dist/
rsync -a --delete dist/ ../pages-deploy/ && cd ../pages-deploy && git add -A && git commit -m "build" && git push
```

站点地址：https://harmonyos-works.github.io/
