dev:
    pnpm dev --host 0.0.0.0

build:
    pnpm build

fmt:
    pnpm format

check:
    pnpm check

deploy: build
    cd ../huqooq-pages && if git ls-remote --exit-code --heads origin gh-pages >/dev/null; then git pull --ff-only origin gh-pages; fi
    rsync -a --delete --exclude .git dist/ ../huqooq-pages/
    cd ../huqooq-pages && git add -A && git commit -m "Deploy $(date -u +"%Y-%m-%dT%H:%M:%SZ")" && git push -u origin gh-pages
