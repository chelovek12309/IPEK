#!/usr/bin/env bash
#
# convert-images.sh — рекурсивно конвертирует все .png/.jpg/.jpeg
# в WebP и/или AVIF во всех подпапках, сохраняя оригиналы.
#
# Использование:
#   ./convert-images.sh [директория] [webp|avif|both] [качество]
#
# Примеры:
#   ./convert-images.sh                     # текущая папка, webp+avif, качество 80
#   ./convert-images.sh ./images webp 85    # только webp, качество 85
#   ./convert-images.sh ./photos avif 60    # только avif, качество 60
#
# Требуется: cwebp (libwebp-tools), avifenc (libavif-tools)

set -euo pipefail

ROOT_DIR="${1:-.}"
MODE="${2:-both}"          # webp | avif | both
QUALITY="${3:-80}"         # 0-100

if [[ ! -d "$ROOT_DIR" ]]; then
    echo "Ошибка: директория '$ROOT_DIR' не найдена" >&2
    exit 1
fi

command -v cwebp   >/dev/null 2>&1 || HAVE_WEBP=0
command -v avifenc  >/dev/null 2>&1 || HAVE_AVIF=0
HAVE_WEBP="${HAVE_WEBP:-1}"
HAVE_AVIF="${HAVE_AVIF:-1}"

if [[ "$MODE" =~ ^(webp|both)$ && "$HAVE_WEBP" -eq 0 ]]; then
    echo "Ошибка: cwebp не найден. Установите: sudo dnf install libwebp-tools" >&2
    exit 1
fi
if [[ "$MODE" =~ ^(avif|both)$ && "$HAVE_AVIF" -eq 0 ]]; then
    echo "Ошибка: avifenc не найден. Установите: sudo dnf install libavif-tools" >&2
    exit 1
fi

count=0
skipped=0

# find обрабатывает вложенные папки любой глубины
while IFS= read -r -d '' file; do
    dir=$(dirname "$file")
    base=$(basename "$file")
    name="${base%.*}"

    webp_out="$dir/$name.webp"
    avif_out="$dir/$name.avif"

    if [[ "$MODE" =~ ^(webp|both)$ ]]; then
        if [[ -f "$webp_out" ]]; then
            echo "Пропуск (уже есть): $webp_out"
            skipped=$((skipped+1))
        else
            cwebp -quiet -q "$QUALITY" "$file" -o "$webp_out"
            echo "OK  webp: $webp_out"
        fi
    fi

    if [[ "$MODE" =~ ^(avif|both)$ ]]; then
        if [[ -f "$avif_out" ]]; then
            echo "Пропуск (уже есть): $avif_out"
            skipped=$((skipped+1))
        else
            avifenc -q "$QUALITY" "$file" "$avif_out" >/dev/null
            echo "OK  avif: $avif_out"
        fi
    fi

    count=$((count+1))
done < <(find "$ROOT_DIR" -type f \( -iname '*.png' -o -iname '*.jpg' -o -iname '*.jpeg' \) -print0)

echo
echo "Готово. Обработано файлов: $count, пропущено (уже существовали): $skipped"
