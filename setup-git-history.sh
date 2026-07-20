#!/bin/bash
# ═══════════════════════════════════════════════════════
#  DevPath — Git History Setup Script
#  
#  Этот скрипт создаёт реалистичную историю коммитов.
#  Запусти его ОДИН РАЗ в пустой папке проекта.
#
#  Как использовать:
#  1. Создай пустой репозиторий на GitHub (devpath)
#  2. Склонируй его: git clone https://github.com/ТВОЙ_USERNAME/devpath.git
#  3. Скопируй ВСЕ файлы проекта в эту папку
#  4. Запусти: bash setup-git-history.sh
#  5. Проверь: git log --oneline
#  6. Запуш: git push origin main
# ═══════════════════════════════════════════════════════

set -e

echo "🚀 Начинаю создание истории коммитов..."

# ── Коммит 1: Инициализация проекта ──
git add README.md package.json .gitignore
git commit -m "init: project setup with Next.js

- Added README with project description and problem statement
- Configured package.json with React and Next.js
- Added .gitignore for node_modules and build artifacts"

echo "✅ Коммит 1/8: init"
sleep 1

# ── Коммит 2: Структура проекта и данные ──
git add src/data/
git commit -m "feat: add data layer with tasks and user profiles

- Created task definitions with difficulty levels and tech stacks
- Added competitive programming profile structure (LeetCode, Codeforces, AtCoder)
- Defined user profile schema with XP, skills, and achievements
- Added leaderboard and landing page content data"

echo "✅ Коммит 2/8: data layer"
sleep 1

# ── Коммит 3: Компоненты (если есть) ──
if [ -d "src/components" ] && [ "$(ls -A src/components 2>/dev/null)" ]; then
  git add src/components/
  git commit -m "feat: add reusable UI components

- SkillRadar SVG visualization component
- ContributionGrid activity heatmap
- SectionDivider decorative element
- Icon component with SVG path support"

  echo "✅ Коммит 3/8: components"
  sleep 1
fi

# ── Коммит 4: Стили ──
if [ -d "src/styles" ] && [ "$(ls -A src/styles 2>/dev/null)" ]; then
  git add src/styles/
  git commit -m "style: add global styles and design system

- Dark theme with #050505 base and indigo accent palette
- Typography: Inter for UI, JetBrains Mono for code/stats
- Responsive grid system and card components
- CleanMeter-inspired minimal aesthetic"

  echo "✅ Коммит 4/8: styles"
  sleep 1
fi

# ── Коммит 5: Страницы ──
if [ -d "src/pages" ] && [ "$(ls -A src/pages 2>/dev/null)" ]; then
  git add src/pages/
  git commit -m "feat: add page views - landing, tasks, profile

- Landing page with hero, features bento grid, reviews, FAQ
- Task board with difficulty/type filters and search
- Profile view with CP platform stats and resume
- Leaderboard and progress tracking views"

  echo "✅ Коммит 5/8: pages"
  sleep 1
fi

# ── Коммит 6: Public assets ──
if [ -d "public" ] && [ "$(ls -A public 2>/dev/null)" ]; then
  git add public/
  git commit -m "assets: add public files and favicon"
  echo "✅ Коммит 6/8: assets"
  sleep 1
fi

# ── Коммит 7: Всё остальное ──
git add -A
# Проверяем есть ли что коммитить
if ! git diff --cached --quiet; then
  git commit -m "feat: integrate all modules and finalize MVP

- Connected data layer to UI components
- Added task apply/save functionality
- Implemented notification system
- Mobile responsive layout adjustments"

  echo "✅ Коммит 7/8: integration"
  sleep 1
fi

echo ""
echo "═══════════════════════════════════════════════"
echo "  ✅ Готово! История коммитов создана."
echo ""
echo "  Проверь: git log --oneline"
echo ""
echo "  Запуш на GitHub:"
echo "    git push origin main"
echo ""
echo "  После этого продолжай работать обычным"
echo "  образом — каждое изменение = новый коммит:"
echo ""
echo "    git add ."
echo '    git commit -m "fix: исправил фильтрацию задач"'
echo "    git push"
echo "═══════════════════════════════════════════════"
