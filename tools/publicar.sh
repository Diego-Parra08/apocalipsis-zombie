set -e
npm run build 2>&1 | tail -2
git add -A; git commit -qm "${1:-Mejoras}" || true; git push -q origin main 2>&1 | tail -1
git log --oneline | head -1
