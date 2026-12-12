#!/usr/bin/env bash
# Run from anywhere. Keep this script next to typeset/ when moving the notes.
set -euo pipefail
cd -- "$(dirname -- "${BASH_SOURCE[0]}")"

if ! command -v xelatex >/dev/null; then
    echo "XeLaTeX is required. Make sure xelatex is on your PATH." >&2
    exit 1
fi

mkdir -p compiled
work=$(mktemp -d "$PWD/compiled/.build.XXXXXXXX")
trap 'rm -rf -- "$work"' EXIT
find typeset -type f -name '*.tex' -print0 > "$work/sources"

count=0
failed=0
while IFS= read -r -d '' source; do
    relative=${source#typeset/}
    target="compiled/${relative%.tex}.pdf"
    name=${source##*/}
    mkdir -p -- "${target%/*}"
    build=$(mktemp -d "$work/job.XXXXXXXX")

    # Run beside the source so local references work. Publish only a complete PDF.
    printf 'Compiling %s\n' "$relative"
    if (cd -- "${source%/*}" && xelatex -no-shell-escape -halt-on-error \
            -interaction=nonstopmode -file-line-error -output-directory="$build" \
            "./$name") </dev/null >"$build/output.txt" 2>&1 &&
            [[ -s "$build/${name%.tex}.pdf" ]]; then
        mv -f -- "$build/${name%.tex}.pdf" "$target"
        count=$((count + 1))
    else
        printf 'Failed to compile %s\n' "$relative" >&2
        tail -n 30 "$build/output.txt" >&2
        failed=$((failed + 1))
    fi
done < "$work/sources"

printf 'Compiled %d PDF(s) into compiled/. Failures: %d\n' "$count" "$failed"
[[ $failed -eq 0 ]]
